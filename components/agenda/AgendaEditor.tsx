'use client';
// План уроку для вчителя: готуєшся заздалегідь, на уроці відкриваєш як дошку «що сьогодні»
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../Icon';
import { useT } from '../LangProvider';
import { fmtDate, fmtTime, useTeacher } from '@/lib/teacher-store';
import { uploadFile } from '@/lib/upload';
import { AgendaCard, hostOf, type AgendaItem } from './AgendaView';

type Lib = { id: string; title: string; level: string };
const uid = () => Math.random().toString(36).slice(2, 10);
const URLRE = /^https?:\/\/\S+$/;

export default function AgendaEditor({ lessonId, library }: { lessonId: string; library: Lib[] }) {
  const t = useT();
  const { data, ready } = useTeacher();
  const l = data.lessons.find((x) => x.id === lessonId);
  const st = l ? data.students.find((s) => s.id === l.studentId) : undefined;
  const [items, setItems] = useState<AgendaItem[]>([]);
  const [prev, setPrev] = useState<AgendaItem[] | null>(null);
  const [state, setState] = useState<'load' | 'ok' | 'err'>('load');
  const [saved, setSaved] = useState<'' | 'saving' | 'ok' | 'err'>('');
  const [view, setView] = useState(false);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [pick, setPick] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const first = useRef(true);

  useEffect(() => {
    fetch(`/api/agenda?lesson=${lessonId}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((j) => {
      setItems(j.items || []); setPrev(j.prev?.items?.length ? j.prev.items : null); setState('ok');
      if ((j.items || []).length) setView(true);
    }).catch(() => setState('err'));
  }, [lessonId]);

  // автозбереження
  useEffect(() => {
    if (state !== 'ok') return;
    if (first.current) { first.current = false; return; }
    clearTimeout(timer.current); setSaved('saving');
    timer.current = setTimeout(() => {
      fetch('/api/agenda', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lesson: lessonId, items }) })
        .then((r) => setSaved(r.ok ? 'ok' : 'err')).catch(() => setSaved('err'));
    }, 700);
  }, [items, state, lessonId]);

  const add = (it: Omit<AgendaItem, 'id'>) => setItems((list) => [...list, { ...it, id: uid() }]);
  const patch = (id: string, p: Partial<AgendaItem>) => setItems((list) => list.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const move = (i: number, d: number) => setItems((list) => { const a = list.slice(); const j = i + d; if (j < 0 || j >= a.length) return a; [a[i], a[j]] = [a[j], a[i]]; return a; });

  const addText = () => {
    const s = text.trim(); if (!s) return;
    // кожен рядок-посилання стає карткою, решта тексту одним блоком
    const lines = s.split('\n'); const urls = lines.filter((x) => URLRE.test(x.trim())); const rest = lines.filter((x) => !URLRE.test(x.trim())).join('\n').trim();
    if (rest) add({ kind: 'text', text: rest });
    urls.forEach((u) => add({ kind: 'link', url: u.trim() }));
    setText('');
  };
  const upload = useCallback(async (files: File[]) => {
    if (!files.length) return;
    setBusy(true); setMsg('');
    for (const f of files.slice(0, 10)) {
      const r = await uploadFile(f);
      if ('url' in r) setItems((list) => [...list, { id: uid(), kind: f.type.startsWith('image/') ? 'image' : 'file', url: r.url, title: f.type.startsWith('image/') ? undefined : f.name }]);
      else setMsg(r.error);
    }
    setBusy(false);
  }, []);
  // Ctrl+V: скрін одразу картинкою
  useEffect(() => {
    const on = (e: ClipboardEvent) => {
      const fs = Array.from(e.clipboardData?.files || []);
      if (fs.length) { e.preventDefault(); upload(fs); }
    };
    window.addEventListener('paste', on); return () => window.removeEventListener('paste', on);
  }, [upload]);

  const notes = useMemo(() => (st ? data.notes.filter((n) => n.studentId === st.id && n.text.trim()).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 4) : []), [data.notes, st]);
  const addLesson = (v: string) => {
    if (!v) return;
    const [k, id] = v.split(':');
    if (k === 'p') { const p = data.plans.find((x) => x.id === id); if (p) add({ kind: 'lesson', url: `/teacher/lessons/${p.id}`, title: p.title }); }
    else { const p = library.find((x) => x.id === id); if (p) add({ kind: 'lesson', url: `/teacher/lessons/${p.id}`, title: p.title }); }
    setPick('');
  };

  if (!l && ready) return <div className="t-card"><p>{t({ uk: 'Заняття не знайдено.', ru: 'Занятие не найдено.', en: 'Lesson not found.' })}</p><Link href="/teacher/schedule" className="mu-btn">{t({ uk: 'До розкладу', ru: 'К расписанию', en: 'To the schedule' })}</Link></div>;

  return (
    <div className="ag">
      <div className="ag-head">
        <Link href={st ? `/teacher/students/${st.id}` : '/teacher/schedule'} className="t-back">← {st?.name ?? t({ uk: 'Назад', ru: 'Назад', en: 'Back' })}</Link>
        <h1>{t({ uk: 'План уроку', ru: 'План урока', en: 'Lesson plan' })}{st ? `: ${st.name}` : ''}</h1>
        {l && <p className="t-muted">{fmtDate(l.start, t.lang)}, {fmtTime(l.start, t.lang)} · {l.duration} {t({ uk: 'хв', ru: 'мин', en: 'min' })}{st?.level ? ` · ${st.level}` : ''}</p>}
        <div className="ag-head__btns">
          <button type="button" className={`mu-btn t-btn-sm ${view ? '' : 'mu-btn--lime'}`} onClick={() => setView(false)}><Icon id="e-pencil" />{t({ uk: 'Готую', ru: 'Готовлю', en: 'Edit' })}</button>
          <button type="button" className={`mu-btn t-btn-sm ${view ? 'mu-btn--lime' : ''}`} onClick={() => setView(true)}><Icon id="e-board" />{t({ uk: 'Що сьогодні', ru: 'Что сегодня', en: 'Today' })}</button>
          {st && <Link href={`/teacher/students/${st.id}/lesson`} className="mu-btn t-btn-sm"><Icon id="d-phone" />{t({ uk: 'Почати урок', ru: 'Начать урок', en: 'Start lesson' })}</Link>}
          <span className="ag-saved t-muted">{saved === 'saving' ? t({ uk: 'Зберігаю…', ru: 'Сохраняю…', en: 'Saving…' }) : saved === 'ok' ? t({ uk: 'Збережено', ru: 'Сохранено', en: 'Saved' }) : saved === 'err' ? t({ uk: 'Не збереглося, перевір інтернет', ru: 'Не сохранилось, проверь интернет', en: 'Not saved, check the connection' }) : ''}</span>
        </div>
      </div>

      {state === 'load' && <p className="t-muted">{t({ uk: 'Завантажую…', ru: 'Загружаю…', en: 'Loading…' })}</p>}
      {state === 'err' && <p className="t-neg">{t({ uk: 'Не вдалося відкрити план. Онови сторінку.', ru: 'Не удалось открыть план. Обнови страницу.', en: 'Could not open the plan. Reload the page.' })}</p>}

      {state === 'ok' && view && (
        <div className="ag-board">
          {items.length ? items.map((it, i) => (
            <div key={it.id} className="ag-board__cell">
              <AgendaCard it={it} n={i + 1} />
              <button type="button" className={`ag-tick ${it.done ? 'is-on' : ''}`} onClick={() => patch(it.id, { done: !it.done })} aria-pressed={!!it.done} title={t({ uk: 'Зроблено', ru: 'Сделано', en: 'Done' })}>✓</button>
              {it.private && <span className="ag-priv">{t({ uk: 'тільки для тебе', ru: 'только для тебя', en: 'only you' })}</span>}
            </div>
          )) : <p className="t-empty">{t({ uk: 'План порожній. Натисни «Готую» і додай, що буде на уроці.', ru: 'План пустой. Нажми «Готовлю» и добавь, что будет на уроке.', en: 'The plan is empty. Press Edit and add what the lesson will include.' })}</p>}
        </div>
      )}

      {state === 'ok' && !view && (
        <div className="ag-grid">
          <div className="ag-main">
            {items.length === 0 && prev && (
              <div className="t-card ag-prev">
                <p>{t({ uk: 'Є минулий план цього учня. Взяти його за основу?', ru: 'Есть прошлый план этого ученика. Взять его за основу?', en: 'There is a previous plan for this student. Start from it?' })}</p>
                <button type="button" className="mu-btn t-btn-sm" onClick={() => setItems(prev.map((x) => ({ ...x, id: uid(), done: false })))}>{t({ uk: 'Взяти', ru: 'Взять', en: 'Use it' })}</button>
              </div>
            )}
            {items.map((it, i) => (
              <div key={it.id} className={`ag-row ${it.private ? 'is-priv' : ''}`}>
                <div className="ag-row__card">
                  {it.kind === 'text'
                    ? <textarea className="rq-area" rows={Math.min(8, Math.max(2, (it.text || '').split('\n').length))} value={it.text} onChange={(e) => patch(it.id, { text: e.target.value })} />
                    : <><AgendaCard it={it} n={i + 1} />{(it.kind === 'link' || it.kind === 'image' || it.kind === 'file') && <input className="ag-title" value={it.title || ''} placeholder={it.kind === 'image' ? t({ uk: 'Підпис (необов’язково)', ru: 'Подпись (необязательно)', en: 'Caption (optional)' }) : t({ uk: `Назва (зараз: ${hostOf(it.url)})`, ru: `Название (сейчас: ${hostOf(it.url)})`, en: `Title (now: ${hostOf(it.url)})` })} onChange={(e) => patch(it.id, { title: e.target.value })} />}</>}
                </div>
                <div className="ag-row__tools">
                  <button type="button" className="t-icon-btn" onClick={() => move(i, -1)} disabled={i === 0} aria-label={t({ uk: 'Вище', ru: 'Выше', en: 'Up' })}>↑</button>
                  <button type="button" className="t-icon-btn" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label={t({ uk: 'Нижче', ru: 'Ниже', en: 'Down' })}>↓</button>
                  <button type="button" className={`t-icon-btn ${it.private ? 'is-on' : ''}`} onClick={() => patch(it.id, { private: !it.private })} title={it.private ? t({ uk: 'Бачиш тільки ти. Натисни, щоб показати учню', ru: 'Видишь только ты. Нажми, чтобы показать ученику', en: 'Only you see it. Tap to show the student' }) : t({ uk: 'Учень теж бачить. Натисни, щоб сховати', ru: 'Ученик тоже видит. Нажми, чтобы скрыть', en: 'The student sees it. Tap to hide' })}><Icon id={it.private ? 'd-lock' : 'd-smile'} /></button>
                  <button type="button" className="t-icon-btn" onClick={() => setItems((list) => list.filter((x) => x.id !== it.id))} aria-label={t({ uk: 'Видалити', ru: 'Удалить', en: 'Delete' })}>✕</button>
                </div>
              </div>
            ))}

            <div className="t-card ag-add">
              <textarea className="rq-area" rows={3} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) addText(); }}
                placeholder={t({ uk: 'Що буде на уроці: текст, слова, посилання (кожне з нового рядка). Скрін можна вставити Ctrl+V.', ru: 'Что будет на уроке: текст, слова, ссылки (каждая с новой строки). Скрин можно вставить Ctrl+V.', en: 'What the lesson will include: text, words, links (one per line). Paste a screenshot with Ctrl+V.' })} />
              <div className="ag-add__btns">
                <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={addText} disabled={!text.trim()}>{t({ uk: 'Додати', ru: 'Добавить', en: 'Add' })}</button>
                <button type="button" className="mu-btn t-btn-sm" onClick={() => fileRef.current?.click()} disabled={busy}><Icon id="d-camera" />{busy ? t({ uk: 'Завантажую…', ru: 'Загружаю…', en: 'Uploading…' }) : t({ uk: 'Картинка або файл', ru: 'Картинка или файл', en: 'Image or file' })}</button>
                <input ref={fileRef} type="file" multiple hidden accept="image/*,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,audio/*" onChange={(e) => { upload(Array.from(e.target.files || [])); e.target.value = ''; }} />
                <select className="ag-pick" value={pick} onChange={(e) => addLesson(e.target.value)} aria-label={t({ uk: 'Додати урок', ru: 'Добавить урок', en: 'Add a lesson' })}>
                  <option value="">{t({ uk: '+ Урок з бібліотеки', ru: '+ Урок из библиотеки', en: '+ Lesson from the library' })}</option>
                  {data.plans.length > 0 && <optgroup label={t({ uk: 'Мої уроки', ru: 'Мои уроки', en: 'My lessons' })}>{data.plans.slice(0, 80).map((p) => <option key={p.id} value={`p:${p.id}`}>{p.title}</option>)}</optgroup>}
                  <optgroup label="Murly">{library.map((p) => <option key={p.id} value={`l:${p.id}`}>{p.level} · {p.title}</option>)}</optgroup>
                </select>
              </div>
              {msg && <p className="t-neg">{msg}</p>}
              <p className="t-muted ag-hint">{t({ uk: 'Пункти з замком бачиш тільки ти. Решту учень побачить у кабінеті перед уроком.', ru: 'Пункты с замком видишь только ты. Остальное ученик увидит в кабинете перед уроком.', en: 'Items with a lock are only for you. The student sees the rest before the lesson.' })}</p>
            </div>
          </div>

          <aside className="ag-side">
            <div className="t-card">
              <h2><Icon id="e-cal" />{t({ uk: 'Минулого разу', ru: 'В прошлый раз', en: 'Last time' })}</h2>
              {notes.length ? notes.map((n) => <div key={n.id} className="ag-note"><small className="t-muted">{fmtDate(n.at, t.lang)}</small><p>{n.text.length > 300 ? `${n.text.slice(0, 300)}…` : n.text}</p></div>) : <p className="t-muted">{t({ uk: 'Записів ще немає.', ru: 'Записей пока нет.', en: 'No notes yet.' })}</p>}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
