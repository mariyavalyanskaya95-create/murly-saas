import type { Metadata } from 'next';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import Stickers from '@/components/Stickers';
import Icon from '@/components/Icon';
import Kit from '@/components/Kit';
import HeroTip from '@/components/HeroTip';
import CrosswordsBrowser from '@/components/games/CrosswordsBrowser';
import CrosswordPack from '@/components/games/CrosswordPack';
import { tr } from '@/lib/i18n-server';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: '63 кросворди англійською онлайн і для друку: тварини, казки, ігри, подорожі | Murly', ru: '63 кроссворда на английском онлайн и для печати: животные, сказки, игры, путешествия | Murly', en: '63 English crosswords online and printable: animals, fairy tales, games, travel | Murly' }),
    description: t({
      uk: 'Безкоштовні кросворди англійською для дітей, підлітків і дорослих: розгадуй онлайн або друкуй на урок. Підказки англійською або перекладом.',
      ru: 'Бесплатные кроссворды на английском для детей, подростков и взрослых: разгадывай онлайн или печатай на урок. Подсказки на английском или переводом.',
      en: 'Free English crosswords for kids, teens and adults: solve online or print for class. Clues in English or as translations.',
    }),
    alternates: alt('/crosswords'),
  };
}

export default function CrosswordsPage() {
  const t = tr();
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero" style={{ paddingBottom: 16 }} data-stickers="6">
        <div className="mu-container">
          <Kit id="st-cat-loaf" className="kit-hero" />
          <h1>{t({ uk: 'Кросворди', ru: 'Кроссворды', en: 'Crosswords' })} <em>{t({ uk: 'англійською.', ru: 'на английском.', en: 'in English.' })}</em></h1>
          <HeroTip>{t({ uk: 'Обери тему, розгадуй онлайн або друкуй на урок. Кнопка «Нова сітка» перемішує слова.', ru: 'Выбери тему, разгадывай онлайн или печатай на урок. Кнопка «Новая сетка» перемешивает слова.', en: 'Pick a topic, solve online or print for class. “New grid” reshuffles the words.' })}</HeroTip>
          <p style={{ marginTop: 12 }}><Link href="/word-search" className="mu-btn t-btn-sm">{t({ uk: 'Пошук слів на ці ж теми', ru: 'Поиск слов на эти же темы', en: 'Word search on the same topics' })}</Link></p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container"><CrosswordsBrowser /></div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          <div style={{ marginBottom: 24 }}><CrosswordPack /></div>
          <div className="mu-cta-box">
            <Icon id="c-cat-glass" className="mu-ic mu-ic--cta" />
            <h2>{t({ uk: 'Кросворд зі слів', ru: 'Кроссворд из слов', en: 'A crossword from' })} <em>{t({ uk: 'вашого учня.', ru: 'вашего ученика.', en: 'your student’s words.' })}</em></h2>
            <p>{t({ uk: 'У кабінеті вчителя задайте домашку «Кросворд»: Murly сам складе його зі словника учня.', ru: 'В кабинете учителя задайте домашку «Кроссворд»: Murly сам составит его из словаря ученика.', en: 'In the teacher dashboard assign a “Crossword” homework: Murly builds it from the student’s word list.' })}</p>
            <Link href="/teach" className="mu-btn mu-btn--tomato mu-btn--lg">
              {t({ uk: 'Спробувати безкоштовно', ru: 'Попробовать бесплатно', en: 'Try it free' })}<span className="mu-btn__arrow mu-btn__arrow--lime"><Icon id="e-arrow" /></span>
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
      <Stickers />
    </>
  );
}
