// Свій файл вчителя → урок Murly. Без ШІ: розбираємо рядки за простими ознаками.
//  [відповідь] або ____ → «встав слово»;  {a|b|c} → вибір;  «... = True/False» → True/False;
//  «word - переклад» (латиниця / кирилиця) → слова;  «речення кирилицею = English» → переклад;
//  кілька питань англійською підряд → говоріння;  решта → текст.
import { parseSection, type SectionType } from './exercise';
import { uid, type Block } from './lesson';

export type Piece = { kind: 'h'; text: string } | { kind: 'p'; text: string } | { kind: 'img'; url: string };

const CYR = /[Ѐ-ӿ]/;
const LAT = /[A-Za-z]/;
const NUM = /^\s*(?:\(?\d{1,2}[.)]|[a-hA-H][.)]|[-•–*])\s+/;
const INSTR = /^(ex(ercise)?\.?\s*\d*|task\s*\d*|завдання|задание|вправа|упражнение|part\s*\d+|read|listen|write|fill|choose|match|complete|put|answer|translate|look|discuss|прочитай|впиши|встав|обери|выбери|переклади|переведи)\b/i;

type Kind = SectionType | 'vocab' | 'speak' | 'text';

function kindOf(raw: string): Kind {
  const l = raw.replace(NUM, '').trim();
  if (/\{[^}|]+\|[^}]+\}/.test(l)) return 'choice';
  if (/\[[^\]]+\]|_{2,}|…{2,}|\.{4,}/.test(l)) return 'gap';
  if (/=\s*(true|false|t|f)\s*$/i.test(l)) return 'truefalse';
  const sep = l.match(/^(.{1,60}?)\s+[-–—=:]\s+(.{1,80})$/);
  if (sep) {
    const [a, b] = [sep[1], sep[2]];
    if (LAT.test(a) && !CYR.test(a) && CYR.test(b) && a.split(' ').length <= 5) return 'vocab';
    if (CYR.test(a) && LAT.test(b) && !CYR.test(b) && l.includes('=')) return 'translate';
  }
  if (/\?\s*$/.test(l) && LAT.test(l) && !CYR.test(l) && l.length < 160) return 'speak';
  return 'text';
}

const isInstr = (l: string) => l.length < 140 && (INSTR.test(l.trim()) || /:\s*$/.test(l));

export function piecesToBlocks(pieces: Piece[]): Block[] {
  const out: Block[] = [];
  let i = 0;
  const flushText = (lines: string[]) => { if (lines.length) out.push({ id: uid(), type: 'text', text: lines.join('\n\n') }); };
  let textBuf: string[] = [];
  let pendingInstr = '';
  while (i < pieces.length) {
    const pc = pieces[i];
    if (pc.kind === 'h') { flushText(textBuf); textBuf = []; if (pendingInstr) { textBuf.push(pendingInstr); pendingInstr = ''; } out.push({ id: uid(), type: 'heading', text: pc.text }); i++; continue; }
    if (pc.kind === 'img') { flushText(textBuf); textBuf = []; out.push({ id: uid(), type: 'image', url: pc.url }); i++; continue; }
    const k = kindOf(pc.text);
    if (k === 'text') {
      // рядок-інструкція перед вправою: тримаємо, поки не побачимо, що далі
      const next = pieces[i + 1];
      if (isInstr(pc.text) && next && next.kind === 'p' && kindOf(next.text) !== 'text') { flushText(textBuf); textBuf = []; pendingInstr = pc.text.replace(/:\s*$/, '.').trim(); i++; continue; }
      if (pendingInstr) { textBuf.push(pendingInstr); pendingInstr = ''; }
      textBuf.push(pc.text); i++; continue;
    }
    // група однакових рядків поспіль
    const group: string[] = [];
    while (i < pieces.length && pieces[i].kind === 'p' && kindOf((pieces[i] as { text: string }).text) === k) { group.push((pieces[i] as { text: string }).text.replace(NUM, '').trim()); i++; }
    if ((k === 'speak') && group.length < 2) { if (pendingInstr) { textBuf.push(pendingInstr); pendingInstr = ''; } textBuf.push(...group); continue; }
    flushText(textBuf); textBuf = [];
    if (k === 'vocab') {
      out.push({ id: uid(), type: 'vocab', words: group.map((l) => { const m = l.match(/^(.{1,60}?)\s+[-–—=:]\s+(.{1,80})$/)!; return { en: m[1].trim(), uk: m[2].trim() }; }) });
    } else if (k === 'speak') {
      out.push({ id: uid(), type: 'speaking', questions: group });
    } else {
      const type = k as SectionType;
      const def: Record<string, string> = { gap: 'Fill in the gaps.', choice: 'Choose the correct option.', truefalse: 'True or False?', translate: 'Translate into English.' };
      const sec = parseSection(type, pendingInstr || def[type] || '', group.join('\n'));
      const prev = out[out.length - 1];
      // кілька вправ підряд складаємо в один блок
      if (prev && prev.type === 'exercise' && !pendingInstr) prev.sections.push(sec);
      else out.push({ id: uid(), type: 'exercise', sections: [sec] });
    }
    pendingInstr = '';
  }
  if (pendingInstr) textBuf.push(pendingInstr);
  flushText(textBuf);
  return out;
}

export function textToPieces(text: string): Piece[] {
  return text.split(/\r?\n/).map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean).map((l) => ({ kind: 'p', text: l }) as Piece);
}

// HTML з mammoth (Word) → шматки: заголовки, абзаци, пункти списків, рядки таблиць («клітинка = клітинка»), картинки
export function htmlToPieces(html: string): Piece[] {
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
  const out: Piece[] = [];
  const txt = (el: Element) => (el.textContent || '').replace(/\s+/g, ' ').trim();
  const walk = (el: Element) => {
    for (const c of Array.from(el.children)) {
      const tag = c.tagName.toLowerCase();
      if (/^h[1-6]$/.test(tag)) { const t = txt(c); if (t) out.push({ kind: 'h', text: t }); continue; }
      if (tag === 'img') { const s = c.getAttribute('src'); if (s) out.push({ kind: 'img', url: s }); continue; }
      if (tag === 'table') {
        for (const tr of Array.from(c.querySelectorAll('tr'))) {
          const cells = Array.from(tr.children).map(txt).filter(Boolean);
          if (cells.length) out.push({ kind: 'p', text: cells.length === 2 ? `${cells[0]} - ${cells[1]}` : cells.join(' · ') });
        }
        continue;
      }
      if (tag === 'ul' || tag === 'ol') { walk(c); continue; }
      const imgs = Array.from(c.querySelectorAll('img'));
      const t = txt(c);
      if (t) {
        // жирний короткий абзац на початку = підзаголовок
        const strong = c.children.length === 1 && /^(strong|b)$/i.test(c.children[0].tagName) && t.length < 80 && txt(c.children[0]) === t;
        out.push(strong && !kindIsExercise(t) ? { kind: 'h', text: t } : { kind: 'p', text: t });
      }
      for (const im of imgs) { const s = im.getAttribute('src'); if (s) out.push({ kind: 'img', url: s }); }
    }
  };
  walk(doc.body.firstElementChild as Element);
  return out;
}

const kindIsExercise = (t: string) => kindOf(t) !== 'text';
