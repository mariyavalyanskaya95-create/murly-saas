import Link from 'next/link';
import type { Metadata } from 'next';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import ShortsFeed from '@/components/trial/ShortsFeed';
import { shortsFeed } from '@/lib/shorts-feed';
import { tr } from '@/lib/i18n-server';
import { fitMeta } from '@/lib/seo-text';

export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  const t = tr();
  return fitMeta({
    title: t({ uk: 'Короткі уроки англійської від вчителів | Murly', ru: 'Короткие уроки английского от учителей | Murly', en: 'Short English lessons from teachers | Murly' }),
    description: t({ uk: 'Хвилинні відео від вчителів англійської: граматика, слова, НМТ. Сподобався вчитель? Запишіться на пробний урок.', ru: 'Минутные видео от учителей английского: грамматика, слова, НМТ. Понравился учитель? Запишитесь на пробный урок.', en: 'One-minute videos from English teachers: grammar, words, exam tips. Like a teacher? Book a trial lesson.' }),
    alternates: { canonical: 'https://murly.com.ua/shorts' },
    robots: { index: false, follow: true }, // поки немає живих учителів; тоді ж повернути в меню й карту сайту
  });
}

export default async function ShortsPage() {
  const t = tr();
  const items = await shortsFeed();
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero sf-hero">
        <div className="mu-container">
          <h1>{t({ uk: 'Короткі уроки', ru: 'Короткие уроки', en: 'Short lessons' })} <em>{t({ uk: 'від вчителів', ru: 'от учителей', en: 'from teachers' })}</em></h1>
          <p>{t({ uk: 'Хвилина англійської від живого вчителя. Сподобалося, як пояснює? Запишіться на пробний урок.', ru: 'Минута английского от живого учителя. Понравилось, как объясняет? Запишитесь на пробный урок.', en: 'A minute of English from a real teacher. Like how they explain? Book a trial lesson.' })}</p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          {items.length ? <ShortsFeed items={items} /> : (
            <div className="sf-empty">
              <p>{t({ uk: 'Тут скоро з’являться перші відео від вчителів.', ru: 'Здесь скоро появятся первые видео от учителей.', en: 'The first teacher videos are coming soon.' })}</p>
              <Link href="/teachers" className="mu-btn">{t({ uk: 'Усі вчителі', ru: 'Все учителя', en: 'All teachers' })}</Link>
            </div>
          )}
          <div className="sf-teach">
            <b>{t({ uk: 'Ви вчитель?', ru: 'Вы учитель?', en: 'Are you a teacher?' })}</b>
            <span>{t({ uk: 'Додайте свої Shorts у кабінеті, і учні знайдуть вас тут без комісій.', ru: 'Добавьте свои Shorts в кабинете, и ученики найдут вас здесь без комиссий.', en: 'Add your Shorts in your dashboard and students will find you here, no fees.' })}</span>
            <Link href="/teacher/requests" className="mu-btn mu-btn--lime t-btn-sm">{t({ uk: 'Додати відео', ru: 'Добавить видео', en: 'Add videos' })}</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
