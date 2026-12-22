// PIN учня зберігаємо зашифрованим (AES-256-GCM), а не хешем: учитель має бачити й копіювати його в кабінеті.
// Старі відкриті PIN читаються далі й шифруються щоденним завданням (encryptOldPins).
import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from 'crypto';
import { db, dbReady } from './db';

const PREFIX = 'v1.';
// Ключ беремо з PIN_SECRET, а поки його немає, з секрету бази, який і так живе лише у Vercel.
// Читаємо обома ключами: якщо PIN_SECRET додадуть пізніше, старі PIN не зламаються.
const secrets = () => [process.env.PIN_SECRET, process.env.SUPABASE_SERVICE_ROLE_KEY].filter((x): x is string => Boolean(x && x.length >= 24));
const keyOf = (secret: string) => createHash('sha256').update(`murly-pin:${secret}`).digest();
export const pinCryptReady = () => secrets().length > 0;

export function sealPin(pin: string): string {
  if (!pinCryptReady() || !pin || pin.startsWith(PREFIX)) return pin;
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', keyOf(secrets()[0]), iv);
  const body = Buffer.concat([c.update(pin, 'utf8'), c.final()]);
  return PREFIX + Buffer.concat([iv, c.getAuthTag(), body]).toString('base64url');
}

export function openPin(v: unknown): string {
  const s = String(v ?? '');
  if (!s.startsWith(PREFIX)) return s;
  const b = Buffer.from(s.slice(PREFIX.length), 'base64url');
  for (const secret of secrets()) {
    try {
      const d = createDecipheriv('aes-256-gcm', keyOf(secret), b.subarray(0, 12));
      d.setAuthTag(b.subarray(12, 28));
      return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8');
    } catch { /* інший ключ */ }
  }
  return '';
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
    const sealed = sealPin(String(r.login_pin));
    if (openPin(sealed) !== String(r.login_pin)) continue; // не розшифрувалося назад: не чіпаємо
    await db.patchWhere(`students?id=eq.${encodeURIComponent(String(r.id))}&login_pin=eq.${encodeURIComponent(String(r.login_pin))}`, { login_pin: sealed });
  }
  return rows.length;
}
