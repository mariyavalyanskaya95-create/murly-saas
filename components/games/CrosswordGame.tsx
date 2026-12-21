'use client';
// Кросворд: підказка (переклад або означення) -> англійське слово. Можна грати онлайн або роздрукувати.
import { useEffect, useMemo, useRef, useState } from 'react';
import { GameItem } from './engine';
import GameDone from './GameDone';
import { buildCrossword, type CwPlaced } from '@/lib/crossword';
import { seeded } from '@/lib/seeded';
import { useT } from '../LangProvider';

type Dir = 'across' | 'down';
const key = (r: number, c: number) => `${r},${c}`;
// кирилиця за місцем на клавіатурі (ЙЦУКЕН → QWERTY), якщо телефон шле вже готову букву
const CYR: Record<string, string> = Object.fromEntries([...'йцукенгшщзфывапролдячсмитьі'].map((ch, i) => [ch, 'qwertyuiopasdfghjklzxcvbnms'[i] ?? '']).filter(([, v]) => /^[a-z]$/.test(v)));

export default function CrosswordGame({ items, max = 12, title }: { items: GameItem[]; max?: number; title?: string }) {
  const t = useT();
  const [seed, setSeed] = useState(0);
  const cw = useMemo(() => buildCrossword(items.map((i) => ({ clue: i.q, answer: i.a })), max, seeded(items.map((i) => i.a).join('|') + ':' + seed)), [items, max, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const cells = useMemo(() => {
    const m = new Map<string, { ch: string; n?: number; words: CwPlaced[] }>();
    for (const w of cw.words) {
      for (let i = 0; i < w.answer.length; i++) {
        const r = w.row + (w.dir === 'down' ? i : 0), c = w.col + (w.dir === 'across' ? i : 0);
        const k = key(r, c); const cur = m.get(k) ?? { ch: w.answer[i], words: [] };
        cur.words.push(w); if (i === 0) cur.n = w.n; m.set(k, cur);
      }
    }
    return m;
  }, [cw]);

  const [vals, setVals] = useState<Record<string, string>>({});
  const [pos, setPos] = useState<{ r: number; c: number; dir: Dir } | null>(null);
  const [checked, setChecked] = useState(false);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(false);
  const refs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => { setVals({}); setChecked(false); setShown(false); setDone(false); setPos(null); }, [cw]);

  const active = pos ? (cells.get(key(pos.r, pos.c))?.words.find((w) => w.dir === pos.dir) ?? cells.get(key(pos.r, pos.c))?.words[0]) : undefined;
  const inActive = (r: number, c: number) => !!active && (active.dir === 'across'
    ? r === active.row && c >= active.col && c < active.col + active.answer.length
    : c === active.col && r >= active.row && r < active.row + active.answer.length);

  const focus = (r: number, c: number, dir: Dir) => { setPos({ r, c, dir }); refs.current[key(r, c)]?.focus(); };
  const step = (r: number, c: number, dir: Dir, d: number) => {
    const nr = r + (dir === 'down' ? d : 0), nc = c + (dir === 'across' ? d : 0);
    if (cells.has(key(nr, nc))) focus(nr, nc, dir);
  };
  const solvedWord = (w: CwPlaced, v: Record<string, string>) => w.answer.split('').every((ch, i) => (v[key(w.row + (w.dir === 'down' ? i : 0), w.col + (w.dir === 'across' ? i : 0))] || '') === ch);

  const type = (r: number, c: number, ch: string) => {
    if (shown) return;
    const nv = { ...vals, [key(r, c)]: ch };
    setVals(nv); setChecked(false);
    const dir = pos?.dir ?? 'across';
    if (ch) step(r, c, cells.get(key(r, c))?.words.some((w) => w.dir === dir) ? dir : (dir === 'across' ? 'down' : 'across'), 1);
    if (cw.words.every((w) => solvedWord(w, nv))) setTimeout(() => setDone(true), 400);
  };

  // Backspace: стирає букву в клітинці; якщо клітинка вже порожня, переходить назад і стирає там
  const erase = (r: number, c: number) => {
    if (shown) return;
    const k = key(r, c);
    if (vals[k]) { setVals({ ...vals, [k]: '' }); setChecked(false); return; }
    const dir = pos?.dir ?? 'across';
    const pr = r - (dir === 'down' ? 1 : 0), pc = c - (dir === 'across' ? 1 : 0);
    if (!cells.has(key(pr, pc))) return;
    setVals({ ...vals, [key(pr, pc)]: '' }); setChecked(false);
    focus(pr, pc, dir);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>, r: number, c: number) => {
    const dir = pos?.dir ?? 'across';
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    // будь-яка літера одразу пишеться поверх старої, без попереднього стирання
    // будь-яка розкладка: беремо клавішу за місцем (KeyA...KeyZ), тож на російській чи українській теж пишуться англійські букви
    const kc = /^Key([A-Z])$/.exec(e.code || '');
    const letter = /^[a-zA-Z]$/.test(e.key) ? e.key.toLowerCase() : kc && e.key.length === 1 ? kc[1].toLowerCase() : '';
    if (letter) { e.preventDefault(); type(r, c, letter); }
    else if (e.key === 'Backspace') { e.preventDefault(); erase(r, c); }
    else if (e.key === 'Delete') { e.preventDefault(); if (!shown) { setVals({ ...vals, [key(r, c)]: '' }); setChecked(false); } }
    else if (e.key === ' ') { e.preventDefault(); const dirs = cells.get(key(r, c))?.words.map((w) => w.dir) ?? []; const nd: Dir = dir === 'across' ? 'down' : 'across'; if (dirs.includes(nd)) setPos({ r, c, dir: nd }); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(r, c, 'across', 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); step(r, c, 'across', -1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); step(r, c, 'down', 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); step(r, c, 'down', -1); }
  };

  // клік по поточній клітинці міняє напрямок; фокус (Tab, перехід після букви) напрямок не міняє
  const wasCur = useRef(false);
  const pickCell = (r: number, c: number, toggle: boolean) => {
    const here = cells.get(key(r, c)); if (!here) return;
    const dirs = here.words.map((w) => w.dir);
    let dir: Dir = toggle && pos && pos.r === r && pos.c === c ? (pos.dir === 'across' ? 'down' : 'across') : (pos?.dir ?? 'across');
    if (!dirs.includes(dir)) dir = dirs[0];
    if (!pos || pos.r !== r || pos.c !== c || pos.dir !== dir) setPos({ r, c, dir });
  };

  if (!cw.words.length) return <p className="g-hint">{t({ uk: 'Для кросворду потрібно хоча б 3 англійських слова (лише літери).', ru: 'Для кроссворда нужно хотя бы 3 английских слова (только буквы).', en: 'A crossword needs at least 3 English words (letters only).' })}</p>;
  const solved = cw.words.filter((w) => solvedWord(w, vals)).length;
  // клітинки правильно вписаних слів одразу підсвічуються зеленим
  const okCells = new Set(cw.words.filter((w) => solvedWord(w, vals)).flatMap((w) => w.answer.split('').map((_, i) => key(w.row + (w.dir === 'down' ? i : 0), w.col + (w.dir === 'across' ? i : 0)))));
  if (done) return <GameDone score={solved} total={cw.words.length} onRestart={() => setSeed((s) => s + 1)} />;

  const across = cw.words.filter((w) => w.dir === 'across'), down = cw.words.filter((w) => w.dir === 'down');
  const clueList = (list: CwPlaced[], label: string) => (
    <div className="g-cw__clues-col">
      <h4>{label}</h4>
      <ol>
        {list.map((w) => (
          <li key={w.dir + w.n} className={`${active === w ? 'is-on' : ''} ${solvedWord(w, vals) ? 'is-ok' : ''}`}>
            <button type="button" onClick={() => focus(w.row, w.col, w.dir)}><b>{w.n}</b> {w.clue} <small>({w.answer.length})</small></button>
          </li>
        ))}
      </ol>
    </div>
  );

  return (
    <div className="g-cw">
      {title && <h3 className="g-cw__print-title">{title}</h3>}
      <div className="g-meta g-cw__meta">
        <span>{solved} / {cw.words.length} {t({ uk: 'слів', ru: 'слов', en: 'words' })}</span>
        <span className="g-cw__tools">
          <button type="button" className="g-cw__btn" onClick={() => setChecked(true)}>{t({ uk: 'Перевірити', ru: 'Проверить', en: 'Check' })}</button>
          <button type="button" className="g-cw__btn" onClick={() => setShown((s) => !s)}>{shown ? t({ uk: 'Сховати відповіді', ru: 'Скрыть ответы', en: 'Hide answers' }) : t({ uk: 'Відповіді', ru: 'Ответы', en: 'Answers' })}</button>
          <button type="button" className="g-cw__btn" onClick={() => window.print()}>{t({ uk: 'Друк', ru: 'Печать', en: 'Print' })}</button>
          <button type="button" className="g-cw__btn" onClick={() => setSeed((s) => s + 1)}>{t({ uk: 'Нова сітка', ru: 'Новая сетка', en: 'New grid' })}</button>
        </span>
      </div>
      <div className="g-cw__body">
        <div className="g-cw__grid" style={{ gridTemplateColumns: `repeat(${cw.cols}, var(--cw-cell))` }}>
          {Array.from({ length: cw.rows * cw.cols }, (_, i) => {
            const r = Math.floor(i / cw.cols), c = i % cw.cols, k = key(r, c), cell = cells.get(k);
            if (!cell) return <span key={k} className="g-cw__void" />;
            const v = shown ? cell.ch : (vals[k] || '');
            const wrong = checked && !!vals[k] && vals[k] !== cell.ch;
            return (
              <label key={k} className={`g-cw__cell ${inActive(r, c) ? 'is-word' : ''} ${pos?.r === r && pos?.c === c ? 'is-cur' : ''} ${wrong ? 'is-bad' : ''} ${(checked && vals[k] === cell.ch) || (!shown && okCells.has(k)) ? 'is-good' : ''}`}>
                {cell.n && <i>{cell.n}</i>}
                <input ref={(el) => { refs.current[k] = el; }} value={v} maxLength={1} readOnly={shown} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} inputMode="text"
                  aria-label={`${r + 1}-${c + 1}`}
                  onMouseDown={() => { wasCur.current = !!pos && pos.r === r && pos.c === c; }}
                  onFocus={(e) => { const el = e.currentTarget; pickCell(r, c, false); requestAnimationFrame(() => { try { el.select(); } catch { /* */ } }); }}
                  onClick={(e) => { pickCell(r, c, wasCur.current); wasCur.current = false; e.currentTarget.select(); }}
                  onKeyDown={(e) => onKey(e, r, c)}
                  onChange={(e) => { const raw = e.target.value.toLowerCase().slice(-1); const ch = /[a-z]/.test(raw) ? raw : (CYR[raw] ?? ''); if (ch || !e.target.value) type(r, c, ch); }} />
              </label>
            );
          })}
        </div>
        <div className="g-cw__clues">
          {clueList(across, t({ uk: 'По горизонталі', ru: 'По горизонтали', en: 'Across' }))}
          {clueList(down, t({ uk: 'По вертикалі', ru: 'По вертикали', en: 'Down' }))}
        </div>
      </div>
    </div>
  );
}
