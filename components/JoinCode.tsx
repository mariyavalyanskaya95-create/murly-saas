'use client';
// «Є код від учителя?» — учень вводить код або вставляє посилання і переходить до запрошення
import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from './Icon';
import { useT } from './LangProvider';

export default function JoinCode() {
  const t = useT();
  const [v, setV] = useState('');
  const [bad, setBad] = useState(false);
  const uid = useId(); const inId = `mu-join-code${uid}`; const errId = `mu-join-err${uid}`;
  const router = useRouter();
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = v.trim();
    const code = (raw.match(/join\/([a-z0-9-]+)/i)?.[1] ?? raw).toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (code.length < 4) { setBad(true); return; }
    router.push(`/join/${code}`);
  };
  return (
    <form className="mu-join" onSubmit={go}>
      <label htmlFor={inId}>{t({ uk: 'Є код або посилання від учителя?', ru: 'Есть код или ссылка от учителя?', en: 'Got a code or link from your teacher?' })}</label>
      <div className="mu-join__row">
        <input id={inId} value={v} onChange={(e) => { setV(e.target.value); setBad(false); }} placeholder={t({ uk: 'Наприклад: k7m2qpx4', ru: 'Например: k7m2qpx4', en: 'For example: k7m2qpx4' })} autoComplete="off" spellCheck={false} aria-invalid={bad} aria-describedby={bad ? errId : undefined} />
        <button className="mu-btn mu-btn--lime" type="submit">{t({ uk: 'Приєднатися', ru: 'Присоединиться', en: 'Join' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span></button>
      </div>
      {bad && <p id={errId} className="mu-join__err" role="alert">{t({ uk: 'Перевір код: його дає вчитель, у ньому 8 літер і цифр.', ru: 'Проверь код: его даёт учитель, в нём 8 букв и цифр.', en: 'Check the code: your teacher gives it to you, it has 8 letters and numbers.' })}</p>}
      <p className="mu-join__alt"><a href="/sign-in?by=phone">{t({ uk: 'Учитель дав номер і PIN? Увійти тут', ru: 'Учитель дал номер и PIN? Войти здесь', en: 'Got a phone number and PIN? Log in here' })}</a></p>
    </form>
  );
}
