// Сповіщення на телефон (Web Push) для застосунку Murly на екрані «Додому».
// Ключі VAPID: зі змінних середовища, а якщо їх немає, сервер один раз створює їх сам і тримає в базі (app_secrets).
import webpush from 'web-push';
import { db, dbReady } from './db';

const enc = encodeURIComponent;
let keys: Promise<{ pub: string; priv: string } | null> | null = null;

async function loadKeys() {
  const envPub = process.env.VAPID_PUBLIC_KEY; const envPriv = process.env.VAPID_PRIVATE_KEY;
  if (envPub && envPriv) return { pub: envPub, priv: envPriv };
  if (!dbReady()) return null;
  const read = async () => {
    const r = await db.query('app_secrets?key=in.(vapid_public,vapid_private)&select=key,value').catch(() => []);
    const pub = r.find((x) => x.key === 'vapid_public')?.value; const priv = r.find((x) => x.key === 'vapid_private')?.value;
    return pub && priv ? { pub: String(pub), priv: String(priv) } : null;
  };
  const have = await read();
  if (have) return have;
  const k = webpush.generateVAPIDKeys();
  // якщо паралельний запит устиг першим, лишаємо його ключі
  await db.insert('app_secrets', [{ key: 'vapid_public', value: k.publicKey }, { key: 'vapid_private', value: k.privateKey }]).catch(() => null);
  return read();
}

async function vapid() {
  if (!keys) keys = loadKeys().catch(() => null);
  const k = await keys;
  if (!k) { keys = null; return null; }
  webpush.setVapidDetails('mailto:hello@murly.com.ua', k.pub, k.priv);
  return k;
}

export async function pushPublicKey() { return (await vapid())?.pub ?? null; }

// HTML з Telegram-повідомлень → простий текст
const plain = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/[\p{Extended_Pictographic}\uFE0F]\s*/gu, '').trim();

type Payload = { title?: string; body: string; url?: string; tag?: string };

// Надіслати всім пристроям цих користувачів. Текст будується під мову кожного пристрою.
export async function pushUsers(userIds: string[], make: (lang: string) => Payload) {
  const ids = Array.from(new Set(userIds.filter(Boolean)));
  if (!ids.length || !dbReady()) return 0;
  if (!(await vapid())) return 0;
  const subs = await db.query(`push_subscriptions?user_id=in.(${ids.map((x) => `"${x}"`).map(enc).join(',')})&select=id,endpoint,p256dh,auth,lang`).catch(() => []);
  let sent = 0;
  await Promise.all(subs.map(async (s) => {
    const p = make(String(s.lang || 'uk'));
    const body = JSON.stringify({ title: p.title || 'Murly', body: plain(p.body).slice(0, 300), url: p.url || '/dashboard', tag: p.tag });
    try {
      await webpush.sendNotification({ endpoint: String(s.endpoint), keys: { p256dh: String(s.p256dh), auth: String(s.auth) } }, body, { TTL: 6 * 3600, urgency: 'normal' });
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await db.deleteWhere(`push_subscriptions?id=eq.${enc(String(s.id))}`).catch(() => null);
    }
  }));
  return sent;
}

// Учню за id картки (його акаунт береться з students.user_id)
export async function pushStudent(studentId: string, make: (lang: string) => Payload) {
  if (!dbReady()) return 0;
  const r = await db.query(`students?id=eq.${enc(studentId)}&select=user_id`).catch(() => []);
  const uid = r[0]?.user_id;
  return uid ? pushUsers([String(uid)], make) : 0;
}
