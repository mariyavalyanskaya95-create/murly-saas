'use client';
// Курс «100 слів за 5 тижнів»: щодня кілька нових слів і повторення в потрібний день (картки Лейтнера).
// Прогрес зберігається в браузері, без реєстрації.
import { useEffect, useMemo, useState } from 'react';
import { say } from '@/lib/speak';
import { useT } from '../LangProvider';

export type CourseWord = { w: string; tr: string; ex: string };
type Box = { b: number; due: string };
type Store = { start: string; boxes: Record<string, Box>; days: string[] };

const GAPS = [0, 1, 2, 4, 7, 14]; // через скільки днів повторити слово з коробки N
const NEW_PER_DAY = 5;
const today = () => new Date().toISOString().slice(0, 10);
const addDays = (d: string, n: number) => { const x = new Date(`${d}T12:00:00`); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
const daysBetween = (a: string, b: string) => Math.round((Date.parse(`${b}T12:00:00`) - Date.parse(`${a}T12:00:00`)) / 864e5);

function load(key: string): Store {
  try { const s = JSON.parse(localStorage.getItem(key) || 'null'); if (s?.start) return s; } catch { /* */ }
  return { start: today(), boxes: {}, days: [] };
}

export default function WordCourse({ words, id = 'nmt100' }: { words: CourseWord[]; id?: string }) {
  const t = useT();
  const [st, setSt] = useState<Store | null>(null);
  const [queue, setQueue] = useState<CourseWord[] | null>(null);
  const [open, setOpen] = useState(false);
  const KEY = `murly:word-course:${id}`;
  useEffect(() => { setSt(load(KEY)); }, [KEY]);
  const save = (s: Store) => { setSt(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* */ } };

  const weeks = Math.ceil(words.length / 20);
  const day = st ? daysBetween(st.start, today()) : 0;
  const week = Math.min(weeks, Math.floor(day / 7) + 1);
  const unlocked = words.slice(0, week * 20);
  const learnt = st ? words.filter((w) => (st.boxes[w.w]?.b ?? 0) >= 3).length : 0;
  const seen = st ? words.filter((w) => st.boxes[w.w]).length : 0;
  const streak = useMemo(() => {
    if (!st) return 0;
    let n = 0; let d = today();
    if (!st.days.includes(d)) d = addDays(d, -1);
    while (st.days.includes(d)) { n++; d = addDays(d, -1); }
    return n;
  }, [st]);

  const plan = () => {
    if (!st) return [];
    const due = unlocked.filter((w) => st.boxes[w.w] && st.boxes[w.w].due <= today());
    const fresh = unlocked.filter((w) => !st.boxes[w.w]).slice(0, NEW_PER_DAY);
    return [...due, ...fresh];
  };
  const todo = st ? plan().length : 0;

  const answer = (w: CourseWord, known: boolean) => {
    if (!st) return;
    const prev = st.boxes[w.w]?.b ?? 0;
    const b = known ? Math.min(GAPS.length - 1, prev + 1) : 0;
    const boxes = { ...st.boxes, [w.w]: { b, due: addDays(today(), known ? GAPS[b] : 0) } };
    const days = st.days.includes(today()) ? st.days : [...st.days, today()].slice(-120);
    save({ ...st, boxes, days });
    setOpen(false);
    setQueue((q) => { const rest = (q || []).slice(1); return known ? rest : [...rest, w]; }); // «ще не знаю» повертається в кінець
  };

  if (!st) return null;
  const card = queue?.[0];
  const box: React.CSSProperties = { background: '#fff', border: '3px solid var(--mu-ink)', borderRadius: 24, padding: '22px 22px', boxShadow: 'var(--mu-shadow-stamp)', maxWidth: 640, margin: '0 auto', textAlign: 'center' };
  const stat = (n: number | string, l: string) => <div style={{ background: 'var(--mu-lavender, #EEF0FA)', borderRadius: 16, padding: '10px 14px', minWidth: 110 }}><b style={{ display: 'block', fontSize: 26 }}>{n}</b><small>{l}</small></div>;

  return (
    <div style={box} data-course={id}>
      <h2 style={{ marginTop: 0 }}>{t({ uk: '100 слів за 5 тижнів', ru: '100 слов за 5 недель', en: '100 words in 5 weeks' })}</h2>
      {!queue ? (
        <>
          <p style={{ marginTop: 0 }}>{t({ uk: `Тиждень ${week} з ${weeks}. Щодня ${NEW_PER_DAY} нових слів і повторення тих, що вже час згадати. 10 хвилин на день.`, ru: `Неделя ${week} из ${weeks}. Каждый день ${NEW_PER_DAY} новых слов и повторение тех, что пора вспомнить. 10 минут в день.`, en: `Week ${week} of ${weeks}. ${NEW_PER_DAY} new words a day plus the ones it’s time to review. 10 minutes a day.` })}</p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', margin: '12px 0 16px' }}>
            {stat(`${learnt}/${words.length}`, t({ uk: 'вивчено', ru: 'выучено', en: 'learnt' }))}
            {stat(seen, t({ uk: 'вже бачив', ru: 'уже видел', en: 'seen' }))}
            {stat(streak, t({ uk: 'днів поспіль', ru: 'дней подряд', en: 'day streak' }))}
          </div>
          {todo > 0
            ? <button type="button" className="mu-btn mu-btn--lime mu-btn--lg" onClick={() => setQueue(plan())}>{t({ uk: `Почати: ${todo} слів на сьогодні`, ru: `Начать: ${todo} слов на сегодня`, en: `Start: ${todo} words for today` })}</button>
            : <p><b>{t({ uk: 'На сьогодні все! Приходь завтра, будуть нові слова.', ru: 'На сегодня всё! Приходи завтра, будут новые слова.', en: 'All done for today! Come back tomorrow for new words.' })}</b></p>}
        </>
      ) : card ? (
        <>
          <p style={{ margin: 0, color: 'var(--mu-ink-muted, #585E80)' }}>{t({ uk: `Залишилось: ${queue.length}`, ru: `Осталось: ${queue.length}`, en: `Left: ${queue.length}` })}</p>
          <p style={{ fontSize: 34, fontWeight: 800, margin: '10px 0 6px' }}>{card.w} <button type="button" className="mu-btn" onClick={() => say(card.w)} aria-label={t({ uk: 'Послухати', ru: 'Послушать', en: 'Listen' })}>&#9835;</button></p>
          {open ? (
            <>
              <p style={{ fontSize: 22, fontWeight: 700, margin: '4px 0' }}>{card.tr}</p>
              <p style={{ fontStyle: 'italic', margin: '4px 0 16px' }}>{card.ex} <button type="button" className="t-link-btn" onClick={() => say(card.ex)}>&#9835;</button></p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button type="button" className="mu-btn mu-btn--lime" onClick={() => answer(card, true)}>{t({ uk: 'Знаю', ru: 'Знаю', en: 'I know it' })}</button>
                <button type="button" className="mu-btn" onClick={() => answer(card, false)}>{t({ uk: 'Ще не знаю', ru: 'Ещё не знаю', en: 'Not yet' })}</button>
              </div>
            </>
          ) : (
            <button type="button" className="mu-btn mu-btn--lg" onClick={() => { setOpen(true); say(card.w); }}>{t({ uk: 'Згадай переклад і перевір', ru: 'Вспомни перевод и проверь', en: 'Recall it, then check' })}</button>
          )}
        </>
      ) : (
        <>
          <p style={{ fontSize: 22, fontWeight: 800 }}>{t({ uk: 'Чудово, на сьогодні все!', ru: 'Отлично, на сегодня всё!', en: 'Great, all done for today!' })}</p>
          <p>{t({ uk: 'Слова, які ти знав, повернуться через кілька днів, щоб закріпитися.', ru: 'Слова, которые ты знал, вернутся через несколько дней, чтобы закрепиться.', en: 'The words you knew will come back in a few days to stick.' })}</p>
          <button type="button" className="mu-btn" onClick={() => setQueue(null)}>{t({ uk: 'Готово', ru: 'Готово', en: 'Done' })}</button>
        </>
      )}
    </div>
  );
}
