'use client';
// Панель вчителя над будь-яким завданням сайту (граматика, книжки, ігри, кросворди, пісні, уроки…), як над пробним НМТ:
// обрати учня → «Зробили на уроці» (запис у «Що було на уроці», з'являється в кабінеті учня) або «Задати додому».
// Бачить лише вчитель.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { useT } from './LangProvider';
import Icon from './Icon';
import { WhenPicker, WhoPicker, localDue, dueIso } from './teacher/AssignPicker';

type St = { id: string; name: string; archived?: boolean };
type Gr = { id: string; name: string; studentIds: string[] };
type Data = { students: St[]; groups: Gr[] };
const LAST = 'murly:lk-student';
const SHOW = /^\/(activities|baby-english|books\/|cartoons|challenge|cheatsheets|crosswords|games|grammar|grammar-book|heroes|irregular-verbs|learn|lessons\/|level-test|nmt\/|practice|scary-stories|series|sheet|shorts|songs|stories|tongue-twisters|quiz|word-search)/;
const HIDE = /^\/nmt\/mock\//; // у пробного НМТ своя панель
const api = (op: string, p: unknown) => fetch('/api/teacher', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op, p }) }).then((r) => r.ok).catch(() => false);
const uid = () => (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `x${Date.now()}${Math.random().toString(16).slice(2)}`);
let dataP: Promise<Data | null> | null = null;
const load = (): Promise<Data | null> => (dataP ??= fetch('/api/teacher', { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : null)).then((d): Data | null => {
  if (!d || !d.teacher) return null;
  return { students: ((d.students || []) as St[]).filter((s) => !s.archived).sort((a, b) => a.name.localeCompare(b.name)), groups: (d.groups || []) as Gr[] };
}).catch(() => null));

export default function DoneWithStudent() {
  const t = useT();
  const path = usePathname() || '/';
  const fit = SHOW.test(path) && !HIDE.test(path);
  const [data, setData] = useState<Data | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [sid, setSid] = useState('');
  const [hw, setHw] = useState(false);
  const [who, setWho] = useState<string[]>([]);
  const [due, setDue] = useState(localDue(3));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!fit) return;
    if (!/__client_uat[^=;]*=[1-9]/.test(document.cookie)) return; // не увійшов: сервер не питаємо
    load().then((d) => {
      if (!d?.students.length) return;
      setData(d);
      let s0 = ''; try { s0 = localStorage.getItem(LAST) || ''; } catch { /* */ }
      if (d.students.some((s) => s.id === s0)) setSid(s0);
    });
  }, [fit]);

  // панель стоїть першою всередині main, над завданням
  useEffect(() => {
    setHw(false); setMsg('');
    if (!fit || !data) { setHost(null); return; }
    const main = document.getElementById('main'); if (!main) return;
    const el = document.createElement('div'); el.style.cssText = 'max-width:1160px;margin:12px auto 0;padding:0 16px';
    main.prepend(el); setHost(el);
    return () => { el.remove(); };
  }, [fit, data, path]);

  if (!fit || !data || !host) return null;
  const st = data.students.find((s) => s.id === sid);
  const pick = (id: string) => { setSid(id); setMsg(''); try { localStorage.setItem(LAST, id); } catch { /* */ } };
  const flash = (m: string) => { setMsg(m); window.setTimeout(() => setMsg(''), 4000); };
  const title = () => {
    const h = document.querySelector('#main h1')?.textContent?.trim();
    return (h || document.title.replace(/\s*\|\s*Murly.*$/i, '')).replace(/\s+/g, ' ').slice(0, 120);
  };
  const url = () => path + window.location.search;

  const done = async () => {
    if (!st) return; setBusy(true);
    const name = title();
    const ok = await api('addNote', { id: uid(), studentId: st.id, text: t({ uk: `Зробили на уроці: ${name}`, ru: `Сделали на уроке: ${name}`, en: `Done in the lesson: ${name}` }), at: new Date().toISOString(), files: [{ url: url(), name }] });
    setBusy(false);
    flash(ok ? t({ uk: `Записано в «Що було на уроці» у ${st.name}.`, ru: `Записано в «Что было на уроке» у ${st.name}.`, en: `Saved to ${st.name}'s lesson log.` }) : t({ uk: 'Не вдалося зберегти. Спробуй ще раз.', ru: 'Не удалось сохранить. Попробуй ещё раз.', en: 'Could not save. Please try again.' }));
  };

  const give = async () => {
    const to = data.students.filter((s) => who.includes(s.id));
    if (!to.length) return; setBusy(true);
    const name = title();
    const link = `https://murly.com.ua${url()}`;
    const instructions = t({ uk: `Зроби на сайті: ${link}`, ru: `Сделай на сайте: ${link}`, en: `Do it on the site: ${link}` });
    const res = await Promise.all(to.map((s) => api('addHomework', { id: uid(), studentId: s.id, title: name, instructions, kind: 'text', due: dueIso(due), status: 'assigned', createdAt: new Date().toISOString() })));
    setBusy(false);
    const ok = res.every(Boolean);
    if (ok) setHw(false);
    flash(ok ? t({ uk: `Задано: ${to.map((s) => s.name).join(', ')}.`, ru: `Задано: ${to.map((s) => s.name).join(', ')}.`, en: `Assigned: ${to.map((s) => s.name).join(', ')}.` }) : t({ uk: 'Не вдалося задати. Спробуй ще раз.', ru: 'Не удалось задать. Попробуй ещё раз.', en: 'Could not assign. Try again.' }));
  };

  return createPortal(
    <div className="mk-tbar" data-nopick>
      <div className="mk-tbar__row">
        <b><Icon id="d-kid" />{t({ uk: 'Урок з учнем', ru: 'Урок с учеником', en: 'Lesson with' })}:</b>
        <select value={sid} onChange={(e) => pick(e.target.value)} aria-label={t({ uk: 'Учень', ru: 'Ученик', en: 'Student' })}>
          <option value="">{t({ uk: 'Обери учня', ru: 'Выбери ученика', en: 'Choose a student' })}</option>
          {data.students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        {st && <button type="button" className="mu-btn mu-btn--lime t-btn-sm" disabled={busy} onClick={done}><Icon id="e-pencil" />{t({ uk: 'Зробили на уроці', ru: 'Сделали на уроке', en: 'Done in the lesson' })}</button>}
        {st && <button type="button" className={`mu-btn t-btn-sm ${hw ? 'mu-btn--lime' : ''}`} onClick={() => { setHw(!hw); setWho([st.id]); }}>{t({ uk: 'Задати додому', ru: 'Задать домой', en: 'Homework' })}</button>}
      </div>
      {hw && (
        <div className="t-assign">
          <WhoPicker students={data.students} groups={data.groups} ids={who} setIds={setWho} />
          <WhenPicker value={due} onChange={setDue} />
          <div className="t-assign__go"><button type="button" className="mu-btn t-btn-sm" onClick={() => setHw(false)}>{t({ uk: 'Скасувати', ru: 'Отмена', en: 'Cancel' })}</button>
            <button type="button" className="mu-btn mu-btn--lime t-btn-sm" disabled={busy || !who.length} onClick={give}>{t({ uk: 'Задати', ru: 'Задать', en: 'Assign' })}{who.length > 1 ? ` (${who.length})` : ''}</button></div>
        </div>
      )}
      {msg && <p className="mk-tbar__msg" role="status">{msg}</p>}
      {!st && <p className="t-muted" style={{ margin: 0, fontSize: 13 }}>{t({ uk: 'Обери учня: тоді можна записати це завдання в «Що було на уроці» (з’явиться в кабінеті учня) або задати додому.', ru: 'Выбери ученика: тогда можно записать это задание в «Что было на уроке» (появится в кабинете ученика) или задать домой.', en: 'Choose a student to add this task to the lesson log (it appears in their account) or give it as homework.' })}</p>}
    </div>,
    host,
  );
}
