import type { Metadata } from 'next';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import Icon from '@/components/Icon';
import { tr } from '@/lib/i18n-server';
import { PRODUCTS } from '@/lib/shop';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Магазин Murly: матеріали для друку з англійської від 50 ₴', ru: 'Магазин Murly: материалы для печати по английскому от 50 ₴', en: 'Murly shop: printable English materials from 50 ₴' }),
    description: t({ uk: 'Чек-листи НМТ, граматика A1-B1, неправильні дієслова, уроки для вчителів. Оплата переказом, файли приходять на пошту.', ru: 'Чек-листы НМТ, грамматика A1-B1, неправильные глаголы, уроки для учителей. Оплата переводом, файлы приходят на почту.', en: 'NMT checklists, A1-B1 grammar, irregular verbs, lessons for teachers. Pay by transfer, files arrive by email.' }),
    alternates: alt('/shop'),
  };
}

// Магазин: усі міні-продукти на одній сторінці + «Подякувати Murly»
export default function ShopPage() {
  const t = tr();
  const groups: { who: 'student' | 'teacher'; title: string }[] = [
    { who: 'student', title: t({ uk: 'Учням і батькам', ru: 'Ученикам и родителям', en: 'Students and parents' }) },
    { who: 'teacher', title: t({ uk: 'Вчителям', ru: 'Учителям', en: 'Teachers' }) },
  ];
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero">
        <div className="mu-container">
          <h1>{t({ uk: 'Магазин', ru: 'Магазин', en: 'Shop' })} <em>Murly.</em></h1>
          <p className="mu-hero__lead">{t({ uk: 'Матеріали для друку. Купуєш один раз, файли приходять на пошту.', ru: 'Материалы для печати. Покупаешь один раз, файлы приходят на почту.', en: 'Printable materials. Buy once, the files arrive by email.' })}</p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          <ol className="shop-steps">
            <li><b>1</b>{t({ uk: 'Обери матеріал і натисни «Купити»', ru: 'Выбери материал и нажми «Купить»', en: 'Pick a product and press Buy' })}</li>
            <li><b>2</b>{t({ uk: 'Переказ на картку з кодом у коментарі', ru: 'Перевод на карту с кодом в комментарии', en: 'Card transfer with a code in the comment' })}</li>
            <li><b>3</b>{t({ uk: 'Файли приходять на пошту', ru: 'Файлы приходят на почту', en: 'The files arrive by email' })}</li>
          </ol>
          {groups.map((g) => (
            <div key={g.who} className="shop-group">
              <h2>{g.title}</h2>
              <div className="shop-list">
                {PRODUCTS.filter((p) => p.who === g.who).map((p) => (
                  <Link key={p.id} href={`/shop/${p.id}`} className="shop-item">
                    <span className="shop-item__ic"><Icon id={p.icon} /></span>
                    <span className="shop-item__txt"><b>{t(p.name)}</b><small>{t(p.text)}</small></span>
                    <span className="shop-item__price">{p.old ? <s>{p.old} ₴</s> : null}{p.price} ₴</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link href="/thanks" className="shop-thanks">
            <span className="shop-item__ic"><Icon id="d-heart" /></span>
            <span><b>{t({ uk: 'Подякувати Murly', ru: 'Сказать спасибо Murly', en: 'Say thanks to Murly' })}</b><small>{t({ uk: 'Сайт безкоштовний і оновлюється щодня. Можна підтримати будь-якою сумою.', ru: 'Сайт бесплатный и обновляется каждый день. Можно поддержать любой суммой.', en: 'The site is free and updated every day. Support it with any amount.' })}</small></span>
          </Link>
        </div>
      </section>
      <SiteFooter note={false} />
    </>
  );
}
