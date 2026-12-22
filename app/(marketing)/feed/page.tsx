import type { Metadata } from 'next';
import { auth } from '@clerk/nextjs/server';
import SiteNav from '@/components/SiteNav';
import Feed from '@/components/feed/Feed';
import { loadFeed, postOf, type FeedPost } from '@/lib/feed';
import { db, dbReady } from '@/lib/db';
import { tr } from '@/lib/i18n-server';
import { fitMeta } from '@/lib/seo-text';

export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  const t = tr();
  return fitMeta({
    title: t({ uk: 'Стрічка: знайди вчителя англійської або учня | Murly', ru: 'Лента: найди учителя английского или ученика | Murly', en: 'Feed: find an English teacher or a student | Murly' }),
    description: t({ uk: 'Короткі відео й фото від вчителів англійської та запити учнів і батьків. Сподобався вчитель? Запишіться на пробний урок без комісій.', ru: 'Короткие видео и фото от учителей английского и запросы учеников и родителей. Понравился учитель? Запишитесь на пробный урок без комиссий.', en: 'Short videos and photos from English teachers and requests from students and parents. Like a teacher? Book a trial, no fees.' }),
    alternates: { canonical: 'https://murly.com.ua/feed' },
    robots: { index: false, follow: true }, // поки немає живих учителів; тоді ж повернути в меню й карту сайту
  });
}

export default async function FeedPage(props: { searchParams: Promise<{ post?: string }> }) {
  const searchParams = await props.searchParams;
  const { userId } = await auth();
  let posts: FeedPost[] = await loadFeed({ me: userId });
  const id = String(searchParams.post || '');
  if (/^[0-9a-f-]{36}$/i.test(id) && dbReady() && !posts.some((p) => p.id === id)) {
    const r = await db.query(`feed_posts?id=eq.${id}&status=eq.live&select=*`).catch(() => []);
    if (r[0]) {
      const prof = r[0].kind === 'teacher' ? (await db.query(`teacher_profiles?teacher_id=eq.${encodeURIComponent(String(r[0].author_id))}&is_on=is.true&select=*`).catch(() => []))[0] : undefined;
      if (r[0].kind === 'seek' || prof) posts = [postOf(r[0], prof, userId), ...posts];
    }
  }
  return (
    <>
      <SiteNav />
      <h1 className="sr-only">Murly: {tr()({ uk: 'стрічка вчителів і учнів', ru: 'лента учителей и учеников', en: 'teachers and students feed' })}</h1>
      <Feed initial={posts} start={id || undefined} />
    </>
  );
}
