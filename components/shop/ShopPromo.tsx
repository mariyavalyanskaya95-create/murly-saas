// Ненав’язлива картка міні-продукту під безкоштовним матеріалом: граматика, тренажери, пісні.
import Link from 'next/link';
import Icon from '@/components/Icon';
import { tr } from '@/lib/i18n-server';
import { getProduct } from '@/lib/shop';

const TENSES = /present|past|future|perfect|continuous|simple|tense/;

// який продукт пасує до сторінки
export function promoFor(kind: 'grammar' | 'trainer' | 'book' | 'song' | 'verbs', slug = ''): string {
  if (kind === 'song') return 'idioms-50';
  if (kind === 'verbs') return 'verbs-30';
  if (/phrasal/.test(slug)) return 'phrasal-60';
  if (/irregular/.test(slug)) return 'verbs-30';
  if (TENSES.test(slug)) return 'tenses';
  return 'grammar-a1b1';
}

export default function ShopPromo({ id }: { id: string }) {
  const p = getProduct(id);
  if (!p) return null;
  const t = tr();
  const lead = id === 'idioms-50'
    ? t({ uk: 'Сподобалися вирази з пісні? Ще 50 ідіом для друку:', ru: 'Понравились выражения из песни? Ещё 50 идиом для печати:', en: 'Liked the phrases from the song? 50 more idioms to print:' })
    : t({ uk: 'Хочеш усе це на папері, з вправами й ключами?', ru: 'Хочешь всё это на бумаге, с упражнениями и ключами?', en: 'Want it all on paper, with exercises and answer keys?' });
  return (
    <section className="mu-section" style={{ paddingTop: 0 }}>
      <div className="mu-container" style={{ maxWidth: 820 }}>
        <Link href={`/shop/${p.id}`} className="shop-promo">
          <span className="pr-mini__ic"><Icon id={p.icon} /></span>
          <span className="shop-promo__txt">
            <small>{lead}</small>
            <b>{t(p.name)}</b>
            <span className="t-muted">{t(p.text)}</span>
          </span>
          <span className="shop-promo__buy">
            <span className="pr-mini__price">{p.old && <s className="pr-mini__old">{p.old} ₴</s>}{p.price} ₴</span>
            <span className="mu-btn mu-btn--lime">{t({ uk: 'Детальніше', ru: 'Подробнее', en: 'Details' })}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
