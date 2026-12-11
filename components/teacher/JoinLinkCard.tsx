'use client';
// Одне посилання для всіх учнів: вчитель кидає його в чат, учні самі додаються до нього
import { useEffect, useState } from 'react';
import Icon from '../Icon';
import { useT } from '../LangProvider';

export default function JoinLinkCard({ big = false }: { big?: boolean }) {
  const t = useT();
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [err, setErr] = useState(false);
  useEffect(() => { fetch('/api/join-link').then((r) => r.json()).then((j) => j.code ? setCode(j.code) : setErr(true)).catch(() => setErr(true)); }, []);

  const url = code ? `https://murly.com.ua/join/t/${code}` : '';
  const msg = t({
    uk: `Привіт! Наші заняття англійською тепер у Murly: розклад, домашка, слова й ігри в одному місці. Натисни на посилання, впиши ім’я й номер телефону, і ти одразу в своєму кабінеті: ${url}`,
    ru: `Привет! Наши занятия английским теперь в Murly: расписание, домашка, слова и игры в одном месте. Нажми на ссылку, впиши имя и номер телефона, и ты сразу в своём кабинете: ${url}`,
    en: `Hi! Our English lessons are now on Murly: schedule, homework, words and games in one place. Tap the link, type your name and phone number, and you’re in: ${url}`,
  });
  const copy = async () => { try { await navigator.clipboard.writeText(msg); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* */ } };
  const reset = async () => {
    if (!confirm(t({ uk: 'Зробити нове посилання? Старе перестане працювати.', ru: 'Сделать новую ссылку? Старая перестанет работать.', en: 'Make a new link? The old one will stop working.' }))) return;
    const j = await fetch('/api/join-link', { method: 'POST' }).then((r) => r.json()).catch(() => ({}));
    if (j.code) setCode(j.code);
  };

  return (
    <section className="t-card" style={big ? { border: '3px solid var(--mu-ink)', boxShadow: 'var(--mu-shadow-stamp)' } : undefined}>
      <h2><Icon id="d-team" />{t({ uk: 'Одне посилання для всіх учнів', ru: 'Одна ссылка для всех учеников', en: 'One link for all your students' })}</h2>
      <p className="t-muted" style={{ marginTop: 0 }}>{t({ uk: 'Надішліть його учням або батькам у Telegram чи Viber. Кожен сам впише ім’я та номер і з’явиться у вашому списку учнів з входом за номером і PIN.', ru: 'Отправьте её ученикам или родителям в Telegram или Viber. Каждый сам впишет имя и номер и появится в вашем списке учеников со входом по номеру и PIN.', en: 'Send it to students or parents in Telegram or Viber. Each one types a name and number and appears in your student list with a number and PIN login.' })}</p>
      {err ? <p className="t-neg">{t({ uk: 'Не вдалося отримати посилання. Оновіть сторінку.', ru: 'Не удалось получить ссылку. Обновите страницу.', en: 'Could not load the link. Refresh the page.' })}</p> : (
        <>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <input readOnly value={url || '…'} onFocus={(e) => e.currentTarget.select()} aria-label={t({ uk: 'Посилання для учнів', ru: 'Ссылка для учеников', en: 'Link for students' })} style={{ flex: '1 1 260px', font: 'inherit', padding: '10px 12px', border: '2px solid var(--mu-ink)', borderRadius: 12, background: '#fff' }} />
            <button type="button" className="mu-btn mu-btn--lime" onClick={copy} disabled={!code}>{copied ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати повідомлення', ru: 'Копировать сообщение', en: 'Copy the message' })}</button>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
            <a className="mu-btn" href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(msg.replace(url, '').trim())}`} target="_blank" rel="noreferrer">Telegram</a>
            <a className="mu-btn" href={`viber://forward?text=${encodeURIComponent(msg)}`}>Viber</a>
            <button type="button" className="t-link-btn" onClick={reset} disabled={!code}>{t({ uk: 'Нове посилання', ru: 'Новая ссылка', en: 'New link' })}</button>
          </div>
        </>
      )}
    </section>
  );
}
