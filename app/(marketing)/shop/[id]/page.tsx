import { hasGames } from '@/lib/practice-doc';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { alt, absUrl, SITE_URL } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import Icon from '@/components/Icon';
import BuyForm from '@/components/shop/BuyForm';
import BundleLanding from '@/components/shop/BundleLanding';
import HowItWorks from '@/components/shop/HowItWorks';
import InSet from '@/components/shop/InSet';
import SampleTable from '@/components/shop/SampleTable';
import { BUNDLES } from '@/lib/bundles';
import Faq from '@/components/Faq';
import { tr } from '@/lib/i18n-server';
import { PRODUCTS, getProduct } from '@/lib/shop';
import { getShopSeo, FREE_LINKS } from '@/lib/shop-seo';
import { getDoc } from '@/lib/printables';

export function generateStaticParams() { return PRODUCTS.map((p) => ({ id: p.id })); }

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const params = await props.params;
  const p = getProduct(params.id);const t = tr();
  if (!p) return {};
  const s = getShopSeo(p.id);
  const base = s ? t(s.title) : '';
  const title = s ? (base.length <= 52 ? `${base} | Murly` : base) : `${t(p.name)}: ${t({ uk: 'матеріал для друку', ru: 'материал для печати', en: 'printable' })} | Murly`;
  const description = s ? t(s.desc) : t(p.text);
  return { title, description, alternates: alt(`/shop/${p.id}`), openGraph: { title, description, type: 'website', siteName: 'Murly', url: `/shop/${p.id}` } };
}

export default async function ShopProductPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const p = getProduct(params.id);
  if (!p) notFound();
  const t = tr();
  const lang = t.lang === 'ru' ? 'ru' : 'uk';
  const s = getShopSeo(p.id);
  const docs = p.docs.map((id) => getDoc(id)).filter(Boolean);
  const others = PRODUCTS.filter((x) => x.id !== p.id && x.who === p.who).slice(0, 3);
  const free = (s?.free ?? []).filter((h) => FREE_LINKS[h]);
  const url = absUrl(`/shop/${p.id}`, t.lang);
  const land = BUNDLES[p.id]; // набір, на який ведемо рекламу: окрема посадкова
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: t(p.name),
        description: s ? t(s.desc) : t(p.text),
        brand: { '@type': 'Brand', name: 'Murly' },
        url,
        image: land ? land.pages.slice(0, 3).map((x) => `${SITE_URL}/img/nmt/${x.k}-${lang}.webp`) : undefined,
        offers: { '@type': 'Offer', price: String(p.price), priceCurrency: 'UAH', availability: 'https://schema.org/InStock', url, seller: { '@id': `${SITE_URL}/#org` } },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Murly', item: absUrl('/', t.lang) },
          { '@type': 'ListItem', position: 2, name: t({ uk: 'Матеріали для друку', ru: 'Материалы для печати', en: 'Printables' }), item: absUrl('/pricing', t.lang) },
          { '@type': 'ListItem', position: 3, name: t(p.name), item: url },
        ],
      },
    ],
  };
  const tryDoc = docs.find((d) => d && hasGames(d));
  return (
    <>
      <SiteNav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {land && <BundleLanding p={p} b={land} />}
      {!land && (
      <section className="mu-page-hero" style={{ paddingBottom: 8 }}>
        <div className="mu-container shop-head">
          <Link href="/shop" className="t-back">← {t({ uk: 'Усі матеріали', ru: 'Все материалы', en: 'All materials' })}</Link>
          <span className="shop-ic"><Icon id={p.icon} /></span>
          <h1>{t(p.name)}</h1>
          <p className="shop-lead">{t(p.text)}</p>
          <p className="shop-price">{p.old && <s>{p.old} ₴</s>} {p.price} ₴ <small>{t({ uk: 'один раз, без підписки', ru: 'один раз, без подписки', en: 'one-time, no subscription' })}</small></p>
          {s && <p className="shop-intro">{t(s.intro)}</p>}
        </div>
      </section>
      )}
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container shop-body">
          {!land && (<>
          <h2>{t({ uk: 'Що всередині', ru: 'Что внутри', en: 'What’s inside' })}</h2>
          <ul className="shop-docs">
            {docs.map((d) => (
              <li key={d!.id}><div><b>{d!.title[lang]}</b>{d!.subtitle && <small>{d!.subtitle[lang]}</small>}</div>{d!.level && <span className="gr-level">{d!.level}</span>}</li>
            ))}
          </ul>
          {tryDoc && <p className="shop-qr"><Icon id="d-spark" />{t({ uk: 'У файлі є QR-коди: наводиш камеру і тренуєш ту саму тему на телефоні. Вправи перевіряються самі, а слова стають іграми.', ru: 'В файле есть QR-коды: наводишь камеру и тренируешь ту же тему на телефоне. Упражнения проверяются сами, а слова становятся играми.', en: 'The file has QR codes: point your camera and practise the same topic on your phone. Exercises check themselves and words turn into games.' })}</p>}
          <SampleTable product={p.id} lang={lang} />
          <HowItWorks product={p.id} />
          <BuyForm product={p.id} price={p.price} />
          <InSet product={p.id} />
          </>)}
          {s && (
            <div className="shop-cols">
              <div>
                <h2>{t({ uk: 'Для кого', ru: 'Для кого', en: 'Who it’s for' })}</h2>
                <ul className="mu-ticks">{s.who.map((x) => <li key={x.uk}>{t(x)}</li>)}</ul>
              </div>
              <div>
                <h2>{t({ uk: 'Як користуватися', ru: 'Как пользоваться', en: 'How to use it' })}</h2>
                <ol>{s.how.map((x) => <li key={x.uk}>{t(x)}</li>)}</ol>
              </div>
            </div>
          )}
          {s && s.faq.length > 0 && (
            <>
              <h2>{t({ uk: 'Питання й відповіді', ru: 'Вопросы и ответы', en: 'Questions and answers' })}</h2>
              <Faq items={s.faq.map((f) => ({ q: t(f.q), a: t(f.a) }))} />
            </>
          )}
          {free.length > 0 && (
            <div className="shop-free">
              <h2>{t({ uk: 'Безкоштовно на цю ж тему', ru: 'Бесплатно на эту же тему', en: 'Free on the same topic' })}</h2>
              <ul>
                {free.map((h) => (
                  <li key={h}><Link href={h}>{t(FREE_LINKS[h].label)}</Link><small>{t(FREE_LINKS[h].note)}</small></li>
                ))}
              </ul>
            </div>
          )}
          {others.length > 0 && (
            <>
              <h2>{t({ uk: 'Ще матеріали', ru: 'Ещё материалы', en: 'More materials' })}</h2>
              <div className="shop-more">{others.map((x) => <Link key={x.id} href={`/shop/${x.id}`} className="shop-more__card"><b>{t(x.name)}</b><span>{x.price} ₴</span></Link>)}</div>
            </>
          )}
        </div>
      </section>
      <SiteFooter note={false} />
    </>
  );
}
