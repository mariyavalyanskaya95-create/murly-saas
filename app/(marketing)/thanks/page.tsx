import type { Metadata } from 'next';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { tr } from '@/lib/i18n-server';
import { getPayDetails } from '@/lib/shop-server';
import { db, dbReady } from '@/lib/db';
import ThanksBox from '@/components/shop/ThanksBox';

export const dynamic = 'force-dynamic';
export function generateMetadata(): Metadata {
  const t = tr();
  return { title: t({ uk: 'Подякувати Murly | Murly', ru: 'Сказать спасибо Murly | Murly', en: 'Say thanks to Murly | Murly' }), alternates: alt('/thanks') };
}

// «Дякую за сайт»: будь-яка сума, як на каву
export default async function ThanksPage() {
  const t = tr();
  const details = await getPayDetails();
  const jar = dbReady() ? String((await db.query('app_secrets?key=eq.shop_jar&select=value').catch(() => []))[0]?.value || '') : '';
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero">
        <div className="mu-container">
          <h1>{t({ uk: 'Дякую за', ru: 'Спасибо за', en: 'Thanks for' })} <em>Murly!</em></h1>
          <p className="mu-hero__lead">{t({ uk: 'Murly безкоштовний і щодня стає кращим: нові уроки, ігри, пісні. Якщо сайт тобі допоміг, можна пригостити нас кавою. Будь-яка сума, без реєстрації.', ru: 'Murly бесплатный и каждый день становится лучше: новые уроки, игры, песни. Если сайт тебе помог, можно угостить нас кофе. Любая сумма, без регистрации.', en: 'Murly is free and gets better every day: new lessons, games, songs. If it helped you, buy us a coffee. Any amount, no sign-up.' })}</p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          {details || jar ? <ThanksBox details={details} jar={jar} /> : <p className="t-muted">{t({ uk: 'Скоро тут можна буде підтримати Murly.', ru: 'Скоро здесь можно будет поддержать Murly.', en: 'You will be able to support Murly here soon.' })}</p>}
          <p className="t-muted" style={{ textAlign: 'center', marginTop: 24 }}><Link href="/shop" className="mu-textlink">{t({ uk: 'Матеріали для друку в магазині', ru: 'Материалы для печати в магазине', en: 'Printable materials in the shop' })}</Link></p>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
