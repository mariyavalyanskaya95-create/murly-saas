// Помилка в браузері (сторінка показала «Ой, щось пішло не так»)
import { NextResponse } from 'next/server';
import { alertOwner } from '@/lib/alert';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const site = req.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin') return NextResponse.json({ ok: false }, { status: 403 });
  const b = await req.json().catch(() => null) as { message?: string; path?: string; digest?: string } | null;
  // digest = помилка сервера, про неї вже повідомив instrumentation.ts
  if (b?.message && !b.digest) await alertOwner({ message: String(b.message), path: String(b.path || ''), where: 'browser' });
  return NextResponse.json({ ok: true });
}
