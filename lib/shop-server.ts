// Магазин міні-продуктів: замовлення, видача доступу і лист покупцю (Resend).
// Оплату підключимо, коли буде ФОП: тоді провайдер викличе markPaid, а поки власниця позначає оплату вручну.
import { db, dbReady } from './db';
import { getProduct } from './shop';
import { getDoc } from './printables';
import { PAID_IDS, PAID_SET } from './mock/ids';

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
// Посилання на банку monobank із готовою сумою і кодом замовлення в коментарі.
// Сторінка банку приймає суму від 10 до 29 999 ₴; код читаємо без різниці, великі чи малі літери.
export async function getJar() {
  if (!dbReady()) return '';
  const r = await db.query('app_secrets?key=eq.shop_jar&select=value').catch(() => []);
  const v = String(r[0]?.value || '').trim();
  return /^https:\/\/send\.monobank\.ua\/jar\/[\w-]{4,40}$/.test(v) ? v : '';
}
export const jarLink = (jar: string, amount: number, code: string) => (jar && amount >= 10 && amount <= 29999 ? `${jar}?a=${amount}&t=${code}` : '');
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
  const F = 'font-family:Arial,Helvetica,sans-serif;color:#1B2140';
  const docs = p.docs.map((d) => getDoc(d)).filter(Boolean).map((d) => `<div style="${F};font-size:16px;line-height:1.4;padding:12px 16px;margin:0 0 8px;background:#EEF0FA;border-radius:14px"><b>${o.lang === 'ru' ? d!.title.ru : d!.title.uk}</b></div>`).join('') + (o.product === PAID_SET ? `<div style="${F};font-size:16px;line-height:1.4;padding:12px 16px;margin:0 0 8px;background:#EEF0FA;border-radius:14px"><b>${L(o.lang, { uk: `Закриті пробні НМТ, варіанти ${PAID_IDS[0]}-${PAID_IDS[PAID_IDS.length - 1]}`, ru: `Закрытые пробные НМТ, варианты ${PAID_IDS[0]}-${PAID_IDS[PAID_IDS.length - 1]}`, en: `Closed mock NMT tests ${PAID_IDS[0]}-${PAID_IDS[PAID_IDS.length - 1]}` })}</b></div>` : '');
  const hi = L(o.lang, { uk: 'Дякуємо за покупку!', ru: 'Спасибо за покупку!', en: 'Thank you for your purchase!' });
  const intro = L(o.lang, { uk: 'Кіт Murly вже все склав для тебе. Відкрий матеріал, читай онлайн або натисни «Друк або PDF», щоб зберегти чи роздрукувати.', ru: 'Кот Murly уже всё сложил для тебя. Открой материал, читай онлайн или нажми «Печать или PDF», чтобы сохранить или распечатать.', en: 'The Murly cat has packed everything for you. Open the material, read it online, or press the print button to save it as a PDF.' });
  const both = L(o.lang, { uk: 'Є дві версії: українською і російською. Мову можна змінити кнопкою УКР / РУС угорі.', ru: 'Есть две версии: на украинском и на русском. Язык можно сменить кнопкой УКР / РУС вверху.', en: 'Explanations come in Ukrainian and Russian. Switch with the УКР / РУС buttons at the top.' });
  const btn = L(o.lang, { uk: 'Відкрити матеріали', ru: 'Открыть материалы', en: 'Open the materials' });
  const keep = L(o.lang, { uk: 'Посилання твоє назавжди, збережи цей лист. Якщо кнопка не працює, скопіюй адресу:', ru: 'Ссылка твоя навсегда, сохрани это письмо. Если кнопка не работает, скопируй адрес:', en: 'The link is yours forever, so keep this email. If the button does not work, copy this address:' });
  const q = o.lang === 'ru' ? '?lang=ru' : o.lang === 'en' ? '?lang=en' : '';
  const more = L(o.lang, { uk: 'Хочеш одразу потренуватися?', ru: 'Хочешь сразу потренироваться?', en: 'Want to practise right away?' });
  const links = ([
    ['/level-test', { uk: 'Дізнатися свій рівень', ru: 'Узнать свой уровень', en: 'Find out your level' }],
    ['/grammar/trainer', { uk: 'Тренажери граматики', ru: 'Тренажёры грамматики', en: 'Grammar trainers' }],
    ['/songs', { uk: 'Англійська через пісні', ru: 'Английский по песням', en: 'English through songs' }],
  ] as const).map(([h, t]) => `<p style="${F};font-size:15px;margin:0 0 8px"><a href="${SITE}${h}${q}" style="color:#534AB7;font-weight:bold">${L(o.lang, t)}</a></p>`).join('');
  const help = L(o.lang, { uk: 'Щось не відкрилося або є питання? Просто дай відповідь на цей лист, ми допоможемо.', ru: 'Что-то не открылось или есть вопрос? Просто ответь на это письмо, мы поможем.', en: 'Something did not open or you have a question? Just reply to this email and we will help.' });
  // таблиці й стилі в тегах: так лист однаково виглядає в Gmail, Outlook і на телефоні
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:0;background:#EEF0FA">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EEF0FA"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:2px solid #1B2140;border-radius:24px">
<tr><td align="center" bgcolor="#DDE3FB" style="background:#DDE3FB;border-radius:22px 22px 0 0;padding:26px 24px 20px">
<img src="${SITE}/mail/cat-heart.png" width="132" height="132" alt="Murly" style="display:block;border:0;margin:0 auto 10px">
<div style="${F};font-size:28px;line-height:1.2;font-weight:bold">${hi}</div></td></tr>
<tr><td style="padding:24px">
<p style="${F};font-size:16px;line-height:1.55;margin:0 0 18px">${intro}</p>${docs}
<p style="${F};font-size:15px;line-height:1.5;margin:12px 0 0">${both}</p>
<table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:20px auto"><tr><td bgcolor="#534AB7" style="background:#534AB7;border-radius:999px"><a href="${link}" style="display:inline-block;padding:15px 32px;font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:bold;color:#ffffff;text-decoration:none">${btn}</a></td></tr></table>
<p style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:#5a607a;margin:0">${keep}<br><a href="${link}" style="color:#534AB7;word-break:break-all">${link}</a></p>
<div style="border-top:1px solid #DDE3FB;margin:22px 0"></div>
<p style="${F};font-size:17px;font-weight:bold;margin:0 0 12px">${more}</p>${links}
<div style="border-top:1px solid #DDE3FB;margin:22px 0"></div>
<p style="${F};font-size:15px;line-height:1.55;margin:0">${help}</p></td></tr></table>
<p style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#5a607a;margin:16px 0 0"><a href="${SITE}${q}" style="color:#5a607a">murly.com.ua</a></p>
</td></tr></table></body></html>`;
}

export async function sendOrderMail(o: Order) {
  if (!mailReady()) return { error: 'no_mail_key' } as const;
  const p = getProduct(o.product);
  if (!p) return { error: 'no_product' } as const;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.SHOP_FROM || 'Murly <hello@murly.com.ua>', reply_to: 'hello@murly.com.ua', to: [o.email], subject: `Murly: ${L(o.lang, p.name)}`, html: mailHtml(o) }),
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
export async function sendPlacedMail(o: Order, details: string, jar = '') {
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
  const pay = jarLink(jar, o.amount, code);
  const payBtn = pay ? `<p><a href="${pay.replace(/&/g, '&amp;')}" style="display:inline-block;background:#1B2140;color:#fff;padding:14px 26px;border-radius:999px;text-decoration:none;font-weight:bold">${L(o.lang, { uk: `Оплатити ${o.amount} ₴`, ru: `Оплатить ${o.amount} ₴`, en: `Pay ${o.amount} ₴` })}</a></p><p style="font-size:14px">${L(o.lang, { uk: 'Картка будь-якого банку, Apple Pay або Google Pay. Сума і код уже вписані, не змінюй їх. Або звичайним переказом:', ru: 'Карта любого банка, Apple Pay или Google Pay. Сумма и код уже вписаны, не меняй их. Или обычным переводом:', en: 'Any bank card, Apple Pay or Google Pay. The amount and code are filled in, please keep them. Or by a regular transfer:' })}</p>` : '';
  const btn = L(o.lang, { uk: 'Сторінка замовлення', ru: 'Страница заказа', en: 'Order page' });
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1B2140"><h2 style="color:#534AB7">Murly</h2><p><b>${hi}</b></p><p>${L(o.lang, p.name)}, ${o.amount} ₴</p>${payBtn}<ol>${steps}</ol><p><a href="${link}" style="display:inline-block;background:#534AB7;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:bold">${btn}</a></p><p style="font-size:13px;color:#5a607a">${L(o.lang, { uk: 'Якщо щось не так, просто відповідай на цей лист.', ru: 'Если что-то не так, просто ответь на это письмо.', en: 'If something is wrong, just reply to this email.' })}</p></div>`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.SHOP_FROM || 'Murly <hello@murly.com.ua>', to: [o.email], subject: `Murly: ${hi}`, html }),
  });
  return r.ok ? ({ ok: true } as const) : ({ error: `resend_${r.status}` } as const);
}
