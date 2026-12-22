import Link from 'next/link';
import type { Metadata } from 'next';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import TeacherList from '@/components/trial/TeacherList';
import { publicTeachers } from '@/lib/shorts-feed';
import { tr } from '@/lib/i18n-server';
import { fitMeta } from '@/lib/seo-text';

export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  const t = tr();
  return fitMeta({
    title: t({ uk: 'Вчителі англійської онлайн: пробний урок | Murly', ru: 'Учителя английского онлайн: пробный урок | Murly', en: 'Online English teachers: book a trial | Murly' }),
    description: t({ uk: 'Оберіть вчителя англійської для дитини, підлітка чи себе й запишіться на пробний урок онлайн. Без комісій.', ru: 'Выберите учителя английского для ребёнка, подростка или себя и запишитесь на пробный урок онлайн. Без комиссий.', en: 'Pick an English teacher for your child, teen or yourself and book a trial lesson online. No fees.' }),
    alternates: { canonical: 'https://murly.com.ua/teachers' },
    robots: { index: false, follow: true }, // поки немає живих учителів; тоді ж повернути в меню й карту сайту
  });
}

export default async function TeachersPage() {
  const t = tr();
  const list = (await publicTeachers()).map((x) => x.t);
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero">
        <div className="mu-container">
          <h1>{t({ uk: 'Вчителі', ru: 'Учителя', en: 'Teachers' })} <em>{t({ uk: 'англійської', ru: 'английского', en: 'of English' })}</em></h1>
          <p>{t({ uk: 'Оберіть вчителя, подивіться його короткі уроки й запишіться на пробний.', ru: 'Выберите учителя, посмотрите его короткие уроки и запишитесь на пробный.', en: 'Pick a teacher, watch their short lessons and book a trial.' })}</p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          {list.length ? <TeacherList list={list} /> : <p className="t-empty">{t({ uk: 'Перші вчителі от-от з’являться.', ru: 'Первые учителя вот-вот появятся.', en: 'The first teachers are on their way.' })}</p>}
          <div className="sf-teach">
            <b>{t({ uk: 'Ви вчитель?', ru: 'Вы учитель?', en: 'Are you a teacher?' })}</b>
            <span>{t({ uk: 'Увімкніть свою сторінку в кабінеті Murly, і учні записуватимуться самі. Без комісій.', ru: 'Включите свою страницу в кабинете Murly, и ученики будут записываться сами. Без комиссий.', en: 'Turn on your page in Murly and students will book themselves. No fees.' })}</span>
            <Link href="/teacher/requests" className="mu-btn mu-btn--lime t-btn-sm">{t({ uk: 'Моя сторінка', ru: 'Моя страница', en: 'My page' })}</Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
