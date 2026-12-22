import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import SectionTabs from '@/components/SectionTabs';
import Faq from '@/components/Faq';
import { VerbCheck, VerbForms } from '@/components/VerbForms';
import { tr } from '@/lib/i18n-server';
import { ipaOf } from '@/lib/verb-ipa';
import { VERBS, VERBS_AZ, type Verb } from '@/lib/irregular-verbs';
import { localizeVerbs } from '@/lib/content/verbs';
import { VERB_EX_1 } from '@/lib/verb-examples-1';
import { VERB_EX_2 } from '@/lib/verb-examples-2';

// Окрема сторінка кожного неправильного дієслова: три форми, озвучка, приклади, вправа (під запити «go третя форма», «take минулий час»)
const EX = { ...VERB_EX_1, ...VERB_EX_2 };
export const dynamicParams = false;
export function generateStaticParams() { return VERBS.map((v) => ({ verb: v.base })); }

const find = (b: string) => VERBS.find((v) => v.base === b);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const forms = (s: string) => s.split(' / ').map((x) => x.trim());
const kind = (v: Verb) => {
  const p = forms(v.past)[0], pp = forms(v.pp)[0];
  if (v.base === p && p === pp) return 'aaa';
  if (p === pp) return 'abb';
  if (v.base === pp) return 'aba';
  return 'abc';
};
// речення з пропуском: шукаємо в ньому одну з форм дієслова
function gap(sentence: string, variants: string[]) {
  for (const f of variants) {
    const m = new RegExp(`\\b${f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).exec(sentence);
    if (m) return { before: sentence.slice(0, m.index), after: sentence.slice(m.index + f.length), answers: variants };
  }
  return null;
}

export async function generateMetadata(props: { params: Promise<{ verb: string }> }): Promise<Metadata> {
  const params = await props.params;
  const v0 = find(params.verb);
  if (!v0) return {};
  const t = tr();
  const v = localizeVerbs([v0], t.lang)[0];
  return {
    title: t({
      uk: `${cap(v.base)}: 3 форми дієслова (${v.base}, ${v.past}, ${v.pp}), переклад і приклади`,
      ru: `${cap(v.base)}: 3 формы глагола (${v.base}, ${v.past}, ${v.pp}), перевод и примеры`,
      en: `${cap(v.base)}: verb forms (${v.base}, ${v.past}, ${v.pp}) with examples`,
    }),
    description: t({
      uk: `Неправильне дієслово ${v.base} (${v.uk}): друга форма ${v.past}, третя форма ${v.pp}. Транскрипція і вимова кожної форми, приклади речень з перекладом і коротка вправа.`,
      ru: `Неправильный глагол ${v.base} (${v.uk}): вторая форма ${v.past}, третья форма ${v.pp}. Транскрипция и произношение каждой формы, примеры предложений с переводом и короткое упражнение.`,
      en: `Irregular verb ${v.base} (${v.uk}): past simple ${v.past}, past participle ${v.pp}. Audio for each form, example sentences and a short exercise.`,
    }),
    alternates: alt(`/irregular-verbs/${v.base}`),
  };
}

export default async function VerbPage(props: { params: Promise<{ verb: string }> }) {
  const params = await props.params;
  const v0 = find(params.verb);
  if (!v0) notFound();
  const t = tr();
  const v = localizeVerbs([v0], t.lang)[0];
  const ex = EX[v.base];
  const li = t.lang === 'ru' ? 2 : 1;
  const k = kind(v0);
  const KIND = {
    aaa: { uk: 'Усі три форми однакові: запам’ятати найлегше.', ru: 'Все три формы одинаковые: запомнить проще всего.', en: 'All three forms are the same, so it is easy to remember.' },
    abb: { uk: 'Друга і третя форми однакові.', ru: 'Вторая и третья формы одинаковые.', en: 'The second and third forms are the same.' },
    aba: { uk: 'Перша і третя форми однакові, відрізняється лише друга.', ru: 'Первая и третья формы одинаковые, отличается только вторая.', en: 'The first and third forms are the same; only the second is different.' },
    abc: { uk: 'Усі три форми різні, їх варто вивчити окремо.', ru: 'Все три формы разные, их стоит выучить отдельно.', en: 'All three forms are different, so learn each one.' },
  }[k];
  // схожі дієслова з тією самою схемою, спершу найуживаніші
  const same = VERBS_AZ.filter((x) => x.base !== v.base && kind(x) === k).sort((a, b) => Number(!!b.top) - Number(!!a.top)).slice(0, 10);
  const i = VERBS_AZ.findIndex((x) => x.base === v.base);
  const prev = VERBS_AZ[i - 1], next = VERBS_AZ[i + 1];
  const checks = ex ? [gap(ex[0], forms(v.past)), gap(ex[3], forms(v.pp))].filter(Boolean).map((g, n) => ({ ...g!, hint: n === 0 ? `${v.base} (V2)` : `${v.base} (V3)` })) : [];
  const faq = [
    { q: t({ uk: `Яка друга форма дієслова ${v.base}?`, ru: `Какая вторая форма глагола ${v.base}?`, en: `What is the past simple of ${v.base}?` }), a: t({ uk: `Друга форма (Past Simple) дієслова ${v.base}: ${v.past}.${ex ? ` Приклад: ${ex[0]}` : ''}`, ru: `Вторая форма (Past Simple) глагола ${v.base}: ${v.past}.${ex ? ` Пример: ${ex[0]}` : ''}`, en: `The past simple of ${v.base} is ${v.past}.${ex ? ` Example: ${ex[0]}` : ''}` }) },
    { q: t({ uk: `Яка третя форма дієслова ${v.base}?`, ru: `Какая третья форма глагола ${v.base}?`, en: `What is the past participle of ${v.base}?` }), a: t({ uk: `Третя форма (Past Participle) дієслова ${v.base}: ${v.pp}. Її вживають у Present Perfect і пасиві.${ex ? ` Приклад: ${ex[3]}` : ''}`, ru: `Третья форма (Past Participle) глагола ${v.base}: ${v.pp}. Её используют в Present Perfect и пассиве.${ex ? ` Пример: ${ex[3]}` : ''}`, en: `The past participle of ${v.base} is ${v.pp}. It is used in the present perfect and the passive.${ex ? ` Example: ${ex[3]}` : ''}` }) },
    { q: t({ uk: `Як перекладається ${v.base}?`, ru: `Как переводится ${v.base}?`, en: `What does ${v.base} mean?` }), a: t({ uk: `${cap(v.base)} перекладається як «${v.uk}».`, ru: `${cap(v.base)} переводится как «${v.uk}».`, en: `${cap(v.base)} means “${v.uk}”.` }) },
  ];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Murly', item: 'https://murly.com.ua' },
      { '@type': 'ListItem', position: 2, name: t({ uk: 'Неправильні дієслова', ru: 'Неправильные глаголы', en: 'Irregular verbs' }), item: 'https://murly.com.ua/irregular-verbs' },
      { '@type': 'ListItem', position: 3, name: v.base, item: `https://murly.com.ua/irregular-verbs/${v.base}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />
      <SectionTabs group="grammar" active="/irregular-verbs" />
      <section className="mu-page-hero" style={{ paddingBottom: 16 }}>
        <div className="mu-container">
          <Link href="/irregular-verbs" className="t-back">← {t({ uk: 'Таблиця неправильних дієслів', ru: 'Таблица неправильных глаголов', en: 'Irregular verbs table' })}</Link>
          <h1>{cap(v.base)} <em>{v.past} · {v.pp}</em></h1>
          <p className="vf-lead">{t({
            uk: `Неправильне дієслово ${v.base} означає «${v.uk}». Друга форма (Past Simple): ${v.past}. Третя форма (Past Participle): ${v.pp}.`,
            ru: `Неправильный глагол ${v.base} означает «${v.uk}». Вторая форма (Past Simple): ${v.past}. Третья форма (Past Participle): ${v.pp}.`,
            en: `The irregular verb ${v.base} means “${v.uk}”. Past simple: ${v.past}. Past participle: ${v.pp}.`,
          })}</p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container vf">
          <VerbForms forms={[{ label: 'V1 · Infinitive', text: v.base, ipa: ipaOf(v.base, 0) }, { label: 'V2 · Past Simple', text: v.past, ipa: ipaOf(v.past, 1) }, { label: 'V3 · Past Participle', text: v.pp, ipa: ipaOf(v.pp, 2) }]} />
          <p className="vf-kind"><b>{k.toUpperCase().split('').join('-')}</b> {t(KIND)}</p>

          {ex && <>
            <h2>{t({ uk: 'Приклади з перекладом', ru: 'Примеры с переводом', en: 'Examples' })}</h2>
            <div className="vf-ex">
              <div><small>Past Simple · {v.past}</small><p lang="en">{ex[0]}</p>{t.lang !== 'en' && <p className="t-muted">{ex[li]}</p>}</div>
              <div><small>Present Perfect · have / has {v.pp}</small><p lang="en">{ex[3]}</p>{t.lang !== 'en' && <p className="t-muted">{ex[3 + li]}</p>}</div>
            </div>
          </>}

          {checks.length > 0 && <>
            <h2>{t({ uk: 'Перевір себе', ru: 'Проверь себя', en: 'Check yourself' })}</h2>
            <VerbCheck items={checks} />
          </>}

          <h2>{t({ uk: 'Схожі дієслова', ru: 'Похожие глаголы', en: 'Similar verbs' })}</h2>
          <p className="t-muted">{t({ uk: 'З такою самою схемою форм, вчити їх разом легше:', ru: 'С такой же схемой форм, учить их вместе проще:', en: 'Same pattern of forms, easier to learn together:' })}</p>
          <div className="vf-same">
            {same.map((s) => <Link key={s.base} href={`/irregular-verbs/${s.base}`} className="g-chip">{s.base} · {s.past} · {s.pp}</Link>)}
          </div>

          <div className="vf-cta">
            <Link href="/irregular-verbs/games" className="mu-btn mu-btn--tomato">{t({ uk: 'Ігри з неправильними дієсловами', ru: 'Игры с неправильными глаголами', en: 'Irregular verb games' })}</Link>
            <a href="/irregular-verbs-table.pdf" download className="mu-btn mu-btn--lime">{t({ uk: 'Таблиця PDF', ru: 'Таблица PDF', en: 'Table PDF' })}</a>
            <Link href="/irregular-verbs" className="mu-btn">{t({ uk: `Усі ${VERBS.length} дієслів`, ru: `Все ${VERBS.length} глаголов`, en: `All ${VERBS.length} verbs` })}</Link>
          </div>

          <h2>{t({ uk: 'Питання', ru: 'Вопросы', en: 'Questions' })}</h2>
          <Faq items={faq} />

          <nav className="vf-nav">
            {prev ? <Link href={`/irregular-verbs/${prev.base}`}>← {prev.base}</Link> : <span />}
            {next ? <Link href={`/irregular-verbs/${next.base}`}>{next.base} →</Link> : <span />}
          </nav>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
