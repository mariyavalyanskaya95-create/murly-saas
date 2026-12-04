// Хто може користуватися повним тренажером: покупець (за токеном з листа) або власниця сайту.
import { auth } from '@clerk/nextjs/server';
import { PRODUCTS } from './shop';
import { orderByToken } from './shop-server';
import { isOwnerTeacher } from './ai-check';

export async function sheetAccess(docId: string, token?: string | null): Promise<{ full: boolean; orderId?: string; userId?: string }> {
  let userId: string | undefined;
  try { userId = (await auth()).userId ?? undefined; } catch { /* */ }
  if (token) {
    const o = await orderByToken(token).catch(() => null);
    const p = o && PRODUCTS.find((x) => x.id === o.product);
    if (o && p && ['paid', 'sent'].includes(o.status) && p.docs.includes(docId)) return { full: true, orderId: o.id, userId };
  }
  if (userId && (await isOwnerTeacher(userId))) return { full: true, userId };
  return { full: false, userId };
}

// Без доступу відкрита перша частина тренажера: людина бачить, як це працює
export const demoIds = (parts: { items: { id: string }[] }[]) => new Set((parts[0]?.items ?? []).map((i) => i.id));
