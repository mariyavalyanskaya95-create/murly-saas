'use client';
// Кнопка для вчителя на будь-якому завданні сайту (граматика, ігри, кросворди, пісні, уроки…):
// «Зробили з учнем» записує сторінку в «Що було на уроці», і вона з'являється в кабінеті учня.
// Лише вчителю, лише на комп'ютері (на телефоні не захаращуємо екран).
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useT } from './LangProvider';

type Who = { role: 'guest' | 'teacher' | 'student'; students?: { id: string; name: string }[] };
const LAST = 'murly-wordpick-student';
const SHOW = /^\/(activities|baby-english|cartoons|challenge|cheatsheets|crosswords|games|grammar|grammar-book|heroes|irregular-verbs|learn|lessons\/|level-test|nmt\/|practice|scary-stories|series|sheet|shorts|songs|stories|tongue-twisters|quiz)/;
const HIDE = /^\/nmt\/mock\//; // у пробного НМТ своя панель вчителя
let whoP: Promise<Who> | null = null;
const who = (): Promise<Who> => (whoP ??= fetch('/api/word-pick').then((r) => r.json() as Promise<Who>).catch((): Who => ({ role: 'guest' })));

export default function DoneWithStudent() {
  const t = useT();
  const path = usePathname() || '/';
  const [me, setMe] = useState<Who | null>(null);
  const [open, setOpen] = useState(false);
  const [sid, setSid] = useState('');
  const [state, setState] = useState<'' | 'saving' | 'ok' | 'err'>('');
  const fit = SHOW.test(path) && !HIDE.test(path);

  useEffect(() => {
    if (!fit || me) return;
    if (window.innerWidth < 760) return;
    if (!/__client_uat=[1-9]/.test(document.cookie)) return; // не увійшов: нічого не питаємо в сервера
    who().then((w) => {
      setMe(w);
      let last = ''; try { last = localStorage.getItem(LAST) ?? ''; } catch { /* */ }
      if (w.students?.length) setSid(w.students.some((s) => s.id === last) ? last : w.students[0].id);
    });
  }, [fit, me]);
  useEffect(() => { setOpen(false); setState(''); }, [path]);

  if (!fit || me?.role !== 'teacher' || !me.students?.length) return null;

  const title = () => {
    const h = document.querySelector('main h1, h1')?.textContent?.trim();
    return (h || document.title.replace(/\s*\|\s*Murly.*$/i, '')).slice(0, 120);
  };
  const save = async () => {
    if (!sid) return; setState('saving');
    const name = title();
    const url = path + window.location.search;
    const id = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now());
    const text = t({ uk: `Зробили на уроці: ${name}`, ru: `Сделали на уроке: ${name}`, en: `Done in the lesson: ${name}` });
    const r = await fetch('/api/teacher', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'addNote', p: { id, studentId: sid, text, at: new Date().toISOString(), files: [{ url, name }] } }) }).catch(() => null);
    setState(r?.ok ? 'ok' : 'err');
    if (r?.ok) window.setTimeout(() => { setOpen(false); setState(''); }, 2500);
  };
  const st = me.students.find((s) => s.id === sid);

  return (
    <div data-nopick style={{ position: 'fixed', left: 14, bottom: 14, zIndex: 44, display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', maxWidth: 'calc(100vw - 90px)' }}>
      {!open ? (
        <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={() => setOpen(true)}>{t({ uk: '+ Зробили з учнем', ru: '+ Сделали с учеником', en: '+ Done with a student' })}</button>
      ) : (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', background: '#fff', border: '1.5px solid var(--mu-ink)', borderRadius: 16, padding: '8px 10px', boxShadow: '0 6px 20px rgba(27,33,64,.15)' }}>
          {state === 'ok' ? (
            <span role="status">{t({ uk: `Записано в кабінет: ${st?.name ?? ''}`, ru: `Записано в кабинет: ${st?.name ?? ''}`, en: `Saved for ${st?.name ?? ''}` })}</span>
          ) : (
            <>
              <span>{t({ uk: 'Записати в «Що було на уроці»', ru: 'Записать в «Что было на уроке»', en: 'Add to the lesson log' })}</span>
              {me.students.length > 1 && <select value={sid} onChange={(e) => { setSid(e.target.value); try { localStorage.setItem(LAST, e.target.value); } catch { /* */ } }} aria-label={t({ uk: 'Учень', ru: 'Ученик', en: 'Student' })}>{me.students.map((s) => <option key={s.id} value={s.id}>{s.name || '…'}</option>)}</select>}
              <button type="button" className="mu-btn mu-btn--lime t-btn-sm" disabled={state === 'saving'} onClick={save}>{state === 'err' ? t({ uk: 'Ще раз', ru: 'Ещё раз', en: 'Try again' }) : t({ uk: 'Записати', ru: 'Записать', en: 'Save' })}</button>
              <button type="button" className="mu-btn t-btn-sm" onClick={() => { setOpen(false); setState(''); }}>{t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' })}</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
