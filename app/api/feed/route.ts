import { NextResponse } from 'next/server';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { AGES, LEVELS } from '@/lib/trial';
import { loadFeed, parseEmbed, postOf, stripContacts } from '@/lib/feed';

export const dynamic = 'force-dynamic';

const URL_ = process.env.SUPABASE_URL || '';
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const BUCKET = 'feed';
const enc = encodeURIComponent;
type Row = Record<string, unknown>;
const str = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);
const esc = (s: string) => s.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c] as string));
const UUID = /^[0-9a-f-]{36}$/i;
const TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'video/mp4': 'mp4', 'video/webm': 'webm', 'video/quicktime': 'mov' };
const CHILD_AGES = ['4-5', '6-8', '9-11', '12-14', '15-17'];

async function profileOf(userId: string) {
  const r = await db.query(`teacher_profiles?teacher_id=eq.${enc(userId)}&select=*`).catch(() => []);
  return r[0] as Row | undefined;
}
async function mailTo(to: string, subject: string, html: string) {
  if (!process.env.RESEND_API_KEY || !to) return;
  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: process.env.SHOP_FROM || 'Murly <hello@murly.com.ua>', reply_to: 'hello@murly.com.ua', to: [to], subject, html }),
  }).catch(() => null);
}
async function emailOf(userId: string) {
  try { const c = await clerkClient(); const u = await c.users.getUser(userId); return { mail: u.primaryEmailAddress?.emailAddress || u.emailAddresses?.[0]?.emailAddress || '', first: u.firstName || '' }; } catch { return { mail: '', first: '' }; }
}

export async function GET(req: Request) {
  const u = new URL(req.url);
  const { userId } = await auth();
  if (u.searchParams.get('me')) {
    if (!userId) return NextResponse.json({ signedIn: false });
    const p = dbReady() ? await profileOf(userId) : undefined;
    return NextResponse.json({ signedIn: true, teacher: p ? { slug: String(p.slug), on: Boolean(p.is_on), name: String(p.name || '') } : null });
  }
  const k = u.searchParams.get('kind');
  const kind = k === 'teacher' || k === 'seek' ? k : '';
  const before = u.searchParams.get('before') || '';
  const posts = await loadFeed({ kind, before: Number.isNaN(Date.parse(before)) ? '' : before, me: userId });
  return NextResponse.json({ posts });
}

export async function POST(req: Request) {
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  let b: Row; try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const { userId } = await auth();
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 60);
  const op = String(b.op || '');

  // лайк: один на людину або пристрій
  if (op === 'like') {
    const id = str(b.id, 40); const dev = str(b.device, 40);
    if (!UUID.test(id)) return NextResponse.json({ error: 'bad' }, { status: 400 });
    const who = userId || (UUID.test(dev) ? `d:${dev}` : '');
    if (!who) return NextResponse.json({ error: 'bad' }, { status: 400 });
    const n = await db.rpc('feed_like', { p: id, w: who }).catch(() => null);
    return NextResponse.json({ likes: Number(n) || 0 });
  }

  // скарга: після трьох пост ховається сам, Марії приходить лист
  if (op === 'report') {
    const id = str(b.id, 40);
    if (!UUID.test(id)) return NextResponse.json({ error: 'bad' }, { status: 400 });
    const who = userId || (ip ? `ip:${ip}` : `d:${str(b.device, 40)}`);
    const reason = str(b.reason, 300);
    const n = await db.rpc('feed_report', { p: id, w: who, r: reason }).catch(() => null);
    const origin = new URL(req.url).origin;
    await mailTo('hello@murly.com.ua', `Скарга на пост у стрічці (${Number(n) || 1})`, `<p>Пост: ${esc(id)}</p><p>Причина: ${esc(reason || 'не вказана')}</p><p>Після 3 скарг пост ховається сам. <a href="${origin}/feed?post=${esc(id)}">Відкрити</a></p>`);
    return NextResponse.json({ ok: true });
  }

  if (!userId) return NextResponse.json({ error: 'auth' }, { status: 401 });

  // посилання для завантаження фото чи відео прямо в сховище (тільки вчителі зі сторінкою)
  if (op === 'sign') {
    if (!URL_ || !KEY) return NextResponse.json({ error: 'storage_not_configured' }, { status: 503 });
    const p = await profileOf(userId);
    if (!p?.is_on) return NextResponse.json({ error: 'no_page' }, { status: 403 });
    const type = String(b.type || ''); const size = Number(b.size || 0);
    if (!TYPES[type]) return NextResponse.json({ error: 'type' }, { status: 400 });
    if (!size || size > 50 * 1024 * 1024) return NextResponse.json({ error: 'size' }, { status: 400 });
    const path = `${userId}/${crypto.randomUUID()}.${TYPES[type]}`;
    const res = await fetch(`${URL_}/storage/v1/object/upload/sign/${BUCKET}/${path}`, {
      method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: '{}', cache: 'no-store',
    });
    const j = res.ok ? ((await res.json()) as { url?: string }) : {};
    if (!j.url) return NextResponse.json({ error: 'storage_error' }, { status: 500 });
    return NextResponse.json({ uploadUrl: `${URL_}/storage/v1${j.url}`, publicUrl: `${URL_}/storage/v1/object/public/${BUCKET}/${path}` });
  }

  if (op === 'create') {
    const since = new Date(Date.now() - 86400000).toISOString();
    const recent = await db.query(`feed_posts?author_id=eq.${enc(userId)}&created_at=gte.${enc(since)}&select=id`).catch(() => []);
    const levels = (Array.isArray(b.levels) ? b.levels : []).map(String).filter((x) => LEVELS.includes(x)).slice(0, 6);
    const ages = (Array.isArray(b.ages) ? b.ages : []).map(String).filter((x) => AGES.some((a) => a.id === x));
    const lang = ['uk', 'ru', 'en'].includes(String(b.lang)) ? String(b.lang) : 'uk';
    let row: Row;

    if (b.kind === 'seek') {
      if (recent.length >= 3) return NextResponse.json({ error: 'rate' }, { status: 429 });
      if (b.adult !== true) return NextResponse.json({ error: 'adult' }, { status: 400 });
      const forChild = Boolean(b.forChild);
      const childAge = forChild && CHILD_AGES.includes(String(b.childAge)) ? String(b.childAge) : null;
      if (forChild && !childAge) return NextResponse.json({ error: 'child_age' }, { status: 400 });
      const caption = stripContacts(str(b.caption, 400));
      if (caption.length < 10) return NextResponse.json({ error: 'caption' }, { status: 400 });
      const budget = Math.round(Number(b.budget));
      const { first } = await emailOf(userId);
      row = { author_id: userId, author_name: forChild ? null : (first || '').slice(0, 30) || null, kind: 'seek', media_type: 'none', caption, levels, ages: forChild ? [] : ['adults'], for_child: forChild, child_age: childAge, budget: budget > 0 && budget < 100000 ? budget : null, lang };
    } else {
      if (recent.length >= 10) return NextResponse.json({ error: 'rate' }, { status: 429 });
      const p = await profileOf(userId);
      if (!p?.is_on) return NextResponse.json({ error: 'no_page' }, { status: 403 });
      const own = `${URL_}/storage/v1/object/public/${BUCKET}/${userId}/`;
      const media = String(b.media || '');
      const caption = str(b.caption, 600);
      row = { author_id: userId, kind: 'teacher', caption, levels, ages, lang };
      if (media === 'photo' || media === 'video') {
        const url = str(b.url, 400); const poster = str(b.poster, 400);
        if (!url.startsWith(own)) return NextResponse.json({ error: 'media' }, { status: 400 });
        Object.assign(row, { media_type: media, media_url: url, poster_url: poster.startsWith(own) ? poster : null });
      } else if (media === 'embed') {
        const e = parseEmbed(str(b.link, 300));
        if (!e) return NextResponse.json({ error: 'link' }, { status: 400 });
        Object.assign(row, { media_type: 'embed', embed_provider: e.provider, embed_id: e.id });
      } else {
        if (caption.length < 10) return NextResponse.json({ error: 'caption' }, { status: 400 });
        row.media_type = 'none';
      }
    }
    const saved = await db.insertReturning('feed_posts', [row]).catch(() => []);
    if (!saved[0]) return NextResponse.json({ error: 'save' }, { status: 500 });
    const prof = row.kind === 'teacher' ? await profileOf(userId) : undefined;
    return NextResponse.json({ post: postOf(saved[0], prof, userId) });
  }

  if (op === 'delete') {
    const id = str(b.id, 40);
    if (!UUID.test(id)) return NextResponse.json({ error: 'bad' }, { status: 400 });
    const r = await db.query(`feed_posts?id=eq.${id}&author_id=eq.${enc(userId)}&select=media_url,poster_url`).catch(() => []);
    if (!r[0]) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    await db.deleteWhere(`feed_posts?id=eq.${id}&author_id=eq.${enc(userId)}`);
    const prefix = `${URL_}/storage/v1/object/public/${BUCKET}/`;
    const files = [r[0].media_url, r[0].poster_url].map((x) => String(x || '')).filter((x) => x.startsWith(prefix)).map((x) => x.slice(prefix.length));
    if (files.length && KEY) await fetch(`${URL_}/storage/v1/object/${BUCKET}`, { method: 'DELETE', headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ prefixes: files }) }).catch(() => null);
    return NextResponse.json({ ok: true });
  }

  // вчитель відгукується на запит «шукаю вчителя»: автору приходить лист, контактів учня вчитель не бачить
  if (op === 'reply') {
    const id = str(b.id, 40); const message = str(b.message, 500);
    if (!UUID.test(id) || message.length < 5) return NextResponse.json({ error: 'bad' }, { status: 400 });
    const p = await profileOf(userId);
    if (!p?.is_on) return NextResponse.json({ error: 'no_page' }, { status: 403 });
    const post = await db.query(`feed_posts?id=eq.${id}&kind=eq.seek&status=eq.live&select=author_id,lang`).catch(() => []);
    if (!post[0]) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    const ok = await db.insert('feed_replies', [{ post_id: id, teacher_id: userId, message }]).then(() => true).catch(() => false);
    if (!ok) return NextResponse.json({ error: 'already' }, { status: 409 });
    const { mail } = await emailOf(String(post[0].author_id));
    const origin = new URL(req.url).origin;
    const name = esc(String(p.name || 'Вчитель'));
    await mailTo(mail, `${String(p.name || 'Вчитель')} відгукнувся на ваш запит у Murly`,
      `<p>Привіт! На ваш запит «шукаю вчителя» відгукнувся вчитель.</p><p><b>${name}</b>:<br>${esc(message).replace(/\n/g, '<br>')}</p><p><a href="${origin}/t/${esc(String(p.slug))}">Подивитися сторінку вчителя і записатися на пробний</a></p><p style="color:#777">Ваших контактів вчитель не бачить. Якщо вчитель вам підходить, запишіться самі на його сторінці.</p>`);
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: 'op' }, { status: 400 });
}
