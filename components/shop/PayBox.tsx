'use client';
// Оплата переказом: реквізити, сума, код для коментаря і кнопка «Я оплатив(ла)»
import { useState } from 'react';
import { useT } from '../LangProvider';
import { track } from '@/lib/track';

export default function PayBox({ details, amount, code, token, auto, placed }: { details: string; amount: number; code: string; token: string; auto?: boolean; placed?: boolean }) {
  const t = useT();
  const [st, setSt] = useState<'idle' | 'busy' | 'done'>('idle');
  const [copied, setCopied] = useState('');
  const copy = (k: string, v: string) => { navigator.clipboard?.writeText(v).then(() => { setCopied(k); setTimeout(() => setCopied(''), 1500); }).catch(() => {}); };
  const claim = async () => {
    setSt('busy');
    const r = await fetch('/api/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'claim', token }) }).catch(() => null);
    if (r?.ok) track('shop_paid_claim', { value: amount, currency: 'UAH' });
    setSt(r?.ok ? 'done' : 'idle');
  };
  if (st === 'done') return <p className="shop-ok">{t({ uk: 'Дякуємо! Щойно оплата надійде, матеріали прийдуть на твою пошту. Якщо листа довго немає, глянь у «Спам».', ru: 'Спасибо! Как только оплата поступит, материалы придут на твою почту. Если письма долго нет, загляни в «Спам».', en: 'Thank you! As soon as the payment arrives, the materials will be emailed to you. If nothing comes for a while, check your spam folder.' })}</p>;
  const cp = (k: string, v: string) => <button type="button" className="mu-textlink" onClick={() => copy(k, v)}>{copied === k ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати', ru: 'Копировать', en: 'Copy' })}</button>;
  return (
    <div className="shop-pay">
      {placed ? (
        <>
          <p className="shop-pay__done"><b>{t({ uk: `Замовлення ${code} оформлено`, ru: `Заказ ${code} оформлен`, en: `Order ${code} placed` })}</b></p>
          <p className="t-muted">{t({ uk: 'Ці дані ми також надіслали тобі на пошту. Залишилось оплатити:', ru: 'Эти данные мы также отправили тебе на почту. Осталось оплатить:', en: 'We have also emailed you these details. All that is left is to pay:' })}</p>
        </>
      ) : <p><b>{t({ uk: 'Оплата переказом на картку', ru: 'Оплата переводом на карту', en: 'Pay by card transfer' })}</b></p>}
      <div className="shop-pay__row"><span>{t({ uk: 'Сума', ru: 'Сумма', en: 'Amount' })}</span><b>{amount} ₴</b>{cp('a', String(amount))}</div>
      <div className="shop-pay__row"><span>{t({ uk: 'Реквізити', ru: 'Реквизиты', en: 'Payment details' })}</span><b className="shop-pay__det">{details}</b>{cp('d', details.replace(/[^\d]/g, '').length >= 16 ? details.replace(/[^\d]/g, '').slice(0, 16) : details)}</div>
      <div className="shop-pay__row"><span>{t({ uk: 'Коментар до переказу', ru: 'Комментарий к переводу', en: 'Payment reference' })}</span><b>{code}</b>{cp('c', code)}</div>
      <small className="t-muted">{auto
        ? t({ uk: 'Обов’язково впиши код у коментар до переказу: тоді матеріали прийдуть на пошту автоматично за кілька хвилин.', ru: 'Обязательно впиши код в комментарий к переводу: тогда материалы придут на почту автоматически за несколько минут.', en: 'Be sure to put the code in the payment comment: then the materials arrive by email automatically within minutes.' })
        : t({ uk: 'Впиши код у коментар до переказу, а після оплати натисни кнопку нижче. Ми перевіримо й надішлемо матеріали на пошту.', ru: 'Впиши код в комментарий к переводу, а после оплаты нажми кнопку ниже. Мы проверим и пришлём материалы на почту.', en: 'Put the code in the payment comment, and after paying press the button below. We will check and email you the materials.' })}</small>
      <button type="button" className="mu-btn mu-btn--lime" disabled={st === 'busy'} onClick={claim}>{t({ uk: 'Я оплатив(ла)', ru: 'Я оплатил(а)', en: 'I have paid' })}</button>
    </div>
  );
}
