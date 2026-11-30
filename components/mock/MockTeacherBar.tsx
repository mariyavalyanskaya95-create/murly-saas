'use client';
// Панель вчителя на пробному НМТ: обрати учня, «Зупинилися тут» (запис у «Що було на уроці»)
// і «Задати додому» поточний Task або весь варіант. Учні й гості панелі не бачать.
import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import type { MockVariant } from '@/lib/mock/types';
import { WhenPicker, WhoPicker, localDue, dueIso } from '@/components/teacher/AssignPicker';

type St = { id: string; name: string; nmt?: boolean; archived?: boolean };
type Note = { id: string; studentId: string; text: string; at: string; files?: { url: string; name: string }[] };

const api = (op: string, p: unknown) => fetch('/api/teacher', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op, p }) }).then((r) => r.ok).catch(() => false);
const uid = () => (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `x${Date.now()}${Math.random().toString(16).slice(2)}`);

export default function MockTeacherBar({ v, cur, ti, range, onGo }: { v: MockVariant; cur: number; ti: number; range: [number, number]; onGo: (n: number) => void }) {
  const t = useT();
  const [students, setStudents] = useState<St[] | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [sid, setSid] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [groups, setGroups] = useState<{ id: string; name: string; studentIds: string[] }[]>([]);
  const [hw, setHw] = useState<null | 'task' | 'all'>(null);
  const [who, setWho] = useState<string[]>([]);
  const [due, setDue] = useState(localDue(3));
  const path = `/nmt/mock/${v.id}`;

  useEffect(() => {
    fetch('/api/teacher', { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (!d) return;
      const list: St[] = (d.students || []).filter((s: St) => !s.archived);
      if (!list.length && !d.teacher) return; // учень або гість
      list.sort((a, b) => Number(!!b.nmt) - Number(!!a.nmt) || a.name.localeCompare(b.name));
      setStudents(list); setNotes(d.notes || []); setGroups(d.groups || []);
      let s0 = ''; try { s0 = localStorage.getItem('murly:lk-student') || ''; } catch { /* */ }
      setSid(list.some((s) => s.id === s0) ? s0 : (list.find((s) => s.nmt)?.id ?? ''));
    }).catch(() => {});
  }, []);
  if (!students) return null;

  const pick = (id: string) => { setSid(id); setMsg(''); try { localStorage.setItem('murly:lk-student', id); } catch { /* */ } };
  const st = students.find((s) => s.id === sid);
  const mark = notes.filter((n) => n.studentId === sid && (n.files ?? []).some((f) => f.url.startsWith(path))).sort((a, b) => (a.at < b.at ? 1 : -1))[0];
  const markQ = mark ? Number(new URL(mark.files!.find((f) => f.url.startsWith(path))!.url, 'https://x').searchParams.get('q') || 0) : 0;
  const flash = (m: string) => { setMsg(m); window.setTimeout(() => setMsg(''), 4000); };

  const saveMark = async () => {
    if (!st) return; setBusy(true);
    const n = cur + 1; const at = new Date().toISOString();
    const text = t({ uk: `Пробний НМТ, варіант ${v.id}: зупинилися на завданні ${n} (Task ${ti + 1}). Наступного разу продовжимо звідси.`, ru: `Пробный НМТ, вариант ${v.id}: остановились на задании ${n} (Task ${ti + 1}). В следующий раз продолжим отсюда.`, en: `NMT mock test ${v.id}: we stopped at question ${n} (Task ${ti + 1}). We will continue from here next time.` });
    const files = [{ url: `${path}?q=${n}`, name: t({ uk: `Пробний НМТ ${v.id} · завдання ${n}`, ru: `Пробный НМТ ${v.id} · задание ${n}`, en: `NMT mock ${v.id} · question ${n}` }) }];
    let ok: boolean;
    if (mark) { ok = await api('updateNote', { id: mark.id, patch: { text, files, at } }); if (ok) setNotes((ns) => ns.map((x) => (x.id === mark.id ? { ...x, text, files, at } : x))); }
    else { const id = uid(); ok = await api('addNote', { id, studentId: st.id, text, at, files }); if (ok) setNotes((ns) => [{ id, studentId: st.id, text, at, files }, ...ns]); }
    setBusy(false);
    flash(ok ? t({ uk: `Записано в «Що було на уроці» у ${st.name}.`, ru: `Записано в «Что было на уроке» у ${st.name}.`, en: `Saved to ${st.name}'s lesson log.` }) : t({ uk: 'Не вдалося зберегти. Спробуй ще раз.', ru: 'Не удалось сохранить. Попробуй ещё раз.', en: 'Could not save. Please try again.' }));
  };

  const giveHw = async (whole: boolean) => {
    const to = students.filter((s) => who.includes(s.id));
    if (!to.length) return; setBusy(true);
    const [a, b] = range;
    const title = whole
      ? t({ uk: `Пробний НМТ №${v.id}`, ru: `Пробный НМТ №${v.id}`, en: `NMT mock test ${v.id}` })
      : t({ uk: `Пробний НМТ №${v.id}: Task ${ti + 1} (завдання ${a}-${b})`, ru: `Пробный НМТ №${v.id}: Task ${ti + 1} (задания ${a}-${b})`, en: `NMT mock ${v.id}: Task ${ti + 1} (questions ${a}-${b})` });
    const instructions = whole ? undefined : t({ uk: `Зроби завдання ${a}-${b}. Решту можна не робити.`, ru: `Сделай задания ${a}-${b}. Остальное можно не делать.`, en: `Do questions ${a}-${b}. You can skip the rest.` });
    const res = await Promise.all(to.map((s) => api('addHomework', { id: uid(), studentId: s.id, title, instructions, kind: 'mock', game: v.id, direction: whole ? undefined : `q${a}`, due: dueIso(due), status: 'assigned', createdAt: new Date().toISOString() })));
    setBusy(false);
    const ok = res.every(Boolean);
    if (ok) setHw(null);
    flash(ok ? t({ uk: `Задано: ${to.map((s) => s.name).join(', ')}.`, ru: `Задано: ${to.map((s) => s.name).join(', ')}.`, en: `Assigned: ${to.map((s) => s.name).join(', ')}.` }) : t({ uk: 'Не вдалося задати. Спробуй ще раз.', ru: 'Не удалось задать. Попробуй ещё раз.', en: 'Could not assign. Try again.' }));
  };


  return (
    <div className="mk-tbar">
      <div className="mk-tbar__row">
        <b><Icon id="d-kid" />{t({ uk: 'Урок з учнем', ru: 'Урок с учеником', en: 'Lesson with' })}:</b>
        <select value={sid} onChange={(e) => pick(e.target.value)} aria-label={t({ uk: 'Учень', ru: 'Ученик', en: 'Student' })}>
          <option value="">{t({ uk: 'Обери учня', ru: 'Выбери ученика', en: 'Choose a student' })}</option>
          {students.map((s) => <option key={s.id} value={s.id}>{s.name}{s.nmt ? ' · НМТ' : ''}</option>)}
        </select>
        {mark && markQ > 0 && <span className="mk-tbar__mark">{t({ uk: `Минулого разу: завдання ${markQ}`, ru: `В прошлый раз: задание ${markQ}`, en: `Last time: question ${markQ}` })} <button type="button" className="t-link-btn" onClick={() => onGo(markQ - 1)}>{t({ uk: 'перейти', ru: 'перейти', en: 'go there' })}</button></span>}
      </div>
      {st && (
        <div className="mk-tbar__row">
          <button type="button" className="mu-btn mu-btn--lime t-btn-sm" disabled={busy} onClick={saveMark}><Icon id="e-pencil" />{t({ uk: `Зупинилися тут (завдання ${cur + 1})`, ru: `Остановились здесь (задание ${cur + 1})`, en: `We stopped here (question ${cur + 1})` })}</button>
          <button type="button" className={`mu-btn t-btn-sm ${hw === 'task' ? 'mu-btn--lime' : ''}`} onClick={() => { setHw(hw === 'task' ? null : 'task'); setWho(sid ? [sid] : []); }}>{t({ uk: `Задати додому Task ${ti + 1} (${range[0]}-${range[1]})`, ru: `Задать домой Task ${ti + 1} (${range[0]}-${range[1]})`, en: `Homework: Task ${ti + 1} (${range[0]}-${range[1]})` })}</button>
          <button type="button" className={`mu-btn t-btn-sm ${hw === 'all' ? 'mu-btn--lime' : ''}`} onClick={() => { setHw(hw === 'all' ? null : 'all'); setWho(sid ? [sid] : []); }}>{t({ uk: 'Задати весь варіант', ru: 'Задать весь вариант', en: 'Homework: whole test' })}</button>
        </div>
      )}
      {hw && (
        <div className="t-assign">
          <WhoPicker students={students} groups={groups} ids={who} setIds={setWho} />
          <WhenPicker value={due} onChange={setDue} />
          <div className="t-assign__go"><button type="button" className="mu-btn t-btn-sm" onClick={() => setHw(null)}>{t({ uk: 'Скасувати', ru: 'Отмена', en: 'Cancel' })}</button>
            <button type="button" className="mu-btn mu-btn--lime t-btn-sm" disabled={busy || !who.length} onClick={() => giveHw(hw === 'all')}>{t({ uk: 'Задати', ru: 'Задать', en: 'Assign' })}{who.length > 1 ? ` (${who.length})` : ''}</button></div>
        </div>
      )}
      {msg && <p className="mk-tbar__msg" role="status">{msg}</p>}
      {!st && <p className="t-muted" style={{ margin: 0, fontSize: 13 }}>{t({ uk: 'Обери учня: тоді можна зберегти, де зупинилися (з’явиться в «Що було на уроці»), і задати завдання додому.', ru: 'Выбери ученика: тогда можно сохранить, где остановились (появится в «Что было на уроке»), и задать задание домой.', en: 'Choose a student to save where you stopped (it appears in the lesson log) and to give homework.' })}</p>}
    </div>
  );
}
