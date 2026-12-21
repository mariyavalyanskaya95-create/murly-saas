'use client';
// Перший крок нового вчителя: одразу відкрити готовий урок, а не заповнювати учнів.
// Якщо до реєстрації вчитель дивився урок на сайті, він стоїть першим.
// Картка зникає після першого відкритого уроку або кнопкою «Сховати».
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from '../Icon';
import { useT } from '../LangProvider';
import { coverOf } from '@/lib/lesson-covers';
import { LESSON_OPENED } from './Onboarding';
import type { T } from '@/lib/i18n';

export const LAST_LESSON = 'murly:last-lesson';
const HIDE = 'murly:first-lesson-hidden';

type Pick = { id: string; title: string; level: string; age: 'kids' | 'teens' | 'adults' };
const PICKS: Pick[] = [
  { id: 'lib-kids-wheres-my-cat', title: 'Where’s my cat? In, on, under', level: 'A1', age: 'kids' },
  { id: 'lib-teens-gamer-talk', title: 'Gamer talk: what are you playing?', level: 'A2', age: 'teens' },
  { id: 'lib-adults-nice-to-meet-you', title: 'Nice to meet you! First words in English', level: 'A1', age: 'adults' },
];
const AGE: Record<string, T> = {
  kids: { uk: 'Діти 6-11', ru: 'Дети 6-11', en: 'Kids 6-11' },
  teens: { uk: 'Підлітки 12-17', ru: 'Подростки 12-17', en: 'Teens 12-17' },
  adults: { uk: 'Дорослі', ru: 'Взрослые', en: 'Adults' },
};

export default function FirstLesson({ fresh }: { fresh: boolean }) {
  const t = useT();
  const [show, setShow] = useState(false);
  const [last, setLast] = useState<Pick | null>(null);
  useEffect(() => {
    try {
      if (localStorage.getItem(LESSON_OPENED) === '2' || localStorage.getItem(HIDE) === '1') return;
      const raw = localStorage.getItem(LAST_LESSON);
      const l = raw ? JSON.parse(raw) as Pick : null;
      if (l?.id?.startsWith('lib-') && l.title) setLast(l);
    } catch { /* */ }
    setShow(true);
  }, []);
  if (!show || !fresh) return null;

  const list = (last ? [last, ...PICKS.filter((p) => p.id !== last.id)] : PICKS).slice(0, 3);
  // '2' = урок відкрито вже в кабінеті (на сайті ставиться '1', це теж рахується для «Перших кроків»)
  const opened = () => { try { localStorage.setItem(LESSON_OPENED, '2'); } catch { /* */ } };
  const hide = () => { try { localStorage.setItem(HIDE, '1'); } catch { /* */ } setShow(false); };

  return (
    <section className="t-card t-first">
      <div className="t-first__head">
        <h2><Icon id="e-board" />{t({ uk: 'Почни з готового уроку', ru: 'Начни с готового урока', en: 'Start with a ready lesson' })}</h2>
        <p>{t({ uk: 'Відкрий урок і подивись, як він влаштований. Відповіді й підказки бачиш тільки ти. Учнів додаси потім.', ru: 'Открой урок и посмотри, как он устроен. Ответы и подсказки видишь только ты. Учеников добавишь потом.', en: 'Open a lesson and see how it works. Only you see the answers and tips. Add students later.' })}</p>
      </div>
      <div className="t-first__grid">
        {list.map((p, i) => {
          const cover = coverOf(p.id, 520);
          return (
            <Link key={p.id} href={`/teacher/lessons/${p.id}`} className="t-first__item" onClick={opened}>
              <span className="t-first__pic">{cover ? <img src={cover} alt="" loading="lazy" /> : <Icon id="e-book" />}</span>
              <span className="t-first__meta">
                {last && i === 0 ? <b className="t-first__tag">{t({ uk: 'Нещодавно відкривали', ru: 'Недавно открывали', en: 'Recently viewed' })}</b> : <>{p.level} · {t(AGE[p.age])}</>}
              </span>
              <span className="t-first__title">{p.title}</span>
              <span className="mu-btn mu-btn--lime t-btn-sm">{t({ uk: 'Відкрити урок', ru: 'Открыть урок', en: 'Open the lesson' })}</span>
            </Link>
          );
        })}
      </div>
      <div className="t-first__foot">
        <Link href="/teacher/lessons" onClick={opened}>{t({ uk: 'Уся бібліотека: 100+ уроків', ru: 'Вся библиотека: 100+ уроков', en: 'Whole library: 100+ lessons' })} →</Link>
        <button type="button" className="t-link-btn" onClick={hide}>{t({ uk: 'Сховати', ru: 'Скрыть', en: 'Hide' })}</button>
      </div>
    </section>
  );
}
