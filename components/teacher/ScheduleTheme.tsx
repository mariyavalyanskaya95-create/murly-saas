'use client';
import { useEffect, useState } from 'react';
import { useT } from '@/components/LangProvider';

// Колір сітки розкладу: живе в налаштуваннях, щоб не займати місце на сторінці розкладу
export default function ScheduleTheme() {
  const t = useT();
  const [theme, setTheme] = useState('lavender');
  useEffect(() => { try { const v = localStorage.getItem('murly:wg-theme'); if (v) setTheme(v); } catch { /* */ } }, []);
  const pick = (v: string) => { setTheme(v); try { localStorage.setItem('murly:wg-theme', v); } catch { /* */ } };
  const THEMES = [
    { id: 'lavender', name: t({ uk: 'Лаванда', ru: 'Лаванда', en: 'Lavender' }), c: '#E4E0FA' },
    { id: 'pink', name: t({ uk: 'Рожева', ru: 'Розовая', en: 'Pink' }), c: '#FBE0EA' },
    { id: 'blue', name: t({ uk: 'Блакитна', ru: 'Голубая', en: 'Blue' }), c: '#DCEBFA' },
    { id: 'green', name: t({ uk: 'Салатова', ru: 'Салатовая', en: 'Green' }), c: '#E2F3D2' },
    { id: 'yellow', name: t({ uk: 'Жовтенька', ru: 'Жёлтенькая', en: 'Yellow' }), c: '#FBF1C9' },
    { id: 'peach', name: t({ uk: 'Персикова', ru: 'Персиковая', en: 'Peach' }), c: '#FCE3D3' },
    { id: 'mint', name: t({ uk: "М'ятна", ru: 'Мятная', en: 'Mint' }), c: '#D6F2E8' },
  ];
  return (
    <div className="t-card">
      <h2>{t({ uk: 'Колір розкладу', ru: 'Цвет расписания', en: 'Schedule colour' })}</h2>
      <span className="wg-themes" role="radiogroup" aria-label={t({ uk: 'Колір розкладу', ru: 'Цвет расписания', en: 'Schedule colour' })}>
        {THEMES.map((x) => <button key={x.id} type="button" role="radio" aria-checked={theme === x.id} title={x.name} aria-label={x.name} className={`wg-swatch ${theme === x.id ? 'is-on' : ''}`} style={{ background: x.c }} onClick={() => pick(x.id)} />)}
      </span>
    </div>
  );
}
