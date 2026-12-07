// Відповіді в онлайн-тренажері до чек-листів: зберігаємо, перевіряємо, показуємо власниці.
import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { getDoc } from '@/lib/printables';
import { buildSheet, checkAnswer, checkChoice } from '@/lib/sheet';
import { demoIds, sheetAccess } from '@/lib/sheet-access';
import { isOwnerTeacher } from '@/lib/ai-check';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
const SID = /^[a-z0-9-]{8,64}$/i;

export async function GET(req: Request) {
  const u = new URL(req.url);
  const doc = u.searchParams.get('doc') || '';
  const sid = u.searchParams.get('sid') || '';
  if (!dbReady() || !getDoc(doc) || !SID.test(sid)) return NextResponse.json({ answers: {} });
  const rows = await db.query(`sheet_answers?doc=eq.${enc(doc)}&sid=eq.${enc(sid)}&select=item,answer,ok`).catch(() => []);
  return NextResponse.json({ answers: Object.fromEntries(rows.map((r) => [r.item, { answer: r.answer, ok: r.ok }])) });
}

export async function POST(req: Request) {
  let b: { op?: string; doc?: string; sid?: string; t?: string; item?: string; answer?: string; lang?: string };
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });

  // власниця: останні відповіді покупців
  if (b.op === 'admin') {
    const { userId } = await auth();
    if (!userId || !(await isOwnerTeacher(userId))) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
    const rows = await db.query('sheet_answers?select=*&order=updated_at.desc&limit=400');
    const ids = [...new Set(rows.map((r) => r.order_id).filter(Boolean))] as string[];
    const orders = ids.length ? await db.query(`shop_orders?id=in.(${ids.map(enc).join(',')})&select=id,email`) : [];
    const mail = Object.fromEntries(orders.map((o) => [o.id, o.email]));
    return NextResponse.json({ rows: rows.map((r) => ({ ...r, email: r.order_id ? mail[r.order_id as string] : null })) });
  }

  const docObj = getDoc(String(b.doc || ''));
  const sid = String(b.sid || '');
  const item = String(b.item || '');
  if (!docObj || !SID.test(sid) || !/^[tcwk]\d+-\d+$/.test(item)) return NextResponse.json({ error: 'bad_input' }, { status: 400 });
  const { parts, keys, shows } = buildSheet(docObj, b.lang === 'ru' ? 'ru' : 'uk');
  const acc = await sheetAccess(docObj.id, b.t);
  if (!acc.full && !demoIds(parts).has(item)) return NextResponse.json({ error: 'locked' }, { status: 403 });

  const answer = String(b.answer ?? '').slice(0, 600);
  const key = keys[item];
  const choice = parts.some((p) => p.type === 'tasks' && p.items.some((x) => x.id === item && x.kind === 'choice'));
  const ok = item.startsWith('c') ? answer === '1' : key ? (choice ? checkChoice(answer, key) : checkAnswer(answer, key)) : null;
  await db.upsert('sheet_answers', [{ doc: docObj.id, sid, item, answer, ok, order_id: acc.orderId ?? null, user_id: acc.userId ?? null, updated_at: new Date().toISOString() }]);
  return NextResponse.json({ ok, key: key && ok === false ? shows[item] || key : undefined });
}
