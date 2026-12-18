import Link from 'next/link';
import type { Metadata } from 'next';
import Icon from './Icon';
import Stickers from './Stickers';
import SiteNav from './SiteNav';
import SiteFooter from './SiteFooter';
import QuizGame from './games/QuizGame';
import { GRAMMAR, getTopic } from '@/lib/grammar';
import { tr } from '@/lib/i18n-server';
import { localizeGrammar } from '@/lib/content/grammar';
import { drillForGrammar } from '@/lib/drills';
import { alt } from '@/lib/seo';
import SeoGuide from './SeoGuide';
import { guideFor } from '@/lib/seo-guides';
import ShopPromo, { promoFor } from '@/components/shop/ShopPromo';
import { VerbLinks, LinkChips } from '@/components/seo/LinkChips';

const low = (x: string) => (/^[A-Z]{2}/.test(x) ? x : x.charAt(0).toLowerCase() + x.slice(1));

export function topicMetadata(slug: string): Metadata {
  const L = tr();
  const t = localizeGrammar(getTopic(slug)!, L.lang);
  return {
    // назва рідною мовою в заголовку: так шукають («степени сравнения в английском»)
    title: L({ uk: `${t.title}: ${low(t.uk)} в англійській, правило і вправи | Murly`, ru: `${t.title}: ${low(t.uk)} в английском, правило и упражнения | Murly`, en: `${t.title}: rules, examples and exercises | Murly` }),
    description: L({
      uk: `${t.uk} в англійській простими словами: формула, коли вживати, приклади з перекладом, як правильно, лайфхак і квіз.`,
      ru: `${t.uk} (${t.title}) в английском простыми словами: формула, когда употреблять, примеры с переводом, как правильно, лайфхак и квиз.`,
      en: `${t.title} in English made simple: the formula, when to use it, examples with translations, a pro tip and a quiz.`,
    }),
    alternates: alt(`/grammar/${t.slug}`),
  };
}

export default function GrammarTopicPage({ slug }: { slug: string }) {
  const t = localizeGrammar(getTopic(slug)!, tr().lang);
  const idx = GRAMMAR.findIndex((g) => g.slug === slug);
  const prev = GRAMMAR[idx - 1];
  const next = GRAMMAR[idx + 1];
  const L = tr();
  const drill = drillForGrammar(slug);

  return (
    <>
      <SiteNav />
      <section className="mu-page-hero" style={{ paddingBottom: 24 }} data-stickers="4">
        <div className="mu-container">
          <h1>{t.title}<em>.</em></h1>
          <p>{t.lead}</p>
          <a href="#quiz" className="mu-btn mu-btn--lime mu-btn--lg">
            {L({ uk: 'Одразу до квізу', ru: 'Сразу к квизу', en: 'Skip to the quiz' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span>
          </a>
        </div>
      </section>

      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container gr">
          <h2 className="gr-h"><Icon id="e-pencil" />{L({ uk: 'Формула', ru: 'Формула', en: 'Formula' })}</h2>
          <div className="gr-formula">
            {t.formula.map((f) => (
              <div key={f.sign} className={`gr-formula__row gr--${t.color}`}>
                <span className="gr-sign">{f.sign}</span>
                <span className="gr-formula__text">{f.text}</span>
                <span className="gr-formula__ex">{f.example}</span>
              </div>
            ))}
          </div>

          <h2 className="gr-h"><Icon id="d-bulb" />{L({ uk: 'Коли вживаємо', ru: 'Когда употребляем', en: 'When we use it' })}</h2>
          <div className="gr-uses">
            {t.uses.map((u) => (
              <div key={u.title} className="gr-use">
                <div className="gr-use__title">{u.title}</div>
                <div className="gr-use__ex">{u.example}</div>
                <div className="gr-use__uk">{u.uk}</div>
              </div>
            ))}
          </div>

          {t.markers && (
            <>
              <h2 className="gr-h"><Icon id="d-seo" />{L({ uk: 'Слова-маркери', ru: 'Слова-маркеры', en: 'Signal words' })}</h2>
              <div className="gr-markers">{t.markers.map((m) => <span key={m} className="g-chip">{m}</span>)}</div>
            </>
          )}

          <h2 className="gr-h"><Icon id="d-spark" />{L({ uk: 'Як правильно', ru: 'Как правильно', en: 'Say it right' })}</h2>
          <div className="gr-mistakes">
            {t.mistakes.map((m) => (
              <div key={m.right} className="gr-mistake">
                <span className="gr-right">{m.right}</span>
                <span className="gr-note">{m.note}</span>
              </div>
            ))}
          </div>

          <div className="gr-tip">
            <Icon id="c-cat-glass" className="mu-ic gr-tip__ic" />
            <div><b>{L({ uk: 'Лайфхак', ru: 'Лайфхак', en: 'Pro tip' })}</b><p>{t.tip}</p></div>
          </div>
        </div>
      </section>

      <section className="mu-section" id="quiz" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          <h2 className="gr-h gr-h--center"><Icon id="e-trophy" />{L({ uk: 'Перевір себе', ru: 'Проверь себя', en: 'Test yourself' })}</h2>
          <div className="g-stage gr-quiz">
            <div className="g-stage__prompt">{L({ uk: 'Обери правильний варіант', ru: 'Выбери правильный вариант', en: 'Choose the right answer' })}</div>
            <QuizGame items={t.quiz} ordered />
          </div>
          {drill && (
            <div className="gr-trainer-cta">
              <Link href={`/grammar/trainer/${drill.slug}`} className="mu-btn mu-btn--lime mu-btn--lg">{L({ uk: 'Тренажер: ще 100 завдань', ru: 'Тренажёр: ещё 100 заданий', en: 'Trainer: 100 more tasks' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span></Link>
            </div>
          )}
        </div>
      </section>

      {(() => { const g = guideFor(`grammar:${slug}`, L.lang); return g ? <section className="mu-section" style={{ paddingTop: 0 }}><div className="mu-container" style={{ maxWidth: 820 }}><SeoGuide g={g} lang={L.lang} /></div></section> : null; })()}
      <ShopPromo id={promoFor('grammar', slug)} />

      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container gr-pager">
          {prev ? <Link href={`/grammar/${prev.slug}`} className="mu-btn">← {prev.title}</Link> : <span />}
          <Link href="/grammar" className="mu-btn">{L({ uk: 'Усі теми', ru: 'Все темы', en: 'All topics' })}</Link>
          {next ? <Link href={`/grammar/${next.slug}`} className="mu-btn mu-btn--lime">{next.title} →</Link> : <span />}
        </div>
      </section>

      <VerbLinks seed={`g:${slug}`} />
      <SiteFooter />
      <Stickers />
    </>
  );
}
