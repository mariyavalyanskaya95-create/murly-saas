'use client';
// Словник учня просто на уроці: учитель відкриває панель на будь-якій сторінці, пише англійське слово,
// переклад підставляється сам, Enter додає слово учню. Учень бачить нові слова в «Моєму словнику» без перезавантаження.
import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Icon from './Icon';
import { useT } from './LangProvider';
import { speakEn } from '@/lib/speak';

type St = { id: string; name: string; tr?: 'uk' | 'ru' };
type W = { id: string; en: string; uk: string; at?: string };
const LAST = 'murly-wordpick-student';
const TRL = 'murly-lessondict-tr';

export default function LessonDict() {
  const t = useT();
  const path = usePathname();
  const [students, setStudents] = useState<St[] | null>(null);
  const [open, setOpen] = useState(false);
  const [sid, setSid] = useState('');
  const [to, setTo] = useState<'uk' | 'ru'>('uk');
  const [en, setEn] = useState('');
  const [tr, setTr] = useState('');
  const [touched, setTouched] = useState(false); // учитель сам правив переклад: не перезаписуємо
  const [opts, setOpts] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [words, setWords] = useState<W[]>([]);
  const [msg, setMsg] = useState('');
  const inp = useRef<HTMLInputElement>(null);

  // показуємо кнопку лише вчителю з учнями
  useEffect(() => {
    fetch('/api/word-pick').then((r) => r.json()).then((d) => {
      if (d.role !== 'teacher' || !d.students?.length) return;
      setStudents(d.students);
      let last = ''; try { last = localStorage.getItem(LAST) || ''; } catch {}
      const first: St = d.students.find((s: St) => s.id === last) ?? d.students[0];
      setSid(first.id);
      let saved = ''; try { saved = localStorage.getItem(TRL) || ''; } catch {}
      setTo(first.tr ?? (saved === 'ru' ? 'ru' : t.lang === 'ru' ? 'ru' : 'uk'));
    }).catch(() => {});
  }, [t.lang]);

  const load = useCallback((id: string) => {
    if (!id) return;
    fetch(`/api/word-pick?list=${encodeURIComponent(id)}`).then((r) => r.json()).then((d) => setWords(d.words ?? [])).catch(() => {});
  }, []);
  useEffect(() => { if (open && sid) load(sid); }, [open, sid, load]);
  useEffect(() => { if (open) setTimeout(() => inp.current?.focus(), 50); }, [open]);

  const pickStudent = (id: string) => {
    setSid(id);
    try { localStorage.setItem(LAST, id); } catch {}
    const s = students?.find((x) => x.id === id);
    if (s?.tr) setTo(s.tr);
  };
  const pickLang = (l: 'uk' | 'ru') => { setTo(l); setTouched(false); try { localStorage.setItem(TRL, l); } catch {} };

  // автоматичний переклад, поки вчитель пише
  useEffect(() => {
    const w = en.trim();
    if (w.length < 2) { setOpts([]); if (!touched) setTr(''); return; }
    const timer = setTimeout(() => {
      fetch(`/api/dict?w=${encodeURIComponent(w)}&to=${to}`).then((r) => r.json()).then((d) => {
        const list: string[] = (d.translations ?? []).slice(0, 6);
        setOpts(list);
        if (!touched) setTr(list[0] ?? '');
      }).catch(() => {});
    }, 450);
    return () => clearTimeout(timer);
  }, [en, to, touched]);

  const add = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const w = en.trim(); const x = tr.trim();
    if (!w || !x || !sid || busy) return;
    setBusy(true); setMsg('');
    const r = await fetch('/api/word-pick', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ studentId: sid, en: w, uk: x }) })
      .then((res) => res.json()).catch(() => ({ error: 'net' }));
    setBusy(false);
    if (r.error) { setMsg(t({ uk: 'Не вдалося додати. Лише англійські літери, до 120 символів.', ru: 'Не удалось добавить. Только английские буквы, до 120 символов.', en: 'Could not add. English letters only, up to 120 characters.' })); return; }
    if (r.dup) setMsg(t({ uk: 'Це слово вже є у словнику.', ru: 'Это слово уже есть в словаре.', en: 'This word is already in the list.' }));
    else setWords((ws) => [{ id: r.id, en: w, uk: x, at: new Date().toISOString() }, ...ws]);
    setEn(''); setTr(''); setOpts([]); setTouched(false);
    inp.current?.focus();
  };

  const remove = async (id: string) => {
    setWords((ws) => ws.filter((w) => w.id !== id));
    await fetch(`/api/word-pick?id=${encodeURIComponent(id)}`, { method: 'DELETE' }).catch(() => {});
  };

  // на головній кнопка словника не потрібна: там тільки одна дія
  if (!students || path === '/') return null;
  const today = new Date().toDateString();
  const fresh = words.filter((w) => w.at && new Date(w.at).toDateString() === today);
  const older = words.filter((w) => !fresh.includes(w)).slice(0, 30);
  const row = (w: W) => (
    <li key={w.id}>
      <button type="button" className="t-icon-btn" onClick={() => speakEn(w.en, 0.9)} aria-label={t({ uk: 'Послухати', ru: 'Послушать', en: 'Listen' })}><Icon id="e-head" /></button>
      <span><b>{w.en}</b> <span className="t-muted">{w.uk}</span></span>
      <button type="button" className="t-icon-btn" onClick={() => remove(w.id)} aria-label={t({ uk: 'Прибрати', ru: 'Убрать', en: 'Remove' })}>✕</button>
    </li>
  );

  return (
    <>
      {!open && (
        <button type="button" className="ld-btn" onClick={() => setOpen(true)} data-nopick>
          <Icon id="e-abc" />{t({ uk: 'Словник', ru: 'Словарь', en: 'Words' })}
        </button>
      )}
      {open && (
        <aside className="ld-panel" data-nopick aria-label={t({ uk: 'Словник учня', ru: 'Словарь ученика', en: 'Student’s words' })}>
          <div className="ld-head">
            <h2>{t({ uk: 'Словник учня', ru: 'Словарь ученика', en: 'Student’s words' })}</h2>
            <button type="button" className="t-icon-btn" onClick={() => setOpen(false)} aria-label={t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' })}>✕</button>
          </div>
          <div className="ld-row">
            <select value={sid} onChange={(e) => pickStudent(e.target.value)} aria-label={t({ uk: 'Учень', ru: 'Ученик', en: 'Student' })}>
              {students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <span className="g-chips" style={{ margin: 0 }}>
              {(['uk', 'ru'] as const).map((l) => <button key={l} type="button" className={`g-chip ${to === l ? 'is-on' : ''}`} onClick={() => pickLang(l)}>{l === 'uk' ? 'УКР' : 'РУС'}</button>)}
            </span>
          </div>
          <form className="ld-form" onSubmit={add}>
            <input ref={inp} value={en} onChange={(e) => setEn(e.target.value)} placeholder="English" autoComplete="off" spellCheck={false} />
            <input value={tr} onChange={(e) => { setTr(e.target.value); setTouched(true); }} placeholder={t({ uk: 'Переклад з’явиться сам', ru: 'Перевод появится сам', en: 'Translation appears here' })} autoComplete="off" />
            {opts.length > 1 && (
              <div className="g-chips" style={{ justifyContent: 'flex-start', margin: 0 }}>
                {opts.map((o) => <button key={o} type="button" className={`g-chip ${tr === o ? 'is-on' : ''}`} onClick={() => { setTr(o); setTouched(true); }}>{o}</button>)}
              </div>
            )}
            <button type="submit" className="mu-btn mu-btn--lime t-btn-sm" disabled={!en.trim() || !tr.trim() || busy}>{t({ uk: 'Додати', ru: 'Добавить', en: 'Add' })} <small>Enter</small></button>
            {msg && <p className="t-muted" role="status">{msg}</p>}
          </form>
          <div className="ld-list">
            <h3>{t({ uk: 'Сьогодні', ru: 'Сегодня', en: 'Today' })} ({fresh.length})</h3>
            {fresh.length ? <ul>{fresh.map(row)}</ul> : <p className="t-muted">{t({ uk: 'Слова з цього уроку з’являться тут і одразу в кабінеті учня.', ru: 'Слова с этого урока появятся здесь и сразу в кабинете ученика.', en: 'Words from this lesson will appear here and in the student’s account.' })}</p>}
            {older.length > 0 && (<>
              <h3>{t({ uk: 'Раніше', ru: 'Раньше', en: 'Earlier' })}</h3>
              <ul>{older.map(row)}</ul>
            </>)}
          </div>
        </aside>
      )}
    </>
  );
}
