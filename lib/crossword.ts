// Генератор кросворду: розставляє слова з перетинами, рахує номери клітинок.
// Працює з будь-якими парами «підказка = слово» (словник учня, набори Murly, ігри вчителя).

export type CwWord = { clue: string; answer: string };
export type CwPlaced = { n: number; clue: string; answer: string; row: number; col: number; dir: 'across' | 'down' };
export type Crossword = { rows: number; cols: number; words: CwPlaced[]; skipped: string[] };

type Cell = string | undefined;
const SIZE = 40;

// Лише латинські літери; фрази з пробілами склеюємо (ice cream -> icecream), щоб не губити слова
export function cleanAnswer(a: string): string {
  return a.split(' / ')[0].toLowerCase().replace(/[’'\-\s]/g, '').trim();
}
export const usable = (w: string) => /^[a-z]{2,15}$/.test(w);

function fits(g: Cell[][], w: string, r: number, c: number, dir: 'across' | 'down'): number {
  const dr = dir === 'down' ? 1 : 0, dc = dir === 'across' ? 1 : 0;
  const er = r + dr * (w.length - 1), ec = c + dc * (w.length - 1);
  if (r < 0 || c < 0 || er >= SIZE || ec >= SIZE) return -1;
  // клітинки до і після слова мають бути порожні
  const br = r - dr, bc = c - dc, ar = er + dr, ac = ec + dc;
  if (br >= 0 && bc >= 0 && g[br][bc]) return -1;
  if (ar < SIZE && ac < SIZE && g[ar][ac]) return -1;
  let cross = 0;
  for (let i = 0; i < w.length; i++) {
    const rr = r + dr * i, cc = c + dc * i, cur = g[rr][cc];
    if (cur) {
      if (cur !== w[i]) return -1;
      cross++;
    } else {
      // сусіди збоку не повинні бути зайняті (інакше вийдуть випадкові слова)
      const s1r = rr + dc, s1c = cc + dr, s2r = rr - dc, s2c = cc - dr;
      if (s1r < SIZE && s1c < SIZE && g[s1r][s1c]) return -1;
      if (s2r >= 0 && s2c >= 0 && g[s2r][s2c]) return -1;
    }
  }
  return cross;
}

function put(g: Cell[][], w: string, r: number, c: number, dir: 'across' | 'down') {
  for (let i = 0; i < w.length; i++) g[r + (dir === 'down' ? i : 0)][c + (dir === 'across' ? i : 0)] = w[i];
}

function attempt(list: CwWord[], rnd: () => number) {
  const g: Cell[][] = Array.from({ length: SIZE }, () => Array<Cell>(SIZE).fill(undefined));
  const placed: Omit<CwPlaced, 'n'>[] = [];
  const skipped: string[] = [];
  list.forEach((wd, idx) => {
    const w = wd.answer;
    if (idx === 0) {
      const r = Math.floor(SIZE / 2), c = Math.floor((SIZE - w.length) / 2);
      put(g, w, r, c, 'across'); placed.push({ ...wd, row: r, col: c, dir: 'across' }); return;
    }
    let best: { r: number; c: number; dir: 'across' | 'down'; score: number } | null = null;
    for (const p of placed) {
      for (let i = 0; i < p.answer.length; i++) {
        for (let j = 0; j < w.length; j++) {
          if (p.answer[i] !== w[j]) continue;
          const dir: 'across' | 'down' = p.dir === 'across' ? 'down' : 'across';
          const pr = p.row + (p.dir === 'down' ? i : 0), pc = p.col + (p.dir === 'across' ? i : 0);
          const r = dir === 'down' ? pr - j : pr, c = dir === 'across' ? pc - j : pc;
          const s = fits(g, w, r, c, dir);
          if (s > 0) {
            // більше перетинів і ближче до центру = краще (компактніше)
            const score = s * 10 - (Math.abs(r - SIZE / 2) + Math.abs(c - SIZE / 2)) * 0.1 + rnd();
            if (!best || score > best.score) best = { r, c, dir, score };
          }
        }
      }
    }
    if (best) { put(g, w, best.r, best.c, best.dir); placed.push({ ...wd, row: best.r, col: best.c, dir: best.dir }); }
    else skipped.push(wd.answer);
  });
  return { placed, skipped };
}

export function buildCrossword(input: CwWord[], max = 14, rnd: () => number = Math.random): Crossword {
  const seen = new Set<string>();
  const words = input
    .map((w) => ({ clue: w.clue.trim(), answer: cleanAnswer(w.answer) }))
    .filter((w) => w.clue && usable(w.answer) && !seen.has(w.answer) && seen.add(w.answer))
    .slice(0, 30);
  let best: ReturnType<typeof attempt> | null = null;
  for (let k = 0; k < 40; k++) {
    // перше слово найдовше, далі трохи перемішуємо, щоб знайти кращу розкладку
    const order = [...words].sort((a, b) => b.answer.length - a.answer.length + (k ? (rnd() - 0.5) * 6 : 0));
    const res = attempt(order.slice(0, Math.max(max + 4, 18)), rnd);
    res.placed = res.placed.slice(0, max);
    if (!best || res.placed.length > best.placed.length) best = res;
    if (best.placed.length >= Math.min(max, words.length)) break;
  }
  const placed = best?.placed ?? [];
  if (!placed.length) return { rows: 0, cols: 0, words: [], skipped: words.map((w) => w.answer) };
  // обрізаємо до розміру й нумеруємо клітинки зліва направо, згори вниз
  let minR = SIZE, minC = SIZE, maxR = 0, maxC = 0;
  for (const p of placed) {
    const er = p.row + (p.dir === 'down' ? p.answer.length - 1 : 0), ec = p.col + (p.dir === 'across' ? p.answer.length - 1 : 0);
    minR = Math.min(minR, p.row); minC = Math.min(minC, p.col); maxR = Math.max(maxR, er); maxC = Math.max(maxC, ec);
  }
  const starts = Array.from(new Set(placed.map((p) => `${p.row - minR},${p.col - minC}`)))
    .map((s) => s.split(',').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const num = new Map(starts.map(([r, c], i) => [`${r},${c}`, i + 1]));
  const out = placed.map((p) => ({ ...p, row: p.row - minR, col: p.col - minC }))
    .map((p) => ({ ...p, n: num.get(`${p.row},${p.col}`)! }))
    .sort((a, b) => a.n - b.n);
  const inPlaced = new Set(out.map((p) => p.answer));
  return { rows: maxR - minR + 1, cols: maxC - minC + 1, words: out, skipped: words.map((w) => w.answer).filter((a) => !inPlaced.has(a)) };
}
