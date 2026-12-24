// Доступ до закритих пробних НМТ: оплачений набір «Усе для НМТ».
// 1) cookie з токеном замовлення (ставить /api/nmt-access за посиланням зі сторінки покупки),
// 2) або вхід в акаунт з тією самою підтвердженою поштою, на яку оформлено покупку,
// 3) власниця бачить усе.
import { cookies } from 'next/headers';
import { currentUser } from '@clerk/nextjs/server';
import { db, dbReady } from '../db';
import { orderByToken, type Order } from '../shop-server';
import { isOwnerTeacher } from '../ai-check';
import { PAID_SET } from './ids';

export const NMT_COOKIE = 'murly_nmt';
export const opensNmt = (o: Order | null) => Boolean(o && o.product === PAID_SET && ['paid', 'sent'].includes(o.status));

export async function hasNmtSet(): Promise<boolean> {
  const token = (await cookies()).get(NMT_COOKIE)?.value;
  if (token && opensNmt(await orderByToken(token).catch(() => null))) return true;
  const u = await currentUser().catch(() => null);
  if (!u) return false;
  if (await isOwnerTeacher(u.id).catch(() => false)) return true;
  if (!dbReady()) return false;
  for (const e of u.emailAddresses) {
    if (e.verification?.status !== 'verified') continue;
    const r = await db.query(`shop_orders?email=eq.${encodeURIComponent(e.emailAddress.toLowerCase())}&product=eq.${PAID_SET}&status=in.(paid,sent)&select=id&limit=1`).catch(() => []);
    if (r.length) return true;
  }
  return false;
}
