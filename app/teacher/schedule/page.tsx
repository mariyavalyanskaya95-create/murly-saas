'use client';
import { useEffect, useState } from 'react';
import LessonRow from '@/components/teacher/LessonRow';
import { LessonForm } from '@/components/teacher/forms';
import ScheduleImport from '@/components/teacher/ScheduleImport';
import WeekGrid from '@/components/teacher/WeekGrid';
import ExtendSchedule from '@/components/teacher/ExtendSchedule';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { localeOf, plural, sameDay, useTeacher } from '@/lib/teacher-store';
import { useT } from '@/components/LangProvider';

function startOfWeek(d: Date) {
  const x = new Date(d); x.setHours(0, 0, 0, 0);
  const day = (x.getDay() + 6) % 7; // понеділок = 0
  x.setDate(x.getDate() - day);
  return x;
}

export default function SchedulePage() {
  const t = useT();
  const loc = localeOf(t.lang);
  const { data, ready } = useTeacher();
  const [offset, setOffset] = useState(0);
  const [open, setOpen] = useState(false);
  const [imp, setImp] = useState(false);
  const [ext, setExt] = useState(false);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  // пастельна тема розкладу, запам'ятовуємо на цьому пристрої
  const [theme, setTheme] = useState('lavender');
  useEffect(() => { try { const v = localStorage.getItem('murly:wg-theme'); if (v) setTheme(v); } catch { /* */ } }, []);
  const pickTheme = (v: string) => { setTheme(v); try { localStorage.setItem('murly:wg-theme', v); } catch { /* */ } };
  if (!ready) return null;
  const THEMES: { id: string; name: string; c: string }[] = [
    { id: 'lavender', name: t({ uk: 'Лаванда', ru: 'Лаванда', en: 'Lavender' }), c: '#E4E0FA' },
    { id: 'pink', name: t({ uk: 'Рожева', ru: 'Розовая', en: 'Pink' }), c: '#FBE0EA' },
    { id: 'blue', name: t({ uk: 'Блакитна', ru: 'Голубая', en: 'Blue' }), c: '#DCEBFA' },
    { id: 'green', name: t({ uk: 'Салатова', ru: 'Салатовая', en: 'Green' }), c: '#E2F3D2' },
    { id: 'yellow', name: t({ uk: 'Жовтенька', ru: 'Жёлтенькая', en: 'Yellow' }), c: '#FBF1C9' },
    { id: 'peach', name: t({ uk: 'Персикова', ru: 'Персиковая', en: 'Peach' }), c: '#FCE3D3' },
    { id: 'mint', name: t({ uk: "М'ятна", ru: 'Мятная', en: 'Mint' }), c: '#D6F2E8' },
  ];

  const monday = startOfWeek(new Date()); monday.setDate(monday.getDate() + offset * 7);
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(monday); d.setDate(d.getDate() + i); return d; });
  const sunday = days[6];
  const range = `${monday.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} · ${sunday.toLocaleDateString(loc, { day: 'numeric', month: 'short' })}`;
  const today = new Date();
  const weekLessons = data.lessons.filter((l) => { const d = new Date(l.start); return d >= monday && d < new Date(sunday.getTime() + 86400000); });

  return (
    <div className="t-page">
      <div className="t-head">
        <div><p className="t-eyebrow">{t({ uk: 'Розклад', ru: 'Расписание', en: 'Schedule' })}</p><h1>{range}</h1></div>
        <div className="t-head__actions">
          <button className="mu-btn t-btn-sm" onClick={() => setOffset(offset - 1)} aria-label={t({ uk: 'Попередній тиждень', ru: 'Предыдущая неделя', en: 'Previous week' })}>←</button>
          {offset !== 0 && <button className="mu-btn t-btn-sm" onClick={() => setOffset(0)}>{t({ uk: 'Цей тиждень', ru: 'Эта неделя', en: 'This week' })}</button>}
          <button className="mu-btn t-btn-sm" onClick={() => setOffset(offset + 1)} aria-label={t({ uk: 'Наступний тиждень', ru: 'Следующая неделя', en: 'Next week' })}>→</button>
          {ext || imp ? <button className="mu-btn" onClick={() => { setExt(false); setImp(false); }}>{t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' })}</button> : (
            <details className="t-more">
              <summary className="mu-btn">{t({ uk: 'Ще ▾', ru: 'Ещё ▾', en: 'More ▾' })}</summary>
              <div className="t-more__menu">
                <button type="button" onClick={(e) => { (e.currentTarget.closest('details') as HTMLDetailsElement).open = false; setExt(true); setOpen(false); }}>{t({ uk: 'Продовжити розклад наперед', ru: 'Продлить расписание вперёд', en: 'Extend the schedule' })}</button>
                <button type="button" onClick={(e) => { (e.currentTarget.closest('details') as HTMLDetailsElement).open = false; setImp(true); setOpen(false); }}>{t({ uk: 'Додати списком або зі скріну', ru: 'Добавить списком или со скрина', en: 'Add from a list or screenshot' })}</button>
              </div>
            </details>
          )}
          <button className="mu-btn mu-btn--lime" onClick={() => { setOpen(!open); setImp(false); }}>{open ? t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' }) : t({ uk: '+ Заняття', ru: '+ Занятие', en: '+ Lesson' })}</button>
        </div>
      </div>

      {imp && <div className="t-card"><h2>{t({ uk: 'Розклад списком або зі скріну', ru: 'Расписание списком или со скрина', en: 'Schedule from a list or screenshot' })}</h2><ScheduleImport onDone={() => setImp(false)} /></div>}
      {ext && <div className="t-card"><h2>{t({ uk: 'Продовжити розклад', ru: 'Продлить расписание', en: 'Extend the schedule' })}</h2><ExtendSchedule /></div>}
      {open && <div className="t-card"><h2>{t({ uk: 'Нове заняття', ru: 'Новое занятие', en: 'New lesson' })}</h2><LessonForm onDone={() => setOpen(false)} /></div>}

      <p className="t-muted">{((n) => `${n} ${plural(n, t.lang, { uk: ['заняття', 'заняття', 'занять'], ru: ['занятие', 'занятия', 'занятий'], en: ['lesson', 'lessons'] })} ${t({ uk: 'цього тижня', ru: 'на этой неделе', en: 'this week' })}`)(weekLessons.filter((l) => l.status !== 'cancelled').length)}</p>

      <div className="g-chips" style={{ justifyContent: 'flex-start' }}>
        <button className={`g-chip ${view === 'grid' ? 'is-on' : ''}`} onClick={() => setView('grid')}>{t({ uk: 'Сітка', ru: 'Сетка', en: 'Grid' })}</button>
        <button className={`g-chip ${view === 'list' ? 'is-on' : ''}`} onClick={() => setView('list')}>{t({ uk: 'Список', ru: 'Список', en: 'List' })}</button>
        {view === 'grid' && (
          <span className="wg-themes" role="radiogroup" aria-label={t({ uk: 'Колір розкладу', ru: 'Цвет расписания', en: 'Schedule colour' })}>
            {THEMES.map((x) => <button key={x.id} type="button" role="radio" aria-checked={theme === x.id} title={x.name} aria-label={x.name} className={`wg-swatch ${theme === x.id ? 'is-on' : ''}`} style={{ background: x.c }} onClick={() => pickTheme(x.id)} />)}
          </span>
        )}
      </div>

      {view === 'grid' ? <WeekGrid days={days} theme={theme} /> : (
        <div className="t-week">
          {days.map((d) => {
            const ls = data.lessons.filter((l) => sameDay(new Date(l.start), d)).sort((a, b) => a.start.localeCompare(b.start));
            return (
              <section key={d.toISOString()} className={`t-day ${sameDay(d, today) ? 'is-today' : ''}`}>
                <h3>{((w) => w.charAt(0).toUpperCase() + w.slice(1))(d.toLocaleDateString(loc, { weekday: 'long' }))}<span>{d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })}</span></h3>
                {ls.length ? ls.map((l) => <LessonRow key={l.id} l={l} showDate={false} />) : <p className="t-empty">{t({ uk: 'Вільно', ru: 'Свободно', en: 'Free' })}</p>}
              </section>
            );
          })}
        </div>
      )}

      <div className="wg-call">
        {data.settings.link
          ? <a href={data.settings.link} target="_blank" rel="noopener noreferrer" className="mu-btn mu-btn--lime mu-btn--lg"><Icon id="d-phone" />{t({ uk: 'Почати дзвінок', ru: 'Начать звонок', en: 'Start the call' })}</a>
          : <Link href="/teacher/settings" className="mu-btn mu-btn--lg"><Icon id="d-phone" />{t({ uk: 'Додати посилання на дзвінок', ru: 'Добавить ссылку на звонок', en: 'Add your call link' })}</Link>}
      </div>
    </div>
  );
}
