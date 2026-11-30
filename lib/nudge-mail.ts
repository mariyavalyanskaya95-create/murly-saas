// Один лист учителю, який зареєструвався 2+ дні тому і ще не додав жодного учня (демо не рахуємо).
// Шлемо один раз (privateMetadata.nudgeMailed). Вмикаємо, коли Марія погодить текст (NUDGE_ON).
import { clerkClient } from '@clerk/nextjs/server';
import { db } from './db';
import { mailReady } from './shop-server';

export const NUDGE_ON = true;

const SITE = 'https://murly.com.ua';
const START = Date.parse('2026-11-20T00:00:00+02:00'); // старіших не чіпаємо, їм ішов лист-привітання
const enc = encodeURIComponent;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const NUDGE_SUBJECT = 'Допомогти підключити першого учня?';

export function nudgeHtml(name: string) {
  const p = (t: string, m = '0 0 10px') => `<p style="margin:${m}">${t}</p>`;
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#1B2140;font-size:16px;line-height:1.5">
<h2 style="color:#534AB7;margin:0 0 12px">Murly</h2>
${p(`${name ? name + ', в' : 'В'}и зареєструвалися в Murly, але ще не додали жодного учня.`)}
${p('Це займає хвилину:')}
${p('1. Натисніть «Додати учня» і впишіть ім’я.', '0 0 4px')}
${p('2. Скопіюйте готове повідомлення і надішліть учню або батькам у Telegram чи Viber.', '0 0 4px')}
${p('3. Учень заходить за номером і PIN, бачить домашку, слова й ігри.', '0 0 14px')}
<p style="margin:18px 0"><a href="${SITE}/teacher/students" style="display:inline-block;background:#534AB7;color:#fff;padding:14px 26px;border-radius:999px;text-decoration:none;font-weight:bold">Додати учня</a></p>
${p('Щось не виходить або незрозуміло? Просто дайте відповідь на цей лист, допоможемо.')}
<p style="font-size:13px;color:#8a90a8">Murly · ${SITE}</p></div>`;
}

const escName = (s: string) => s.replace(/[<>&"]/g, '').trim().slice(0, 40);

export async function nudgeTeachers() {
  if (!NUDGE_ON || !mailReady()) return { skipped: true };
  const c = await clerkClient();
  const list = await c.users.getUserList({ orderBy: '-created_at', limit: 200 });
  const now = Date.now();
  let sent = 0;
  for (const u of list.data) {
    if (u.createdAt < START || now - u.createdAt < 2 * 864e5) continue;
    const priv = (u.privateMetadata ?? {}) as { nudgeMailed?: boolean };
    if (priv.nudgeMailed) continue;
    const meta = (u.unsafeMetadata ?? {}) as { role?: string };
    if (meta.role === 'student') continue;
    const mail = (u.primaryEmailAddress?.emailAddress || u.emailAddresses?.[0]?.emailAddress || '').toLowerCase();
    if (!mail || mail.endsWith('@pupil.murly.com.ua') || mail === 'mariavalyanskaya@gmail.com') continue;
    const isPupil = (await db.query(`students?user_id=eq.${enc(u.id)}&select=id&limit=1`).catch(() => [])).length > 0;
    if (isPupil) continue;
    const st = await db.query(`students?teacher_id=eq.${enc(u.id)}&select=profile`).catch(() => null);
    if (!st) continue;
    const real = (st as { profile?: { demo?: boolean } | null }[]).filter((s) => !s.profile?.demo).length;
    if (real > 0) { await c.users.updateUserMetadata(u.id, { privateMetadata: { nudgeMailed: true } }).catch(() => null); continue; }
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.SHOP_FROM || 'Murly <hello@murly.com.ua>', reply_to: 'hello@murly.com.ua', to: [mail], subject: NUDGE_SUBJECT, html: nudgeHtml(escName(u.firstName || '')) }),
    }).catch(() => null);
    if (r?.ok) { sent++; await c.users.updateUserMetadata(u.id, { privateMetadata: { nudgeMailed: true } }).catch(() => null); }
    else console.error('nudge mail failed', u.id, r?.status);
    await sleep(600);
  }
  return { sent };
}
