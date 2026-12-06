'use client';
import { useEffect, useMemo, useState } from 'react';
import { useT } from '@/components/LangProvider';
import { LEVELS } from '@/lib/trial';

// Вибір часу й форма заявки на пробний урок
export default function TrialBook({ slug, trialMin, teacher }: { slug: string; trialMin: number; teacher: string }) {
  const t = useT();
  const [slots, setSlots] = useState<string[] | null>(null);
  const [day, setDay] = useState('');
  const [slot, setSlot] = useState('');
  const [f, setF] = useState({ name: '', contact: '', age: '', level: '', goal: '', note: '', website: '' });
  const [st, setSt] = useState<'idle' | 'busy' | 'done' | 'err' | 'taken'>('idle');
  const loc = t.lang === 'en' ? 'en-GB' : t.lang === 'ru' ? 'ru-RU' : 'uk-UA';

  const load = () => fetch(`/api/trial?slug=${encodeURIComponent(slug)}`).then((r) => r.json()).then((j) => setSlots(Array.isArray(j.slots) ? j.slots : [])).catch(() => setSlots([]));
  useEffect(() => { load(); }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps

  const days = useMemo(() => {
    const m = new Map<string, string[]>();
    for (const s of slots ?? []) { const d = new Date(s).toLocaleDateString('sv-SE'); m.set(d, [...(m.get(d) ?? []), s]); }
    return [...m.entries()];
  }, [slots]);
  useEffect(() => { if (days.length && !days.some(([d]) => d === day)) setDay(days[0][0]); }, [days]); // eslint-disable-line react-hooks/exhaustive-deps

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (st === 'busy') return;
    setSt('busy');
    const r = await fetch('/api/trial', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, slug, slot: slot || null, lang: t.lang }) }).catch(() => null);
    if (r?.ok) { setSt('done'); return; }
    if (r?.status === 409) { setSt('taken'); setSlot(''); load(); return; }
    setSt('err');
  };
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  if (st === 'done') {
    return (
      <div id="book" className="tp-book tp-book--done">
        <h2>{t({ uk: 'Заявку надіслано', ru: 'Заявка отправлена', en: 'Request sent' })}</h2>
        <p>{t({ uk: `${teacher} отримає її і напише вам, щоб підтвердити час.`, ru: `${teacher} получит её и напишет вам, чтобы подтвердить время.`, en: `${teacher} will get it and message you to confirm the time.` })}</p>
      </div>
    );
  }

  const cur = days.find(([d]) => d === day)?.[1] ?? [];
  return (
    <form id="book" className="tp-book" onSubmit={send}>
      <h2>{t({ uk: 'Записатися на пробний урок', ru: 'Записаться на пробный урок', en: 'Book a trial lesson' })}</h2>
      <p className="tp-muted">{t({ uk: `${trialMin} хвилин онлайн. Час показано у вашому поясі.`, ru: `${trialMin} минут онлайн. Время показано в вашем поясе.`, en: `${trialMin} minutes online. Times are in your time zone.` })}</p>

      {slots === null ? <p className="tp-muted">…</p> : days.length === 0 ? (
        <p className="tp-muted">{t({ uk: 'Вільного часу на найближчі два тижні немає. Залиште заявку, і вчитель запропонує час.', ru: 'Свободного времени на ближайшие две недели нет. Оставьте заявку, и учитель предложит время.', en: 'No free times in the next two weeks. Leave a request and the teacher will suggest a time.' })}</p>
      ) : (
        <>
          <div className="tp-days" role="tablist">
            {days.map(([d, list]) => {
              const dt = new Date(list[0]);
              return (
                <button key={d} type="button" role="tab" aria-selected={d === day} className={`tp-day ${d === day ? 'is-on' : ''}`} onClick={() => { setDay(d); setSlot(''); }}>
                  <small>{dt.toLocaleDateString(loc, { weekday: 'short' })}</small>
                  <b>{dt.getDate()}</b>
                  <small>{dt.toLocaleDateString(loc, { month: 'short' })}</small>
                </button>
              );
            })}
          </div>
          <div className="tp-times">
            {cur.map((s) => (
              <button key={s} type="button" className={`tp-time ${s === slot ? 'is-on' : ''}`} aria-pressed={s === slot} onClick={() => setSlot(s === slot ? '' : s)}>
                {new Date(s).toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })}
              </button>
            ))}
          </div>
        </>
      )}
      {st === 'taken' && <p className="tp-err">{t({ uk: 'Цей час щойно зайняли. Оберіть інший.', ru: 'Это время только что заняли. Выберите другое.', en: 'This time was just taken. Please pick another.' })}</p>}

      <div className="tp-fields">
        <label>{t({ uk: 'Ім’я учня', ru: 'Имя ученика', en: 'Student’s name' })}<input required minLength={2} maxLength={80} value={f.name} onChange={set('name')} autoComplete="name" /></label>
        <label>{t({ uk: 'Telegram, Viber або телефон', ru: 'Telegram, Viber или телефон', en: 'Telegram, Viber or phone' })}<input required minLength={5} maxLength={120} value={f.contact} onChange={set('contact')} placeholder="@name / +380…" /></label>
        <label>{t({ uk: 'Вік', ru: 'Возраст', en: 'Age' })}<input maxLength={40} value={f.age} onChange={set('age')} inputMode="numeric" /></label>
        <label>{t({ uk: 'Рівень', ru: 'Уровень', en: 'Level' })}
          <select value={f.level} onChange={set('level')}>
            <option value="">{t({ uk: 'Не знаю', ru: 'Не знаю', en: 'Not sure' })}</option>
            {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </label>
        <label className="tp-wide">{t({ uk: 'Яка мета', ru: 'Какая цель', en: 'Your goal' })}<input maxLength={300} value={f.goal} onChange={set('goal')} placeholder={t({ uk: 'Напр.: НМТ, розмовна, підтягнути оцінки', ru: 'Напр.: НМТ, разговорный, подтянуть оценки', en: 'E.g. exam, speaking, school grades' })} /></label>
        <label className="tp-wide">{t({ uk: 'Коментар', ru: 'Комментарий', en: 'Comment' })}<textarea rows={2} maxLength={600} value={f.note} onChange={set('note')} /></label>
        <input className="tp-hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={set('website')} />
      </div>
      {st === 'err' && <p className="tp-err">{t({ uk: 'Не вийшло надіслати. Спробуйте ще раз.', ru: 'Не получилось отправить. Попробуйте ещё раз.', en: 'Could not send. Please try again.' })}</p>}
      <button className="mu-btn mu-btn--lime tp-send" type="submit" disabled={st === 'busy'}>
        {slot ? t({ uk: 'Записатися', ru: 'Записаться', en: 'Book' }) : t({ uk: 'Залишити заявку', ru: 'Оставить заявку', en: 'Send request' })}
      </button>
    </form>
  );
}
