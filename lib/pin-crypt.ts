// PIN учня зберігаємо зашифрованим (AES-256-GCM), а не хешем: учитель має бачити й копіювати його в кабінеті.
// Ключ PIN_SECRET живе тільки у Vercel. Поки його немає, усе працює як раніше (відкритий PIN).
// Старі відкриті PIN читаються далі й шифруються щоденним завданням (encryptOldPins).
import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from 'crypto';
import { db, dbReady } from './db';

const PREFIX = 'v1.';
const secret = () => process.env.PIN_SECRET || '';
const key = () => createHash('sha256').update(`murly-pin:${secret()}`).digest();
export const pinCryptReady = () => secret().length >= 24;

export function sealPin(pin: string): string {
  if (!pinCryptReady() || !pin || pin.startsWith(PREFIX)) return pin;
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', key(), iv);
  const body = Buffer.concat([c.update(pin, 'utf8'), c.final()]);
  return PREFIX + Buffer.concat([iv, c.getAuthTag(), body]).toString('base64url');
}

export function openPin(v: unknown): string {
  const s = String(v ?? '');
  if (!s.startsWith(PREFIX)) return s;
  try {
    const b = Buffer.from(s.slice(PREFIX.length), 'base64url');
    const d = createDecipheriv('aes-256-gcm', key(), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
  } catch { return ''; }
}

export function samePin(stored: unknown, typed: string): boolean {
  const a = createHash('sha256').update(openPin(stored).toLowerCase()).digest();
  const b = createHash('sha256').update(typed.toLowerCase()).digest();
  return Boolean(openPin(stored)) && timingSafeEqual(a, b);
}

// один раз зашифрувати PIN, збережені раніше
export async function encryptOldPins(): Promise<number> {
  if (!pinCryptReady() || !dbReady()) return 0;
  const rows = await db.query('students?login_pin=not.is.null&login_pin=not.like.v1.*&select=id,login_pin');
  for (const r of rows) {
    await db.patchWhere(`students?id=eq.${encodeURIComponent(String(r.id))}&login_pin=eq.${encodeURIComponent(String(r.login_pin))}`, { login_pin: sealPin(String(r.login_pin)) });
  }
  return rows.length;
}
