import type { Metadata } from 'next';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import LevelTest from '@/components/level/LevelTest';
import { tr } from '@/lib/i18n-server';
import SeoNote from '@/components/SeoNote';
import { getLang } from '@/lib/i18n-server';
import { routeTopics } from '@/lib/route';
import { SONGS } from '@/lib/songs';
import type { LvlPlan } from '@/components/level/LevelTest';
import SeoGuide from '@/components/SeoGuide';
import { guideFor } from '@/lib/seo-guides';

// план після тесту: 4 теми граматики рівня, 2 пісні, слова й тексти
function plans(): Record<string, LvlPlan> {
  const all = routeTopics(getLang());
  const out: Record<string, LvlPlan> = {};
  for (const L of ['A1', 'A2', 'B1', 'B2', 'C1']) {
    const lv = L === 'C1' ? 'B2' : L;
    const tp = all.filter((x) => x.level === lv);
    const pick = L === 'C1' ? tp.slice(-4) : tp.slice(0, 4);
    const songs = SONGS.filter((x) => x.level.startsWith(L === 'C1' ? 'B2' : L)).slice(0, 2);
    out[L] = { topics: pick.map((x) => ({ href: `/grammar/trainer/${x.slug}`, title: x.title, name: x.name })), songs: songs.map((x) => ({ href: `/songs/${x.id}`, title: `${x.artist}, ${x.title}` })) };
  }
  return out;
}

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Тест на рівень англійської онлайн безкоштовно | Murly', ru: 'Тест на уровень английского онлайн бесплатно | Murly', en: 'Free online English level test, A1 to C1 | Murly' }),
    description: t({
      uk: 'Безкоштовний тест на рівень англійської онлайн, A1-C1, за 10 хвилин. Адаптивний тест для підлітків і дорослих і гра з картинками для дітей. Без реєстрації.',
      ru: 'Бесплатный тест на уровень английского онлайн, A1-C1, за 10 минут. Адаптивный тест для подростков и взрослых и игра с картинками для детей. Без регистрации.',
      en: 'A free online English level test, A1-C1, in 10 minutes. An adaptive test for teens and adults and a picture game for kids. No sign-up.',
    }),
    alternates: alt('/level-test'),
  };
}

export default function LevelTestPage() {
  const t = tr();
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero">
        <div className="mu-container">
          <h1>{t({ uk: 'Тест на рівень', ru: 'Тест на уровень', en: 'Level test' })} <em>{t({ uk: 'англійської.', ru: 'английского.', en: 'in English.' })}</em></h1>
          <SeoNote free={{ uk: 'Безкоштовно, без реєстрації', ru: 'Бесплатно, без регистрации', en: 'Free, no sign-up' }} sell={{ text: { uk: 'Після тесту:', ru: 'После теста:', en: 'After the test:' }, links: [{ href: '/grammar', label: { uk: 'граматика за рівнями', ru: 'грамматика по уровням', en: 'grammar by level' } }, { href: '/shop/grammar-a1b1', label: { uk: 'граматика A1-B1 для друку', ru: 'грамматика A1-B1 для печати', en: 'printable A1-B1 grammar' } }] }} />
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container"><LevelTest plans={plans()} /></div>
      </section>
      {(() => { const lang = getLang(); const g = guideFor('page:level-test', lang); return g ? <section className="mu-section" style={{ paddingTop: 0 }}><div className="mu-container" style={{ maxWidth: 820 }}><SeoGuide g={g} lang={lang} /></div></section> : null; })()}
      <SiteFooter />
    </>
  );
}
