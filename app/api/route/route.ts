import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { getLang } from '@/lib/i18n-server';
import { isTopic, mergeMarks, routeLevel, routeTopics } from '@/lib/route';
import { L, SITE, esc, notifyParent, notifyStudent } from '@/lib/telegram';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
type Row = Record<string, unknown>;
const UUID = /^[0-9a-f-]{36}$/i;

// Позначки учня зберігаються за акаунтом (user_id), а поки акаунта немає, за карткою (s:<id>)
const ownersOf = (s: Row) => [s.user_id ? String(s.user_id) : '', `s:${s.id}`].filter(Boolean);
const ownerOf = (s: Row) => (s.user_id ? String(s.user_id) : `s:${s.id}`);

async function marksFor(owners: string[]) {
  if (!owners.length) return {};
  const rows = await db.query(`route_progress?owner=in.(${owners.map((o) => `"${o}"`).map(enc).join(',')})&select=*`).catch(() => []);
  return mergeMarks(rows);
}
async function teacherStudent(userId: string, sid: string) {
  if (!UUID.test(sid)) return null;
  const r = await db.query(`students?id=eq.${enc(sid)}&teacher_id=eq.${enc(userId)}&select=id,user_id,level,name`).catch(() => []);
  return r[0] ?? null;
}

export async function GET(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  const lang = getLang();
  const sid = new URL(req.url).searchParams.get('student');
  if (sid) {
    const s = await teacherStudent(userId, sid);
    if (!s) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    const [marks, reports] = await Promise.all([
      marksFor(ownersOf(s)),
      db.query(`lesson_reports?student_id=eq.${enc(sid)}&order=day.desc,created_at.desc&limit=20&select=*`).catch(() => []),
    ]);
    return NextResponse.json({ topics: routeTopics(lang), level: routeLevel(String(s.level || '')), marks, reports });
  }
  // учень: свій акаунт і всі картки в учителів
  const studs = await db.query(`students?user_id=eq.${enc(userId)}&select=id,user_id,level`).catch(() => []);
  const owners = [userId, ...studs.map((s) => `s:${s.id}`)];
  const ids = studs.map((s) => String(s.id));
  const [marks, reports] = await Promise.all([
    marksFor(owners),
    ids.length ? db.query(`lesson_reports?student_id=in.(${ids.map(enc).join(',')})&order=day.desc,created_at.desc&limit=10&select=day,topics,words,word_list,mood,hw,text`).catch(() => []) : Promise.resolve([]),
  ]);
  return NextResponse.json({ topics: routeTopics(lang), level: routeLevel(String(studs[0]?.level || '')), marks, reports });
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  let b: Row; try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const now = new Date().toISOString();

  // тренажер пройдено: від 70% правильних тема «вивчена», інакше «вчу»; «вивчено» не знижуємо
  if (b.op === 'drill') {
    const slug = String(b.slug || ''); const score = Math.max(0, Math.round(Number(b.score) || 0)); const total = Math.max(1, Math.round(Number(b.total) || 1));
    if (!isTopic(slug)) return NextResponse.json({ error: 'topic' }, { status: 400 });
    const status = score / total >= 0.7 ? 'done' : 'learning';
    const cur = await db.query(`route_progress?owner=eq.${enc(userId)}&topic=eq.${enc(slug)}&select=status,score`).catch(() => []);
    if (cur[0]?.status === 'done' && status !== 'done') return NextResponse.json({ ok: true, status: 'done' });
    await db.upsert('route_progress', [{ owner: userId, topic: slug, status, score, total, by: 'drill', at: now }]);
    return NextResponse.json({ ok: true, status });
  }

  // позначка вручну: учитель для учня або учень для себе; status null знімає позначку
  if (b.op === 'set') {
    const topic = String(b.topic || '');
    if (!isTopic(topic)) return NextResponse.json({ error: 'topic' }, { status: 400 });
    let owner = userId; let by = 'self';
    if (b.student) {
      const s = await teacherStudent(userId, String(b.student));
      if (!s) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
      owner = ownerOf(s); by = 'teacher';
      // знімаємо позначки з обох ключів, щоб старі не «воскресали»
      if (b.status == null) { for (const o of ownersOf(s)) await db.deleteWhere(`route_progress?owner=eq.${enc(o)}&topic=eq.${enc(topic)}`).catch(() => null); return NextResponse.json({ ok: true }); }
    }
    if (b.status == null) { await db.deleteWhere(`route_progress?owner=eq.${enc(owner)}&topic=eq.${enc(topic)}`).catch(() => null); return NextResponse.json({ ok: true }); }
    const status = b.status === 'learning' ? 'learning' : 'done';
    await db.upsert('route_progress', [{ owner, topic, status, by, at: now, score: null, total: null }]);
    return NextResponse.json({ ok: true });
  }

  // звіт після уроку: теми стають «вивченими», звіт бачить учень у кабінеті
  if (b.op === 'report') {
    const s = await teacherStudent(userId, String(b.student || ''));
    if (!s) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    const topics = (Array.isArray(b.topics) ? b.topics : []).map(String).filter(isTopic).slice(0, 12);
    const day = /^\d{4}-\d{2}-\d{2}$/.test(String(b.day)) ? String(b.day) : now.slice(0, 10);
    const num = (v: unknown, max: number) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : null; };
    const hw = ['done', 'partly', 'no', 'none'].includes(String(b.hw)) ? String(b.hw) : null;
    // слова з уроку: короткий список en → переклад
    const wl = (Array.isArray(b.wordList) ? b.wordList : []).slice(0, 60).map((w) => ({ en: String((w as Row)?.en ?? '').slice(0, 120), uk: String((w as Row)?.uk ?? '').slice(0, 120) })).filter((w) => w.en);
    const text = String(b.text ?? '').trim().slice(0, 2000) || null;
    const row = { teacher_id: userId, student_id: String(s.id), day, topics, words: num(b.words, 500) ?? (wl.length || null), word_list: wl.length ? wl : null, mood: b.mood ? num(b.mood, 5) : null, hw, text, sent: !!b.notify };
    await db.insert('lesson_reports', [row]).catch(async () => { const { word_list: _a, sent: _b, ...old } = row; await db.insert('lesson_reports', [old]); });
    if (topics.length) await db.upsert('route_progress', topics.map((topic) => ({ owner: ownerOf(s), topic, status: 'done', by: 'lesson', at: now, score: null, total: null })));
    // повідомлення: учню, якщо вчитель залишив галочку; батькам тільки за окремою галочкою
    const names = routeTopics('uk');
    const msg = (l: string) => {
      const tn = topics.map((x) => routeTopics(l === 'ru' ? 'ru' : l === 'en' ? 'en' : 'uk').find((r) => r.slug === x)?.title ?? names.find((r) => r.slug === x)?.title ?? x);
      return [
        `<b>${L(l, { uk: 'Підсумок уроку', ru: 'Итог урока', en: 'Lesson summary' })}</b>`,
        tn.length ? `${L(l, { uk: 'Теми', ru: 'Темы', en: 'Topics' })}: ${esc(tn.join(', '))}` : '',
        wl.length ? `${L(l, { uk: 'Нові слова', ru: 'Новые слова', en: 'New words' })}: ${esc(wl.slice(0, 12).map((w) => w.en).join(', '))}${wl.length > 12 ? '…' : ''}` : '',
        text ? esc(text) : '',
      ].filter(Boolean).join('\n');
    };
    let parent = false;
    if (b.notify) await notifyStudent(String(s.id), msg, (l) => ({ text: L(l, { uk: 'Відкрити кабінет', ru: 'Открыть кабинет', en: 'Open my space' }), url: `${SITE}/student` })).catch(() => null);
    if (b.parent) parent = !!(await notifyParent(String(s.id), msg).catch(() => false));
    return NextResponse.json({ ok: true, parent });
  }
  if (b.op === 'unreport') {
    const id = String(b.id || '');
    if (!UUID.test(id)) return NextResponse.json({ error: 'bad' }, { status: 400 });
    await db.deleteWhere(`lesson_reports?id=eq.${enc(id)}&teacher_id=eq.${enc(userId)}`).catch(() => null);
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ error: 'op' }, { status: 400 });
}
