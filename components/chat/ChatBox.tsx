'use client';
// Чат учитель–учень: повідомлення однієї пари, оновлення кожні 8 секунд
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from '../Icon';
import LinkText from '../LinkText';
import { useT } from '../LangProvider';

type Msg = { id: string; from: string; text: string; at: string; read: boolean };

export default function ChatBox({ studentId, title }: { studentId: string; title?: string }) {
  const t = useT();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [role, setRole] = useState<'teacher' | 'student' | ''>('');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [loaded, setLoaded] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const last = useRef('');

  const load = useCallback(async () => {
    const r = await fetch(`/api/chat?student=${encodeURIComponent(studentId)}`, { cache: 'no-store' }).catch(() => null);
    if (!r || !r.ok) { setLoaded(true); return; }
    const j = await r.json().catch(() => null);
    if (!j) return;
    setRole(j.role);
    const m: Msg[] = Array.isArray(j.messages) ? j.messages : [];
    const key = m.map((x) => x.id + (x.read ? 1 : 0)).join(',');
    if (key !== last.current) { last.current = key; setMsgs(m); }
    setLoaded(true);
  }, [studentId]);

  useEffect(() => {
    load();
    const id = window.setInterval(() => { if (document.visibilityState === 'visible') load(); }, 8000);
    return () => window.clearInterval(id);
  }, [load]);

  useEffect(() => { const el = list.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs.length]);

  const send = async () => {
    const v = text.trim();
    if (!v || busy) return;
    setBusy(true); setErr('');
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ student: studentId, text: v }) }).catch(() => null);
    const j = r ? await r.json().catch(() => null) : null;
    setBusy(false);
    if (!r || !r.ok || !j?.message) {
      setErr(r?.status === 429
        ? t({ uk: 'Забагато повідомлень за хвилину. Зачекай трохи.', ru: 'Слишком много сообщений за минуту. Подожди немного.', en: 'Too many messages in a minute. Wait a little.' })
        : t({ uk: 'Не вдалося надіслати. Спробуй ще раз.', ru: 'Не удалось отправить. Попробуй ещё раз.', en: 'Could not send. Try again.' }));
      return;
    }
    setText('');
    setMsgs((m) => [...m, j.message]);
  };

  const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
  const time = (iso: string) => new Date(iso).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="ch-box">
      {title && <div className="ch-box__head"><Icon id="d-chat" /><b>{title}</b></div>}
      <div className="ch-list" ref={list} aria-live="polite">
        {!loaded && <p className="ch-empty">{t({ uk: 'Завантажуємо…', ru: 'Загружаем…', en: 'Loading…' })}</p>}
        {loaded && !msgs.length && (
          <p className="ch-empty">{role === 'student'
            ? t({ uk: 'Тут можна написати вчителю: запитати про домашку чи перенести урок.', ru: 'Здесь можно написать учителю: спросить про домашку или перенести урок.', en: 'Write to your teacher here: ask about homework or move a lesson.' })
            : t({ uk: 'Повідомлень ще немає. Напиши першим: учень отримає сповіщення в Telegram, якщо підключив бота.', ru: 'Сообщений ещё нет. Напиши первым: ученик получит уведомление в Telegram, если подключил бота.', en: 'No messages yet. Write first: the student gets a Telegram notification if the bot is connected.' })}</p>
        )}
        {msgs.map((m, i) => {
          const mine = m.from === role;
          const newDay = i === 0 || day(msgs[i - 1].at) !== day(m.at);
          return (
            <div key={m.id}>
              {newDay && <div className="ch-day">{day(m.at)}</div>}
              <div className={`ch-msg ${mine ? 'is-mine' : ''}`}>
                <div className="ch-msg__text"><LinkText text={m.text} /></div>
                <div className="ch-msg__meta">{time(m.at)}{mine && m.read ? ` · ${t({ uk: 'прочитано', ru: 'прочитано', en: 'read' })}` : ''}</div>
              </div>
            </div>
          );
        })}
      </div>
      <form className="ch-send" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }}
          rows={2}
          maxLength={2000}
          placeholder={t({ uk: 'Повідомлення…', ru: 'Сообщение…', en: 'Message…' })}
          aria-label={t({ uk: 'Повідомлення', ru: 'Сообщение', en: 'Message' })}
        />
        <button type="submit" className="mu-btn" disabled={busy || !text.trim()}><Icon id="d-send" />{t({ uk: 'Надіслати', ru: 'Отправить', en: 'Send' })}</button>
      </form>
      {err && <p className="ch-err" role="alert">{err}</p>}
    </div>
  );
}
