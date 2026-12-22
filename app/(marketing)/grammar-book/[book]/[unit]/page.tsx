import { notFound, permanentRedirect } from 'next/navigation';
import { fitMeta } from '@/lib/seo-text';
import type { Metadata } from 'next';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import SectionTabs from '@/components/SectionTabs';
import BookUnitView from '@/components/book/BookUnitView';
import { BOOK_UNITS, getUnit, type BookId } from '@/lib/grammar-book';
import { getLang, tr } from '@/lib/i18n-server';
import SeoGuide from '@/components/SeoGuide';
import { guideFor } from '@/lib/seo-guides';
import ShopPromo, { promoFor } from '@/components/shop/ShopPromo';
import { alt } from '@/lib/seo';
import { VerbLinks, LinkChips } from '@/components/seo/LinkChips';

export function generateStaticParams() {
  return (Object.keys(BOOK_UNITS) as BookId[]).flatMap((book) => BOOK_UNITS[book].map((u) => ({ book, unit: u.slug })));
}

function rawMetadata({ params }: { params: { book: string; unit: string } }): Metadata {
  const u = getUnit(params.book, params.unit); if (!u) return {};
  const t = tr();
  // сторінки з показами в Google: заголовок і опис під реальні запити
  const SEO: Record<string, { title: { uk: string; ru: string; en: string }; desc: { uk: string; ru: string; en: string } }> = {
    'am-is-are': {
      title: { uk: 'Am, is, are (дієслово to be): правило, таблиця і вправи онлайн', ru: 'Am, is, are (глагол to be): правило, таблица и упражнения онлайн', en: 'Am, is, are: rule, table, examples and exercises | Murly' },
      desc: { uk: 'Дієслово to be в теперішньому часі: коли вживати am, is, are. Таблиця-шпаргалка, заперечення і питання, 20 речень з перекладом і вправи з відповідями.', ru: 'Глагол to be в настоящем времени: когда употреблять am, is, are. Таблица-шпаргалка, отрицание и вопросы, 20 предложений с переводом и упражнения с ответами.', en: 'When to use am, is, are: a simple rule with a table, negatives and questions, 20 examples, tips and exercises with answers.' },
    },
    'have-and-have-got': {
      title: { uk: 'Have got / I’ve got: правило, приклади і вправи онлайн', ru: 'Have got / I’ve got: правило, примеры и упражнения онлайн', en: 'Have got / I’ve got: rule, examples and exercises | Murly' },
      desc: { uk: 'Коли казати I have, а коли I’ve got: таблиця, заперечення і питання (Have you got...?), приклади з перекладом і вправи з відповідями.', ru: 'Когда говорить I have, а когда I’ve got: таблица, отрицание и вопросы (Have you got...?), примеры с переводом и упражнения с ответами.', en: 'When to say I have and when I’ve got: a table, negatives and questions (Have you got...?), examples and exercises with answers.' },
    },
  };
  const o = SEO[u.slug];
  if (o) return { title: t(o.title), description: t(o.desc), alternates: alt(`/grammar-book/${params.book}/${u.slug}`) };
  // решта юнітів: коротка назва під запит «тема + правило / вправи», щоб не обрізалась у видачі
  return {
    title: t({ uk: `${u.title}: правило, приклади і вправи онлайн`, ru: `${u.title}: правило, примеры и упражнения онлайн`, en: `${u.title}: rule, examples and exercises | Murly` }),
    description: t({ uk: `${t(u.topic)}. Пояснення простими словами з картинками, приклади з перекладом і вправи з відповідями.`, ru: `${t(u.topic)}. Объяснение простыми словами с картинками, примеры с переводом и упражнения с ответами.`, en: `${t(u.topic)}. A simple explanation with pictures, examples with translation and exercises with answers.` }),
    alternates: alt(`/grammar-book/${params.book}/${u.slug}`),
  };
}

export default async function BookUnitPage(props: { params: Promise<{ book: string; unit: string }> }) {
  const params = await props.params;
  if (params.book === 'red') permanentRedirect(`/grammar-book/beginner/${params.unit}`);
  const units = BOOK_UNITS[params.book as BookId];const u = getUnit(params.book, params.unit);
  if (!units || !u) notFound();
  const i = units.indexOf(u!);
  const prev = units[i - 1];const next = units[i + 1];
  return (
    <>
      <SiteNav />
      <div className="no-print"><SectionTabs group="grammar" active="/grammar-book" /></div>
      <section className="mu-section gb-wrap" style={{ paddingTop: 16 }}>
        <div className="mu-container">
          <BookUnitView unit={u!} book={params.book} prev={prev && { slug: prev.slug, n: prev.n }} next={next && { slug: next.slug, n: next.n }} />
          {(() => { const l = getLang(); const g = guideFor(`book:${u!.slug}`, l); return g ? <SeoGuide g={g} lang={l} /> : null; })()}
        </div>
      </section>
      <div className="no-print"><ShopPromo id={promoFor('book', u!.slug)} /></div>
      <VerbLinks seed={`b:${params.unit}`} />
      <SiteFooter />
    </>
  );
}

export async function generateMetadata(props: { params: Promise<{ book: string; unit: string }> }) {
  const a = [{ params: await props.params }] as const;
  return fitMeta(await rawMetadata(...a));
}
