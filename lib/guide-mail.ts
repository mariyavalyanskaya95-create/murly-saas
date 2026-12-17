// Разовий лист-інструкція тим, хто зареєструвався 12-17.12.2026 і не отримав comeback-листа (текст погодила Марія 17.12).
// З hello@murly.com.ua, раз на людину (privateMetadata.guideMailed), не частіше одного листа на добу (mail-gate).
import { clerkClient } from '@clerk/nextjs/server';
import { db } from './db';
import { mailReady } from './shop-server';
import { canMail, markMailed } from './mail-gate';

const SITE = 'https://murly.com.ua';
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const FROM = Date.parse('2026-12-12T00:00:00+02:00');
const TO = Date.parse('2026-12-18T00:00:00+02:00'); // новіші отримують звичайну серію листів
const START = Date.parse('2026-12-18T07:00:00+02:00'); // перший запуск: cron 18.12 о 8:00
const SKIP = ['mariavalyanskaya@gmail.com'];
const enc = encodeURIComponent;

export const GUIDE_SUBJECT = 'Що можна робити в Murly: коротко';

export function guideHtml() {
  const p = (t: string, m = '0 0 10px') => `<p style="margin:${m}">${t}</p>`;
  const ul = (items: string[]) => `<ul style="margin:0 0 10px;padding-left:22px">${items.map((s) => `<li style="margin:0 0 6px">${s}</li>`).join('')}</ul>`;
  const a = (path: string, text: string) => `<a href="${SITE}${path}" style="color:#534AB7">${text}</a>`;
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1B2140;font-size:16px;line-height:1.55">
${p('<b>Вітаємо!</b>', '0 0 12px')}
${p('Ви нещодавно зареєструвалися в Murly, тож коротко про те, що тут уже є.')}
${p('<b>Для вчителів:</b>', '16px 0 6px')}
${ul([
  'Кабінет: учні, розклад, «Що було на уроці» і домашка, яка перевіряється сама.',
  `Готові ${a('/lessons', 'уроки на 60 хвилин')}. Версію вчителя з відповідями й підказками бачите тільки ви.`,
  `Ігри та ${a('/crosswords', 'кросворди')} зі слів ваших учнів.`,
  `Своя сторінка в ${a('/teachers', 'каталозі вчителів')}: учні записуються на пробний урок самі, без комісій.`,
])}
${p('<b>Для учнів і батьків:</b>', '16px 0 6px')}
${ul([
  `${a('/teachers', 'Каталог вчителів')} із короткими відеоуроками: можна подивитися, як пояснює вчитель, і записатися на пробний.`,
  `${a('/heroes', 'Історії з героями')}, ${a('/series', 'аудіосеріали')} з живими голосами, ${a('/songs', 'розбори пісень')}.`,
  `${a('/nmt', 'Пробні НМТ')} з поясненням кожної відповіді.`,
])}
${p('Зараз усе безкоштовно, а платформа оновлюється щодня.', '16px 0 10px')}
${p('І одне питання: чого вам у Murly не вистачає? Просто дайте відповідь на цей лист, ми читаємо кожен.')}
${p(`Команда Murly<br><a href="${SITE}" style="color:#8a90a8">murly.com.ua</a>`, '16px 0 0')}
</div>`;
}

export async function guideMails() {
  if (!mailReady() || Date.now() < START) return { skipped: true };
  const c = await clerkClient();
  const list = await c.users.getUserList({ orderBy: '-created_at', limit: 200 });
  let sent = 0;
  for (const u of list.data) {
    if (u.createdAt < FROM || u.createdAt >= TO) continue;
    const priv = (u.privateMetadata ?? {}) as { guideMailed?: boolean; comebackMailed?: boolean };
    if (priv.guideMailed || priv.comebackMailed) continue;
    const mail = (u.primaryEmailAddress?.emailAddress || u.emailAddresses?.[0]?.emailAddress || '').toLowerCase();
    if (!mail || mail.endsWith('@pupil.murly.com.ua') || SKIP.includes(mail)) continue;
    // учня, якого веде вчитель, не чіпаємо: йому все показує вчитель
    const isPupil = (await db.query(`students?user_id=eq.${enc(u.id)}&select=id&limit=1`).catch(() => [])).length > 0;
    if (isPupil) { await c.users.updateUserMetadata(u.id, { privateMetadata: { guideMailed: true } }).catch(() => null); continue; }
    if (!canMail(u)) continue; // не більше одного листа на добу: спробуємо завтра
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'Murly <hello@murly.com.ua>', reply_to: 'hello@murly.com.ua', to: [mail], subject: GUIDE_SUBJECT, html: guideHtml() }),
    }).catch(() => null);
    if (r?.ok) {
      sent++;
      await markMailed(c, u.id);
      await c.users.updateUserMetadata(u.id, { privateMetadata: { guideMailed: true } }).catch(() => null);
    } else console.error('guide mail failed', u.id, r?.status);
    await sleep(600);
  }
  return { sent };
}
