'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '../Icon';
import RouteMap, { pct, nextTopic, type MarkState } from '../route/RouteMap';
import { useT } from '../LangProvider';
import type { RouteMarks, RouteTopic } from '@/lib/route';

type Report = { day: string; topics: string[]; words?: number | null; word_list?: { en: string; uk: string }[] | null; mood?: number | null; hw?: string | null; text?: string | null };
const MOOD = [
  { uk: 'Було важко', ru: 'Было тяжело', en: 'Hard going' }, { uk: 'Так собі', ru: 'Так себе', en: 'So-so' }, { uk: 'Нормально', ru: 'Нормально', en: 'OK' },
  { uk: 'Добре', ru: 'Хорошо', en: 'Good' }, { uk: 'Супер', ru: 'Супер', en: 'Great' },
];

// Кабінет учня: мій маршрут по темах і звіти вчителя після уроків
export default function MyRoute() {
  const t = useT();
  const [d, setD] = useState<{ topics: RouteTopic[]; marks: RouteMarks; level: string; reports: Report[] } | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { fetch('/api/route').then((r) => (r.ok ? r.json() : null)).then((j) => j && setD({ topics: j.topics || [], marks: j.marks || {}, level: j.level || 'A1', reports: j.reports || [] })).catch(() => {}); }, []);
  if (!d || !d.topics.length) return null;
  const p = pct(d.topics, d.marks, d.level);
  const nx = nextTopic(d.topics, d.marks, d.level);
  const loc = t.lang === 'en' ? 'en-GB' : t.lang === 'ru' ? 'ru-RU' : 'uk-UA';
  const name = (slug: string) => d.topics.find((x) => x.slug === slug)?.title ?? slug;
  const mark = (slug: string, next: MarkState) => {
    setD((x) => { if (!x) return x; const m = { ...x.marks }; if (next) m[slug] = { status: next, by: 'self', at: new Date().toISOString() }; else delete m[slug]; return { ...x, marks: m }; });
    fetch('/api/route', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'set', topic: slug, status: next }) }).catch(() => null);
  };

  return (
    <>
      {d.reports.length > 0 && (
        <div className="t-card">
          <h2><Icon id="e-pencil" />{t({ uk: 'Звіти вчителя', ru: 'Отчёты учителя', en: 'Teacher’s reports' })}</h2>
          {d.reports.slice(0, 3).map((r, i) => (
            <div key={i} className="rp-item">
              <div className="rp-item__head"><b>{new Date(`${r.day}T12:00:00Z`).toLocaleDateString(loc, { day: 'numeric', month: 'long' })}</b>{r.mood ? <span className="t-tag t-tag--done">{t(MOOD[r.mood - 1])}</span> : null}</div>
              {r.text && <p className="rp-text">{r.text}</p>}
              {r.topics?.length > 0 && <p>{t({ uk: 'Пройшли', ru: 'Прошли', en: 'Covered' })}: {r.topics.map((s, k) => <span key={s}>{k ? ', ' : ''}<Link href={`/grammar/trainer/${s}`} className="mu-textlink">{name(s)}</Link></span>)}</p>}
              {r.word_list && r.word_list.length > 0
                ? <><p className="t-muted">{t({ uk: 'Нові слова', ru: 'Новые слова', en: 'New words' })} ({r.word_list.length}):</p><div className="rq-chips rp-wl">{r.word_list.map((w, k) => <span key={k} className="g-chip">{w.en}{w.uk ? <small> · {w.uk}</small> : null}</span>)}</div></>
                : r.words ? <p className="t-muted">{t({ uk: 'Нових слів', ru: 'Новых слов', en: 'New words' })}: {r.words}</p> : null}
              {i === 0 && (r.topics?.length > 0 || r.word_list?.length) ? <p className="rp-next">{t({ uk: 'Тренажер теми відкривається по кліку, слова вже у твоєму словнику.', ru: 'Тренажёр темы открывается по клику, слова уже в твоём словаре.', en: 'Tap a topic to practise it. The words are already in your dictionary.' })}</p> : null}
            </div>
          ))}
        </div>
      )}
      <div className="t-card rt-card">
        <div className="t-card__head"><h2><Icon id="d-rocket" />{t({ uk: 'Мій маршрут', ru: 'Мой маршрут', en: 'My route' })}</h2><span className="rt-big">{d.level}: {p}%</span></div>
        <span className="rt-bar rt-bar--big" aria-hidden="true"><i style={{ width: `${p}%` }} /></span>
        {nx && (
          <div className="rt-nextbox">
            <span><small>{t({ uk: 'Наступна тема', ru: 'Следующая тема', en: 'Next topic' })}</small><b>{nx.title}</b><small>{nx.name}</small></span>
            <Link href={`/grammar/trainer/${nx.slug}`} className="mu-btn mu-btn--lime t-btn-sm">{t({ uk: 'Тренуватися', ru: 'Тренироваться', en: 'Practise' })}</Link>
          </div>
        )}
        <button type="button" className="mu-btn t-btn-sm rt-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t({ uk: 'Згорнути', ru: 'Свернуть', en: 'Hide' }) : t({ uk: 'Усі теми', ru: 'Все темы', en: 'All topics' })}</button>
        {open && <RouteMap topics={d.topics} marks={d.marks} level={d.level} onMark={mark} compact />}
        <p className="t-muted rt-hint">{t({ uk: 'Тема відмічається сама, коли проходиш тренажер на 70% і більше.', ru: 'Тема отмечается сама, когда проходишь тренажёр на 70% и больше.', en: 'A topic is ticked automatically when you score 70% or more in its trainer.' })}</p>
      </div>
    </>
  );
}
