import { NextResponse } from 'next/server';
import { db, dbReady } from '@/lib/db';
import { L, SITE, tgReady, tgSend } from '@/lib/telegram';
import { tzOr } from '@/lib/tz';
import { pushStudent, pushUsers } from '@/lib/push';

export const dynamic = 'force-dynamic';

// Кожні 5 хвилин (Supabase pg_cron): заняття, які призначили або перенесли щонайменше 10 хв тому,
// одним повідомленням на учня йдуть у Telegram учню і батькам. Повторний виклик нічого не дублює.
const LOC: Record<string, string> = { uk: 'uk-UA', ru: 'ru-RU', en: 'en-GB' };
const when = (iso: string, lang: string, tz: string) => new Date(iso).toLocaleString(LOC[lang] || 'uk-UA', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: tz });
const enc = encodeURIComponent;

export async function GET() {
  if (!dbReady()) return NextResponse.json({ skipped: true });
  const soon = await remindSoon().catch(() => 0);
  const now = new Date().toISOString();
  const due = await db.query(`lessons?notify_at=lte.${enc(now)}&select=id,student_id,start,status,topic,notified_start,notify_moved&order=start.asc&limit=200`).catch(() => []);
  if (!due.length) return NextResponse.json({ sent: 0, soon });
  // Спершу знімаємо позначку, щоб паралельний виклик не надіслав те саме вдруге
  await db.patchWhere(`lessons?id=in.(${due.map((l) => enc(String(l.id))).join(',')})&notify_at=lte.${enc(now)}`, { notify_at: null }).catch(() => null);

  const fresh = due.filter((l) => l.status === 'planned' && +new Date(String(l.start)) > Date.now()
    && !(l.notified_start && +new Date(String(l.notified_start)) === +new Date(String(l.start))));
  const byStudent = new Map<string, typeof fresh>();
  for (const l of fresh) { const k = String(l.student_id); byStudent.set(k, [...(byStudent.get(k) ?? []), l]); }
  if (!byStudent.size) return NextResponse.json({ sent: 0, soon });

  const ids = Array.from(byStudent.keys());
  const students = await db.query(`students?id=in.(${ids.map(enc).join(',')})&select=id,name,tg_chat_id,tg_lang,parent_tg_chat_id,parent_tg_lang,tz`).catch(() => []);
  let sent = 0;
  for (const s of students) {
    const ls = (byStudent.get(String(s.id)) ?? []).slice(0, 6);
    if (!ls.length) continue;
    const tz = tzOr(s.tz);
    const moved = ls.some((l) => l.notified_start || l.notify_moved);
    const text = (lang: string, parent: boolean) => {
      const head = parent
        ? L(lang, { uk: `📅 Розклад ${s.name ? `(${s.name}) ` : ''}оновлено:`, ru: `📅 Расписание ${s.name ? `(${s.name}) ` : ''}обновлено:`, en: `📅 Schedule update${s.name ? ` for ${s.name}` : ''}:` })
        : moved
          ? L(lang, { uk: '📅 Час заняття змінено:', ru: '📅 Время занятия изменилось:', en: '📅 Your lesson time has changed:' })
          : L(lang, { uk: '📅 Нове заняття в розкладі:', ru: '📅 Новое занятие в расписании:', en: '📅 New lesson in your schedule:' });
      const lines = ls.map((l) => `<b>${when(String(l.start), lang, tz)}</b>${l.topic ? ` · ${String(l.topic).replace(/[<>&]/g, '')}` : ''}`);
      return `${head}\n${lines.join('\n')}`;
    };
    const btn = (lang: string) => ({ text: L(lang, { uk: 'Мій розклад', ru: 'Моё расписание', en: 'My schedule' }), url: `${SITE}/student` });
    await pushStudent(String(s.id), (lang) => ({ body: text(lang, false), url: '/student', tag: `sched-${s.id}` })).catch(() => 0);
    if (!tgReady()) continue;
    if (s.tg_chat_id) { const lang = String(s.tg_lang || 'uk'); if (await tgSend(String(s.tg_chat_id), text(lang, false), btn(lang))) sent++; }
    if (s.parent_tg_chat_id) { const lang = String(s.parent_tg_lang || 'uk'); await tgSend(String(s.parent_tg_chat_id), text(lang, true)); }
  }
  // Запам'ятовуємо, про який час уже повідомили
  for (const l of fresh) await db.patchWhere(`lessons?id=eq.${enc(String(l.id))}`, { notified_start: l.start, notify_moved: false }).catch(() => null);
  return NextResponse.json({ sent, soon });
}

// За 5-20 хв до заняття: сповіщення на телефон учню і вчителю (лише тим, хто ввімкнув його в застосунку)
async function remindSoon() {
  const from = new Date(Date.now() + 5 * 60000).toISOString();
  const to = new Date(Date.now() + 20 * 60000).toISOString();
  const ls = await db.query(`lessons?status=eq.planned&push_reminded=eq.false&start=gte.${enc(from)}&start=lte.${enc(to)}&select=id,student_id,teacher_id,start,topic&limit=200`).catch(() => []);
  if (!ls.length) return 0;
  await db.patchWhere(`lessons?id=in.(${ls.map((l) => enc(String(l.id))).join(',')})`, { push_reminded: true }).catch(() => null);
  const names = await db.query(`students?id=in.(${Array.from(new Set(ls.map((l) => enc(String(l.student_id))))).join(',')})&select=id,name`).catch(() => []);
  let n = 0;
  for (const l of ls) {
    const mins = Math.max(1, Math.round((+new Date(String(l.start)) - Date.now()) / 60000));
    const topic = l.topic ? ` · ${String(l.topic).replace(/[<>&]/g, '')}` : '';
    const who = String(names.find((x) => x.id === l.student_id)?.name || '');
    n += await pushStudent(String(l.student_id), (lang) => ({
      body: L(lang, { uk: `Заняття через ${mins} хв${topic}`, ru: `Занятие через ${mins} мин${topic}`, en: `Lesson in ${mins} min${topic}` }), url: '/student', tag: `soon-${l.id}`,
    })).catch(() => 0);
    if (l.teacher_id) n += await pushUsers([String(l.teacher_id)], (lang) => ({
      body: L(lang, { uk: `Заняття${who ? ` з ${who}` : ''} через ${mins} хв${topic}`, ru: `Занятие${who ? ` с ${who}` : ''} через ${mins} мин${topic}`, en: `Lesson${who ? ` with ${who}` : ''} in ${mins} min${topic}` }), url: '/teacher', tag: `soon-${l.id}`,
    })).catch(() => 0);
  }
  return n;
}
