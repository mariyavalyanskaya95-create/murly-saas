import type { Metadata } from 'next';
import { fitMeta } from '@/lib/seo-text';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import BookReader from '@/components/reading/BookReader';
import { tr } from '@/lib/i18n-server';
import { BOOKS, bookById } from '@/lib/books';
import { booksOf, heroOf } from '@/lib/heroes';
import { MarkRead, RememberLast } from '@/components/heroes/ReadMarks';

export function generateStaticParams() { return BOOKS.map((b) => ({ id: b.id })); }

function rawMetadata({ params }: { params: { id: string } }): Metadata {
  const b = bookById(params.id); const t = tr();
  if (!b) return {};
  return {
    title: heroOf(b.id)?.id === 'biscuit'
      ? t({ uk: `${b.title}: смішні історії про кота англійською з перекладом | Murly`, ru: `${b.title}: смешные истории про кота на английском с переводом | Murly`, en: `${b.title}: funny cat stories in English with translation | Murly` })
      : heroOf(b.id)
      ? t({ uk: `${b.title}: історія англійською ${b.level} з перекладом | Murly`, ru: `${b.title}: история на английском ${b.level} с переводом | Murly`, en: `${b.title}: English story ${b.level} with translation | Murly` })
      : t({ uk: `${b.title} (${b.titleT.uk})${b.base ? ' B1-B2' : ''}: казка англійською з перекладом | Murly`, ru: `${b.title} (${b.titleT.ru})${b.base ? ' B1-B2' : ''}: сказка на английском с переводом | Murly`, en: `${b.title}${b.base ? ' (B1-B2)' : ''}: English fairy tale with translation | Murly` }),
    description: `${t(b.about)} ${t({ uk: `Рівень ${b.level}. Натисни на слово, щоб побачити переклад і послухати.`, ru: `Уровень ${b.level}. Нажми на слово, чтобы увидеть перевод и послушать.`, en: `Level ${b.level}. Tap a word for its translation and audio.` })}`,
    alternates: alt(`/books/${b.id}`),
  };
}

export default async function BookPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const b = bookById(params.id);
  if (!b) notFound();
  const t = tr();
  const hero = heroOf(b.id);
  const series = hero ? booksOf(hero) : [];
  const si = series.findIndex((x) => x.id === b.id);
  const tales = BOOKS.filter((x) => !heroOf(x.id));
  const next = hero ? series[si + 1] : tales[(tales.indexOf(b) + 1) % tales.length];
  const ld = { '@context': 'https://schema.org', '@type': 'LearningResource', name: b.title, inLanguage: 'en', educationalLevel: b.level, learningResourceType: 'Reading', isAccessibleForFree: true, isFamilyFriendly: true, url: `https://murly.com.ua/books/${b.id}`, provider: { '@type': 'Organization', name: 'Murly', url: 'https://murly.com.ua' } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />
      <section className="mu-section" style={{ paddingTop: 24 }}>
        <div className="mu-container bk-wrap">
          {hero
            ? <Link href={`/heroes/${hero.id}`} className="t-back">← {t(hero.story)} · {t({ uk: `частина ${si + 1} з ${series.length}`, ru: `часть ${si + 1} из ${series.length}`, en: `part ${si + 1} of ${series.length}` })}</Link>
            : <Link href="/books" className="t-back">← {t({ uk: 'Усі казки', ru: 'Все сказки', en: 'All tales' })}</Link>}
          <h1 className="bk-title">{b.title} <small>{t(b.titleT)} · {b.level}</small></h1>
          {b.harder && <p className="bk-alt"><Link href={`/books/${b.harder}`}>{t({ uk: 'Є складніша версія цієї казки для B1-B2', ru: 'Есть более сложная версия этой сказки для B1-B2', en: 'There is a harder B1-B2 version of this tale' })} →</Link></p>}
          {b.base && <p className="bk-alt"><Link href={`/books/${b.base}`}>← {t({ uk: 'Простіша версія для A1-A2', ru: 'Более простая версия для A1-A2', en: 'Easier A1-A2 version' })}</Link></p>}
          <BookReader b={b} />
          <MarkRead id={b.id} />
          <RememberLast id={b.id} title={b.title} img={b.img || hero?.img} color={hero?.color || b.color} series={hero ? t(hero.name) : undefined} part={hero ? si + 1 : undefined} total={hero ? series.length : undefined} next={next ? { id: next.id, title: next.title } : null} />
          <p className="bk-next">
            {next
              ? <Link href={`/books/${next.id}`} className="mu-btn">{hero ? t({ uk: 'Наступна частина', ru: 'Следующая часть', en: 'Next part' }) : t({ uk: 'Наступна казка', ru: 'Следующая сказка', en: 'Next tale' })}: {next.title}</Link>
              : <Link href="/heroes" className="mu-btn">{t({ uk: 'Це остання історія збірки. Інші герої', ru: 'Это последняя история сборника. Другие герои', en: 'That was the last one. Other characters' })} →</Link>}
          </p>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }) {
  const a = [{ params: await props.params }] as const;
  return fitMeta(await rawMetadata(...a));
}
