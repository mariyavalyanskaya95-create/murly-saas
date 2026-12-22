'use client';
// «Оплатив уроки» просто в картці учня: скільки уроків → сума рахується сама → записати.
// У режимі уроку сум не показуємо: учень може бачити екран.
import { useState } from 'react';
import Icon from '../Icon';
import { useT } from '../LangProvider';
import { useLessonMode } from '@/lib/lesson-mode';
import { balanceOf, fmtDate, fmtMoney, plural, useTeacher } from '@/lib/teacher-store';
import { paidUntil } from './StudentCard';

export default function QuickPay({ id }: { id: string }) {
  const t = useT();
  const { data, addPayment, removePayment } = useTeacher();
  const lesson = useLessonMode();
  const s = data.students.find((x) => x.id === id)!;
  const [open, setOpen] = useState(false);
  const [n, setN] = useState('');
  const [sum, setSum] = useState('');
  const [saved, setSaved] = useState<{ pay: string; text: string } | null>(null);
  const b = balanceOf(data, id);
  const debt = b < 0 ? Math.round(-b) : 0; // у базі суми цілі
  const les = (k: number) => `${k} ${plural(k, t.lang, { uk: ['урок', 'уроки', 'уроків'], ru: ['урок', 'урока', 'уроков'], en: ['lesson', 'lessons'] })}`;
  const pick = (v: string) => { setN(v); if (s.price) setSum(Number(v) > 0 ? String(Math.round(Number(v) * s.price)) : ''); };
  const amount = Math.round(Number(sum)); const count = Number(n);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!(amount > 0)) return;
    const what = count > 0 ? les(count) : sum && debt === amount ? t({ uk: 'весь борг', ru: 'весь долг', en: 'full balance' }) : '';
    const pu = paidUntil(data, id, amount);
    const till = pu?.until ? `${t({ uk: 'оплачено до', ru: 'оплачено до', en: 'paid until' })} ${fmtDate(pu.until, t.lang)}` : '';
    const pay = addPayment(id, amount, [what, till].filter(Boolean).join(' · ') || undefined);
    setSaved({ pay, text: [what || (lesson.on ? '' : fmtMoney(amount, t.lang)), till].filter(Boolean).join(', ') });
    setOpen(false); setN(''); setSum('');
  };

  return (
    <div className="t-qpay">
      {!open && <button type="button" className="mu-btn t-btn-sm" onClick={() => { setOpen(true); setSaved(null); }}><Icon id="d-money" />{t({ uk: 'Записати оплату уроків', ru: 'Записать оплату уроков', en: 'Record a lesson payment' })}</button>}
      {saved && <p role="status"><b className="t-pos">{t({ uk: 'Записано', ru: 'Записано', en: 'Saved' })}{saved.text ? `: ${saved.text}` : ''}</b> <button type="button" className="t-link-btn" onClick={() => { removePayment(saved.pay); setSaved(null); }}>{t({ uk: 'Скасувати', ru: 'Отменить', en: 'Undo' })}</button></p>}
      {open && (
        <form className="t-card" onSubmit={save}>
          <h2>{t({ uk: 'Скільки уроків оплачено?', ru: 'Сколько уроков оплачено?', en: 'How many lessons are paid?' })}</h2>
          {s.price > 0 && (
            <div className="g-chips" style={{ justifyContent: 'flex-start' }}>
              {[1, 4, 8, 12].map((k) => <button key={k} type="button" aria-pressed={n === String(k)} className={`g-chip ${n === String(k) ? 'is-on' : ''}`} onClick={() => pick(String(k))}>{les(k)}</button>)}
              {debt > 0 && <button type="button" className={`g-chip t-private ${!n && amount === debt ? 'is-on' : ''}`} onClick={() => { setN(''); setSum(String(debt)); }}>{t({ uk: 'Увесь борг', ru: 'Весь долг', en: 'Full balance' })}: {fmtMoney(debt, t.lang)}</button>}
            </div>
          )}
          <div className="t-paynew__row">
            {s.price > 0 && <label>{t({ uk: 'Або своя кількість', ru: 'Или своё количество', en: 'Or another number' })}<input type="number" min="0.5" step="0.5" inputMode="decimal" value={n} onChange={(e) => pick(e.target.value)} /></label>}
            <label className={s.price > 0 ? 't-private' : ''}>{t({ uk: 'Сума, ₴', ru: 'Сумма, ₴', en: 'Amount, ₴' })}<input type="number" min="1" inputMode="numeric" value={sum} onChange={(e) => setSum(e.target.value)} /></label>
          </div>
          {!s.price && <p className="t-muted">{t({ uk: 'Додай ціну заняття у «Зв’язок» → «Профіль», і сума рахуватиметься сама.', ru: 'Добавь цену занятия в «Связь» → «Профиль», и сумма будет считаться сама.', en: 'Set the lesson price in Contact → Profile and the amount will fill in by itself.' })}</p>}
          <div className="t-form__actions">
            <button type="button" className="mu-btn t-btn-sm" onClick={() => setOpen(false)}>{t({ uk: 'Скасувати', ru: 'Отмена', en: 'Cancel' })}</button>
            <button type="submit" className="mu-btn mu-btn--lime" disabled={!(amount > 0)}>{t({ uk: 'Записати', ru: 'Записать', en: 'Save' })}</button>
          </div>
        </form>
      )}
    </div>
  );
}
