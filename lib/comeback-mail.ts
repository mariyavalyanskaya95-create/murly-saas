// Разовий особистий лист від Марії тим, хто зареєструвався 7-11.12.2026 і нічого не почав (список зі зведення бота).
// Українською, з hello@murly.com.ua. Один раз на людину (privateMetadata.comebackMailed). Запускається з /api/cron/remind.
import { clerkClient } from '@clerk/nextjs/server';
import { mailReady } from './shop-server';
import { canMail, markMailed } from './mail-gate';

const SITE = 'https://murly.com.ua';
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
// адреса → звертання (кличний відмінок)
const LIST: [string, string][] = [
  ['katamusta@gmail.com', 'Катю'],
  ['mihajlukanna692@gmail.com', 'Анно'],
  ['kseniya.fesh@gmail.com', 'Ксеніє'],
  ['05irinaklimenko@gmail.com', 'Ірино'],
  ['polhard97@ukr.net', 'Наталіє'],
  ['dariagulia08@gmail.com', 'Даріє'],
  ['yulialviv888@gmail.com', 'Юліє'],
];
// не раніше цього моменту, щоб лист не пішов уночі
const START = Date.parse('2026-12-15T07:00:00+02:00');

export const COMEBACK_SUBJECT = 'Murly: усе для англійської в одному місці (і питання до вас)';

export function comebackHtml(name: string) {
  const p = (t: string, m = '0 0 10px') => `<p style="margin:${m}">${t}</p>`;
  const li = (items: string[]) => `<ol style="margin:0 0 10px;padding-left:22px">${items.map((s) => `<li style="margin:0 0 6px">${s}</li>`).join('')}</ol>`;
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1B2140;font-size:16px;line-height:1.55">
${p(`Вітаю, ${name}!`, '0 0 12px')}
${p('Я Марія, засновниця Murly. Ви нещодавно зареєструвалися на <a href="' + SITE + '" style="color:#534AB7">murly.com.ua</a>, дякую! Пишу особисто, щоб коротко показати, як усім користуватися.')}
${p('Ми зібрали в одному місці все для вивчення й викладання англійської. Більше не треба тримати мільйон посилань на різні сайти: уроки, ігри, історії, аудіо, домашка й розклад тепер на одній платформі.')}
${p('<b>Якщо ви вчитель:</b>', '16px 0 6px')}
${li([
  '«Уроки» → «Урок за хвилину»: обираєте рівень і тему й отримуєте готовий урок на 60 хвилин. Або натисніть «Урок з файлу», і сайт сам зробить урок з вашого Word чи PDF.',
  '«Учні» → «Посилання для учнів»: надішліть його учням чи батькам, і вони самі з’являться у вашому кабінеті.',
  'На уроці натисніть «Задати учню»: домашка-гра перевіряється сама, а ви бачите бали й помилки.',
])}
${p('А ще в кабінеті є розклад, облік оплат, Telegram-бот з нагадуваннями і ваша сторінка, через яку нові учні записуються на пробний урок.')}
${p('<b>Якщо ви вчитеся самі:</b>', '16px 0 6px')}
${li([
  `Пройдіть тест на рівень, це 10 хвилин: <a href="${SITE}/level-test" style="color:#534AB7">murly.com.ua/level-test</a>`,
  'Читайте історії з героями: натисніть на будь-яке слово, і побачите переклад.',
  'Тренуйте граматику, слова й пісні, а до НМТ готуйтеся на пробних тестах.',
])}
${p('Платформа оновлюється щодня: ми додаємо нові уроки й можливості майже кожен день. Зараз усе безкоштовно.', '16px 0 10px')}
${p('І дуже прошу про одне: напишіть у відповідь, чого вам не вистачає. Що було незрозуміло? Що шукали й не знайшли? Ми читаємо кожен відгук і враховуємо його.')}
${p('Дякую!<br>Марія, Murly<br><a href="' + SITE + '" style="color:#534AB7">murly.com.ua</a>', '16px 0 0')}
</div>`;
}

export async function comebackMails() {
  if (!mailReady() || Date.now() < START) return { skipped: true };
  const c = await clerkClient();
  const users = await c.users.getUserList({ emailAddress: LIST.map((x) => x[0]), limit: 50 }).catch(() => null);
  let sent = 0;
  for (const [mail, name] of LIST) {
    const u = users?.data.find((x) => x.emailAddresses.some((e) => e.emailAddress.toLowerCase() === mail));
    if (!u) continue; // акаунт видалили: не пишемо
    if ((u.privateMetadata as { comebackMailed?: boolean })?.comebackMailed) continue;
    if (!canMail(u)) continue; // не більше одного листа на добу
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: 'Марія з Murly <hello@murly.com.ua>', reply_to: 'hello@murly.com.ua', to: [mail], subject: COMEBACK_SUBJECT, html: comebackHtml(name) }),
    }).catch(() => null);
    if (r?.ok) {
      sent++;
      await markMailed(c, u.id);
      await c.users.updateUserMetadata(u.id, { privateMetadata: { comebackMailed: true } }).catch(() => null);
    } else console.error('comeback mail failed', mail, r?.status);
    await sleep(600);
  }
  return { sent };
}
