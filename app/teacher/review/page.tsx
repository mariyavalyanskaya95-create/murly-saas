'use client';
import TSkeleton from '@/components/teacher/Skeleton';
import { useEffect, useState } from 'react';
import HwLinkResults from '@/components/hwlink/HwLinkResults';
import Link from 'next/link';
import { HomeworkForm, HomeworkItem } from '@/components/teacher/StudentCard';
import { WhoPicker } from '@/components/teacher/AssignPicker';
import { useTeacher } from '@/lib/teacher-store';
import { useT } from '@/components/LangProvider';

type View = 'done' | 'given' | 'late' | 'checked' | 'links';

// Перевірка: усі здані домашки всіх учнів в одному місці
export default function ReviewPage() {
  const t = useT();
  const { data, ready } = useTeacher();
  const [view, setView] = useState<View>('done');
  const [add, setAdd] = useState(false);
  const [ids, setIds] = useState<string[]>([]);
  const [sent, setSent] = useState('');
  useEffect(() => { try { if (new URLSearchParams(window.location.search).get('view') === 'links') setView('links'); } catch { /* */ } }, []);
  if (!ready) return <TSkeleton cards={2} />;

  const now = Date.now();
  const byTime = (a: { doneAt?: string; createdAt: string }, b: { doneAt?: string; createdAt: string }) => (b.doneAt || b.createdAt).localeCompare(a.doneAt || a.createdAt);
  const done = data.homework.filter((h) => h.status === 'done').sort(byTime);
  const late = data.homework.filter((h) => h.status === 'assigned' && h.due && +new Date(h.due) < now).sort((a, b) => (a.due ?? '').localeCompare(b.due ?? ''));
  const given = data.homework.filter((h) => h.status === 'assigned' && !(h.due && +new Date(h.due) < now)).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const checked = data.homework.filter((h) => h.status === 'checked').sort(byTime).slice(0, 30);
  const list = view === 'done' ? done : view === 'given' ? given : view === 'late' ? late : checked;

  const tabs: { id: View; label: string; n?: number }[] = [
    { id: 'done', label: t({ uk: 'Чекають', ru: 'Ждут', en: 'Waiting' }), n: done.length },
    { id: 'given', label: t({ uk: 'Задані', ru: 'Заданы', en: 'Assigned' }), n: given.length },
    { id: 'late', label: t({ uk: 'Прострочені', ru: 'Просрочены', en: 'Overdue' }), n: late.length },
    { id: 'checked', label: t({ uk: 'Перевірені', ru: 'Проверены', en: 'Checked' }), n: checked.length },
    { id: 'links', label: t({ uk: 'За посиланням', ru: 'По ссылке', en: 'By link' }) },
  ];

  return (
    <div className="t-page">
      <div className="t-head"><div><h1>{t({ uk: 'Домашка', ru: 'Домашка', en: 'Homework' })}</h1></div>
        <div className="t-head__actions"><button type="button" className="mu-btn mu-btn--lime" aria-expanded={add} onClick={() => { setAdd(!add); setSent(''); }}>{add ? t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' }) : t({ uk: '+ Задати домашку', ru: '+ Задать домашку', en: '+ Assign homework' })}</button></div></div>
      {sent && <p className="t-pos" role="status">{t({ uk: 'Задано', ru: 'Задано', en: 'Assigned' })}: {sent}</p>}
      {add && (
        <div className="t-card">
          <WhoPicker students={data.students} groups={data.groups} ids={ids} setIds={setIds} />
          <p className="t-muted" style={{ margin: '12px 0' }}>{t({ uk: 'Склади завдання тут або', ru: 'Составь задание здесь или', en: 'Make a task here or' })} <Link href="/teacher/lessons">{t({ uk: 'візьми готовий урок із бібліотеки', ru: 'возьми готовый урок из библиотеки', en: 'take a ready lesson from the library' })}</Link>.</p>
          <HomeworkForm studentIds={ids} pickedOutside onDone={() => { setSent(data.students.filter((s) => ids.includes(s.id)).map((s) => s.name).join(', ')); setIds([]); setAdd(false); setView('given'); }} />
        </div>
      )}
      <div className="g-chips" style={{ justifyContent: 'flex-start', marginBottom: 16 }}>
        {tabs.map((x) => <button key={x.id} type="button" className={`g-chip ${view === x.id ? 'is-on' : ''}`} onClick={() => setView(x.id)}>{x.label}{x.n === undefined ? '' : ` (${x.n})`}</button>)}
      </div>
      {view === 'links' && <HwLinkResults students={data.students} />}
      {view !== 'links' && !list.length && <div className="t-card"><p className="t-empty">{view === 'done' ? t({ uk: 'Усе перевірено.', ru: 'Всё проверено.', en: 'All caught up. New homework will appear here.' }) : view === 'given' ? t({ uk: 'Зараз нічого не задано.', ru: 'Сейчас ничего не задано.', en: 'Nothing is assigned right now.' }) : view === 'late' ? t({ uk: 'Прострочених немає.', ru: 'Просроченных нет.', en: 'Nothing overdue.' }) : t({ uk: 'Ще нічого не перевірено.', ru: 'Пока ничего не проверено.', en: 'Nothing checked yet.' })}</p></div>}
      {view !== 'links' && list.map((h) => <HomeworkItem key={h.id} hwId={h.id} showStudent />)}
    </div>
  );
}
