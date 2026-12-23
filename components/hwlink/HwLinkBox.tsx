'use client';
// Учитель: зробити посилання на домашку й надіслати його куди зручно. Учня додавати не потрібно.
import { useState } from 'react';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import type { Section } from '@/lib/exercise';

export default function HwLinkBox({ title, items }: { title: string; items: Section[] }) {
  const t = useT();
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(false);
  const [copied, setCopied] = useState(false);
  if (!items.some((s) => s.type !== 'voice' && s.tasks?.length)) return null;
  const text = t({ uk: `Домашка з англійської: ${title}`, ru: `Домашка по английскому: ${title}`, en: `English homework: ${title}` });
  const copy = async (u = url) => { try { await navigator.clipboard.writeText(`${text}\n${u}`); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* посилання видно в полі */ } };
  const make = async () => {
    setBusy(true); setErr(false);
    const j = await fetch('/api/hw-links', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'create', p: { title, items } }) }).then((r) => r.json()).catch(() => ({}));
    setBusy(false);
    if (j.url) { setUrl(j.url); copy(j.url); try { localStorage.setItem('murly:hwlink-made', '1'); } catch { /* */ } } else setErr(true);
  };
  return (
    <div className="hwl-box">
      <b>{t({ uk: 'Домашка за посиланням', ru: 'Домашка по ссылке', en: 'Homework by link' })}</b>
      <p className="t-muted">{t({ uk: 'Учень відкриє вправи уроку без реєстрації, а результат прийде тобі.', ru: 'Ученик откроет упражнения урока без регистрации, а результат придёт тебе.', en: 'The student opens the lesson exercises without signing up, and you get the result.' })}</p>
      {!url ? <button type="button" className="mu-btn mu-btn--lime" disabled={busy} onClick={make}><Icon id="d-send" />{t({ uk: 'Зробити посилання', ru: 'Сделать ссылку', en: 'Make a link' })}</button> : (
        <>
          <input readOnly value={url} onFocus={(e) => e.currentTarget.select()} aria-label={t({ uk: 'Посилання на домашку', ru: 'Ссылка на домашку', en: 'Homework link' })} />
          <div className="hwl-row">
            <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={() => copy()}>{copied ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати', ru: 'Копировать', en: 'Copy' })}</button>
            <a className="mu-btn t-btn-sm" href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Telegram</a>
            <a className="mu-btn t-btn-sm" href={`viber://forward?text=${encodeURIComponent(`${text} ${url}`)}`}>Viber</a>
            <a className="t-link-btn" href="/teacher/review?view=links">{t({ uk: 'Де будуть результати', ru: 'Где будут результаты', en: 'Where to see results' })}</a>
          </div>
        </>
      )}
      {err && <p className="t-neg" role="alert">{t({ uk: 'Не вийшло. Спробуй ще раз.', ru: 'Не получилось. Попробуй ещё раз.', en: 'That did not work. Try again.' })}</p>}
    </div>
  );
}
