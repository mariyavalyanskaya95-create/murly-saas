import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { newToken, RESULT_LEVELS } from '@/lib/trial-result';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
const str = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);
const list = (v: unknown) => (Array.isArray(v) ? v : []).map((x) => str(x, 140)).filter(Boolean).slice(0, 8);
const num = (v: unknown, max: number) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n > 0 ? Math.min(n, max) : null; };

// Підсумки пробних уроків учителя
export async function GET() {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  const rows = await db.query(`trial_results?teacher_id=eq.${enc(userId)}&order=created_at.desc&limit=50&select=token,name,level,created_at,student_id`).catch(() => []);
  return NextResponse.json({ results: rows });
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  let b: Record<string, unknown>; try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  if (b.op === 'delete') {
    const t = str(b.token, 40);
    if (!/^[a-z0-9]{8,40}$/.test(t)) return NextResponse.json({ error: 'bad' }, { status: 400 });
    await db.deleteWhere(`trial_results?token=eq.${enc(t)}&teacher_id=eq.${enc(userId)}`).catch(() => null);
    return NextResponse.json({ ok: true });
  }
  const name = str(b.name, 60); const level = str(b.level, 4);
  if (name.length < 1 || !RESULT_LEVELS.includes(level)) return NextResponse.json({ error: 'fields' }, { status: 400 });
  let studentId: string | null = null;
  if (b.studentId && /^[0-9a-f-]{36}$/i.test(String(b.studentId))) {
    const s = await db.query(`students?id=eq.${enc(String(b.studentId))}&teacher_id=eq.${enc(userId)}&select=id`).catch(() => []);
    if (s[0]) studentId = String(s[0].id);
  }
  const token = newToken();
  await db.insert('trial_results', [{
    token, teacher_id: userId, student_id: studentId, name, age: str(b.age, 20) || null, level,
    strengths: list(b.strengths), improve: list(b.improve), plan: String(b.plan ?? '').trim().slice(0, 1500) || null,
    per_week: num(b.perWeek, 7), price: num(b.price, 100000), minutes: num(b.minutes, 180),
    lang: ['uk', 'ru', 'en'].includes(String(b.lang)) ? String(b.lang) : 'uk',
  }]);
  return NextResponse.json({ ok: true, token });
}
