// Меню бота: оплата, успішність, монетки, заняття, домашка.
// Хто що бачить: дорослий учень і батьки бачать оплату; діти й батьки бачать монетки; дитина сама оплату не бачить.
import { db } from './db';
import { DEFAULT_TZ, tzOr } from '@/lib/tz';
import { teacherTz } from '@/lib/tz-server';
import { balanceOf as coinsOf } from './coins';
import { L, esc } from './telegram';

import { uniqLessons } from './lesson-dedupe';
import { billedUnits } from './billing';
const enc = encodeURIComponent;
type Lang = 'uk' | 'ru' | 'en';
type Role = 'self' | 'parent';
type Link = { role: Role; s: Record<string, unknown> };
const LOC: Record<Lang, string> = { uk: 'uk-UA', ru: 'ru-RU', en: 'en-GB' };
const asLang = (x: unknown): Lang => (x === 'ru' || x === 'en' ? x : 'uk');
const COLS = 'id,teacher_id,name,price,prepaid_lessons,owed_lessons,pay_mode,is_adult,user_id,tg_lang,parent_tg_lang,tz';

// Усі учні, до яких прив’язаний цей чат (сам учень або батьки; у батьків може бути кілька дітей)
export async function linksOf(chat: number): Promise<{ lang: Lang; links: Link[] }> {
  const c = enc(String(chat));
  const [own, kids] = await Promise.all([
    db.query(`students?tg_chat_id=eq.${c}&select=${COLS}`).catch(() => []),
    db.query(`students?parent_tg_chat_id=eq.${c}&select=${COLS}`).catch(() => []),
  ]);
  const links: Link[] = [...own.map((s) => ({ role: 'self' as Role, s })), ...kids.map((s) => ({ role: 'parent' as Role, s }))];
  const lang = asLang(own[0]?.tg_lang ?? kids[0]?.parent_tg_lang);
  return { lang, links };
}

const canPay = (k: Link) => k.role === 'parent' || Boolean(k.s.is_adult);
const hasCoins = (k: Link) => !k.s.is_adult;

export function menuKeyboard(lang: Lang, links: Link[]) {
  const t = (o: { uk: string; ru: string; en: string }) => L(lang, o);
  const rows: { text: string; callback_data: string }[][] = [];
  const first: { text: string; callback_data: string }[] = [];
  if (links.some(canPay)) first.push({ text: t({ uk: 'Оплата', ru: 'Оплата', en: 'Payments' }), callback_data: 'm:pay' });
  first.push({ text: t({ uk: 'Успішність', ru: 'Успеваемость', en: 'Progress' }), callback_data: 'm:stats' });
  rows.push(first);
  const second: { text: string; callback_data: string }[] = [
    { text: t({ uk: 'Заняття', ru: 'Занятия', en: 'Lessons' }), callback_data: 'm:next' },
    { text: t({ uk: 'Домашка', ru: 'Домашка', en: 'Homework' }), callback_data: 'm:hw' },
    { text: t({ uk: 'Словник', ru: 'Словарь', en: 'Words' }), callback_data: 'm:words' },
  ];
  if (links.some(hasCoins)) second.push({ text: t({ uk: 'Монетки', ru: 'Монетки', en: 'Coins' }), callback_data: 'm:coins' });
  rows.push(second);
  rows.push([{ text: t({ uk: 'Мова', ru: 'Язык', en: 'Language' }), callback_data: 'm:lang' }]);
  return { inline_keyboard: rows };
}

export const menuTitle = (lang: Lang) => L(lang, { uk: 'Що подивитися?', ru: 'Что посмотреть?', en: 'What would you like to see?' });
export const notLinked = 'Цей Telegram ще не підключений до учня. Відкрий посилання від учителя.\nЭтот Telegram ещё не подключён к ученику. Открой ссылку от учителя.\nThis Telegram is not linked to a student yet. Open the link from your teacher.';

const money = (n: number, lang: Lang) => `${Math.round(n).toLocaleString(LOC[lang])} ₴`;
const when = (iso: unknown, lang: Lang, tz = DEFAULT_TZ) => new Date(String(iso)).toLocaleString(LOC[lang], { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: tz });
const day = (iso: unknown, lang: Lang, tz = DEFAULT_TZ) => new Date(String(iso)).toLocaleDateString(LOC[lang], { day: 'numeric', month: 'short', timeZone: tz });

// Якщо до чату прив’язано кількох учнів (двоє дітей), спершу питаємо, про кого показати
export function pickChild(kind: string, lang: Lang, links: Link[]) {
  const seen = new Set<string>();
  const kids = links.filter((k) => { const id = String(k.s.id); if (seen.has(id)) return false; seen.add(id); return true; });
  return {
    text: L(lang, { uk: 'Про кого показати?', ru: 'О ком показать?', en: 'Who would you like to see?' }),
    reply_markup: { inline_keyboard: kids.map((k) => [{ text: String(k.s.name || '…'), callback_data: `c:${kind}:${k.s.id}` }]) },
  };
}
export const uniqKids = (links: Link[]) => new Set(links.map((k) => String(k.s.id))).size;

// Відповідь на кнопку: текст (HTML) для всіх прив’язаних учнів
export async function menuAnswer(kind: string, lang: Lang, links: Link[]): Promise<string> {
  const t = (o: { uk: string; ru: string; en: string }) => L(lang, o);
  const many = links.length > 1;
  const head = (k: Link) => (many ? `<b>${esc(String(k.s.name || ''))}</b>\n` : '');
  const parts: string[] = [];

  for (const k of links) {
    const sid = enc(String(k.s.id));
    if (kind === 'pay') {
      if (!canPay(k)) continue;
      const price = Number(k.s.price) || 0;
      const [pays, done] = await Promise.all([
        db.query(`payments?student_id=eq.${sid}&select=amount,at&order=at.desc`).catch(() => []),
        db.query(`lessons?student_id=eq.${sid}&status=in.(done,charged)&select=id,student_id,start,status,duration,trial`).then(uniqLessons).catch(() => []),
      ]);
      const paid = pays.reduce((n, p) => n + Number(p.amount || 0), 0);
      const start = ((Number(k.s.prepaid_lessons) || 0) - (Number(k.s.owed_lessons) || 0)) * price;
      const b = paid - billedUnits(done) * price + start;
      const lessons = price ? Math.round(Math.abs(b) / price) : 0;
      const post = k.s.pay_mode === 'post' || k.s.pay_mode === 'once';
      let line: string;
      if (b < 0) line = post
        ? t({ uk: `До оплати: <b>${money(-b, lang)}</b>`, ru: `К оплате: <b>${money(-b, lang)}</b>`, en: `To pay: <b>${money(-b, lang)}</b>` })
        : t({ uk: `Заборгованість: <b>${money(-b, lang)}</b>`, ru: `Задолженность: <b>${money(-b, lang)}</b>`, en: `Outstanding: <b>${money(-b, lang)}</b>` });
      else if (b > 0) line = t({ uk: `Оплачено наперед: <b>${money(b, lang)}</b>`, ru: `Оплачено наперёд: <b>${money(b, lang)}</b>`, en: `Paid in advance: <b>${money(b, lang)}</b>` });
      else line = t({ uk: 'Заборгованості немає, усе сплачено.', ru: 'Задолженности нет, всё оплачено.', en: 'Nothing owed, all paid.' });
      if (b !== 0 && lessons) line += t({ uk: ` (≈ ${lessons} зан.)`, ru: ` (≈ ${lessons} зан.)`, en: ` (≈ ${lessons} lessons)` });
      const extra = [
        price ? t({ uk: `Ціна заняття: ${money(price, lang)}`, ru: `Цена занятия: ${money(price, lang)}`, en: `Lesson price: ${money(price, lang)}` }) : '',
        pays.length ? t({ uk: 'Останні оплати:', ru: 'Последние оплаты:', en: 'Recent payments:' }) + '\n' + pays.slice(0, 3).map((p) => `${day(p.at, lang)}: ${money(Number(p.amount), lang)}`).join('\n') : '',
      ].filter(Boolean).join('\n');
      // реквізити вчителя: номер карти в <code>, щоб у Telegram скопіювати одним дотиком
      const ts = k.s.teacher_id ? await db.query(`teacher_settings?teacher_id=eq.${enc(String(k.s.teacher_id))}&select=pay_info`).catch(() => []) : [];
      const info = String(ts[0]?.pay_info || '').trim();
      const req = info ? '\n\n' + t({ uk: 'Реквізити для оплати:', ru: 'Реквизиты для оплаты:', en: 'Payment details:' }) + '\n<code>' + esc(info) + '</code>' : '';
      parts.push(`${head(k)}${line}${extra ? `\n${extra}` : ''}${req}`);
    }

    if (kind === 'stats') {
      const [ls, hw, words] = await Promise.all([
        db.query(`lessons?student_id=eq.${sid}&select=status,student_id,start&limit=500`).then(uniqLessons).catch(() => []),
        db.query(`homework?student_id=eq.${sid}&select=status,score,total,due&limit=200`).catch(() => []),
        db.query(`words?student_id=eq.${sid}&select=id`).catch(() => []),
      ]);
      const held = ls.filter((l) => l.status === 'done').length;
      const missed = ls.filter((l) => l.status === 'missed' || l.status === 'charged').length;
      const att = held + missed ? Math.round((held / (held + missed)) * 100) : null;
      const done = hw.filter((h) => h.status !== 'assigned');
      const scored = done.filter((h) => Number(h.total) > 0);
      const avg = scored.length ? Math.round((scored.reduce((n, h) => n + Number(h.score) / Number(h.total), 0) / scored.length) * 100) : null;
      const late = hw.filter((h) => h.status === 'assigned' && h.due && +new Date(String(h.due)) < Date.now()).length;
      parts.push(head(k) + [
        t({ uk: `Занять проведено: <b>${held}</b>`, ru: `Занятий проведено: <b>${held}</b>`, en: `Lessons held: <b>${held}</b>` }),
        att != null ? t({ uk: `Відвідуваність: <b>${att}%</b>${missed ? `, пропусків ${missed}` : ''}`, ru: `Посещаемость: <b>${att}%</b>${missed ? `, пропусков ${missed}` : ''}`, en: `Attendance: <b>${att}%</b>${missed ? `, ${missed} missed` : ''}` }) : '',
        t({ uk: `Домашок здано: <b>${done.length} з ${hw.length}</b>${late ? `, прострочено ${late}` : ''}`, ru: `Домашек сдано: <b>${done.length} из ${hw.length}</b>${late ? `, просрочено ${late}` : ''}`, en: `Homework done: <b>${done.length} of ${hw.length}</b>${late ? `, ${late} overdue` : ''}` }),
        avg != null ? t({ uk: `Середній бал: <b>${avg}%</b>`, ru: `Средний балл: <b>${avg}%</b>`, en: `Average score: <b>${avg}%</b>` }) : '',
        t({ uk: `Слів у словнику: <b>${words.length}</b>`, ru: `Слов в словаре: <b>${words.length}</b>`, en: `Words learned: <b>${words.length}</b>` }),
      ].filter(Boolean).join('\n'));
    }

    if (kind === 'coins') {
      if (!hasCoins(k)) continue;
      const uid = k.s.user_id ? String(k.s.user_id) : '';
      const n = uid ? await coinsOf(uid).catch(() => 0) : 0;
      parts.push(head(k) + (uid
        ? t({ uk: `Монетки Murly: <b>${n}</b>. Їх заробляють за домашку, слова та ігри і витрачають у крамничці.`, ru: `Монетки Murly: <b>${n}</b>. Их зарабатывают за домашку, слова и игры и тратят в магазинчике.`, en: `Murly coins: <b>${n}</b>. Earned for homework, words and games, spent in the shop.` })
        : t({ uk: 'Монетки з’являться, коли учень увійде у свій кабінет на сайті.', ru: 'Монетки появятся, когда ученик войдёт в свой кабинет на сайте.', en: 'Coins appear once the student signs in to their account on the site.' })));
    }

    if (kind === 'words') {
      const ws = await db.query(`words?student_id=eq.${sid}&select=en,uk,at&order=at.desc&limit=200`).catch(() => []);
      const seen = new Set<string>();
      const list = ws.filter((w) => { const e = String(w.en || '').trim().toLowerCase(); if (!e || seen.has(e)) return false; seen.add(e); return true; });
      const shown = list.slice(0, 60);
      parts.push(head(k) + (shown.length
        ? t({ uk: `Слів у словнику: <b>${list.length}</b>`, ru: `Слов в словаре: <b>${list.length}</b>`, en: `Words: <b>${list.length}</b>` }) + '\n\n'
          + shown.map((w) => `<b>${esc(String(w.en))}</b>: ${esc(String(w.uk || ''))}`).join('\n')
          + (list.length > shown.length ? '\n\n' + t({ uk: `Тут останні ${shown.length}. Усі слова й тренування в кабінеті: murly.com.ua/student`, ru: `Здесь последние ${shown.length}. Все слова и тренировки в кабинете: murly.com.ua/student`, en: `Showing the latest ${shown.length}. All words and practice: murly.com.ua/student` }) : '')
        : t({ uk: 'Словник поки порожній. Слова з уроків з’являться тут.', ru: 'Словарь пока пуст. Слова с уроков появятся здесь.', en: 'No words yet. Words from lessons will appear here.' })));
    }

    if (kind === 'next') {
      const nowIso = enc(new Date().toISOString());
      const [up, past] = await Promise.all([
        db.query(`lessons?student_id=eq.${sid}&status=eq.planned&start=gte.${nowIso}&select=student_id,start,topic&order=start.asc&limit=8`).then((r) => uniqLessons(r).slice(0, 4)).catch(() => []),
        db.query(`lessons?student_id=eq.${sid}&start=lt.${nowIso}&status=in.(done,missed,charged,cancelled)&select=student_id,start,status&order=start.desc&limit=12`).then((r) => uniqLessons(r).slice(0, 6)).catch(() => []),
      ]);
      const tz = tzOr(k.s.tz);
      // батькам тему не показуємо: там можуть бути нотатки вчителя
      const showTopic = k.role === 'self';
      const ST: Record<string, { uk: string; ru: string; en: string }> = {
        done: { uk: 'був', ru: 'был', en: 'attended' },
        missed: { uk: 'пропуск', ru: 'пропуск', en: 'missed' },
        charged: { uk: 'пропуск, оплачується', ru: 'пропуск, оплачивается', en: 'missed, charged' },
        cancelled: { uk: 'скасовано', ru: 'отменён', en: 'cancelled' },
      };
      const a = up.length
        ? up.map((l) => `${when(l.start, lang, tz)}${showTopic && l.topic ? `: ${esc(String(l.topic))}` : ''}`).join('\n')
        : t({ uk: 'Найближчих занять поки не заплановано.', ru: 'Ближайших занятий пока не запланировано.', en: 'No upcoming lessons yet.' });
      const b = past.length
        ? `\n\n<b>${t({ uk: 'Минулі заняття', ru: 'Прошедшие занятия', en: 'Past lessons' })}</b>\n` + past.map((l) => `${day(l.start, lang, tz)}: ${t(ST[String(l.status)] || ST.done)}`).join('\n')
        : '';
      parts.push(head(k) + a + b);
    }

    if (kind === 'hw') {
      const open = await db.query(`homework?student_id=eq.${sid}&status=eq.assigned&select=title,due&order=due.asc.nullslast&limit=6`).catch(() => []);
      parts.push(head(k) + (open.length
        ? open.map((h) => {
          const late = h.due && +new Date(String(h.due)) < Date.now();
          return `${esc(String(h.title))}${h.due ? ` (${late ? t({ uk: 'прострочено', ru: 'просрочено', en: 'overdue' }) : t({ uk: 'до', ru: 'до', en: 'due' })} ${when(h.due, lang)})` : ''}`;
        }).join('\n')
        : t({ uk: 'Усі домашки здано.', ru: 'Все домашки сданы.', en: 'All homework is done.' })));
    }
  }
  if (!parts.length) return t({ uk: 'Тут поки нічого показати.', ru: 'Здесь пока нечего показать.', en: 'Nothing to show here yet.' });
  const title = {
    pay: t({ uk: 'Оплата', ru: 'Оплата', en: 'Payments' }), stats: t({ uk: 'Успішність', ru: 'Успеваемость', en: 'Progress' }),
    coins: t({ uk: 'Монетки', ru: 'Монетки', en: 'Coins' }), next: t({ uk: 'Заняття: найближчі', ru: 'Занятия: ближайшие', en: 'Lessons: upcoming' }),
    hw: t({ uk: 'Домашка до здачі', ru: 'Домашка к сдаче', en: 'Homework to do' }),
    words: t({ uk: 'Словник', ru: 'Словарь', en: 'Words' }),
  }[kind] || '';
  return `<b>${title}</b>\n\n${parts.join('\n\n')}`;
}

// ---------- Меню вчителя: перевірка, оплати, розклад ----------
export async function teacherOf(chat: number): Promise<{ id: string; lang: Lang } | null> {
  const r = await db.query(`teacher_settings?tg_chat_id=eq.${enc(String(chat))}&select=teacher_id,tg_lang`).catch(() => []);
  return r[0] ? { id: String(r[0].teacher_id), lang: asLang(r[0].tg_lang) } : null;
}

export function teacherKeyboard(lang: Lang) {
  const t = (o: { uk: string; ru: string; en: string }) => L(lang, o);
  return { inline_keyboard: [
    [{ text: t({ uk: 'На перевірку', ru: 'На проверку', en: 'To review' }), callback_data: 't:review' }, { text: t({ uk: 'Оплати й борги', ru: 'Оплаты и долги', en: 'Payments' }), callback_data: 't:pay' }],
    [{ text: t({ uk: 'Розклад', ru: 'Расписание', en: 'Schedule' }), callback_data: 't:today' }, { text: t({ uk: 'Мова', ru: 'Язык', en: 'Language' }), callback_data: 'm:lang' }],
  ] };
}

// Початок доби за Києвом (UTC-мітка), зсув у днях
function kyivDayStart(addDays = 0, TZ = DEFAULT_TZ) {
  const now = new Date();
  const k = new Date(now.toLocaleString('en-US', { timeZone: TZ }));
  const off = k.getTime() - now.getTime();
  k.setHours(0, 0, 0, 0); k.setDate(k.getDate() + addDays);
  return new Date(k.getTime() - off);
}

// Баланс кожного учня вчителя: < 0 борг
export async function teacherBalances(teacherId: string) {
  const T = enc(teacherId);
  const [st, pays, done] = await Promise.all([
    db.query(`students?teacher_id=eq.${T}&select=id,name,price,prepaid_lessons,owed_lessons,pay_mode`).catch(() => []),
    db.query(`payments?teacher_id=eq.${T}&select=student_id,amount`).catch(() => []),
    db.query(`lessons?teacher_id=eq.${T}&status=in.(done,charged)&select=student_id,start,status,duration,trial`).then(uniqLessons).catch(() => []),
  ]);
  return st.map((s) => {
    const price = Number(s.price) || 0;
    const paid = pays.filter((p) => p.student_id === s.id).reduce((n, p) => n + Number(p.amount || 0), 0);
    const held = billedUnits(done.filter((l) => l.student_id === s.id));
    const start = ((Number(s.prepaid_lessons) || 0) - (Number(s.owed_lessons) || 0)) * price;
    return { id: String(s.id), name: String(s.name || ''), price, post: s.pay_mode === 'post', b: paid - held * price + start };
  });
}

export async function teacherAnswer(kind: string, lang: Lang, teacherId: string): Promise<string> {
  const t = (o: { uk: string; ru: string; en: string }) => L(lang, o);
  const TZ = await teacherTz(teacherId);
  const T = enc(teacherId);
  if (kind === 'review') {
    const [hw, st] = await Promise.all([
      db.query(`homework?teacher_id=eq.${T}&status=eq.done&select=student_id,title,score,total,done_at&order=done_at.asc&limit=30`).catch(() => []),
      db.query(`students?teacher_id=eq.${T}&select=id,name`).catch(() => []),
    ]);
    if (!hw.length) return `<b>${t({ uk: 'На перевірку', ru: 'На проверку', en: 'To review' })}</b>\n\n${t({ uk: 'Усе перевірено, нових здач немає.', ru: 'Всё проверено, новых сдач нет.', en: 'All checked, nothing new.' })}`;
    const nm = (id: unknown) => esc(String(st.find((s) => s.id === id)?.name || ''));
    return `<b>${t({ uk: `На перевірку: ${hw.length}`, ru: `На проверку: ${hw.length}`, en: `To review: ${hw.length}` })}</b>\n\n` +
      hw.map((h) => `${nm(h.student_id)}: ${esc(String(h.title || ''))}${Number(h.total) ? ` (${h.score}/${h.total})` : ''}${h.done_at ? `, ${day(h.done_at, lang, TZ)}` : ''}`).join('\n') +
      `\n\nmurly.com.ua/teacher/review`;
  }
  if (kind === 'pay') {
    const all = await teacherBalances(teacherId);
    const owe = all.filter((x) => x.b < 0).sort((a, b) => a.b - b.b);
    const soon = all.filter((x) => !x.post && x.b >= 0 && x.price && x.b < x.price);
    const ahead = all.filter((x) => x.b > 0).reduce((n, x) => n + x.b, 0);
    const lines: string[] = [];
    if (owe.length) {
      lines.push(`<b>${t({ uk: 'Чекають оплати', ru: 'Ждут оплаты', en: 'Awaiting payment' })}</b> (${money(owe.reduce((n, x) => n - x.b, 0), lang)})`);
      owe.forEach((x) => lines.push(`${esc(x.name)}: ${money(-x.b, lang)}${x.price ? ` (≈ ${Math.round(-x.b / x.price)} ${t({ uk: 'зан.', ru: 'зан.', en: 'lessons' })})` : ''}${x.post ? t({ uk: ', оплата після', ru: ', оплата после', en: ', pays after' }) : ''}`));
    } else lines.push(t({ uk: 'Боргів немає.', ru: 'Долгов нет.', en: 'Nobody owes anything.' }));
    if (soon.length) lines.push('', `<b>${t({ uk: 'Наступне заняття не оплачене', ru: 'Следующее занятие не оплачено', en: 'Next lesson not paid yet' })}</b>`, soon.map((x) => esc(x.name)).join(', '));
    if (ahead) lines.push('', t({ uk: `Передоплати в учнів: ${money(ahead, lang)}`, ru: `Предоплаты у учеников: ${money(ahead, lang)}`, en: `Prepaid by students: ${money(ahead, lang)}` }));
    return `<b>${t({ uk: 'Оплати', ru: 'Оплаты', en: 'Payments' })}</b>\n\n${lines.join('\n')}`;
  }
  if (kind === 'today') {
    const [ls, st] = await Promise.all([
      db.query(`lessons?teacher_id=eq.${T}&status=eq.planned&start=gte.${enc(kyivDayStart(0, TZ).toISOString())}&start=lt.${enc(kyivDayStart(2, TZ).toISOString())}&select=student_id,start,topic&order=start.asc`).then(uniqLessons).catch(() => []),
      db.query(`students?teacher_id=eq.${T}&select=id,name`).catch(() => []),
    ]);
    const nm = (id: unknown) => esc(String(st.find((s) => s.id === id)?.name || ''));
    const tm = (iso: unknown) => new Date(String(iso)).toLocaleTimeString(LOC[lang], { hour: '2-digit', minute: '2-digit', timeZone: TZ });
    const split = kyivDayStart(1, TZ).getTime();
    const block = (title: string, arr: Record<string, unknown>[]) => `<b>${title}</b>\n` + (arr.length ? arr.map((l) => `${tm(l.start)} ${nm(l.student_id)}${l.topic ? `: ${esc(String(l.topic))}` : ''}`).join('\n') : t({ uk: 'Занять немає', ru: 'Занятий нет', en: 'No lessons' }));
    return `${block(t({ uk: 'Сьогодні', ru: 'Сегодня', en: 'Today' }), ls.filter((l) => +new Date(String(l.start)) < split))}\n\n${block(t({ uk: 'Завтра', ru: 'Завтра', en: 'Tomorrow' }), ls.filter((l) => +new Date(String(l.start)) >= split))}`;
  }
  return '';
}
