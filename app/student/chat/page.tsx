import { tr } from '@/lib/i18n-server';
import StudentChat from '@/components/chat/StudentChat';

export const dynamic = 'force-dynamic';

export default function Page() {
  const t = tr();
  return (
    <div className="t-page">
      <div className="t-head"><h1>{t({ uk: 'Чат з учителем', ru: 'Чат с учителем', en: 'Chat with your teacher' })}</h1></div>
      <StudentChat />
    </div>
  );
}
