'use client';
// Учитель: хто здав домашку за посиланням; одним натисканням додати учня в кабінет разом з роботою
import Link from 'next/link';
import { useEffect, useState } from 'react';
import ExerciseView from '@/components/exercise/ExerciseView';
import { useT } from '@/components/LangProvider';
import { grade, type Answers, type Section } from '@/lib/exercise';

type Ans = { id: string; name: string; answers: Answers; score: number; total: number; studentId?: string | null; at: string };
type L = { id: string; token: string; title: string; items: Section[]; closed: boolean; createdAt: string; answers: Ans[] };
const post = (op: string, p: object) => fetch('/api/hw-links', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op, p }) }).then(async (r) => ({ ok: r.ok, j: await r.json().catch(() => ({})) })).catch(() => ({ ok: false, j: {} as Record<string, string> }));

export default function HwLinkResults({ students }: { students: { id: string; name: string }[] }) {
  const t = useT();
  const [links, setLinks] = useState<L[] | null>(null);
  const [err, setErr] = useState('');
  const [open, setOpen] = useState('');
  const [to, setTo] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState('');
  const [copied, setCopied] = useState('');
  const [del, setDel] = useState('');
  const fail = t({ uk: 'Не вийшло. Спробуй ще раз.', ru: 'Не получилось. Попробуй ещё раз.', en: 'That did not work. Try again.' });
  useEffect(() => { fetch('/api/hw-links', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : Promise.reject())).then((j) => setLinks(j.links)).catch(() => { setLinks([]); setErr('load'); }); }, []);
  if (!links) return <div className="t-card"><p className="t-muted">{t({ uk: 'Завантажуємо…', ru: 'Загружаем…', en: 'Loading…' })}</p></div>;
  if (err === 'load') return <div className="t-card"><p className="t-neg">{t({ uk: 'Не вдалося завантажити. Онови сторінку.', ru: 'Не удалось загрузить. Обнови страницу.', en: 'Could not load. Refresh the page.' })}</p></div>;
  const edit = (id: string, f: (l: L) => L) => setLinks((x) => (x ?? []).map((l) => (l.id === id ? f(l) : l)));
  const adopt = async (l: L, a: Ans) => {
    setBusy(a.id); setErr('');
    const { ok, j } = await post('adopt', { id: a.id, studentId: to[a.id] || undefined });
    setBusy('');
    if (ok && j.studentId) edit(l.id, (x) => ({ ...x, answers: x.answers.map((y) => (y.id === a.id ? { ...y, studentId: j.studentId } : y)) }));
    else setErr(j.error === 'plan_limit' ? t({ uk: 'На твоєму тарифі вже максимум учнів.', ru: 'На твоём тарифе уже максимум учеников.', en: 'Your plan is already at its student limit.' }) : fail);
  };
  const date = (s: string) => new Date(s).toLocaleDateString(t.lang === 'en' ? 'en-GB' : t.lang === 'ru' ? 'ru-RU' : 'uk-UA', { day: 'numeric', month: 'long' });
  if (!links.length) return (
    <div className="t-card"><p className="t-empty">{t({ uk: 'Відкрий урок, натисни «Задати» і зроби посилання. Результати з’являться тут.', ru: 'Открой урок, нажми «Задать» и сделай ссылку. Результаты появятся здесь.', en: 'Open a lesson, press Assign and make a link. Results will appear here.' })}</p>
      <Link href="/teacher/lessons" className="mu-btn mu-btn--lime">{t({ uk: 'До уроків', ru: 'К урокам', en: 'To lessons' })}</Link></div>
  );
  return (
    <>
      {err && <p className="t-neg" role="alert">{err}</p>}
      {links.map((l) => (
        <div key={l.id} className="t-card">
          <h2 style={{ fontSize: 19 }}>{l.title}</h2>
          <p className="t-muted">{date(l.createdAt)} · {t({ uk: 'Здали', ru: 'Сдали', en: 'Sent in' })}: {l.answers.length}{l.closed ? ` · ${t({ uk: 'закрито', ru: 'закрыто', en: 'closed' })}` : ''}</p>
          <div className="hwl-row">
            {!l.closed && <button type="button" className="mu-btn t-btn-sm" onClick={async () => { try { await navigator.clipboard.writeText(`https://murly.com.ua/h/${l.token}`); setCopied(l.id); setTimeout(() => setCopied(''), 2500); } catch { /* */ } }}>{copied === l.id ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати посилання', ru: 'Копировать ссылку', en: 'Copy link' })}</button>}
            <button type="button" className="t-link-btn" onClick={async () => { const { ok } = await post('close', { id: l.id, closed: !l.closed }); if (ok) edit(l.id, (x) => ({ ...x, closed: !l.closed })); else setErr(fail); }}>{l.closed ? t({ uk: 'Відкрити знову', ru: 'Открыть снова', en: 'Reopen' }) : t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' })}</button>
            <button type="button" className="t-link-btn" onClick={async () => { if (del !== l.id) { setDel(l.id); return; } const { ok } = await post('remove', { id: l.id }); if (ok) setLinks((x) => (x ?? []).filter((y) => y.id !== l.id)); else setErr(fail); }}>{del === l.id ? t({ uk: 'Точно видалити разом з відповідями?', ru: 'Точно удалить вместе с ответами?', en: 'Delete it with all the answers?' }) : t({ uk: 'Видалити', ru: 'Удалить', en: 'Delete' })}</button>
          </div>
          {l.answers.map((a) => (
            <div key={a.id} className="hwl-ans">
              <div className="hwl-row">
                <b>{a.name}</b>{a.total > 0 && <span className="t-tag t-tag--done">{a.score} / {a.total}</span>}
                <button type="button" className="t-link-btn" aria-expanded={open === a.id} onClick={() => setOpen(open === a.id ? '' : a.id)}>{open === a.id ? t({ uk: 'Сховати відповіді', ru: 'Скрыть ответы', en: 'Hide answers' }) : t({ uk: 'Відповіді', ru: 'Ответы', en: 'Answers' })}</button>
                {/* звичайне посилання: кабінет перечитає учнів і домашку */}
                {a.studentId && <a className="t-link-btn" href={`/teacher/students/${a.studentId}?tab=hw`}>{t({ uk: 'Уже в кабінеті', ru: 'Уже в кабинете', en: 'In your students' })}</a>}
              </div>
              {!a.studentId && (
                <div className="hwl-row">
                  <select value={to[a.id] ?? ''} onChange={(e) => setTo((x) => ({ ...x, [a.id]: e.target.value }))} aria-label={t({ uk: 'Чия це робота', ru: 'Чья это работа', en: 'Whose work is it' })}>
                    <option value="">{t({ uk: 'Новий учень', ru: 'Новый ученик', en: 'New student' })}: {a.name}</option>
                    {students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                  <button type="button" className="mu-btn mu-btn--lime t-btn-sm" disabled={busy === a.id} onClick={() => adopt(l, a)}>{to[a.id] ? t({ uk: 'Зберегти учню', ru: 'Сохранить ученику', en: 'Save to student' }) : t({ uk: 'Додати учня', ru: 'Добавить ученика', en: 'Add student' })}</button>
                </div>
              )}
              {open === a.id && <ExerciseView sections={l.items} answers={a.answers} marks={grade(l.items, a.answers).marks} showCorrect />}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}
