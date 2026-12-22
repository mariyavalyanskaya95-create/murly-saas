import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GRAMMAR } from '@/lib/grammar';
import { drillForGrammar } from '@/lib/drills';
import { alt } from '@/lib/seo';
import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import Stickers from '@/components/Stickers';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import DrillTrainer from '@/components/DrillTrainer';
import DrillPlus from '@/components/DrillPlus';
import { DRILL_PLUS } from '@/lib/drills/plus';
import { DRILL_FUN, DRILLS, getDrill } from '@/lib/drills';
import { tr } from '@/lib/i18n-server';
import { localizeDrill } from '@/lib/content/drills';
import { guideFor } from '@/lib/seo-guides';
import SeoGuide from '@/components/SeoGuide';
import ShopPromo, { promoFor } from '@/components/shop/ShopPromo';
import { VerbLinks, LinkChips } from '@/components/seo/LinkChips';

export const dynamicParams = false;

// таблиці, де перший рядок: заголовки колонок
const HEAD_FIRST = new Set(['articles', 'future-forms', 'past-continuous', 'quantifiers', 'simple-vs-continuous', 'there-is-are']);
// довгий текст блоку «extra» ділимо на речення, а переліки через «;» на пункти списку
function extraParts(text: string): (string | string[])[] {
  const out: (string | string[])[] = [];
  for (const para of text.split(/\n+/)) {
    let cur = '';
    for (const sent of para.split(/(?<=[.!?])\s+(?=[A-ZА-ЯІЇЄҐ])/)) {
      const list = sent.match(/^([^:;]{1,40}:)\s*(.+;.+)$/);
      if (list) { if (cur) out.push(cur); out.push(list[1], list[2].split(/;\s*/)); cur = ''; continue; }
      // нове «гасло» на кшталт «V2: ...» або «Правильні дієслова: ...» починає новий абзац
      if (cur && /^[^.,]{1,30}:/.test(sent)) { out.push(cur); cur = sent; } else cur = cur ? `${cur} ${sent}` : sent;
    }
    if (cur) out.push(cur);
  }
  return out;
}

export function generateStaticParams() { return DRILLS.map((d) => ({ slug: d.slug })); }

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const L = tr();
  if (!getDrill(params.slug)) return {};
  const d = localizeDrill(getDrill(params.slug)!, L.lang);
  return {
    title: params.slug === 'comparatives' ? L({ uk: 'Ступені порівняння прикметників англійською: 100 вправ з відповідями', ru: 'Степени сравнения прилагательных в английском: 100 упражнений с ответами', en: 'Comparatives and superlatives: 100 exercises with answers | Murly' }) : params.slug === 'prepositions-place' ? L({ uk: 'Prepositions of place: прийменники місця, таблиця і вправи', ru: 'Prepositions of place: предлоги места, таблица и упражнения', en: 'In, on, under, next to, behind: prepositions of place | Murly' }) : pickTitle([
      L({ uk: `${d.title}: тренажер на 100 завдань | Murly`, ru: `${d.title}: тренажёр на 100 заданий | Murly`, en: `${d.title}: 100-task grammar trainer | Murly` }),
      L({ uk: `${d.title}: тренажер | Murly`, ru: `${d.title}: тренажёр | Murly`, en: `${d.title}: grammar trainer | Murly` }),
      L({ uk: `${d.title}: тренажер`, ru: `${d.title}: тренажёр`, en: `${d.title}: trainer` }),
    ]),
    description: params.slug === 'comparatives' ? L({ uk: 'Ступені порівняння прикметників в англійській: bigger, the biggest, more interesting, better. Коротке правило, головні пастки і 100 вправ онлайн з поясненням кожної відповіді.', ru: 'Степени сравнения прилагательных в английском: bigger, the biggest, more interesting, better. Короткое правило, главные ловушки и 100 упражнений онлайн с объяснением каждого ответа.', en: 'Comparatives and superlatives: bigger, the biggest, more interesting, better. Short rule, main traps and 100 online exercises with explanations.' }) : L({ uk: `${d.uk}: коротка теорія, головні пастки і 100 завдань з поясненням кожної відповіді.`, ru: `${d.title}: короткая теория, главные ловушки и 100 заданий с объяснением каждого ответа.`, en: `${d.title}: short theory, the main traps and 100 tasks with an explanation for every answer.` }),
    alternates: alt(`/grammar/trainer/${d.slug}`),
  };
}

export default async function DrillPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const L = tr();
  const d0 = getDrill(params.slug);
  if (!d0) notFound();
  const d = localizeDrill(d0, L.lang);
  // окрема сторінка правила з таблицями, якщо є (past-simple, present-perfect, passive...)
  const rule = GRAMMAR.find((g) => drillForGrammar(g.slug)?.slug === d0.slug);
  const idx = DRILLS.indexOf(d0);
  const prev = DRILLS[idx - 1];
  const next = DRILLS[idx + 1];
  const th = d.theory;
  const plus = DRILL_PLUS[d0.slug] ? localizeDrill(DRILL_PLUS[d0.slug], L.lang) : null;
  const fun = (DRILL_FUN as Record<string, typeof DRILL_FUN[string]>)[d0.slug] ? localizeDrill((DRILL_FUN as Record<string, typeof DRILL_FUN[string]>)[d0.slug], L.lang) : null;
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero" style={{ paddingBottom: 24 }} data-stickers="4">
        <div className="mu-container">
          <h1>{d.title}<em>.</em></h1>
          <p>{d.uk}. {d.lead}</p>
          <a href="#practice" className="mu-btn mu-btn--lime mu-btn--lg">{L({ uk: 'Одразу до завдань', ru: 'Сразу к заданиям', en: 'Skip to the tasks' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span></a>
          {rule && <Link href={`/grammar/${rule.slug}`} className="mu-btn mu-btn--lg" style={{ marginLeft: 10 }}>{L({ uk: 'Правило з таблицею', ru: 'Правило с таблицей', en: 'Rule with a table' })}</Link>}
        </div>
      </section>

      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container gr">
          {fun && (
            <div className="gr-fun">
              <div className="gr-fun__head"><Icon id="c-cat" /><b>{L({ uk: 'Посміхнись і запам’ятай', ru: 'Улыбнись и запомни', en: 'Smile and remember' })}: </b>{fun.title}</div>
              <div className="gr-fun__lines">{fun.lines.map((l, k) => <p key={k}><b>{l.who}:</b> {l.text}</p>)}</div>
              <p className="gr-fun__point"><Icon id="d-bulb" /> {fun.point}</p>
            </div>
          )}
          <h2 className="gr-h"><Icon id="d-bulb" />{L({ uk: 'Коли використовуємо', ru: 'Когда используем', en: 'When we use it' })}</h2>
          <div className="gr-uses">
            {th.when.map((u) => (
              <div key={u.title} className="gr-use"><div className="gr-use__title">{u.title}</div><div className="gr-use__ex">{u.example}</div><div className="gr-use__uk">{u.uk}</div></div>
            ))}
          </div>

          <h2 className="gr-h"><Icon id="e-pencil" />{L({ uk: 'Форми', ru: 'Формы', en: 'Forms' })}</h2>
          <div className="gr-formula">
            {th.forms.map((f, k) => (
              <div key={k} className={`gr-formula__row gr--${d.color === 'pink' ? 'tomato' : d.color}`}>
                <span className="gr-sign">{f.sign}</span><span className="gr-formula__text">{f.text}</span><span className="gr-formula__ex">{f.example}</span>
              </div>
            ))}
          </div>

          <h2 className="gr-h"><Icon id="d-lock" />{L({ uk: 'Головна пастка', ru: 'Главная ловушка', en: 'The main trap' })}</h2>
          <div className="gr-mistakes">
            {th.trap.map((m) => (
              <div key={m.title} className="gr-mistake">
                <b className="dr-trap__title">{m.title}</b>
                <span className="gr-right">{m.right}</span>
                <span className="gr-note">{m.text}</span>
              </div>
            ))}
          </div>

          {th.markers.length > 0 && (
            <>
              <h2 className="gr-h"><Icon id="d-seo" />{L({ uk: 'Маркери', ru: 'Маркеры', en: 'Signal words' })}</h2>
              <div className="gr-markers">{th.markers.map((m) => <span key={m} className="g-chip">{m}</span>)}</div>
            </>
          )}

          {th.extra && (
            <>
              <h2 className="gr-h"><Icon id="e-book" />{th.extra.title}</h2>
              <div className="dr-extra">
                {extraParts(th.extra.text).map((p, k) => (Array.isArray(p)
                  ? <ul key={k}>{p.map((li) => <li key={li}>{li}</li>)}</ul>
                  : <p key={k}>{(() => { const m = p.match(/^([^.,]{1,30}:)(.*)$/); return m && m[1].trim().split(/\s+/).length <= 3 ? <><b>{m[1]}</b>{m[2]}</> : p; })()}</p>))}
                {th.extra.rows && (
                  <div className="dr-table-wrap">
                    <table className="dr-table">
                      {HEAD_FIRST.has(d0.slug) && <thead><tr>{th.extra.rows[0].map((c, j) => <th key={j}>{c}</th>)}</tr></thead>}
                      <tbody>{th.extra.rows.slice(HEAD_FIRST.has(d0.slug) ? 1 : 0).map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="mu-section" id="practice" style={{ paddingTop: 0 }}>
        <div className="mu-container gr-quiz">
          <h2 className="gr-h gr-h--center"><Icon id="e-trophy" />{L({ uk: '100 завдань: 5 раундів по 20', ru: '100 заданий: 5 раундов по 20', en: '100 tasks: 5 rounds of 20' })}</h2>
          <DrillTrainer drill={d} />
        </div>
      </section>

      {plus && (
        <section className="mu-section" id="practice-2" style={{ paddingTop: 0 }}>
          <div className="mu-container gr-quiz">
            <h2 className="gr-h gr-h--center"><Icon id="e-book" />{L({ uk: 'Частина 2: таблиця, історії, читання', ru: 'Часть 2: таблица, истории, чтение', en: 'Part 2: table, stories, reading' })}</h2>
            <DrillPlus plus={plus} />
          </div>
        </section>
      )}

      {(() => { const g = guideFor(`trainer:${d0.slug}`, L.lang); return g ? <section className="mu-section" style={{ paddingTop: 0 }}><div className="mu-container" style={{ maxWidth: 820 }}><SeoGuide g={g} lang={L.lang} /></div></section> : null; })()}
      <ShopPromo id={promoFor('trainer', d0.slug)} />

      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container gr-pager">
          {prev ? <Link href={`/grammar/trainer/${prev.slug}`} className="mu-btn">← {prev.title}</Link> : <span />}
          <Link href="/grammar/trainer" className="mu-btn">{L({ uk: 'Усі тренажери', ru: 'Все тренажёры', en: 'All trainers' })}</Link>
          {next ? <Link href={`/grammar/trainer/${next.slug}`} className="mu-btn mu-btn--lime">{next.title} →</Link> : <span />}
        </div>
      </section>
      <VerbLinks seed={`t:${params.slug}`} />
      <SiteFooter />
      <Stickers />
    </>
  );
}

const pickTitle = (xs: string[]) => xs.find((x) => x.length <= 62) ?? xs[xs.length - 1];
