import Link from 'next/link';
import Kit from '@/components/Kit';
import type { Book } from '@/lib/books';
import type { T } from '@/lib/i18n';

// Картка історії: обкладинка, номер у збірці, рівень, про що
export default function StoryCard({ b, n, t }: { b: Book; n?: number; t: (x: T) => string }) {
  return (
    <Link href={`/books/${b.id}`} className="bk-card hr-story" data-book={b.id} style={{ ['--bk' as string]: b.color }}>
      <span className={`bk-card__cover${b.img ? ' bk-card__cover--img' : ''}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {b.img ? <img src={b.img} alt="" className="bk-card__img" loading="lazy" width={960} height={640} /> : <Kit id={b.kit} className="bk-card__kit" />}
        {n ? <span className="hr-story__n">{n}</span> : null}
        <span className="hr-story__done">{t({ uk: 'Прочитано', ru: 'Прочитано', en: 'Read' })}</span>
      </span>
      <span className="bk-card__body">
        <b>{b.title}</b>
        <small>{t(b.titleT)}</small>
        <span className="bk-card__tags"><span className="gr-level">{b.level}</span><span className="le-tag">{b.age} {t({ uk: 'років', ru: 'лет', en: 'years' })}</span></span>
        <span className="bk-card__about">{t(b.about)}</span>
      </span>
    </Link>
  );
}
