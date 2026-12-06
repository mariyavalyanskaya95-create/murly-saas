'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import { useTeacher } from '@/lib/teacher-store';
import { PLACEMENT } from '@/lib/placement';

// Тест-уроки на рівень: вибір тесту й учня
export default function PlacementList() {
  const t = useT();
  const { data, ready } = useTeacher();
  const [sid, setSid] = useState('');
  useEffect(() => { const q = new URLSearchParams(window.location.search).get('student'); if (q) setSid(q); }, []);
  if (!ready) return null;
  const qs = sid ? `?student=${encodeURIComponent(sid)}` : '';
  return (
    <div className="t-page">
      <div className="t-head"><div>
        <p className="t-eyebrow">{t({ uk: 'Пробний урок', ru: 'Пробный урок', en: 'Trial lesson' })}</p>
        <h1>{t({ uk: 'Тест-уроки на рівень', ru: 'Тест-уроки на уровень', en: 'Placement lessons' })}</h1>
      </div></div>
      <div className="t-card">
        <p className="t-muted" style={{ marginTop: 0 }}>{t({ uk: 'Проводиш з учнем онлайн, показуючи екран: розмова, граматика, слухання, читання, говоріння. Наприкінці бачиш рівень і зберігаєш його в картку учня.', ru: 'Проводишь с учеником онлайн, показывая экран: разговор, грамматика, аудирование, чтение, говорение. В конце видишь уровень и сохраняешь его в карточку ученика.', en: 'Run it online while sharing your screen: chat, grammar, listening, reading, speaking. At the end you get a level and save it to the student card.' })}</p>
        <label className="pl-who">{t({ uk: 'Учень (можна не обирати)', ru: 'Ученик (можно не выбирать)', en: 'Student (optional)' })}
          <select value={sid} onChange={(e) => setSid(e.target.value)}>
            <option value="">{t({ uk: 'Без учня', ru: 'Без ученика', en: 'No student' })}</option>
            {data.students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
      </div>
      <div className="pl-grid">
        {PLACEMENT.map((p) => (
          <Link key={p.id} href={`/teacher/placement/${p.id}${qs}`} className="t-card pl-card">
            <Icon id={p.id === 'kids' ? 'c-cat-sit' : p.id === 'teens' ? 'e-trophy' : 'e-board'} />
            <b>{t(p.title)}</b>
            <span className="t-muted">{p.minutes} {t({ uk: 'хв', ru: 'мин', en: 'min' })} · {p.bands[0]}-{p.bands[p.bands.length - 1]} · {p.sections.reduce((a, s) => a + s.items.length, 0)} {t({ uk: 'завдань', ru: 'заданий', en: 'tasks' })}</span>
            <span className="mu-btn mu-btn--lime t-btn-sm">{t({ uk: 'Почати', ru: 'Начать', en: 'Start' })}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
