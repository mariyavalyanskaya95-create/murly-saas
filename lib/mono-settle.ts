// Надходження на картку або банку monobank: шукаємо код замовлення в коментарі, звіряємо суму і надсилаємо матеріали.
import { db } from './db';
import { codesIn } from './mono';
import { getJar, markPaid, orderCode, type Order } from './shop-server';
import { getProduct } from './shop';
import { esc, notifyTeacher } from './telegram';

export type Item = { id?: string; amount?: number; currencyCode?: number; comment?: string; description?: string };

export async function settle(it: Item) {
  // лише надходження в гривнях
  if (!(Number(it.amount) > 0) || (it.currencyCode && it.currencyCode !== 980)) return false;
  const codes = codesIn(`${it.comment || ''} ${it.description || ''}`);
  if (!codes.length) return false;
  const open = (await db.query('shop_orders?status=in.(pending,claimed,waitlist)&select=*&order=created_at.desc&limit=300').catch(() => [])) as Order[];
  const o = open.find((x) => codes.includes(orderCode(x.id)) && Number(it.amount) >= x.amount * 100);
  if (!o) return false;
  const r = await markPaid(o.id, 'monobank', String(it.id || '')).catch(() => null);
  const owners = await db.query('teacher_settings?is_owner=eq.true&select=teacher_id').catch(() => []);
  const p = getProduct(o.product);
  for (const w of owners) {
    await notifyTeacher(String(w.teacher_id), () => `Оплата прийшла: <b>${esc(p?.name.uk || o.product)}</b>, ${Number(it.amount) / 100} ₴\nКод ${orderCode(o.id)}, ${esc(o.email)}\n${r && 'ok' in r ? 'Матеріали надіслано автоматично.' : 'Лист не надіслався, натисни «Надіслати ще раз».'}`,
      () => ({ text: 'Замовлення', url: 'https://murly.com.ua/teacher/shop' })).catch(() => null);
  }
  return true;
}

// Запасний шлях: якщо банк не надіслав подію, самі дивимось виписку банки (monobank дозволяє раз на хвилину)
export async function settleFromJar(since: string) {
  const token = process.env.MONO_TOKEN;
  const jar = (await getJar()).split('/').pop();
  if (!token || !jar) return false;
  const api = async (p: string) => {
    const r = await fetch(`https://api.monobank.ua${p}`, { headers: { 'X-Token': token }, cache: 'no-store', signal: AbortSignal.timeout(8000) }).catch(() => null);
    return r?.ok ? r.json().catch(() => null) : null;
  };
  const info = (await api('/personal/client-info')) as { jars?: { id: string; sendId?: string }[] } | null;
  const id = info?.jars?.find((j) => String(j.sendId || '').split('/').pop() === jar)?.id;
  if (!id) return false;
  const from = Math.max(Math.floor(new Date(since).getTime() / 1000) - 60, Math.floor(Date.now() / 1000) - 30 * 86400);
  const items = (await api(`/personal/statement/${id}/${from}`)) as Item[] | null;
  let done = false;
  for (const it of Array.isArray(items) ? items : []) done = (await settle(it).catch(() => false)) || done;
  return done;
}
