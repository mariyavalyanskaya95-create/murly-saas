import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import StoryCard from '@/components/heroes/StoryCard';
import { SeriesProgress } from '@/components/heroes/ReadMarks';
import { tr } from '@/lib/i18n-server';
import { alt } from '@/lib/seo';
import { fitMeta } from '@/lib/seo-text';
import { HEROES, booksOf, heroById } from '@/lib/heroes';

export function generateStaticParams() { return HEROES.map((h) => ({ id: h.id })); }

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const params = await props.params;
  const h = heroById(params.id);const t = tr();
  if (!h) return {};
  return fitMeta({
    title: `${t(h.story)}: ${t({ uk: 'історії англійською', ru: 'истории на английском', en: 'stories in English' })} ${h.level} | Murly`,
    description: `${t(h.who)} ${t({ uk: 'Читай по черзі, натискай на слова для перекладу. Безкоштовно.', ru: 'Читай по порядку, нажимай на слова для перевода. Бесплатно.', en: 'Read in order and tap words to translate. Free.' })}`,
    alternates: alt(`/heroes/${h.id}`),
  });
}

export default async function HeroPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const h = heroById(params.id);
  if (!h) notFound();
  const t = tr();
  const list = booksOf(h);
  const ld = { '@context': 'https://schema.org', '@type': 'BookSeries', name: t(h.story), inLanguage: 'en', url: `https://murly.com.ua/heroes/${h.id}`, hasPart: list.map((b, i) => ({ '@type': 'Book', position: i + 1, name: b.title, url: `https://murly.com.ua/books/${b.id}` })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />
      <section className="mu-section hr-sec" style={{ paddingTop: 24, ['--hr' as string]: h.color }}>
        <div className="mu-container">
          <Link href="/heroes" className="t-back">← {t({ uk: 'Усі герої', ru: 'Все герои', en: 'All characters' })}</Link>
          <div className="hr-head hr-head--big">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={h.img} alt={t(h.name)} className="hr-head__img" width={960} height={640} />
            <div className="hr-head__txt">
              <h1 className="bk-title">{t(h.story)}</h1>
              <p>{t(h.who)}</p>
              <span className="bk-card__tags"><span className="gr-level">{h.level}</span><span className="le-tag">{h.age} {t({ uk: 'років', ru: 'лет', en: 'years' })}</span></span>
              <SeriesProgress ids={list.map((b) => b.id)} titles={list.map((b) => b.title.replace(/^[^:]+:\s*/, ''))} />
            </div>
          </div>
          <div className="bk-grid hr-row">
            {list.map((b, i) => <StoryCard key={b.id} b={b} n={i + 1} t={t} />)}
          </div>
          <nav className="hr-others" aria-label={t({ uk: 'Інші герої', ru: 'Другие герои', en: 'Other characters' })}>
            <b>{t({ uk: 'Інші герої', ru: 'Другие герои', en: 'Other characters' })}</b>
            {HEROES.filter((x) => x.id !== h.id).map((x) => (
              <Link key={x.id} href={`/heroes/${x.id}`} className="hr-jump__h" style={{ ['--hr' as string]: x.color }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.img} alt="" width={96} height={64} loading="lazy" />
                <span>{t(x.name)}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
