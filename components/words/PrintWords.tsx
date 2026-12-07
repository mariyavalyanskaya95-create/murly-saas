'use client';
// Друк словника: усі слова, за день або за період. «Зберегти як PDF» у вікні друку.
import { useEffect, useMemo, useState } from 'react';
import { useT } from '../LangProvider';

type W = { id: string; en: string; uk: string; example?: string; at?: string };
const dayOf = (iso?: string) => { if (!iso) return ''; const d = new Date(iso); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export default function PrintWords({ id }: { id: string }) {
  const t = useT();
  const [words, setWords] = useState<W[] | null>(null);
  const [name, setName] = useState('');
  const [mode, setMode] = useState<'all' | 'day' | 'range'>('all');
  const [day, setDay] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [ex, setEx] = useState(true);
  const [hide, setHide] = useState<'' | 'tr' | 'en'>('');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const d = q.get('day'); if (d) { setMode('day'); setDay(d); }
    fetch(`/api/word-pick?list=${encodeURIComponent(id)}&all=1`).then((r) => (r.ok ? r.json() : { words: [] })).then((j) => { setWords(j.words || []); setName(j.name || ''); }).catch(() => setWords([]));
  }, [id]);

  const loc = t.lang === 'en' ? 'en-GB' : t.lang === 'ru' ? 'ru-RU' : 'uk-UA';
  const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
  const days = useMemo(() => {
    const m = new Map<string, number>();
    (words || []).forEach((w) => { const d = dayOf(w.at); if (d) m.set(d, (m.get(d) || 0) + 1); });
    return Array.from(m.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [words]);
  useEffect(() => { if (!day && days[0]) setDay(days[0][0]); }, [days, day]);

  const shown = useMemo(() => (words || []).filter((w) => {
    const d = dayOf(w.at);
    if (mode === 'day') return d === day;
    if (mode === 'range') return (!from || d >= from) && (!to || d <= to);
    return true;
  }).sort((a, b) => (a.at || '').localeCompare(b.at || '')), [words, mode, day, from, to]);
  const groups = useMemo(() => {
    const g: [string, W[]][] = [];
    shown.forEach((w) => { const d = dayOf(w.at); const last = g[g.length - 1]; if (last && last[0] === d) last[1].push(w); else g.push([d, [w]]); });
    return g;
  }, [shown]);
  const sub = mode === 'day' && day ? fmt(day) : mode === 'range' && (from || to) ? `${from ? fmt(from) : '…'} – ${to ? fmt(to) : '…'}` : t({ uk: 'Усі слова', ru: 'Все слова', en: 'All words' });

  return (
    <div className="pw">
      <div className="pw-bar no-print">
        <button type="button" className="t-back pw-back" onClick={() => (history.length > 1 ? history.back() : (window.location.href = '/dashboard'))}>← {t({ uk: 'Назад', ru: 'Назад', en: 'Back' })}</button>
        <div className="pw-modes" role="group">
          {(['all', 'day', 'range'] as const).map((m) => (
            <button key={m} type="button" className={`g-chip ${mode === m ? 'is-on' : ''}`} aria-pressed={mode === m} onClick={() => setMode(m)}>
              {m === 'all' ? t({ uk: 'Усі слова', ru: 'Все слова', en: 'All words' }) : m === 'day' ? t({ uk: 'За урок (дату)', ru: 'За урок (дату)', en: 'One lesson (date)' }) : t({ uk: 'За період', ru: 'За период', en: 'Date range' })}
            </button>
          ))}
        </div>
        {mode === 'day' && (
          <select className="pw-sel" value={day} onChange={(e) => setDay(e.target.value)}>
            {days.map(([d, n]) => <option key={d} value={d}>{fmt(d)} · {n}</option>)}
          </select>
        )}
        {mode === 'range' && (
          <div className="pw-range">
            <label>{t({ uk: 'з', ru: 'с', en: 'from' })} <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
            <label>{t({ uk: 'по', ru: 'по', en: 'to' })} <input type="date" value={to} onChange={(e) => setTo(e.target.value)} /></label>
          </div>
        )}
        <div className="pw-opts">
          <label><input type="checkbox" checked={ex} onChange={(e) => setEx(e.target.checked)} /> {t({ uk: 'Приклади', ru: 'Примеры', en: 'Examples' })}</label>
          <select className="pw-sel" value={hide} onChange={(e) => setHide(e.target.value as '' | 'tr' | 'en')} aria-label={t({ uk: 'Для самоперевірки', ru: 'Для самопроверки', en: 'Self-test' })}>
            <option value="">{t({ uk: 'Слово і переклад', ru: 'Слово и перевод', en: 'Word and translation' })}</option>
            <option value="tr">{t({ uk: 'Тест: сховати переклад', ru: 'Тест: скрыть перевод', en: 'Test: hide translation' })}</option>
            <option value="en">{t({ uk: 'Тест: сховати англійське', ru: 'Тест: скрыть английское', en: 'Test: hide English' })}</option>
          </select>
        </div>
        <button type="button" className="mu-btn mu-btn--lime" onClick={() => window.print()} disabled={!shown.length}>{t({ uk: 'Друк або PDF', ru: 'Печать или PDF', en: 'Print or PDF' })}</button>
        <p className="t-muted pw-hint">{t({ uk: 'Щоб отримати PDF, у вікні друку обери «Зберегти як PDF». На телефоні: «Поділитися» → «Друк» → «Зберегти».', ru: 'Чтобы получить PDF, в окне печати выбери «Сохранить как PDF». На телефоне: «Поделиться» → «Печать» → «Сохранить».', en: 'For a PDF choose “Save as PDF” in the print window.' })}</p>
      </div>

      <div className="pw-sheet">
        <header className="pw-head">
          <div><b>MURLY</b> · {t({ uk: 'Мій словник', ru: 'Мой словарь', en: 'My dictionary' })}{name ? `: ${name}` : ''}</div>
          <div className="pw-sub">{sub} · {shown.length} {t({ uk: 'сл.', ru: 'сл.', en: 'words' })}</div>
        </header>
        {words === null ? <p className="t-muted">{t({ uk: 'Завантажую…', ru: 'Загружаю…', en: 'Loading…' })}</p>
          : !shown.length ? <p className="t-muted">{t({ uk: 'За цей час слів немає.', ru: 'За это время слов нет.', en: 'No words for this period.' })}</p>
          : groups.map(([d, list]) => (
            <section key={d} className="pw-day">
              {mode !== 'day' && <h3>{d ? fmt(d) : ''}</h3>}
              <table className="pw-table">
                <tbody>
                  {list.map((w, i) => (
                    <tr key={w.id}>
                      <td className="pw-n">{i + 1}</td>
                      <td className="pw-en">{hide === 'en' ? '' : w.en}{ex && w.example && hide !== 'en' ? <small>{w.example}</small> : null}</td>
                      <td className="pw-tr">{hide === 'tr' ? '' : w.uk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
      </div>
    </div>
  );
}
