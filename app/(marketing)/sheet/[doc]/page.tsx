// Онлайн-тренажер до чек-листа (сюди веде QR-код з друкованого матеріалу)
import Link from 'next/link';
import { hasGames } from '@/lib/practice-doc';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { getDoc } from '@/lib/printables';
import { PRODUCTS } from '@/lib/shop';
import { buildSheet, hasSheet } from '@/lib/sheet';
import { sheetAccess } from '@/lib/sheet-access';
import { tr } from '@/lib/i18n-server';
import SheetTrainer from '@/components/shop/SheetTrainer';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Murly', robots: { index: false, follow: false } };

export default async function SheetPage(
  props: { params: Promise<{ doc: string }>; searchParams: Promise<{ t?: string; lang?: string }> }
) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const t = tr();
  const doc = getDoc(params.doc);
  if (!doc || !hasSheet(doc)) notFound();
  const lang = searchParams.lang === 'ru' || searchParams.lang === 'uk' ? searchParams.lang : t.lang === 'ru' ? 'ru' : 'uk';
  const acc = await sheetAccess(doc.id, searchParams.t);
  const { parts } = buildSheet(doc, lang);
  const shown = acc.full ? parts : parts.slice(0, 1);
  const product = PRODUCTS.find((p) => p.docs.includes(doc.id) && !p.bundle);
  return (
    <>
      <SiteNav />
      <div className="mu-section sheet-page mk-inner">
        <div className="mu-container sheet-wrap">
          <p className="sheet-kicker">{lang === 'ru' ? 'Тренажёр к материалу' : 'Тренажер до матеріалу'}</p>
          <h1>{doc.title[lang]}</h1>
          {hasGames(doc) && <p><Link className="mu-btn t-btn-sm" href={`/sheet/${doc.id}/games?${acc.full && searchParams.t ? `t=${encodeURIComponent(searchParams.t)}&` : ''}lang=${lang}`}>{lang === 'ru' ? 'Играть с этой темой' : 'Грати з цією темою'}</Link></p>}
          <SheetTrainer doc={doc.id} lang={lang} token={searchParams.t || ''} parts={shown} full={acc.full} productId={product?.id} />
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
