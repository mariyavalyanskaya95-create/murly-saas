import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { isOwnerTeacher } from '@/lib/ai-check';
import { setMonoWebhook, monoReady } from '@/lib/mono';
import { settleFromJar } from '@/lib/mono-settle';
import { createOrder, getJar, jarLink, getPayDetails, sendPlacedMail, sendPayMail, listOrders, markPaid, orderByToken, orderCode, payReady, sendOrderMail, setPayDetails, type Order } from '@/lib/shop-server';
import { getProduct } from '@/lib/shop';
import { esc, notifyTeacher } from '@/lib/telegram';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let b: { op?: string; product?: string; email?: string; name?: string; lang?: string; id?: string };
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }

  // покупець: створює замовлення (або запис у лист очікування, поки оплата не підключена)
  if (b.op === 'order') {
    const email = String(b.email || '').trim();
    if (!EMAIL.test(email)) return NextResponse.json({ error: 'bad_email' }, { status: 400 });
    const details = payReady() ? '' : await getPayDetails();
    const o = await createOrder(String(b.product || ''), email, String(b.name || ''), ['uk', 'ru', 'en'].includes(String(b.lang)) ? String(b.lang) : 'uk', Boolean(details)).catch(() => null);
    if (!o) return NextResponse.json({ error: 'not_created' }, { status: 400 });
    // оплата переказом за реквізитами (поки немає ФОП)
    if (details) {
      // одразу: лист покупцю з реквізитами і сповіщення власниці
      const jar = await getJar();
      await sendPlacedMail(o, details, jar).catch(() => null);
      const owners = await db.query('teacher_settings?is_owner=eq.true&select=teacher_id').catch(() => []);
      const p = getProduct(o.product);
      for (const w of owners) {
        await notifyTeacher(String(w.teacher_id), () => `Нове замовлення: <b>${esc(p?.name.uk || o.product)}</b>, ${o.amount} ₴\nКод: <b>${orderCode(o.id)}</b>\nПошта: ${esc(o.email)}\n\nЧекаємо оплату. Якщо переказ прийде з кодом, лист піде сам.`,
          () => ({ text: 'Відкрити замовлення', url: 'https://murly.com.ua/teacher/shop' })).catch(() => null);
      }
    }
    if (details) return NextResponse.json({ ok: true, manual: true, pay: jarLink(await getJar(), o.amount, orderCode(o.id)), details, amount: o.amount, code: orderCode(o.id), token: o.token, auto: monoReady() });
    // TODO: коли буде ФОП і провайдер (WayForPay / monobank) — тут повертаємо посилання на оплату
    return NextResponse.json({ ok: true, soon: !payReady() });
  }

  // сторінка замовлення раз на кілька секунд питає, чи прийшла оплата
  if (b.op === 'status') {
    const o = await orderByToken(String((b as { token?: string }).token || '')).catch(() => null);
    return NextResponse.json({ paid: Boolean(o && ['paid', 'sent'].includes(o.status)) });
  }

  // покупець: «Я оплатив» — повідомляємо власницю, вона перевіряє переказ і підтверджує
  if (b.op === 'claim') {
    const o = await orderByToken(String((b as { token?: string }).token || '')).catch(() => null);
    if (!o) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    if (['pending', 'claimed'].includes(o.status) && (await settleFromJar(o.created_at).catch(() => false))) {
      const now = await orderByToken(o.token).catch(() => null);
      if (now && ['paid', 'sent'].includes(now.status)) return NextResponse.json({ ok: true, paid: true });
    }
    if (o.status === 'pending') {
      await db.patchWhere(`shop_orders?id=eq.${encodeURIComponent(o.id)}`, { status: 'claimed' }).catch(() => null);
      const owners = await db.query('teacher_settings?is_owner=eq.true&select=teacher_id').catch(() => []);
      const p = getProduct(o.product);
      for (const w of owners) {
        await notifyTeacher(String(w.teacher_id), () => `Нове замовлення: <b>${esc(p?.name.uk || o.product)}</b>, ${o.amount} ₴\nКод у коментарі: <b>${orderCode(o.id)}</b>\nПошта: ${esc(o.email)}\n\nПеревір переказ і натисни «Оплачено, надіслати».`,
          () => ({ text: 'Відкрити замовлення', url: 'https://murly.com.ua/teacher/shop' })).catch(() => null);
      }
    }
    return NextResponse.json({ ok: true });
  }

  // власниця: список замовлень, ручне підтвердження оплати, повторна відправка листа
  const { userId } = await auth();
  if (!userId || !(await isOwnerTeacher(userId))) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  if (b.op === 'list') return NextResponse.json({ orders: (await listOrders()).map((o) => ({ ...o, code: orderCode(o.id) })), details: await getPayDetails(), mono: monoReady(), jar: String((await db.query('app_secrets?key=eq.shop_jar&select=value').catch(() => []))[0]?.value || '') });
  if (b.op === 'payMail' && b.id) {
    if (!(await getPayDetails())) return NextResponse.json({ error: 'no_details' }, { status: 400 });
    const r = await db.query(`shop_orders?id=eq.${encodeURIComponent(b.id)}&select=*&limit=1`);
    return r[0] ? NextResponse.json(await sendPayMail(r[0] as Order)) : NextResponse.json({ error: 'not_found' }, { status: 404 });
  }
  if (b.op === 'placedMail' && b.id) {
    const details = await getPayDetails();
    const r = await db.query(`shop_orders?id=eq.${encodeURIComponent(b.id)}&select=*&limit=1`);
    return r[0] && details ? NextResponse.json(await sendPlacedMail(r[0] as Order, details, await getJar())) : NextResponse.json({ error: 'not_found' }, { status: 404 });
  }
  if (b.op === 'monoHook') return NextResponse.json(await setMonoWebhook(new URL(req.url).origin));
  if (b.op === 'setJar') {
    const v = String((b as { jar?: string }).jar || '').trim();
    if (v && !/^https:\/\/send\.monobank\.ua\/jar\/[\w-]{4,40}$/.test(v)) return NextResponse.json({ error: 'bad_jar' }, { status: 400 });
    await db.deleteWhere('app_secrets?key=eq.shop_jar');
    if (v) await db.insert('app_secrets', [{ key: 'shop_jar', value: v }]);
    return NextResponse.json({ ok: true, jar: v });
  }
  if (b.op === 'setPay') return NextResponse.json({ ok: true, details: await setPayDetails(String((b as { details?: string }).details || '')) });
  if (b.op === 'markPaid' && b.id) return NextResponse.json(await markPaid(b.id));
  if (b.op === 'resend' && b.id) {
    const r = await db.query(`shop_orders?id=eq.${encodeURIComponent(b.id)}&select=*&limit=1`);
    return r[0] ? NextResponse.json(await sendOrderMail(r[0] as Order)) : NextResponse.json({ error: 'not_found' }, { status: 404 });
  }
  return NextResponse.json({ error: 'unknown_op' }, { status: 400 });
}
