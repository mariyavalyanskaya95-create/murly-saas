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

export function generateMetadata({ params, searchParams }: { params: { skill: string }; searchParams: { level?: string } }): Metadata {
  const s = getSkill(params.skill);
  if (!s) return {};
  const t = tr();
  const lv = LEVELS_ALL.includes(searchParams.level as Level) ? ` ${searchParams.level}` : '';
  // аудіювання за рівнем: окрема сторінка під запити «listening a1/a2/b1» (заголовок, опис, canonical з рівнем)
  if (s.id === 'listening' && lv) {
    const L = lv.trim();
    const n = catalog(t.lang).filter((x) => x.skill === 'listening' && (x.level === L || x.level === 'all')).length;
    return {
      title: t({ uk: `Listening ${L} онлайн: ${n} аудіо з завданнями і відповідями, безкоштовно | Murly`, ru: `Listening ${L} онлайн: ${n} аудио с заданиями и ответами, бесплатно | Murly`, en: `Listening ${L} practice online: ${n} free audio tasks with answers | Murly` }),
      description: t({ uk: `Аудіювання англійською рівня ${L}: діалоги й оголошення з озвучкою, скрипт, завдання з автоперевіркою і перекладом. Слухайте онлайн без реєстрації.`, ru: `Аудирование на английском уровня ${L}: диалоги и объявления с озвучкой, скрипт, задания с автопроверкой и переводом. Слушайте онлайн без регистрации.`, en: `English listening practice at ${L}: dialogues and announcements with audio, scripts and auto-checked tasks. Listen online, no sign-up.` }),
      alternates: alt(`/learn/listening?level=${L}`),
    };
  }
  return {
    // НМТ: головна сторінка під запити «НМТ англійська» це /nmt/english, цей список не конкурує з нею
    ...(s.id === 'nmt' ? { robots: { index: false, follow: true } } : {}),
    title: `${t(s.label)}${lv}: ${t({ uk: 'англійська онлайн', ru: 'английский онлайн', en: 'English online' })} | Murly`,
    description: t(s.text),
    alternates: alt(`/learn/${s.id}`),
  };
}

// Сторінка навички: фільтр рівня A1-C1 і всі матеріали сайту для цієї навички
export default function SkillPage({ params, searchParams }: { params: { skill: string }; searchParams: { level?: string } }) {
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
