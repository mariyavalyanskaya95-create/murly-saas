// Щомісячний звіт батькам у Telegram: 1-го числа коротко про минулий місяць дитини.
import { db } from './db';
import { L, esc, tgSend } from './telegram';
import { uniqLessons } from './lesson-dedupe';

const enc = encodeURIComponent;
const MONTHS = {
  uk: ['січень', 'лютий', 'березень', 'квітень', 'травень', 'червень', 'липень', 'серпень', 'вересень', 'жовтень', 'листопад', 'грудень'],
  ru: ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

// Вмикаємо після згоди Марії на перший реальний звіт батькам
export const MONTHLY_ON = false;

export async function sendMonthly() {
  if (!MONTHLY_ON) return 0;
  const kyiv = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Kyiv' }));
  if (kyiv.getDate() !== 1) return 0;
  const from = new Date(Date.UTC(kyiv.getFullYear(), kyiv.getMonth() - 1, 1)).toISOString();
  const to = new Date(Date.UTC(kyiv.getFullYear(), kyiv.getMonth(), 1)).toISOString();
  const mi = new Date(from).getUTCMonth();
  const kids = await db.query('students?parent_tg_chat_id=not.is.null&select=id,name,parent_tg_chat_id,parent_tg_lang').catch(() => []);
  let sent = 0;
  for (const s of kids) {
    const id = enc(String(s.id));
    const range = (col: string) => `${col}=gte.${enc(from)}&${col}=lt.${enc(to)}`;
    const [lessons, hwGiven, hwDone, words] = await Promise.all([
      db.query(`lessons?student_id=eq.${id}&${range('start')}&status=in.(done,charged,missed)&select=student_id,start,status,duration,trial`).then(uniqLessons).catch(() => []),
      db.query(`homework?student_id=eq.${id}&${range('created_at')}&select=id`).catch(() => []),
      db.query(`homework?student_id=eq.${id}&${range('done_at')}&select=id`).catch(() => []),
      db.query(`words?student_id=eq.${id}&${range('at')}&select=id`).catch(() => []),
    ]);
    const done = lessons.filter((l) => l.status === 'done').length;
    const missed = lessons.length - done;
    if (!lessons.length && !hwGiven.length && !words.length) continue;
    const lang = String(s.parent_tg_lang || 'uk');
    const month = (MONTHS[lang as keyof typeof MONTHS] || MONTHS.uk)[mi];
    const name = esc(String(s.name || ''));
    const text = L(lang, {
      uk: `📒 <b>${name}: ${month}</b>\n\nЗанять: ${done}${missed ? ` (пропущено: ${missed})` : ''}${hwGiven.length ? `\nДомашок здано: ${hwDone.length} з ${hwGiven.length}` : ''}${words.length ? `\nНових слів у словнику: ${words.length}` : ''}`,
      ru: `📒 <b>${name}: ${month}</b>\n\nЗанятий: ${done}${missed ? ` (пропущено: ${missed})` : ''}${hwGiven.length ? `\nДомашек сдано: ${hwDone.length} из ${hwGiven.length}` : ''}${words.length ? `\nНовых слов в словаре: ${words.length}` : ''}`,
      en: `📒 <b>${name}: ${month}</b>\n\nLessons: ${done}${missed ? ` (missed: ${missed})` : ''}${hwGiven.length ? `\nHomework done: ${hwDone.length} of ${hwGiven.length}` : ''}${words.length ? `\nNew words: ${words.length}` : ''}`,
    });
    const ok = await tgSend(String(s.parent_tg_chat_id), text);
    if (ok) sent++;
  }
  return sent;
}
