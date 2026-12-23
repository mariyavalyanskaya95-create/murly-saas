import { NextResponse } from 'next/server';
import { db, dbReady } from '@/lib/db';
import { mailReady } from '@/lib/shop-server';

export const dynamic = 'force-dynamic';

// Разовий лист першій покупниці з проханням про відгук (текст погодила Марія 22.12).
// Йде лише на це замовлення і лише один раз: thanked_at ставимо до відправки.
const ORDER = 'bb32326f-76b0-4ace-aafb-38edff6b3cf8';
const TEXT = 'Добрий день! Дякую, що обрали граматику Murly 💜 Ми додали до файлу ігри на кожну тему: відкрийте його за тим самим посиланням і наведіть камеру на QR-код. Буду вдячна, якщо напишете у відповідь, що сподобалося, а чого не вистачило.';

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const ok = secret ? req.headers.get('authorization') === `Bearer ${secret}` : (req.headers.get('user-agent') || '').includes('vercel-cron');
  if (!ok) return NextResponse.json({ error: 'auth' }, { status: 401 });
  if (!dbReady() || !mailReady()) return NextResponse.json({ skipped: true });
  const row = `shop_orders?id=eq.${ORDER}`;
  const [o] = await db.claim(`${row}&status=eq.sent&thanked_at=is.null`, { thanked_at: new Date().toISOString() });
  if (!o) return NextResponse.json({ done: true });
  const link = `https://murly.com.ua/get/${o.token}`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.SHOP_FROM || 'Murly <hello@murly.com.ua>', reply_to: 'hello@murly.com.ua', to: [o.email],
      subject: 'Дякуємо за покупку в Murly',
      text: `${TEXT}\n\n${link}`,
      html: `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#1B2140;max-width:560px"><p style="margin:0 0 16px">${TEXT}</p><p style="margin:0"><a href="${link}" style="color:#534AB7;font-weight:bold">Відкрити матеріал</a></p></div>`,
    }),
  });
  // чітка відмова сервісу: лист не пішов, наступного разу можна спробувати ще
  if (!r.ok) { await db.patchWhere(row, { thanked_at: null }); return NextResponse.json({ error: `resend_${r.status}` }, { status: 502 }); }
  return NextResponse.json({ ok: true });
}
