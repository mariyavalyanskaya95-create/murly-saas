import type { Metadata } from 'next';
import Link from 'next/link';
import HwLinkPlay from '@/components/hwlink/HwLinkPlay';
import { LangSwitch } from '@/components/LangProvider';
import { db, dbReady } from '@/lib/db';
import type { Section } from '@/lib/exercise';
import { TOKEN_RE, hideAnswers } from '@/lib/hw-link';
import { tr } from '@/lib/i18n-server';

export const dynamic = 'force-dynamic';
export function generateMetadata(): Metadata {
  const t = tr();
  return { title: t({ uk: 'Домашка з англійської | Murly', ru: 'Домашка по английскому | Murly', en: 'English homework | Murly' }), robots: { index: false, follow: false }, referrer: 'no-referrer' };
}

// Домашка за посиланням: учень виконує без реєстрації
export default async function HwLinkPage(props: { params: Promise<{ token: string }> }) {
  const { token } = await props.params;
  const t = tr();
  const [row] = dbReady() && TOKEN_RE.test(token) ? await db.query(`hw_links?token=eq.${encodeURIComponent(token)}&select=teacher_id,title,instructions,items,closed`).catch(() => []) : [];
  const [set] = row ? await db.query(`teacher_settings?teacher_id=eq.${encodeURIComponent(String(row.teacher_id))}&select=name`).catch(() => []) : [];
  return (
    <main id="main" className="hwl">
      <div className="hwl-top"><Link href="/" className="hwl-logo">Murly</Link><LangSwitch /></div>
      {!row ? (
        <div className="hwl-card"><h1>{t({ uk: 'Посилання не працює', ru: 'Ссылка не работает', en: 'This link doesn’t work' })}</h1>
          <p>{t({ uk: 'Попроси вчителя надіслати його ще раз.', ru: 'Попроси учителя прислать её ещё раз.', en: 'Ask your teacher to send it again.' })}</p></div>
      ) : (
        <HwLinkPlay token={token} title={String(row.title)} instructions={row.instructions ? String(row.instructions) : ''} teacher={String(set?.name || '').split(' ')[0]} closed={Boolean(row.closed)} sections={hideAnswers(row.items as Section[])} />
      )}
    </main>
  );
}
