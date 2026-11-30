'use client';
// Панель вчителя на пробному НМТ: обрати учня, «Зупинилися тут» (запис у «Що було на уроці»)
// і «Задати додому» поточний Task або весь варіант. Учні й гості панелі не бачать.
import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import type { MockVariant } from '@/lib/mock/types';

type St = { id: string; name: string; nmt?: boolean; archived?: boolean };
type Note = { id: string; studentId: string; text: string; at: string; files?: { url: string; name: string }[] };

const api = (op: string, p: unknown) => fetch('/api/teacher', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op, p }) }).then((r) => r.ok).catch(() => false);
const uid = () => (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `x${Date.now()}${Math.random().toString(16).slice(2)}`);
const dueIn3 = () => { const d = new Date(); d.setDate(d.getDate() + 3); d.setHours(20, 0, 0, 0); return d.toISOString(); };

export default function MockTeacherBar({ v, cur, ti, range, onGo }: { v: MockVariant; cur: number; ti: number; range: [number, number]; onGo: (n: number) => void }) {
  const t = useT();
  const [students, setStudents] = useState<St[] | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [sid, setSid] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const path = `/nmt/mock/${v.id}`;

  useEffect(() => {
    fetch('/api/teacher', { credentials: 'same-origin' }).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (!d) return;
      const list: St[] = (d.students || []).filter((s: St) => !s.archived);
      if (!list.length && !d.teacher) return; // учень або гість
      list.sort((a, b) => Number(!!b.nmt) - Number(!!a.nmt) || a.name.localeCompare(b.name));
      setStudents(list); setNotes(d.notes || []);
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
    if (!st) return; setBusy(true);
    const [a, b] = range;
    const title = whole
      ? t({ uk: `Пробний НМТ №${v.id}`, ru: `Пробный НМТ №${v.id}`, en: `NMT mock test ${v.id}` })
      : t({ uk: `Пробний НМТ №${v.id}: Task ${ti + 1} (завдання ${a}-${b})`, ru: `Пробный НМТ №${v.id}: Task ${ti + 1} (задания ${a}-${b})`, en: `NMT mock ${v.id}: Task ${ti + 1} (questions ${a}-${b})` });
    const instructions = whole ? undefined : t({ uk: `Зроби завдання ${a}-${b}. Решту можна не робити.`, ru: `Сделай задания ${a}-${b}. Остальное можно не делать.`, en: `Do questions ${a}-${b}. You can skip the rest.` });
    const ok = await api('addHomework', { id: uid(), studentId: st.id, title, instructions, kind: 'mock', game: v.id, direction: whole ? undefined : `q${a}`, due: dueIn3(), status: 'assigned', createdAt: new Date().toISOString() });
    setBusy(false);
    flash(ok ? t({ uk: `Задано ${st.name}: «${title}», здати за 3 дні.`, ru: `Задано ${st.name}: «${title}», сдать за 3 дня.`, en: `Assigned to ${st.name}: "${title}", due in 3 days.` }) : t({ uk: 'Не вдалося задати. Спробуй ще раз.', ru: 'Не удалось задать. Попробуй ещё раз.', en: 'Could not assign. Please try again.' }));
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
          <button type="button" className="mu-btn t-btn-sm" disabled={busy} onClick={() => giveHw(false)}>{t({ uk: `Задати додому Task ${ti + 1} (${range[0]}-${range[1]})`, ru: `Задать домой Task ${ti + 1} (${range[0]}-${range[1]})`, en: `Homework: Task ${ti + 1} (${range[0]}-${range[1]})` })}</button>
          <button type="button" className="mu-btn t-btn-sm" disabled={busy} onClick={() => giveHw(true)}>{t({ uk: 'Задати весь варіант', ru: 'Задать весь вариант', en: 'Homework: whole test' })}</button>
        </div>
      )}
      {msg && <p className="mk-tbar__msg" role="status">{msg}</p>}
      {!st && <p className="t-muted" style={{ margin: 0, fontSize: 13 }}>{t({ uk: 'Обери учня: тоді можна зберегти, де зупинилися (з’явиться в «Що було на уроці»), і задати завдання додому.', ru: 'Выбери ученика: тогда можно сохранить, где остановились (появится в «Что было на уроке»), и задать задание домой.', en: 'Choose a student to save where you stopped (it appears in the lesson log) and to give homework.' })}</p>}
    </div>
  );
}
