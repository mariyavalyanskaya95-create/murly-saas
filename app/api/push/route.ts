import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { pushPublicKey, pushUsers } from '@/lib/push';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
type Row = Record<string, unknown>;

// GET: публічний ключ і чи підписаний цей пристрій (?endpoint=)
export async function GET(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  const key = await pushPublicKey();
  const ep = new URL(req.url).searchParams.get('endpoint');
  let on = false;
  if (ep) on = (await db.query(`push_subscriptions?endpoint=eq.${enc(ep)}&user_id=eq.${enc(userId)}&select=id`).catch(() => [])).length > 0;
  return NextResponse.json({ key, on });
}

// POST: { op: 'subscribe', sub, lang } | { op: 'unsubscribe', endpoint } | { op: 'test', lang }
export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  let b: Row; try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const lang = ['uk', 'ru', 'en'].includes(String(b.lang)) ? String(b.lang) : 'uk';
  if (b.op === 'subscribe') {
    const s = (b.sub || {}) as { endpoint?: string; keys?: { p256dh?: string; auth?: string } };
    const endpoint = String(s.endpoint || '');
    if (!/^https:\/\//.test(endpoint) || endpoint.length > 1000 || !s.keys?.p256dh || !s.keys?.auth) return NextResponse.json({ error: 'bad_sub' }, { status: 400 });
    // той самий пристрій міг належати іншому акаунту: переписуємо
    await db.deleteWhere(`push_subscriptions?endpoint=eq.${enc(endpoint)}`).catch(() => null);
    await db.insert('push_subscriptions', [{ user_id: userId, endpoint, p256dh: String(s.keys.p256dh).slice(0, 200), auth: String(s.keys.auth).slice(0, 100), lang, ua: (req.headers.get('user-agent') || '').slice(0, 200) }]);
    return NextResponse.json({ ok: true });
  }
  if (b.op === 'unsubscribe') {
    await db.deleteWhere(`push_subscriptions?endpoint=eq.${enc(String(b.endpoint || ''))}&user_id=eq.${enc(userId)}`).catch(() => null);
    return NextResponse.json({ ok: true });
  }
  if (b.op === 'lang') {
    await db.patchWhere(`push_subscriptions?endpoint=eq.${enc(String(b.endpoint || ''))}&user_id=eq.${enc(userId)}`, { lang }).catch(() => null);
    return NextResponse.json({ ok: true });
  }
  if (b.op === 'test') {
    const n = await pushUsers([userId], (l) => ({
      body: l === 'ru' ? 'Уведомления работают. Сюда придут уроки, домашка и сообщения.' : l === 'en' ? 'Notifications work. Lessons, homework and messages will show up here.' : 'Сповіщення працюють. Сюди приходитимуть уроки, домашка й повідомлення.',
      url: '/dashboard', tag: 'test',
    }));
    return NextResponse.json({ ok: n > 0, sent: n });
  }
  return NextResponse.json({ error: 'op' }, { status: 400 });
}
