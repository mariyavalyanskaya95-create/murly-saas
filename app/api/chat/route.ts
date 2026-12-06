import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db, dbReady } from '@/lib/db';
import { L, SITE, esc, notifyStudent, notifyTeacher } from '@/lib/telegram';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
const UUID = /^[0-9a-f-]{36}$/i;
type Row = Record<string, unknown>;

// Хто я в цій розмові: учитель картки чи сам учень
async function roleIn(userId: string, sid: string): Promise<{ role: 'teacher' | 'student'; s: Row } | null> {
  if (!UUID.test(sid)) return null;
  const r = await db.query(`students?id=eq.${enc(sid)}&select=id,teacher_id,user_id,name`).catch(() => []);
  const s = r[0];
  if (!s) return null;
  if (s.teacher_id === userId) return { role: 'teacher', s };
  if (s.user_id === userId) return { role: 'student', s };
  return null;
}
const out = (m: Row) => ({ id: String(m.id), from: String(m.from_role), text: String(m.text), at: String(m.created_at), read: !!m.read_at });

export async function GET(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  const u = new URL(req.url);
  const sid = u.searchParams.get('student');

  // список розмов з кількістю непрочитаних
  if (!sid) {
    const [mine, asStudent] = await Promise.all([
      db.query(`chat_messages?teacher_id=eq.${enc(userId)}&from_role=eq.student&read_at=is.null&select=student_id`).catch(() => []),
      db.query(`students?user_id=eq.${enc(userId)}&select=id,teacher_id,name`).catch(() => []),
    ]);
    const unread: Record<string, number> = {};
    mine.forEach((m) => { const k = String(m.student_id); unread[k] = (unread[k] || 0) + 1; });
    let teachers: { studentId: string; teacher: string; unread: number }[] = [];
    if (asStudent.length) {
      const ids = asStudent.map((s) => String(s.id));
      const [un, names] = await Promise.all([
        db.query(`chat_messages?student_id=in.(${ids.map(enc).join(',')})&from_role=eq.teacher&read_at=is.null&select=student_id`).catch(() => []),
        db.query(`teacher_settings?teacher_id=in.(${asStudent.map((s) => `"${s.teacher_id}"`).map(enc).join(',')})&select=teacher_id,name`).catch(() => []),
      ]);
      teachers = asStudent.map((s) => ({
        studentId: String(s.id),
        teacher: String(names.find((n) => n.teacher_id === s.teacher_id)?.name || ''),
        unread: un.filter((m) => m.student_id === s.id).length,
      }));
    }
    return NextResponse.json({ unread, teachers });
  }

  const who = await roleIn(userId, sid);
  if (!who) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  const rows = await db.query(`chat_messages?student_id=eq.${enc(sid)}&order=created_at.desc&limit=100&select=*`).catch(() => []);
  // прочитали повідомлення іншої сторони
  const other = who.role === 'teacher' ? 'student' : 'teacher';
  if (rows.some((m) => m.from_role === other && !m.read_at)) {
    await db.patchWhere(`chat_messages?student_id=eq.${enc(sid)}&from_role=eq.${other}&read_at=is.null`, { read_at: new Date().toISOString() }).catch(() => null);
  }
  return NextResponse.json({ role: who.role, name: String(who.s.name || ''), messages: rows.reverse().map(out) });
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId || !dbReady()) return NextResponse.json({ error: 'auth' }, { status: 401 });
  let b: Row; try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const sid = String(b.student || '');
  const text = String(b.text ?? '').replace(/\r/g, '').trim().slice(0, 2000);
  if (!text) return NextResponse.json({ error: 'empty' }, { status: 400 });
  const who = await roleIn(userId, sid);
  if (!who) return NextResponse.json({ error: 'forbidden' }, { status: 403 });
  // не частіше за 20 повідомлень за хвилину
  const since = new Date(Date.now() - 60000).toISOString();
  const recent = await db.query(`chat_messages?student_id=eq.${enc(sid)}&from_role=eq.${who.role}&created_at=gte.${enc(since)}&select=id`).catch(() => []);
  if (recent.length >= 20) return NextResponse.json({ error: 'rate' }, { status: 429 });
  // сповіщення в Telegram, лише якщо інша сторона ще не бачила попередніх (щоб не засипати)
  const other = who.role === 'teacher' ? 'student' : 'teacher';
  const unseen = await db.query(`chat_messages?student_id=eq.${enc(sid)}&from_role=eq.${who.role}&read_at=is.null&select=id&limit=1`).catch(() => []);
  const row = { student_id: sid, teacher_id: String(who.s.teacher_id), from_role: who.role, text };
  const saved = await db.insertReturning('chat_messages', [row]).catch(() => []);
  if (!unseen.length) {
    const short = esc(text.length > 160 ? `${text.slice(0, 160)}…` : text);
    if (other === 'student') {
      await notifyStudent(sid, (l) => `${L(l, { uk: 'Повідомлення від учителя', ru: 'Сообщение от учителя', en: 'Message from your teacher' })}:\n${short}`,
        (l) => ({ text: L(l, { uk: 'Відповісти', ru: 'Ответить', en: 'Reply' }), url: `${SITE}/student/chat` }));
    } else {
      await notifyTeacher(String(who.s.teacher_id), (l) => `${L(l, { uk: 'Повідомлення від', ru: 'Сообщение от', en: 'Message from' })} <b>${esc(String(who.s.name || ''))}</b>:\n${short}`,
        (l) => ({ text: L(l, { uk: 'Відповісти', ru: 'Ответить', en: 'Reply' }), url: `${SITE}/teacher/chats?student=${sid}` }));
    }
  }
  const m = Array.isArray(saved) && saved[0] ? out(saved[0] as Row) : { id: crypto.randomUUID(), from: who.role, text, at: new Date().toISOString(), read: false };
  return NextResponse.json({ ok: true, message: m });
}
