import { openPin, samePin, sealPin } from './pin-crypt';
import { aiCheck, aiReady, isOwnerTeacher, type AiNote } from './ai-check';
// Серверні дані для кабінету учня і запрошень
import { addCoins } from './coins';
import { db, dbReady } from './db';
import { grade, normalizeSections, type Answers, type Section } from './exercise';
import { lessonSections, type Block } from './lesson';
import { L, SITE, esc, notifyTeacher, studentLink } from './telegram';

import { uniqLessons } from './lesson-dedupe';
import { localizeHw, localizeHwText } from './content/hw-localize';
const enc = encodeURIComponent;
type Row = Record<string, unknown>;

export type StudentLesson = { id: string; start: string; duration: number; topic?: string; link: string; status: string };
export type StudentWord = { id: string; en: string; uk: string; example?: string; box?: number; due?: string; at?: string };
export type StudentHomework = {
  id: string; title: string; instructions?: string; kind: 'game' | 'text' | 'exercise' | 'lesson' | 'mock'; items?: Section[] | Block[]; answers?: Answers; overrides?: Record<string, boolean>;
  game?: 'quiz' | 'match' | 'anagram' | 'cards' | (string & {}); direction?: 'en' | 'uk';
  due?: string; status: 'assigned' | 'done' | 'checked'; score?: number; total?: number; answer?: string; feedback?: string;
  note?: string; // заметки й питання учня до вчителя
  passUsed?: boolean; // учень уже взяв +1 день за монетки
  files?: { name: string; url: string }[]; studentFiles?: { name: string; url: string }[]; wordList?: { en: string; uk: string }[];
};
export type Enrollment = {
  studentId: string; name: string; level: string; teacherName: string;
  loginPhone?: string; loginPin?: string;
  adult: boolean; nmt: boolean;
  passOk: boolean; // можна взяти «пропуск» за монетки
  tgLinked: boolean; tgLink: string; // Telegram-сповіщення
  tz?: string; // часовий пояс учня
  materials: { at: string; files: { url: string; name: string }[] }[];
  lessons: StudentLesson[]; words: StudentWord[]; homework: StudentHomework[];
};

// Прив’язати акаунт учня до картки, яку створив учитель
export async function claimInvite(code: string, userId: string): Promise<'ok' | 'not_found' | 'taken' | 'own' | 'no_db'> {
  if (!dbReady()) return 'no_db';
  const rows = await db.query(`students?invite_code=eq.${enc(code)}&select=id,teacher_id,user_id`);
  const s = rows[0];
  if (!s) return 'not_found';
  if (s.teacher_id === userId) return 'own';
  if (s.user_id && s.user_id !== userId) return 'taken';
  if (!s.user_id) await db.patchWhere(`students?id=eq.${enc(String(s.id))}`, { user_id: userId });
  return 'ok';
}

export async function inviteInfo(code: string) {
  if (!dbReady()) return null;
  const rows = await db.query(`students?invite_code=eq.${enc(code)}&select=name,teacher_id,user_id`);
  const s = rows[0];
  if (!s) return null;
  const t = await db.query(`teacher_settings?teacher_id=eq.${enc(String(s.teacher_id))}&select=name`);
  return { studentName: String(s.name), teacherName: String(t[0]?.name || ''), joined: Boolean(s.user_id) };
}

export async function isStudent(userId: string) {
  if (!dbReady()) return false;
  const rows = await db.query(`students?user_id=eq.${enc(userId)}&select=id&limit=1`);
  return rows.length > 0;
}

export async function isTeacher(userId: string) {
  if (!dbReady()) return false;
  const [s, t] = await Promise.all([
    db.query(`students?teacher_id=eq.${enc(userId)}&select=id&limit=1`),
    db.query(`teacher_settings?teacher_id=eq.${enc(userId)}&select=teacher_id&limit=1`),
  ]);
  return s.length > 0 || t.length > 0;
}

export async function getEnrollments(userId: string, lang = 'uk'): Promise<Enrollment[]> {
  if (!dbReady()) return [];
  const students = await db.query(`students?user_id=eq.${enc(userId)}&select=*`);
  const since = new Date(Date.now() - 2 * 3600 * 1000).toISOString();
  return Promise.all(students.map(async (s: Row) => {
    const sid = enc(String(s.id));
    const [lessons, words, settings, homework, notes] = await Promise.all([
      db.query(`lessons?student_id=eq.${sid}&status=eq.planned&start=gte.${enc(since)}&order=start.asc&limit=20&select=*`).then(uniqLessons),
      db.query(`words?student_id=eq.${sid}&order=at.desc&select=id,en,uk,example,at,srs_box,srs_due`).catch(() => db.query(`words?student_id=eq.${sid}&order=at.desc&select=id,en,uk,example,at`)),
      db.query(`teacher_settings?teacher_id=eq.${enc(String(s.teacher_id))}&select=name,link`),
      db.query(`homework?student_id=eq.${sid}&order=created_at.desc&limit=30&select=*`).catch(() => []),
      db.query(`notes?student_id=eq.${sid}&files=not.is.null&order=at.desc&limit=30&select=at,files`).catch(() => []),
    ]);
    const tLink = String(settings[0]?.link || '');
    return {
      studentId: String(s.id),
      name: String(s.name),
      level: String(s.level),
      teacherName: String(settings[0]?.name || ''),
      loginPhone: s.login_phone ? String(s.login_phone) : undefined,
      adult: Boolean(s.is_adult), nmt: Boolean(s.nmt),
      passOk: !s.is_adult && !s.pass_off,
      tgLinked: Boolean(s.tg_chat_id), tgLink: studentLink(String(s.id), lang), tz: s.tz ? String(s.tz) : undefined,
      loginPin: openPin(s.login_pin) || undefined,
      // документи, з якими працювали на уроках (текст нотаток учню не показуємо)
      materials: notes.map((n) => ({ at: String(n.at), files: ((n.files as { url: string; name: string }[] | null) ?? []).filter((f) => f && f.url) })).filter((m) => m.files.length),
      lessons: lessons.map((l) => ({
        id: String(l.id), start: String(l.start), duration: Number(l.duration), status: String(l.status),
        topic: l.topic ? String(l.topic) : undefined,
        link: String(l.link || s.link || tLink || ''),
      })),
      words: words.map((w) => ({ id: String(w.id), en: String(w.en), uk: String(w.uk), example: w.example ? String(w.example) : undefined, box: Number(w.srs_box) || 0, due: w.srs_due ? String(w.srs_due) : undefined, at: w.at ? String(w.at) : undefined })),
      homework: homework.map((h) => ({
        id: String(h.id), title: String(h.title), kind: h.kind === 'text' ? 'text' : h.kind === 'exercise' ? 'exercise' : h.kind === 'lesson' ? 'lesson' : h.kind === 'mock' ? 'mock' : 'game',
        items: localizeHw(h.kind === 'exercise' ? normalizeSections(h.items as Section[] | null) : (h.items as Section[] | Block[] | null) ?? undefined, lang), answers: (h.answers as Answers | null) ?? undefined, overrides: (h.overrides as Record<string, boolean> | null) ?? undefined,
        instructions: localizeHwText(h.instructions ? String(h.instructions) : undefined, lang),
        files: (h.files as StudentHomework['files'] | null) ?? undefined, studentFiles: (h.student_files as StudentHomework['files'] | null) ?? undefined, wordList: (h.word_list as StudentHomework['wordList'] | null) ?? undefined,
        game: (h.game as StudentHomework['game']) ?? undefined, direction: (h.direction as StudentHomework['direction']) ?? undefined,
        due: h.due ? String(h.due) : undefined, status: h.status as StudentHomework['status'],
        score: h.score == null ? undefined : Number(h.score), total: h.total == null ? undefined : Number(h.total),
        note: h.student_note ? String(h.student_note) : undefined, passUsed: Boolean(h.pass_used_at),
        answer: h.answer ? String(h.answer) : undefined, feedback: h.feedback ? String(h.feedback) : undefined,
      })),
    };
  }));
}

// Учень здає домашку: перевіряємо, що завдання належить саме йому
export async function submitHomework(userId: string, id: string, p: { score?: number; total?: number; answer?: string; answers?: Answers }) {
  if (!dbReady()) return false;
  const hw = await db.query(`homework?id=eq.${enc(id)}&select=id,student_id,teacher_id,title,status,kind,items,answers,overrides,ai_notes,done_at`);
  if (!hw[0]) return false;
  const st = await db.query(`students?id=eq.${enc(String(hw[0].student_id))}&user_id=eq.${enc(userId)}&select=id,name`);
  if (!st[0]) return false;
  // вчителю в Telegram: учень здав домашку (лише перша здача)
  const tell = (score?: number, total?: number) => hw[0].done_at ? Promise.resolve() : notifyTeacher(String(hw[0].teacher_id), (l) =>
    `${esc(String(st[0].name))} ${L(l, { uk: 'здав(ла) домашку', ru: 'сдал(а) домашку', en: 'handed in' })}: <b>${esc(String(hw[0].title || ''))}</b>${total ? ` (${score}/${total})` : ''}`,
    (l) => ({ text: L(l, { uk: 'Перевірити', ru: 'Проверить', en: 'Review' }), url: `${SITE}/teacher/review` }));
  const patch: Record<string, unknown> = { done_at: new Date().toISOString() };
  if (hw[0].status !== 'checked') patch.status = 'done';
  // Вправу перевіряємо на сервері, бал від клієнта не приймаємо
  if ((hw[0].kind === 'exercise' || hw[0].kind === 'lesson') && p.answers && typeof p.answers === 'object') {
    const clean: Answers = {};
    Object.entries(p.answers).slice(0, 500).forEach(([k, v]) => { if (/^\d+\.\d+\.\d+$/.test(k)) clean[k] = String(v).slice(0, 4000); });
    // ручні зарахування вчителя зберігаємо лише для відповідей, які не змінились
    const prevA = (hw[0].answers as Answers | null) ?? {};
    const ov: Record<string, boolean> = {};
    Object.entries((hw[0].overrides as Record<string, boolean> | null) ?? {}).forEach(([k, v]) => { if (typeof v === 'boolean' && prevA[k] === clean[k]) ov[k] = v; });
    const secs = hw[0].kind === 'lesson' ? lessonSections((hw[0].items as Block[]) ?? []) : (normalizeSections(hw[0].items as Section[] | null) ?? []);
    // автоперевірка ІІ відповідей без ключа (лише кабінет власниці)
    if (aiReady() && await isOwnerTeacher(String(hw[0].teacher_id))) {
      const notes = await aiCheck(secs, clean, ov);
      if (notes) {
        Object.entries(notes).forEach(([k, n]) => { ov[k] = n.ok; });
        const prevN = (hw[0].ai_notes as Record<string, AiNote> | null) ?? {};
        const keep: Record<string, AiNote> = {};
        Object.entries(prevN).forEach(([k, n]) => { if (prevA[k] === clean[k] && k in ov) keep[k] = n; });
        patch.ai_notes = { ...keep, ...notes };
      }
    }
    const g = grade(secs, clean, ov);
    patch.overrides = ov;
    patch.answers = clean; patch.score = g.score; patch.total = g.total;
    await db.patchWhere(`homework?id=eq.${enc(id)}`, patch);
    const coins = await homeworkCoins(userId, hw[0].done_at, g.score, g.total);
    await tell(g.score, g.total);
    return { score: g.score, total: g.total, marks: g.marks, coins };
  }
  if (typeof p.score === 'number' && typeof p.total === 'number') { patch.score = Math.max(0, Math.round(p.score)); patch.total = Math.max(0, Math.round(p.total)); }
  if (typeof p.answer === 'string') patch.answer = p.answer.slice(0, 5000);
  await db.patchWhere(`homework?id=eq.${enc(id)}`, patch);
  const coins = await homeworkCoins(userId, hw[0].done_at, Number(patch.score ?? 1), Number(patch.total ?? 1));
  await tell(patch.score as number | undefined, patch.total as number | undefined);
  return { coins };
}

// монетки за першу здачу домашки: 5 за здачу + до 5 за результат
async function homeworkCoins(userId: string, doneBefore: unknown, score: number, total: number) {
  if (doneBefore) return 0;
  const n = 5 + (total > 0 ? Math.round((Math.max(0, score) / total) * 5) : 5);
  try { await addCoins(userId, n, 'homework', 'homework'); return n; } catch { return 0; }
}

// Учень сам задає номер і PIN для входу з будь-якого пристрою
export async function setOwnPin(userId: string, phone: string, pin: string): Promise<'ok' | 'not_found' | 'pin_taken'> {
  const rows = await db.query(`students?user_id=eq.${enc(userId)}&select=id`);
  if (!rows.length) return 'not_found';
  const same = (await db.query(`students?login_phone=eq.${enc(phone)}&user_id=neq.${enc(userId)}&select=id,login_pin`)).filter((r) => samePin(r.login_pin, pin));
  if (same.length) return 'pin_taken';
  await db.patchWhere(`students?user_id=eq.${enc(userId)}`, { login_phone: phone, login_pin: sealPin(pin), pin_fails: 0, pin_locked_until: null });
  return 'ok';
}

// Що показувати учню: монетки (не дорослим) і НМТ (якщо вчитель позначив)
export async function studentFlags(userId: string): Promise<{ adult: boolean; nmt: boolean; any: boolean }> {
  if (!dbReady()) return { adult: false, nmt: true, any: false };
  const rows = await db.query(`students?user_id=eq.${enc(userId)}&select=is_adult,nmt`).catch(() => []);
  if (!rows.length) return { adult: false, nmt: true, any: false };
  return { adult: rows.every((r) => r.is_adult), nmt: rows.some((r) => r.nmt), any: true };
}

// Інтервальне повторення: правильно → слово повернеться пізніше, помилка → завтра
const SRS_DAYS = [1, 3, 7, 30, 90];
export async function reviewWord(userId: string, wordId: string, ok: boolean) {
  if (!dbReady() || !/^[0-9a-f-]{36}$/i.test(wordId)) return false;
  const w = await db.query(`words?id=eq.${enc(wordId)}&select=id,student_id,srs_box,srs_right,srs_wrong`);
  if (!w[0]) return false;
  const st = await db.query(`students?id=eq.${enc(String(w[0].student_id))}&user_id=eq.${enc(userId)}&select=id`);
  if (!st[0]) return false;
  const box = ok ? Math.min(SRS_DAYS.length - 1, (Number(w[0].srs_box) || 0) + 1) : 0;
  const days = ok ? SRS_DAYS[box] : 1;
  await db.patchWhere(`words?id=eq.${enc(wordId)}`, {
    srs_box: box, srs_due: new Date(Date.now() + days * 86400000).toISOString(),
    srs_right: (Number(w[0].srs_right) || 0) + (ok ? 1 : 0), srs_wrong: (Number(w[0].srs_wrong) || 0) + (ok ? 0 : 1),
  });
  return { box, days };
}

// Заметка учня до домашки (відповіді, питання вчителю). Вчитель отримує повідомлення в Telegram
// Учень сам обирає свій часовий пояс (або його визначає браузер при першому вході)
export async function setStudentTz(userId: string, studentId: string, tz: string) {
  if (!dbReady()) return false;
  const st = await db.query(`students?id=eq.${enc(studentId)}&user_id=eq.${enc(userId)}&select=id`);
  if (!st[0]) return false;
  await db.patchWhere(`students?id=eq.${enc(studentId)}`, { tz });
  return true;
}

export async function saveHomeworkNote(userId: string, id: string, note: string) {
  if (!dbReady()) return false;
  const hw = await db.query(`homework?id=eq.${enc(id)}&select=id,student_id,teacher_id,title,student_note`);
  if (!hw[0]) return false;
  const st = await db.query(`students?id=eq.${enc(String(hw[0].student_id))}&user_id=eq.${enc(userId)}&select=id,name`);
  if (!st[0]) return false;
  const text = note.trim().slice(0, 3000);
  await db.patchWhere(`homework?id=eq.${enc(id)}`, { student_note: text || null });
  if (text && text !== String(hw[0].student_note || '')) {
    await notifyTeacher(String(hw[0].teacher_id), (l) => `📝 ${esc(String(st[0].name))} ${L(l, { uk: 'залишив(ла) нотатку до домашки', ru: 'оставил(а) заметку к домашке', en: 'left a note on homework' })} <b>${esc(String(hw[0].title || ''))}</b>:\n\n${esc(text)}`,
      (l) => ({ text: L(l, { uk: 'Відкрити', ru: 'Открыть', en: 'Open' }), url: `${SITE}/teacher/students/${hw[0].student_id}?tab=hw` }));
  }
  return true;
}

// «Пропуск» за монетки: +1 день до терміну домашки. 30 монеток, не частіше разу на 7 днів, учитель може вимкнути.
export const PASS_PRICE = 30;
export async function useHomeworkPass(userId: string, id: string): Promise<{ ok: true; due: string; coins: number } | { error: string }> {
  if (!dbReady()) return { error: 'db' };
  const hw = await db.query(`homework?id=eq.${enc(id)}&select=id,student_id,teacher_id,title,status,due,pass_used_at`);
  const h = hw[0]; if (!h) return { error: 'not_found' };
  const st = await db.query(`students?id=eq.${enc(String(h.student_id))}&user_id=eq.${enc(userId)}&select=id,name,is_adult,pass_off`);
  const s = st[0]; if (!s) return { error: 'not_found' };
  if (s.is_adult || s.pass_off) return { error: 'off' };
  if (h.status !== 'assigned' || h.pass_used_at) return { error: 'used' };
  const week = new Date(Date.now() - 7 * 864e5).toISOString();
  const recent = await db.query(`homework?student_id=eq.${enc(String(s.id))}&pass_used_at=gte.${enc(week)}&select=id`).catch(() => []);
  if (recent.length) return { error: 'week' };
  const left = await addCoins(userId, -PASS_PRICE, `Пропуск: +1 день до «${String(h.title || '').slice(0, 60)}»`, 'shop');
  if (left < 0) return { error: 'coins' };
  const base = Math.max(h.due ? new Date(String(h.due)).getTime() : Date.now(), Date.now());
  const due = new Date(base + 864e5).toISOString();
  await db.patchWhere(`homework?id=eq.${enc(id)}`, { due, pass_used_at: new Date().toISOString() });
  notifyTeacher(String(h.teacher_id), (l) => `${esc(String(s.name))} ${L(l, { uk: 'взяв(ла) пропуск за монетки: +1 день до', ru: 'взял(а) пропуск за монетки: +1 день к', en: 'used a coin pass: +1 day for' })} <b>${esc(String(h.title || ''))}</b>`).catch(() => null);
  return { ok: true, due, coins: left };
}

// Слова зі словника учня для ігор (Murly Island): лише англійське слово й переклад
export async function myWords(userId: string, limit = 60) {
  if (!dbReady()) return [];
  const st = await db.query(`students?user_id=eq.${enc(userId)}&select=id`);
  if (!st.length) return [];
  const ids = st.map((r: Row) => enc(String(r.id))).join(',');
  const w = await db.query(`words?student_id=in.(${ids})&order=at.desc&limit=${limit}&select=en,uk`).catch(() => []);
  return w.map((r: Row) => ({ en: String(r.en), uk: String(r.uk) })).filter((x: { en: string; uk: string }) => x.en && x.uk && x.en.length <= 30);
}

// Учень сам додає слово чи фразу у свій словник (з пісень, текстів). Повтор слова не дублюємо.
export async function addOwnWord(userId: string, w: { en: string; uk: string; example?: string }) {
  if (!dbReady()) return { error: 'db' } as const;
  const en = w.en.trim().slice(0, 120); const uk = w.uk.trim().slice(0, 200);
  if (!en || !uk) return { error: 'empty' } as const;
  const st = await db.query(`students?user_id=eq.${enc(userId)}&select=id,teacher_id&order=created_at.asc&limit=1`).catch(() => db.query(`students?user_id=eq.${enc(userId)}&select=id,teacher_id&limit=1`));
  if (!st[0]) return { error: 'no_student' } as const;
  const dup = await db.query(`words?student_id=eq.${enc(String(st[0].id))}&en=ilike.${enc(en)}&select=id&limit=1`);
  if (dup[0]) return { ok: true, dup: true } as const;
  await db.insert('words', [{ teacher_id: String(st[0].teacher_id), student_id: String(st[0].id), en, uk, example: (w.example || '').slice(0, 300) || null, srs_due: new Date().toISOString() }]);
  return { ok: true } as const;
}

// Учень прикріплює фото чи файли до домашки (сфотографував зошит, документ): зберігаємо і, якщо ще не здано, здаємо
export async function setHomeworkFiles(userId: string, id: string, files: unknown) {
  if (!dbReady() || !Array.isArray(files)) return false;
  const base = `${process.env.SUPABASE_URL}/storage/v1/object/public/`;
  const clean = files.slice(0, 10).map((f) => f as { name?: unknown; url?: unknown })
    .filter((f) => typeof f.url === 'string' && f.url.startsWith(base))
    .map((f) => ({ name: String(f.name ?? 'file').slice(0, 80), url: String(f.url) }));
  const hw = await db.query(`homework?id=eq.${enc(id)}&select=id,student_id,teacher_id,title,status,done_at`);
  if (!hw[0]) return false;
  const st = await db.query(`students?id=eq.${enc(String(hw[0].student_id))}&user_id=eq.${enc(userId)}&select=id,name`);
  if (!st[0]) return false;
  const patch: Record<string, unknown> = { student_files: clean };
  const first = clean.length && hw[0].status === 'assigned';
  if (first) { patch.status = 'done'; if (!hw[0].done_at) patch.done_at = new Date().toISOString(); }
  await db.patchWhere(`homework?id=eq.${enc(id)}`, patch);
  if (first && !hw[0].done_at) await notifyTeacher(String(hw[0].teacher_id), (l) =>
    `${esc(String(st[0].name))} ${L(l, { uk: 'прикріпив(ла) фото чи файл до домашки', ru: 'прикрепил(а) фото или файл к домашке', en: 'attached a photo or file to the homework' })}: <b>${esc(String(hw[0].title || ''))}</b>`,
    (l) => ({ text: L(l, { uk: 'Перевірити', ru: 'Проверить', en: 'Review' }), url: `${SITE}/teacher/review` })).catch(() => null);
  return { files: clean, status: patch.status ?? hw[0].status };
}
