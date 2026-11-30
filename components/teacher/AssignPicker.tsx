'use client';
// Одне й те саме «Кому» і «До коли» для будь-якої домашки: урок, НМТ, копія, гра.
// Компоненти без сховища: список учнів і груп передаємо пропсами, тож працюють і поза кабінетом.
import { useState } from 'react';
import { useT } from '@/components/LangProvider';

type St = { id: string; name: string };
type Gr = { id: string; name: string; studentIds: string[] };

const p2 = (n: number) => String(n).padStart(2, '0');
export const localDue = (days: number) => {
  const d = new Date(); d.setDate(d.getDate() + days); d.setHours(20, 0, 0, 0);
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}T${p2(d.getHours())}:${p2(d.getMinutes())}`;
};
export const dueIso = (v: string) => (v ? new Date(v).toISOString() : undefined);

// Кому: групи першими (клік обирає всіх учасників), далі учні
export function WhoPicker({ students, groups = [], ids, setIds }: { students: St[]; groups?: Gr[]; ids: string[]; setIds: (v: string[]) => void }) {
  const t = useT();
  const has = (g: Gr) => g.studentIds.length > 0 && g.studentIds.every((x) => ids.includes(x));
  const toggleGroup = (g: Gr) => setIds(has(g) ? ids.filter((x) => !g.studentIds.includes(x)) : Array.from(new Set([...ids, ...g.studentIds])));
  return (
    <div className="t-assign__row">
      <small>{t({ uk: 'Кому', ru: 'Кому', en: 'Who' })}</small>
      <div className="g-chips" style={{ justifyContent: 'flex-start' }} role="group" aria-label={t({ uk: 'Кому', ru: 'Кому', en: 'Who' })}>
        {groups.filter((g) => g.studentIds.length).map((g) => (
          <button key={g.id} type="button" aria-pressed={has(g)} className={`g-chip t-assign__group ${has(g) ? 'is-on' : ''}`} onClick={() => toggleGroup(g)}>{has(g) ? '✓ ' : ''}{g.name}</button>
        ))}
        {students.map((s) => { const on = ids.includes(s.id); return (
          <button key={s.id} type="button" aria-pressed={on} className={`g-chip ${on ? 'is-on' : ''}`} onClick={() => setIds(on ? ids.filter((x) => x !== s.id) : [...ids, s.id])}>{on ? '✓ ' : ''}{s.name}</button>
        ); })}
      </div>
    </div>
  );
}

// До коли: три швидкі варіанти й «Інша дата»
export function WhenPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const t = useT();
  const opts = [
    { d: 1, l: t({ uk: 'Завтра', ru: 'Завтра', en: 'Tomorrow' }) },
    { d: 3, l: t({ uk: 'Через 3 дні', ru: 'Через 3 дня', en: 'In 3 days' }) },
    { d: 7, l: t({ uk: 'Через тиждень', ru: 'Через неделю', en: 'In a week' }) },
  ];
  const match = opts.find((o) => localDue(o.d) === value);
  const [custom, setCustom] = useState(!match && Boolean(value));
  return (
    <div className="t-assign__row">
      <small>{t({ uk: 'Здати до', ru: 'Сдать до', en: 'Due' })}</small>
      <div className="g-chips" style={{ justifyContent: 'flex-start' }} role="group" aria-label={t({ uk: 'Здати до', ru: 'Сдать до', en: 'Due' })}>
        {opts.map((o) => { const on = !custom && localDue(o.d) === value; return (
          <button key={o.d} type="button" aria-pressed={on} className={`g-chip ${on ? 'is-on' : ''}`} onClick={() => { setCustom(false); onChange(localDue(o.d)); }}>{o.l}</button>
        ); })}
        <button type="button" aria-pressed={custom} className={`g-chip ${custom ? 'is-on' : ''}`} onClick={() => setCustom(true)}>{t({ uk: 'Інша дата', ru: 'Другая дата', en: 'Other date' })}</button>
        {custom && <input type="datetime-local" value={value} onChange={(e) => onChange(e.target.value)} aria-label={t({ uk: 'Дата', ru: 'Дата', en: 'Date' })} />}
      </div>
    </div>
  );
}
