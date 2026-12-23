// На сторінці окремого чек-листа: у якому наборі він є і скільки там економиш
import Link from 'next/link';
import { BUNDLES } from '@/lib/bundles';
import { getProduct, offPct } from '@/lib/shop';
import { tr } from '@/lib/i18n-server';

export default function InSet({ product }: { product: string }) {
  const t = tr();
  const sets = Object.keys(BUNDLES).filter((id) => BUNDLES[id].parts.includes(product)).map((id) => getProduct(id)!).filter(Boolean);
  if (!sets.length) return null;
  return (
    <div className="nb-inset">
      <b>{t({ uk: 'У наборі дешевше', ru: 'В наборе дешевле', en: 'Cheaper in a set' })}</b>
      {sets.map((p) => (
        <Link key={p.id} href={`/shop/${p.id}`}>
          <span>{t(p.name)}<small>{t({ uk: `цей матеріал і ще ${BUNDLES[p.id].parts.length - 1}`, ru: `этот материал и ещё ${BUNDLES[p.id].parts.length - 1}`, en: `this one plus ${BUNDLES[p.id].parts.length - 1} more` })}</small></span>
          <span className="nb-inset__p"><s>{p.old} ₴</s> <b>{p.price} ₴</b> <em className="nb-off">−{offPct(p)}%</em></span>
        </Link>
      ))}
    </div>
  );
}
