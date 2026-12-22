import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import { db, dbReady } from '@/lib/db';
import { LEVEL_INFO, RESULT_LEVELS } from '@/lib/trial-result';
import type { T } from '@/lib/i18n';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Murly', robots: { index: false, follow: false } };

async function load(token: string) {
  if (!/^[a-z0-9]{8,40}$/.test(token) || !dbReady()) return null;
  const r = await db.query(`trial_results?token=eq.${encodeURIComponent(token)}&select=*`).catch(() => []);
  if (!r[0]) return null;
  const tid = encodeURIComponent(String(r[0].teacher_id));
  const [prof, set] = await Promise.all([
    db.query(`teacher_profiles?teacher_id=eq.${tid}&select=name,photo,slug,is_on`).catch(() => []),
    db.query(`teacher_settings?teacher_id=eq.${tid}&select=name`).catch(() => []),
  ]);
  return { r: r[0], prof: prof[0], set: set[0] };
}

const perWeek = (n: number, l: 'uk' | 'ru' | 'en') => {
  if (l === 'en') return n === 1 ? 'lesson a week' : 'lessons a week';
  const one = n % 10 === 1 && n % 100 !== 11; const few = [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100);
  return l === 'ru' ? (one ? 'урок в неделю' : few ? 'урока в неделю' : 'уроков в неделю') : (one ? 'урок на тиждень' : few ? 'уроки на тиждень' : 'уроків на тиждень');
};

// Підсумок пробного уроку: сторінка, яку учитель пересилає батькам або учню
export default async function ResultPage(props: { params: Promise<{ token: string }> }) {
  const params = await props.params;
  const d = await load(params.token);
  if (!d) notFound();
  const { r, prof, set } = d;
  const lang = (['uk', 'ru', 'en'].includes(String(r.lang)) ? r.lang : 'uk') as 'uk' | 'ru' | 'en';
  const t = (x: T) => x[lang] ?? x.uk;
  const level = String(r.level);
  const idx = RESULT_LEVELS.indexOf(level);
  const teacher = String(prof?.name || set?.name || '');
  const strengths = (r.strengths as string[]) || [];
  const improve = (r.improve as string[]) || [];
  const date = new Date(String(r.created_at)).toLocaleDateString(lang === 'en' ? 'en-GB' : lang === 'ru' ? 'ru-RU' : 'uk-UA', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <main className="rs">
      <div className="rs-top"><Link href="/" className="rs-logo">Murly</Link><span>{date}</span></div>
      <section className="rs-hero">
        <p className="rs-eyebrow">{t({ uk: 'Підсумок пробного уроку', ru: 'Итог пробного урока', en: 'Trial lesson results' })}</p>
        <h1>{String(r.name)}{r.age ? <small>, {String(r.age)}</small> : null}</h1>
        <div className="rs-level">
          <span className="rs-badge">{level}</span>
          <p>{t(LEVEL_INFO[level] ?? LEVEL_INFO.A1)}</p>
        </div>
        <div className="rs-scale" aria-hidden="true">
          {RESULT_LEVELS.map((l, i) => <span key={l} className={i < idx ? 'is-past' : i === idx ? 'is-now' : ''}>{l}</span>)}
        </div>
      </section>

      <div className="rs-grid">
        {strengths.length > 0 && (
          <section className="rs-card rs-card--good">
            <h2><Icon id="e-trophy" />{t({ uk: 'Що вже виходить', ru: 'Что уже получается', en: 'What is going well' })}</h2>
            <ul>{strengths.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </section>
        )}
        {improve.length > 0 && (
          <section className="rs-card rs-card--grow">
            <h2><Icon id="d-rocket" />{t({ uk: 'Над чим попрацюємо', ru: 'Над чем поработаем', en: 'What we will work on' })}</h2>
            <ul>{improve.map((s, i) => <li key={i}>{s}</li>)}</ul>
          </section>
        )}
      </div>

      {(r.plan || r.per_week) ? (
        <section className="rs-card rs-plan">
          <h2><Icon id="e-cal" />{t({ uk: 'План навчання', ru: 'План обучения', en: 'Learning plan' })}</h2>
          {r.per_week ? (
            <div className="rs-facts">
              <span><b>{Number(r.per_week)}</b>{perWeek(Number(r.per_week), lang)}</span>
              {r.minutes ? <span><b>{Number(r.minutes)}</b>{t({ uk: 'хвилин урок', ru: 'минут урок', en: 'minutes each' })}</span> : null}
              {r.price ? <span><b>{Number(r.price)} ₴</b>{t({ uk: 'за урок', ru: 'за урок', en: 'per lesson' })}</span> : null}
            </div>
          ) : null}
          {r.plan ? <p className="rs-text">{String(r.plan)}</p> : null}
          <p className="rs-muted">{t({ uk: 'На уроках: ігри, пісні, читання, розмова і домашка в особистому кабінеті Murly. Батьки бачать прогрес.', ru: 'На уроках: игры, песни, чтение, разговор и домашка в личном кабинете Murly. Родители видят прогресс.', en: 'Lessons include games, songs, reading, speaking and homework in a personal Murly account. Progress is visible to parents.' })}</p>
        </section>
      ) : null}

      {teacher && (
        <section className="rs-card rs-teacher">
          {prof?.photo ? <img src={String(prof.photo)} alt="" width={64} height={64} /> : <span className="rs-ph"><Icon id="c-cat-glass" /></span>}
          <div>
            <small>{t({ uk: 'Ваш учитель', ru: 'Ваш учитель', en: 'Your teacher' })}</small>
            <b>{teacher}</b>
          </div>
          {prof?.is_on && prof?.slug ? <Link href={`/t/${prof.slug}`} className="mu-btn mu-btn--lime t-btn-sm">{t({ uk: 'Сторінка вчителя', ru: 'Страница учителя', en: 'Teacher page' })}</Link> : null}
        </section>
      )}
      <p className="rs-foot">Murly · murly.com.ua</p>
    </main>
  );
}
