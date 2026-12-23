// Усі документи для друку за id
import type { Block, PrintDoc } from './types';
import { NMT_CHECKLIST } from './nmt-checklist';
import { WORDS_100 } from './words-100';
import { VERBS_30 } from './verbs-30';
import { EXTRAS } from './extras';
import { TEACHERS } from './teachers';
import { KIDS } from './kids';
import { FUN } from './fun';
import { XMAS } from './xmas';
import { DO_MAKE } from './do-make';
import { PHRASALS } from './phrasal';
import { GRAMMAR } from '../grammar';
import { localizeGrammar } from '../content/grammar';
import type { L2 } from './types';
import { BOOST, GRAMMAR_MORE } from './boost';
import { BOOST_2 } from './boost-2';
import { BOOST_3 } from './boost-3';
import type { Boost } from './boost';

// Граматика A1-B1 з наших тем: правило, приклади, помилки, вправи; ключі в кінці
function grammarDoc(): PrintDoc {
  const topics = GRAMMAR.filter((g) => g.level !== 'B2');
  const blocks: Block[] = [];
  const keys: string[] = [];
  // кожен текст двома мовами: українська з теми, російська з перекладу сайту
  const two = (a: string, b: string): L2 | string => (a === b ? a : { uk: a, ru: b });
  topics.forEach((g, i) => {
    const r = localizeGrammar(g, 'ru');
    blocks.push({ h: two(`${i + 1}. ${g.title} (${g.level}) · ${g.uk}`, `${i + 1}. ${g.title} (${g.level}) · ${r.uk}`) }, { p: two(g.lead, r.lead) });
    blocks.push({ table: { head: ['', 'Formula', 'Example'], rows: g.formula.map((f, k) => [two(f.sign, r.formula[k]?.sign ?? f.sign), two(f.text, r.formula[k]?.text ?? f.text), f.example]) } });
    blocks.push({ table: { head: ['Use', 'Example', { uk: 'Переклад', ru: 'Перевод' }], rows: g.uses.map((u, k) => [two(u.title, r.uses[k]?.title ?? u.title), u.example, two(u.uk, r.uses[k]?.uk ?? u.uk)]) } });
    if (g.markers?.length) blocks.push({ p: `Markers: ${g.markers.join(', ')}` });
    // показуємо тільки правильну форму і лайфхак, помилкову не друкуємо: вона запам’ятовується
    blocks.push({ table: { head: [{ uk: 'Як правильно', ru: 'Как правильно' }, { uk: 'Чому так', ru: 'Почему так' }], rows: g.mistakes.map((m, k) => [m.right, two(m.note, r.mistakes[k]?.note ?? m.note)]) } });
    blocks.push({ tip: two(`Лайфхак: ${g.tip}`, `Лайфхак: ${r.tip}`) });
    const qs = g.quiz.slice(0, 8);
    blocks.push({ tasks: { title: { uk: `${g.title}: вправа 1`, ru: `${g.title}: упражнение 1` }, items: qs.map((q) => `${q.q}  (${q.options.join(' / ')})`) } });
    keys.push(`${i + 1}. ${g.title}: ${qs.map((q, k) => `${k + 1}) ${q.a}`).join('; ')}`);
    const more = GRAMMAR_MORE[g.title];
    if (more) blocks.push({ tasks: { title: { uk: `${g.title}: вправа 2`, ru: `${g.title}: упражнение 2` }, items: more.map((m) => m[0]), keys: more.map((m) => m[1]) } });
  });
  blocks.push({ pagebreak: true }, { answers: { title: { uk: 'Ключі до вправ', ru: 'Ключи к упражнениям' }, items: keys } });
  return { id: 'grammar-a1b1', title: { uk: 'Уся граматика простими словами з лайфхаками', ru: 'Вся грамматика простыми словами с лайфхаками' }, subtitle: { uk: `${topics.length} тем A1-B1: правило людською мовою, приклади, лайфхаки і вправи з ключами`, ru: `${topics.length} тем A1-B1: правило человеческим языком, примеры, лайфхаки и упражнения с ключами` }, level: 'A1-B1', blocks };
}

// Кожна мова отримує свій переклад: «X (ру: Y)», «Title (Укр / Рус)» і таблиці з колонками «Українською» + «По-російськи» стають двомовними клітинками
const UKR = /[ЇїІіЄєҐґ]/;
function split(x: L2 | string): L2 | string {
  if (typeof x !== 'string') return x;
  const ri = x.lastIndexOf(' (ру: ');
  if (ri > 0 && x.trimEnd().endsWith(')')) {
    const uk = x.slice(0, ri); const ru = x.trimEnd().slice(ri + 6, -1);
    const pre = uk.includes(' · ') ? uk.slice(0, uk.lastIndexOf(' · ') + 3) : '';
    return { uk, ru: pre + ru };
  }
  const m = x.match(/^(.*)\(([^()/]+) \/ ([^()/]+)\)\s*$/);
  if (m && /[А-Яа-яЇїІіЄєҐґ]/.test(m[2])) return { uk: `${m[1]}(${m[2]})`, ru: `${m[1]}(${m[3]})` };
  return x;
}
function norm(d: PrintDoc): PrintDoc {
  const blocks = d.blocks.map((b): Block => {
    if ('h' in b) return { h: split(b.h) };
    if ('p' in b) return { p: split(b.p) };
    if ('tip' in b) return { tip: noHack(split(b.tip)) };
    if ('list' in b) return { list: b.list.map(split) };
    if ('check' in b) return { check: b.check.map(split) };
    if ('cards' in b) return { cards: b.cards.map((c) => ({ front: c.front, back: split(c.back) })) };
    if ('table' in b) {
      const h = b.table.head.map((x) => (typeof x === 'string' ? x : x.uk));
      const iu = h.indexOf('Українською'); const ir = h.indexOf('По-російськи');
      if (iu >= 0 && ir === iu + 1) {
        const merge = <T,>(row: T[], cell: T) => [...row.slice(0, iu), cell, ...row.slice(ir + 1)];
        return { table: {
          head: merge(b.table.head, { uk: 'Переклад', ru: 'Перевод' } as L2 | string),
          rows: b.table.rows.map((r) => merge(r, { uk: String(r[iu]), ru: String(r[ir]) } as L2 | string)),
        } };
      }
      return { table: { head: b.table.head, rows: b.table.rows.map((r) => r.map(split)) } };
    }
    return b;
  });
  return { ...d, blocks };
}
void UKR;

// Розширення з boost.ts: нові блоки вставляємо перед вказаним заголовком (або в кінець),
// ключі вправ з keys збираємо в окремий блок відповідей
// Правильний варіант не має завжди стояти першим: міняємо порядок у дужках однаково для друку, тренажера й ігор.
// Ключі записані словами, тому від порядку не залежать.
function mix(d: PrintDoc): PrintDoc {
  const one = (raw: string) => raw.replace(/\(([^()]+ \/ [^()]+)\)\s*$/, (all, inner: string) => {
    const o = inner.split(' / ');
    let h = 7; for (const c of raw) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const k = o.length === 2 ? (h >>> 3) % 2 : (h >>> 3) % o.length;
    return `(${[...o.slice(k), ...o.slice(0, k)].join(' / ')})`;
  });
  return { ...d, blocks: d.blocks.map((b): Block => ('tasks' in b ? { tasks: { ...b.tasks, items: b.tasks.items.map(one) } } : b)) };
}

// Порада і так у рамці: слово «Лайфхак» перед кожною зайве
const noHack = (x: L2 | string): L2 | string => {
  const f = (y: string) => y.replace(/^Лайфхак: (.)/, (_, c: string) => c.toUpperCase());
  return typeof x === 'string' ? f(x) : { uk: f(x.uk), ru: f(x.ru) };
};

function boost(d: PrintDoc): PrintDoc {
  const b1 = BOOST[d.id]; const b2 = BOOST_2[d.id] || BOOST_3[d.id];
  // обидва розширення разом: спершу перше (з before), друге завжди в кінець документа
  const b: Boost | undefined = b1 || (b2 ? { blocks: [] } : undefined);
  let blocks = [...d.blocks];
  if (b) {
    const at = b.before ? blocks.findIndex((x) => 'h' in x && typeof x.h !== 'string' && x.h.ru === b.before) : -1;
    if (at >= 0) blocks.splice(at, 0, ...b.blocks); else blocks.push(...b.blocks);
    if (b.head) blocks.splice(1, 0, ...b.head);
    if (b2) { blocks.push(...b2.blocks); if (b2.head) blocks.splice(1, 0, ...b2.head); }
  }
  const keyed = blocks.filter((x): x is Extract<Block, { tasks: unknown }> => 'tasks' in x && !!x.tasks.keys?.length);
  if (keyed.length) {
    const t = (x: L2 | string, l: 'uk' | 'ru') => (typeof x === 'string' ? x : x[l]);
    // слова-підказки з назви вправи в ключах не повторюємо
    const name = (x: string) => x.replace(/: [a-z][^:]*,[^:]*$/i, '');
    const line = (x: (typeof keyed)[number], l: 'uk' | 'ru') => `${name(t(x.tasks.title, l))}: ${(x.tasks.keys || []).map((k, i) => `${i + 1}) ${k}`).join('; ')}`;
    blocks = blocks.filter((x) => !('pagebreak' in x) || blocks.indexOf(x) !== blocks.length - 1);
    const more = blocks.some((x) => 'answers' in x);
    blocks.push({ answers: { title: more ? { uk: 'Ключі до вправ, частина 2', ru: 'Ключи к упражнениям, часть 2' } : { uk: 'Ключі до вправ', ru: 'Ключи к упражнениям' }, items: keyed.map((x) => ({ uk: line(x, 'uk'), ru: line(x, 'ru') })), auto: true } });
  }
  return { ...d, blocks };
}

export const DOCS: Record<string, PrintDoc> = Object.fromEntries(
  [...NMT_CHECKLIST, ...WORDS_100, ...VERBS_30, ...EXTRAS, ...TEACHERS, ...KIDS, ...FUN, ...XMAS, ...DO_MAKE, ...PHRASALS, grammarDoc()].map((d) => [d.id, mix(norm(boost(d)))]),
);
export const getDoc = (id: string) => DOCS[id];
