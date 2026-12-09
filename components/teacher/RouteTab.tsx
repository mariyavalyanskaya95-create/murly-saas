'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Icon from '../Icon';
import RouteMap, { pct, type MarkState } from '../route/RouteMap';
import { useT } from '../LangProvider';
import { fmtDate, useTeacher } from '@/lib/teacher-store';
import type { RouteMarks, RouteTopic } from '@/lib/route';

type Report = { id: string; day: string; topics: string[]; words?: number | null; word_list?: { en: string; uk: string }[] | null; mood?: number | null; hw?: string | null; text?: string | null };
const fmtDay = (iso: string) => { const d = new Date(iso); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

// Вкладка «Маршрут»: теми учня і звіт після уроку за хвилину
export default function RouteTab({ id }: { id: string }) {
  const t = useT();
  const { addNote } = useTeacher();
  const [topics, setTopics] = useState<RouteTopic[]>([]);
  const [marks, setMarks] = useState<RouteMarks>({});
  const [level, setLevel] = useState('A1');
  const [reports, setReports] = useState<Report[]>([]);
  const [state, setState] = useState<'load' | 'ok' | 'err'>('load');

  const load = () => fetch(`/api/route?student=${encodeURIComponent(id)}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((j) => {
    setTopics(j.topics || []); setMarks(j.marks || {}); setLevel(j.level || 'A1'); setReports(j.reports || []); setState('ok');
  }).catch(() => setState('err'));
  useEffect(() => { load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const mark = (slug: string, next: MarkState) => {
    setMarks((m) => { const c = { ...m }; if (next) c[slug] = { status: next, by: 'teacher', at: new Date().toISOString() }; else delete c[slug]; return c; });
    fetch('/api/route', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'set', student: id, topic: slug, status: next }) }).catch(() => null);
  };

  if (state === 'load') return <div className="t-card"><p className="t-muted">…</p></div>;
  if (state === 'err') return <div className="t-card"><p className="t-empty">{t({ uk: 'Маршрут з’явиться, коли учня буде збережено в базі. Для демо-учня він не працює.', ru: 'Маршрут появится, когда ученик будет сохранён в базе. Для демо-ученика он не работает.', en: 'The route appears once the student is saved. It does not work for the demo student.' })}</p></div>;

  return (
    <>
      <ReportForm id={id} topics={topics} level={level} onSaved={(r, text) => { setReports((l) => [r, ...l]); addNote(id, text, { at: `${r.day}T12:00:00.000Z` }); load(); }} />
      <div className="t-card">
        <div className="t-card__head"><h2><Icon id="d-rocket" />{t({ uk: 'Маршрут по темах', ru: 'Маршрут по темам', en: 'Topic route' })}</h2>
          <span className="rq-item__act"><span className="t-muted">{level}: {pct(topics, marks, level)}%</span><Link href={`/teacher/placement?student=${id}`} className="mu-btn t-btn-sm">{t({ uk: 'Тест на рівень', ru: 'Тест на уровень', en: 'Placement test' })}</Link><Link href={`/teacher/trial-result?student=${id}`} className="mu-btn t-btn-sm">{t({ uk: 'Підсумок для батьків', ru: 'Итог для родителей', en: 'Results for parents' })}</Link></span></div>
        <RouteMap topics={topics} marks={marks} level={level} onMark={mark} />
      </div>
      {reports.length > 0 && <Reports list={reports} topics={topics} onRemove={(rid) => { setReports((l) => l.filter((x) => x.id !== rid)); fetch('/api/route', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'unreport', id: rid }) }).catch(() => null); }} />}
    </>
  );
}

const HW: { id: string; label: { uk: string; ru: string; en: string } }[] = [
  { id: 'done', label: { uk: 'Зробив', ru: 'Сделал', en: 'Done' } },
  { id: 'partly', label: { uk: 'Частково', ru: 'Частично', en: 'Partly' } },
  { id: 'no', label: { uk: 'Не зробив', ru: 'Не сделал', en: 'Not done' } },
  { id: 'none', label: { uk: 'Не було', ru: 'Не было', en: 'None set' } },
];
const MOOD: { uk: string; ru: string; en: string }[] = [
  { uk: 'Важко', ru: 'Тяжело', en: 'Hard going' }, { uk: 'Так собі', ru: 'Так себе', en: 'So-so' }, { uk: 'Нормально', ru: 'Нормально', en: 'OK' },
  { uk: 'Добре', ru: 'Хорошо', en: 'Good' }, { uk: 'Супер', ru: 'Супер', en: 'Great' },
];

function ReportForm({ id, topics, level, onSaved }: { id: string; topics: RouteTopic[]; level: string; onSaved: (r: Report, text: string) => void }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState(today());
  // ?report=1 (з розкладу після «Проведено»): форма звіту відкрита одразу
  useEffect(() => { if (new URLSearchParams(window.location.search).get('report')) { setOpen(true); window.setTimeout(() => document.querySelector('.rp-form')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 300); } }, []);
  const [picked, setPicked] = useState<string[]>([]);
  const [q, setQ] = useState('');
  const [words, setWords] = useState('');
  const [mood, setMood] = useState(0);
  const [hw, setHw] = useState('');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  const [lw, setLw] = useState<{ en: string; uk: string; at?: string }[]>([]);
  const [notify, setNotify] = useState(true);
  const [parent, setParent] = useState(false);
  const [note, setNote] = useState('');
  // слова, які додали в словник учня в день уроку (зі «Словника на уроці» чи вкладки «Слова»)
  useEffect(() => {
    if (!open) return;
    fetch(`/api/word-pick?list=${encodeURIComponent(id)}`).then((r) => (r.ok ? r.json() : { words: [] })).then((j) => setLw((j.words || []) as { en: string; uk: string; at?: string }[])).catch(() => null);
  }, [open, id]);
  const dayWords = useMemo(() => lw.filter((w) => w.at && fmtDay(w.at) === day), [lw, day]);
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return topics.filter((x) => (s ? `${x.title} ${x.name}`.toLowerCase().includes(s) : x.level === level)).slice(0, 30);
  }, [topics, q, level]);
  const name = (slug: string) => topics.find((x) => x.slug === slug)?.title ?? slug;

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); if (busy) return; setBusy(true); setErr(false);
    const wordList = dayWords.map((w) => ({ en: w.en, uk: w.uk }));
    const nWords = words ? Number(words) : wordList.length || null;
    const body = { op: 'report', student: id, day, topics: picked, words: nWords, wordList, mood: mood || null, hw: hw || null, text, notify, parent };
    const r = await fetch('/api/route', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);
    setBusy(false);
    if (!r?.ok) { setErr(true); return; }
    const j = await r.json().catch(() => ({}));
    setNote(parent && !j.parent ? t({ uk: 'Звіт збережено. Батькам не надіслано: вони ще не підключили Telegram.', ru: 'Отчёт сохранён. Родителям не отправлено: они ещё не подключили Telegram.', en: 'Saved. Not sent to parents: they have not connected Telegram yet.' }) : notify ? t({ uk: 'Звіт збережено і надіслано учню.', ru: 'Отчёт сохранён и отправлен ученику.', en: 'Saved and sent to the student.' }) : t({ uk: 'Звіт збережено.', ru: 'Отчёт сохранён.', en: 'Report saved.' }));
    // той самий звіт текстом у «Що було на уроці»
    const lines = [
      `${t({ uk: 'Звіт уроку', ru: 'Отчёт урока', en: 'Lesson report' })}`,
      picked.length ? `${t({ uk: 'Теми', ru: 'Темы', en: 'Topics' })}: ${picked.map(name).join(', ')}` : '',
      wordList.length ? `${t({ uk: 'Нові слова', ru: 'Новые слова', en: 'New words' })}: ${wordList.map((w) => w.en).join(', ')}` : nWords ? `${t({ uk: 'Нові слова', ru: 'Новые слова', en: 'New words' })}: ${nWords}` : '',
      mood ? `${t({ uk: 'Як пройшло', ru: 'Как прошло', en: 'How it went' })}: ${t(MOOD[mood - 1])}` : '',
      hw ? `${t({ uk: 'Домашка', ru: 'Домашка', en: 'Homework' })}: ${t(HW.find((x) => x.id === hw)!.label)}` : '',
      text.trim(),
    ].filter(Boolean).join('\n');
    onSaved({ id: crypto.randomUUID(), day, topics: picked, words: nWords, word_list: wordList.length ? wordList : null, mood: mood || null, hw: hw || null, text: text.trim() || null }, lines);
    setPicked([]); setQ(''); setWords(''); setMood(0); setHw(''); setText(''); setParent(false); setOpen(false);
  };

  if (!open) {
    return (
      <div className="t-card rp-cta">
        <div><h2><Icon id="e-pencil" />{t({ uk: 'Звіт після уроку', ru: 'Отчёт после урока', en: 'After-lesson report' })}</h2>
          {note && <p className="t-pos">{note}</p>}
          <p className="t-muted">{t({ uk: 'Хвилина: які теми пройшли, скільки слів, як пройшло. Учень побачить звіт у кабінеті, теми відмітяться в маршруті.', ru: 'Минута: какие темы прошли, сколько слов, как прошло. Ученик увидит отчёт в кабинете, темы отметятся в маршруте.', en: 'One minute: topics covered, new words, how it went. The student sees it and the topics are ticked on the route.' })}</p></div>
        <button type="button" className="mu-btn mu-btn--lime" onClick={() => setOpen(true)}>{t({ uk: '+ Звіт', ru: '+ Отчёт', en: '+ Report' })}</button>
      </div>
    );
  }
  return (
    <form className="t-card rp-form" onSubmit={save}>
      <div className="t-card__head"><h2><Icon id="e-pencil" />{t({ uk: 'Звіт після уроку', ru: 'Отчёт после урока', en: 'After-lesson report' })}</h2>
        <button type="button" className="mu-btn t-btn-sm" onClick={() => setOpen(false)}>{t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' })}</button></div>
      <div className="t-form"><label>{t({ uk: 'Дата', ru: 'Дата', en: 'Date' })}<input type="date" value={day} onChange={(e) => setDay(e.target.value)} max={today()} /></label>
        <label>{t({ uk: 'Нових слів', ru: 'Новых слов', en: 'New words' })}<input type="number" min={0} max={500} inputMode="numeric" value={words} placeholder={dayWords.length ? String(dayWords.length) : ''} onChange={(e) => setWords(e.target.value)} /></label></div>
      {dayWords.length > 0 && <div className="rp-words"><h3>{t({ uk: 'Слова з уроку', ru: 'Слова с урока', en: 'Words from the lesson' })} <span className="t-muted">({dayWords.length})</span></h3>
        <p className="t-muted">{t({ uk: 'Додані в словник учня цього дня. Підуть у звіт автоматично.', ru: 'Добавлены в словарь ученика в этот день. Попадут в отчёт автоматически.', en: 'Added to the student dictionary that day. They go into the report.' })}</p>
        <div className="rq-chips">{dayWords.slice(0, 40).map((w, i) => <span key={i} className="g-chip">{w.en}{w.uk ? ` · ${w.uk}` : ''}</span>)}</div></div>}

      <h3>{t({ uk: 'Які теми пройшли', ru: 'Какие темы прошли', en: 'Topics covered' })}</h3>
      {picked.length > 0 && <div className="rq-chips">{picked.map((s) => <button key={s} type="button" className="g-chip is-on" onClick={() => setPicked((l) => l.filter((x) => x !== s))}>{name(s)} ×</button>)}</div>}
      <input className="rp-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t({ uk: `Пошук теми (зараз показано ${level})`, ru: `Поиск темы (сейчас показан ${level})`, en: `Search topics (showing ${level})` })} />
      <div className="rq-chips rp-topics">{shown.filter((x) => !picked.includes(x.slug)).map((x) => <button key={x.slug} type="button" className="g-chip" onClick={() => setPicked((l) => [...l, x.slug].slice(0, 12))}>{x.title}</button>)}</div>

      <h3>{t({ uk: 'Як пройшло', ru: 'Как прошло', en: 'How it went' })}</h3>
      <div className="rq-chips">{MOOD.map((m, i) => <button key={i} type="button" aria-pressed={mood === i + 1} className={`g-chip ${mood === i + 1 ? 'is-on' : ''}`} onClick={() => setMood(mood === i + 1 ? 0 : i + 1)}>{t(m)}</button>)}</div>
      <h3>{t({ uk: 'Домашка з минулого разу', ru: 'Домашка с прошлого раза', en: 'Homework from last time' })}</h3>
      <div className="rq-chips">{HW.map((h) => <button key={h.id} type="button" aria-pressed={hw === h.id} className={`g-chip ${hw === h.id ? 'is-on' : ''}`} onClick={() => setHw(hw === h.id ? '' : h.id)}>{t(h.label)}</button>)}</div>
      <h3>{t({ uk: 'Коментар учню', ru: 'Комментарий ученику', en: 'Note to the student' })}</h3>
      <textarea className="rq-area" rows={3} maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} placeholder={t({ uk: 'Що вийшло добре, над чим попрацювати', ru: 'Что получилось хорошо, над чем поработать', en: 'What went well, what to work on' })} />
      <div className="rp-send">
        <label className="rp-check"><input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} />{t({ uk: 'Надіслати учню (Telegram і сповіщення)', ru: 'Отправить ученику (Telegram и уведомление)', en: 'Send to the student (Telegram and push)' })}</label>
        <label className="rp-check"><input type="checkbox" checked={parent} onChange={(e) => setParent(e.target.checked)} />{t({ uk: 'Надіслати батькам у Telegram', ru: 'Отправить родителям в Telegram', en: 'Send to parents on Telegram' })}</label>
      </div>
      {err && <p className="t-neg">{t({ uk: 'Не вдалося зберегти. Спробуй ще раз.', ru: 'Не удалось сохранить. Попробуй ещё раз.', en: 'Could not save. Please try again.' })}</p>}
      <div className="t-form__actions"><button className="mu-btn mu-btn--lime" type="submit" disabled={busy}>{t({ uk: 'Зберегти звіт', ru: 'Сохранить отчёт', en: 'Save report' })}</button></div>
    </form>
  );
}

export function Reports({ list, topics, onRemove }: { list: Report[]; topics: RouteTopic[]; onRemove?: (id: string) => void }) {
  const t = useT();
  const name = (slug: string) => topics.find((x) => x.slug === slug)?.title ?? slug;
  return (
    <div className="t-card">
      <h2><Icon id="e-cal" />{t({ uk: 'Звіти уроків', ru: 'Отчёты уроков', en: 'Lesson reports' })}</h2>
      {list.map((r) => (
        <div key={r.id || r.day + (r.text || '')} className="rp-item">
          <div className="rp-item__head"><b>{fmtDate(`${r.day}T12:00:00Z`, t.lang)}</b>
            {r.mood ? <span className="t-tag t-tag--done">{t(MOOD[r.mood - 1])}</span> : null}
            {onRemove && r.id && <button type="button" className="rp-x" onClick={() => onRemove(r.id)} aria-label={t({ uk: 'Видалити звіт', ru: 'Удалить отчёт', en: 'Delete report' })}>×</button>}</div>
          {r.topics?.length > 0 && <p>{t({ uk: 'Теми', ru: 'Темы', en: 'Topics' })}: {r.topics.map(name).join(', ')}</p>}
          {(r.words || r.hw) && <p className="t-muted">{[r.words ? `${t({ uk: 'нових слів', ru: 'новых слов', en: 'new words' })}: ${r.words}` : '', r.hw ? `${t({ uk: 'домашка', ru: 'домашка', en: 'homework' })}: ${t(HW.find((x) => x.id === r.hw)?.label ?? HW[3].label).toLowerCase()}` : ''].filter(Boolean).join(' · ')}</p>}
          {r.word_list && r.word_list.length > 0 && <div className="rq-chips rp-wl">{r.word_list.map((w, i) => <span key={i} className="g-chip" title={w.uk}>{w.en}{w.uk ? <small> · {w.uk}</small> : null}</span>)}</div>}
          {r.text && <p className="rp-text">{r.text}</p>}
        </div>
      ))}
    </div>
  );
}
