'use client';
// Чат учня: якщо вчителів кілька, спершу вибір вчителя
import { useEffect, useState } from 'react';
import ChatBox from './ChatBox';
import { useT } from '../LangProvider';

type Conv = { studentId: string; teacher: string; unread: number };

export default function StudentChat() {
  const t = useT();
  const [list, setList] = useState<Conv[] | null>(null);
  const [cur, setCur] = useState('');
  useEffect(() => {
    fetch('/api/chat', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((j) => {
      const c: Conv[] = Array.isArray(j?.teachers) ? j.teachers : [];
      setList(c);
      setCur((c.find((x) => x.unread) ?? c[0])?.studentId ?? '');
    }).catch(() => setList([]));
  }, []);
  if (!list) return <p className="ch-empty">{t({ uk: 'Завантажуємо…', ru: 'Загружаем…', en: 'Loading…' })}</p>;
  if (!list.length) return (
    <div className="t-card"><p>{t({ uk: 'Чат зʼявиться, коли вчитель додасть тебе до свого класу. Попроси в нього код і введи його на головній сторінці кабінету.', ru: 'Чат появится, когда учитель добавит тебя в свой класс. Попроси у него код и введи его на главной странице кабинета.', en: 'The chat appears once a teacher adds you to their class. Ask them for a code and enter it on your account home page.' })}</p></div>
  );
  const name = (c: Conv) => c.teacher || t({ uk: 'Мій учитель', ru: 'Мой учитель', en: 'My teacher' });
  return (
    <div className="ch-student">
      {list.length > 1 && (
        <div className="ch-pick" role="tablist">
          {list.map((c) => (
            <button key={c.studentId} role="tab" aria-selected={cur === c.studentId} className={`ch-tab ${cur === c.studentId ? 'is-on' : ''}`} onClick={() => setCur(c.studentId)}>
              {name(c)}{c.unread && cur !== c.studentId ? <span className="t-side__badge">{c.unread}</span> : null}
            </button>
          ))}
        </div>
      )}
      {cur && <ChatBox key={cur} studentId={cur} title={name(list.find((x) => x.studentId === cur)!)} />}
    </div>
  );
}
