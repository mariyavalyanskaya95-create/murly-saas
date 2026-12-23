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
  { id: 'lib-kids-my-crazy-pet', title: 'My crazy pet: can and can’t', level: 'A1', age: 'kids' },
  { id: 'lib-kids-sports-day', title: 'Sports day: what are they doing?', level: 'A1', age: 'kids' },
  { id: 'lib-kids-funfair-weekend', title: 'Funfair weekend: I’m going to...', level: 'A2', age: 'kids' },
  { id: 'lib-kids-pirate-treasure', title: 'Pirate treasure hunt', level: 'A2', age: 'kids' },
  { id: 'lib-kids-christmas-with-muffin', title: 'Christmas with Muffin: Present Simple', level: 'A2', age: 'kids' },
  { id: 'lib-teens-gamer-talk', title: 'Gamer talk: what are you playing?', level: 'A2', age: 'teens' },
  { id: 'lib-teens-world-records', title: 'Bigger, faster, crazier: world records', level: 'A2', age: 'teens' },
  { id: 'lib-teens-school-rules', title: 'School rules: must, mustn’t, have to', level: 'A2', age: 'teens' },
  { id: 'lib-teens-life-in-2050', title: 'Life in 2050: will, won’t, might', level: 'B1', age: 'teens' },
  { id: 'lib-teens-friendship-drama', title: 'Friendship drama: if you..., I’ll...', level: 'B1', age: 'teens' },
  { id: 'lib-teens-is-it-a-scam', title: 'Is it a scam? Staying safe online', level: 'B1', age: 'teens' },
  { id: 'lib-trial-my-style', title: 'My style, my friends: a first lesson', level: 'A1', age: 'teens' },
  { id: 'lib-gr-present-simple', title: 'I work, she works: everyday life', level: 'A1', age: 'teens' },
  { id: 'lib-gr-to-be', title: 'Am, is, are: meet my squad', level: 'A1', age: 'teens' },
  { id: 'lib-adults-nice-to-meet-you', title: 'Nice to meet you! First words in English', level: 'A1', age: 'adults' },
  { id: 'lib-adults-coffee-to-go', title: 'Coffee to go: ordering in a café', level: 'A1', age: 'adults' },
  { id: 'lib-adults-table-for-two', title: 'Table for two: some, any, much, many', level: 'A2', age: 'adults' },
  { id: 'lib-adults-my-new-flat', title: 'My new flat: there is, there are', level: 'A2', age: 'adults' },
  { id: 'lib-adults-lost-at-the-airport', title: 'Lost at the airport: a travel story', level: 'A2', age: 'adults' },
  { id: 'lib-adults-job-interview', title: 'The job interview: tell me about yourself', level: 'B1', age: 'adults' },
  { id: 'lib-adults-do-i-need-this', title: 'Do I really need this? Shopping, stuff and minimalism', level: 'B1', age: 'adults' },
  { id: 'lib-adults-swipe-right', title: 'Swipe right: love in the age of apps', level: 'B1', age: 'adults' },
  { id: 'lib-adults-left-on-read', title: 'Left on read: texting, ghosting and digital manners', level: 'B2', age: 'adults' },
  { id: 'lib-adults-generation-gap', title: 'OK boomer: the generation gap', level: 'B2', age: 'adults' },
  { id: 'lib-adults-overthinking', title: 'My brain won’t shut up: overthinking', level: 'B2', age: 'adults' },
];
const LEVELS: Record<Pick['age'], string[]> = { kids: ['A1', 'A2'], teens: ['A1', 'A2', 'B1'], adults: ['A1', 'A2', 'B1', 'B2'] };
const WHO = 'murly:teach-who';
const AGE: Record<string, T> = {
  kids: { uk: 'Діти 6-11', ru: 'Дети 6-11', en: 'Kids 6-11' },
  teens: { uk: 'Підлітки 12-17', ru: 'Подростки 12-17', en: 'Teens 12-17' },
  adults: { uk: 'Дорослі', ru: 'Взрослые', en: 'Adults' },
};

export default function FirstLesson({ fresh }: { fresh: boolean }) {
  const t = useT();
  const [show, setShow] = useState(false);
  const [last, setLast] = useState<Pick | null>(null);
  const [age, setAge] = useState<Pick['age']>('kids');
  const [level, setLevel] = useState('A1');
  const pick = (a: Pick['age'], l: string) => {
    const lv = LEVELS[a].includes(l) ? l : LEVELS[a][LEVELS[a].length - 1];
    setAge(a); setLevel(lv);
    try { localStorage.setItem(WHO, `${a}:${lv}`); } catch { /* */ }
  };
  useEffect(() => {
    try {
      if (localStorage.getItem(LESSON_OPENED) === '2' || localStorage.getItem(HIDE) === '1') return;
      const raw = localStorage.getItem(LAST_LESSON);
      const l = raw ? JSON.parse(raw) as Pick : null;
      if (l?.id?.startsWith('lib-') && l.title) setLast(l);
      const [a, lv] = (localStorage.getItem(WHO) || '').split(':');
      if (a in LEVELS && LEVELS[a as Pick['age']].includes(lv)) { setAge(a as Pick['age']); setLevel(lv); }
    } catch { /* */ }
    setShow(true);
  }, []);
  if (!show || !fresh) return null;

  const fit = PICKS.filter((p) => p.age === age && p.level === level);
  const list = (last ? [last, ...fit.filter((p) => p.id !== last.id)] : fit).slice(0, 3);
  // '2' = урок відкрито вже в кабінеті (на сайті ставиться '1', це теж рахується для «Перших кроків»)
  const opened = () => { try { localStorage.setItem(LESSON_OPENED, '2'); } catch { /* */ } };
  const hide = () => { try { localStorage.setItem(HIDE, '1'); } catch { /* */ } setShow(false); };

  return (
    <section className="t-card t-first">
      <div className="t-first__head">
        <h2><Icon id="e-board" />{t({ uk: 'З ким у тебе найближчий урок?', ru: 'С кем у тебя ближайший урок?', en: 'Who is your next lesson with?' })}</h2>
        <p>{t({ uk: 'Обери вік і рівень: дамо готовий урок. Відповіді бачиш тільки ти, учня додавати не треба.', ru: 'Выбери возраст и уровень: дадим готовый урок. Ответы видишь только ты, ученика добавлять не нужно.', en: 'Pick an age and level to get a ready lesson. Only you see the answers. No need to add a student.' })}</p>
      </div>
      <div className="t-first__who">
        <div role="group" aria-label={t({ uk: 'Вік', ru: 'Возраст', en: 'Age' })}>
          {(Object.keys(LEVELS) as Pick['age'][]).map((a) => <button key={a} type="button" aria-pressed={a === age} onClick={() => pick(a, level)}>{t(AGE[a])}</button>)}
        </div>
        <div role="group" aria-label={t({ uk: 'Рівень', ru: 'Уровень', en: 'Level' })}>
          {LEVELS[age].map((l) => <button key={l} type="button" aria-pressed={l === level} onClick={() => pick(age, l)}>{l}</button>)}
        </div>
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
        {list[0] && <Link className="mu-btn t-btn-sm" href={`/teacher/lessons/${list[0].id}?send=1`}>{t({ uk: 'Надіслати домашку за посиланням', ru: 'Отправить домашку по ссылке', en: 'Send homework by link' })}</Link>}
        <Link href="/teacher/lessons" onClick={opened}>{t({ uk: 'Уся бібліотека: 100+ уроків', ru: 'Вся библиотека: 100+ уроков', en: 'Whole library: 100+ lessons' })} →</Link>
        <button type="button" className="t-link-btn" onClick={hide}>{t({ uk: 'Сховати', ru: 'Скрыть', en: 'Hide' })}</button>
      </div>
    </section>
  );
}
