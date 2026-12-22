import { openPin, samePin, sealPin } from '@/lib/pin-crypt';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { validTz } from '@/lib/tz';
import { PAID_ENABLED, START_ACTIVE_STUDENTS, teacherPlan } from '@/lib/plans';
import { auth, clerkClient, currentUser } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { normPhone, validPhone, validPin } from '@/lib/pin-login';
import { L, SITE, esc, notifyParent, notifyStudent } from '@/lib/telegram';
import { grade, normalizeSections, parseSection, SECTION_TYPES, type Answers, type Section, type SectionType } from '@/lib/exercise';
import { aiCheck, aiReady, isOwnerTeacher } from '@/lib/ai-check';
import { lessonSections, type Block } from '@/lib/lesson';

import { uniqLessons } from '@/lib/lesson-dedupe';
import { demoId, demoRows } from '@/lib/demo-student';
import { getLang } from '@/lib/i18n-server';
import { teacherWelcomeNow } from '@/lib/welcome-mail';

// Термін домашки показуємо в часовому поясі учня (учні з різних країн), інакше за Києвом
async function stTz(studentId: string): Promise<string> {
  const r = await db.query(`students?id=eq.${encodeURIComponent(studentId)}&select=tz`).catch(() => []);
  const tz = String(r[0]?.tz || '');
  try { if (tz) { new Intl.DateTimeFormat('en', { timeZone: tz }); return tz; } } catch { /* невідомий пояс */ }
  return 'Europe/Kyiv';
}
function dueText(due: string, l: string, tz: string): string {
  return new Date(due).toLocaleString(l === 'en' ? 'en-GB' : l === 'ru' ? 'ru-RU' : 'uk-UA', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: tz });
}
export const dynamic = 'force-dynamic';

// Через ~10 хв після призначення чи перенесення заняття бот пише учневі (див. /api/cron/lesson-notify).
// Кожна нова зміна відсуває відправку, тож кілька правок підряд дадуть одне повідомлення.
const NOTIFY_DELAY = 10 * 60 * 1000;
const notifyFor = (start: unknown) => {
  const s = new Date(String(start)).getTime(); const now = Date.now();
  return Number.isFinite(s) && s > now && s < now + 14 * 86400000 ? new Date(now + NOTIFY_DELAY).toISOString() : null;
};
const withNotify = (patch: Row) => ('start' in patch ? { ...patch, notify_at: notifyFor(patch.start), notify_moved: true } : patch);

type Row = Record<string, unknown>;
const pick = (o: Row, keys: string[]) => Object.fromEntries(keys.filter((k) => k in o).map((k) => [k, o[k]]));

// camelCase у застосунку ↔ snake_case у базі
const toDb = {
  student: (s: Row, t: string) => ({ id: s.id, teacher_id: t, name: s.name, level: s.level, price: s.price, contact: s.contact ?? null, parent: s.parent ?? null, link: s.link ?? null, color: s.color, song: s.song ?? null, song_url: s.songUrl ?? null, about: s.about ?? null, profile: s.profile ?? null, pay_mode: s.payMode ?? 'pre', is_adult: Boolean(s.adult), nmt: Boolean(s.nmt), owed_lessons: Number(s.owedLessons) || 0, prepaid_lessons: Number(s.prepaidLessons) || 0, created_at: s.createdAt }),
  studentPatch: (p: Row) => {
    const o: Row = pick(p, ['name', 'level', 'price', 'contact', 'parent', 'link', 'color', 'song', 'about']);
    if ('songUrl' in p) o.song_url = p.songUrl ?? null;
    if ('payMode' in p) o.pay_mode = p.payMode === 'post' || p.payMode === 'once' ? p.payMode : 'pre';
    if ('profile' in p) o.profile = p.profile ?? null;
    if ('adult' in p) o.is_adult = Boolean(p.adult);
    if ('nmt' in p) o.nmt = Boolean(p.nmt);
    if ('payRemind' in p) o.pay_remind = Boolean(p.payRemind);
    if ('trLang' in p) o.tr_lang = p.trLang === 'ru' ? 'ru' : p.trLang === 'uk' ? 'uk' : null;
    if ('passOff' in p) o.pass_off = Boolean(p.passOff);
    if ('tz' in p) o.tz = validTz(p.tz) ? p.tz : null;
    if ('owedLessons' in p) o.owed_lessons = Math.max(0, Math.round(Number(p.owedLessons) || 0));
    if ('prepaidLessons' in p) o.prepaid_lessons = Math.max(0, Math.round(Number(p.prepaidLessons) || 0));
    for (const k of ['contact', 'parent', 'link', 'song', 'about']) if (k in p && p[k] === undefined) o[k] = null;
    return o;
  },
  lesson: (l: Row, t: string) => ({ id: l.id, teacher_id: t, student_id: l.studentId, start: l.start, duration: l.duration, topic: l.topic ?? null, link: l.link ?? null, status: l.status, group_id: l.groupId ?? null, trial: l.trial === 'free' || l.trial === 'paid' ? l.trial : null }),
  lessonPatch: (p: Row) => { const o = pick(p, ['start', 'duration', 'topic', 'link', 'status']); if ('trial' in p) o.trial = p.trial === 'free' || p.trial === 'paid' ? p.trial : null; return o; },
  note: (n: Row, t: string) => ({ id: n.id, teacher_id: t, student_id: n.studentId, text: n.text, at: n.at, images: n.images ?? null, files: n.files ?? null }),
  word: (w: Row, t: string) => ({ id: w.id, teacher_id: t, student_id: w.studentId, en: w.en, uk: w.uk, example: w.example ?? null, at: w.at }),
  payment: (p: Row, t: string) => ({ id: p.id, teacher_id: t, student_id: p.studentId, amount: p.amount, note: p.note ?? null, at: p.at }),
  homework: (h: Row, t: string) => ({ id: h.id, teacher_id: t, student_id: h.studentId, title: h.title, instructions: h.instructions ?? null, kind: h.kind, game: h.game ?? null, direction: h.direction ?? null, items: h.items ?? null, files: h.files ?? null, word_list: h.wordList ?? null, due: h.due ?? null, group_id: h.groupId ?? null, status: h.status ?? 'assigned', created_at: h.createdAt }),
  homeworkPatch: (p: Row) => pick(p, ['title', 'instructions', 'due', 'status', 'feedback', 'overrides', 'score', 'total']),
  plan: (p: Row, t: string) => ({ id: p.id, teacher_id: t, title: p.title, level: p.level, age: p.age, topic: p.topic ?? null, color: p.color ?? 'lime', blocks: p.blocks ?? [], source: p.source ?? null, focus: p.focus ?? null, aims: p.aims ?? null, created_at: p.createdAt, updated_at: p.updatedAt }),
  planPatch: (p: Row) => {
    const o = pick(p, ['title', 'level', 'age', 'topic', 'color', 'blocks', 'focus', 'aims']);
    if ('updatedAt' in p) o.updated_at = p.updatedAt;
    return o;
  },
  settings: (s: Row, t: string) => ({ teacher_id: t, name: s.name ?? '', link: s.link ?? '', link_kind: s.linkKind ?? 'zoom', ...('tz' in s ? { tz: validTz(s.tz) ? s.tz : null } : {}), ...('payInfo' in s ? { pay_info: String(s.payInfo ?? '').slice(0, 300).trim() || null } : {}), updated_at: new Date().toISOString() }),
};
const und = (v: unknown) => (v === null ? undefined : v);
const fromDb = {
  student: (r: Row) => ({ trLang: r.tr_lang === 'ru' ? 'ru' : r.tr_lang === 'uk' ? 'uk' : undefined, payRemind: Boolean(r.pay_remind), passOff: Boolean(r.pass_off), tz: und(r.tz), id: r.id, name: r.name, level: r.level, price: r.price, contact: und(r.contact), parent: und(r.parent), link: und(r.link), color: r.color, createdAt: r.created_at, inviteCode: und(r.invite_code), joined: Boolean(r.user_id), song: und(r.song), songUrl: und(r.song_url), about: und(r.about), profile: und(r.profile), payMode: r.pay_mode === 'post' || r.pay_mode === 'once' ? r.pay_mode : 'pre', loginPhone: und(r.login_phone), loginPin: und(openPin(r.login_pin) || null), adult: Boolean(r.is_adult), nmt: Boolean(r.nmt), owedLessons: Number(r.owed_lessons) || 0, prepaidLessons: Number(r.prepaid_lessons) || 0, tg: Boolean(r.tg_chat_id), parentTg: Boolean(r.parent_tg_chat_id) }),
  lesson: (r: Row) => ({ id: r.id, studentId: r.student_id, start: r.start, duration: r.duration, topic: und(r.topic), link: und(r.link), status: r.status, groupId: und(r.group_id), trial: r.trial === 'free' || r.trial === 'paid' ? r.trial : undefined }),
  group: (r: Row) => ({ id: r.id, name: r.name, color: r.color, studentIds: (r.student_ids as string[] | null) ?? [], link: und(r.link), createdAt: r.created_at }),
  note: (r: Row) => ({ id: r.id, studentId: r.student_id, text: r.text, at: r.at, images: und(r.images), files: und(r.files) }),
  word: (r: Row) => ({ id: r.id, studentId: r.student_id, en: r.en, uk: r.uk, example: und(r.example), at: r.at, box: Number(r.srs_box) || 0, wrong: Number(r.srs_wrong) || 0 }),
  payment: (r: Row) => ({ id: r.id, studentId: r.student_id, amount: r.amount, note: und(r.note), at: r.at }),
  plan: (r: Row) => ({ id: r.id, title: r.title, level: r.level, age: r.age, topic: und(r.topic), color: r.color, blocks: r.blocks ?? [], source: und(r.source), focus: und(r.focus), aims: und(r.aims), createdAt: r.created_at, updatedAt: r.updated_at }),
  homework: (r: Row) => ({ passUsed: Boolean(r.pass_used_at), id: r.id, studentId: r.student_id, title: r.title, instructions: und(r.instructions), kind: r.kind, game: und(r.game), direction: und(r.direction), due: und(r.due), status: r.status, score: und(r.score), total: und(r.total), answer: und(r.answer), items: r.kind === 'exercise' ? normalizeSections(r.items as Section[] | null) : und(r.items), answers: und(r.answers), overrides: und(r.overrides), aiNotes: und(r.ai_notes), feedback: und(r.feedback), note: und(r.student_note), files: und(r.files), studentFiles: und(r.student_files), wordList: und(r.word_list), createdAt: r.created_at, doneAt: und(r.done_at), groupId: und(r.group_id) }),
};

// Новому вчителю без жодного учня один раз створюємо демо-ученика з домашкою, відповідями й словами
async function seedDemo(userId: string): Promise<boolean> {
  try {
    const cc = await clerkClient();
    const u = await cc.users.getUser(userId);
    if ((u.privateMetadata as { demoSeeded?: boolean } | undefined)?.demoSeeded) return false;
    const role = (u.unsafeMetadata as { role?: string } | undefined)?.role;
    const pupil = (await db.query(`students?user_id=eq.${encodeURIComponent(userId)}&select=id&limit=1`).catch(() => [])).length > 0;
    if (role === 'student' || pupil) return false;
    // звідки прийшов новий вчитель (перша UTM-мітка з cookie murly_src)
    let src: unknown;
    try { const c = (await cookies()).get('murly_src')?.value; if (c) src = JSON.parse(decodeURIComponent(c)); } catch { /* */ }
    await cc.users.updateUserMetadata(userId, { privateMetadata: { ...(u.privateMetadata ?? {}), demoSeeded: true, ...(src ? { src } : {}) } });
    const d = demoRows(userId, getLang(), await demoId(userId));
    await db.insert('students', [d.student]);
    // решта паралельно: домашки по одній (різні поля), слова, заняття, нотатка
    await Promise.all([...d.homework.map((h) => db.insert('homework', [h])), db.insert('words', d.words), db.insert('lessons', d.lessons), db.insert('notes', d.notes)]);
    return true;
  } catch (e) { console.error('demo seed', e); return false; }
}

export async function GET() { return load(false); }

async function load(seeded: boolean): Promise<Response> {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!dbReady()) return NextResponse.json({ error: 'db_not_configured' }, { status: 503 });
  try {
    const [students, lessons, notes, words, payments, settings, homework, plans, groups] = await Promise.all([
      db.select('students', userId, '&order=created_at.asc'),
      db.select('lessons', userId, '&order=start.asc'),
      db.select('notes', userId, '&order=at.desc'),
      db.select('words', userId, '&order=at.desc'),
      db.select('payments', userId, '&order=at.desc'),
      db.select('teacher_settings', userId),
      db.select('homework', userId, '&order=created_at.desc').catch(() => []),
      db.select('lesson_plans', userId, '&order=updated_at.desc').catch(() => []),
      db.select('groups', userId, '&order=created_at.asc').catch(() => []),
    ]);
    const s = settings[0];
    // чи це вчитель: є учні, налаштування або роль «вчитель» (новий вчитель без учнів теж бачить пульт і відповіді в уроках)
    let teacher: boolean = students.length > 0 || !!s;
    if (!teacher) { const u = await currentUser().catch(() => null); teacher = (u?.unsafeMetadata as { role?: string } | undefined)?.role === 'teacher'; }
    if (teacher && !seeded && students.length === 0 && (await seedDemo(userId))) {
      // новий вчитель: одразу лист-привітання (раз; демо-учень сідає лише один раз)
      await teacherWelcomeNow(userId, getLang()).catch((e) => console.error(e));
      return load(true);
    }
    // нік і аватар учнів, які вже приєдналися (з їхнього профілю Clerk)
    const prof: Record<string, { nick?: string; avatar?: string; image?: string; selfSong?: string; selfSongUrl?: string; selfAbout?: string }> = {};
    const uids = students.map((x) => x.user_id).filter(Boolean).map(String);
    if (uids.length) {
      try {
        const list = await (await clerkClient()).users.getUserList({ userId: uids, limit: 100 });
        for (const u of list.data) { const m = (u.unsafeMetadata ?? {}) as { nick?: string; avatar?: string; song?: string; songUrl?: string; bio?: string }; prof[u.id] = { nick: m.nick || undefined, avatar: m.avatar || undefined, image: u.hasImage ? u.imageUrl : undefined, selfSong: m.song || undefined, selfSongUrl: m.songUrl || undefined, selfAbout: m.bio || undefined }; }
      } catch (e) { console.error(e); }
    }
    return NextResponse.json({
      teacher,
      ...(seeded ? { newTeacher: true } : {}),
      students: students.map((r) => ({ ...fromDb.student(r), ...(r.user_id ? prof[String(r.user_id)] ?? {} : {}) })),
      groups: groups.map(fromDb.group),
      lessons: uniqLessons(lessons).map(fromDb.lesson),
      notes: notes.map(fromDb.note),
      words: words.map(fromDb.word),
      payments: payments.map(fromDb.payment),
      homework: homework.map(fromDb.homework),
      plans: plans.map(fromDb.plan),
      settings: s ? { name: s.name, link: s.link, linkKind: s.link_kind, tz: s.tz ?? undefined, payInfo: s.pay_info ?? '', ...(s.is_owner === true && aiReady() ? { ai: true } : {}) } : { name: '', link: '', linkKind: 'zoom' },
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'db_error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const { userId: t } = await auth();
  if (!t) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!dbReady()) return NextResponse.json({ error: 'db_not_configured' }, { status: 503 });

  let body: { op?: string; p?: Row };
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const { op, p = {} } = body;
  const id = String(p.id ?? '');

  try {
    switch (op) {
      case 'addStudent': {
        if (PAID_ENABLED) {
          const [st, ts] = await Promise.all([db.select('students', t, '&archived=is.false').catch(() => db.select('students', t)), db.query(`teacher_settings?teacher_id=eq.${encodeURIComponent(t)}&select=trial_started_at,pro_until`).catch(() => [])]);
          if (teacherPlan(ts[0]) === 'start' && st.filter((x) => !(x.profile as { demo?: boolean } | null)?.demo).length >= START_ACTIVE_STUDENTS) return NextResponse.json({ error: 'plan_limit' }, { status: 402 });
        }
        await db.insert('students', [toDb.student(p, t)]); break;
      }
      case 'updateStudent': await db.update('students', t, id, toDb.studentPatch(p.patch as Row)); break;
      case 'removeStudent': {
        await db.remove('students', t, id);
        // прибрати учня з груп
        const gs = await db.query(`groups?teacher_id=eq.${encodeURIComponent(t)}&student_ids=cs.{${id}}&select=id,student_ids`).catch(() => []);
        await Promise.all(gs.map((g) => db.update('groups', t, String(g.id), { student_ids: ((g.student_ids as string[]) ?? []).filter((x) => x !== id) })));
        break;
      }
      case 'addGroup': await db.insert('groups', [{ id: p.id, teacher_id: t, name: String(p.name || '').slice(0, 80), color: p.color ?? 'sky', student_ids: (p.studentIds as string[]) ?? [], link: p.link ?? null, created_at: p.createdAt }]); break;
      case 'updateGroup': {
        const q = (p.patch ?? {}) as Row; const o: Row = {};
        if ('name' in q) o.name = String(q.name || '').slice(0, 80);
        if ('studentIds' in q) o.student_ids = (q.studentIds as string[]) ?? [];
        if ('link' in q) o.link = q.link ?? null;
        if ('color' in q) o.color = q.color;
        await db.update('groups', t, id, o);
        break;
      }
      case 'removeGroup': await db.remove('groups', t, id); break;
      case 'addLessons': {
        // захист від дублів: якщо в учня вже є незаскасоване заняття на цей самий час, нове не пишемо
        const rows = (p.rows as Row[]).map((l) => toDb.lesson(l, t));
        const ids = Array.from(new Set(rows.map((r) => String(r.student_id)))).filter(Boolean);
        const have = ids.length ? await db.query(`lessons?teacher_id=eq.${encodeURIComponent(t)}&student_id=in.(${ids.map(encodeURIComponent).join(',')})&status=neq.cancelled&select=student_id,start`).catch(() => []) : [];
        const key = (sid: unknown, st: unknown) => `${sid}|${new Date(String(st)).getTime()}`;
        const seen = new Set(have.map((r) => key(r.student_id, r.start)));
        const fresh = rows.filter((r) => { const k = key(r.student_id, r.start); if (seen.has(k)) return false; seen.add(k); return true; });
        if (fresh.length) await db.insert('lessons', fresh.map((r) => (r.status === 'planned' ? { ...r, notify_at: notifyFor(r.start) } : r)));
        break;
      }
      case 'updateLesson': await db.update('lessons', t, id, withNotify(toDb.lessonPatch(p.patch as Row))); break;
      case 'removeLesson': await db.remove('lessons', t, id); break;
      case 'updateLessons': for (const it of ((p.items as Row[]) ?? []).slice(0, 300)) await db.update('lessons', t, String(it.id), withNotify(toDb.lessonPatch(it.patch as Row))); break;
      case 'removeLessons': for (const x of ((p.ids as string[]) ?? []).slice(0, 300)) await db.remove('lessons', t, String(x)); break;
      case 'addNote': await db.insert('notes', [toDb.note(p, t)]); break;
      case 'updateNote': await db.update('notes', t, id, pick(p.patch as Row, ['text', 'images', 'files', 'at'])); break;
      case 'removeNote': await db.remove('notes', t, id); break;
      case 'addWord': await db.insert('words', [toDb.word(p, t)]); break;
      case 'removeWord': await db.remove('words', t, id); break;
      case 'updateWord': {
        const w = pick((p.patch as Row) ?? {}, ['en', 'uk', 'example']);
        Object.keys(w).forEach((k) => { w[k] = String(w[k] ?? '').slice(0, 300) || (k === 'example' ? null : w[k]); });
        await db.update('words', t, id, w); break;
      }
      case 'addPayment': await db.insert('payments', [toDb.payment(p, t)]); break;
      case 'removePayment': await db.remove('payments', t, id); break;
      case 'invite': {
        // Код запрошення: 8 символів без схожих літер (0/O, 1/l)
        const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
        const code = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => abc[b % abc.length]).join('');
        await db.update('students', t, id, { invite_code: code });
        return NextResponse.json({ ok: true, code });
      }
      case 'setLogin': {
        // Вхід за телефоном і PIN: зберігаємо, а якщо учень ще не має акаунта, створюємо його в Clerk
        const phone = normPhone(String(p.phone ?? ''));
        const pin = String(p.pin ?? '').trim();
        if (!phone && !pin) { await db.update('students', t, id, { login_phone: null, login_pin: null }); return NextResponse.json({ ok: true }); }
        if (!validPhone(phone)) return NextResponse.json({ error: 'bad_phone' }, { status: 400 });
        if (!validPin(pin)) return NextResponse.json({ error: 'bad_pin' }, { status: 400 });
        const [row] = await db.query(`students?id=eq.${encodeURIComponent(id)}&teacher_id=eq.${encodeURIComponent(t)}&select=id,name,user_id`);
        if (!row) return NextResponse.json({ error: 'not_found' }, { status: 404 });
        // на одному номері можуть бути брат і сестра, але з різними PIN
        const same = (await db.query(`students?login_phone=eq.${phone}&id=neq.${encodeURIComponent(id)}&select=id,user_id,login_pin`)).filter((x) => samePin(x.login_pin, pin));
        if (same.some((x) => x.user_id !== row.user_id || !row.user_id)) return NextResponse.json({ error: 'pin_taken' }, { status: 409 });
        let userId = row.user_id ? String(row.user_id) : '';
        if (!userId) {
          const tag = crypto.randomUUID().slice(0, 12);
          const u = await (await clerkClient()).users.createUser({
            emailAddress: [`s-${tag}@pupil.murly.com.ua`], firstName: String(row.name || 'Student').slice(0, 40),
            skipPasswordRequirement: true, unsafeMetadata: { role: 'student' },
          });
          userId = u.id;
        }
        await db.update('students', t, id, { login_phone: phone, login_pin: sealPin(pin), user_id: userId, pin_fails: 0, pin_locked_until: null });
        return NextResponse.json({ ok: true, phone, pin, joined: true });
      }
      case 'addHomework': {
        // завдання з ігрового уроку приходять текстом у форматі редактора вправ: розбираємо тут
        if (Array.isArray(p.itemsText)) {
          const ok = new Set(SECTION_TYPES.map((x) => x.id));
          p.items = (p.itemsText as Row[]).slice(0, 40).filter((x) => ok.has(String(x.type) as SectionType))
            .map((x) => parseSection(String(x.type) as SectionType, String(x.instruction ?? '').slice(0, 300), String(x.text ?? '').slice(0, 12000)))
            .filter((x) => x.tasks.length);
          p.kind = 'exercise';
          delete p.itemsText;
        }
        await db.insert('homework', [toDb.homework(p, t)]);
        const tz = await stTz(String(p.studentId));
        const title = String(p.title || ''); const due = p.due ? String(p.due) : '';
        await notifyStudent(String(p.studentId), (l) => `${L(l, { uk: 'Нова домашка', ru: 'Новая домашка', en: 'New homework' })}: <b>${esc(title)}</b>${due ? `\n${L(l, { uk: 'Здати до', ru: 'Сдать до', en: 'Due' })} ${dueText(due, l, tz)}` : ''}`,
          (l) => ({ text: L(l, { uk: 'Відкрити домашку', ru: 'Открыть домашку', en: 'Open homework' }), url: `${SITE}/student#homework` }));
        // батькам дитини, якщо вчитель поставив галочку
        if (p.toParent) {
          const st = await db.query(`students?id=eq.${encodeURIComponent(String(p.studentId))}&teacher_id=eq.${encodeURIComponent(t)}&select=name`).catch(() => []);
          if (st[0]) {
            const nm = esc(String(st[0].name || ''));
            await notifyParent(String(p.studentId), (l) => `${L(l, { uk: `Учитель задав ${nm} нову домашку`, ru: `Учитель задал ${nm} новую домашку`, en: `The teacher gave ${nm} new homework` })}: <b>${esc(title)}</b>${due ? `\n${L(l, { uk: 'Здати до', ru: 'Сдать до', en: 'Due' })} ${dueText(due, l, tz)}` : ''}${p.instructions ? `\n\n${esc(String(p.instructions).slice(0, 600))}` : ''}`);
          }
        }
        break;
      }
      case 'resendHomework': {
        // прострочена домашка: новий термін і повторне повідомлення учню
        const due = p.due ? new Date(String(p.due)).toISOString() : null;
        await db.update('homework', t, id, { due, status: 'assigned' });
        const r = await db.query(`homework?id=eq.${encodeURIComponent(id)}&teacher_id=eq.${encodeURIComponent(t)}&select=student_id,title`).catch(() => []);
        const tz = r[0] ? await stTz(String(r[0].student_id)) : 'Europe/Kyiv';
        if (r[0]) await notifyStudent(String(r[0].student_id), (l) => `${L(l, { uk: 'Учитель дав ще один шанс', ru: 'Учитель дал ещё один шанс', en: 'Your teacher gave you another chance' })}: <b>${esc(String(r[0].title || ''))}</b>${due ? `\n${L(l, { uk: 'Здати до', ru: 'Сдать до', en: 'Due' })} ${dueText(due, l, tz)}` : ''}`,
          (l) => ({ text: L(l, { uk: 'Відкрити домашку', ru: 'Открыть домашку', en: 'Open homework' }), url: `${SITE}/student#homework` }));
        break;
      }
      case 'updateHomework': {
        const patch = p.patch as Row;
        const hp = toDb.homeworkPatch(patch);
        // бал і максимум рахуємо на сервері, щоб не було «30 / 15»
        if ('overrides' in patch) {
          const r0 = await db.query(`homework?id=eq.${encodeURIComponent(id)}&teacher_id=eq.${encodeURIComponent(t)}&select=kind,items,answers`).catch(() => []);
          const h0 = r0[0];
          if (h0 && h0.answers && (h0.kind === 'exercise' || h0.kind === 'lesson')) {
            const secs0 = h0.kind === 'lesson' ? lessonSections((h0.items as Block[]) ?? []) : (normalizeSections(h0.items as Section[] | null) ?? []);
            const g0 = grade(secs0, h0.answers as Answers, (patch.overrides as Record<string, boolean>) ?? {});
            hp.score = g0.score; hp.total = g0.total;
          }
        }
        await db.update('homework', t, id, hp);
        if (patch?.status === 'checked') {
          const r = await db.query(`homework?id=eq.${encodeURIComponent(id)}&teacher_id=eq.${encodeURIComponent(t)}&select=student_id,title,feedback,score,total`).catch(() => []);
          const h = r[0];
          if (h) await notifyStudent(String(h.student_id), (l) => `${L(l, { uk: 'Учитель перевірив', ru: 'Учитель проверил', en: 'Your teacher checked' })}: <b>${esc(String(h.title))}</b>${h.total ? ` (${h.score}/${h.total})` : ''}${h.feedback ? `\n\n${esc(String(h.feedback))}` : ''}`,
            (l) => ({ text: L(l, { uk: 'Подивитися', ru: 'Посмотреть', en: 'Open' }), url: `${SITE}/student#homework` }));
        }
        break;
      }
      case 'removeHomework': await db.remove('homework', t, id); break;
      case 'aiCheckHomework': {
        // ІІ перевіряє відповіді без ключа; ✓/✕ вчителя не чіпаємо
        if (!(await isOwnerTeacher(t))) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
        if (!aiReady()) return NextResponse.json({ error: 'no_key' }, { status: 503 });
        const r = await db.query(`homework?id=eq.${encodeURIComponent(id)}&teacher_id=eq.${encodeURIComponent(t)}&select=kind,items,answers,overrides,ai_notes`);
        const h = r[0];
        if (!h || !h.answers) return NextResponse.json({ error: 'not_found' }, { status: 404 });
        const secs = h.kind === 'lesson' ? lessonSections((h.items as Block[]) ?? []) : (normalizeSections(h.items as Section[] | null) ?? []);
        const ov = { ...((h.overrides as Record<string, boolean> | null) ?? {}) };
        const notes = await aiCheck(secs, h.answers as Answers, ov);
        if (!notes) return NextResponse.json({ error: 'ai_failed' }, { status: 502 });
        Object.entries(notes).forEach(([k, n]) => { ov[k] = n.ok; });
        const aiNotes = { ...((h.ai_notes as Row | null) ?? {}), ...notes };
        const g = grade(secs, h.answers as Answers, ov);
        await db.update('homework', t, id, { overrides: ov, ai_notes: aiNotes, score: g.score, total: g.total });
        return NextResponse.json({ ok: true, overrides: ov, aiNotes, score: g.score, total: g.total, checked: Object.keys(notes).length });
      }
      case 'addPlan': await db.insert('lesson_plans', [toDb.plan(p, t)]); break;
      case 'updatePlan': await db.update('lesson_plans', t, id, toDb.planPatch(p.patch as Row)); break;
      case 'removePlan': await db.remove('lesson_plans', t, id); break;
      case 'saveSettings': await db.upsert('teacher_settings', [toDb.settings(p, t)]); break;
      case 'import': {
        // Перенесення даних, які раніше зберігались у браузері
        const d = p as { students?: Row[]; lessons?: Row[]; notes?: Row[]; words?: Row[]; payments?: Row[]; settings?: Row };
        await db.insert('students', (d.students ?? []).map((x) => toDb.student(x, t)));
        await Promise.all([
          db.insert('lessons', (d.lessons ?? []).map((x) => toDb.lesson(x, t))),
          db.insert('notes', (d.notes ?? []).map((x) => toDb.note(x, t))),
          db.insert('words', (d.words ?? []).map((x) => toDb.word(x, t))),
          db.insert('payments', (d.payments ?? []).map((x) => toDb.payment(x, t))),
        ]);
        if (d.settings) await db.upsert('teacher_settings', [toDb.settings(d.settings, t)]);
        break;
      }
      default: return NextResponse.json({ error: 'unknown_op' }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'db_error' }, { status: 500 });
  }
}
