'use client';
// Оплата замовлення: головна кнопка веде в банку monobank з готовою сумою і кодом, запасний шлях: переказ на картку.
// Поки сторінка відкрита, перевіряємо оплату і самі показуємо матеріали.
import { useEffect, useState } from 'react';
import { useT } from '../LangProvider';
import { track } from '@/lib/track';

const post = (body: object) => fetch('/api/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => (r.ok ? r.json() : null)).catch(() => null);

export default function PayBox({ details, amount, code, token, auto, placed, pay, claimed }: { details: string; amount: number; code: string; token: string; auto?: boolean; placed?: boolean; pay?: string; claimed?: boolean }) {
  const t = useT();
  const [st, setSt] = useState<'idle' | 'busy' | 'done'>(claimed ? 'done' : 'idle');
  const [copied, setCopied] = useState('');
  useEffect(() => {
    let n = 0; let stop = false;
    const id = setInterval(async () => {
      if (stop || document.hidden || ++n > 180) return;
      const j = await post({ op: 'status', token });
      if (j?.paid && !stop) { stop = true; clearInterval(id); track('purchase', { transaction_id: code, value: amount, currency: 'UAH' }); setTimeout(() => { window.location.href = `/get/${token}`; }, 600); }
    }, 5000);
    return () => { stop = true; clearInterval(id); };
  }, [token, code, amount]);
  const copy = (k: string, v: string) => { navigator.clipboard?.writeText(v).then(() => { setCopied(k); setTimeout(() => setCopied(''), 1500); }).catch(() => {}); };
  const claim = async () => {
    setSt('busy');
    const j = await post({ op: 'claim', token });
    if (j?.paid) { window.location.href = `/get/${token}`; return; }
    if (j?.ok) track('shop_paid_claim', { value: amount, currency: 'UAH' });
    setSt(j?.ok ? 'done' : 'idle');
  };
  if (st === 'done') return <p className="shop-ok">{t({ uk: 'Дякуємо! Щойно оплата надійде, матеріали з’являться на цій сторінці й прийдуть на твою пошту. Якщо листа довго немає, глянь у «Спам».', ru: 'Спасибо! Как только оплата поступит, материалы появятся на этой странице и придут на твою почту. Если письма долго нет, загляни в «Спам».', en: 'Thank you! As soon as the payment arrives, the materials will appear on this page and in your inbox. If nothing comes for a while, check your spam folder.' })}</p>;
  const cp = (k: string, v: string) => <button type="button" className="mu-textlink" onClick={() => copy(k, v)}>{copied === k ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати', ru: 'Копировать', en: 'Copy' })}</button>;
  const rows = (
    <>
      <div className="shop-pay__row"><span>{t({ uk: 'Сума', ru: 'Сумма', en: 'Amount' })}</span><b>{amount} ₴</b>{cp('a', String(amount))}</div>
      <div className="shop-pay__row"><span>{t({ uk: 'Реквізити', ru: 'Реквизиты', en: 'Payment details' })}</span><b className="shop-pay__det">{details}</b>{cp('d', details.replace(/[^\d]/g, '').length >= 16 ? details.replace(/[^\d]/g, '').slice(0, 16) : details)}</div>
      <div className="shop-pay__row"><span>{t({ uk: 'Коментар до переказу', ru: 'Комментарий к переводу', en: 'Payment reference' })}</span><b>{code}</b>{cp('c', code)}</div>
      <small className="t-muted">{auto
        ? t({ uk: 'Обов’язково впиши код у коментар до переказу: тоді матеріали прийдуть на пошту автоматично за кілька хвилин.', ru: 'Обязательно впиши код в комментарий к переводу: тогда материалы придут на почту автоматически за несколько минут.', en: 'Be sure to put the code in the payment comment: then the materials arrive by email automatically within minutes.' })
        : t({ uk: 'Впиши код у коментар до переказу, а після оплати натисни кнопку нижче. Ми перевіримо й надішлемо матеріали на пошту.', ru: 'Впиши код в комментарий к переводу, а после оплаты нажми кнопку ниже. Мы проверим и пришлём материалы на почту.', en: 'Put the code in the payment comment, and after paying press the button below. We will check and email you the materials.' })}</small>
    </>
  );
  return (
    <div className="shop-pay">
      {placed
        ? <p className="shop-pay__done"><b>{t({ uk: `Замовлення ${code} оформлено`, ru: `Заказ ${code} оформлен`, en: `Order ${code} placed` })}</b></p>
        : <p><b>{t({ uk: `Замовлення ${code}`, ru: `Заказ ${code}`, en: `Order ${code}` })}</b></p>}
      {pay ? (
        <>
          <a href={pay} target="_blank" rel="noopener noreferrer" className="mu-btn mu-btn--lime mu-btn--lg shop-pay__go" onClick={() => track('shop_pay_click', { value: amount, currency: 'UAH' })}>{t({ uk: `Оплатити ${amount} ₴`, ru: `Оплатить ${amount} ₴`, en: `Pay ${amount} ₴` })}</a>
          <small className="t-muted">{t({ uk: 'Картка будь-якого банку, Apple Pay або Google Pay. Сума і код замовлення вже вписані, не змінюй їх: за кодом ми впізнаємо твою оплату.', ru: 'Карта любого банка, Apple Pay или Google Pay. Сумма и код заказа уже вписаны, не меняй их: по коду мы узнаём твою оплату.', en: 'Any bank card, Apple Pay or Google Pay. The amount and order code are filled in, please keep them: the code is how we recognise your payment.' })}</small>
          <p className="shop-pay__after">{t({ uk: 'Після оплати повернись на цю сторінку. Матеріали відкриються тут і прийдуть на пошту.', ru: 'После оплаты вернись на эту страницу. Материалы откроются здесь и придут на почту.', en: 'After paying, come back to this page. The materials will open here and arrive in your inbox.' })}</p>
          <details className="shop-pay__alt"><summary>{t({ uk: 'Оплатити переказом на картку', ru: 'Оплатить переводом на карту', en: 'Pay by card transfer' })}</summary><div>{rows}</div></details>
        </>
      ) : rows}
      <button type="button" className="mu-btn" disabled={st === 'busy'} onClick={claim}>{t({ uk: 'Я оплатив(ла)', ru: 'Я оплатил(а)', en: 'I have paid' })}</button>
    </div>
  );
}
