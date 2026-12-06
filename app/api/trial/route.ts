import { NextResponse } from 'next/server';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { notifyTeacher } from '@/lib/telegram';
import { cleanSlots, freeSlots, slugify, SLUG_RE, LEVELS, AGES, ytId, type TrialProfile, type TrialRequest } from '@/lib/trial';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
type Row = Record<string, unknown>;
const str = (v: unknown, max = 200) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const esc = (s: string) => s.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c] as string));

const fromRow = (r: Row): TrialProfile => ({
  slug: String(r.slug), on: Boolean(r.is_on), name: String(r.name || ''), photo: r.photo ? String(r.photo) : undefined,
  about: r.about ? String(r.about) : undefined, levels: (r.levels as string[]) || [], ages: (r.ages as string[]) || [],
  price: r.price == null ? null : Number(r.price), trial: r.trial === 'paid' ? 'paid' : 'free',
  trialPrice: r.trial_price == null ? null : Number(r.trial_price), trialMin: Number(r.trial_min) || 30,
  slots: cleanSlots(r.slots), shorts: Array.isArray(r.shorts) ? (r.shorts as string[]) : [],
});
const reqFromRow = (r: Row): TrialRequest => ({
  id: String(r.id), name: String(r.name), contact: String(r.contact), age: (r.age as string) || undefined, level: (r.level as string) || undefined,
  goal: (r.goal as string) || undefined, note: (r.note as string) || undefined, slot: (r.slot as string) || null,
  status: r.status === 'accepted' || r.status === 'declined' ? r.status : 'new', studentId: (r.student_id as string) || null, createdAt: String(r.created_at),
});

async function teacherTz(id: string) {
  const r = await db.query(`teacher_settings?teacher_id=eq.${enc(id)}&select=tz`).catch(() => []);
  return String(r[0]?.tz || 'Europe/Kyiv');
}

// Вільні слоти учителя: розклад мінус уроки і вже прийняті / нові заявки
async function slotsFor(teacherId: string, p: TrialProfile) {
  const now = Date.now();
  const from = new Date(now - 3 * 3600000).toISOString(); const to = new Date(now + 16 * 86400000).toISOString();
  const [tz, lessons, reqs] = await Promise.all([
    teacherTz(teacherId),
    db.query(`lessons?teacher_id=eq.${enc(teacherId)}&status=neq.cancelled&start=gte.${enc(from)}&start=lte.${enc(to)}&select=start,duration`).catch(() => []),
    db.query(`trial_requests?teacher_id=eq.${enc(teacherId)}&status=in.(new,accepted)&slot=gte.${enc(from)}&select=slot`).catch(() => []),
  ]);
  const busy = [
    ...lessons.map((l) => { const s = new Date(String(l.start)).getTime(); return { start: s, end: s + (Number(l.duration) || 60) * 60000 }; }),
    ...reqs.map((r) => { const s = new Date(String(r.slot)).getTime(); return { start: s, end: s + p.trialMin * 60000 }; }),
  ];
  return { tz, slots: freeSlots(p.slots, tz, busy, p.trialMin).map((t) => new Date(t).toISOString()) };
}

export async function GET(req: Request) {
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  const u = new URL(req.url);
  const slug = u.searchParams.get('slug');
  if (slug) {
    if (!SLUG_RE.test(slug)) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    const r = await db.query(`teacher_profiles?slug=eq.${enc(slug)}&is_on=is.true&select=*`).catch(() => []);
    if (!r[0]) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    const p = fromRow(r[0]);
    return NextResponse.json({ ...(await slotsFor(String(r[0].teacher_id), p)), trialMin: p.trialMin });
  }
  // кабінет учителя: свій профіль і заявки
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'auth' }, { status: 401 });
  const [prof, reqs] = await Promise.all([
    db.query(`teacher_profiles?teacher_id=eq.${enc(userId)}&select=*`).catch(() => []),
    db.query(`trial_requests?teacher_id=eq.${enc(userId)}&order=created_at.desc&limit=200&select=*`).catch(() => []),
  ]);
  return NextResponse.json({ profile: prof[0] ? fromRow(prof[0]) : null, requests: reqs.map(reqFromRow) });
}

export async function PUT(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  let b: Row; try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const name = str(b.name, 60);
  const slug = slugify(str(b.slug, 60) || name);
  if (!SLUG_RE.test(slug)) return NextResponse.json({ error: 'slug' }, { status: 400 });
  const taken = await db.query(`teacher_profiles?slug=eq.${enc(slug)}&teacher_id=neq.${enc(userId)}&select=teacher_id`).catch(() => []);
  if (taken.length) return NextResponse.json({ error: 'slug_taken' }, { status: 409 });
  const num = (v: unknown) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n > 0 ? Math.min(n, 100000) : null; };
  const shorts = (Array.isArray(b.shorts) ? b.shorts : []).map((x) => str(x, 200)).filter((x) => ytId(x)).slice(0, 12);
  const row = {
    teacher_id: userId, slug, is_on: Boolean(b.on), name: name || null,
    photo: /^https:\/\//.test(str(b.photo, 500)) ? str(b.photo, 500) : null,
    about: String(b.about ?? '').trim().slice(0, 1200) || null,
    levels: (Array.isArray(b.levels) ? b.levels : []).filter((x) => LEVELS.includes(String(x))),
    ages: (Array.isArray(b.ages) ? b.ages : []).filter((x) => AGES.some((a) => a.id === x)),
    price: num(b.price), trial: b.trial === 'paid' ? 'paid' : 'free', trial_price: b.trial === 'paid' ? num(b.trialPrice) : null,
    trial_min: [20, 30, 45, 60].includes(Number(b.trialMin)) ? Number(b.trialMin) : 30,
    slots: cleanSlots(b.slots), shorts, updated_at: new Date().toISOString(),
  };
  await db.upsert('teacher_profiles', [row]);
  return NextResponse.json({ ok: true, slug });
}

export async function POST(req: Request) {
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  let b: Row; try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }

  // учитель змінює статус заявки
  if (b.op === 'status') {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: 'auth' }, { status: 401 });
    const id = str(b.id, 40); const status = String(b.status);
    if (!/^[0-9a-f-]{36}$/i.test(id) || !['new', 'accepted', 'declined'].includes(status)) return NextResponse.json({ error: 'bad' }, { status: 400 });
    const patch: Row = { status };
    if (b.studentId && /^[0-9a-f-]{36}$/i.test(String(b.studentId))) patch.student_id = String(b.studentId);
    if (b.slot && !Number.isNaN(Date.parse(String(b.slot)))) patch.slot = new Date(String(b.slot)).toISOString();
    await db.update('trial_requests', userId, id, patch);
    return NextResponse.json({ ok: true });
  }

  // нова заявка від учня або батьків (без входу)
  if (str(b.website)) return NextResponse.json({ ok: true }); // пастка для ботів
  const slug = str(b.slug, 40);
  const name = str(b.name, 80); const contact = str(b.contact, 120);
  if (!SLUG_RE.test(slug) || name.length < 2 || contact.length < 5) return NextResponse.json({ error: 'fields' }, { status: 400 });
  const pr = await db.query(`teacher_profiles?slug=eq.${enc(slug)}&is_on=is.true&select=*`).catch(() => []);
  if (!pr[0]) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  const teacherId = String(pr[0].teacher_id); const p = fromRow(pr[0]);
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 60);
  if (ip) {
    const since = new Date(Date.now() - 3600000).toISOString();
    const recent = await db.query(`trial_requests?ip=eq.${enc(ip)}&created_at=gte.${enc(since)}&select=id`).catch(() => []);
    if (recent.length >= 5) return NextResponse.json({ error: 'rate' }, { status: 429 });
  }
  let slot: string | null = null;
  if (b.slot) {
    const { slots } = await slotsFor(teacherId, p);
    const want = new Date(String(b.slot)).toISOString();
    if (!slots.includes(want)) return NextResponse.json({ error: 'slot_taken' }, { status: 409 });
    slot = want;
  }
  const lang = ['uk', 'ru', 'en'].includes(String(b.lang)) ? String(b.lang) : 'uk';
  const row = { teacher_id: teacherId, name, contact, age: str(b.age, 40) || null, level: str(b.level, 10) || null, goal: str(b.goal, 300) || null, note: str(b.note, 600) || null, slot, lang, ip: ip || null };
  await db.insert('trial_requests', [row]);

  // сповіщення учителю: Telegram і пошта
  const tz = await teacherTz(teacherId);
  const when = (l: string) => (slot ? new Date(slot).toLocaleString(l === 'en' ? 'en-GB' : l === 'ru' ? 'ru-RU' : 'uk-UA', { timeZone: tz, weekday: 'short', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : '');
  const origin = new URL(req.url).origin;
  await notifyTeacher(teacherId,
    (l) => `${l === 'ru' ? '<b>Новая заявка на пробный урок</b>' : l === 'en' ? '<b>New trial lesson request</b>' : '<b>Нова заявка на пробний урок</b>'}\n${esc(name)}, ${esc(contact)}${slot ? `\n${when(l)}` : ''}${row.goal ? `\n${esc(row.goal)}` : ''}`,
    (l) => ({ text: l === 'ru' ? 'Открыть заявки' : l === 'en' ? 'Open requests' : 'Відкрити заявки', url: `${origin}/teacher/requests` }));
  try {
    if (process.env.RESEND_API_KEY) {
      const c = await clerkClient(); const u = await c.users.getUser(teacherId);
      const mail = u.primaryEmailAddress?.emailAddress || u.emailAddresses?.[0]?.emailAddress;
      if (mail) {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: process.env.SHOP_FROM || 'Murly <hello@murly.com.ua>', reply_to: 'hello@murly.com.ua', to: [mail],
            subject: `Нова заявка на пробний урок: ${name}`,
            html: `<p>Привіт! Хтось хоче на пробний урок.</p><p><b>${esc(name)}</b><br>Контакт: ${esc(contact)}${slot ? `<br>Час: ${esc(when('uk'))}` : ''}${row.age ? `<br>Вік: ${esc(row.age)}` : ''}${row.level ? `<br>Рівень: ${esc(row.level)}` : ''}${row.goal ? `<br>Мета: ${esc(row.goal)}` : ''}${row.note ? `<br>Коментар: ${esc(row.note)}` : ''}</p><p><a href="${origin}/teacher/requests">Відкрити заявки в Murly</a></p>`,
          }),
        }).catch(() => null);
      }
    }
  } catch { /* лист не критичний */ }
  return NextResponse.json({ ok: true });
}
