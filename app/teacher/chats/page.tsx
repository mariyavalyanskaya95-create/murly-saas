'use client';
import TSkeleton from '@/components/teacher/Skeleton';
// Усі чати вчителя: зліва учні (з непрочитаними зверху), справа розмова
import { useEffect, useState } from 'react';
import ChatBox from '@/components/chat/ChatBox';
import Avatar from '@/components/Avatar';
import { useT } from '@/components/LangProvider';
import { useTeacher } from '@/lib/teacher-store';

export default function ChatsPage() {
  const t = useT();
  const { data, ready } = useTeacher();
  const [unread, setUnread] = useState<Record<string, number>>({});
  const [cur, setCur] = useState('');
  const [q, setQ] = useState('');

  useEffect(() => {
    const load = () => fetch('/api/chat', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((j) => setUnread(j?.unread ?? {})).catch(() => {});
    load();
    const id = window.setInterval(() => { if (document.visibilityState === 'visible') load(); }, 20000);
    return () => window.clearInterval(id);
  }, []);
  useEffect(() => { const s = new URLSearchParams(window.location.search).get('student'); if (s) setCur(s); }, []);

  if (!ready) return <TSkeleton cards={2} />;
  const list = data.students
    .filter((s) => !q || s.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (unread[b.id] || 0) - (unread[a.id] || 0) || a.name.localeCompare(b.name));
  const active = data.students.find((s) => s.id === cur);
  const open = (id: string) => { setCur(id); setUnread((u) => ({ ...u, [id]: 0 })); };

  return (
    <div className="t-page">
      <div className="t-head">
        <h1>{t({ uk: 'Чати з учнями', ru: 'Чаты с учениками', en: 'Chats with students' })}</h1>
        <p className="t-muted">{t({ uk: 'Учень пише з кабінету, а ти бачиш повідомлення тут і в Telegram.', ru: 'Ученик пишет из кабинета, а ты видишь сообщения здесь и в Telegram.', en: 'Students write from their account, and you see messages here and in Telegram.' })}</p>
      </div>
      {!data.students.length ? (
        <div className="t-card"><p>{t({ uk: 'Спершу додай учня, і тут зʼявиться чат з ним.', ru: 'Сначала добавь ученика, и здесь появится чат с ним.', en: 'Add a student first, and a chat with them appears here.' })}</p></div>
      ) : (
        <div className={`ch-layout ${active ? 'has-open' : ''}`}>
          <aside className="ch-people">
            <input type="search" className="ch-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t({ uk: 'Пошук учня', ru: 'Поиск ученика', en: 'Find a student' })} aria-label={t({ uk: 'Пошук учня', ru: 'Поиск ученика', en: 'Find a student' })} />
            {list.map((s) => (
              <button key={s.id} type="button" className={`ch-person ${cur === s.id ? 'is-on' : ''}`} onClick={() => open(s.id)}>
                <Avatar avatar={s.avatar} image={s.image} name={s.name} />
                <span className="ch-person__name">{s.name}{!s.joined && <small>{t({ uk: 'ще не в кабінеті', ru: 'ещё не в кабинете', en: 'not joined yet' })}</small>}</span>
                {unread[s.id] ? <span className="t-side__badge">{unread[s.id]}</span> : null}
              </button>
            ))}
          </aside>
          <section className="ch-main">
            {active ? (
              <>
                <button type="button" className="ch-back mu-textlink" onClick={() => setCur('')}>{t({ uk: '← Усі учні', ru: '← Все ученики', en: '← All students' })}</button>
                <ChatBox key={active.id} studentId={active.id} title={active.name} />
                {!active.joined && <p className="t-muted ch-note">{t({ uk: 'Учень ще не увійшов у кабінет. Повідомлення побачить, коли увійде за кодом.', ru: 'Ученик ещё не вошёл в кабинет. Сообщения увидит, когда войдёт по коду.', en: 'This student has not joined yet. They will see messages after joining with the code.' })}</p>}
              </>
            ) : (
              <div className="ch-pickhint">{t({ uk: 'Обери учня зліва', ru: 'Выбери ученика слева', en: 'Pick a student on the left' })}</div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
