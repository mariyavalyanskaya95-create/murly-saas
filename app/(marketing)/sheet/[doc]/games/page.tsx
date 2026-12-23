// Ігри до чек-листа: другий QR з PDF. З посиланням покупця відкрито все, без нього перша порція.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import GameHub from '@/components/games/GameHub';
import { getDoc } from '@/lib/printables';
import { PRODUCTS } from '@/lib/shop';
import { demoGames, docGames } from '@/lib/practice-doc';
import { PUBLIC_GAMES } from '@/lib/printables/play-links';
import { alt } from '@/lib/seo';
import { fitMeta } from '@/lib/seo-text';
import { hasSheet } from '@/lib/sheet';
import { sheetAccess } from '@/lib/sheet-access';
import { tr } from '@/lib/i18n-server';

export const dynamic = 'force-dynamic';
// Відкриту сторінку відпрацювання показуємо в пошуку, особисті посилання покупців ніколи
export async function generateMetadata(props: { params: Promise<{ doc: string }>; searchParams: Promise<{ t?: string }> }): Promise<Metadata> {
  const doc = getDoc((await props.params).doc);
  const { t: token } = await props.searchParams;
  if (!doc || token || !PUBLIC_GAMES.includes(doc.id)) return { title: 'Murly', robots: { index: false, follow: true } };
  const t = tr();
  const lang = t.lang === 'ru' ? 'ru' : 'uk';
  const meta = fitMeta({
    title: `${doc.title[lang]}: ${lang === 'ru' ? 'игры и упражнения онлайн' : 'ігри та вправи онлайн'}`,
    description: `${lang === 'ru' ? 'Отработай тему онлайн без регистрации: квиз, пары, карточки, упражнения с проверкой.' : 'Відпрацюй тему онлайн без реєстрації: квіз, пари, картки, вправи з перевіркою.'} ${doc.subtitle?.[lang] ?? ''}`,
  });
  return { ...meta, alternates: alt(`/sheet/${doc.id}/games`) };
}

export default async function SheetGamesPage(
  props: { params: Promise<{ doc: string }>; searchParams: Promise<{ t?: string; lang?: string }> }
) {
  const { t: token, lang: ql } = await props.searchParams;
  const params = await props.params;
  const t = tr();
  const doc = getDoc(params.doc);
  if (!doc) notFound();
  const lang = ql === 'ru' || ql === 'uk' ? ql : t.lang === 'ru' ? 'ru' : 'uk';
  const all = docGames(doc, lang);
  if (!all.length) notFound();
  const acc = await sheetAccess(doc.id, token);
  const sets = acc.full ? all : demoGames(all);
  const total = all.length;
  const product = PRODUCTS.find((p) => p.docs.includes(doc.id) && !p.bundle);
  const L = (uk: string, ru: string) => (lang === 'ru' ? ru : uk);
  const q = `?${token && acc.full ? `t=${encodeURIComponent(token)}&` : ''}lang=${lang}`;
  return (
    <>
      <SiteNav />
      <div className="mu-section sheet-page mk-inner">
        <div className="mu-container">
          <p className="sheet-kicker" style={{ textAlign: 'center' }}>{L('Ігри до матеріалу', 'Игры к материалу')}</p>
          <h1 style={{ textAlign: 'center' }}>{doc.title[lang]}</h1>
          {!acc.full && doc.subtitle && <p className="t-muted" style={{ textAlign: 'center' }}>{doc.subtitle[lang]}</p>}
          <GameHub sets={sets} compact />
          {acc.full ? (
            hasSheet(doc) && <p style={{ textAlign: 'center', marginTop: 24 }}><Link className="mu-btn" href={`/sheet/${doc.id}${q}`}>{L('Вправи з перевіркою', 'Упражнения с проверкой')}</Link></p>
          ) : product && (
            <div className="sheet-lock" style={{ maxWidth: 760, marginInline: 'auto' }}>
              <b>{L(`Це перша порція. У повному матеріалі наборів для ігор: ${total}, а ще файл для друку.`, `Это первая порция. В полном материале наборов для игр: ${total}, а ещё файл для печати.`)}</b>
              <Link className="mu-btn mu-btn--lime" href={`/shop/${product.id}`}>{L(`Повний матеріал, ${product.price} ₴`, `Полный материал, ${product.price} ₴`)}</Link>
              <small className="t-muted">{L('Уже маєш матеріал? Відкрий гру за QR-кодом зі свого файлу.', 'Уже есть материал? Открой игру по QR-коду из своего файла.')}</small>
            </div>
          )}
        </div>
      </div>
      <SiteFooter note={false} />
    </>
  );
}
