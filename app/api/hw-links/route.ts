// Домашка за посиланням, сторона вчителя
import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { grade, type Answers, type Section } from '@/lib/exercise';
import { PAID_ENABLED, START_ACTIVE_STUDENTS, teacherPlan } from '@/lib/plans';
import { cleanName, linkSections, newToken } from '@/lib/hw-link';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
const UUID = /^[0-9a-f]{8}-[0-9a-f-]{27}$/i;
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const DAY = 60;

export async function GET() {
  const { userId: t } = await auth();
  if (!t) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  try {
    const [links, ans] = await Promise.all([
      db.select('hw_links', t, '&order=created_at.desc&limit=50'),
      db.select('hw_link_answers', t, '&order=created_at.desc&limit=300'),
    ]);
    return NextResponse.json({ links: links.map((l) => ({
      id: l.id, token: l.token, title: l.title, items: l.items, closed: l.closed, createdAt: l.created_at,
      answers: ans.filter((a) => a.link_id === l.id).map((a) => ({ id: a.id, name: a.name, answers: a.answers, score: a.score, total: a.total, studentId: a.student_id, at: a.created_at })),
    })) });
  } catch (e) { console.error(e); return NextResponse.json({ error: 'db_error' }, { status: 500 }); }
}

export async function POST(req: Request) {
  const { userId: t } = await auth();
  if (!t) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  let b: { op?: string; p?: Record<string, unknown> };
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const p = b.p ?? {}; const id = String(p.id ?? '');
  try {
    if (b.op === 'create') {
      const items = linkSections(p);
      if (!items.length) return NextResponse.json({ error: 'empty' }, { status: 400 });
      if (JSON.stringify(items).length > 400_000) return NextResponse.json({ error: 'too_big' }, { status: 413 });
      const since = new Date(Date.now() - 864e5).toISOString();
      if ((await db.query(`hw_links?teacher_id=eq.${enc(t)}&created_at=gte.${enc(since)}&select=id&limit=${DAY}`)).length >= DAY) return NextResponse.json({ error: 'limit' }, { status: 429 });
      const token = newToken();
      await db.insert('hw_links', [{ token, teacher_id: t, title: String(p.title || 'Homework').slice(0, 120), instructions: p.instructions ? String(p.instructions).slice(0, 1000) : null, items }]);
      return NextResponse.json({ ok: true, token, url: `https://murly.com.ua/h/${token}` });
    }
    if (!UUID.test(id)) return NextResponse.json({ error: 'id' }, { status: 400 });
    if (b.op === 'close') { await db.update('hw_links', t, id, { closed: Boolean(p.closed) }); return NextResponse.json({ ok: true }); }
    if (b.op === 'remove') { await db.remove('hw_links', t, id); return NextResponse.json({ ok: true }); }
    if (b.op === 'adopt') {
      // результат → учень у кабінеті: новий або вже наявний; робота з'являється в «Чекають»
      const [a] = await db.query(`hw_link_answers?id=eq.${enc(id)}&teacher_id=eq.${enc(t)}&select=*`);
      if (!a) return NextResponse.json({ error: 'not_found' }, { status: 404 });
      if (a.student_id) return NextResponse.json({ ok: true, studentId: a.student_id });
      const [link] = await db.query(`hw_links?id=eq.${enc(String(a.link_id))}&teacher_id=eq.${enc(t)}&select=title,instructions,items`);
      if (!link) return NextResponse.json({ error: 'not_found' }, { status: 404 });
      let sid = String(p.studentId ?? '');
      let created = false;
      if (sid) {
        if (!UUID.test(sid) || !(await db.query(`students?id=eq.${enc(sid)}&teacher_id=eq.${enc(t)}&select=id`)).length) return NextResponse.json({ error: 'student' }, { status: 400 });
      } else {
        if (PAID_ENABLED) {
          const [st, ts] = await Promise.all([db.select('students', t, '&archived=is.false'), db.query(`teacher_settings?teacher_id=eq.${enc(t)}&select=trial_started_at,pro_until`).catch(() => [])]);
          if (teacherPlan(ts[0]) === 'start' && st.filter((x) => !(x.profile as { demo?: boolean } | null)?.demo).length >= START_ACTIVE_STUDENTS) return NextResponse.json({ error: 'plan_limit' }, { status: 402 });
        }
        sid = crypto.randomUUID(); created = true;
        await db.insert('students', [{ id: sid, teacher_id: t, name: cleanName(p.name) || String(a.name), level: LEVELS.includes(String(p.level)) ? String(p.level) : 'A2', price: 0, color: 'sky', pay_mode: 'pre', profile: { joinedVia: 'hw-link' }, created_at: new Date().toISOString() }]);
      }
      // спершу «займаємо» результат, щоб подвійне натискання не створило дві домашки
      const got = await db.claim(`hw_link_answers?id=eq.${enc(id)}&teacher_id=eq.${enc(t)}&student_id=is.null`, { student_id: sid });
      if (!got.length) { if (created) await db.remove('students', t, sid); const [n] = await db.query(`hw_link_answers?id=eq.${enc(id)}&select=student_id`); return NextResponse.json({ ok: true, studentId: n?.student_id }); }
      const g = grade(link.items as Section[], a.answers as Answers);
      try { await db.insert('homework', [{ id: crypto.randomUUID(), teacher_id: t, student_id: sid, title: link.title, instructions: link.instructions, kind: 'exercise', items: link.items, answers: a.answers, score: g.score, total: g.total, status: 'done', created_at: a.created_at, done_at: a.created_at }]); } catch (e) {
        await db.update('hw_link_answers', t, id, { student_id: null }); if (created) await db.remove('students', t, sid); throw e;
      }
      return NextResponse.json({ ok: true, studentId: sid, created });
    }
    return NextResponse.json({ error: 'unknown_op' }, { status: 400 });
  } catch (e) { console.error(e); return NextResponse.json({ error: 'db_error' }, { status: 500 }); }
}
