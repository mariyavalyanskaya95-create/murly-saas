import { NextResponse } from 'next/server';
import { orderByToken } from '@/lib/shop-server';
import { NMT_COOKIE, opensNmt } from '@/lib/mock/access';
import { PAID_IDS } from '@/lib/mock/ids';

export const dynamic = 'force-dynamic';

// Кнопка зі сторінки покупки: запам'ятовує доступ на цьому пристрої і відкриває закритий тест
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const token = q.get('t') || '';
  const to = PAID_IDS.includes(q.get('to') || '') ? q.get('to') : PAID_IDS[0];
  const o = await orderByToken(token).catch(() => null);
  const res = new NextResponse(null, { status: 303, headers: { Location: `/nmt/mock/${to}`, 'Cache-Control': 'no-store' } });
  if (opensNmt(o)) res.cookies.set(NMT_COOKIE, token, { path: '/', maxAge: 60 * 60 * 24 * 400, httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' });
  return res;
}
