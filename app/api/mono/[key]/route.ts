import { NextResponse } from 'next/server';
import { dbReady } from '@/lib/db';
import { monoKey, monoReady } from '@/lib/mono';
import { settle, type Item } from '@/lib/mono-settle';

export const dynamic = 'force-dynamic';

// monobank перевіряє адресу GET-запитом
export async function GET(_req: Request, props: { params: Promise<{ key: string }> }) {
  const params = await props.params;
  return new NextResponse(monoReady() && params.key === monoKey() ? 'ok' : 'no', { status: monoReady() && params.key === monoKey() ? 200 : 404 });
}

export async function POST(req: Request, props: { params: Promise<{ key: string }> }) {
  const params = await props.params;
  if (!monoReady() || params.key !== monoKey() || !dbReady()) return new NextResponse('no', { status: 404 });
  let b: { type?: string; data?: { statementItem?: Item } };
  try { b = await req.json(); } catch { return NextResponse.json({ ok: true }); }
  const it = b?.data?.statementItem;
  // лише надходження в гривнях
  if (b?.type !== 'StatementItem' || !it || !(Number(it.amount) > 0) || (it.currencyCode && it.currencyCode !== 980)) return NextResponse.json({ ok: true });
  await settle(it);
  return NextResponse.json({ ok: true });
}
