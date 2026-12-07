'use client';
// Подяка будь-якою сумою: банка monobank (якщо є) або переказ на картку з кнопкою «Скопіювати»
import { useState } from 'react';
import { useT } from '../LangProvider';

const SUMS = [50, 100, 200, 500];
export default function ThanksBox({ details, jar }: { details: string; jar: string }) {
  const t = useT();
  const [sum, setSum] = useState(100);
  const [copied, setCopied] = useState('');
  const card = (details.match(/\d[\d ]{14,22}\d/) || [''])[0].replace(/\s/g, '');
  const copy = (k: string, v: string) => { navigator.clipboard?.writeText(v).then(() => { setCopied(k); setTimeout(() => setCopied(''), 1500); }).catch(() => {}); };
  return (
    <div className="t-card thanks-box">
      {jar ? (
        <>
          <p><b>{t({ uk: 'Найпростіше: банка monobank', ru: 'Проще всего: банка monobank', en: 'Easiest: monobank jar' })}</b></p>
          <p className="t-muted">{t({ uk: 'Будь-яка картка, Apple Pay або Google Pay. Суму обираєш сам(а).', ru: 'Любая карта, Apple Pay или Google Pay. Сумму выбираешь сам(а).', en: 'Any card, Apple Pay or Google Pay. You choose the amount.' })}</p>
          <a href={jar} target="_blank" rel="noopener noreferrer" className="mu-btn mu-btn--lime mu-btn--lg">{t({ uk: 'Підтримати Murly', ru: 'Поддержать Murly', en: 'Support Murly' })}</a>
        </>
      ) : null}
      {card && (
        <div className="thanks-card">
          <p><b>{jar ? t({ uk: 'Або переказом на картку', ru: 'Или переводом на карту', en: 'Or by card transfer' }) : t({ uk: 'Переказ на картку', ru: 'Перевод на карту', en: 'Card transfer' })}</b></p>
          <div className="rq-chips">{SUMS.map((s) => <button key={s} type="button" aria-pressed={sum === s} className={`g-chip ${sum === s ? 'is-on' : ''}`} onClick={() => setSum(s)}>{s} ₴</button>)}</div>
          <div className="shop-pay__row"><span>{t({ uk: 'Картка', ru: 'Карта', en: 'Card' })}</span><b>{card.replace(/(\d{4})(?=\d)/g, '$1 ')}</b><button type="button" className="mu-textlink" onClick={() => copy('c', card)}>{copied === 'c' ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Скопіювати', ru: 'Скопировать', en: 'Copy' })}</button></div>
          <div className="shop-pay__row"><span>{t({ uk: 'Сума', ru: 'Сумма', en: 'Amount' })}</span><b>{sum} ₴</b><button type="button" className="mu-textlink" onClick={() => copy('s', String(sum))}>{copied === 's' ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Скопіювати', ru: 'Скопировать', en: 'Copy' })}</button></div>
          <small className="t-muted">{t({ uk: 'Скопіюй номер, відкрий застосунок свого банку і зроби переказ. Коментар можна не писати. Дякуємо!', ru: 'Скопируй номер, открой приложение своего банка и сделай перевод. Комментарий можно не писать. Спасибо!', en: 'Copy the number, open your banking app and make a transfer. No comment needed. Thank you!' })}</small>
        </div>
      )}
    </div>
  );
}
