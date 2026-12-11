'use client';
// Учень приєднується до вчителя за спільним посиланням: ім'я, телефон, рівень → одразу в кабінет
import { useState } from 'react';
import { useClerk, useSignIn } from '@clerk/nextjs';
import { useT } from './LangProvider';
import { fmtPhone } from '@/lib/pin-login';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

export default function JoinTeacherForm({ code }: { code: string }) {
  const t = useT();
  const { signIn, setActive, isLoaded } = useSignIn();
  const clerk = useClerk();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [level, setLevel] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [done, setDone] = useState<{ pin: string; phone: string; ticket: string } | null>(null);

  const enter = async (ticket: string) => {
    try {
      if (clerk.user) await clerk.signOut().catch(() => null);
      const res = await signIn!.create({ strategy: 'ticket', ticket });
      if (res.status === 'complete' && res.createdSessionId) { await setActive!({ session: res.createdSessionId }); window.location.href = '/student'; return; }
    } catch { /* квиток живе 5 хвилин: якщо не вийшло, учень зайде за номером і PIN */ }
    window.location.href = '/sign-in';
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setErr('');
    try {
      const r = await fetch('/api/join-teacher', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, name, phone, level: level || 'A2' }) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ticket) { setDone({ pin: d.pin, phone: d.phone, ticket: d.ticket }); setBusy(false); return; }
      setErr(d.error === 'exists'
        ? t({ uk: 'Ти вже є у вчителя. Заходь за своїм номером і PIN. Забув PIN? Спитай у вчителя.', ru: 'Ты уже есть у учителя. Заходи по своему номеру и PIN. Забыл PIN? Спроси у учителя.', en: 'You are already on your teacher’s list. Log in with your number and PIN. Forgot the PIN? Ask your teacher.' })
        : d.error === 'phone' ? t({ uk: 'Перевір номер телефону.', ru: 'Проверь номер телефона.', en: 'Check the phone number.' })
        : d.error === 'name' ? t({ uk: 'Напиши ім’я.', ru: 'Напиши имя.', en: 'Type your name.' })
        : d.error === 'not_found' ? t({ uk: 'Посилання не працює. Попроси вчителя надіслати нове.', ru: 'Ссылка не работает. Попроси учителя прислать новую.', en: 'This link doesn’t work. Ask your teacher for a new one.' })
        : t({ uk: 'Не вийшло. Спробуй ще раз трохи пізніше.', ru: 'Не получилось. Попробуй ещё раз чуть позже.', en: 'Something went wrong. Try again a bit later.' }));
    } catch {
      setErr(t({ uk: 'Немає з’єднання. Спробуй ще раз.', ru: 'Нет соединения. Попробуй ещё раз.', en: 'No connection. Try again.' }));
    }
    setBusy(false);
  };

  if (done) return (
    <div className="pin-login" style={{ margin: '0 auto', textAlign: 'center' }}>
      <h2>{t({ uk: 'Готово! Запам’ятай свій вхід', ru: 'Готово! Запомни свой вход', en: 'Done! Remember your login' })}</h2>
      <p style={{ margin: 0 }}>{t({ uk: 'Номер', ru: 'Номер', en: 'Number' })}: <b>{fmtPhone(done.phone)}</b></p>
      <p style={{ margin: 0, fontSize: 40, fontWeight: 800, letterSpacing: '.2em' }}>PIN {done.pin}</p>
      <p className="t-muted" style={{ margin: 0 }}>{t({ uk: 'Зроби скриншот. З цим номером і PIN заходиш на murly.com.ua з будь-якого телефона.', ru: 'Сделай скриншот. С этим номером и PIN заходишь на murly.com.ua с любого телефона.', en: 'Take a screenshot. Use this number and PIN to log in to murly.com.ua from any phone.' })}</p>
      <button type="button" className="mu-btn mu-btn--lime mu-btn--lg" onClick={() => enter(done.ticket)} disabled={!isLoaded}>{t({ uk: 'У мій кабінет', ru: 'В мой кабинет', en: 'Go to my space' })}</button>
    </div>
  );

  return (
    <form className="pin-login" style={{ margin: '0 auto', textAlign: 'left' }} onSubmit={submit}>
      <label>{t({ uk: 'Ім’я і прізвище', ru: 'Имя и фамилия', en: 'First and last name' })}
        <input required minLength={2} maxLength={60} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t({ uk: 'Олена Коваль', ru: 'Елена Коваль', en: 'Emma Brown' })} />
      </label>
      <label>{t({ uk: 'Номер телефону (твій або батьків)', ru: 'Номер телефона (твой или родителей)', en: 'Phone number (yours or a parent’s)' })}
        <input type="tel" inputMode="tel" autoComplete="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+380 67 123 45 67" />
      </label>
      <div style={{ display: 'grid', gap: 6 }}>
        <b>{t({ uk: 'Твій рівень', ru: 'Твой уровень', en: 'Your level' })}</b>
        <div className="g-chips" style={{ justifyContent: 'flex-start' }}>
          {LEVELS.map((l) => <button key={l} type="button" className={`g-chip ${level === l ? 'is-on' : ''}`} onClick={() => setLevel(l)}>{l}</button>)}
          <button type="button" className={`g-chip ${level === '' ? 'is-on' : ''}`} onClick={() => setLevel('')}>{t({ uk: 'Не знаю', ru: 'Не знаю', en: 'Not sure' })}</button>
        </div>
      </div>
      {err && <p className="t-neg" role="alert">{err}</p>}
      <button type="submit" className="mu-btn mu-btn--lime mu-btn--lg" disabled={busy}>{busy ? '…' : t({ uk: 'Приєднатися', ru: 'Присоединиться', en: 'Join' })}</button>
    </form>
  );
}
