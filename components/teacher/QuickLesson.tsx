'use client';
// «Урок за хвилину»: рівень, вік, граматика і тема → готовий урок з бібліотеки + граматика, далі правиться в конструкторі
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTeacher } from '@/lib/teacher-store';
import { LEVELS, type Age } from '@/lib/lesson';
import { useT } from '../LangProvider';

const AGES: { id: Age; uk: string; ru: string; en: string }[] = [
  { id: 'kids', uk: 'Діти', ru: 'Дети', en: 'Kids' }, { id: 'teens', uk: 'Підлітки', ru: 'Подростки', en: 'Teens' }, { id: 'adults', uk: 'Дорослі', ru: 'Взрослые', en: 'Adults' },
];

export default function QuickLesson({ onClose }: { onClose: () => void }) {
  const t = useT();
  const router = useRouter();
  const { addPlan } = useTeacher();
  const [level, setLevel] = useState('A2');
  const [age, setAge] = useState<Age>('teens');
  const [grammar, setGrammar] = useState('');
  const [topic, setTopic] = useState('');
  const [list, setList] = useState<{ grammar: { slug: string; title: string; level: string }[]; topics: string[] } | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => { fetch('/api/quick-lesson').then((r) => r.json()).then(setList).catch(() => setList({ grammar: [], topics: [] })); }, []);

  const go = async () => {
    setBusy(true); setErr('');
    try {
      const r = await fetch('/api/quick-lesson', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ level, age, grammar, topic, lang: t.lang }) });
      const d = await r.json();
      if (!r.ok || !d.plan) throw new Error();
      const id = addPlan(d.plan);
      router.push(`/teacher/lessons/${id}`);
    } catch {
      setErr(t({ uk: 'Не вдалося зібрати урок. Спробуй ще раз.', ru: 'Не удалось собрать урок. Попробуй ещё раз.', en: 'Could not build the lesson. Try again.' }));
      setBusy(false);
    }
  };

  const chip = (on: boolean) => `g-chip ${on ? 'is-on' : ''}`;
  return (
    <section className="t-card">
      <h2>{t({ uk: 'Урок за хвилину', ru: 'Урок за минуту', en: 'A lesson in one minute' })}</h2>
      <p className="t-muted" style={{ marginTop: 0 }}>{t({ uk: 'Оберіть рівень, вік, граматику й тему. Ми зберемо урок з бібліотеки Murly і додамо правило та вправи з перевіркою. Урок збережеться у «Мої уроки», його можна змінити.', ru: 'Выберите уровень, возраст, грамматику и тему. Мы соберём урок из библиотеки Murly и добавим правило и упражнения с проверкой. Урок сохранится в «Мои уроки», его можно изменить.', en: 'Pick a level, age, grammar and topic. We build a lesson from the Murly library and add a rule and auto-checked exercises. It is saved in My lessons, and you can edit it.' })}</p>
      <div style={{ display: 'grid', gap: 12 }}>
        <div className="g-chips" style={{ justifyContent: 'flex-start' }}>{LEVELS.map((l) => <button key={l} type="button" className={chip(level === l)} onClick={() => setLevel(l)}>{l}</button>)}</div>
        <div className="g-chips" style={{ justifyContent: 'flex-start' }}>{AGES.map((a) => <button key={a.id} type="button" className={chip(age === a.id)} onClick={() => setAge(a.id)}>{t({ uk: a.uk, ru: a.ru, en: a.en })}</button>)}</div>
        <label style={{ display: 'grid', gap: 6, fontWeight: 700 }}>{t({ uk: 'Граматика', ru: 'Грамматика', en: 'Grammar' })}
          <select value={grammar} onChange={(e) => setGrammar(e.target.value)} style={{ font: 'inherit', padding: '10px 12px', border: '2px solid var(--mu-ink)', borderRadius: 12, background: '#fff' }}>
            <option value="">{t({ uk: 'Без окремої граматики', ru: 'Без отдельной грамматики', en: 'No extra grammar' })}</option>
            {(list?.grammar || []).map((g) => <option key={g.slug} value={g.slug}>{g.title} ({g.level})</option>)}
          </select>
        </label>
        <label style={{ display: 'grid', gap: 6, fontWeight: 700 }}>{t({ uk: 'Тема (необов’язково)', ru: 'Тема (необязательно)', en: 'Topic (optional)' })}
          <input list="ql-topics" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder={t({ uk: 'їжа, подорожі, школа, спорт…', ru: 'еда, путешествия, школа, спорт…', en: 'food, travel, school, sport…' })} style={{ font: 'inherit', padding: '10px 12px', border: '2px solid var(--mu-ink)', borderRadius: 12 }} />
          <datalist id="ql-topics">{(list?.topics || []).map((x) => <option key={x} value={x} />)}</datalist>
        </label>
      </div>
      {err && <p className="t-neg" role="alert">{err}</p>}
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
        <button type="button" className="mu-btn mu-btn--lime" onClick={go} disabled={busy}>{busy ? '…' : t({ uk: 'Зібрати урок', ru: 'Собрать урок', en: 'Build the lesson' })}</button>
        <button type="button" className="t-link-btn" onClick={onClose}>{t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' })}</button>
      </div>
    </section>
  );
}
