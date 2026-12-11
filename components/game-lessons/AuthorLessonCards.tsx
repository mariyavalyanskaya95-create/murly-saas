'use client';
// Авторські уроки (одна сторінка з пультом учителя) у каталогах уроків; фільтри ті самі, що й у бібліотеці
import Icon from '@/components/Icon';
import { AUTHOR_LESSONS, authorPhoto } from '@/lib/author-lessons';
import { useT } from '../LangProvider';

export default function AuthorLessonCards({ level = '', age = '', focus = '', q = '' }: { level?: string; age?: string; focus?: string; q?: string }) {
  const t = useT();
  const list = AUTHOR_LESSONS.filter((l) => (!level || l.level === level) && (!age || l.age === age) && (!focus || l.focus.includes(focus))
    && (!q.trim() || `${l.title} ${t(l.about)}`.toLowerCase().includes(q.trim().toLowerCase())));
  return (
    <>
      {list.map((l) => (
        <a key={l.id} href={`/game-lessons/${l.id}.html`} target="_blank" rel="noreferrer" className="lc lc--game">
          <div className="lc__top"><span className="lc__levels"><span className="lc__lv">{l.level}</span></span></div>
          <div className="lc__pic gl-photocover" style={{ background: '#EEF0FA' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={authorPhoto(l, 480)} alt="" loading="lazy" /><b>{t({ uk: 'НОВЕ', ru: 'НОВОЕ', en: 'NEW' })}</b></div>
          <span className="lc__kind">{t({ uk: 'Авторський урок · 60 хв', ru: 'Авторский урок · 60 мин', en: 'Author lesson · 60 min' })}</span>
          <h3 className="lc__title">{l.title}</h3>
          <p className="lc__about">{t(l.about)}.</p>
          <div className="lc__tags">{l.focus.map((f) => <span key={f} className="lc__tag">{f === 'НМТ' && t.lang === 'en' ? 'NMT' : f}</span>)}</div>
          <div className="lc__foot"><span className="lc__has"><span><Icon id="d-lock" />{t({ uk: 'Пульт учителя', ru: 'Пульт учителя', en: 'Teacher panel' })}</span></span><span className="lc__go">{t({ uk: 'Відкрити', ru: 'Открыть', en: 'Open' })}</span></div>
        </a>
      ))}
    </>
  );
}
