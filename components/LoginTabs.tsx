'use client';
// Один вхід для всіх: «За номером» (учні, PIN від учителя) або «Пошта чи Google» (учителі й ті, хто реєструвався сам).
// Останній вибір пам'ятаємо на пристрої.
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import PinLogin from './PinLogin';
import { useT } from './LangProvider';

const KEY = 'murly:login-by';

export default function LoginTabs({ children }: { children: React.ReactNode }) {
  const t = useT();
  const path = usePathname() || '';
  const [by, setBy] = useState<'phone' | 'email'>('email');
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('by') === 'phone') { setBy('phone'); return; }
    try { if (localStorage.getItem(KEY) === 'phone') setBy('phone'); } catch { /* */ }
  }, []);
  // перемикач потрібен тільки на сторінці входу; реєстрація лишається як була
  if (!path.startsWith('/sign-in')) return <>{children}</>;
  const pick = (v: 'phone' | 'email') => { setBy(v); try { localStorage.setItem(KEY, v); } catch { /* */ } };
  return (
    <div className="login-tabs">
      <div className="login-tabs__sw" role="tablist" aria-label={t({ uk: 'Як увійти', ru: 'Как войти', en: 'How to log in' })}>
        <button type="button" role="tab" aria-selected={by === 'phone'} className={by === 'phone' ? 'is-on' : ''} onClick={() => pick('phone')}>{t({ uk: 'За номером і PIN', ru: 'По номеру и PIN', en: 'Phone and PIN' })}</button>
        <button type="button" role="tab" aria-selected={by === 'email'} className={by === 'email' ? 'is-on' : ''} onClick={() => pick('email')}>{t({ uk: 'Пошта або Google', ru: 'Почта или Google', en: 'Email or Google' })}</button>
      </div>
      <p className="login-tabs__hint">{by === 'phone'
        ? t({ uk: 'Для учнів: номер і PIN дає вчитель.', ru: 'Для учеников: номер и PIN даёт учитель.', en: 'For students: your teacher gives you the number and PIN.' })
        : t({ uk: 'Для вчителів і тих, хто реєструвався сам.', ru: 'Для учителей и тех, кто регистрировался сам.', en: 'For teachers and anyone who signed up themselves.' })}</p>
      {by === 'phone' ? <PinLogin /> : children}
    </div>
  );
}
