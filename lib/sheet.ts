// Онлайн-тренажер до чек-листа: вправи з друкованого матеріалу стають інтерактивними.
// Ключі лишаються на сервері: клієнт отримує тільки завдання, перевірку робить /api/sheet.
import { sideOf, type Block, type L2, type PrintDoc } from './printables/types';

export type Lang2 = 'uk' | 'ru';
export type SheetItem = { id: string; text: string; kind: 'gap' | 'choice' | 'free'; options?: string[] };
export type SheetPart =
  | { type: 'tasks'; title: string; items: SheetItem[] }
  | { type: 'check'; title: string; items: { id: string; text: string }[] };

const s = (x: L2 | string, l: Lang2) => (typeof x === 'string' ? x : x[l] || x.uk);
const NUM = /^\s*(\d+)[.)]\s*/;

// «(a / b / c)» у кінці пункту або «a) ... b) ...» перетворюємо на кнопки вибору
function parseItem(raw: string): { text: string; kind: SheetItem['kind']; options?: string[] } {
  const body = raw.replace(NUM, '').trim();
  if (/^_+\s*$/.test(body) || body === '') return { text: raw, kind: 'free' };
  const paren = body.match(/\(([^()]+\/[^()]+)\)\s*$/);
  if (paren && body.includes('___')) {
    return { text: body.slice(0, paren.index).trim(), kind: 'choice', options: paren[1].split('/').map((o) => o.trim()).filter(Boolean) };
  }
  const ab = body.match(/^(.*?):\s*a\)\s*(.+?)\s+b\)\s*(.+?)(?:\s+c\)\s*(.+))?$/);
  if (ab) return { text: ab[1].trim(), kind: 'choice', options: [`a) ${ab[2].trim()}`, `b) ${ab[3].trim()}`, ...(ab[4] ? [`c) ${ab[4].trim()}`] : [])] };
  return { text: body, kind: 'gap' };
}

type Built = { parts: SheetPart[]; keys: Record<string, string>; shows: Record<string, string> };

// Таблиці слів і виразів теж стають вправою: бачиш переклад, згадуєш англійською
const VOCAB_HEAD = /^(english|phrasal verb|вираз|выражение|word|word \/ phrase)$/i;
function vocabPart(b: Extract<Block, { table: unknown }>, idx: number, lang: Lang2, title: string) {
  const head = b.table.head.map((h) => s(h, 'ru'));
  if (!VOCAB_HEAD.test(head[0].trim())) return null;
  const col = head.length >= 4 ? (lang === 'uk' ? 1 : 2) : 1;
  const keys: Record<string, string> = {};
  const shows: Record<string, string> = {};
  const items: SheetItem[] = b.table.rows.map((r, k) => {
    const id = `w${idx}-${k}`;
    const en = s(r[0], lang).replace(NUM, '').trim();
    const alts = en.split(/\s*\/\s*/).flatMap((a) => { const m = a.match(/^(to|a|an|the) (.+)$/); return m ? [a, m[2]] : [a]; });
    keys[id] = alts.join(' | ');
    shows[id] = en;
    const first = en.replace(/^to /, '').charAt(0);
    return { id, text: `${s(r[col], lang)}  (${first}...)`, kind: 'gap' as const };
  });
  const t = lang === 'ru' ? `Вспомни по-английски${title ? `: ${title}` : ''}` : `Згадай англійською${title ? `: ${title}` : ''}`;
  return { part: { type: 'tasks' as const, title: t, items }, keys, shows };
}

export function buildSheet(doc: PrintDoc, lang: Lang2): Built {
  const blocks = doc.blocks as Block[];
  // вправи з власними keys і автоматичні ключі до них у загальну схему не входять
  const taskBlocks = blocks.filter((b): b is Extract<Block, { tasks: unknown }> => 'tasks' in b && !b.tasks.keys);
  const answerItems = blocks.flatMap((b) => ('answers' in b && !b.answers.auto ? b.answers.items.map((x) => s(x, 'uk')) : []));
  // ключі за номером («12 look up», «3. went / gone») або по одному рядку на вправу («1. Тема: 1) x; 2) y»)
  const perTask = answerItems.length === taskBlocks.length && answerItems.every((a) => /\d\)\s/.test(a));
  const byNum: Record<string, string> = {};
  if (!perTask) for (const a of answerItems) { const m = a.match(/^\s*(\d+)[.)]?\s+(.+)$/); if (m) byNum[m[1]] = m[2].trim(); }

  const parts: SheetPart[] = [];
  const keys: Record<string, string> = {};
  const shows: Record<string, string> = {};
  let ti = 0;
  let pi = 0;
  let ci = 0;
  let wi = 0;
  let ki = 0;
  let lastH = '';
  for (const b of blocks) {
    if ('h' in b) lastH = s(b.h, lang);
    if ('table' in b) {
      const v = vocabPart(b, wi, lang, lastH);
      if (v) { parts.push(v.part); Object.assign(keys, v.keys); Object.assign(shows, v.shows); wi++; }
    }
    if ('check' in b) {
      parts.push({ type: 'check', title: lastH, items: b.check.map((x, k) => ({ id: `c${ci}-${k}`, text: s(x, lang) })) });
      ci++;
    }
    if ('cards' in b) {
      // картки: неправильні дієслова перевіряємо, на питання для розмови відповідають письмово
      const items: SheetItem[] = [];
      b.cards.forEach((c, k) => {
        const id = `k${ki}-${k}`;
        const back = s(c.back, lang);
        const verb = back.match(/^(.+?)\s+·/);
        if (/^to /.test(c.front) && verb) { keys[id] = verb[1].trim(); shows[id] = verb[1].trim(); items.push({ id, text: `${c.front}: ___ / ___`, kind: 'gap' }); }
        else if (c.front.trim().endsWith('?')) { const hint = back.split(/:\s*/).pop(); items.push({ id, text: hint && hint !== back ? `${c.front}  (${hint})` : c.front, kind: 'free' }); }
      });
      if (items.length) {
        const gap = items[0].kind === 'gap';
        parts.push({ type: 'tasks', title: gap ? (lang === 'ru' ? `Напиши две формы${lastH ? `: ${lastH}` : ''}` : `Напиши дві форми${lastH ? `: ${lastH}` : ''}`) : (lang === 'ru' ? `Ответь письменно${lastH ? `: ${lastH}` : ''}` : `Дай відповідь письмово${lastH ? `: ${lastH}` : ''}`), items });
        ki++;
      }
    }
    if (!('tasks' in b)) continue;
    const own = b.tasks.keys;
    const taskKeys = own ? [] : perTask ? (answerItems[pi] || '').replace(/^.*?:\s*(?=1\))/, '').split(/;\s*/).map((x) => x.replace(/^\s*\d+\)\s*/, '').trim()) : [];
    const items: SheetItem[] = b.tasks.items.map((raw0, k) => {
      const raw = sideOf(raw0, lang);
      const id = `t${ti}-${k}`;
      const p = parseItem(raw);
      if (p.kind !== 'free') {
        const num = raw.match(NUM)?.[1];
        const key = own ? own[k] : perTask ? taskKeys[k] : num ? byNum[num] : undefined;
        if (key) keys[id] = key;
        else if (p.kind === 'gap') return { id, text: p.text, kind: 'free' as const };
      }
      return { id, ...p };
    });
    parts.push({ type: 'tasks', title: s(b.tasks.title, lang), items });
    ti++;
    if (!own) pi++;
  }
  return { parts, keys, shows };
}

export const hasSheet = (doc: PrintDoc) => buildSheet(doc, 'uk').parts.length > 0;

const norm = (x: string) => x.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();

// Перевірка без зайвої суворості: слова з ключа мають бути у відповіді (можна писати і все речення)
export function checkAnswer(answer: string, key: string): boolean {
  const a = norm(answer);
  if (!a) return false;
  const letter = key.trim().match(/^([a-c])$/i);
  if (letter) { const l = letter[1].toLowerCase(); return a === l || a.startsWith(`${l} `); }
  const variants = key.split(/\s+or\s+|\s*\|\s*/);
  return variants.some((v) => {
    const parts = v.split('/').map(norm).filter(Boolean);
    const words = new Set(a.split(' '));
    // «was / were / been»: достатньо однієї з альтернатив першої форми і всіх інших
    if (parts.length === 3 && v.includes('were')) return (words.has('was') || words.has('were')) && words.has(parts[2]);
    return parts.every((p) => (p.includes(' ') ? ` ${a} `.includes(` ${p} `) : words.has(p)));
  });
}

// Вибір з варіантів: обрана відповідь має точно збігтися з ключем (went не зарахує has gone)
export function checkChoice(answer: string, key: string): boolean {
  if (/^\s*[a-c]\s*$/i.test(key)) return checkAnswer(answer, key);
  const a = norm(answer);
  return key.split(/\s+or\s+|\s*\|\s*/).some((v) => norm(v) === a);
}
