'use client';
// Купівля міні-продукту: пошта покупця. Поки немає ФОП, оплата переказом за реквізитами (якщо їх вписано), інакше список очікування.
import { useState } from 'react';
import { useT } from '../LangProvider';

export default function BuyForm({ product, price }: { product: string; price: number }) {
  const t = useT();
  const [email, setEmail] = useState('');
  const [st, setSt] = useState<'idle' | 'busy' | 'soon' | 'pay' | 'err' | 'bad' | 'manual' | 'claimed'>('idle');
  const [man, setMan] = useState<{ details: string; amount: number; code: string; token: string } | null>(null);
  const [copied, setCopied] = useState('');
  const copy = (k: string, v: string) => { navigator.clipboard?.writeText(v).then(() => { setCopied(k); setTimeout(() => setCopied(''), 1500); }).catch(() => {}); };
  const claim = async () => {
    if (!man) return;
    setSt('busy');
    const r = await fetch('/api/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'claim', token: man.token }) }).catch(() => null);
    setSt(r?.ok ? 'claimed' : 'manual');
  };
  const go = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setSt('bad');
    setSt('busy');
    try {
      const r = await fetch('/api/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'order', product, email, lang: t.lang }) });
      const j = await r.json();
      if (j.payUrl) { window.location.href = j.payUrl; return setSt('pay'); }
      if (j.manual) { setMan({ details: j.details, amount: j.amount, code: j.code, token: j.token }); return setSt('manual'); }
      setSt(j.ok ? 'soon' : 'err');
    } catch { setSt('err'); }
  };
  if (st === 'claimed') return <p className="shop-ok">{t({ uk: 'Дякуємо! Ми перевіримо переказ і надішлемо матеріали на твою пошту, зазвичай протягом кількох годин. Якщо лист не прийде, глянь у «Спам».', ru: 'Спасибо! Мы проверим перевод и пришлём материалы на твою почту, обычно в течение нескольких часов. Если письмо не придёт, загляни в «Спам».', en: 'Thank you! We will check the transfer and email you the materials, usually within a few hours. If the email does not arrive, check your spam folder.' })}</p>;
  if (man && (st === 'manual' || st === 'busy')) return (
    <div className="shop-pay">
      <p><b>{t({ uk: 'Оплата переказом', ru: 'Оплата переводом', en: 'Pay by bank transfer' })}</b></p>
      <div className="shop-pay__row"><span>{t({ uk: 'Сума', ru: 'Сумма', en: 'Amount' })}</span><b>{man.amount} ₴</b></div>
      <div className="shop-pay__row"><span>{t({ uk: 'Реквізити', ru: 'Реквизиты', en: 'Payment details' })}</span><b className="shop-pay__det">{man.details}</b>
        <button type="button" className="mu-textlink" onClick={() => copy('d', man.details)}>{copied === 'd' ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати', ru: 'Копировать', en: 'Copy' })}</button></div>
      <div className="shop-pay__row"><span>{t({ uk: 'Коментар до переказу', ru: 'Комментарий к переводу', en: 'Payment reference' })}</span><b>{man.code}</b>
        <button type="button" className="mu-textlink" onClick={() => copy('c', man.code)}>{copied === 'c' ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати', ru: 'Копировать', en: 'Copy' })}</button></div>
      <small className="t-muted">{t({ uk: 'Після переказу натисни кнопку нижче. Ми перевіримо оплату й надішлемо матеріали на пошту.', ru: 'После перевода нажми кнопку ниже. Мы проверим оплату и пришлём материалы на почту.', en: 'After the transfer, press the button below. We will check the payment and email you the materials.' })}</small>
      <button type="button" className="mu-btn mu-btn--lime" disabled={st === 'busy'} onClick={claim}>{t({ uk: 'Я оплатив(ла)', ru: 'Я оплатил(а)', en: 'I have paid' })}</button>
    </div>
  );
  if (st === 'soon') return <p className="shop-ok">{t({ uk: 'Готово! Онлайн-оплату ми саме підключаємо. Щойно вона запрацює, надішлемо на твою пошту посилання на оплату, а після неї одразу всі матеріали.', ru: 'Готово! Онлайн-оплату мы как раз подключаем. Как только она заработает, пришлём на твою почту ссылку на оплату, а после неё сразу все материалы.', en: 'Done! We are connecting online payments right now. As soon as they work, we will email you a payment link, and right after it all the materials.' })}</p>;
  return (
    <form className="shop-buy" onSubmit={go}>
      <label htmlFor="shop-email">{t({ uk: 'Пошта, куди надіслати матеріали', ru: 'Почта, куда прислать материалы', en: 'Email to send the materials to' })}</label>
      <div className="shop-buy__row">
        <input id="shop-email" type="email" required autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setSt('idle'); }} placeholder="name@gmail.com" />
        <button type="submit" className="mu-btn mu-btn--lime" disabled={st === 'busy'}>{t({ uk: `Купити за ${price} ₴`, ru: `Купить за ${price} ₴`, en: `Buy for ${price} ₴` })}</button>
      </div>
      {st === 'bad' && <small className="shop-err">{t({ uk: 'Перевір пошту', ru: 'Проверь почту', en: 'Check your email' })}</small>}
      {st === 'err' && <small className="shop-err">{t({ uk: 'Не вийшло, спробуй ще раз', ru: 'Не получилось, попробуй ещё раз', en: 'Something went wrong, try again' })}</small>}
      <small className="t-muted">{t({ uk: 'Після оплати файли для друку прийдуть на пошту. Купуєш один раз, доступ назавжди.', ru: 'После оплаты файлы для печати придут на почту. Покупаешь один раз, доступ навсегда.', en: 'After payment, the printable files arrive in your inbox. Buy once, keep forever.' })}</small>
    </form>
  );
}
