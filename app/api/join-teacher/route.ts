// Одне посилання вчителя для всіх учнів: учень сам вписує ім'я й телефон, з'являється у вчителя
// і одразу заходить у свій кабінет (вхід за номером і PIN).
//  GET  ?code=xxx            → ім'я вчителя (для сторінки /j/xxx)
//  POST { code, name, phone, level } → новий учень + квиток для входу
import { openPin, sealPin } from '@/lib/pin-crypt';
import { NextResponse } from 'next/server';
import { clerkClient } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { normPhone, randomPin, validPhone } from '@/lib/pin-login';
import { rememberDevice } from '@/lib/device-login';
import { notifyTeacher } from '@/lib/telegram';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const DAY_LIMIT = 40; // захист від спаму: стільки нових учнів за добу по одному посиланню

async function teacherByCode(code: string) {
  if (!/^[a-z0-9]{6,12}$/.test(code)) return null;
  const [row] = await db.query(`teacher_settings?join_code=eq.${enc(code)}&select=teacher_id,name`);
  return row ? { id: String(row.teacher_id), name: String(row.name || '') } : null;
}

export async function GET(req: Request) {
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  const code = (new URL(req.url).searchParams.get('code') || '').toLowerCase();
  const t = await teacherByCode(code).catch(() => null);
  if (!t) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  return NextResponse.json({ ok: true, teacher: t.name.split(' ')[0] });
}

export async function POST(req: Request) {
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  let b: { code?: string; name?: string; phone?: string; level?: string };
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const code = String(b.code || '').toLowerCase();
  const name = String(b.name || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const phone = normPhone(String(b.phone || ''));
  const level = LEVELS.includes(String(b.level)) ? String(b.level) : 'A2';
  if (name.length < 2) return NextResponse.json({ error: 'name' }, { status: 400 });
  if (!validPhone(phone)) return NextResponse.json({ error: 'phone' }, { status: 400 });

  const t = await teacherByCode(code).catch(() => null);
  if (!t) return NextResponse.json({ error: 'not_found' }, { status: 404 });

  // такий учень уже є у цього вчителя: PIN не показуємо (його бачить лише вчитель)
  const mine = await db.query(`students?teacher_id=eq.${enc(t.id)}&login_phone=eq.${phone}&select=id,name`);
  if (mine.some((r) => String(r.name).toLowerCase() === name.toLowerCase())) return NextResponse.json({ error: 'exists' }, { status: 409 });

  const since = new Date(Date.now() - 864e5).toISOString();
  const recent = await db.query(`students?teacher_id=eq.${enc(t.id)}&created_at=gte.${enc(since)}&profile->>joinedVia=eq.link&select=id`).catch(() => []);
  if (recent.length >= DAY_LIMIT) return NextResponse.json({ error: 'limit' }, { status: 429 });

  // ціна заняття як у більшості учнів цього вчителя (вчитель змінить, якщо треба)
  const prices = (await db.query(`students?teacher_id=eq.${enc(t.id)}&select=price,profile`).catch(() => []))
    .filter((r) => !(r.profile as { demo?: boolean } | null)?.demo).map((r) => Number(r.price) || 0).filter(Boolean).sort((a, c) => a - c);
  const price = prices.length ? prices[Math.floor(prices.length / 2)] : 0;

  // PIN, якого ще немає на цьому номері (брат і сестра можуть мати один номер)
  const taken = new Set((await db.query(`students?login_phone=eq.${phone}&select=login_pin`).catch(() => [])).map((r) => openPin(r.login_pin)));
  let pin = randomPin();
  for (let i = 0; i < 20 && taken.has(pin); i++) pin = randomPin();

  const id = crypto.randomUUID();
  const u = await (await clerkClient()).users.createUser({
    emailAddress: [`s-${crypto.randomUUID().slice(0, 12)}@pupil.murly.com.ua`], firstName: name.slice(0, 40),
    skipPasswordRequirement: true, unsafeMetadata: { role: 'student' },
  });
  await db.insert('students', [{
    id, teacher_id: t.id, name, level, price, color: 'sky', pay_mode: 'pre',
    profile: { joinedVia: 'link' }, login_phone: phone, login_pin: sealPin(pin), user_id: u.id, created_at: new Date().toISOString(),
  }]);

  await notifyTeacher(t.id, (l) => l === 'ru'
    ? `Новый ученик по вашей ссылке: ${name} (${level}). Он уже в списке «Ученики».`
    : l === 'en' ? `A new student joined with your link: ${name} (${level}). They are in your Students list.`
    : `Новий учень за вашим посиланням: ${name} (${level}). Він уже в списку «Учні».`).catch(() => null);

  const ticket = await (await clerkClient()).signInTokens.createSignInToken({ userId: u.id, expiresInSeconds: 300 });
  const res = NextResponse.json({ ok: true, ticket: ticket.token, pin, phone });
  return rememberDevice(res, u.id, name.split(' ')[0]).catch(() => res);
}
