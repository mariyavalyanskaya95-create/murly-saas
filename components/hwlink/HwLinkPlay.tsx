'use client';
// Домашка за посиланням: учень вписує ім'я, виконує, одразу бачить результат. Без входу.
import { useEffect, useMemo, useState } from 'react';
import ExerciseView from '@/components/exercise/ExerciseView';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import type { Answers, Section } from '@/lib/exercise';

type Result = { name: string; items: Section[]; answers: Answers; marks: Record<string, boolean>; score: number; total: number };
const newKey = () => (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Array.from({ length: 4 }, () => Math.random().toString(36).slice(2, 10).padEnd(8, '0')).join(''));

export default function HwLinkPlay({ token, title, instructions, teacher, closed, sections }: { token: string; title: string; instructions: string; teacher: string; closed: boolean; sections: Section[] }) {
  const t = useT();
  const [key, setKey] = useState('');
  const [name, setName] = useState('');
  const [answers, setAnswers] = useState<Answers>({});
  const [res, setRes] = useState<Result | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [sure, setSure] = useState(false);
  const store = `murly:hwl:${token}`;

  const call = (k: string, extra: object = {}) => fetch(`/api/h/${token}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key: k, ...extra }) }).then(async (r) => ({ ok: r.ok, j: await r.json().catch(() => ({})) }));

  // чернетка живе в цьому браузері, щоб оновлення сторінки не стерло відповіді
  useEffect(() => {
    let k = '';
    try { const s = JSON.parse(localStorage.getItem(store) || '{}'); k = s.key || ''; if (s.name) setName(s.name); if (s.answers) setAnswers(s.answers); } catch { /* */ }
    const had = Boolean(k); if (!k) k = newKey();
    setKey(k);
    if (had) call(k).then(({ ok, j }) => { if (ok && j.done) setRes(j as Result); }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store]);
  useEffect(() => { if (key) try { localStorage.setItem(store, JSON.stringify({ key, name, answers })); } catch { /* */ } }, [store, key, name, answers]);

  const slots = useMemo(() => sections.flatMap((s, si) => s.tasks.flatMap((x, ti) => { const f = (x.parts ?? []).flatMap((p, pi) => (p.t === 'text' ? [] : [`${si}.${ti}.${pi}`])); return f.length ? f : [`${si}.${ti}.0`]; })), [sections]);
  const filled = slots.filter((k) => String(answers[k] ?? '').trim()).length;

  const send = async () => {
    setErr('');
    if (name.trim().length < 2) { setErr(t({ uk: 'Впиши своє ім’я, щоб вчитель знав, чия це робота.', ru: 'Впиши своё имя, чтобы учитель знал, чья это работа.', en: 'Type your name so the teacher knows whose work it is.' })); document.getElementById('hwl-name')?.focus(); return; }
    if (!filled) { setErr(t({ uk: 'Спочатку дай хоча б одну відповідь.', ru: 'Сначала дай хотя бы один ответ.', en: 'Answer at least one question first.' })); return; }
    if (filled < slots.length && !sure) { setSure(true); return; }
    setBusy(true);
    try {
      const { ok, j } = await call(key, { name, answers });
      if (ok && j.done) { setRes(j as Result); window.scrollTo({ top: 0 }); }
      else setErr(j.error === 'closed' ? t({ uk: 'Вчитель уже закрив цю домашку.', ru: 'Учитель уже закрыл эту домашку.', en: 'Your teacher has closed this homework.' })
        : j.error === 'limit' ? t({ uk: 'Зараз забагато відповідей. Спробуй трохи пізніше, твої відповіді збережено на цьому пристрої.', ru: 'Сейчас слишком много ответов. Попробуй чуть позже, твои ответы сохранены на этом устройстве.', en: 'Too many answers right now. Try again later, your answers are saved on this device.' })
        : t({ uk: 'Не вийшло надіслати. Спробуй ще раз, відповіді не зникли.', ru: 'Не получилось отправить. Попробуй ещё раз, ответы не пропали.', en: 'Could not send. Try again, your answers are still here.' }));
    } catch { setErr(t({ uk: 'Немає зв’язку. Відповіді не зникли, спробуй ще раз.', ru: 'Нет связи. Ответы не пропали, попробуй ещё раз.', en: 'No connection. Your answers are still here, try again.' })); }
    setBusy(false);
  };

  if (res) return (
    <>
      <div className="hwl-card hwl-card--done" role="status">
        <p className="hwl-from">{title}</p>
        <h1>{t({ uk: `${res.name}, готово!`, ru: `${res.name}, готово!`, en: `Done, ${res.name}!` })}</h1>
        {res.total > 0 && <p className="hwl-score">{res.score} / {res.total}</p>}
        <p>{teacher ? t({ uk: `${teacher} вже бачить твою роботу.`, ru: `${teacher} уже видит твою работу.`, en: `${teacher} can see your work now.` }) : t({ uk: 'Вчитель уже бачить твою роботу.', ru: 'Учитель уже видит твою работу.', en: 'Your teacher can see your work now.' })}{' '}
          {t({ uk: 'Відкриті відповіді вчитель перевірить сам.', ru: 'Открытые ответы учитель проверит сам.', en: 'Open answers are checked by the teacher.' })}</p>
      </div>
      <div className="hwl-card"><ExerciseView sections={res.items} answers={res.answers} marks={res.marks} showCorrect /></div>
    </>
  );
  return (
    <>
      <div className="hwl-card hwl-card--head">
        <p className="hwl-from">{teacher ? t({ uk: `Домашка від ${teacher}`, ru: `Домашка от ${teacher}`, en: `Homework from ${teacher}` }) : t({ uk: 'Домашка', ru: 'Домашка', en: 'Homework' })}</p>
        <h1>{title}</h1>
        {instructions && <p>{instructions}</p>}
        {closed ? <p className="t-neg"><b>{t({ uk: 'Вчитель закрив цю домашку.', ru: 'Учитель закрыл эту домашку.', en: 'Your teacher has closed this homework.' })}</b></p> : (
          <label className="hwl-name">{t({ uk: 'Як тебе звати?', ru: 'Как тебя зовут?', en: 'What is your name?' })}
            <input id="hwl-name" value={name} maxLength={40} autoComplete="given-name" onChange={(e) => setName(e.target.value)} />
          </label>)}
      </div>
      {!closed && (
        <>
          <div className="hwl-card"><ExerciseView sections={sections} answers={answers} onChange={(k, v) => { setSure(false); setAnswers((a) => ({ ...a, [k]: v })); }} /></div>
          <div className="hwl-send">
            <span>{t({ uk: 'Виконано', ru: 'Выполнено', en: 'Done' })}: {filled} / {slots.length}</span>
            <button type="button" className="mu-btn mu-btn--lime" disabled={busy || !key} onClick={send}><Icon id="d-send" />{sure ? t({ uk: 'Все одно здати', ru: 'Всё равно сдать', en: 'Send anyway' }) : t({ uk: 'Здати', ru: 'Сдать', en: 'Send' })}</button>
            {sure && !err && <p role="status">{t({ uk: 'Є порожні відповіді. Здати можна один раз.', ru: 'Есть пустые ответы. Сдать можно один раз.', en: 'Some answers are empty. You can send it only once.' })}</p>}
            {err && <p className="t-neg" role="alert">{err}</p>}
          </div>
        </>
      )}
    </>
  );
}
