// Посадкова сторінка набору «Усе для НМТ»: справжні сторінки матеріалів, склад, ціна і форма
import Link from 'next/link';
import Icon from '../Icon';
import BuyForm from './BuyForm';
import BuyBar from './BuyBar';
import TryTasks from './TryTasks';
import { PRODUCTS, type Product } from '@/lib/shop';
import { tr } from '@/lib/i18n-server';

const PARTS = ['nmt-checklist', 'nmt-phrases', 'nmt-phrasal', 'words-100', 'grammar-a1b1', 'tenses', 'verbs-30', 'phrasal-60', 'writing'];
const PAGES = [
  { k: 'phrasal', h: 646, uk: '50 фразових дієслів', ru: '50 фразовых глаголов', en: '50 phrasal verbs' },
  { k: 'plan', h: 646, uk: 'План на 8 тижнів', ru: 'План на 8 недель', en: '8-week plan' },
  { k: 'strategy', h: 646, uk: 'Стратегії і слова-сигнали', ru: 'Стратегии и слова-сигналы', en: 'Strategies and signal words' },
  { k: 'words', h: 646, uk: '100 важливих слів', ru: '100 важных слов', en: '100 key words' },
  { k: 'tenses', h: 646, uk: '12 часів', ru: '12 времён', en: '12 tenses' },
  { k: 'phrases', h: 646, uk: '40 фраз', ru: '40 фраз', en: '40 phrases' },
];

export default function NmtBundle({ p }: { p: Product }) {
  const t = tr();
  const l = t.lang === 'ru' ? 'ru' : 'uk';
  const parts = PARTS.map((id) => PRODUCTS.find((x) => x.id === id)!).filter(Boolean);
  const start = PRODUCTS.find((x) => x.id === 'nmt-start');
  const save = (p.old ?? p.price) - p.price;
  const cta = t({ uk: `Забрати набір за ${p.price} ₴`, ru: `Забрать набор за ${p.price} ₴`, en: `Get the set for ${p.price} ₴` });
  return (
    <>
      <section className="mu-page-hero nb-hero">
        <div className="mu-container nb-hero__in">
          <div className="nb-hero__txt">
            <Link href="/shop" className="t-back">← {t({ uk: 'Усі матеріали', ru: 'Все материалы', en: 'All materials' })}</Link>
            <h1>{t({ uk: 'Усе для НМТ з англійської', ru: 'Всё для НМТ по английскому', en: 'Everything for the NMT in English' })}</h1>
            <p className="nb-lead">{t({ uk: 'Один набір замість десятка вкладок: план на 8 тижнів, граматика, слова, фрази і вправи з ключами.', ru: 'Один набор вместо десятка вкладок: план на 8 недель, грамматика, слова, фразы и упражнения с ключами.', en: 'One set instead of a dozen tabs: an 8-week plan, grammar, words, phrases and exercises with keys.' })}</p>
            <ul className="nb-nums">
              <li><b>9</b>{t({ uk: 'матеріалів', ru: 'материалов', en: 'materials' })}</li>
              <li><b>850+</b>{t({ uk: 'завдань з ключами', ru: 'заданий с ключами', en: 'tasks with keys' })}</li>
              <li><b>300</b>{t({ uk: 'карток', ru: 'карточек', en: 'flashcards' })}</li>
            </ul>
            <p className="nb-price"><b>{p.price} ₴</b><span>{t({ uk: `окремо ${p.old} ₴, економія ${save} ₴`, ru: `по отдельности ${p.old} ₴, экономия ${save} ₴`, en: `${p.old} ₴ separately, you save ${save} ₴` })}</span></p>
            <a id="shop-top-cta" href="#buy" className="mu-btn mu-btn--lime nb-cta">{cta}</a>
            <small className="nb-note">{t({ uk: 'Один платіж, без підписки. Файли прийдуть на пошту.', ru: 'Один платёж, без подписки. Файлы придут на почту.', en: 'One payment, no subscription. Files come by email.' })}</small>
          </div>
          <div className="nb-stack" aria-hidden="true">
            {['words', 'plan', 'phrasal'].map((k) => <img key={k} src={`/img/nmt/${k}-${l}.webp`} width={560} height={646} alt="" />)}
          </div>
        </div>
      </section>
      <section className="mu-section nb-sec">
        <div className="mu-container">
          <h2>{t({ uk: 'Справжні сторінки з набору', ru: 'Настоящие страницы из набора', en: 'Real pages from the set' })}</h2>
          <div className="nb-pages" tabIndex={0} role="region" aria-label={t({ uk: 'Приклади сторінок', ru: 'Примеры страниц', en: 'Sample pages' })}>
            {PAGES.map((x) => (
              <figure key={x.k}><img src={`/img/nmt/${x.k}-${l}.webp`} width={560} height={x.h} loading="lazy" alt={t(x)} /><figcaption>{t(x)}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>
      <section className="mu-section nb-sec">
        <div className="mu-container shop-body">
          <h2>{t({ uk: 'Спробуй 4 завдання', ru: 'Попробуй 4 задания', en: 'Try 4 tasks' })}</h2>
          <TryTasks cta={cta} />
        </div>
      </section>
      <section className="mu-section nb-sec">
        <div className="mu-container shop-body">
          <h2>{t({ uk: 'Що всередині', ru: 'Что внутри', en: 'What’s inside' })}</h2>
          <ul className="nb-parts">
            {parts.map((x) => (
              <li key={x.id}><Icon id={x.icon} /><div><b><Link href={`/shop/${x.id}`}>{t(x.name)}</Link>{x.id === 'writing' && <em>{t({ uk: 'бонус', ru: 'бонус', en: 'bonus' })}</em>}</b><small>{x.id === 'writing' ? t({ uk: 'На НМТ окремого завдання на письмо немає, шаблони згодяться для школи', ru: 'На НМТ отдельного задания на письмо нет, шаблоны пригодятся для школы', en: 'The NMT has no writing task, the templates are for school' }) : t(x.text)}</small></div><span className="nb-parts__p">{x.price} ₴</span></li>
            ))}
          </ul>
          <p className="nb-single">{t({ uk: 'Потрібна одна тема? Кожен чек-лист можна купити окремо, натисни на назву.', ru: 'Нужна одна тема? Каждый чек-лист можно купить отдельно, нажми на название.', en: 'Need just one topic? Every checklist is sold separately, tap its name.' })}</p>
          <p className="shop-qr"><Icon id="d-spark" />{t({ uk: 'У матеріалах є QR-коди: наводиш камеру і тренуєш ту саму тему на телефоні. Вправи перевіряються самі, а слова стають іграми.', ru: 'В материалах есть QR-коды: наводишь камеру и тренируешь ту же тему на телефоне. Упражнения проверяются сами, а слова становятся играми.', en: 'The materials have QR codes: point your camera and practise the same topic on your phone. Exercises check themselves and words turn into games.' })}</p>
          <p className="shop-try"><Link href={`/sheet/nmt-phrasal/games?lang=${l}`} className="mu-btn">{t({ uk: 'Спробувати гру з набору', ru: 'Попробовать игру из набора', en: 'Try a game from the set' })}</Link></p>
          <h2>{t({ uk: 'Обери свій варіант', ru: 'Выбери свой вариант', en: 'Choose your option' })}</h2>
          <div className="nb-opts">
            <Link href="/shop#nmt" className="nb-opt"><b>{t({ uk: 'Один чек-лист', ru: 'Один чек-лист', en: 'One checklist' })}</b><span className="nb-opt__p">{t({ uk: 'від 85 ₴', ru: 'от 85 ₴', en: 'from 85 ₴' })}</span><small>{t({ uk: 'Підтягнути одну тему: слова, часи або фразові дієслова', ru: 'Подтянуть одну тему: слова, времена или фразовые глаголы', en: 'Fix one topic: words, tenses or phrasal verbs' })}</small></Link>
            {start && <Link href={`/shop/${start.id}`} className="nb-opt"><b>{t(start.name)}</b><span className="nb-opt__p">{start.price} ₴</span><small>{t({ uk: 'План, стратегії, 100 слів і неправильні дієслова', ru: 'План, стратегии, 100 слов и неправильные глаголы', en: 'Plan, strategies, 100 words and irregular verbs' })}</small></Link>}
            <a href="#buy" className="nb-opt is-main"><b>{t(p.name)}</b><span className="nb-opt__p">{p.price} ₴</span><small>{t({ uk: 'Усі 9 матеріалів: ще граматика, часи, фрази і фразові дієслова', ru: 'Все 9 материалов: ещё грамматика, времена, фразы и фразовые глаголы', en: 'All 9 materials: plus grammar, tenses, phrases and phrasal verbs' })}</small></a>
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
