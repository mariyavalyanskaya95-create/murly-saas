'use client';
// Пошук пісні за назвою або виконавцем + швидкі фільтри за популярними артистами
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useT } from '@/components/LangProvider';
import { XMAS_IDS } from '@/lib/songs-xmas-ids';

export type SongCard = { id: string; artist: string; title: string; yt: string; level: string; age: 'all' | 'teens'; year?: number };

const XMAS = '__xmas';
const RETRO = '__retro';
const isRetro = (s: SongCard) => !!s.year && s.year >= 1980 && s.year < 2000 && !XMAS_IDS.includes(s.id);
const norm = (s: string) => s.toLowerCase().replace(/[’'`.,!?()&-]/g, ' ').replace(/\s+/g, ' ').trim();
// головний виконавець: «Lady Gaga, Bruno Mars» рахується і для Lady Gaga, і для Bruno Mars
const artistsOf = (a: string) => a.split(/,|&| feat\.? | ft\.? | x /i).map((x) => x.trim()).filter(Boolean);

export default function SongSearch({ songs }: { songs: SongCard[] }) {
  const t = useT();
  const [q, setQ] = useState('');
  const [artist, setArtist] = useState('');

  const top = useMemo(() => {
    const c = new Map<string, number>();
    songs.forEach((s) => artistsOf(s.artist).forEach((a) => c.set(a, (c.get(a) || 0) + 1)));
    return [...c.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([a]) => a);
  }, [songs]);

  const list = useMemo(() => {
    const nq = norm(q);
    return songs.filter((s) => {
      if (artist === XMAS ? !XMAS_IDS.includes(s.id) : artist === RETRO ? !isRetro(s) : artist && !artistsOf(s.artist).includes(artist)) return false;
      if (!nq) return true;
      const hay = norm(`${s.title} ${s.artist}`);
      return nq.split(' ').every((w) => hay.includes(w));
    });
  }, [songs, q, artist]);

  return (
    <>
      <div className="sg-search">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t({ uk: 'Пісня або виконавець, напр. Lady Gaga', ru: 'Песня или исполнитель, напр. Lady Gaga', en: 'Song or artist, e.g. Lady Gaga' })}
          aria-label={t({ uk: 'Пошук пісні', ru: 'Поиск песни', en: 'Search songs' })}
        />
        <div className="sg-chips">
          <button type="button" className={`g-chip ${!artist ? 'is-on' : ''}`} onClick={() => setArtist('')}>{t({ uk: 'Усі', ru: 'Все', en: 'All' })}</button>
          <button type="button" className={`g-chip ${artist === XMAS ? 'is-on' : ''}`} onClick={() => setArtist(artist === XMAS ? '' : XMAS)}>{t({ uk: 'Новорічні', ru: 'Новогодние', en: 'Christmas' })}</button>
          <button type="button" className={`g-chip ${artist === RETRO ? 'is-on' : ''}`} onClick={() => setArtist(artist === RETRO ? '' : RETRO)}>{t({ uk: '80-ті й 90-ті', ru: '80-е и 90-е', en: '80s and 90s' })}</button>
          {top.map((a) => (
            <button key={a} type="button" className={`g-chip ${artist === a ? 'is-on' : ''}`} onClick={() => setArtist(artist === a ? '' : a)}>{a}</button>
          ))}
        </div>
      </div>
      {list.length === 0 && (
        <p className="sg-empty">{t({ uk: 'Такої пісні поки немає. Напиши нам, яку додати!', ru: 'Такой песни пока нет. Напиши нам, какую добавить!', en: 'No such song yet. Tell us which one to add!' })} <Link href="/contact">{t({ uk: 'Написати', ru: 'Написать', en: 'Write to us' })}</Link></p>
      )}
      <div className="sg-grid">
        {list.map((s) => (
          <Link key={s.id} href={`/songs/${s.id}`} className="sg-card">
            <span className="sg-card__img" style={{ backgroundImage: `url(https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg)` }} />
            <span className="sg-card__body">
              <small>{s.artist}</small>
              <b>{s.title}</b>
              <span className="sg-card__tags"><span className="gr-level">{s.level}</span><span className="le-tag">{s.age === 'all' ? t({ uk: 'Для всіх', ru: 'Для всех', en: 'For everyone' }) : t({ uk: 'Підлітки й дорослі', ru: 'Подростки и взрослые', en: 'Teens and adults' })}</span></span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
