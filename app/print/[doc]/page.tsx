import type { Metadata } from 'next';
import Link from 'next/link';
import { auth } from '@clerk/nextjs/server';
import { getDoc } from '@/lib/printables';
import { PRODUCTS } from '@/lib/shop';
import { orderByToken } from '@/lib/shop-server';
import { isOwnerTeacher } from '@/lib/ai-check';
import { tr } from '@/lib/i18n-server';
import QRCode from 'qrcode';
import PrintView from '@/components/shop/PrintView';
import { hasSheet } from '@/lib/sheet';
import { PLAY, playUrl } from '@/lib/printables/play-links';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Murly', robots: { index: false, follow: false } };

export default async function PrintPage(
  props: { params: Promise<{ doc: string }>; searchParams: Promise<{ t?: string; lang?: string }> }
) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const t = tr();
  const lang = searchParams.lang === 'ru' || searchParams.lang === 'uk' ? searchParams.lang : t.lang === 'ru' ? 'ru' : 'uk';
  const doc = getDoc(params.doc);
  let ok = false;
  if (doc && searchParams.t) {
    const o = await orderByToken(searchParams.t).catch(() => null);
    const p = o && PRODUCTS.find((x) => x.id === o.product);
    ok = Boolean(o && p && ['paid', 'sent'].includes(o.status) && p.docs.includes(doc.id));
  }
  if (doc && !ok) {
    const { userId } = await auth();
    ok = Boolean(userId && (await isOwnerTeacher(userId)));
  }
  if (!doc || !ok) {
    return (
      <main className="pv-denied">
        <h1>{t({ uk: 'Немає доступу', ru: 'Нет доступа', en: 'No access' })}</h1>
        <p>{t({ uk: 'Відкрий матеріал за посиланням з листа після покупки.', ru: 'Открой материал по ссылке из письма после покупки.', en: 'Open the material using the link from your purchase email.' })}</p>
        <Link href="/shop" className="mu-btn mu-btn--lime">{t({ uk: 'Матеріали Murly', ru: 'Материалы Murly', en: 'Murly materials' })}</Link>
      </main>
    );
  }
  const base = `/print/${doc.id}?${searchParams.t ? `t=${encodeURIComponent(searchParams.t)}&` : ''}lang=`;
  // QR на онлайн-тренажер: вправи з перевіркою, відповіді зберігаються
  let qr: { svg: string; url: string } | undefined;
  if (hasSheet(doc)) {
    const url = `https://murly.com.ua/sheet/${doc.id}?${searchParams.t ? `t=${encodeURIComponent(searchParams.t)}&` : ''}lang=${lang}`;
    const svg = await QRCode.toString(url, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1B2140', light: '#ffffff' } }).catch(() => '');
    if (svg) qr = { svg, url };
  }
  // другий QR: сторінка сайту з іграми й завданнями на ту саму тему
  let play: { svg: string; url: string; label: string } | undefined;
  const pu = playUrl(doc.id, lang, searchParams.t);
  if (pu) {
    const svg = await QRCode.toString(pu, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1B2140', light: '#ffffff' } }).catch(() => '');
    if (svg) play = { svg, url: pu, label: PLAY[doc.id].label[lang] };
  }
  return <PrintView doc={doc} lang={lang} base={base} qr={qr} play={play} />;
}
