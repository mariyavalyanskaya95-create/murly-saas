import { hasGames } from '@/lib/practice-doc';
import { hasSheet } from '@/lib/sheet';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getDoc } from '@/lib/printables';
import { getProduct } from '@/lib/shop';
import { getJar, jarLink, getPayDetails, orderByToken, orderCode } from '@/lib/shop-server';
import { monoReady } from '@/lib/mono';
import PaidTrack from '@/components/shop/PaidTrack';
import PayBox from '@/components/shop/PayBox';
import { tr } from '@/lib/i18n-server';
import { PAID_IDS, PAID_SET } from '@/lib/mock/ids';
import { MockStart } from '@/components/mock/MockProgress';
import { auth } from '@clerk/nextjs/server';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Murly', robots: { index: false, follow: false } };

export default async function GetPage(props: { params: Promise<{ token: string }> }) {
  const params = await props.params;
  const t = tr();
  const o = await orderByToken(params.token).catch(() => null);
  const p = o && getProduct(o.product);
  const paid = Boolean(o && ['paid', 'sent'].includes(o.status));
  const details = o && !paid ? await getPayDetails().catch(() => '') : '';
  const pay = o && details ? jarLink(await getJar(), o.amount, orderCode(o.id)) : '';
  // подарунки (0 ₴) і старі замовлення рекламі не рахуємо
  const fresh = Boolean(paid && o!.amount > 0 && o!.paid_at && Date.now() - Date.parse(o!.paid_at) < 7 * 864e5);
  const lang = t.lang === 'ru' ? 'ru' : 'uk';
  const nmt = paid && p!.id.startsWith('nmt');
  const guest = nmt && !(await auth().catch(() => ({ userId: null }))).userId;
  return (
    <>
      <SiteNav />
      {fresh && <PaidTrack code={orderCode(o!.id)} product={o!.product} amount={o!.amount} />}
      <section className="mu-section">
        <div className="mu-container shop-get">
          {!o || !p ? (
            <h1>{t({ uk: 'Посилання не знайдено', ru: 'Ссылка не найдена', en: 'Link not found' })}</h1>
          ) : !paid ? (
            <>
              <h1>{t(p.name)}</h1>
              <p>{t({ uk: 'Оплату ще не підтверджено. Щойно вона пройде, матеріали з’являться тут і прийдуть на пошту.', ru: 'Оплата ещё не подтверждена. Как только она пройдёт, материалы появятся здесь и придут на почту.', en: 'Payment is not confirmed yet. As soon as it is, the materials will appear here and in your inbox.' })}</p>
              {details && <PayBox claimed={o.status === 'claimed'} pay={pay} details={details} amount={o.amount} code={orderCode(o.id)} token={o.token} auto={monoReady()} />}
            </>
          ) : (
            <>
              <h1>{t(p.name)}</h1>
              <p className="t-muted">{t({ uk: 'Відкрий файл і натисни «Друк або PDF». Посилання діє завжди.', ru: 'Открой файл и нажми «Печать или PDF». Ссылка действует всегда.', en: 'Open a file and press “Print or PDF”. The link never expires.' })}</p>
              <ul className="shop-docs">
                {p.docs.map((id) => getDoc(id)).filter(Boolean).map((d) => (
                  <li key={d!.id}>
                    <div><b>{d!.title[lang]}</b>{d!.subtitle && <small>{d!.subtitle[lang]}</small>}</div>
                    <Link href={`/print/${d!.id}?t=${o.token}`} className="mu-btn mu-btn--lime t-btn-sm" target="_blank">{t({ uk: 'Відкрити', ru: 'Открыть', en: 'Open' })}</Link>
                    {hasSheet(d!) && <Link href={`/sheet/${d!.id}?t=${o.token}&lang=${lang}`} className="mu-btn t-btn-sm" target="_blank">{t({ uk: 'Вправи', ru: 'Упражнения', en: 'Exercises' })}</Link>}
                    {hasGames(d!) && <Link href={`/sheet/${d!.id}/games?t=${o.token}&lang=${lang}`} className="mu-btn t-btn-sm" target="_blank">{t({ uk: 'Грати', ru: 'Играть', en: 'Play' })}</Link>}
                  </li>
                ))}
              </ul>
              {p.id === PAID_SET && (
                <div className="get-next">
                  <h2>{t({ uk: 'Твої закриті пробні НМТ', ru: 'Твои закрытые пробные НМТ', en: 'Your closed mock tests' })}</h2>
                  <p>{t({ uk: 'Цих тестів немає у вільному доступі. Реєстрація не потрібна, нові варіанти з’являтимуться тут само.', ru: 'Этих тестов нет в открытом доступе. Регистрация не нужна, новые варианты будут появляться здесь же.', en: 'These tests are not on the free pages. No sign-up needed, and new ones will appear right here.' })}</p>
                  <div className="nb-mock__go">{PAID_IDS.map((id, i) => <a key={id} href={`/api/nmt-access?t=${o.token}&to=${id}`} className={i ? 'mu-btn' : 'mu-btn mu-btn--lime'}>{t({ uk: `Варіант ${id}`, ru: `Вариант ${id}`, en: `Test ${id}` })}</a>)}</div>
                </div>
              )}
              {nmt && (
                <div className="get-next">
                  <h2>{t({ uk: 'Почни з безкоштовного пробного НМТ', ru: 'Начни с бесплатного пробного НМТ', en: 'Start with a free mock NMT' })}</h2>
                  <p>{t({ uk: 'Пройди один тест зараз і побачиш, які теми підтягнути першими. Сайт запам’ятає, де ти зупинився.', ru: 'Пройди один тест сейчас и увидишь, какие темы подтянуть первыми. Сайт запомнит, где ты остановился.', en: 'Take one test now to see which topics to fix first. The site remembers where you stopped.' })}</p>
                  <div className="nb-mock__go"><MockStart className="mu-btn mu-btn--lime" />{guest && <Link href="/sign-up?role=student&track=nmt&redirect_url=%2Fnmt%2Fmock%2F1" className="mu-btn">{t({ uk: 'Створити кабінет', ru: 'Создать кабинет', en: 'Create an account' })}</Link>}</div>
                  {guest && <small className="nb-note">{t({ uk: 'У кабінеті зберігаються результати всіх твоїх тестів.', ru: 'В кабинете сохраняются результаты всех твоих тестов.', en: 'Your account keeps the results of all your tests.' })}</small>}
                </div>
              )}
            </>
          )}
        </div>
      </section>
      <SiteFooter note={false} />
    </>
  );
}
