'use client';
// «Кросворд тижня» у кабінеті учня: сітка з 12 найновіших слів зі словника, підказка = переклад.
import { useMemo, useState } from 'react';
import type { StudentWord } from '@/lib/student-data';
import { useT } from '../LangProvider';
import Icon from '../Icon';
import CrosswordGame from '../games/CrosswordGame';

export default function WeeklyCrossword({ words }: { words: StudentWord[] }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const items = useMemo(() => {
    const seen = new Set<string>();
    return [...words]
      .sort((a, b) => (b.at || '').localeCompare(a.at || ''))
      .map((w) => ({ a: w.en.trim().toLowerCase(), q: w.uk }))
      .filter((w) => /^[a-z]{3,13}$/.test(w.a) && w.q && !seen.has(w.a) && seen.add(w.a))
      .slice(0, 12);
  }, [words]);
  if (items.length < 5) return null;
  return (
    <section className="t-card" id="crossword">
      <div className="t-card__head">
        <h2><Icon id="e-abc" />{t({ uk: 'Кросворд тижня', ru: 'Кроссворд недели', en: 'Crossword of the week' })}</h2>
        <button type="button" className={`mu-btn t-btn-sm ${open ? '' : 'mu-btn--lime'}`} onClick={() => setOpen(!open)}>{open ? t({ uk: 'Сховати', ru: 'Скрыть', en: 'Hide' }) : t({ uk: 'Розв’язати', ru: 'Решить', en: 'Solve it' })}</button>
      </div>
      <p className="t-muted" style={{ margin: '4px 0 0' }}>{t({ uk: `З твоїх ${items.length} найновіших слів. Підказка: переклад. Правильне слово світиться зеленим.`, ru: `Из твоих ${items.length} самых новых слов. Подсказка: перевод. Правильное слово светится зелёным.`, en: `Made from your ${items.length} newest words. The clue is the translation. A correct word turns green.` })}</p>
      {open && <div className="t-game" style={{ marginTop: 12 }}><CrosswordGame items={items} title={t({ uk: 'Кросворд тижня', ru: 'Кроссворд недели', en: 'Crossword of the week' })} /></div>}
    </section>
  );
}
