import { NextResponse } from 'next/server';
import { db, dbReady } from '@/lib/db';
import { codesIn, monoKey, monoReady } from '@/lib/mono';
import { markPaid, orderCode, type Order } from '@/lib/shop-server';
import { getProduct } from '@/lib/shop';
import { esc, notifyTeacher } from '@/lib/telegram';

export const dynamic = 'force-dynamic';

// monobank перевіряє адресу GET-запитом
export async function GET(_req: Request, props: { params: Promise<{ key: string }> }) {
  const params = await props.params;
  return new NextResponse(monoReady() && params.key === monoKey() ? 'ok' : 'no', { status: monoReady() && params.key === monoKey() ? 200 : 404 });
}

type Item = { id?: string; amount?: number; currencyCode?: number; comment?: string; description?: string };

export async function POST(req: Request, props: { params: Promise<{ key: string }> }) {
  const params = await props.params;
  if (!monoReady() || params.key !== monoKey() || !dbReady()) return new NextResponse('no', { status: 404 });
  let b: { type?: string; data?: { statementItem?: Item } };
  try { b = await req.json(); } catch { return NextResponse.json({ ok: true }); }
  const it = b?.data?.statementItem;
  // лише надходження в гривнях
  if (b?.type !== 'StatementItem' || !it || !(Number(it.amount) > 0) || (it.currencyCode && it.currencyCode !== 980)) return NextResponse.json({ ok: true });
  const codes = codesIn(`${it.comment || ''} ${it.description || ''}`);
  if (!codes.length) return NextResponse.json({ ok: true });
  const open = (await db.query('shop_orders?status=in.(pending,claimed,waitlist)&select=*&order=created_at.desc&limit=300').catch(() => [])) as Order[];
  const o = open.find((x) => codes.includes(orderCode(x.id)) && Number(it.amount) >= x.amount * 100);
  if (!o) return NextResponse.json({ ok: true });
  const r = await markPaid(o.id, 'monobank', String(it.id || '')).catch(() => null);
  const owners = await db.query('teacher_settings?is_owner=eq.true&select=teacher_id').catch(() => []);
  const p = getProduct(o.product);
  for (const w of owners) {
    await notifyTeacher(String(w.teacher_id), () => `Оплата прийшла: <b>${esc(p?.name.uk || o.product)}</b>, ${Number(it.amount) / 100} ₴\nКод ${orderCode(o.id)}, ${esc(o.email)}\n${r && 'ok' in r ? 'Матеріали надіслано автоматично.' : 'Лист не надіслався, натисни «Надіслати ще раз».'}`,
      () => ({ text: 'Замовлення', url: 'https://murly.com.ua/teacher/shop' })).catch(() => null);
  }
  return NextResponse.json({ ok: true });
}
