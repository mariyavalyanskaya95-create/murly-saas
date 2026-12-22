import type { Metadata } from 'next';
import SiteNav from '@/components/SiteNav';
import Kit from '@/components/Kit';
import JoinTeacherForm from '@/components/JoinTeacherForm';
import { db, dbReady } from '@/lib/db';
import { tr } from '@/lib/i18n-server';

// Спільне посилання вчителя: учень сам додає себе до вчителя
export function generateMetadata(): Metadata {
  const t = tr();
  return { title: t({ uk: 'Приєднуйся до уроків у Murly', ru: 'Присоединяйся к урокам в Murly', en: 'Join your lessons on Murly' }), robots: { index: false, follow: false } };
}
export const dynamic = 'force-dynamic';

export default async function JoinTeacherPage(props: { params: Promise<{ code: string }> }) {
  const params = await props.params;
  const t = tr();
  const code = params.code.toLowerCase();
  let teacher: string | null = null;
  if (dbReady() && /^[a-z0-9]{6,12}$/.test(code)) {
    const [row] = await db.query(`teacher_settings?join_code=eq.${encodeURIComponent(code)}&select=name`).catch(() => []);
    if (row) teacher = String(row.name || '').split(' ')[0] || '';
  }
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero">
        <div className="mu-container">
          <Kit id="st-girl-bow" className="kit-hero" />
          {teacher === null ? (
            <>
              <h1>{t({ uk: 'Посилання не працює', ru: 'Ссылка не работает', en: 'This link doesn’t work' })}</h1>
              <p>{t({ uk: 'Попроси вчителя надіслати посилання ще раз.', ru: 'Попроси учителя прислать ссылку ещё раз.', en: 'Ask your teacher to send the link again.' })}</p>
            </>
          ) : (
            <>
              <h1>{teacher
                ? t({ uk: `${teacher} запрошує тебе в Murly`, ru: `${teacher} приглашает тебя в Murly`, en: `${teacher} invites you to Murly` })
                : t({ uk: 'Тебе запрошують в Murly', ru: 'Тебя приглашают в Murly', en: 'You are invited to Murly' })}</h1>
              <p>{t({ uk: 'Тут буде твій розклад, домашка, словник та ігри. Заповни три поля, і ти одразу в кабінеті.', ru: 'Здесь будет твоё расписание, домашка, словарь и игры. Заполни три поля, и ты сразу в кабинете.', en: 'Your schedule, homework, words and games live here. Fill in three fields and you’re in.' })}</p>
              <div style={{ marginTop: 18 }}><JoinTeacherForm code={code} /></div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
