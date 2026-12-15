'use client';
// Тематичні кросворди і пошук слів на тих самих темах: обираєш тему й тип підказок, граєш онлайн або друкуєш.
import { useEffect, useState } from 'react';
import CrosswordGame from './CrosswordGame';
import WordSearchGame from './WordSearchGame';
import { CROSSWORDS, cwItems } from '@/lib/crosswords';
import { useT } from '../LangProvider';

const AGES = [
  { id: 'kids', label: { uk: 'Дітям', ru: 'Детям', en: 'Kids' } },
  { id: 'teens', label: { uk: 'Підліткам', ru: 'Подросткам', en: 'Teens' } },
  { id: 'adults', label: { uk: 'Дорослим', ru: 'Взрослым', en: 'Adults' } },
] as const;

export default function CrosswordsBrowser({ kind = 'crossword' }: { kind?: 'crossword' | 'wordsearch' }) {
  const t = useT();
  const [id, setId] = useState(CROSSWORDS[0].id);
  const [mode, setMode] = useState<'def' | 'tr'>('def');
  // ?t=<id>: одразу відкрити потрібну тему (посилання з уроку)
  useEffect(() => { const q = new URLSearchParams(window.location.search).get('t'); if (q && CROSSWORDS.some((s) => s.id === q)) setId(q); }, []);
  const set = CROSSWORDS.find((s) => s.id === id) ?? CROSSWORDS[0];
  const items = cwItems(set, mode === 'def' ? 'def' : t.lang === 'ru' ? 'ru' : 'uk');
  return (
    <div className="g-hub">
      {AGES.map((a) => (
        <div key={a.id} className="g-cw-age">
          <b>{t(a.label)}</b>
          <div className="g-chips">
            {CROSSWORDS.filter((s) => s.age === a.id).map((s) => (
              <button key={s.id} className={`g-chip ${s.id === id ? 'is-on' : ''}`} aria-pressed={s.id === id} onClick={() => setId(s.id)}>{s.title} <small>{s.level}</small></button>
            ))}
          </div>
        </div>
      ))}
      <div className="g-chips g-cw-mode" role="group" aria-label={t({ uk: 'Підказки', ru: 'Подсказки', en: 'Clues' })}>
        <button className={`g-chip ${mode === 'def' ? 'is-on' : ''}`} aria-pressed={mode === 'def'} onClick={() => setMode('def')}>{kind === 'wordsearch' ? t({ uk: 'Пояснення англійською', ru: 'Объяснения на английском', en: 'English definitions' }) : t({ uk: 'Підказки англійською', ru: 'Подсказки на английском', en: 'Clues in English' })}</button>
        <button className={`g-chip ${mode === 'tr' ? 'is-on' : ''}`} aria-pressed={mode === 'tr'} onClick={() => setMode('tr')}>{kind === 'wordsearch' ? t({ uk: 'Переклад', ru: 'Перевод', en: 'Translation' }) : t({ uk: 'Підказки перекладом', ru: 'Подсказки переводом', en: 'Translation clues' })}</button>
      </div>
      <div className="g-stage">
        {kind === 'wordsearch'
          ? <WordSearchGame key={set.id + mode} items={items} diag={set.age !== 'kids'} title={`${set.title} (${set.level})`} />
          : <CrosswordGame key={set.id + mode} items={items} title={`${set.title} (${set.level})`} />}
      </div>
    </div>
  );
}
