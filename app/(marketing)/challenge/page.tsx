import type { Metadata } from 'next';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { tr } from '@/lib/i18n-server';
import WinterChallenge from '@/components/WinterChallenge';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Челендж: 10 днів англійської на канікулах | Murly', ru: 'Челлендж: 10 дней английского на каникулах | Murly', en: 'Challenge: 10 days of English over the holidays | Murly' }),
    description: t({ uk: 'Безкоштовний челендж англійської на зимові канікули: 10 днів по 15 хвилин. Пісня, кросворд, історія, гра, тест на рівень. Для дітей, підлітків і дорослих.', ru: 'Бесплатный челлендж английского на зимние каникулы: 10 дней по 15 минут. Песня, кроссворд, история, игра, тест на уровень. Для детей, подростков и взрослых.', en: 'A free English challenge for the winter holidays: 10 days, 15 minutes a day. A song, a crossword, a story, a game, a level test. For kids, teens and adults.' }),
    alternates: alt('/challenge'),
  };
}

// Зимовий челендж: 10 коротких завдань на канікули, прогрес у браузері
export default function ChallengePage() {
  const t = tr();
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero">
        <div className="mu-container">
          <h1>{t({ uk: '10 днів англійської', ru: '10 дней английского', en: '10 days of English' })} <em>{t({ uk: 'на канікулах', ru: 'на каникулах', en: 'over the holidays' })}</em></h1>
          <p className="mu-hero__lead">{t({ uk: 'По 15 хвилин на день, щоб англійська не забулася за свята. Безкоштовно і без реєстрації.', ru: 'По 15 минут в день, чтобы английский не забылся за праздники. Бесплатно и без регистрации.', en: '15 minutes a day so your English stays fresh over the holidays. Free, no sign-up.' })}</p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container"><WinterChallenge /></div>
      </section>
      <SiteFooter />
    </>
  );
}
