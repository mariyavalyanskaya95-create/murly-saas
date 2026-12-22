import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import TrialBook from '@/components/trial/TrialBook';
import ShortsFeed from '@/components/trial/ShortsFeed';
import { db, dbReady } from '@/lib/db';
import { tr } from '@/lib/i18n-server';
import { AGES, SLUG_RE, ytId } from '@/lib/trial';
import { fitMeta } from '@/lib/seo-text';

export const dynamic = 'force-dynamic';

async function load(slug: string) {
  if (!SLUG_RE.test(slug) || !dbReady()) return null;
  const r = await db.query(`teacher_profiles?slug=eq.${encodeURIComponent(slug)}&is_on=is.true&select=*`).catch(() => []);
  return r[0] ?? null;
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const p = await load(params.slug);
  const t = tr();
  if (!p) return { title: 'Murly', robots: { index: false } };
  const name = String(p.name || 'Teacher');
  return fitMeta({
    title: t({ uk: `${name}: вчитель англійської онлайн | Murly`, ru: `${name}: учитель английского онлайн | Murly`, en: `${name}: online English teacher | Murly` }),
    description: String(p.about || '').slice(0, 150) || t({ uk: 'Запишіться на пробний урок англійської онлайн.', ru: 'Запишитесь на пробный урок английского онлайн.', en: 'Book a trial English lesson online.' }),
    alternates: { canonical: `https://murly.com.ua/t/${params.slug}` },
  });
}

export default async function TeacherPublic(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const p = await load(params.slug);
  if (!p) notFound();
  const t = tr();
  const name = String(p.name || '');
  const levels = (p.levels as string[]) || [];
  const ages = AGES.filter((a) => ((p.ages as string[]) || []).includes(a.id));
  const shorts = ((p.shorts as string[]) || []).map(ytId).filter(Boolean) as string[];
  const trialMin = Number(p.trial_min) || 30;
  const paid = p.trial === 'paid' && p.trial_price;
  const trialLabel = paid
    ? t({ uk: `Пробний урок ${trialMin} хв: ${p.trial_price} ₴`, ru: `Пробный урок ${trialMin} мин: ${p.trial_price} ₴`, en: `Trial lesson ${trialMin} min: ${p.trial_price} UAH` })
    : t({ uk: `Пробний урок ${trialMin} хв безкоштовно`, ru: `Пробный урок ${trialMin} мин бесплатно`, en: `Free ${trialMin}-min trial lesson` });

  return (
    <>
      <SiteNav />
      <section className="mu-section tp-hero">
        <div className="mu-container tp-wrap">
          <div className="tp-card">
            <div className="tp-head">
              {p.photo ? <img src={String(p.photo)} alt={name} className="tp-photo" width={96} height={96} /> : <div className="tp-photo tp-photo--empty"><Icon id="c-cat-glass" /></div>}
              <div>
                <p className="tp-eyebrow">{t({ uk: 'Вчитель англійської', ru: 'Учитель английского', en: 'English teacher' })}</p>
                <h1>{name}</h1>
                <div className="tp-tags">
                  {levels.length > 0 && <span className="tp-tag">{levels.join(' · ')}</span>}
                  {ages.map((a) => <span key={a.id} className="tp-tag">{t(a.label)}</span>)}
                </div>
              </div>
            </div>
            {p.about ? <p className="tp-about">{String(p.about)}</p> : null}
            <ul className="tp-facts">
              <li><Icon id="e-cal" />{trialLabel}</li>
              {p.price ? <li><Icon id="d-money" />{t({ uk: `Урок: ${p.price} ₴`, ru: `Урок: ${p.price} ₴`, en: `Lesson: ${p.price} UAH` })}</li> : null}
              <li><Icon id="e-board" />{t({ uk: 'Уроки, домашка й ігри в кабінеті Murly', ru: 'Уроки, домашка и игры в кабинете Murly', en: 'Lessons, homework and games in Murly' })}</li>
            </ul>
          </div>
          <TrialBook slug={String(p.slug)} trialMin={trialMin} teacher={name} />
        </div>
      </section>
      {shorts.length > 0 && (
        <section className="mu-section" style={{ paddingTop: 0 }}>
          <div className="mu-container">
            <h2 className="tp-h2">{t({ uk: 'Короткі уроки від мене', ru: 'Короткие уроки от меня', en: 'Short lessons from me' })}</h2>
            <ShortsFeed grid items={shorts.map((id) => ({ id, title: '', teacher: { slug: String(p.slug), name, photo: p.photo ? String(p.photo) : undefined, levels, ages: (p.ages as string[]) || [], trial: p.trial === 'paid' ? 'paid' : 'free', trialPrice: p.trial_price == null ? null : Number(p.trial_price), price: p.price == null ? null : Number(p.price), shorts: shorts.length } }))} />
          </div>
        </section>
      )}
      <SiteFooter />
    </>
  );
}
