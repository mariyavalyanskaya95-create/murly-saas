'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import { AGES, LEVELS } from '@/lib/trial';
import type { FeedTeacher } from '@/lib/shorts-feed';

export default function TeacherList({ list }: { list: FeedTeacher[] }) {
  const t = useT();
  const [age, setAge] = useState('');
  const [lvl, setLvl] = useState('');
  const [free, setFree] = useState(false);
  const shown = useMemo(() => list.filter((x) => (!age || x.ages.includes(age)) && (!lvl || x.levels.includes(lvl)) && (!free || x.trial === 'free')), [list, age, lvl, free]);
  const n = shown.length;
  const word = t.lang === 'en' ? (n === 1 ? 'teacher' : 'teachers') : t.lang === 'ru' ? (n % 10 === 1 && n % 100 !== 11 ? 'учитель' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'учителя' : 'учителей') : (n % 10 === 1 && n % 100 !== 11 ? 'вчитель' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'вчителі' : 'вчителів');

  return (
    <div className="tl">
      <div className="sf-filters" role="group" aria-label={t({ uk: 'Фільтри', ru: 'Фильтры', en: 'Filters' })}>
        {AGES.map((a) => <button key={a.id} type="button" aria-pressed={age === a.id} className={`g-chip ${age === a.id ? 'is-on' : ''}`} onClick={() => setAge(age === a.id ? '' : a.id)}>{t(a.label)}</button>)}
        {LEVELS.map((l) => <button key={l} type="button" aria-pressed={lvl === l} className={`g-chip ${lvl === l ? 'is-on' : ''}`} onClick={() => setLvl(lvl === l ? '' : l)}>{l}</button>)}
        <button type="button" aria-pressed={free} className={`g-chip ${free ? 'is-on' : ''}`} onClick={() => setFree(!free)}>{t({ uk: 'Безкоштовний пробний', ru: 'Бесплатный пробный', en: 'Free trial' })}</button>
      </div>
      <p className="tp-muted" aria-live="polite">{n} {word}</p>
      <div className="tl-grid">
        {shown.map((x) => (
          <article key={x.slug} className="tl-card">
            <Link href={`/t/${x.slug}`} className="tl-top">
              {x.photo ? <img src={x.photo} alt="" width={64} height={64} /> : <span className="sf-who__ph tl-ph"><Icon id="c-cat" /></span>}
              <span><b>{x.name}</b><small>{[x.levels.join(' · '), ...AGES.filter((a) => x.ages.includes(a.id)).map((a) => t(a.label))].filter(Boolean).join(' · ')}</small></span>
            </Link>
            {x.about && <p className="tl-about">{x.about}</p>}
            <ul className="tl-facts">
              <li>{x.trial === 'paid' && x.trialPrice ? t({ uk: `Пробний ${x.trialPrice} ₴`, ru: `Пробный ${x.trialPrice} ₴`, en: `Trial ${x.trialPrice} UAH` }) : t({ uk: 'Пробний безкоштовно', ru: 'Пробный бесплатно', en: 'Free trial' })}</li>
              {x.price ? <li>{t({ uk: `Урок ${x.price} ₴`, ru: `Урок ${x.price} ₴`, en: `Lesson ${x.price} UAH` })}</li> : null}
              {x.shorts > 0 && <li>{x.shorts} {t({ uk: 'відео', ru: 'видео', en: x.shorts === 1 ? 'video' : 'videos' })}</li>}
            </ul>
            <Link href={`/t/${x.slug}#book`} className="mu-btn mu-btn--lime t-btn-sm tl-book">{t({ uk: 'Записатися', ru: 'Записаться', en: 'Book' })}</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
