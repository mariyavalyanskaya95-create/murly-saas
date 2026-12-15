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
import { tr } from '@/lib/i18n-server';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Пошук слів англійською (word search): 63 теми онлайн і для друку | Murly', ru: 'Поиск слов на английском (word search): 63 темы онлайн и для печати | Murly', en: 'English word search puzzles: 63 topics online and printable | Murly' }),
    description: t({
      uk: 'Безкоштовний пошук слів англійською для дітей, підлітків і дорослих: знаходь слова в сітці літер онлайн або друкуй на урок. З перекладом.',
      ru: 'Бесплатный поиск слов на английском для детей, подростков и взрослых: находи слова в сетке букв онлайн или печатай на урок. С переводом.',
      en: 'Free English word search puzzles for kids, teens and adults: find words in a letter grid online or print for class. With translations.',
    }),
    alternates: alt('/word-search'),
  };
}

export default function WordSearchPage() {
  const t = tr();
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero" style={{ paddingBottom: 16 }} data-stickers="6">
        <div className="mu-container">
          <Kit id="st-cat-loaf" className="kit-hero" />
          <h1>{t({ uk: 'Пошук слів', ru: 'Поиск слов', en: 'Word search' })} <em>{t({ uk: 'англійською.', ru: 'на английском.', en: 'in English.' })}</em></h1>
          <HeroTip>{t({ uk: 'Обери тему й знаходь англійські слова в сітці літер. Знайдене слово світиться зеленим. Можна роздрукувати на урок.', ru: 'Выбери тему и находи английские слова в сетке букв. Найденное слово светится зелёным. Можно распечатать на урок.', en: 'Pick a topic and find the English words in the letter grid. A found word turns green. Printable for class.' })}</HeroTip>
          <p style={{ marginTop: 12 }}><Link href="/crosswords" className="mu-btn t-btn-sm">{t({ uk: 'Кросворди на ці ж теми', ru: 'Кроссворды на эти же темы', en: 'Crosswords on the same topics' })}</Link></p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container"><CrosswordsBrowser kind="wordsearch" /></div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          <div className="mu-cta-box">
            <Icon id="c-cat-glass" className="mu-ic mu-ic--cta" />
            <h2>{t({ uk: 'Ігри зі слів', ru: 'Игры из слов', en: 'Games from' })} <em>{t({ uk: 'вашого учня.', ru: 'вашего ученика.', en: 'your student’s words.' })}</em></h2>
            <p>{t({ uk: 'Кросворд, пошук слів, квіз і ще 7 ігор Murly складає сам зі словника учня.', ru: 'Кроссворд, поиск слов, квиз и ещё 7 игр Murly составляет сам из словаря ученика.', en: 'Crossword, word search, quiz and 7 more games are built from the student’s word list.' })}</p>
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
