'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import { AGES, LEVELS } from '@/lib/trial';
import type { FeedItem } from '@/lib/shorts-feed';

// Вертикальна стрічка: один ролик на екран, відео вантажиться лише після натискання
export default function ShortsFeed({ items, grid = false }: { items: FeedItem[]; grid?: boolean }) {
  const t = useT();
  const [lvl, setLvl] = useState('');
  const [age, setAge] = useState('');
  const [playing, setPlaying] = useState('');
  const list = useMemo(() => items.filter((x) => (!lvl || x.teacher.levels.includes(lvl)) && (!age || x.teacher.ages.includes(age))), [items, lvl, age]);
  const usedLevels = LEVELS.filter((l) => items.some((x) => x.teacher.levels.includes(l)));
  const usedAges = AGES.filter((a) => items.some((x) => x.teacher.ages.includes(a.id)));

  return (
    <div className="sf">
      {!grid && (usedLevels.length > 1 || usedAges.length > 1) && (
        <div className="sf-filters" role="group" aria-label={t({ uk: 'Фільтри', ru: 'Фильтры', en: 'Filters' })}>
          <button type="button" className={`g-chip ${!lvl && !age ? 'is-on' : ''}`} onClick={() => { setLvl(''); setAge(''); }}>{t({ uk: 'Усі', ru: 'Все', en: 'All' })}</button>
          {usedAges.map((a) => <button key={a.id} type="button" aria-pressed={age === a.id} className={`g-chip ${age === a.id ? 'is-on' : ''}`} onClick={() => setAge(age === a.id ? '' : a.id)}>{t(a.label)}</button>)}
          {usedLevels.map((l) => <button key={l} type="button" aria-pressed={lvl === l} className={`g-chip ${lvl === l ? 'is-on' : ''}`} onClick={() => setLvl(lvl === l ? '' : l)}>{l}</button>)}
        </div>
      )}
      {list.length === 0 ? <p className="t-empty sf-none">{t({ uk: 'Під цей фільтр поки немає відео.', ru: 'Под этот фильтр пока нет видео.', en: 'No videos for this filter yet.' })}</p> : (
        <div className={`sf-list ${grid ? 'sf-list--grid' : ''}`}>
          {list.map((x) => <Card key={`${x.teacher.slug}-${x.id}`} x={x} on={playing === x.id} play={() => setPlaying(x.id)} stop={() => setPlaying((p) => (p === x.id ? '' : p))} />)}
        </div>
      )}
    </div>
  );
}

function Card({ x, on, play, stop }: { x: FeedItem; on: boolean; play: () => void; stop: () => void }) {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  // прокрутили далі: зупиняємо ролик
  useEffect(() => {
    const el = ref.current; if (!el || !on) return;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) stop(); }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, [on, stop]);
  const tc = x.teacher;
  const trial = tc.trial === 'paid' && tc.trialPrice
    ? t({ uk: `Пробний ${tc.trialPrice} ₴`, ru: `Пробный ${tc.trialPrice} ₴`, en: `Trial ${tc.trialPrice} UAH` })
    : t({ uk: 'Пробний безкоштовно', ru: 'Пробный бесплатно', en: 'Free trial' });
  return (
    <article ref={ref} className="sf-card">
      <div className="sf-video">
        {on ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${x.id}?autoplay=1&playsinline=1&rel=0`} title={x.title || tc.name} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button type="button" className="sf-poster" onClick={play} aria-label={`${t({ uk: 'Дивитися', ru: 'Смотреть', en: 'Watch' })}: ${x.title || tc.name}`}>
            <img src={`https://i.ytimg.com/vi/${x.id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="sf-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg></span>
          </button>
        )}
      </div>
      <div className="sf-info">
        {x.title && <p className="sf-title">{x.title}</p>}
        <Link href={`/t/${tc.slug}`} className="sf-who">
          {tc.photo ? <img src={tc.photo} alt="" width={40} height={40} /> : <span className="sf-who__ph"><Icon id="c-cat" /></span>}
          <span><b>{tc.name}</b><small>{[tc.levels.join(' · '), trial].filter(Boolean).join(' · ')}</small></span>
        </Link>
        <Link href={`/t/${tc.slug}#book`} className="mu-btn mu-btn--lime sf-book">{t({ uk: 'Записатися', ru: 'Записаться', en: 'Book' })}</Link>
      </div>
    </article>
  );
}
