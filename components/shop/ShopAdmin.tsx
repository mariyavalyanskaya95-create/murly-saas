'use client';
// Замовлення міні-продуктів (бачить лише власниця): підтвердити оплату й надіслати матеріали
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/lib/shop';
import { DOCS } from '@/lib/printables';

type O = { id: string; product: string; email: string; amount: number; status: string; created_at: string; token: string; code?: string };
const ST: Record<string, string> = { waitlist: 'чекає оплати (оплата ще не підключена)', pending: 'очікує оплату', claimed: 'каже, що оплатив: перевір переказ', paid: 'оплачено', sent: 'надіслано', cancelled: 'скасовано' };

export default function ShopAdmin({ mailOk }: { mailOk: boolean }) {
  const [list, setList] = useState<O[]>([]);
  const [msg, setMsg] = useState('');
  const [pay, setPay] = useState('');
  const [paySaved, setPaySaved] = useState('');
  const [mono, setMono] = useState(false);
  const payRef = useRef<HTMLTextAreaElement>(null);
  const [jar, setJar] = useState('');
  const load = () => fetch('/api/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'list' }) }).then((r) => r.json()).then((j) => { setList(j.orders || []); setPay(j.details || ''); setPaySaved(j.details || ''); setMono(Boolean(j.mono)); setJar(j.jar || ''); });
  const hook = async () => {
    setMsg('...');
    const j = await fetch('/api/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'monoHook' }) }).then((r) => r.json()).catch(() => null);
    setMsg(j?.ok ? 'Автоприйом monobank увімкнено: оплати з кодом у коментарі тепер підтверджуються самі' : `Не вдалося: ${j?.error || 'помилка'} ${j?.text || ''}`);
  };
  const savePay = async () => {
    // беремо те, що реально в полі (автозаповнення браузера не завжди повідомляє сторінку)
    const v = payRef.current?.value ?? pay;
    setMsg('Зберігаю…');
    const j = await fetch('/api/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'setPay', details: v }) }).then((r) => r.json()).catch(() => null);
    if (j?.ok) { setPay(j.details); setPaySaved(j.details); setMsg(j.details ? 'Реквізити збережено: покупці бачать їх після «Купити»' : 'Реквізити прибрано: покупці знову записуються в лист очікування'); }
    else setMsg('Не вдалося зберегти. Перевір інтернет і спробуй ще раз.');
  };
  const saveJar = async () => {
    const j = await fetch('/api/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'setJar', jar }) }).then((r) => r.json()).catch(() => null);
    setMsg(j?.ok ? (j.jar ? 'Банку збережено: вона на сторінці murly.com.ua/thanks' : 'Банку прибрано') : 'Посилання має бути таке: https://send.monobank.ua/jar/…');
  };
  useEffect(() => { load(); }, []);
  const act = async (op: string, id: string) => {
    setMsg('...');
    const j = await fetch('/api/shop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op, id }) }).then((r) => r.json());
    setMsg(j.ok ? 'Готово: лист надіслано' : `Помилка: ${j.error}`);
    load();
  };
  return (
    <div className="shop-admin">
      <h1>Магазин: замовлення</h1>
      {!mailOk && <p className="shop-err">Щоб листи надсилались, додай RESEND_API_KEY у Vercel.</p>}
      <div className="t-card shop-paybox">
        <h2>Куди надходять оплати</h2>
        <p className="t-muted">Впиши, куди переказувати: номер картки або IBAN і на кого. Покупець побачить ці реквізити, суму й код для коментаря, а після «Я оплатив» тобі прийде повідомлення в Telegram. Перевір переказ і натисни «Оплачено, надіслати»: матеріали підуть на пошту.</p>
        <textarea ref={payRef} rows={3} value={pay} autoComplete="off" onChange={(e) => setPay(e.target.value)} placeholder="Напр.: картка monobank 0000 0000 0000 0000, отримувач Ім’я Прізвище" />
        <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={savePay}>Зберегти реквізити</button>
        {paySaved && <p className="t-pos">Реквізити збережено. Покупці бачать їх після «Купити».</p>}
        <h3>Банка monobank для подяк (необов’язково)</h3>
        <p className="t-muted">Для сторінки «Подякувати Murly» (murly.com.ua/thanks): люди кидають будь-яку суму. Створи в застосунку monobank «Банку», натисни «Поділитися» і встав посилання сюди.</p>
        <div className="shop-jar"><input value={jar} onChange={(e) => setJar(e.target.value)} placeholder="https://send.monobank.ua/jar/..." /><button type="button" className="mu-btn t-btn-sm" onClick={saveJar}>Зберегти банку</button></div>
        <h3>Автоматично, без «Я оплатив»</h3>
        {mono
          ? <><p className="t-muted">Токен monobank додано. Натисни один раз, щоб банк повідомляв сайт про кожну оплату: тоді переказ з кодом у коментарі сам підтверджує замовлення й надсилає матеріали.</p><button type="button" className="mu-btn t-btn-sm" onClick={hook}>Увімкнути автоприйом monobank</button></>
          : <p className="t-muted">Якщо картка monobank: зайди на api.monobank.ua, увійди через застосунок і скопіюй свій токен. Додай його у Vercel як MONO_TOKEN і зроби Redeploy. Тоді тут з’явиться кнопка, і оплати підтверджуватимуться самі.</p>}
      </div>
      {msg && <p>{msg}</p>}
      <table className="pv-table">
        <thead><tr><th>Дата</th><th>Пошта</th><th>Продукт</th><th>Сума</th><th>Код</th><th>Статус</th><th /></tr></thead>
        <tbody>{list.map((o) => (
          <tr key={o.id}>
            <td>{new Date(o.created_at).toLocaleString('uk-UA')}</td><td>{o.email}</td>
            <td>{PRODUCTS.find((p) => p.id === o.product)?.name.uk || o.product}</td><td>{o.amount} ₴</td><td>{o.code}</td><td className={o.status === 'claimed' ? 'shop-claimed' : ''}>{ST[o.status] || o.status}</td>
            <td>{o.status === 'waitlist' && paySaved && <button type="button" className="mu-btn t-btn-sm" onClick={() => act('payMail', o.id)}>Надіслати лист з оплатою</button>}{['waitlist', 'pending', 'claimed'].includes(o.status) ? <button type="button" className="mu-btn t-btn-sm" onClick={() => { if (confirm(`Підтвердити оплату і надіслати матеріали на ${o.email}?`)) act('markPaid', o.id); }}>Оплачено, надіслати</button>
              : <button type="button" className="mu-btn t-btn-sm" onClick={() => act('resend', o.id)}>Надіслати ще раз</button>}</td>
          </tr>
        ))}</tbody>
      </table>
      <SheetAnswers />
      <h2>Перегляд матеріалів</h2>
      <ul>{Object.values(DOCS).map((d) => <li key={d.id}>{d.title.uk} · <Link href={`/print/${d.id}?lang=uk`} target="_blank">УКР</Link> · <Link href={`/print/${d.id}?lang=ru`} target="_blank">РУС</Link></li>)}</ul>
    </div>
  );
}

// Що люди пишуть в онлайн-тренажерах до матеріалів (QR-код у PDF)
type A = { doc: string; sid: string; item: string; answer: string; ok: boolean | null; updated_at: string; email?: string | null };
function SheetAnswers() {
  const [rows, setRows] = useState<A[] | null>(null);
  useEffect(() => {
    fetch('/api/sheet', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'admin' }) }).then((r) => r.json()).then((j) => setRows(j.rows || [])).catch(() => setRows([]));
  }, []);
  if (!rows) return null;
  const people = Object.values(rows.reduce<Record<string, { key: string; doc: string; who: string; last: string; n: number; right: number; texts: A[] }>>((acc, r) => {
    const k = `${r.doc}|${r.sid}`;
    const g = acc[k] ||= { key: k, doc: r.doc, who: r.email || `анонім ${r.sid.slice(0, 4)}`, last: r.updated_at, n: 0, right: 0, texts: [] };
    if (!r.item.startsWith('c')) { g.n++; if (r.ok) g.right++; if (r.ok === null || r.ok === false) g.texts.push(r); }
    return acc;
  }, {}));
  return (
    <>
      <h2>Тренажери: що пишуть люди</h2>
      {people.length === 0 ? <p>Поки ніхто не відповідав.</p> : (
        <table className="pv-table">
          <thead><tr><th>Коли</th><th>Хто</th><th>Матеріал</th><th>Відповіді</th><th>Що писали (свої речення і помилки)</th></tr></thead>
          <tbody>{people.map((g) => (
            <tr key={g.key}>
              <td>{new Date(g.last).toLocaleString('uk-UA')}</td><td>{g.who}</td><td>{DOCS[g.doc]?.title.uk || g.doc}</td>
              <td>{g.right} правильно з {g.n}</td>
              <td>{g.texts.slice(0, 6).map((x) => <div key={x.item}>{x.ok === false ? '(помилка) ' : ''}{x.answer}</div>)}</td>
            </tr>
          ))}</tbody>
        </table>
      )}
    </>
  );
}
