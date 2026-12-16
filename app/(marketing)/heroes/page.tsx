import type { Metadata } from 'next';
import Link from 'next/link';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import SectionTabs from '@/components/SectionTabs';
import StoryCard from '@/components/heroes/StoryCard';
import { ReadCards } from '@/components/heroes/ReadMarks';
import { tr } from '@/lib/i18n-server';
import { alt } from '@/lib/seo';
import { fitMeta } from '@/lib/seo-text';
import { HEROES, booksOf } from '@/lib/heroes';

export function generateMetadata(): Metadata {
  const t = tr();
  return fitMeta({
    title: t({ uk: 'Історії англійською з героями: кіт Бісквітик, лінивець Мо, Пеппер | Murly', ru: 'Истории на английском с героями: кот Бисквитик, ленивец Мо, Пеппер | Murly', en: 'English stories with characters: Biscuit the cat, Mo the sloth, Pepper | Murly' }),
    description: t({ uk: 'Збірки смішних історій англійською A1-B1 про улюблених героїв: кіт Бісквітик, лінивець Мо, собака-детектив Пеппер і бабуся Джиджі. Натисни на слово, щоб побачити переклад. Безкоштовно.', ru: 'Сборники смешных историй на английском A1-B1 про любимых героев: кот Бисквитик, ленивец Мо, собака-детектив Пеппер и бабушка Джиджи. Нажми на слово, чтобы увидеть перевод. Бесплатно.', en: 'Collections of funny A1-B1 English stories about favourite characters: Biscuit the cat, Mo the sloth, Pepper the detective dog and Grandma Gigi. Tap any word to translate. Free.' }),
    alternates: alt('/heroes'),
  });
}

export default function HeroesPage() {
  const t = tr();
  return (
    <>
      <SiteNav />
      <SectionTabs group="read" active="/heroes" />
      <section className="mu-page-hero" style={{ paddingBottom: 8 }}>
        <div className="mu-container">
          <h1>{t({ uk: 'Історії', ru: 'Истории', en: 'Stories' })} <em>{t({ uk: 'з героями', ru: 'с героями', en: 'with characters' })}</em></h1>
          <p className="bk-lead">{t({ uk: 'Обери героя і читай його збірку по черзі. Натисни на будь-яке слово: побачиш переклад і почуєш вимову.', ru: 'Выбери героя и читай его сборник по порядку. Нажми на любое слово: увидишь перевод и услышишь произношение.', en: 'Pick a character and read their collection in order. Tap any word to see the translation and hear it.' })}</p>
          <nav className="hr-jump" aria-label={t({ uk: 'Герої', ru: 'Герои', en: 'Characters' })}>
            {HEROES.map((h) => (
              <a key={h.id} href={`#${h.id}`} className="hr-jump__h" style={{ ['--hr' as string]: h.color }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.img} alt="" width={96} height={64} />
                <span>{t(h.name)}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>
      {HEROES.map((h) => {
        const list = booksOf(h);
        return (
          <section key={h.id} id={h.id} className="mu-section hr-sec" style={{ paddingTop: 12, ['--hr' as string]: h.color }}>
            <div className="mu-container">
              <div className="hr-head">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={h.img} alt={t(h.name)} className="hr-head__img" width={960} height={640} loading="lazy" />
                <div className="hr-head__txt">
                  <h2 className="bk-group">{t(h.story)}</h2>
                  <p>{t(h.who)}</p>
                  <span className="bk-card__tags"><span className="gr-level">{h.level}</span><span className="le-tag">{h.age} {t({ uk: 'років', ru: 'лет', en: 'years' })}</span><span className="le-tag">{t(storiesN(list.length))}</span></span>
                  <Link href={`/heroes/${h.id}`} className="hr-head__more">{t({ uk: 'Уся збірка', ru: 'Весь сборник', en: 'Whole collection' })} →</Link>
                </div>
              </div>
              <div className="bk-grid hr-row">
                {list.map((b, i) => <StoryCard key={b.id} b={b} n={i + 1} t={t} />)}
              </div>
            </div>
          </section>
        );
      })}
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container hr-more">
          <b>{t({ uk: 'Ще хочеш почитати?', ru: 'Хочешь ещё почитать?', en: 'Want more to read?' })}</b>
          <div className="fd-row">
            <Link href="/books" className="mu-btn">{t({ uk: 'Казки', ru: 'Сказки', en: 'Fairy tales' })}</Link>
            <Link href="/stories" className="mu-btn">{t({ uk: 'Історії для підлітків', ru: 'Истории для подростков', en: 'Stories for teens' })}</Link>
            <Link href="/series" className="mu-btn">{t({ uk: 'Аудіосеріали', ru: 'Аудиосериалы', en: 'Audio series' })}</Link>
          </div>
        </div>
      </section>
      <ReadCards />
      <SiteFooter />
    </>
  );
}

// «3 історії», «5 історій», «21 історія»
function storiesN(n: number) {
  const a = n % 10, b = n % 100;
  const i = a === 1 && b !== 11 ? 0 : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 1 : 2;
  return { uk: `${n} ${['історія', 'історії', 'історій'][i]}`, ru: `${n} ${['история', 'истории', 'историй'][i]}`, en: `${n} ${n === 1 ? 'story' : 'stories'}` };
}
