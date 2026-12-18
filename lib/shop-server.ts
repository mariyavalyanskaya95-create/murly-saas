// Магазин міні-продуктів: замовлення, видача доступу і лист покупцю (Resend).
// Оплату підключимо, коли буде ФОП: тоді провайдер викличе markPaid, а поки власниця позначає оплату вручну.
import { db, dbReady } from './db';
import { getProduct } from './shop';
import { getDoc } from './printables';

const enc = encodeURIComponent;
const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://murly.com.ua';
export const payReady = () => Boolean(process.env.SHOP_PAY_PROVIDER);

// Поки немає ФОП: оплата переказом за реквізитами, які власниця вписує в кабінеті (/teacher/shop)
export async function getPayDetails() {
  if (!dbReady()) return '';
  const r = await db.query('app_secrets?key=eq.shop_pay_details&select=value').catch(() => []);
  return String(r[0]?.value || '').trim();
}
export async function setPayDetails(text: string) {
  const v = text.trim().slice(0, 600);
  await db.deleteWhere('app_secrets?key=eq.shop_pay_details');
  if (v) await db.insert('app_secrets', [{ key: 'shop_pay_details', value: v }]);
  return v;
}
// короткий код замовлення для коментаря до переказу
export const orderCode = (id: string) => id.replace(/-/g, '').slice(0, 6).toUpperCase();
export const mailReady = () => Boolean(process.env.RESEND_API_KEY);

export type Order = { id: string; product: string; email: string; name?: string; lang: string; amount: number; status: string; token: string; created_at: string; paid_at?: string; sent_at?: string };

export async function createOrder(product: string, email: string, name: string, lang: string, manual = false) {
  const p = getProduct(product);
  if (!p || !dbReady()) return null;
  const rows = await db.insertReturning('shop_orders', [{ product, email: email.trim().toLowerCase().slice(0, 200), name: name.slice(0, 80) || null, lang, amount: p.price, status: payReady() || manual ? 'pending' : 'waitlist', provider: manual ? 'transfer' : null }]);
  return (rows?.[0] as Order) ?? null;
}

export async function orderByToken(token: string) {
  if (!dbReady() || !/^[0-9a-f]{20,64}$/.test(token)) return null;
  const r = await db.query(`shop_orders?token=eq.${enc(token)}&select=*&limit=1`);
  return (r[0] as Order) ?? null;
}

export async function listOrders() {
  return (await db.query('shop_orders?select=*&order=created_at.desc&limit=200')) as Order[];
}

const L = (lang: string, t: { uk: string; ru: string; en: string }) => (lang === 'ru' ? t.ru : lang === 'en' ? t.en : t.uk);

function mailHtml(o: Order) {
  const p = getProduct(o.product)!;
  const link = `${SITE}/get/${o.token}`;
  const docs = p.docs.map((d) => getDoc(d)).filter(Boolean).map((d) => `<li>${o.lang === 'ru' ? d!.title.ru : d!.title.uk}</li>`).join('');
  const hi = L(o.lang, { uk: 'Дякуємо за покупку!', ru: 'Спасибо за покупку!', en: 'Thank you for your purchase!' });
  const intro = L(o.lang, { uk: 'Ось твої матеріали. Відкрий посилання, обери файл і натисни «Друк або PDF».', ru: 'Вот твои материалы. Открой ссылку, выбери файл и нажми «Печать или PDF».', en: 'Here are your materials. Open the link, choose a file and press “Print or PDF”.' });
  const btn = L(o.lang, { uk: 'Відкрити матеріали', ru: 'Открыть материалы', en: 'Open the materials' });
  const keep = L(o.lang, { uk: 'Посилання діє завжди, збережи цей лист.', ru: 'Ссылка действует всегда, сохрани это письмо.', en: 'The link never expires, keep this email.' });
  const q = o.lang === 'ru' ? '?lang=ru' : o.lang === 'en' ? '?lang=en' : '';
  const more = L(o.lang, { uk: 'Ще безкоштовно на Murly:', ru: 'Ещё бесплатно на Murly:', en: 'More for free on Murly:' });
  const free = ([
    ['/level-test', { uk: 'Тест на рівень англійської', ru: 'Тест на уровень английского', en: 'English level test' }],
    ['/grammar/trainer', { uk: 'Тренажери граматики зі 100 завдань', ru: 'Тренажёры грамматики на 100 заданий', en: '100-task grammar trainers' }],
    ['/songs', { uk: 'Англійська через пісні', ru: 'Английский по песням', en: 'English through songs' }],
  ] as const).map(([h, t]) => `<li><a href="${SITE}${h}${q}" style="color:#534AB7">${L(o.lang, t)}</a></li>`).join('');
  const reg = L(o.lang, { uk: 'Зареєструйся, і тобі будуть доступні всі уроки, вправи й ігри без обмежень. Зараз усе безкоштовно.', ru: 'Зарегистрируйся, и тебе будут доступны все уроки, упражнения и игры без ограничений. Сейчас всё бесплатно.', en: 'Sign up to get all lessons, exercises and games with no limits. Everything is free right now.' });
  const regBtn = L(o.lang, { uk: 'Зареєструватися', ru: 'Зарегистрироваться', en: 'Sign up' });
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1B2140">
<h2 style="color:#534AB7">Murly</h2><p><b>${hi}</b></p><p>${L(o.lang, p.name)}</p><ul>${docs}</ul><p>${intro}</p>
<p><a href="${link}" style="display:inline-block;background:#534AB7;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">${btn}</a></p>
<p style="font-size:13px;color:#5a607a">${keep}<br>${link}</p>
<hr style="border:none;border-top:1px solid #e3e1f0;margin:22px 0">
<p><b>${more}</b></p><ul>${free}</ul>
<p>${reg}</p>
<p><a href="${SITE}/sign-up?role=student&redirect_url=%2Flearn" style="color:#534AB7;font-weight:bold">${regBtn}</a></p></div>`;
}

export async function sendOrderMail(o: Order) {
  if (!mailReady()) return { error: 'no_mail_key' } as const;
  const p = getProduct(o.product);
  if (!p) return { error: 'no_product' } as const;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.SHOP_FROM || 'Murly <hello@murly.com.ua>', to: [o.email], subject: `Murly: ${L(o.lang, p.name)}`, html: mailHtml(o) }),
  });
  if (!r.ok) return { error: `resend_${r.status}` } as const;
  await db.patchWhere(`shop_orders?id=eq.${enc(o.id)}`, { status: 'sent', sent_at: new Date().toISOString() });
  return { ok: true } as const;
}

// Оплата підтверджена (вручну власницею або провайдером): позначаємо й одразу надсилаємо лист
export async function markPaid(id: string, provider = 'manual', ref = '') {
  const r = await db.query(`shop_orders?id=eq.${enc(id)}&select=*&limit=1`);
  const o = r[0] as Order | undefined;
  if (!o) return { error: 'not_found' } as const;
  await db.patchWhere(`shop_orders?id=eq.${enc(id)}`, { status: 'paid', paid_at: o.paid_at || new Date().toISOString(), provider, provider_ref: ref || null });
  return sendOrderMail({ ...o, status: 'paid' });
}

// Лист «оплата відкрита» тим, хто записався до того, як з'явилися реквізити
export async function sendPayMail(o: Order) {
  if (!mailReady()) return { error: 'no_mail_key' } as const;
  const p = getProduct(o.product);
  if (!p) return { error: 'no_product' } as const;
  const link = `${SITE}/get/${o.token}`;
  const hi = L(o.lang, { uk: 'Оплату відкрито!', ru: 'Оплата открыта!', en: 'Payment is open!' });
  const text = L(o.lang, { uk: 'Ти записувався(лась) на матеріали Murly. Тепер їх можна купити: відкрий посилання, там реквізити, сума і код для коментаря. Після оплати файли прийдуть на пошту.', ru: 'Ты записывался(лась) на материалы Murly. Теперь их можно купить: открой ссылку, там реквизиты, сумма и код для комментария. После оплаты файлы придут на почту.', en: 'You signed up for Murly materials. You can now buy them: open the link to see the payment details, amount and reference code. After payment the files arrive in your inbox.' });
  const btn = L(o.lang, { uk: 'Перейти до оплати', ru: 'Перейти к оплате', en: 'Go to payment' });
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1B2140"><h2 style="color:#534AB7">Murly</h2><p><b>${hi}</b></p><p>${L(o.lang, p.name)}, ${o.amount} ₴</p><p>${text}</p><p><a href="${link}" style="display:inline-block;background:#534AB7;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">${btn}</a></p></div>`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.SHOP_FROM || 'Murly <hello@murly.com.ua>', to: [o.email], subject: `Murly: ${L(o.lang, p.name)}`, html }),
  });
  if (!r.ok) return { error: `resend_${r.status}` } as const;
  await db.patchWhere(`shop_orders?id=eq.${enc(o.id)}`, { status: 'pending', provider: 'transfer' });
  return { ok: true } as const;
}

// Лист одразу після оформлення замовлення: сума, картка, код і посилання, щоб покупець не загубив реквізити
export async function sendPlacedMail(o: Order, details: string) {
  if (!mailReady()) return { error: 'no_mail_key' } as const;
  const p = getProduct(o.product);
  if (!p) return { error: 'no_product' } as const;
  const link = `${SITE}/get/${o.token}`;
  const code = orderCode(o.id);
  const card = details.replace(/[^\d]/g, '').length >= 16 ? details.replace(/[^\d]/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ') : details;
  const hi = L(o.lang, { uk: `Замовлення ${code} оформлено`, ru: `Заказ ${code} оформлен`, en: `Order ${code} placed` });
  const steps = [
    L(o.lang, { uk: `Переказ <b>${o.amount} ₴</b> на картку <b>${card}</b>`, ru: `Перевод <b>${o.amount} ₴</b> на карту <b>${card}</b>`, en: `Transfer <b>${o.amount} ₴</b> to card <b>${card}</b>` }),
    L(o.lang, { uk: `У коментарі до переказу код <b>${code}</b>`, ru: `В комментарии к переводу код <b>${code}</b>`, en: `Put the code <b>${code}</b> in the payment comment` }),
    L(o.lang, { uk: 'Матеріали прийдуть на цю пошту за кілька хвилин після оплати', ru: 'Материалы придут на эту почту через несколько минут после оплаты', en: 'The materials arrive in this inbox a few minutes after payment' }),
  ].map((s) => `<li style="margin-bottom:6px">${s}</li>`).join('');
  const btn = L(o.lang, { uk: 'Сторінка замовлення', ru: 'Страница заказа', en: 'Order page' });
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1B2140"><h2 style="color:#534AB7">Murly</h2><p><b>${hi}</b></p><p>${L(o.lang, p.name)}, ${o.amount} ₴</p><ol>${steps}</ol><p><a href="${link}" style="display:inline-block;background:#534AB7;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">${btn}</a></p><p style="font-size:13px;color:#5a607a">${L(o.lang, { uk: 'Якщо щось не так, просто відповідай на цей лист.', ru: 'Если что-то не так, просто ответь на это письмо.', en: 'If something is wrong, just reply to this email.' })}</p></div>`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.SHOP_FROM || 'Murly <hello@murly.com.ua>', to: [o.email], subject: `Murly: ${hi}`, html }),
  });
  return r.ok ? ({ ok: true } as const) : ({ error: `resend_${r.status}` } as const);
}
