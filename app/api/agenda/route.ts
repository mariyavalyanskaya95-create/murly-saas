import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
const UUID = /^[0-9a-f-]{36}$/i;
type Row = Record<string, unknown>;

// План уроку: що буде на занятті (текст, посилання, картинки, файли, уроки з бібліотеки).
// Пункти з private: true бачить тільки вчитель.
export type AgendaItem = { id: string; kind: 'text' | 'link' | 'image' | 'file' | 'lesson'; text?: string; url?: string; title?: string; private?: boolean; done?: boolean };

const KINDS = ['text', 'link', 'image', 'file', 'lesson'];
const okUrl = (u: unknown) => { const s = String(u ?? '').trim(); return /^https?:\/\/\S{3,1900}$/.test(s) || /^\/[\w\-/?=&.%#]{1,300}$/.test(s) ? s : ''; };
function clean(list: unknown): AgendaItem[] {
  return (Array.isArray(list) ? list : []).slice(0, 60).map((x) => x as Row).filter((x) => KINDS.includes(String(x.kind))).map((x) => {
    const it: AgendaItem = { id: String(x.id || crypto.randomUUID()).slice(0, 40), kind: x.kind as AgendaItem['kind'] };
    if (x.text) it.text = String(x.text).slice(0, 4000);
    if (x.title) it.title = String(x.title).slice(0, 200);
    const u = okUrl(x.url); if (u) it.url = u;
    if (x.private) it.private = true;
    if (x.done) it.done = true;
    return it;
  }).filter((x) => x.kind === 'text' ? !!x.text : !!x.url);
}
const forStudent = (items: unknown) => clean(items).filter((x) => !x.private && x.kind !== 'lesson');

export async function GET(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  const url = new URL(req.url);

  // вчитель: на які уроки вже є план (для позначок у розкладі)
  if (url.searchParams.get('marks')) {
    const r = await db.query(`lesson_agenda?teacher_id=eq.${enc(userId)}&select=lesson_id,items&order=updated_at.desc&limit=500`).catch(() => []);
    return NextResponse.json({ marks: Object.fromEntries(r.map((x) => [String(x.lesson_id), clean(x.items).length])) });
  }

  // учень: план найближчого уроку (від години тому і далі)
  if (url.searchParams.get('mine')) {
    const studs = await db.query(`students?user_id=eq.${enc(userId)}&select=id`).catch(() => []);
    if (!studs.length) return NextResponse.json({ items: [] });
    const since = new Date(Date.now() - 90 * 60000).toISOString();
    const ls = await db.query(`lessons?student_id=in.(${studs.map((s) => enc(String(s.id))).join(',')})&status=eq.planned&start=gte.${enc(since)}&order=start.asc&limit=5&select=id,start,topic`).catch(() => []);
    for (const l of ls) {
      const a = await db.query(`lesson_agenda?lesson_id=eq.${enc(String(l.id))}&select=items`).catch(() => []);
      const items = a[0] ? forStudent(a[0].items) : [];
      if (items.length) return NextResponse.json({ lesson: { id: l.id, start: l.start, topic: l.topic ?? null }, items });
    }
    return NextResponse.json({ items: [] });
  }

  const lid = url.searchParams.get('lesson') || '';
  if (!UUID.test(lid)) return NextResponse.json({ error: 'bad' }, { status: 400 });
  const l = (await db.query(`lessons?id=eq.${enc(lid)}&select=id,teacher_id,student_id,start`).catch(() => []))[0];
  if (!l) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  const a = (await db.query(`lesson_agenda?lesson_id=eq.${enc(lid)}&select=items,updated_at`).catch(() => []))[0];
  if (l.teacher_id === userId) {
    // ще не заповнений: підкажемо останній план цього учня (щоб продовжити з того місця)
    let prev: { items: AgendaItem[]; at: string } | null = null;
    if (!a) {
      const r = await db.query(`lesson_agenda?student_id=eq.${enc(String(l.student_id))}&teacher_id=eq.${enc(userId)}&order=updated_at.desc&limit=1&select=items,updated_at`).catch(() => []);
      if (r[0]) prev = { items: clean(r[0].items), at: String(r[0].updated_at) };
    }
    return NextResponse.json({ role: 'teacher', items: a ? clean(a.items) : [], updatedAt: a?.updated_at ?? null, prev });
  }
  const own = await db.query(`students?id=eq.${enc(String(l.student_id))}&user_id=eq.${enc(userId)}&select=id`).catch(() => []);
  if (!own.length) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  return NextResponse.json({ role: 'student', items: a ? forStudent(a.items) : [] });
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  let b: Row; try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const lid = String(b.lesson || '');
  if (!UUID.test(lid)) return NextResponse.json({ error: 'bad' }, { status: 400 });
  const l = (await db.query(`lessons?id=eq.${enc(lid)}&teacher_id=eq.${enc(userId)}&select=id,student_id`).catch(() => []))[0];
  if (!l) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  const items = clean(b.items);
  await db.upsert('lesson_agenda', [{ lesson_id: lid, teacher_id: userId, student_id: String(l.student_id), items, updated_at: new Date().toISOString() }]);
  return NextResponse.json({ ok: true, n: items.length });
}
