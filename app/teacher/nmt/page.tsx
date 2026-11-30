import Link from 'next/link';
import { MOCKS } from '@/lib/mock';
import { tr } from '@/lib/i18n-server';

// Пульт вчителя: список пробних НМТ з ключами відповідей
export default function TeacherNmtList() {
  const t = tr();
  return (
    <div className="t-page nk">
      <h1>{t({ uk: 'Пробні НМТ: відповіді й переклади', ru: 'Пробные НМТ: ответы и переводы', en: 'Mock NMT: answer keys' })}</h1>
      <p className="muted">{t({ uk: 'Ключі бачить лише вчитель. Відкрийте варіант, який робить учень.', ru: 'Ключи видит только учитель. Откройте вариант, который решает ученик.', en: 'Only teachers see the keys.' })}</p>
      <div className="nk-list">
        {MOCKS.map((m) => (
          <Link key={m.id} href={`/teacher/nmt/${m.id}`} className="mu-btn mu-btn--ghost">{t({ uk: `Варіант ${m.id}`, ru: `Вариант ${m.id}`, en: `Test ${m.id}` })}</Link>
        ))}
      </div>
    </div>
  );
}
