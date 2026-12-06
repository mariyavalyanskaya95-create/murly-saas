'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useT } from '@/components/LangProvider';
import type { RouteMarks, RouteTopic } from '@/lib/route';

export const LEVELS = ['A1', 'A2', 'B1', 'B2'];
export type MarkState = 'done' | 'learning' | null;
export const pct = (topics: RouteTopic[], marks: RouteMarks, lvl: string) => {
  const list = topics.filter((x) => x.level === lvl);
  if (!list.length) return 0;
  const sc = list.reduce((a, x) => a + (marks[x.slug]?.status === 'done' ? 1 : marks[x.slug]?.status === 'learning' ? 0.5 : 0), 0);
  return Math.round((sc / list.length) * 100);
};
export const nextTopic = (topics: RouteTopic[], marks: RouteMarks, lvl: string) =>
  topics.find((x) => x.level === lvl && marks[x.slug]?.status === 'learning') ?? topics.find((x) => x.level === lvl && !marks[x.slug]);

// Карта тем рівня: коло порожнє = ще не брали, половинка = вчимо, галочка = вивчено
export default function RouteMap({ topics, marks, level, onMark, compact }: {
  topics: RouteTopic[]; marks: RouteMarks; level: string;
  onMark?: (slug: string, next: MarkState) => void; compact?: boolean;
}) {
  const t = useT();
  const [lvl, setLvl] = useState(level);
  useEffect(() => setLvl(level), [level]);
  const list = useMemo(() => topics.filter((x) => x.level === lvl), [topics, lvl]);
  const nx = nextTopic(topics, marks, lvl);
  const cycle = (s?: string): MarkState => (!s ? 'learning' : s === 'learning' ? 'done' : null);
  const byLabel = (by: string) => by === 'drill' ? t({ uk: 'тренажер', ru: 'тренажёр', en: 'trainer' }) : by === 'lesson' ? t({ uk: 'урок', ru: 'урок', en: 'lesson' }) : by === 'teacher' ? t({ uk: 'вчитель', ru: 'учитель', en: 'teacher' }) : '';

  return (
    <div className="rt">
      <div className="rt-levels" role="tablist">
        {LEVELS.map((l) => {
          const p = pct(topics, marks, l);
          return (
            <button key={l} type="button" role="tab" aria-selected={l === lvl} className={`rt-lvl ${l === lvl ? 'is-on' : ''}`} onClick={() => setLvl(l)}>
              <b>{l}</b>
              <span className="rt-bar" aria-hidden="true"><i style={{ width: `${p}%` }} /></span>
              <small>{p}%</small>
            </button>
          );
        })}
      </div>
      {onMark && <p className="t-muted rt-hint">{t({ uk: 'Натисни на коло: «вчимо», ще раз «вивчено», ще раз прибрати.', ru: 'Нажми на круг: «учим», ещё раз «выучено», ещё раз убрать.', en: 'Tap the circle: “learning”, again “done”, again to clear.' })}</p>}
      <ol className={`rt-list ${compact ? 'rt-list--compact' : ''}`}>
        {list.map((x) => {
          const m = marks[x.slug];
          const st = m?.status;
          const label = st === 'done' ? t({ uk: 'вивчено', ru: 'выучено', en: 'done' }) : st === 'learning' ? t({ uk: 'вчимо', ru: 'учим', en: 'learning' }) : t({ uk: 'ще не брали', ru: 'ещё не брали', en: 'not started' });
          return (
            <li key={x.slug} className={`rt-item ${st ? `is-${st}` : ''} ${nx?.slug === x.slug ? 'is-next' : ''}`}>
              {onMark ? (
                <button type="button" className="rt-dot" onClick={() => onMark(x.slug, cycle(st))} aria-label={`${x.title}: ${label}`} />
              ) : <span className="rt-dot" role="img" aria-label={label} />}
              <span className="rt-name">
                <b>{x.title}</b>
                <small>{x.name}{m && m.by && byLabel(m.by) ? ` · ${byLabel(m.by)}${m.score != null && m.total ? ` ${m.score}/${m.total}` : ''}` : ''}</small>
              </span>
              {nx?.slug === x.slug && <span className="rt-next">{t({ uk: 'далі', ru: 'дальше', en: 'next' })}</span>}
              <Link href={`/grammar/trainer/${x.slug}`} className="rt-go" target={onMark ? '_blank' : undefined}>{t({ uk: 'Тренажер', ru: 'Тренажёр', en: 'Trainer' })}</Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
