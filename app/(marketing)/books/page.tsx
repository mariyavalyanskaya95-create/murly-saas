import type { Metadata } from 'next';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import SectionTabs from '@/components/SectionTabs';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import Kit from '@/components/Kit';
import { tr } from '@/lib/i18n-server';
import { BOOKS } from '@/lib/books';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Казки й історії англійською для дітей: читати з перекладом | Murly', ru: 'Сказки и истории на английском для детей: читать с переводом | Murly', en: 'English stories and fairy tales for kids: read with translation | Murly' }),
    description: t({ uk: 'Смішні історії про кота Бісквітика і казки англійською A1-B2: Три поросятка, Червона Шапочка, Попелюшка, Гидке каченя, Златовласка, байки Езопа. Є версії B1-B2. Натисни на слово, щоб побачити переклад і послухати. Питання після казки. Безкоштовно.', ru: 'Смешные истории про кота Бисквитика и сказки на английском A1-B2: Три поросёнка, Красная Шапочка, Золушка, Гадкий утёнок, Златовласка, басни Эзопа. Есть версии B1-B2. Нажми на слово, чтобы увидеть перевод и послушать. Вопросы после сказки. Бесплатно.', en: 'Funny stories about Biscuit the cat and simple fairy tales (A1-B2): The Three Little Pigs, Little Red Riding Hood, Cinderella. Tap any word for a translation and audio. Free.' }),
    alternates: alt('/books'),
  };
}

export default function BooksPage() {
  const t = tr();
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: t({ uk: 'Казки й історії англійською', ru: 'Сказки и истории на английском', en: 'Stories and fairy tales in English' }), itemListElement: BOOKS.map((b, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://murly.com.ua/books/${b.id}`, name: b.title })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />
      <SectionTabs group="read" active="/books" />
      <section className="mu-page-hero" style={{ paddingBottom: 12 }}>
        <div className="mu-container">
          <Kit id="il-cat-read" className="kit-hero" />
          <h1>{t({ uk: 'Казки та історії', ru: 'Сказки и истории', en: 'Stories' })} <em>{t({ uk: 'англійською.', ru: 'на английском.', en: 'in English.' })}</em></h1>
          <p className="bk-lead">{t({ uk: 'Натисни на будь-яке слово: побачиш переклад і почуєш вимову.', ru: 'Нажми на любое слово: увидишь перевод и услышишь произношение.', en: 'Tap any word to see the translation and hear it.' })}</p>
        </div>
      </section>
      {[
        { key: 'c', title: t({ uk: 'Кіт Бісквітик · смішні історії A1-A2', ru: 'Кот Бисквитик · смешные истории A1-A2', en: 'Biscuit the cat · funny stories A1-A2' }), lead: t({ uk: 'Рудий кіт Бісквітик любить поїсти і щоразу щось утне, поки хазяйки немає вдома. Читайте по черзі: частина 1, 2, 3...', ru: 'Рыжий кот Бисквитик любит поесть и каждый раз что-то вытворяет, пока хозяйки нет дома. Читайте по порядку: часть 1, 2, 3...', en: 'Biscuit is a big orange cat who loves food and gets into trouble whenever his owner is out. Read them in order: part 1, 2, 3...' }), list: BOOKS.filter((b) => b.id.startsWith('biscuit-')) },
        { key: 'a', title: t({ uk: 'Казки для початківців · A1-A2', ru: 'Сказки для начинающих · A1-A2', en: 'Fairy tales for beginners · A1-A2' }), lead: '', list: BOOKS.filter((b) => !b.level.startsWith('B') && !b.id.startsWith('biscuit-')) },
        { key: 'b', title: t({ uk: 'Казки для впевнених · B1-B2', ru: 'Сказки для уверенных · B1-B2', en: 'Fairy tales for confident readers · B1-B2' }), lead: '', list: BOOKS.filter((b) => b.level.startsWith('B')) },
      ].map((g) => (
        <section key={g.key} className="mu-section" style={{ paddingTop: 8 }}>
          <div className="mu-container">
            <h2 className="bk-group">{g.title}</h2>
            {g.lead && <p className="bk-lead" style={{ marginTop: -4, textAlign: 'left', marginLeft: 0 }}>{g.lead}</p>}
            <div className="bk-grid">
              {g.list.map((b) => (
                <Link key={b.id} href={`/books/${b.id}`} className="bk-card" style={{ ['--bk' as string]: b.color }}>
                  <span className={`bk-card__cover${b.img ? ' bk-card__cover--img' : ''}`}>{b.img ? <img src={b.img} alt="" className="bk-card__img" loading="lazy" width={960} height={640} /> : <Kit id={b.kit} className="bk-card__kit" />}</span>
                  <span className="bk-card__body">
                    <b>{b.title}</b>
                    <small>{t(b.titleT)}</small>
                    <span className="bk-card__tags"><span className="gr-level">{b.level}</span><span className="le-tag">{b.age} {t({ uk: 'років', ru: 'лет', en: 'years' })}</span></span>
                    <span className="bk-card__about">{t(b.about)}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <SiteFooter />
    </>
  );
}
