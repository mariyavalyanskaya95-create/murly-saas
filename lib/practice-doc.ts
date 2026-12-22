// Ігри до чек-листа: слова, вирази і вправи з друкованого матеріалу стають наборами для GameHub.
// Сюди веде другий QR з PDF, тому тема гри завжди збігається з темою матеріалу.
import type { Block, L2, PrintDoc } from './printables/types';
import type { GameItem, GameSet, GameTemplate } from '@/components/games/engine';
import { buildSheet, type Lang2 } from './sheet';

const s = (x: L2 | string, l: Lang2) => (typeof x === 'string' ? x : x[l] || x.uk);
const NUM = /^\s*\d+[.)]\s*/;
const WORD_HEAD = /^(english|phrasal verb|вираз|word|word \/ phrase|фраза|слово|phrase)$/i;
const TESTS: GameTemplate[] = ['quiz', 'cards'];
const PAIRS: GameTemplate[] = ['quiz', 'match', 'memory', 'cards'];
const L = (l: Lang2, uk: string, ru: string) => (l === 'ru' ? ru : uk);

// англійська відповідь без номера, уточнень у дужках і трьох крапок
const clean = (x: string) => x.replace(NUM, '').replace(/\s*\([^)]*\)/g, '').replace(/\s*(\.\.\.|…)\s*/g, ' ').replace(/\s+/g, ' ').trim();
const short = (x: string) => { const y = x.replace(/^(Вправа|Упражнение|Частина|Часть|Тест|Тренування|Тренировка)( \d+)?\.\s*/i, '').replace(/[.?]? ?(Обери|Выбери) a (або|или) b(, c| або c| или c)?$/i, '').split(/: (?=[a-z])/i)[0].trim(); return y.length > 38 ? `${y.slice(0, 36).trim()}…` : y; };
const uniq = (items: GameItem[]) => Array.from(new Map(items.map((i) => [i.q, i])).values());

function tableSets(b: Extract<Block, { table: unknown }>, title: string, l: Lang2): { words?: GameItem[]; set?: Omit<GameSet, 'id'>; } {
  const head = b.table.head.map((h) => s(h, 'uk').trim());
  const rows = b.table.rows.map((r) => r.map((c) => s(c, l)));
  const h0 = head[0];
  if (h0 === 'Word') return { set: { title: short(title), prompt: L(l, 'Яке це слово?', 'Какое это слово?'), items: rows.map((r) => ({ q: r[1], a: clean(r[0]) })) } };
  if (WORD_HEAD.test(h0) && head.length > 1) {
    const exFirst = /^example$/i.test(head[1]);
    const tr = exFirst ? 2 : 1; const ex = exFirst ? 1 : 2;
    const hide = (e: string | undefined, w: string) => (e && !e.toLowerCase().includes(w.toLowerCase()) ? undefined : e?.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '___'));
    return { words: rows.map((r) => { const a = clean(r[0]); return { q: r[tr], a, hint: hide(r[ex], a.replace(/^(to|an?|the) /, '')) }; }) };
  }
  if (h0 === 'British') return { set: { title: L(l, 'Британська чи американська', 'Британский или американский'), prompt: L(l, 'Як це скажуть у Британії?', 'Как это скажут в Британии?'), items: rows.map((r) => ({ q: `${r[1]} (US)`, a: r[0], hint: r[2] })) } };
  if (h0 === 'Скорочення') return { set: { title: L(l, 'Скорочення в чатах', 'Сокращения в чатах'), prompt: L(l, 'Як це пишуть у чаті?', 'Как это пишут в чате?'), items: rows.map((r) => ({ q: r[1], a: r[0], hint: r[2] })), only: PAIRS } };
  if (h0 === 'У тексті') return { set: { title: L(l, 'Те саме іншими словами', 'То же другими словами'), prompt: L(l, 'Знайди фразу з тим самим змістом', 'Найди фразу с тем же смыслом'), items: rows.map((r) => ({ q: r[0], a: r[1] })), only: PAIRS } };
  if (h0 === 'Замість') return { set: { title: L(l, 'Сильніші слова', 'Более сильные слова'), prompt: L(l, 'Чим замінити?', 'Чем заменить?'), items: rows.map((r) => ({ q: r[0], a: r[1] })), only: PAIRS } };
  if (h0 === 'Час' && head[1] === 'Example') return { set: { title: L(l, 'Впізнай час', 'Узнай время'), prompt: L(l, 'Який це час?', 'Какое это время?'), items: rows.map((r) => ({ q: r[1], a: r[0], hint: r[2] })), only: PAIRS } };
  if (h0 === 'Дієслово' && head[1] === 'Сталі вирази') {
    const both = /^a (shower|rest|look|break)$/; // бувають і з have, і з take
    const verbs = rows.map((r) => r[0]);
    return { set: { title: 'Make, do, take, have, pay', prompt: L(l, 'Обери дієслово', 'Выбери глагол'), items: rows.flatMap((r) => r[1].split(/,\s*/).filter((x) => !x.includes('(') && !both.test(x)).map((x) => ({ q: `___ ${x}`, a: r[0], options: verbs }))), only: TESTS } };
  }
  if (h0 === 'Прийменник') {
    const preps = rows.map((r) => r[0]);
    return { set: { title: L(l, 'Прийменники', 'Предлоги'), prompt: L(l, 'Обери прийменник', 'Выбери предлог'), items: rows.flatMap((r) => r[1].split(/,\s*/).filter((x) => x.endsWith(` ${r[0]}`)).map((x) => ({ q: `${x.slice(0, -r[0].length)}___`, a: r[0], options: preps }))), only: TESTS } };
  }
  return {};
}

export function docGames(doc: PrintDoc, l: Lang2): GameSet[] {
  const sets: GameSet[] = [];
  const words: { title: string; items: GameItem[] }[] = [];
  const extra: Omit<GameSet, 'id'>[] = [];
  let lastH = '';
  let lesson = '';
  for (const b of doc.blocks as Block[]) {
    if ('h' in b) { lastH = s(b.h, l); const les = lastH.match(/^Lesson \d+\.\s*(.+)$/); if (les) lesson = les[1]; }
    if (!('table' in b)) continue;
    const r = tableSets(b, lastH, l);
    if (r.words && r.words.length >= 4) words.push({ title: lesson || lastH, items: r.words });
    if (r.set && r.set.items.length >= 4) extra.push(r.set);
  }
  const ask = L(l, 'Як це англійською?', 'Как это по-английски?');
  const all = uniq(words.flatMap((w) => w.items));
  // do чи make: з назви фрази прибираємо дієслово
  if (doc.id === 'do-make') {
    const items = all.filter((x) => /^(do|make) /.test(x.a)).map((x) => ({ q: x.a.replace(/^(do|make) /, '___ '), a: x.a.split(' ')[0], hint: x.q, options: ['do', 'make'] }));
    sets.push({ id: 'verb', title: 'Do / make', prompt: L(l, 'Do чи make?', 'Do или make?'), items, only: TESTS });
  }
  if (all.length) sets.push({ id: 'words', title: words.length > 1 ? L(l, 'Усе разом', 'Всё вместе') : L(l, 'Слова і фрази', 'Слова и фразы'), prompt: ask, items: all });
  // великі списки ділимо на порції по 15, щоб можна було йти крок за кроком
  if (words.length > 1 && words.length <= 12 && words.every((w) => w.title)) words.forEach((w, i) => sets.push({ id: `w${i}`, title: `${i + 1}. ${short(w.title.replace(/^\d+\.\s*/, ''))}`, prompt: ask, items: w.items }));
  else if (all.length > 24) for (let i = 0; i < all.length; i += 15) { const part = all.slice(i, i + 15); if (part.length >= 4) sets.push({ id: `p${i}`, title: `${i + 1}-${i + part.length}`, prompt: ask, items: part }); }
  extra.forEach((x, i) => sets.push({ ...x, id: `x${i}` }));

  // вправи: варіанти з дужок або a) b) c), а для пропусків варіанти беремо з відповідей тієї ж вправи
  const { parts, keys } = buildSheet(doc, l);
  const groups = new Map<string, GameItem[]>();
  for (const p of parts) {
    if (p.type !== 'tasks' || !p.items[0]?.id.startsWith('t')) continue;
    const items: GameItem[] = [];
    for (const it of p.items) {
      const key = keys[it.id];
      if (!key) continue;
      const q = it.text.replace(NUM, '').trim();
      if (!q || q === '___') continue;
      if (it.options) {
        const letter = key.trim().match(/^([a-c])$/i)?.[1].toLowerCase();
        const a = letter ? it.options.find((o) => o.startsWith(`${letter})`)) : it.options.find((o) => o.toLowerCase() === key.trim().toLowerCase());
        if (a) items.push({ q, a: a.replace(/^[a-c]\)\s*/, ''), options: it.options.map((o) => o.replace(/^[a-c]\)\s*/, '')) });
      } else items.push({ q, a: key });
    }
    const gaps = new Set(items.filter((i) => !i.options).map((i) => i.a));
    const ok = items.filter((i) => i.options || gaps.size >= 4);
    if (ok.length < 4) continue;
    const name = p.title.replace(/:\s*(вправа|упражнение) \d+$/i, '');
    groups.set(name, [...(groups.get(name) || []), ...ok]);
  }
  let g = 0;
  for (const [name, items] of groups) {
    // відповіді-підказки з інших вправ не змішуємо: у кожного пропуску варіанти зі своєї групи
    sets.push({ id: `t${g++}`, title: short(name), prompt: L(l, 'Обери правильну відповідь', 'Выбери правильный ответ'), items, only: TESTS });
  }
  return sets;
}

// Без покупки відкрита перша порція: видно, як це працює
export const demoGames = (sets: GameSet[]): GameSet[] => {
  const first = sets.find((x) => x.items.length >= 8) || sets[0];
  return first ? [{ ...first, items: first.items.slice(0, 10) }] : [];
};
export const hasGames = (doc: PrintDoc) => docGames(doc, 'uk').length > 0;
