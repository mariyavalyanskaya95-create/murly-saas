// Бот Murly: вчитель змінює розклад прямо в Telegram.
// Перенести заняття, скасувати, додати нове: усе кнопками, кожна дія з «↩️ Скасувати».
// Учням і батькам нічого автоматично не надсилаємо.
import { db } from './db';
import { teacherTz } from '@/lib/tz-server';
import { localParts, tzOffsetMin } from '@/lib/tz';
import { uniqLessons } from './lesson-dedupe';
import { L, esc } from './telegram';

type Lang = 'uk' | 'ru' | 'en';
type Btn = { text: string; callback_data: string };
const enc = encodeURIComponent;
const LOC: Record<Lang, string> = { uk: 'uk-UA', ru: 'ru-RU', en: 'en-GB' };
const NOT_FOUND = { uk: 'Заняття не знайдено або його вже змінили.', ru: 'Занятие не найдено или его уже изменили.', en: 'Lesson not found or already changed.' };

// Локальна дата й час у поясі вчителя -> момент UTC (з урахуванням переходу на літній час)
export function zonedUtc(ymd: string, hhmm: string, tz: string) {
  const y = +ymd.slice(0, 4), m = +ymd.slice(4, 6), d = +ymd.slice(6, 8), hh = +hhmm.slice(0, 2), mm = +hhmm.slice(2, 4);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let t = guess - tzOffsetMin(tz, new Date(guess)) * 60000;
  t = guess - tzOffsetMin(tz, new Date(t)) * 60000;
  return new Date(t);
}
const ymdOf = (d: Date, tz: string) => localParts(tz, d).date.replace(/-/g, '');
const when = (iso: unknown, lang: Lang, tz: string) => new Date(String(iso)).toLocaleString(LOC[lang], { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: tz });
const dayLabel = (ymd: string, lang: Lang, tz: string) => zonedUtc(ymd, '1200', tz).toLocaleDateString(LOC[lang], { weekday: 'short', day: 'numeric', month: 'numeric', timeZone: tz });

async function students(teacherId: string) {
  const r = await db.query(`students?teacher_id=eq.${enc(teacherId)}&select=id,name&order=name.asc`).catch(() => []);
  return r.map((s) => ({ id: String(s.id), name: String(s.name || '') }));
}
// заняття від учора до +30 днів (щоб знайти і щойно перенесене, і сьогоднішнє)
async function upcoming(teacherId: string, statuses = 'planned') {
  const from = new Date(Date.now() - 86400000).toISOString();
  const to = new Date(Date.now() + 30 * 86400000).toISOString();
  return db.query(`lessons?teacher_id=eq.${enc(teacherId)}&status=in.(${statuses})&start=gte.${enc(from)}&start=lt.${enc(to)}&select=id,student_id,start,duration,group_id,topic&order=start.asc&limit=200`)
    .then(uniqLessons).catch(() => [] as Record<string, unknown>[]);
}
async function findLesson(teacherId: string, id8: string, statuses = 'planned') {
  return (await upcoming(teacherId, statuses)).find((l) => String(l.id).startsWith(id8)) || null;
}
// усі записи того самого заняття (у групі в кожного учня свій запис з тим самим часом)
const sameLessonPath = (teacherId: string, l: Record<string, unknown>) => l.group_id
  ? `lessons?teacher_id=eq.${enc(teacherId)}&group_id=eq.${enc(String(l.group_id))}&start=eq.${enc(String(l.start))}`
  : `lessons?teacher_id=eq.${enc(teacherId)}&id=eq.${enc(String(l.id))}`;

// Кнопки під «📅 Розклад»
export const scheduleButtons = (lang: Lang) => ({ inline_keyboard: [[
  { text: L(lang, { uk: '✏️ Змінити заняття', ru: '✏️ Изменить занятие', en: '✏️ Change a lesson' }), callback_data: 'ts:0' },
  { text: L(lang, { uk: '➕ Нове заняття', ru: '➕ Новое занятие', en: '➕ New lesson' }), callback_data: 'tw:0' },
]] });

// Крок 1: найближчі заняття на 2 тижні
export async function schedPick(lang: Lang, teacherId: string) {
  const tz = await teacherTz(teacherId);
  const [ls, st] = await Promise.all([upcoming(teacherId), students(teacherId)]);
  const soon = ls.filter((l) => +new Date(String(l.start)) > Date.now() - 3600000 && +new Date(String(l.start)) < Date.now() + 14 * 86400000);
  const seen = new Set<string>();
  const rows: Btn[][] = [];
  for (const l of soon) {
    const k = l.group_id ? `g${l.group_id}|${l.start}` : String(l.id);
    if (seen.has(k)) continue; seen.add(k);
    const nm = st.find((s) => s.id === l.student_id)?.name || '';
    rows.push([{ text: `${when(l.start, lang, tz)} · ${nm}${l.group_id ? ' 👥' : ''}`.slice(0, 60), callback_data: `ts:${String(l.id).slice(0, 8)}` }]);
    if (rows.length >= 20) break;
  }
  rows.push([{ text: L(lang, { uk: '➕ Нове заняття', ru: '➕ Новое занятие', en: '➕ New lesson' }), callback_data: 'tw:0' }]);
  const head = soon.length
    ? L(lang, { uk: '✏️ <b>Яке заняття змінити?</b>', ru: '✏️ <b>Какое занятие изменить?</b>', en: '✏️ <b>Which lesson?</b>' })
    : L(lang, { uk: 'На найближчі 2 тижні занять немає.', ru: 'На ближайшие 2 недели занятий нет.', en: 'No lessons in the next 2 weeks.' });
  return { text: head, reply_markup: { inline_keyboard: rows } };
}

// Крок 2: що зробити з заняттям
export async function schedAsk(lang: Lang, teacherId: string, id8: string) {
  const tz = await teacherTz(teacherId);
  const [l, st] = await Promise.all([findLesson(teacherId, id8), students(teacherId)]);
  if (!l) return { text: L(lang, NOT_FOUND) };
  const nm = st.find((s) => s.id === l.student_id)?.name || '';
  return {
    text: `<b>${esc(nm)}</b>${l.group_id ? ' 👥' : ''} · ${when(l.start, lang, tz)}${l.topic ? `\n${esc(String(l.topic))}` : ''}`,
    reply_markup: { inline_keyboard: [[
      { text: L(lang, { uk: '⏰ Перенести', ru: '⏰ Перенести', en: '⏰ Reschedule' }), callback_data: `ts:${id8}:m` },
      { text: L(lang, { uk: '🚫 Скасувати заняття', ru: '🚫 Отменить занятие', en: '🚫 Cancel lesson' }), callback_data: `ts:${id8}:x` },
    ]] },
  };
}

// Вибір дня: 14 днів від сьогодні
export async function schedDays(lang: Lang, teacherId: string, base: string, title: string) {
  const tz = await teacherTz(teacherId);
  const rows: Btn[][] = [];
  for (let i = 0; i < 14; i++) {
    const ymd = ymdOf(new Date(Date.now() + i * 86400000), tz);
    if (i % 4 === 0) rows.push([]);
    const label = i === 0 ? L(lang, { uk: 'Сьогодні', ru: 'Сегодня', en: 'Today' }) : i === 1 ? L(lang, { uk: 'Завтра', ru: 'Завтра', en: 'Tomorrow' }) : dayLabel(ymd, lang, tz);
    rows[rows.length - 1].push({ text: label, callback_data: `${base}:d:${ymd}` });
  }
  return { text: `${title}\n${L(lang, { uk: '📆 Обери день:', ru: '📆 Выбери день:', en: '📆 Pick a day:' })}`, reply_markup: { inline_keyboard: rows } };
}

// Вибір години: 6:00-23:00, зайняті години позначені крапкою; «Інший час» відповіддю на повідомлення
export async function schedHours(lang: Lang, teacherId: string, base: string, ymd: string) {
  const tz = await teacherTz(teacherId);
  const from = zonedUtc(ymd, '0000', tz), to = new Date(+from + 86400000);
  const busy = new Set((await db.query(`lessons?teacher_id=eq.${enc(teacherId)}&status=eq.planned&start=gte.${enc(from.toISOString())}&start=lt.${enc(to.toISOString())}&select=start`).catch(() => []))
    .map((l) => localParts(tz, new Date(String(l.start))).hour));
  const rows: Btn[][] = [];
  for (let h = 6; h <= 23; h++) {
    if ((h - 6) % 6 === 0) rows.push([]);
    const hh = String(h).padStart(2, '0');
    rows[rows.length - 1].push({ text: `${busy.has(h) ? '• ' : ''}${hh}:00`, callback_data: `${base}:t:${ymd}:${hh}00` });
  }
  rows.push([{ text: L(lang, { uk: '🕐 Інший час (напр. 17:30)', ru: '🕐 Другое время (напр. 17:30)', en: '🕐 Other time (e.g. 17:30)' }), callback_data: `${base}:o:${ymd}` }]);
  const note = busy.size ? L(lang, { uk: '\n• у цю годину вже є заняття', ru: '\n• в этот час уже есть занятие', en: '\n• you already have a lesson then' }) : '';
  return { text: `📆 <b>${dayLabel(ymd, lang, tz)}</b>\n${L(lang, { uk: '⏰ Обери час:', ru: '⏰ Выбери время:', en: '⏰ Pick a time:' })}${note}`, reply_markup: { inline_keyboard: rows } };
}
// «Інший час»: просимо відповісти на повідомлення, маркер у кінці каже, що саме змінюємо
export function schedAskTime(lang: Lang, kind: 's' | 'w', id8: string, ymd: string) {
  return {
    text: `${L(lang, { uk: 'Напиши час відповіддю на це повідомлення, наприклад 6:30 або 21:15.', ru: 'Напиши время ответом на это сообщение, например 6:30 или 21:15.', en: 'Reply to this message with the time, e.g. 6:30 or 21:15.' })}\n#${kind}-${id8}-${ymd}`,
    reply_markup: { force_reply: true, selective: true },
  };
}
export const timeMarker = (replyText: string) => {
  const m = /#([sw])-([0-9a-f]{8})-(\d{8})\s*$/i.exec(replyText || '');
  return m ? { kind: m[1] as 's' | 'w', id8: m[2], ymd: m[3] } : null;
};
export const parseTime = (s: string) => {
  const m = /^\s*(\d{1,2})(?:[:.\s-]?(\d{2}))?\s*$/.exec(s || '');
  if (!m) return null;
  const h = +m[1], mi = m[2] ? +m[2] : 0;
  return h <= 23 && mi <= 59 ? `${String(h).padStart(2, '0')}${String(mi).padStart(2, '0')}` : null;
};

// Перенести заняття (усю групу разом), з кнопкою повернути як було
export async function schedMove(lang: Lang, teacherId: string, id8: string, ymd: string, hhmm: string) {
  const tz = await teacherTz(teacherId);
  const [l, st] = await Promise.all([findLesson(teacherId, id8), students(teacherId)]);
  if (!l) return { text: L(lang, NOT_FOUND) };
  const to = zonedUtc(ymd, hhmm, tz);
  await db.patchWhere(sameLessonPath(teacherId, l), { start: to.toISOString() });
  const nm = st.find((s) => s.id === l.student_id)?.name || '';
  const old36 = Math.round(+new Date(String(l.start)) / 60000).toString(36);
  return {
    text: `⏰ <b>${esc(nm)}</b>${l.group_id ? ' 👥' : ''}\n${when(l.start, lang, tz)} → <b>${when(to.toISOString(), lang, tz)}</b>\n${L(lang, { uk: 'Учню нічого не надсилали, розклад у кабінеті вже оновлено.', ru: 'Ученику ничего не отправляли, расписание в кабинете уже обновлено.', en: 'Nothing was sent to the student; the dashboard schedule is updated.' })}`,
    reply_markup: { inline_keyboard: [[{ text: L(lang, { uk: '↩️ Повернути як було', ru: '↩️ Вернуть как было', en: '↩️ Undo' }), callback_data: `ts:${id8}:u:${old36}` }]] },
  };
}
export async function schedMoveUndo(lang: Lang, teacherId: string, id8: string, old36: string) {
  const l = await findLesson(teacherId, id8);
  const back = parseInt(old36, 36) * 60000;
  if (!l || !Number.isFinite(back)) return L(lang, NOT_FOUND);
  await db.patchWhere(sameLessonPath(teacherId, l), { start: new Date(back).toISOString() });
  return L(lang, { uk: '↩️ Повернула заняття на старий час.', ru: '↩️ Вернула занятие на старое время.', en: '↩️ The lesson is back at its old time.' });
}

// Скасувати заняття (статус «скасовано», у розкладі лишається сірим), з кнопкою повернути
export async function schedCancel(lang: Lang, teacherId: string, id8: string) {
  const tz = await teacherTz(teacherId);
  const [l, st] = await Promise.all([findLesson(teacherId, id8), students(teacherId)]);
  if (!l) return { text: L(lang, NOT_FOUND) };
  await db.patchWhere(sameLessonPath(teacherId, l), { status: 'cancelled' });
  const nm = st.find((s) => s.id === l.student_id)?.name || '';
  return {
    text: `🚫 <b>${esc(nm)}</b>${l.group_id ? ' 👥' : ''}: ${L(lang, { uk: 'заняття скасовано', ru: 'занятие отменено', en: 'lesson cancelled' })} · ${when(l.start, lang, tz)}`,
    reply_markup: { inline_keyboard: [[{ text: L(lang, { uk: '↩️ Повернути', ru: '↩️ Вернуть', en: '↩️ Undo' }), callback_data: `ts:${id8}:r` }]] },
  };
}
export async function schedCancelUndo(lang: Lang, teacherId: string, id8: string) {
  const l = await findLesson(teacherId, id8, 'cancelled');
  if (!l) return L(lang, NOT_FOUND);
  await db.patchWhere(sameLessonPath(teacherId, l), { status: 'planned' });
  return L(lang, { uk: '↩️ Заняття знову в розкладі.', ru: '↩️ Занятие снова в расписании.', en: '↩️ The lesson is back in the schedule.' });
}

// Нове заняття: учень -> день -> час
export async function newPickStudent(lang: Lang, teacherId: string) {
  const st = await students(teacherId);
  if (!st.length) return { text: L(lang, { uk: 'У тебе ще немає учнів.', ru: 'У тебя пока нет учеников.', en: 'You have no students yet.' }) };
  const rows: Btn[][] = [];
  st.forEach((s, i) => { if (i % 2 === 0) rows.push([]); rows[rows.length - 1].push({ text: s.name.slice(0, 28) || '…', callback_data: `tw:${s.id.slice(0, 8)}` }); });
  return { text: L(lang, { uk: '➕ <b>З ким заняття?</b>', ru: '➕ <b>С кем занятие?</b>', en: '➕ <b>Who is the lesson with?</b>' }), reply_markup: { inline_keyboard: rows } };
}
export async function newStudentName(teacherId: string, id8: string) {
  return (await students(teacherId)).find((s) => s.id.startsWith(id8)) || null;
}
export async function newSave(lang: Lang, teacherId: string, sid8: string, ymd: string, hhmm: string) {
  const tz = await teacherTz(teacherId);
  const s = await newStudentName(teacherId, sid8);
  if (!s) return { text: L(lang, { uk: 'Учня не знайдено.', ru: 'Ученик не найден.', en: 'Student not found.' }) };
  // тривалість як на останньому занятті цього учня (або 60 хв)
  const last = await db.query(`lessons?student_id=eq.${enc(s.id)}&select=duration&order=start.desc&limit=1`).catch(() => []);
  const duration = Number(last[0]?.duration) || 60;
  const id = crypto.randomUUID();
  const start = zonedUtc(ymd, hhmm, tz);
  await db.insert('lessons', [{ id, teacher_id: teacherId, student_id: s.id, start: start.toISOString(), duration, status: 'planned' }]);
  return {
    text: `➕ <b>${esc(s.name)}</b>: ${when(start.toISOString(), lang, tz)} · ${duration} ${L(lang, { uk: 'хв', ru: 'мин', en: 'min' })}`,
    reply_markup: { inline_keyboard: [[{ text: L(lang, { uk: '↩️ Скасувати', ru: '↩️ Отменить', en: '↩️ Undo' }), callback_data: `tz:${id}` }]] },
  };
}
