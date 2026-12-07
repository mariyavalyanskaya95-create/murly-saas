'use client';
// Кабінет учня: що буде на найближчому уроці (план від учителя)
import { useEffect, useState } from 'react';
import Icon from '../Icon';
import { useT } from '../LangProvider';
import { AgendaCard, type AgendaItem } from './AgendaView';

export default function StudentAgenda() {
  const t = useT();
  const [d, setD] = useState<{ lesson?: { start: string }; items: AgendaItem[] } | null>(null);
  useEffect(() => { fetch('/api/agenda?mine=1').then((r) => (r.ok ? r.json() : null)).then((j) => j && setD(j)).catch(() => {}); }, []);
  if (!d?.lesson || !d.items.length) return null;
  const loc = t.lang === 'en' ? 'en-GB' : t.lang === 'ru' ? 'ru-RU' : 'uk-UA';
  const st = new Date(d.lesson.start);
  const today = st.toDateString() === new Date().toDateString();
  const when = today ? `${t({ uk: 'сьогодні о', ru: 'сегодня в', en: 'today at' })} ${st.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })}` : st.toLocaleString(loc, { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  return (
    <div className="t-card ag-student">
      <h2><Icon id="e-board" />{t({ uk: 'На уроці', ru: 'На уроке', en: 'In the lesson' })} <span className="t-muted">{when}</span></h2>
      <div className="ag-board ag-board--sm">{d.items.map((it, i) => <div key={it.id} className="ag-board__cell"><AgendaCard it={it} n={i + 1} /></div>)}</div>
    </div>
  );
}
