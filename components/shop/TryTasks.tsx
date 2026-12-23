'use client';
// Кілька завдань з набору просто на сторінці: спробувати до покупки
import { useState } from 'react';
import { useT } from '../LangProvider';
import { track } from '@/lib/track';

import type { TryTask } from '@/lib/bundles';

type T3 = { uk: string; ru: string; en: string };
export default function TryTasks({ cta, tasks: TASKS, more }: { cta: string; tasks: TryTask[]; more: T3 }) {
  const t = useT();
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const x = TASKS[i];
  if (!x) return (
    <div className="try-box" aria-live="polite">
      <p className="try-q">{t({ uk: `Твій результат: ${score} з ${TASKS.length}`, ru: `Твой результат: ${score} из ${TASKS.length}`, en: `Your score: ${score} out of ${TASKS.length}` })}</p>
      <p>{t(more)}</p>
      <div className="try-row"><a href="#buy" className="mu-btn mu-btn--lime">{cta}</a><button type="button" className="mu-textlink" onClick={() => { setI(0); setPick(null); setScore(0); }}>{t({ uk: 'Ще раз', ru: 'Ещё раз', en: 'Try again' })}</button></div>
    </div>
  );
  const choose = (k: number) => { if (pick !== null) return; setPick(k); if (k === x.a) setScore((s) => s + 1); if (i === 0) track('shop_try_start'); };
  return (
    <div className="try-box">
      <small className="t-muted">{i + 1} / {TASKS.length}</small>
      <p className="try-q">{x.q}</p>
      <div className="try-opts">{x.o.map((o, k) => <button key={o} type="button" disabled={pick !== null} className={pick === null ? '' : k === x.a ? 'is-ok' : k === pick ? 'is-no' : ''} onClick={() => choose(k)}>{o}</button>)}</div>
      <div aria-live="polite">{pick !== null && <p className="try-why"><b>{pick === x.a ? t({ uk: 'Так!', ru: 'Верно!', en: 'Yes!' }) : t({ uk: `Правильно: ${x.o[x.a]}.`, ru: `Правильно: ${x.o[x.a]}.`, en: `Answer: ${x.o[x.a]}.` })}</b> {t(x.why)}</p>}</div>
      {pick !== null && <button type="button" className="mu-btn" onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 < TASKS.length ? t({ uk: 'Далі', ru: 'Дальше', en: 'Next' }) : t({ uk: 'Результат', ru: 'Результат', en: 'See result' })}</button>}
    </div>
  );
}
