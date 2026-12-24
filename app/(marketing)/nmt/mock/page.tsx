import RelatedPosts from '@/components/blog/RelatedPosts';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import type { Metadata } from 'next';
import Stickers from '@/components/Stickers';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import ShopPromo from '@/components/shop/ShopPromo';
import Kit from '@/components/Kit';
import { MockStatus } from '@/components/mock/MockProgress';
import { MOCKS, PAID_IDS } from '@/lib/mock';
import Icon from '@/components/Icon';
import { tr } from '@/lib/i18n-server';
import SeoNote from '@/components/SeoNote';

import HeroTip from '@/components/HeroTip';
export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Пробний НМТ з англійської онлайн з поясненнями | Murly', ru: 'Пробный НМТ по английскому онлайн с объяснениями | Murly', en: 'NMT English mock tests online with explanations | Murly' }),
    description: t({ uk: `${MOCKS.length} пробних НМТ з англійської у форматі 2026: 32 завдання, таймер і розбір кожної відповіді. Усі безкоштовні після реєстрації.`, ru: `${MOCKS.length} пробных НМТ по английскому в формате 2026: 32 задания, таймер и разбор каждого ответа. Все бесплатны после регистрации.`, en: `${MOCKS.length} NMT English mock tests in the 2026 format: 32 questions, a timer and every answer explained. All free after sign-up.` }),
    alternates: alt('/nmt/mock'),
  };
}

export default function MockListPage() {
  const t = tr();
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero" data-stickers="6">
        <div className="mu-container">
          <Kit id="il-cat-exam" className="kit-hero" />
          <h1>{t({ uk: 'Як справжній НМТ,', ru: 'Как настоящий НМТ,', en: 'Like the real NMT,' })} <em>{t({ uk: 'але з поясненнями.', ru: 'но с объяснениями.', en: 'but with explanations.' })}</em></h1>
          <HeroTip>{t({ uk: '32 завдання, 6 частин, як на іспиті. Біля кожної відповіді кнопка «Чому так?»: розбираємо, чому правильний саме цей варіант і де пастки.', ru: '32 задания, 6 частей, как на экзамене. Возле каждого ответа кнопка «Почему так?»: разбираем, почему правильный именно этот вариант и где ловушки.', en: '32 questions in 6 parts, like the real exam. Every answer has a «Why?» button that explains the right choice and the traps.' })}</HeroTip>
          <SeoNote free={{ uk: 'Варіанти 1-20 безкоштовні, потрібна лише реєстрація', ru: 'Варианты 1-20 бесплатны, нужна только регистрация', en: 'Tests 1-20 are free, you only need to sign up' }} sell={{ text: { uk: 'План підготовки на папері:', ru: 'План подготовки на бумаге:', en: 'A prep plan on paper:' }, links: [{ href: '/shop/nmt-start', label: { uk: 'Старт до НМТ: 3 в 1', ru: 'Старт к НМТ: 3 в 1', en: 'NMT starter: 3 in 1' } }, { href: '/shop/nmt-checklist', label: { uk: 'Чек-лист підготовки до НМТ', ru: 'Чек-лист подготовки к НМТ', en: 'NMT prep checklist' } }] }} />
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container mk-vars">
          <h2 className="sr-only">{t({ uk: 'Варіанти тестів', ru: 'Варианты тестов', en: 'Test versions' })}</h2>
          {MOCKS.map((m) => (
            <div key={m.id} className="mk-cardwrap">
            <Link href={`/nmt/mock/${m.id}`} className="mk-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <span className="mk-task__tag">{m.level}</span>{' '}<span className="mk-free is-free">{t({ uk: 'Безкоштовно', ru: 'Бесплатно', en: 'Free' })}</span>
              <h3 style={{ margin: '10px 0 6px' }}>{t({ uk: `Варіант ${m.id}`, ru: `Вариант ${m.id}`, en: `Test ${m.id}` })}</h3>
              <p className="muted">{t({ uk: '32 завдання · близько 60 хвилин', ru: '32 задания · около 60 минут', en: '32 questions · about 60 minutes' })}</p>
              <MockStatus id={m.id} />
            </Link>
            <Link href={`/print/nmt/${m.id}`} className="mk-pdf" target="_blank">{t({ uk: 'PDF для друку', ru: 'PDF для печати', en: 'Printable PDF' })}</Link>
            </div>
          ))}
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          <h2>{t({ uk: 'Закриті тести для власників набору', ru: 'Закрытые тесты для владельцев набора', en: 'Closed tests for set owners' })}</h2>
          <p>{t({ uk: 'Варіанти 1-20 безкоштовні. Ці відкриваються разом з набором «Усе для НМТ».', ru: 'Варианты 1-20 бесплатные. Эти открываются вместе с набором «Всё для НМТ».', en: 'Tests 1-20 are free. These ones come with the “Everything for the NMT” set.' })}</p>
          <div className="mk-vars">
          {PAID_IDS.map((id) => (
            <Link key={id} href={`/nmt/mock/${id}`} className="mk-card mk-card--set" style={{ textDecoration: 'none', color: 'inherit' }}>
              <span className="mk-task__tag"><Icon id="d-lock" />{t({ uk: 'З набором', ru: 'С набором', en: 'With the set' })}</span>
              <h3 style={{ margin: '10px 0 6px' }}>{t({ uk: `Варіант ${id}`, ru: `Вариант ${id}`, en: `Test ${id}` })}</h3>
              <p className="muted">{t({ uk: '32 завдання · близько 60 хвилин', ru: '32 задания · около 60 минут', en: '32 questions · about 60 minutes' })}</p>
              <span className="mu-btn">{t({ uk: 'Відкрити', ru: 'Открыть', en: 'Open' })}</span>
            </Link>
          ))}
          </div>
        </div>
      </section>
      <RelatedPosts slugs={['nmt-anglijska-za-3-misyatsi']} />
      <ShopPromo id="nmt-all" />
      <SiteFooter />
      <Stickers />
    </>
  );
}
