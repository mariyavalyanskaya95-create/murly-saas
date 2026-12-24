// Посадкова сторінка набору: справжні сторінки матеріалів, проба завдань, склад, ціна і форма. Тексти кожного набору в lib/bundles.ts
import Link from 'next/link';
import Icon from '../Icon';
import BuyForm from './BuyForm';
import BuyBar from './BuyBar';
import TryTasks from './TryTasks';
import HowItWorks from './HowItWorks';
import MockBlock from './MockBlock';
import { PAID_IDS } from '@/lib/mock/ids';
import { PRODUCTS, offPct, type Product } from '@/lib/shop';
import type { Bundle } from '@/lib/bundles';
import { tr } from '@/lib/i18n-server';

export default function BundleLanding({ p, b }: { p: Product; b: Bundle }) {
  const t = tr();
  const l = t.lang === 'ru' ? 'ru' : 'uk';
  const parts = b.parts.map((id) => PRODUCTS.find((x) => x.id === id)!).filter(Boolean);
  const mid = b.mid && PRODUCTS.find((x) => x.id === b.mid!.id);
  const from = Math.min(...parts.map((x) => x.price));
  const save = (p.old ?? p.price) - p.price;
  const cta = t({ uk: `Забрати набір за ${p.price} ₴`, ru: `Забрать набор за ${p.price} ₴`, en: `Get the set for ${p.price} ₴` });
  return (
    <>
      <section className="mu-page-hero nb-hero">
        <div className="mu-container nb-hero__in">
          <div className="nb-hero__txt">
            <Link href="/shop" className="t-back">← {t({ uk: 'Усі матеріали', ru: 'Все материалы', en: 'All materials' })}</Link>
            <h1>{t(b.h1)}</h1>
            <p className="nb-lead">{t(b.lead)}</p>
            <ul className="nb-nums">
              {b.nums.map((x) => <li key={x.n + x.t.uk}><b>{x.n}</b>{t(x.t)}</li>)}
            </ul>
            <p className="nb-price"><b>{p.price} ₴</b>{p.old && <s>{p.old} ₴</s>}{p.old && <em className="nb-off">−{offPct(p)}%</em>}<span>{t({ uk: `Окремо ці матеріали коштують ${p.old} ₴. У наборі економиш ${save} ₴`, ru: `По отдельности эти материалы стоят ${p.old} ₴. В наборе экономишь ${save} ₴`, en: `Bought separately, these cost ${p.old} ₴. The set saves you ${save} ₴` })}</span></p>
            <a id="shop-top-cta" href="#buy" className="mu-btn mu-btn--lime nb-cta">{cta}</a>
            <small className="nb-note">{t({ uk: 'Один платіж, без підписки. Файли прийдуть на пошту.', ru: 'Один платёж, без подписки. Файлы придут на почту.', en: 'One payment, no subscription. Files come by email.' })}</small>
          </div>
          <div className="nb-stack" aria-hidden="true">
            {b.stack.map((k) => <img key={k} src={`/img/nmt/${k}-${l}.webp`} width={560} height={646} alt="" />)}
          </div>
        </div>
      </section>
      <section className="mu-section nb-sec">
        <div className="mu-container shop-body"><HowItWorks product={p.id} /></div>
      </section>
      <section className="mu-section nb-sec">
        <div className="mu-container">
          <h2>{t({ uk: 'Справжні сторінки з набору', ru: 'Настоящие страницы из набора', en: 'Real pages from the set' })}</h2>
          <div className="nb-pages" tabIndex={0} role="region" aria-label={t({ uk: 'Приклади сторінок', ru: 'Примеры страниц', en: 'Sample pages' })}>
            {b.pages.map((x) => (
              <figure key={x.k}><img src={`/img/nmt/${x.k}-${l}.webp`} width={560} height={646} loading="lazy" alt={t(x.t)} /><figcaption>{t(x.t)}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>
      {b.tasks && (
      <section className="mu-section nb-sec">
        <div className="mu-container shop-body">
          <h2>{t({ uk: 'Спробуй 4 завдання', ru: 'Попробуй 4 задания', en: 'Try 4 tasks' })}</h2>
          <TryTasks cta={cta} tasks={b.tasks} more={b.more!} />
        </div>
      </section>
      )}
      {p.id === 'nmt-all' && <MockBlock cta={cta} />}
      <section className="mu-section nb-sec">
        <div className="mu-container shop-body">
          <h2>{t({ uk: 'Що всередині', ru: 'Что внутри', en: 'What’s inside' })}</h2>
          <ul className="nb-parts">
            {parts.map((x) => (
              <li key={x.id}><Icon id={x.icon} /><div><b><Link href={`/shop/${x.id}`}>{t(x.name)}</Link>{b.bonus?.id === x.id && <em>{t({ uk: 'бонус', ru: 'бонус', en: 'bonus' })}</em>}</b><small>{b.bonus?.id === x.id ? t(b.bonus.t) : t(x.text)}</small></div><span className="nb-parts__p">{x.price} ₴</span></li>
            ))}
            {p.id === 'nmt-all' && <li><Icon id="e-trophy" /><div><b>{t({ uk: `${PAID_IDS.length} закритих пробних НМТ`, ru: `${PAID_IDS.length} закрытых пробных НМТ`, en: `${PAID_IDS.length} closed mock NMT tests` })}<em>{t({ uk: 'лише в наборі', ru: 'только в наборе', en: 'set only' })}</em></b><small>{t({ uk: 'По 32 завдання, з підказками, таймером, поясненнями і PDF для друку', ru: 'По 32 задания, с подсказками, таймером, объяснениями и PDF для печати', en: '32 questions each, with hints, a timer, explanations and a printable PDF' })}</small></div></li>}
          </ul>
          <p className="nb-single">{t({ uk: 'Потрібна одна тема? Кожен чек-лист можна купити окремо, натисни на назву.', ru: 'Нужна одна тема? Каждый чек-лист можно купить отдельно, нажми на название.', en: 'Need just one topic? Every checklist is sold separately, tap its name.' })}</p>
          <p className="shop-qr"><Icon id="d-spark" />{t({ uk: 'У матеріалах є QR-коди: наводиш камеру і тренуєш ту саму тему на телефоні. Вправи перевіряються самі, а слова стають іграми.', ru: 'В материалах есть QR-коды: наводишь камеру и тренируешь ту же тему на телефоне. Упражнения проверяются сами, а слова становятся играми.', en: 'The materials have QR codes: point your camera and practise the same topic on your phone. Exercises check themselves and words turn into games.' })}</p>
          <p className="shop-try"><Link href={`/sheet/${b.game}/games?lang=${l}`} className="mu-btn">{t({ uk: 'Спробувати гру з набору', ru: 'Попробовать игру из набора', en: 'Try a game from the set' })}</Link></p>
          <h2>{t({ uk: 'Обери свій варіант', ru: 'Выбери свой вариант', en: 'Choose your option' })}</h2>
          <div className={mid ? 'nb-opts' : 'nb-opts nb-opts--2'}>
            <Link href={`/shop#${b.anchor}`} className="nb-opt"><b>{t({ uk: 'Один матеріал', ru: 'Один материал', en: 'One item' })}</b><span className="nb-opt__p">{t({ uk: `від ${from} ₴`, ru: `от ${from} ₴`, en: `from ${from} ₴` })}</span><small>{t(b.one)}</small></Link>
            {mid && <Link href={`/shop/${mid.id}`} className="nb-opt"><b>{t(mid.name)}</b><span className="nb-opt__p">{mid.price} ₴</span><small>{t(b.mid!.t)}</small></Link>}
            <a href="#buy" className="nb-opt is-main"><b>{t(p.name)}</b><span className="nb-opt__p">{p.price} ₴ {p.old && <s>{p.old} ₴</s>}</span><small>{t(b.all)}</small></a>
          </div>
          <div id="buy" className="nb-buy">
            <h2>{t({ uk: `Увесь набір за ${p.price} ₴`, ru: `Весь набор за ${p.price} ₴`, en: `The whole set for ${p.price} ₴` })}</h2>
            <ol className="nb-how">
              <li>{t({ uk: 'Впиши пошту', ru: 'Впиши почту', en: 'Enter your email' })}</li>
              <li>{t({ uk: 'Оплати карткою, Apple Pay або Google Pay', ru: 'Оплати картой, Apple Pay или Google Pay', en: 'Pay by card, Apple Pay or Google Pay' })}</li>
              <li>{t({ uk: 'Відкрий матеріали тут або в листі', ru: 'Открой материалы здесь или в письме', en: 'Open the materials here or in the email' })}</li>
            </ol>
            <BuyForm product={p.id} price={p.price} />
          </div>
        </div>
      </section>
      <BuyBar id={p.id} price={p.price} old={p.old} label={t({ uk: 'Забрати набір', ru: 'Забрать набор', en: 'Get the set' })} />
    </>
  );
}
