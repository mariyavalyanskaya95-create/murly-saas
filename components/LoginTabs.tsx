'use client';
// Вхід в один крок вибору: «Я учень» (номер і PIN) або «Я вчитель» (Google чи пошта).
// Вибір пам'ятаємо на пристрої: наступного разу одразу потрібна форма.
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useSignIn } from '@clerk/nextjs';
import Icon from './Icon';
import PinLogin from './PinLogin';
import { useT } from './LangProvider';

const KEY = 'murly:login-by';
const hasMe = () => /(?:^|; )murly_me=/.test(document.cookie);

export default function LoginTabs({ children }: { children: React.ReactNode }) {
  const t = useT();
  const path = usePathname() || '';
  const [by, setBy] = useState<'phone' | 'email' | null>(null);
  const [ready, setReady] = useState(false);
  const [me, setMe] = useState(false);
  const { signIn, isLoaded } = useSignIn();
  const [gBusy, setGBusy] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('by');
    if (q === 'phone' || q === 'email') setBy(q);
    else { try { const v = localStorage.getItem(KEY); if (v === 'phone' || v === 'email') setBy(v); } catch { /* */ } }
    setMe(hasMe());
    setReady(true);
    const off = () => setMe(false);
    window.addEventListener('murly:forget-me', off);
    return () => window.removeEventListener('murly:forget-me', off);
  }, []);
  // реєстрація і кроки Clerk (/sign-in/factor-one тощо) лишаються як були
  if (path !== '/sign-in') return <>{children}</>;
  if (!ready) return null;
  // на запам'ятованому пристрої головне: «Увійти як Міша»; інші способи за посиланням
  if (me && !by) return <button type="button" className="login-pick__other" onClick={() => setMe(false)}>{t({ uk: 'Увійти інакше', ru: 'Войти иначе', en: 'Log in another way' })}</button>;
  const pick = (v: 'phone' | 'email' | null) => { setBy(v); try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch { /* */ } };

  // Google одним дотиком, для всіх: учні, вчителі, батьки (люди люблять так заходити)
  const google = async () => {
    if (!isLoaded || gBusy) return;
    setGBusy(true);
    const back = new URLSearchParams(window.location.search).get('redirect_url');
    const done = back && back.startsWith('/') && !back.startsWith('//') ? back : '/dashboard';
    try { await signIn.authenticateWithRedirect({ strategy: 'oauth_google', redirectUrl: '/sign-in/sso-callback', redirectUrlComplete: done }); }
    catch { setGBusy(false); pick('email'); }
  };
  if (!by) return (
    <div className="login-pick">
      <h2>{t({ uk: 'Хто входить?', ru: 'Кто входит?', en: 'Who is logging in?' })}</h2>
      <button type="button" className="login-pick__btn login-pick__btn--st" onClick={() => pick('phone')}>
        <Icon id="d-kid" /><span><b>{t({ uk: 'Я учень', ru: 'Я ученик', en: 'I’m a student' })}</b><small>{t({ uk: 'Номер телефону і PIN', ru: 'Номер телефона и PIN', en: 'Phone number and PIN' })}</small></span>
      </button>
      <button type="button" className="login-pick__btn" onClick={() => pick('email')}>
        <Icon id="d-team" /><span><b>{t({ uk: 'Я вчитель', ru: 'Я учитель', en: 'I’m a teacher' })}</b><small>{t({ uk: 'Google або пошта', ru: 'Google или почта', en: 'Google or email' })}</small></span>
      </button>
      <div className="login-pick__or"><span>{t({ uk: 'або', ru: 'или', en: 'or' })}</span></div>
      <button type="button" className="login-pick__google" onClick={google} disabled={gBusy}>
        <svg viewBox="0 0 48 48" aria-hidden="true" width="22" height="22"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17.5z"/><path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.3.8-4.7l-7.8-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.8l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z"/></svg>
        {gBusy ? '…' : t({ uk: 'Увійти через Google', ru: 'Войти через Google', en: 'Continue with Google' })}
      </button>
    </div>
  );

  return (
    <div className="login-pick__form">
      <button type="button" className="login-pick__back" onClick={() => pick(null)}>← {t({ uk: 'Назад', ru: 'Назад', en: 'Back' })}</button>
      {by === 'phone' ? (
        <>
          <PinLogin />
          <button type="button" className="login-pick__other" onClick={() => pick('email')}>{t({ uk: 'Реєструвався сам через пошту чи Google? Увійти тут', ru: 'Регистрировался сам через почту или Google? Войти здесь', en: 'Signed up yourself with email or Google? Log in here' })}</button>
        </>
      ) : <><h2 className="login-pick__h">{t({ uk: 'Вхід для вчителя', ru: 'Вход для учителя', en: 'Teacher login' })}</h2>{children}</>}
    </div>
  );
}
