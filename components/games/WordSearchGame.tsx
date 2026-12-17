'use client';
// Пошук слів: англійські слова сховані в сітці літер. Тягни пальцем або мишкою від першої до останньої літери
// (або натисни першу, потім останню). Знайдене слово світиться зеленим. Можна роздрукувати.
import { useEffect, useMemo, useRef, useState } from 'react';
import { seeded } from '@/lib/seeded';
import { GameItem, itemsKey } from './engine';
import GameDone from './GameDone';
import { useT } from '../LangProvider';

type Placed = { word: string; clue: string; r: number; c: number; dr: number; dc: number };
type Cell = [number, number];
const ABC = 'abcdefghijklmnopqrstuvwxyz';

function build(items: GameItem[], diag: boolean, max: number, rnd: () => number) {
  const list = items
    .map((i) => ({ word: i.a.trim().toLowerCase(), clue: i.q }))
    .filter((w, k, a) => /^[a-z]{2,14}$/.test(w.word) && a.findIndex((x) => x.word === w.word) === k)
    .slice(0, max);
  const longest = Math.max(0, ...list.map((w) => w.word.length));
  const n = Math.min(15, Math.max(10, longest + 1));
  const grid: string[][] = Array.from({ length: n }, () => Array(n).fill(''));
  const dirs: [number, number][] = diag ? [[0, 1], [1, 0], [1, 1], [-1, 1]] : [[0, 1], [1, 0]];
  const placed: Placed[] = [];
  const sorted = [...list].sort((a, b) => b.word.length - a.word.length);
  for (const w of sorted) {
    let ok = false;
    for (let tries = 0; tries < 300 && !ok; tries++) {
      const [dr, dc] = dirs[Math.floor(rnd() * dirs.length)];
      const L = w.word.length;
      const rMin = dr < 0 ? L - 1 : 0, rMax = dr > 0 ? n - L : n - 1;
      const cMax = dc > 0 ? n - L : n - 1;
      if (rMax < rMin || cMax < 0) continue;
      const r = rMin + Math.floor(rnd() * (rMax - rMin + 1));
      const c = Math.floor(rnd() * (cMax + 1));
      let fits = true;
      for (let i = 0; i < L && fits; i++) { const ch = grid[r + dr * i][c + dc * i]; if (ch && ch !== w.word[i]) fits = false; }
      if (!fits) continue;
      for (let i = 0; i < L; i++) grid[r + dr * i][c + dc * i] = w.word[i];
      placed.push({ ...w, r, c, dr, dc });
      ok = true;
    }
  }
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!grid[r][c]) grid[r][c] = ABC[Math.floor(rnd() * 26)];
  // у списку порядок як у темі, а не за довжиною
  placed.sort((a, b) => list.findIndex((x) => x.word === a.word) - list.findIndex((x) => x.word === b.word));
  return { n, grid, placed };
}

const cellsOf = (p: Placed): Cell[] => Array.from({ length: p.word.length }, (_, i) => [p.r + p.dr * i, p.c + p.dc * i]);
const line = (a: Cell, b: Cell): Cell[] | null => {
  const dr = Math.sign(b[0] - a[0]), dc = Math.sign(b[1] - a[1]);
  const len = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]));
  if (!(a[0] === b[0] || a[1] === b[1] || Math.abs(b[0] - a[0]) === Math.abs(b[1] - a[1]))) return null;
  return Array.from({ length: len + 1 }, (_, i) => [a[0] + dr * i, a[1] + dc * i] as Cell);
};

export default function WordSearchGame({ items, title, diag = true, max = 12 }: { items: GameItem[]; title?: string; diag?: boolean; max?: number }) {
  const t = useT();
  const [seed, setSeed] = useState(0);
  const [ready, setReady] = useState(false); // сітку будуємо лише в браузері (випадкові літери)
  const data = useMemo(() => build(items, diag, max, seeded(itemsKey(items) + ':' + seed)), [itemsKey(items), diag, max, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [found, setFound] = useState<string[]>([]);
  const [start, setStart] = useState<Cell | null>(null);
  const [end, setEnd] = useState<Cell | null>(null);
  const [hideWords, setHideWords] = useState(false);
  const [done, setDone] = useState(false);
  const dragging = useRef(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => { setFound([]); setStart(null); setEnd(null); setDone(false); }, [data]);

  const sel = start && end ? line(start, end) : start ? [start] : null;
  const selKeys = new Set((sel || []).map(([r, c]) => `${r},${c}`));
  const foundKeys = new Set(data.placed.filter((p) => found.includes(p.word)).flatMap(cellsOf).map(([r, c]) => `${r},${c}`));

  const check = (a: Cell, b: Cell) => {
    const cells = line(a, b); if (!cells || cells.length < 2) return false;
    const s = cells.map(([r, c]) => data.grid[r][c]).join('');
    const hit = data.placed.find((p) => !found.includes(p.word) && (p.word === s || p.word === [...s].reverse().join('')) && (
      (p.r === a[0] && p.c === a[1]) || (p.r === b[0] && p.c === b[1])));
    if (!hit) return false;
    const next = [...found, hit.word];
    setFound(next);
    if (next.length === data.placed.length) setTimeout(() => setDone(true), 700);
    return true;
  };
  const down = (cell: Cell) => {
    if (start && !dragging.current && !(start[0] === cell[0] && start[1] === cell[1])) {
      // другий дотик: кінець слова
      check(start, cell); setStart(null); setEnd(null); return;
    }
    dragging.current = true; setStart(cell); setEnd(null);
  };
  const enter = (cell: Cell) => { if (dragging.current && start) setEnd(cell); };
  const up = () => {
    if (!dragging.current) return;
    dragging.current = false;
    if (start && end && !(start[0] === end[0] && start[1] === end[1])) { check(start, end); setStart(null); setEnd(null); }
    // якщо просто торкнулися клітинки, чекаємо другий дотик
  };
  const cellFromPoint = (x: number, y: number): Cell | null => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    const k = el?.dataset?.cell; if (!k) return null;
    const [r, c] = k.split(',').map(Number); return [r, c];
  };

  if (!ready) return <div style={{ minHeight: 320 }} />;
  if (data.placed.length < 3) return <p className="g-hint">{t({ uk: 'Для пошуку слів потрібно хоча б 3 англійських слова (лише літери).', ru: 'Для поиска слов нужно хотя бы 3 английских слова (только буквы).', en: 'A word search needs at least 3 English words (letters only).' })}</p>;
  if (done) return <GameDone score={found.length} total={data.placed.length} label={{ uk: 'слів знайдено', ru: 'слов найдено', en: 'words found' }} onRestart={() => setSeed((s) => s + 1)} />;

  const cellSize = `min(${Math.floor(100 / data.n)}vw - 2px, 40px)`;
  const btn: React.CSSProperties = { font: 'inherit', fontWeight: 700, fontSize: 14, padding: '7px 14px', border: '2px solid var(--mu-ink)', borderRadius: 999, background: '#fff', cursor: 'pointer' };
  return (
    <div className="g-ws">
      {title && <h3 className="g-cw__print-title">{title}</h3>}
      <div className="g-meta" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <span><b>{found.length} / {data.placed.length}</b> {t({ uk: 'слів', ru: 'слов', en: 'words' })}</span>
        <span style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" style={btn} onClick={() => setHideWords(!hideWords)}>{hideWords ? t({ uk: 'Показати слова', ru: 'Показать слова', en: 'Show the words' }) : t({ uk: 'Складніше: лише переклад', ru: 'Сложнее: только перевод', en: 'Harder: clues only' })}</button>
          <button type="button" style={btn} onClick={() => window.print()}>{t({ uk: 'Друк', ru: 'Печать', en: 'Print' })}</button>
          <button type="button" style={btn} onClick={() => setSeed((s) => s + 1)}>{t({ uk: 'Нова сітка', ru: 'Новая сетка', en: 'New grid' })}</button>
        </span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' }}>
        <div
          role="grid"
          aria-label={t({ uk: 'Сітка літер', ru: 'Сетка букв', en: 'Letter grid' })}
          style={{ display: 'grid', gridTemplateColumns: `repeat(${data.n}, ${cellSize})`, border: '2px solid var(--mu-ink)', borderRadius: 12, overflow: 'hidden', touchAction: 'none', userSelect: 'none', background: '#fff' }}
          onPointerUp={up}
          onPointerLeave={() => { if (dragging.current) { dragging.current = false; } }}
          onPointerMove={(e) => { if (!dragging.current) return; const c = cellFromPoint(e.clientX, e.clientY); if (c) enter(c); }}
        >
          {data.grid.flatMap((row, r) => row.map((ch, c) => {
            const k = `${r},${c}`;
            const isFound = foundKeys.has(k), isSel = selKeys.has(k);
            return (
              <span key={k} data-cell={k} role="gridcell"
                onPointerDown={(e) => { (e.target as HTMLElement).releasePointerCapture?.(e.pointerId); down([r, c]); }}
                style={{ width: cellSize, height: cellSize, display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: `calc(${cellSize} * .55)`, textTransform: 'uppercase', cursor: 'pointer', color: 'var(--mu-ink)',
                  background: isSel ? '#FFE08A' : isFound ? '#BDE5C4' : 'transparent', borderRight: '1px solid #E3E6F2', borderBottom: '1px solid #E3E6F2' }}>
                {ch}
              </span>
            );
          }))}
        </div>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6, minWidth: 200, flex: '1 1 200px' }}>
          {data.placed.map((p) => {
            const ok = found.includes(p.word);
            return (
              <li key={p.word} style={{ padding: '6px 10px', borderRadius: 10, background: ok ? '#BDE5C4' : '#F4F5FB' }}>
                {(!hideWords || ok) && <b style={{ textDecoration: ok ? 'line-through' : 'none' }}>{p.word}</b>}
                {(!hideWords || ok) && ' · '}<span style={{ color: '#55606E' }}>{p.clue}</span>
                {hideWords && !ok && <small style={{ color: '#55606E' }}> ({p.word.length})</small>}
              </li>
            );
          })}
        </ol>
      </div>
      <p className="g-hint" style={{ marginTop: 10 }}>{t({ uk: 'Проведи від першої до останньої літери слова або натисни першу, а потім останню.', ru: 'Проведи от первой до последней буквы слова или нажми первую, а потом последнюю.', en: 'Drag from the first to the last letter, or tap the first and then the last.' })} {diag ? t({ uk: 'Слова йдуть праворуч, донизу й навскіс.', ru: 'Слова идут вправо, вниз и наискосок.', en: 'Words go right, down and diagonally.' }) : t({ uk: 'Слова йдуть праворуч і донизу.', ru: 'Слова идут вправо и вниз.', en: 'Words go right and down.' })}</p>
    </div>
  );
}
