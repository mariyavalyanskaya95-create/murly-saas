'use client';
// Кілька завдань з набору просто на сторінці: спробувати до покупки
import { useState } from 'react';
import { useT } from '../LangProvider';
import { track } from '@/lib/track';

type T3 = { uk: string; ru: string; en: string };
const TASKS: { q: string; o: string[]; a: number; why: T3 }[] = [
  { q: 'The students ___ an experiment to test the idea.', o: ['dropped out of', 'carried out', 'kept up with', 'applied for'], a: 1, why: { uk: 'Carry out означає «проводити»: carry out an experiment, a survey, a study.', ru: 'Carry out значит «проводить»: carry out an experiment, a survey, a study.', en: 'Carry out means to do or conduct: carry out an experiment, a survey, a study.' } },
  { q: '___ the bad weather, the match went on.', o: ['Although', 'However', 'Despite', 'Because'], a: 2, why: { uk: 'Після despite йде іменник без дієслова: despite the weather.', ru: 'После despite идёт существительное без глагола: despite the weather.', en: 'Despite is followed by a noun, not a clause: despite the weather.' } },
  { q: 'I ___ in this city since 2020.', o: ['have lived', 'live', 'lived', 'am living'], a: 0, why: { uk: 'Since 2020: дія почалася в минулому і триває досі, тому Present Perfect.', ru: 'Since 2020: действие началось в прошлом и длится до сих пор, поэтому Present Perfect.', en: 'Since 2020: it started in the past and still continues, so Present Perfect.' } },
  { q: 'She is very interested ___ history.', o: ['about', 'on', 'for', 'in'], a: 3, why: { uk: 'Interested завжди з in. Такі пари вчи цілком.', ru: 'Interested всегда с in. Такие пары учи целиком.', en: 'Interested always takes in. Learn such pairs as one piece.' } },
];

export default function TryTasks({ cta }: { cta: string }) {
  const t = useT();
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const x = TASKS[i];
  if (!x) return (
    <div className="try-box" aria-live="polite">
      <p className="try-q">{t({ uk: `Твій результат: ${score} з ${TASKS.length}`, ru: `Твой результат: ${score} из ${TASKS.length}`, en: `Your score: ${score} out of ${TASKS.length}` })}</p>
      <p>{t({ uk: 'У наборі ще понад 850 завдань, до кожного є ключ.', ru: 'В наборе ещё больше 850 заданий, к каждому есть ключ.', en: 'The set has over 850 more tasks, each with a key.' })}</p>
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
