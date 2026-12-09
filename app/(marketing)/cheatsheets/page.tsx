import Link from 'next/link';
import type { Metadata } from 'next';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { tr } from '@/lib/i18n-server';
import { fitMeta } from '@/lib/seo-text';
import { cat, COMPOUNDS, LEVELS_UP, TENSES } from '@/lib/cheatsheets';

export function generateMetadata(): Metadata {
  const t = tr();
  return fitMeta({
    title: t({ uk: 'Шпаргалки з англійської з котиками: 12 часів і не тільки | Murly', ru: 'Шпаргалки по английскому с котиками: 12 времён и не только | Murly', en: 'English cheat sheets with cats: 12 tenses and more | Murly' }),
    description: t({ uk: '12 часів англійської з котиками, слова-конструктори і як говорити як C1 замість A1. Смішно, коротко і запам’ятовується.', ru: '12 времён английского с котиками, слова-конструкторы и как говорить как C1 вместо A1. Смешно, коротко и запоминается.', en: 'The 12 English tenses with cats, compound words and how to sound C1 instead of A1. Short, funny and memorable.' }),
    alternates: { canonical: 'https://murly.com.ua/cheatsheets' },
  });
}

export default function CheatsheetsPage() {
  const t = tr();
  const credit = t({ uk: 'Фото котиків: Unsplash', ru: 'Фото котиков: Unsplash', en: 'Cat photos: Unsplash' });
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero cs-hero">
        <div className="mu-container">
          <h1>{t({ uk: 'Шпаргалки', ru: 'Шпаргалки', en: 'Cheat sheets' })} <em>{t({ uk: 'з котиками', ru: 'с котиками', en: 'with cats' })}</em></h1>
          <p>{t({ uk: 'Граматика й слова, які запам’ятовуються з першого разу. Бо котики.', ru: 'Грамматика и слова, которые запоминаются с первого раза. Потому что котики.', en: 'Grammar and words that stick the first time. Because cats.' })}</p>
          <nav className="cs-nav" aria-label={t({ uk: 'Шпаргалки', ru: 'Шпаргалки', en: 'Cheat sheets' })}>
            <a href="#tenses">{t({ uk: '12 часів', ru: '12 времён', en: '12 tenses' })}</a>
            <a href="#words">{t({ uk: 'Слова-конструктори', ru: 'Слова-конструкторы', en: 'Compound words' })}</a>
            <a href="#levels">A1 → C1</a>
          </nav>
        </div>
      </section>

      <section className="mu-section cs-sec" id="tenses">
        <div className="mu-container">
          <h2 className="cs-h">{t({ uk: '12 часів англійської з котами', ru: '12 времён английского с котами', en: 'The 12 English tenses, explained by cats' })}</h2>
          <div className="cs-grid">
            {TENSES.map((x, i) => (
              <article key={x.name} className="cs-tense">
                <span className="cs-tense__n">{i + 1}/12</span>
                <h3>{x.name}</h3>
                <p className="cs-tense__sense">{t(x.sense)}</p>
                <code className="cs-tense__f">{x.formula}</code>
                <p className="cs-tense__en">{x.en}</p>
                {t(x.tr) && <p className="cs-tense__tr">{t(x.tr)}</p>}
                <p className="cs-tense__joke">{t(x.joke)}</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="cs-sticker" src={cat(x.photo, 360)} alt="" loading="lazy" decoding="async" width={180} height={180} />
                {x.link && <Link href={x.link} className="cs-more">{t({ uk: 'Детальніше', ru: 'Подробнее', en: 'Learn more' })}</Link>}
              </article>
            ))}
          </div>
          <div className="cs-tip">
            <b>{t({ uk: 'Як швидко вибрати час', ru: 'Как быстро выбрать время', en: 'Picking a tense fast' })}</b>
            <ol>
              <li>{t({ uk: 'Коли? Зараз, раніше чи потім: це Present, Past або Future.', ru: 'Когда? Сейчас, раньше или потом: это Present, Past или Future.', en: 'When? Now, before or later: Present, Past or Future.' })}</li>
              <li>{t({ uk: 'Просто факт? Simple. У процесі? Continuous.', ru: 'Просто факт? Simple. В процессе? Continuous.', en: 'Just a fact? Simple. In progress? Continuous.' })}</li>
              <li>{t({ uk: 'Важливий результат до моменту? Perfect. Довго тривало до моменту? Perfect Continuous.', ru: 'Важен результат к моменту? Perfect. Долго длилось до момента? Perfect Continuous.', en: 'Result by a moment? Perfect. Lasting up to a moment? Perfect Continuous.' })}</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="mu-section cs-sec cs-sec--paper" id="words">
        <div className="mu-container">
          <h2 className="cs-h">{t({ uk: 'Слова-конструктори', ru: 'Слова-конструкторы', en: 'Compound words' })}</h2>
          <p className="cs-lead">{t({ uk: 'Два слова разом дають третє. Іноді логічно, іноді як вийде.', ru: 'Два слова вместе дают третье. Иногда логично, иногда как получится.', en: 'Two words make a third. Sometimes it makes sense, sometimes not.' })}</p>
          <div className="cs-grid cs-grid--words">
            {COMPOUNDS.map((x) => (
              <article key={x.word} className="cs-word">
                <div className="cs-word__parts">
                  <span><b>{x.a}</b>{t(x.ta) && <i>{t(x.ta)}</i>}</span>
                  <span className="cs-plus" aria-hidden="true">+</span>
                  <span><b>{x.b}</b>{t(x.tb) && <i>{t(x.tb)}</i>}</span>
                </div>
                <div className="cs-word__res"><b>{x.word}</b>{t(x.tw) && <i>{t(x.tw)}</i>}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mu-section cs-sec" id="levels">
        <div className="mu-container">
          <h2 className="cs-h">{t({ uk: 'Говори як C1, а не як A1', ru: 'Говори как C1, а не как A1', en: 'Sound C1, not A1' })}</h2>
          <p className="cs-lead">{t({ uk: 'Ті самі думки, але звучиш так, ніби англійська рідна.', ru: 'Те же мысли, но звучишь так, будто английский родной.', en: 'Same ideas, but you sound like a native.' })}</p>
          <div className="cs-grid">
            {LEVELS_UP.map((x) => (
              <article key={x.c1} className="cs-lvl">
                <div className="cs-lvl__half">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cat(x.low, 240)} alt="" loading="lazy" decoding="async" width={110} height={110} />
                  <div><span className="cs-lvl__tag">A1</span><b>{x.a1}</b></div>
                </div>
                <div className="cs-lvl__half cs-lvl__half--c1">
                  <div><span className="cs-lvl__tag">C1</span><b>{x.c1}</b><i>{t(x.sense)}</i></div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cat(x.high, 240)} alt="" loading="lazy" decoding="async" width={110} height={110} />
                </div>
                <p className="cs-lvl__ex">{x.ex}</p>
              </article>
            ))}
          </div>
          <div className="cs-cta">
            <b>{t({ uk: 'Хочеш так говорити по-справжньому?', ru: 'Хочешь так говорить по-настоящему?', en: 'Want to actually talk like this?' })}</b>
            <div className="fd-row">
              <Link href="/feed" className="mu-btn mu-btn--lime">{t({ uk: 'Знайти вчителя', ru: 'Найти учителя', en: 'Find a teacher' })}</Link>
              <Link href="/grammar" className="mu-btn">{t({ uk: 'Уся граматика', ru: 'Вся грамматика', en: 'All grammar' })}</Link>
            </div>
          </div>
          <p className="cs-credit">{credit}</p>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
