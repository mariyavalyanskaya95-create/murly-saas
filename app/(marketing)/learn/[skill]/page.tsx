import Link from 'next/link';
import { alt } from '@/lib/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import Stickers from '@/components/Stickers';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { SKILLS, getSkill, LEVELS_ALL, type Level } from '@/lib/skills';
import { catalog } from '@/lib/catalog';
import { tr } from '@/lib/i18n-server';
import SeoGuide from '@/components/SeoGuide';
import { guideFor } from '@/lib/seo-guides';

// Заголовки й описи сторінок навичок під пошукові запити (короткі тексти з SKILLS лишаються для карток)
type TT = { uk: string; ru: string; en: string };
const SEO_T: Record<string, TT> = {
  listening: { uk: 'Аудіювання англійською онлайн з завданнями', ru: 'Аудирование на английском онлайн с заданиями', en: 'English listening practice online with tasks' },
  reading: { uk: 'Читання англійською: тексти з перекладом і завданнями', ru: 'Чтение на английском: тексты с переводом и заданиями', en: 'English reading: texts with translation and tasks' },
  writing: { uk: 'Письмо англійською: листи, есе й короткі тексти', ru: 'Письмо на английском: письма, эссе и короткие тексты', en: 'English writing: letters, essays and short texts' },
  speaking: { uk: 'Говоріння англійською: питання для розмови й скоромовки', ru: 'Говорение на английском: вопросы для разговора и скороговорки', en: 'English speaking: conversation questions and tongue twisters' },
  grammar: { uk: 'Граматика англійської онлайн: правила й вправи', ru: 'Грамматика английского онлайн: правила и упражнения', en: 'English grammar online: rules and exercises' },
  vocabulary: { uk: 'Англійські слова за темами: картки й ігри', ru: 'Английские слова по темам: карточки и игры', en: 'English vocabulary by topic: flashcards and games' },
};
const SEO_D: Record<string, TT> = {
  listening: { uk: 'Аудіювання англійською A1-C1: діалоги й оголошення з живою озвучкою, скрипт, переклад і завдання з автоперевіркою. Онлайн, без реєстрації.', ru: 'Аудирование на английском A1-C1: диалоги и объявления с живой озвучкой, скрипт, перевод и задания с автопроверкой. Онлайн, без регистрации.', en: 'English listening A1-C1: dialogues and announcements with natural audio, scripts, translation and auto-checked tasks. Online, no sign-up.' },
  reading: { uk: 'Тексти англійською A1-C1: історії з героями, статті й тексти для обговорення. Натискаєш на слово і бачиш переклад, після тексту завдання.', ru: 'Тексты на английском A1-C1: истории с героями, статьи и тексты для обсуждения. Нажимаешь на слово и видишь перевод, после текста задания.', en: 'English texts A1-C1: stories with characters, articles and texts to discuss. Tap a word to see the translation, then do the tasks.' },
  writing: { uk: 'Письмо англійською A1-C1: як написати лист, есе чи короткий текст, приклади, корисні фрази й теми для практики. Підходить і для НМТ.', ru: 'Письмо на английском A1-C1: как написать письмо, эссе или короткий текст, примеры, полезные фразы и темы для практики. Подходит и для НМТ.', en: 'English writing A1-C1: how to write a letter, essay or short text, with examples, useful phrases and practice topics.' },
  speaking: { uk: 'Говоріння англійською A1-C1: питання для розмови за темами, скоромовки, рольові ігри й ідеї для speaking club. Для уроків і самостійної практики.', ru: 'Говорение на английском A1-C1: вопросы для разговора по темам, скороговорки, ролевые игры и идеи для speaking club. Для уроков и самостоятельной практики.', en: 'English speaking A1-C1: conversation questions by topic, tongue twisters, role-plays and speaking club ideas for lessons and self-study.' },
  grammar: { uk: 'Граматика англійської A1-B1 простими словами: правила з таблицями, приклади з перекладом, тренажери й неправильні дієслова. Безкоштовно.', ru: 'Грамматика английского A1-B1 простыми словами: правила с таблицами, примеры с переводом, тренажёры и неправильные глаголы. Бесплатно.', en: 'English grammar A1-B1 made simple: rules with tables, examples with translation, trainers and irregular verbs. Free.' },
  vocabulary: { uk: 'Англійські слова за темами A1-C1: переклад, озвучка, картки, ігри й кросворди. Вчи слова онлайн або друкуй для уроку.', ru: 'Английские слова по темам A1-C1: перевод, озвучка, карточки, игры и кроссворды. Учи слова онлайн или распечатывай для урока.', en: 'English vocabulary by topic A1-C1: translation, audio, flashcards, games and crosswords. Learn online or print for class.' },
};

export async function generateMetadata(
  props: { params: Promise<{ skill: string }>; searchParams: Promise<{ level?: string }> }
): Promise<Metadata> {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const s = getSkill(params.skill);
  if (!s) return {};
  const t = tr();
  const lv = LEVELS_ALL.includes(searchParams.level as Level) ? ` ${searchParams.level}` : '';
  // аудіювання за рівнем: окрема сторінка під запити «listening a1/a2/b1» (заголовок, опис, canonical з рівнем)
  if (s.id === 'listening' && lv) {
    const L = lv.trim();
    const n = catalog(t.lang).filter((x) => x.skill === 'listening' && (x.level === L || x.level === 'all')).length;
    return {
      title: t({ uk: `Listening ${L}: ${n} аудіо онлайн з завданнями, безкоштовно`, ru: `Listening ${L}: ${n} аудио онлайн с заданиями, бесплатно`, en: `Listening ${L} practice: ${n} free audio tasks online` }),
      description: t({ uk: `Аудіювання англійською рівня ${L}: діалоги й оголошення з озвучкою, скрипт, завдання з автоперевіркою і перекладом. Слухайте онлайн без реєстрації.`, ru: `Аудирование на английском уровня ${L}: диалоги и объявления с озвучкой, скрипт, задания с автопроверкой и переводом. Слушайте онлайн без регистрации.`, en: `English listening practice at ${L}: dialogues and announcements with audio, scripts and auto-checked tasks. Listen online, no sign-up.` }),
      alternates: alt(`/learn/listening?level=${L}`),
    };
  }
  return {
    // НМТ: головна сторінка під запити «НМТ англійська» це /nmt/english, цей список не конкурує з нею
    ...(s.id === 'nmt' ? { robots: { index: false, follow: true } } : {}),
    title: SEO_T[s.id] ? `${t(SEO_T[s.id])}${lv ? `,${lv}` : ''}` : `${t(s.label)}${lv}: ${t({ uk: 'англійська онлайн', ru: 'английский онлайн', en: 'English online' })} | Murly`,
    description: SEO_D[s.id] ? t(SEO_D[s.id]) : t(s.text),
    alternates: alt(`/learn/${s.id}`),
  };
}

// Сторінка навички: фільтр рівня A1-C1 і всі матеріали сайту для цієї навички
export default async function SkillPage(
  props: { params: Promise<{ skill: string }>; searchParams: Promise<{ level?: string }> }
) {
  const searchParams = await props.searchParams;
  const params = await props.params;
  const s = getSkill(params.skill);
  if (!s) notFound();
  const t = tr();
  const level = LEVELS_ALL.includes(searchParams.level as Level) ? (searchParams.level as Level) : null;
  const all = catalog(t.lang).filter((x) => x.skill === s.id);
  const shown = level ? all.filter((x) => x.level === level || x.level === 'all') : all;
  const groups = (level ? [level] : LEVELS_ALL).map((l) => ({ l, items: shown.filter((x) => x.level === l || (x.level === 'all' && l === (level ?? 'A1'))) })).filter((g) => g.items.length);

  return (
    <>
      <SiteNav />
      <nav className="sec-tabs" aria-label={t({ uk: 'Навички', ru: 'Навыки', en: 'Skills' })}>
        <div className="mu-container sec-tabs__in">
          {SKILLS.map((x) => (
            <Link key={x.id} href={`/learn/${x.id}${level && x.levels.includes(level) ? `?level=${level}` : ''}`} className={`sec-tab ${x.id === s.id ? 'is-on' : ''}`} aria-current={x.id === s.id ? 'page' : undefined}>
              <Icon id={x.icon} />{t(x.label)}
            </Link>
          ))}
        </div>
      </nav>
      <section className="mu-page-hero" style={{ paddingBottom: 12 }} data-stickers="4">
        <div className="mu-container">
          <h1>{s.id === 'listening' && level ? 'Listening' : t(s.label)}{level && <em> {level}.</em>}</h1>
          <p>{s.id === 'listening' && level ? t({ uk: `Аудіювання ${level} онлайн: діалоги й оголошення із завданнями і відповідями`, ru: `Аудирование ${level} онлайн: диалоги и объявления с заданиями и ответами`, en: `${level} listening online: dialogues and announcements with tasks and answers` }) : t(s.text)}</p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          <div className="lv-chips" role="group" aria-label={t({ uk: 'Рівень', ru: 'Уровень', en: 'Level' })}>
            <Link href={`/learn/${s.id}`} className={`g-chip ${!level ? 'is-on' : ''}`}>{t({ uk: 'Усі рівні', ru: 'Все уровни', en: 'All levels' })} ({all.length})</Link>
            {s.levels.map((l) => {
              const n = all.filter((x) => x.level === l).length;
              return <Link key={l} href={`/learn/${s.id}?level=${l}`} className={`g-chip ${level === l ? 'is-on' : ''}`}>{l} ({n})</Link>;
            })}
          </div>
          {groups.length ? groups.map((g) => (
            <div key={g.l} className="lv-group">
              {!level && <h2 className="gr-h"><span className="gr-level">{g.l}</span></h2>}
              <div className="gr-grid">
                {g.items.map((x) => (
                  <Link key={`${x.href}-${x.skill}`} href={x.href} className={`gr-card gr--${x.color} le-card`}>
                    <span className="le-card__tags">
                      {x.level !== 'all' && <span className="gr-level">{x.level}</span>}
                      <span className="le-tag">{t(x.kind)}</span>
                      {x.minutes ? <span className="le-tag">{x.minutes} {t({ uk: 'хв', ru: 'мин', en: 'min' })}</span> : null}
                    </span>
                    <span className="gr-card__title">{x.title}</span>
                    {x.text && <span className="gr-card__lead">{x.text}</span>}
                  </Link>
                ))}
              </div>
            </div>
          )) : <p className="t-empty">{t({ uk: 'Для цього рівня матеріали ще готуються.', ru: 'Для этого уровня материалы ещё готовятся.', en: 'Materials for this level are coming soon.' })}</p>}
        </div>
      </section>
      {s.id === 'listening' && level && (() => { const g = guideFor(`listening:${level}`, t.lang); return g ? <section className="mu-section" style={{ paddingTop: 0 }}><div className="mu-container" style={{ maxWidth: 820 }}><SeoGuide g={g} lang={t.lang} /></div></section> : null; })()}
      <SiteFooter />
      <Stickers />
    </>
  );
}
