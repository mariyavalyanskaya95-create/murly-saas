'use client';
import { track } from '@/lib/track';
import { WhenPicker, WhoPicker } from './AssignPicker';
import StudentColor from './StudentColor';
import LinkText from '../LinkText';
import TzSelect from '@/components/TzSelect';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import CoinsBox from './CoinsBox';
import MockResults from '../mock/MockResults';
import { MOCK_IDS } from '@/lib/mock/ids';
import { QUEST_LIST } from '@/lib/quest-list';
import Icon from '../Icon';
import Avatar from '../Avatar';
import GameHub from '../games/GameHub';
import LessonRow from './LessonRow';
import { LessonForm } from './forms';
import ExerciseEditor from '../exercise/ExerciseEditor';
import ExerciseView from '../exercise/ExerciseView';
import { billedUnits } from '@/lib/billing';
import { HwFileList, HwUpload, type HwFile } from '../HwFiles';
import { grade, manualKeys, type Section } from '@/lib/exercise';
import { lessonSections, type Block } from '@/lib/lesson';
import { balanceOf, fmtDate, fmtMoney, plural, useTeacher, isDemo } from '@/lib/teacher-store';
import { useT } from '../LangProvider';
import { fmtPhone, randomPin } from '@/lib/pin-login';
import { useLessonMode } from '@/lib/lesson-mode';
import { AudienceToggles } from './forms';
import QuickWords, { splitWordLine } from './QuickWords';
import VocabList from '../VocabList';
import StudentDossier from './StudentDossier';
import { speakEn } from '@/lib/speak';
import { uploadFile } from '@/lib/upload';
import type { T } from '@/lib/i18n';
import RouteTab from './RouteTab';
import QuickPay from './QuickPay';
import HwLinkBox from '../hwlink/HwLinkBox';
import ChatBox from '../chat/ChatBox';

type Tab = 'overview' | 'lessons' | 'hw' | 'words' | 'notes' | 'route' | 'chat' | 'pay' | 'profile';
const PRIV_TABS: Tab[] = ['pay', 'profile'];
const TABS: { id: Tab; label: T; icon: string }[] = [
  { id: 'overview', label: { uk: 'Огляд', ru: 'Обзор', en: 'Overview' }, icon: 'd-smile' },
  { id: 'notes', label: { uk: 'Що було на уроці', ru: 'Что было на уроке', en: 'Lesson log' }, icon: 'e-pencil' },
  { id: 'route', label: { uk: 'Маршрут і звіти', ru: 'Маршрут и отчёты', en: 'Route & reports' }, icon: 'd-rocket' },
  { id: 'chat', label: { uk: 'Чат', ru: 'Чат', en: 'Chat' }, icon: 'd-chat' },
  { id: 'lessons', label: { uk: 'Заняття', ru: 'Занятия', en: 'Lessons' }, icon: 'e-cal' },
  { id: 'hw', label: { uk: 'Домашка', ru: 'Домашка', en: 'Homework' }, icon: 'e-board' },
  { id: 'words', label: { uk: 'Словник', ru: 'Словарь', en: 'Vocabulary' }, icon: 'e-abc' },
  { id: 'pay', label: { uk: 'Оплати', ru: 'Оплаты', en: 'Payments' }, icon: 'd-money' },
  { id: 'profile', label: { uk: 'Профіль', ru: 'Профиль', en: 'Profile' }, icon: 'd-smile' },
];

// Вкладки складені в групи, щоб око бачило 4 кнопки, а не 9
const GROUPS: { id: string; label: T; icon: string; tabs: Tab[] }[] = [
  { id: 'study', label: { uk: 'Урок', ru: 'Урок', en: 'Lessons' }, icon: 'e-cal', tabs: ['overview', 'notes', 'lessons', 'route'] },
  { id: 'practice', label: { uk: 'Домашка', ru: 'Домашка', en: 'Homework' }, icon: 'e-board', tabs: ['hw', 'words'] },
  { id: 'money', label: { uk: 'Оплати', ru: 'Оплаты', en: 'Payments' }, icon: 'd-money', tabs: ['pay'] },
  { id: 'contact', label: { uk: 'Зв’язок', ru: 'Связь', en: 'Contact' }, icon: 'd-chat', tabs: ['chat', 'profile'] },
];

export default function StudentCard({ id }: { id: string }) {
  const tt = useT();
  const t = useTeacher();
  const { data, ready } = t;
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('overview');
  const [fresh, setFresh] = useState(false);
  const lesson = useLessonMode();
  useEffect(() => { if (lesson.on && PRIV_TABS.includes(tab)) setTab('words'); }, [lesson.on, tab]);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('tab') as Tab | null;
    if (new URLSearchParams(window.location.search).get('new')) { setFresh(true); window.history.replaceState(null, '', window.location.pathname); }
    if (q && TABS.some((x) => x.id === q)) setTab(q);
  }, []);

  if (!ready) return null;
  const s = data.students.find((x) => x.id === id);
  if (!s) return (
    <div className="t-page"><div className="t-card"><h2>{tt({ uk: 'Учня не знайдено', ru: 'Ученик не найден', en: 'Student not found' })}</h2>
      <Link href="/teacher/students" className="mu-btn">{tt({ uk: 'До списку учнів', ru: 'К списку учеников', en: 'Back to students' })}</Link></div></div>
  );

  const b = balanceOf(data, s.id);

  return (
    <div className="t-page">
      <Link href="/teacher/students" className="t-back">← {tt({ uk: 'Усі учні', ru: 'Все ученики', en: 'All students' })}</Link>
      <div className={`t-hero t-student--${s.color}`}>
        <Avatar avatar={s.avatar} image={s.image} name={s.name} className="t-avatar--lg" />
        <div className="t-hero__info">
          <h1>{s.name}</h1>
          <span>{s.level}<span className="t-private"> · {fmtMoney(s.price, tt.lang)} {tt({ uk: 'за заняття', ru: 'за занятие', en: 'per lesson' })}{s.contact ? ` · ${s.contact}` : ''}</span></span>
          {s.joined && <span className="t-tag t-tag--done" style={{ marginLeft: 8 }}>{tt({ uk: 'Має кабінет', ru: 'Есть кабинет', en: 'Has an account' })}</span>}
        </div>
        <Link href={`/teacher/students/${s.id}/lesson`} className="mu-btn mu-btn--lime t-btn-sm t-hero__board"><Icon id="d-phone" />{tt({ uk: 'Почати урок', ru: 'Начать урок', en: 'Start lesson' })}</Link>
        <Link href={`/teacher/students/${s.id}/board`} className="mu-btn t-btn-sm t-hero__board"><Icon id="e-board" />{tt({ uk: 'Дошка', ru: 'Доска', en: 'Board' })}</Link>
        <div className={`t-hero__bal t-private ${b < 0 ? (s.payMode === 'post' || s.payMode === 'once' ? 't-warn' : 't-neg') : ''}`}>
          <small>{b < 0 ? (s.payMode === 'once' ? tt({ uk: 'Оплата перед уроком', ru: 'Оплата перед уроком', en: 'Pay before the lesson' }) : s.payMode === 'post' ? tt({ uk: 'До оплати', ru: 'К оплате', en: 'To pay' }) : tt({ uk: 'Борг', ru: 'Долг', en: 'Owes' })) : tt({ uk: 'Баланс', ru: 'Баланс', en: 'Balance' })}</small><b>{fmtMoney(Math.abs(b), tt.lang)}</b>
        </div>
      </div>

      {!isDemo(s) && <QuickPay id={s.id} />}
      {/* поки учень не увійшов, найважливіше: як дати йому доступ */}
      {isDemo(s) ? (
        <div className="t-card t-demo">
          <p><b>{tt({ uk: 'Це демо-учень.', ru: 'Это демо-ученик.', en: 'This is a demo student.' })}</b> {tt({ uk: 'У «Домашці» вже є здані вправи й письмо: так ви бачитимете відповіді своїх учнів.', ru: 'В «Домашке» уже есть сданные упражнения и письмо: так вы будете видеть ответы своих учеников.', en: 'Homework already has submitted exercises and writing: this is how you will see your students’ answers.' })}</p>
          <div className="t-demo__act">
            {tab !== 'hw' && <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={() => setTab('hw')}>{tt({ uk: 'Відкрити домашку', ru: 'Открыть домашку', en: 'Open homework' })}</button>}
            <button type="button" className="mu-btn t-btn-sm" onClick={() => { t.removeStudent(s.id); router.push('/teacher'); }}>{tt({ uk: 'Видалити демо', ru: 'Удалить демо', en: 'Delete demo' })}</button>
          </div>
        </div>
      ) : (
        <AccessCard id={s.id} fresh={fresh} />
      )}

      {(() => {
        const g = GROUPS.find((x) => x.tabs.includes(tab)) ?? GROUPS[0];
        return (
          <div className="t-groups">
            <div className="t-seg" role="tablist" aria-label={tt({ uk: 'Розділи учня', ru: 'Разделы ученика', en: 'Student sections' })}>
              {GROUPS.map((x) => (
                <button key={x.id} role="tab" aria-selected={g.id === x.id} className={`t-seg__btn ${g.id === x.id ? 'is-on' : ''} ${x.tabs.every((y) => PRIV_TABS.includes(y)) ? 't-private' : ''}`} onClick={() => setTab(x.tabs[0])}>
                  <Icon id={x.icon} />{tt(x.label)}
                </button>
              ))}
            </div>
            {g.tabs.length > 1 && <div className="t-tabs t-tabs--sub" role="tablist">
              {TABS.filter((x) => g.tabs.includes(x.id)).map((x) => (
                <button key={x.id} role="tab" aria-selected={tab === x.id} className={`t-tab ${tab === x.id ? 'is-on' : ''} ${PRIV_TABS.includes(x.id) ? 't-private' : ''}`} onClick={() => setTab(x.id)}>
                  {tt(x.label)}
                </button>
              ))}
            </div>}
          </div>
        );
      })()}

      {tab === 'overview' && (
        <div className="t-overview">
          <StudentStats id={s.id} />
          <StudentDossier s={s} />
      {(s.song || s.about || s.selfSong || s.selfAbout) && (
            <div className="t-card t-about t-private">
              {(s.song || s.selfSong) && (
                <p><b>{tt({ uk: 'Улюблена пісня', ru: 'Любимая песня', en: 'Favourite song' })}:</b> {s.song || s.selfSong}
                  {(s.songUrl || s.selfSongUrl) && /^https?:\/\//.test(s.songUrl || s.selfSongUrl || '') && <> <a className="mu-btn t-btn-sm" href={s.songUrl || s.selfSongUrl} target="_blank" rel="noreferrer">{tt({ uk: 'Слухати', ru: 'Слушать', en: 'Listen' })}</a></>}
                  {s.song && s.selfSong && s.selfSong !== s.song && <span className="t-muted"> · {tt({ uk: 'учень пише', ru: 'ученик пишет', en: 'the student says' })}: {s.selfSong}</span>}
                </p>
              )}
              {s.about && <p><b>{tt({ uk: 'Про учня', ru: 'Об ученике', en: 'About' })}:</b> {s.about}</p>}
              {s.selfAbout && <p><b>{tt({ uk: 'Учень про себе', ru: 'Ученик о себе', en: 'In their own words' })}:</b> {s.selfAbout}</p>}
            </div>
          )}
          {(() => {
            const last = data.notes.filter((n) => n.studentId === s.id).sort((a, z) => z.at.localeCompare(a.at))[0];
            return last ? (
              <div className="t-card t-last t-private">
                <div className="t-card__head"><h2>{tt({ uk: 'Останній урок', ru: 'Последний урок', en: 'Last lesson' })}: {fmtDate(last.at, tt.lang)}</h2>
                  <button type="button" className="mu-btn t-btn-sm" onClick={() => { setTab('notes'); }}>{tt({ uk: 'Увесь журнал', ru: 'Весь журнал', en: 'Full log' })}</button></div>
                {last.text && <p>{last.text.length > 280 ? `${last.text.slice(0, 280)}…` : last.text}</p>}
                {last.images && last.images.length > 0 && <div className="t-log-thumbs">{last.images.slice(0, 4).map((u) => <a key={u} href={u} target="_blank" rel="noreferrer" className="t-log-thumb"><img src={u} alt="" loading="lazy" /></a>)}</div>}
              </div>
            ) : null;
          })()}
          {!s.adult && <CoinsBox studentId={s.id} joined={s.joined} />}
          {s.joined && s.nmt && <MockResults student={s.id} all={MOCK_IDS} />}
          {!s.song && !s.about && !s.selfSong && !s.selfAbout && !data.notes.some((n) => n.studentId === s.id) && s.adult && !s.joined && <p className="t-muted">{tt({ uk: 'Тут з’являться останній урок і нотатки про учня.', ru: 'Здесь появятся последний урок и заметки об ученике.', en: 'The last lesson and notes about the student will appear here.' })}</p>}
        </div>
      )}
      {tab === 'lessons' && <LessonsTab id={s.id} />}
      {tab === 'notes' && <NotesTab id={s.id} />}
      {tab === 'route' && <RouteTab id={s.id} />}
      {tab === 'chat' && <div className="t-card"><ChatBox studentId={s.id} /></div>}
      {tab === 'hw' && <HomeworkTab id={s.id} />}
      {tab === 'words' && <WordsTab id={s.id} />}
      {tab === 'pay' && <PayTab id={s.id} />}
      {tab === 'profile' && (
        <ProfileTab id={s.id} onDelete={() => { t.removeStudent(s.id); router.push('/teacher/students'); }} />
      )}
      {tab === 'profile' && <div className="t-card t-prof-extra"><StudentTz id={s.id} /><div><h3>{tt({ uk: 'Колір у розкладі', ru: 'Цвет в расписании', en: 'Colour in the schedule' })}</h3><StudentColor id={s.id} /></div></div>}
      <QuickWords studentId={s.id} name={s.name} />
    </div>
  );
}

// Часовий пояс учня: у профілі, бо це дані про учня
function StudentTz({ id }: { id: string }) {
  const t = useT();
  const { data, updateStudent } = useTeacher();
  const s = data.students.find((x) => x.id === id);
  if (!s) return null;
  return (
    <div>
      <h3>{t({ uk: 'Часовий пояс учня', ru: 'Часовой пояс ученика', en: 'Student’s time zone' })}</h3>
      <TzSelect value={s.tz} onChange={(tz) => updateStudent(id, { tz })} />
    </div>
  );
}

function LessonsTab({ id }: { id: string }) {
  const t = useT();
  const { data } = useTeacher();
  const [open, setOpen] = useState(false);
  const all = data.lessons.filter((l) => l.studentId === id).sort((a, b) => a.start.localeCompare(b.start));
  const upcoming = all.filter((l) => l.status === 'planned');
  const past = all.filter((l) => l.status !== 'planned').reverse();
  return (
    <>
      <div className="t-card">
        <div className="t-card__head"><h2>{t({ uk: 'Заплановані', ru: 'Запланированные', en: 'Upcoming' })}</h2>
          <button className="mu-btn mu-btn--lime t-btn-sm" onClick={() => setOpen(!open)}>{open ? t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' }) : t({ uk: '+ Заняття', ru: '+ Занятие', en: '+ Lesson' })}</button></div>
        {open && <LessonForm studentId={id} onDone={() => setOpen(false)} />}
        {upcoming.length ? upcoming.map((l) => <LessonRow key={l.id} l={l} showStudent={false} />) : <p className="t-empty">{t({ uk: 'Немає запланованих занять.', ru: 'Нет запланированных занятий.', en: 'No upcoming lessons.' })}</p>}
      </div>
      {past.length > 0 && (
        <details className="t-card t-hist"><summary><h2>{t({ uk: 'Минулі заняття', ru: 'Прошедшие занятия', en: 'Past lessons' })} ({past.length})</h2></summary>{past.map((l) => <LessonRow key={l.id} l={l} showStudent={false} />)}</details>
      )}
    </>
  );
}

// кілька варіантів перекладу через кому: клік додає або прибирає варіант
const toggleTr = (cur: string, x: string) => {
  const list = cur.split(',').map((v) => v.trim()).filter(Boolean);
  return (list.includes(x) ? list.filter((v) => v !== x) : [...list, x]).join(', ');
};
const hasTr = (cur: string, x: string) => cur.split(',').map((v) => v.trim()).includes(x);
const todayIso = () => new Date().toISOString().slice(0, 10);
const dayAt = (d: string) => (d && d !== todayIso() ? new Date(`${d}T12:00:00`).toISOString() : undefined);

function WordsTab({ id }: { id: string }) {
  const t = useT();
  const { data, addWord, removeWord, updateWord, updateStudent } = useTeacher();
  const st = data.students.find((x) => x.id === id);
  const trLang: 'uk' | 'ru' = st?.trLang ?? (t.lang === 'ru' ? 'ru' : 'uk');
  const trName = trLang === 'ru' ? t({ uk: 'Рус', ru: 'Рус', en: 'Rus' }) : t({ uk: 'Укр', ru: 'Укр', en: 'Ukr' });
  const [f, setF] = useState({ en: '', uk: '', example: '' });
  const [wDay, setWDay] = useState(todayIso());
  const [play, setPlay] = useState(false);
  const words = useMemo(() => data.words.filter((w) => w.studentId === id), [data.words, id]);
  // Підказки: варіанти перекладу і приклади з’являються, коли вчитель вводить англійське слово
  const [sug, setSug] = useState<{ for: string; translations: string[]; examples: { en: string; tr: string }[] } | null>(null);
  const [loadingSug, setLoadingSug] = useState(false);
  useEffect(() => {
    const w = f.en.trim();
    if (w.length < 2) { setSug(null); return; }
    const to = trLang;
    const timer = setTimeout(() => {
      setLoadingSug(true);
      fetch(`/api/dict?w=${encodeURIComponent(w)}&to=${to}`).then((r) => r.json())
        .then((d) => setSug({ for: w, translations: d.translations ?? [], examples: d.examples ?? [] }))
        .catch(() => setSug(null)).finally(() => setLoadingSug(false));
    }, 600);
    return () => clearTimeout(timer);
  }, [f.en, trLang]);

  // Додати списком: учитель вставляє слова (по одному в рядку), Murly підбирає переклад і приклад
  type Row = { en: string; uk: string; example: string; options: string[]; examples: string[]; loading: boolean };
  const [bulkOpen, setBulkOpen] = useState(true);
  const [bulkText, setBulkText] = useState('');
  const [rows, setRows] = useState<Row[]>([]);
  const [bulkMsg, setBulkMsg] = useState('');
  const fetchBulk = async () => {
    const lines = bulkText.split('\n').map((l) => l.trim()).filter(Boolean)
      .filter((l) => !/^(english|англ\S*)\s*([\t|=-]|$)/i.test(l)).slice(0, 120);
    const parsed = lines.map(splitWordLine);
    // слова з готовим перекладом додаємо одразу, без підбору
    const ready = parsed.filter((r) => r.uk);
    ready.forEach((r) => addWord(id, { en: r.en, uk: r.uk, example: r.example, at: dayAt(wDay) }));
    const todo = parsed.filter((r) => !r.uk).slice(0, 40);
    setBulkMsg(ready.length ? t({ uk: `Додано ${ready.length} сл.`, ru: `Добавлено ${ready.length} сл.`, en: `Added ${ready.length} words` }) : '');
    if (!todo.length) { setBulkText(''); setRows([]); return; }
    setBulkText(todo.map((r) => r.en).join('\n'));
    const init: Row[] = todo.map((r) => ({ en: r.en, uk: '', example: '', options: [], examples: [], loading: true }));
    setRows(init);
    const to = trLang;
    let next = 0;
    const work = async () => {
      while (next < init.length) {
        const i = next++;
        try {
          const d = await fetch(`/api/dict?w=${encodeURIComponent(init[i].en)}&to=${to}`).then((r) => r.json());
          const opts: string[] = d.translations ?? [];
          const exs: string[] = (d.examples ?? []).map((x: { en: string }) => x.en);
          setRows((rs) => rs.map((r, j) => j !== i ? r : { ...r, options: opts, uk: r.uk || opts[0] || '', examples: exs, example: exs[0] || '', loading: false }));
        } catch { setRows((rs) => rs.map((r, j) => (j === i ? { ...r, loading: false } : r))); }
      }
    };
    await Promise.all([work(), work(), work()]);
  };
  const addAll = () => {
    const ok = rows.filter((r) => r.en && r.uk.trim());
    ok.forEach((r) => addWord(id, { en: r.en, uk: r.uk.trim(), example: r.example.trim() || undefined, at: dayAt(wDay) }));
    setRows([]); setBulkText(''); setBulkMsg(t({ uk: `Додано ${ok.length} сл.`, ru: `Добавлено ${ok.length} сл.`, en: `Added ${ok.length} words` }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.en.trim() || !f.uk.trim()) return;
    addWord(id, { en: f.en.trim(), uk: f.uk.trim(), example: f.example.trim() || undefined, at: dayAt(wDay) });
    setF({ en: '', uk: '', example: '' }); setSug(null);
    (document.getElementById('word-en') as HTMLInputElement | null)?.focus();
  };

  const sets = useMemo(() => [
    { id: 'en', title: t({ uk: `Англ → ${trName}`, ru: `Англ → ${trName}`, en: `Eng → ${trName}` }), prompt: t({ uk: 'Як це перекладається?', ru: 'Как это переводится?', en: 'How do you translate this?' }), items: words.map((w) => ({ q: w.en, a: w.uk })) },
    { id: 'uk', title: t({ uk: `${trName} → Англ`, ru: `${trName} → Англ`, en: `${trName} → Eng` }), prompt: t({ uk: 'Як це англійською?', ru: 'Как это по-английски?', en: 'How do you say it in English?' }), items: words.map((w) => ({ q: w.uk, a: w.en })) },
  ], [words, t, trName]);

  return (
    <>
      <div className="t-card">
        <div className="t-card__head">
          <h2>{t({ uk: 'Додати слова і фрази', ru: 'Добавить слова и фразы', en: 'Add words and phrases' })}</h2>
          <span className="g-chips" role="group" aria-label={t({ uk: 'Мова перекладу', ru: 'Язык перевода', en: 'Translation language' })} style={{ margin: 0 }}>
            <small className="t-muted">{t({ uk: 'Переклад:', ru: 'Перевод:', en: 'Translation:' })}</small>
            {(['uk', 'ru'] as const).map((l) => <button key={l} type="button" className={`g-chip ${trLang === l ? 'is-on' : ''}`} onClick={() => updateStudent(id, { trLang: l })}>{l === 'uk' ? 'УКР' : 'РУС'}</button>)}
          </span>
          <button type="button" className="mu-btn t-btn-sm" onClick={() => setBulkOpen(!bulkOpen)}>{bulkOpen ? t({ uk: 'Одне слово з підказками', ru: 'Одно слово с подсказками', en: 'One word with hints' }) : t({ uk: 'Списком', ru: 'Списком', en: 'As a list' })}</button>
        </div>
        {bulkOpen && (
          <div className="t-bulk">
            <p className="t-muted">{t({ uk: 'Слово = переклад, кожне з нового рядка. Без перекладу Murly підбере сам.', ru: 'Слово = перевод, каждое с новой строки. Без перевода Murly подберёт сам.', en: 'Word = translation, one per line. Leave out the translation and Murly will suggest one.' })}</p>
            <textarea rows={8} value={bulkText} onChange={(e) => setBulkText(e.target.value)} onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && bulkText.trim()) fetchBulk(); }}
              placeholder={t({ uk: 'break the ice = розтопити кригу\nin the long run - зрештою\nto look forward to: з нетерпінням чекати\nweird', ru: 'break the ice = растопить лёд\nin the long run - в итоге\nto look forward to: с нетерпением ждать\nweird', en: 'break the ice = розтопити кригу\nin the long run - зрештою\nweird' })} />
            <label className="t-log-form__day">{t({ uk: 'Дата уроку', ru: 'Дата урока', en: 'Lesson date' })}<input type="date" value={wDay} max={todayIso()} onChange={(e) => setWDay(e.target.value)} /></label>
            <div className="t-head__actions"><button type="button" className="mu-btn mu-btn--lime t-btn-sm" disabled={!bulkText.trim()} onClick={fetchBulk}>{(() => { const n = bulkText.split('\n').filter((l) => l.trim()).length; return n > 1 ? t({ uk: `Додати (${n})`, ru: `Добавить (${n})`, en: `Add (${n})` }) : t({ uk: 'Додати', ru: 'Добавить', en: 'Add' }); })()}</button><small className="t-muted">Ctrl + Enter</small>{bulkMsg && <span className="t-pos" role="status">{bulkMsg}</span>}</div>
            {rows.length > 0 && (
              <div className="t-bulk__rows">
                {rows.map((r, i) => (
                  <div key={i} className="t-bulk__row">
                    <b>{r.en}</b>
                    {r.loading ? <span className="t-muted">…</span> : (
                      <div className="t-bulk__pick">
                        <input value={r.uk} onChange={(e) => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, uk: e.target.value } : x)))} placeholder={t({ uk: 'Переклад', ru: 'Перевод', en: 'Translation' })} />
                        {r.options.length > 1 && <div className="g-chips" style={{ justifyContent: 'flex-start' }}>{r.options.map((o) => <button key={o} type="button" className={`g-chip ${hasTr(r.uk, o) ? 'is-on' : ''}`} onClick={() => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, uk: toggleTr(x.uk, o) } : x)))}>{o}</button>)}</div>}
                        {r.examples.length > 0 && (
                          <select value={r.example} onChange={(e) => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, example: e.target.value } : x)))}>
                            <option value="">{t({ uk: 'Без прикладу', ru: 'Без примера', en: 'No example' })}</option>
                            {r.examples.map((x) => <option key={x} value={x}>{x}</option>)}
                          </select>
                        )}
                      </div>
                    )}
                    <button type="button" className="t-icon-btn" aria-label={t({ uk: "Прибрати", ru: "Убрать", en: "Remove" })} onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}>✕</button>
                  </div>
                ))}
                <div className="t-head__actions">
                  <button type="button" className="mu-btn mu-btn--lime" disabled={rows.some((r) => r.loading)} onClick={addAll}>{t({ uk: `Додати всі (${rows.filter((r) => r.uk.trim()).length})`, ru: `Добавить все (${rows.filter((r) => r.uk.trim()).length})`, en: `Add all (${rows.filter((r) => r.uk.trim()).length})` })}</button>
                </div>
              </div>
            )}
          </div>
        )}
        {!bulkOpen && <form className="t-form t-form--words" onSubmit={submit}>
          <label>English<input id="word-en" value={f.en} onChange={(e) => setF({ ...f, en: e.target.value })} placeholder="to look forward to" /></label>
          <label>{t({ uk: 'Переклад', ru: 'Перевод', en: 'Translation' })}<input value={f.uk} onChange={(e) => setF({ ...f, uk: e.target.value })} placeholder={t({ uk: 'з нетерпінням чекати', ru: 'с нетерпением ждать', en: 'з нетерпінням чекати' })} /></label>
          <label>{t({ uk: 'Дата уроку', ru: 'Дата урока', en: 'Lesson date' })}<input type="date" value={wDay} max={todayIso()} onChange={(e) => setWDay(e.target.value)} /></label>
          <label>{t({ uk: 'Приклад', ru: 'Пример', en: 'Example' })}<input value={f.example} onChange={(e) => setF({ ...f, example: e.target.value })} placeholder="I look forward to the trip." /></label>
          <div className="t-form__actions"><button className="mu-btn mu-btn--lime" type="submit">{t({ uk: 'Додати', ru: 'Добавить', en: 'Add' })}</button></div>
        </form>}
        {!bulkOpen && f.en.trim().length >= 2 && (loadingSug || sug) && (
          <div className="t-sug">
            {loadingSug && !sug && <p className="t-muted">{t({ uk: 'Шукаю переклад і приклади…', ru: 'Ищу перевод и примеры…', en: 'Looking for translations and examples…' })}</p>}
            {sug && sug.translations.length > 0 && (
              <div><small>{t({ uk: 'Обери переклад (можна кілька)', ru: 'Выбери перевод (можно несколько)', en: 'Pick translations (you can choose several)' })}</small>
                <div className="g-chips" style={{ justifyContent: 'flex-start' }}>
                  {sug.translations.map((x) => <button key={x} type="button" className={`g-chip ${hasTr(f.uk, x) ? 'is-on' : ''}`} onClick={() => setF({ ...f, uk: toggleTr(f.uk, x) })}>{x}</button>)}
                </div>
              </div>
            )}
            {sug && sug.examples.length > 0 && (
              <div><small>{t({ uk: 'Обери приклад', ru: 'Выбери пример', en: 'Pick an example' })}</small>
                <div className="t-sug__ex">
                  {sug.examples.map((x) => <button key={x.en} type="button" className={`t-sug__item ${f.example === x.en ? 'is-on' : ''}`} onClick={() => setF({ ...f, example: x.en })}><b>{x.en}</b>{x.tr && <span>{x.tr}</span>}</button>)}
                </div>
                <small className="t-muted">{t({ uk: 'Приклади: Tatoeba (CC BY 2.0 FR)', ru: 'Примеры: Tatoeba (CC BY 2.0 FR)', en: 'Examples: Tatoeba (CC BY 2.0 FR)' })}</small>
              </div>
            )}
            {sug && !sug.translations.length && !sug.examples.length && <p className="t-muted">{t({ uk: 'Підказок не знайшлося, впиши переклад вручну.', ru: 'Подсказок не нашлось, впиши перевод вручную.', en: 'No suggestions found, type the translation yourself.' })}</p>}
          </div>
        )}
      </div>

      <div className="t-card">
        <div className="t-card__head">
          <h2>{t({ uk: 'Словник', ru: 'Словарь', en: 'Vocabulary' })} ({words.length})</h2>
          {words.length > 0 && <a href={`/print/words/${id}`} className="mu-btn t-btn-sm"><Icon id="e-book" />{t({ uk: 'Друк / PDF', ru: 'Печать / PDF', en: 'Print / PDF' })}</a>}
          {words.length >= 4 && (
            <button className="mu-btn t-btn-sm" onClick={() => setPlay(!play)}><Icon id="e-trophy" />{play ? t({ uk: 'Сховати гру', ru: 'Скрыть игру', en: 'Hide game' }) : t({ uk: 'Грати цими словами', ru: 'Играть этими словами', en: 'Play with these words' })}</button>
          )}
        </div>
        {words.length > 0 && words.length < 4 && <p className="t-muted">{t({ uk: `Додай ще ${4 - words.length}, і з цих слів можна буде грати.`, ru: `Добавь ещё ${4 - words.length}, и этими словами можно будет играть.`, en: `Add ${4 - words.length} more and you can play with these words.` })}</p>}
        {play && <div className="t-game"><GameHub sets={sets} /></div>}
        {words.length ? (
          <VocabList words={words} onEdit={updateWord} onRemove={removeWord} onSpeak={(en) => speakEn(en, 0.9)} showTags printHref={(day) => `/print/words/${id}?day=${day}`} />
        ) : <p className="t-empty">{t({ uk: 'Слова, які ти додаси, з’являться тут. Скоро учень бачитиме їх у своєму кабінеті і гратиме ними.', ru: 'Слова, которые ты добавишь, появятся здесь. Скоро ученик будет видеть их в своём кабинете и играть ими.', en: 'Words you add will show up here. Soon your student will see them in their account and play with them.' })}</p>}
      </div>
    </>
  );
}

function NotesTab({ id }: { id: string }) {
  const t = useT();
  const { data, addNote, updateNote, removeNote, addLessons, setLessonStatus } = useTeacher();
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const [mark, setMark] = useState<'done' | 'missed' | ''>('done');
  const [text, setText] = useState('');
  const [day, setDay] = useState(today());
  const [files, setFiles] = useState<{ file: File; url: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [edit, setEdit] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const docRef = useRef<HTMLInputElement>(null);
  const [docs, setDocs] = useState<File[]>([]);
  const [drop, setDrop] = useState(false); // файл тягнуть над формою
  const notes = data.notes.filter((n) => n.studentId === id);
  const MAXB = 50 * 1024 * 1024;
  // будь-які файли (перетягнуті, вставлені чи вибрані): картинки йдуть у скріни, решта в документи
  const takeFiles = (list: FileList | File[]) => {
    const all = Array.from(list);
    const big = all.filter((f) => f.size > MAXB);
    if (big.length) setErr(t({ uk: `Завеликий файл: ${big[0].name}. Максимум 50 МБ.`, ru: `Слишком большой файл: ${big[0].name}. Максимум 50 МБ.`, en: `File too big: ${big[0].name}. Max 50 MB.` }));
    else setErr('');
    const ok = all.filter((f) => f.size <= MAXB);
    const imgs = ok.filter((f) => f.type.startsWith('image/'));
    const rest = ok.filter((f) => !f.type.startsWith('image/'));
    if (imgs.length) addFiles(imgs);
    if (rest.length) setDocs((d) => [...d, ...rest].slice(0, 8));
  };

  const addFiles = (list: FileList | File[]) => {
    const imgs = Array.from(list).filter((f) => f.type.startsWith('image/')).slice(0, 8 - files.length);
    setFiles((fs) => [...fs, ...imgs.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
  };
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !files.length && !docs.length && !mark) return;
    setBusy(true); setErr('');
    const urls: string[] = [];
    for (const f of files) {
      const r = await uploadFile(f.file);
      if ('error' in r) { setErr(r.error); setBusy(false); return; }
      urls.push(r.url);
    }
    const docFiles: { url: string; name: string }[] = [];
    for (const f of docs) {
      const r = await uploadFile(f);
      if ('error' in r) { setErr(r.error); setBusy(false); return; }
      docFiles.push({ url: r.url, name: f.name });
    }
    const at = day === today() ? undefined : new Date(`${day}T12:00:00`).toISOString();
    if (text.trim() || urls.length || docFiles.length) addNote(id, text.trim(), { images: urls, files: docFiles, at });
    // позначка «був / не прийшов»: заняття цього дня, а якщо його нема в розкладі, створюємо
    if (mark) {
      const sameDay = data.lessons.filter((l) => l.studentId === id && (() => { const d = new Date(l.start); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` === day; })());
      const target = sameDay.find((l) => l.status === 'planned') ?? sameDay[0];
      if (target) setLessonStatus(target.id, mark);
      else {
        const prev = data.lessons.filter((l) => l.studentId === id).sort((a, b) => b.start.localeCompare(a.start))[0];
        const tm = prev ? new Date(prev.start) : null;
        const hh = tm ? `${String(tm.getHours()).padStart(2, '0')}:${String(tm.getMinutes()).padStart(2, '0')}` : '12:00';
        addLessons({ studentId: id, start: new Date(`${day}T${hh}:00`).toISOString(), duration: prev?.duration ?? 60, status: mark });
      }
    }
    setText(''); setFiles([]); setDocs([]); setDay(today()); setBusy(false);
  };

  return (
    <div className="t-card">
      <h2>{t({ uk: 'Що було на уроці', ru: 'Что было на уроке', en: 'Lesson log' })}</h2>
      <p className="t-muted t-private">{t({ uk: 'Бачиш тільки ти.', ru: 'Видишь только ты.', en: 'Only you can see this.' })}</p>
      <form className={`t-note-form t-log-form ${drop ? 'is-drop' : ''}`} onSubmit={save}
        onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setDrop(true); } }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDrop(false); }}
        onDrop={(e) => { if (e.dataTransfer.files.length) { e.preventDefault(); setDrop(false); takeFiles(e.dataTransfer.files); } }}>
        {drop && <div className="t-drop-hint">{t({ uk: 'Відпусти, і файл додасться', ru: 'Отпусти, и файл добавится', en: 'Drop to add the file' })}</div>}
        <div className="t-log-form__top">
          <label className="t-log-form__day">{t({ uk: 'Дата уроку', ru: 'Дата урока', en: 'Lesson date' })}<input type="date" value={day} max={today()} onChange={(e) => setDay(e.target.value)} /></label>
          <div className="t-log-mark" role="group" aria-label={t({ uk: 'Чи був урок', ru: 'Был ли урок', en: 'Did the lesson happen' })}>
            <button type="button" className={`g-chip ${mark === 'done' ? 'is-on' : ''}`} aria-pressed={mark === 'done'} onClick={() => setMark('done')}>{t({ uk: 'Урок був', ru: 'Урок был', en: 'Lesson took place' })}</button>
            <button type="button" className={`g-chip ${mark === 'missed' ? 'is-on' : ''}`} aria-pressed={mark === 'missed'} onClick={() => setMark('missed')}>{t({ uk: 'Не прийшов', ru: 'Не пришёл', en: 'No-show' })}</button>
            <button type="button" className={`g-chip ${mark === '' ? 'is-on' : ''}`} aria-pressed={mark === ''} onClick={() => setMark('')}>{t({ uk: 'Без позначки', ru: 'Без отметки', en: 'No mark' })}</button>
          </div>
        </div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4}
          onPaste={(e) => { const fl = Array.from(e.clipboardData.files || []); if (fl.length) { e.preventDefault(); takeFiles(fl); } }}
          placeholder={t({ uk: 'Напр.: пройшли Present Perfect, читали текст про подорожі, нові слова: luggage, boarding pass. Плутає since / for. Наступного разу: гра на since / for.', ru: 'Напр.: прошли Present Perfect, читали текст о путешествиях, новые слова: luggage, boarding pass. Путает since / for. В следующий раз: игра на since / for.', en: 'e.g. Did Present Perfect, read a travel text, new words: luggage, boarding pass. Mixes up since / for. Next time: a since / for game.' })} />
        {files.length > 0 && (
          <div className="t-log-thumbs">
            {files.map((f, i) => (
              <span key={f.url} className="t-log-thumb"><img src={f.url} alt="" /><button type="button" onClick={() => setFiles((fs) => fs.filter((_, j) => j !== i))} aria-label={t({ uk: 'Прибрати', ru: 'Убрать', en: 'Remove' })}>✕</button></span>
            ))}
          </div>
        )}
        {docs.length > 0 && (
          <div className="t-docs">
            {docs.map((f, i) => <span key={`${f.name}-${i}`} className="t-doc"><Icon id="e-book" />{f.name}<button type="button" onClick={() => setDocs((d) => d.filter((_, j) => j !== i))} aria-label={t({ uk: 'Прибрати', ru: 'Убрать', en: 'Remove' })}>✕</button></span>)}
          </div>
        )}
        <div className="t-head__actions" style={{ flexWrap: 'wrap' }}>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ''; }} />
          <button type="button" className="mu-btn t-btn-sm" onClick={() => fileRef.current?.click()} disabled={files.length >= 8}><Icon id="d-camera" />{t({ uk: 'Додати скріни', ru: 'Добавить скрины', en: 'Add screenshots' })}</button>
          <input ref={docRef} type="file" multiple hidden accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,.odt,application/pdf" onChange={(e) => { if (e.target.files) takeFiles(e.target.files); e.target.value = ''; }} />
          <button type="button" className="mu-btn t-btn-sm" onClick={() => docRef.current?.click()} disabled={docs.length >= 8}><Icon id="e-book" />{t({ uk: 'Додати документ', ru: 'Добавить документ', en: 'Add a document' })}</button>
          <button className="mu-btn mu-btn--lime" type="submit" disabled={busy}>{busy ? t({ uk: 'Завантажую…', ru: 'Загружаю…', en: 'Uploading…' }) : t({ uk: 'Зберегти', ru: 'Сохранить', en: 'Save' })}</button>
          {err && <span className="t-neg">{err}</span>}
        </div>
      </form>
      {notes.map((n) => (
        <div key={n.id} className="t-note">
          <small>{fmtDate(n.at, t.lang)}</small>
          {edit === n.id ? (
            <div className="t-note-form">
              <textarea rows={3} value={editText} onChange={(e) => setEditText(e.target.value)} />
              <div className="t-head__actions">
                <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={() => { updateNote(n.id, { text: editText.trim() }); setEdit(null); }}>{t({ uk: 'Зберегти', ru: 'Сохранить', en: 'Save' })}</button>
                <button type="button" className="mu-btn t-btn-sm" onClick={() => setEdit(null)}>{t({ uk: 'Скасувати', ru: 'Отмена', en: 'Cancel' })}</button>
              </div>
            </div>
          ) : n.text && <p>{n.text}</p>}
          {n.images && n.images.length > 0 && (
            <div className="t-log-thumbs">{n.images.map((u) => <a key={u} href={u} target="_blank" rel="noreferrer" className="t-log-thumb"><img src={u} alt="" loading="lazy" /></a>)}</div>
          )}
          {n.files && n.files.length > 0 && (
            <div className="t-docs">{n.files.map((f) => <a key={f.url} href={f.url} target="_blank" rel="noreferrer" className="t-doc"><Icon id="e-book" />{f.name}</a>)}</div>
          )}
          <div className="t-note__acts">
            {edit !== n.id && <button className="t-link-btn" onClick={() => { setEdit(n.id); setEditText(n.text); }}>{t({ uk: 'Змінити', ru: 'Изменить', en: 'Edit' })}</button>}
            <button className="t-icon-btn" onClick={() => removeNote(n.id)} aria-label={t({ uk: 'Видалити нотатку', ru: 'Удалить заметку', en: 'Delete note' })}>✕</button>
          </div>
        </div>
      ))}
    </div>
  );
}

// До якої дати оплачено: ідемо по запланованих заняттях, поки вистачає балансу (короткий урок рахується частково)
export function paidUntil(data: ReturnType<typeof useTeacher>['data'], id: string, extra = 0) {
  const s = data.students.find((x) => x.id === id); if (!s || !s.price) return null;
  let left = balanceOf(data, id) + extra; if (left < s.price / 2) return null;
  const now = Date.now();
  const next = data.lessons.filter((l) => l.studentId === id && l.status === 'planned' && new Date(l.start).getTime() > now && l.trial !== 'free').sort((a, b) => a.start.localeCompare(b.start));
  let last: string | null = null; let n = 0;
  for (const l of next) { const cost = billedUnits([l]) * s.price; if (left + 0.01 < cost) break; left -= cost; last = l.start; n++; }
  const more = Math.floor(left / s.price); // оплачено більше, ніж є в розкладі
  return { until: last, n, more };
}

function PayTab({ id }: { id: string }) {
  const t = useT();
  const { data, addPayment, removePayment, updateStudent } = useTeacher();
  const s = data.students.find((x) => x.id === id)!;
  const post = s.payMode === 'post' || s.payMode === 'once';
  const owed0 = Math.max(0, -balanceOf(data, id));
  const [amount, setAmount] = useState(String(s.payMode === 'once' ? (owed0 || s.price || '') : post ? (owed0 || s.price || '') : (s.price * 4 || '')));
  const [note, setNote] = useState('');
  const pays = data.payments.filter((p) => p.studentId === id);
  const done = data.lessons.filter((l) => l.studentId === id && (l.status === 'done' || l.status === 'charged')).length + (s.owedLessons ?? 0);
  const paid = pays.reduce((n, p) => n + p.amount, 0) + (s.prepaidLessons ?? 0) * s.price;
  const b = balanceOf(data, id);
  const lessonsLeft = s.price ? Math.floor(b / s.price) : 0;

  return (
    <>
      <div className="t-stats">
        <div className="t-stat t-stat--lime"><b>{fmtMoney(paid, t.lang)}</b><span>{t({ uk: 'оплачено', ru: 'оплачено', en: 'paid' })}</span></div>
        <div className="t-stat t-stat--sky"><b>{done}</b><span>{t({ uk: 'проведено занять', ru: 'проведено занятий', en: 'lessons taught' })}</span></div>
        {(() => { const pu = paidUntil(data, id); return pu?.until ? <div className="t-stat t-stat--lime"><b>{fmtDate(pu.until, t.lang)}</b><span>{t({ uk: 'оплачено до', ru: 'оплачено до', en: 'paid until' })}</span></div> : null; })()}
        <div className={`t-stat ${b < 0 ? 't-stat--tomato' : 't-stat--mustard'}`}>
          <b>{fmtMoney(Math.abs(b), t.lang)}</b><span>{b < 0 ? (post ? t({ uk: `до оплати${s.price ? `, ${Math.round(-b / s.price)} зан.` : ''}`, ru: `к оплате${s.price ? `, ${Math.round(-b / s.price)} зан.` : ''}`, en: `to pay${s.price ? `, ${Math.round(-b / s.price)} lessons` : ''}` }) : t({ uk: 'борг', ru: 'долг', en: 'owes' })) : lessonsLeft > 0 ? t({ uk: `аванс, ще ${lessonsLeft} зан.`, ru: `аванс, ещё ${lessonsLeft} зан.`, en: `prepaid, ${lessonsLeft} more ${lessonsLeft === 1 ? 'lesson' : 'lessons'}` }) : t({ uk: 'баланс', ru: 'баланс', en: 'balance' })}</span>
        </div>
      </div>
      <div className="t-card">
        <h2>{t({ uk: 'Записати оплату', ru: 'Записать оплату', en: 'Record a payment' })}</h2>
        <form className="t-form" onSubmit={(e) => { e.preventDefault(); const n = Number(amount); if (n > 0) { const pu = paidUntil(data, id, n); const tail = pu?.until ? `${t({ uk: 'оплачено до', ru: 'оплачено до', en: 'paid until' })} ${fmtDate(pu.until, t.lang)}` : ''; addPayment(id, n, [note.trim(), tail].filter(Boolean).join(' · ') || undefined); setNote(''); } }}>
          <label>{t({ uk: 'Сума, ₴', ru: 'Сумма, ₴', en: 'Amount, ₴' })}<input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>
          <label>{t({ uk: 'Коментар', ru: 'Комментарий', en: 'Comment' })}<input value={note} onChange={(e) => setNote(e.target.value)} placeholder={t({ uk: 'Напр. пакет 4 заняття, карткою', ru: 'Напр. пакет 4 занятия, картой', en: 'e.g. 4-lesson pack, by card' })} /></label>
          <div className="t-form__actions">
            {post && s.price > 0 && <button type="button" className="mu-btn t-btn-sm" onClick={() => { setAmount(String(s.price)); setNote(t({ uk: 'За 1 заняття', ru: 'За 1 занятие', en: 'For 1 lesson' })); }}>{t({ uk: 'За 1 заняття', ru: 'За 1 занятие', en: 'For 1 lesson' })}</button>}
            {post && b < 0 && <button type="button" className="mu-btn t-btn-sm" onClick={() => { setAmount(String(-b)); setNote(t({ uk: 'За всі проведені заняття', ru: 'За все проведённые занятия', en: 'For all lessons taught' })); }}>{t({ uk: `Усе (${fmtMoney(-b, t.lang)})`, ru: `Всё (${fmtMoney(-b, t.lang)})`, en: `All (${fmtMoney(-b, t.lang)})` })}</button>}
            {!post && s.price > 0 && [4, 8].map((k) => (
              <button key={k} type="button" className="mu-btn t-btn-sm" onClick={() => { setAmount(String(s.price * k)); setNote(t({ uk: `Пакет ${k} занять`, ru: `Пакет ${k} занятий`, en: `${k}-lesson pack` })); }}>{t({ uk: `Пакет ${k}`, ru: `Пакет ${k}`, en: `Pack of ${k}` })}</button>
            ))}
            <button className="mu-btn mu-btn--lime" type="submit">{t({ uk: 'Записати', ru: 'Записать', en: 'Record' })}</button>
          </div>
        </form>
        {(() => { const n = Number(amount); const pu = n > 0 ? paidUntil(data, id, n) : null; const k = s.price ? Math.floor(n / s.price) : 0; const adv = pu ? pu.n + pu.more - k : 0; return pu ? <p className="t-pay-until">{k > 0 ? t({ uk: `${fmtMoney(n, t.lang)} = ${k} зан. `, ru: `${fmtMoney(n, t.lang)} = ${k} зан. `, en: `${fmtMoney(n, t.lang)} = ${k} ${k === 1 ? 'lesson' : 'lessons'}. ` }) : ''}{pu.until ? (adv > 0 ? t({ uk: `Разом з авансом (${adv} зан.) буде оплачено ${pu.n} зан. наперед, до ${fmtDate(pu.until, t.lang)}.`, ru: `Вместе с авансом (${adv} зан.) будет оплачено ${pu.n} зан. вперёд, до ${fmtDate(pu.until, t.lang)}.`, en: `With the advance (${adv}), ${pu.n} lessons will be paid ahead, until ${fmtDate(pu.until, t.lang)}.` }) : t({ uk: `Оплачено до ${fmtDate(pu.until, t.lang)}.`, ru: `Оплачено до ${fmtDate(pu.until, t.lang)}.`, en: `Paid until ${fmtDate(pu.until, t.lang)}.` })) : ''}{pu.more > 0 ? (pu.until ? t({ uk: ` Ще ${pu.more} зан. понад розклад.`, ru: ` Ещё ${pu.more} зан. сверх расписания.`, en: ` Plus ${pu.more} more lessons beyond the schedule.` }) : t({ uk: `Вистачить на ${pu.more} зан. Додай уроки в розклад, і тут з’явиться дата «оплачено до».`, ru: `Хватит на ${pu.more} зан. Добавь уроки в расписание, и здесь появится дата «оплачено до».`, en: `Enough for ${pu.more} lessons. Add lessons to the schedule to see the paid-until date.` })) : ''}</p> : null; })()}
        <p className="t-muted">{t({ uk: 'Оплати мінус проведені заняття.', ru: 'Оплаты минус проведённые занятия.', en: 'Payments minus lessons held.' })}</p>
      </div>
      <label className="t-card t-remind">
        <input type="checkbox" checked={!!s.payRemind} onChange={(e) => updateStudent(id, { payRemind: e.target.checked })} />
        <span>
          <b>{t({ uk: 'Нагадувати про оплату в Telegram', ru: 'Напоминать об оплате в Telegram', en: 'Send payment reminders in Telegram' })}</b>
          <small className="t-muted">{s.adult
            ? t({ uk: 'Учню, коли є борг. Не частіше разу на тиждень.', ru: 'Ученику, когда есть долг. Не чаще раза в неделю.', en: 'To the student when there is a balance due. At most once a week.' })
            : t({ uk: 'Батькам, коли є борг. Не частіше разу на тиждень.', ru: 'Родителям, когда есть долг. Не чаще раза в неделю.', en: 'To the parents when there is a balance due. At most once a week.' })}
            {s.adult ? (!s.tg ? t({ uk: ' Учень ще не підключив Telegram.', ru: ' Ученик ещё не подключил Telegram.', en: ' The student hasn’t connected Telegram yet.' }) : '') : (!s.parentTg ? t({ uk: ' Батьки ще не підключили Telegram.', ru: ' Родители ещё не подключили Telegram.', en: ' The parents haven’t connected Telegram yet.' }) : '')}</small>
        </span>
      </label>
      {pays.length > 0 && (
        <div className="t-card"><h2>{t({ uk: 'Історія оплат', ru: 'История оплат', en: 'Payment history' })}</h2>
          {pays.map((p) => (
            <div key={p.id} className="t-row">
              <span>{fmtDate(p.at, t.lang)}{p.note ? ` · ${p.note}` : ''}</span>
              <b className="t-pos">+{fmtMoney(p.amount, t.lang)}</b>
              <button className="t-icon-btn" onClick={() => removePayment(p.id)} aria-label={t({ uk: 'Видалити оплату', ru: 'Удалить оплату', en: 'Delete payment' })}>✕</button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function ProfileTab({ id, onDelete }: { id: string; onDelete: () => void }) {
  const t = useT();
  const { data, updateStudent } = useTeacher();
  const s = data.students.find((x) => x.id === id)!;
  const [f, setF] = useState({ owed: String(s.owedLessons ?? 0), prepaid: String(s.prepaidLessons ?? 0), name: s.name, level: s.level, price: String(s.price), contact: s.contact ?? '', parent: s.parent ?? '', link: s.link ?? '', song: s.song ?? '', songUrl: s.songUrl ?? '', about: s.about ?? '', payMode: s.payMode ?? 'pre' });
  const [saved, setSaved] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [adult, setAdult] = useState(Boolean(s.adult));
  const [nmt, setNmt] = useState(Boolean(s.nmt));
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { setF({ ...f, [k]: e.target.value }); setSaved(false); };

  return (
    <>
    <div className="t-card">
      <h2>{t({ uk: 'Профіль учня', ru: 'Профиль ученика', en: 'Student profile' })}</h2>
      <form className="t-form" onSubmit={(e) => {
        e.preventDefault();
        updateStudent(id, { name: f.name.trim() || s.name, level: f.level, price: Number(f.price) || 0, contact: f.contact.trim() || undefined, parent: f.parent.trim() || undefined, link: f.link.trim() || undefined, song: f.song.trim() || undefined, songUrl: f.songUrl.trim() || undefined, about: f.about.trim() || undefined, payMode: f.payMode === 'post' || f.payMode === 'once' ? f.payMode : 'pre', adult, nmt, owedLessons: Math.max(0, Number(f.owed) || 0), prepaidLessons: Math.max(0, Number(f.prepaid) || 0) });
        setSaved(true);
      }}>
        <AudienceToggles adult={adult} nmt={nmt} onAdult={(v) => { setAdult(v); setSaved(false); }} onNmt={(v) => { setNmt(v); setSaved(false); }} />
        <label>{t({ uk: 'Ім’я', ru: 'Имя', en: 'Name' })}<input value={f.name} onChange={set('name')} /></label>
        <label>{t({ uk: 'Рівень', ru: 'Уровень', en: 'Level' })}<input value={f.level} onChange={set('level')} /></label>
        <label>{t({ uk: 'Ціна заняття, ₴', ru: 'Цена занятия, ₴', en: 'Price per lesson, ₴' })}<input type="number" min="0" value={f.price} onChange={set('price')} /></label>
        <label>{t({ uk: 'Як платить', ru: 'Как платит', en: 'How they pay' })}<select value={f.payMode} onChange={set('payMode')}>
          <option value="pre">{t({ uk: 'Наперед (пакетом)', ru: 'Заранее (пакетом)', en: 'In advance (pack)' })}</option>
          <option value="post">{t({ uk: 'Після занять', ru: 'После занятий', en: 'After lessons' })}</option>
          <option value="once">{t({ uk: 'Разово перед кожним уроком', ru: 'Разово перед каждым уроком', en: 'Before each lesson' })}</option>
        </select></label>
        <fieldset className="t-form__wide t-start">
          <legend>{t({ uk: 'Стартовий баланс (уроки до Murly)', ru: 'Стартовый баланс (уроки до Murly)', en: 'Opening balance (lessons before Murly)' })}</legend>
          <label>{t({ uk: 'Проведено, але ще не оплачено, уроків', ru: 'Проведено, но ещё не оплачено, уроков', en: 'Taught but not paid yet, lessons' })}<input type="number" min="0" value={f.owed} onChange={set('owed')} /></label>
          <label>{t({ uk: 'Оплачено наперед, уроків', ru: 'Оплачено наперёд, уроков', en: 'Paid in advance, lessons' })}<input type="number" min="0" value={f.prepaid} onChange={set('prepaid')} /></label>
        </fieldset>
        <label>{t({ uk: 'Контакт учня', ru: 'Контакт ученика', en: 'Student contact' })}<input value={f.contact} onChange={set('contact')} /></label>
        <label>{t({ uk: 'Контакт батьків', ru: 'Контакт родителей', en: 'Parent contact' })}<input value={f.parent} onChange={set('parent')} /></label>
        <label className="t-form__wide">{t({ uk: 'Посилання на дзвінок', ru: 'Ссылка на звонок', en: 'Call link' })}<input value={f.link} onChange={set('link')} placeholder={t({ uk: 'Порожньо: твоє посилання з налаштувань', ru: 'Пусто: твоя ссылка из настроек', en: 'Empty: your link from Settings' })} /></label>
        <label>{t({ uk: 'Улюблена пісня', ru: 'Любимая песня', en: 'Favourite song' })}<input value={f.song} onChange={set('song')} placeholder={t({ uk: 'Напр. Imagine Dragons, Believer', ru: 'Напр. Imagine Dragons, Believer', en: 'e.g. Imagine Dragons, Believer' })} /></label>
        <label>{t({ uk: 'Посилання на пісню', ru: 'Ссылка на песню', en: 'Link to the song' })}<input value={f.songUrl} onChange={set('songUrl')} placeholder="YouTube / Spotify" /></label>
        <label className="t-form__wide">{t({ uk: 'Про учня', ru: 'Об ученике', en: 'About the student' })}<textarea rows={3} value={f.about} onChange={set('about')} maxLength={600} placeholder={t({ uk: 'Хобі, цілі, що любить обговорювати, на що звернути увагу', ru: 'Хобби, цели, что любит обсуждать, на что обратить внимание', en: 'Hobbies, goals, favourite topics, things to keep in mind' })} /></label>
        <div className="t-form__actions">
          {saved && <span className="t-pos">{t({ uk: 'Збережено', ru: 'Сохранено', en: 'Saved' })}</span>}
          <button className="mu-btn mu-btn--lime" type="submit">{t({ uk: 'Зберегти', ru: 'Сохранить', en: 'Save' })}</button>
        </div>
      </form>
      <div className="t-danger">
        {!confirm
          ? <button className="t-link-btn" onClick={() => setConfirm(true)}>{t({ uk: 'Видалити учня', ru: 'Удалить ученика', en: 'Delete student' })}</button>
          : <><span>{t({ uk: `Видалити ${s.name} разом із заняттями, словником, нотатками й оплатами?`, ru: `Удалить ${s.name} вместе с занятиями, словарём, заметками и оплатами?`, en: `Delete ${s.name} together with lessons, vocabulary, notes and payments?` })}</span>
              <button className="mu-btn t-btn-sm" onClick={() => setConfirm(false)}>{t({ uk: 'Ні', ru: 'Нет', en: 'No' })}</button>
              <button className="mu-btn mu-btn--tomato t-btn-sm" onClick={onDelete}>{t({ uk: 'Так, видалити', ru: 'Да, удалить', en: 'Yes, delete' })}</button></>}
      </div>
    </div>
    <LoginBox id={id} />
    </>
  );
}

function InviteBox({ id }: { id: string }) {
  const t = useT();
  const { data, mode, createInvite } = useTeacher();
  const s = data.students.find((x) => x.id === id)!;
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [err, setErr] = useState(false);
  if (s.joined || mode !== 'cloud') return null;

  const link = s.inviteCode ? `${window.location.origin}/join/${s.inviteCode}` : '';
  const make = async () => { setBusy(true); setErr(false); const c = await createInvite(id); setBusy(false); if (!c) setErr(true); };
  const copy = async () => { try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* */ } };

  return (
    <div className="t-card t-invite t-private">
      <div>
        <h2><Icon id="d-send" />{t({ uk: `Запроси ${s.name} в Murly`, ru: `Пригласи ${s.name} в Murly`, en: `Invite ${s.name} to Murly` })}</h2>
      </div>
      {link ? (
        <div className="t-invite__link">
          <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} aria-label={t({ uk: 'Посилання-запрошення', ru: 'Ссылка-приглашение', en: 'Invite link' })} />
          <button className="mu-btn mu-btn--lime t-btn-sm" onClick={copy}>{copied ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати', ru: 'Копировать', en: 'Copy' })}</button>
        </div>
      ) : (
        <button className="mu-btn mu-btn--lime" onClick={make} disabled={busy}>{busy ? t({ uk: 'Створюю…', ru: 'Создаю…', en: 'Creating…' }) : t({ uk: 'Створити посилання', ru: 'Создать ссылку', en: 'Create link' })}</button>
      )}
      {err && <p className="t-neg">{t({ uk: 'Не вийшло створити посилання. Спробуй ще раз.', ru: 'Не получилось создать ссылку. Попробуй ещё раз.', en: 'Could not create the link. Please try again.' })}</p>}
    </div>
  );
}

// Вхід учня за номером телефону і PIN (без пошти). PIN видно тут і в кабінеті учня, щоб підказати, якщо забув.
function LoginBox({ id }: { id: string }) {
  const t = useT();
  const { data, mode, setLogin } = useTeacher();
  const s = data.students.find((x) => x.id === id)!;
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState(s.loginPhone ? `+${s.loginPhone}` : (s.contact && /\d{9,}/.test(s.contact.replace(/\D/g, '')) ? s.contact : ''));
  const [pin, setPin] = useState(s.loginPin ?? randomPin());
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [copied, setCopied] = useState(false);
  const [showPin, setShowPin] = useState(false);
  if (mode !== 'cloud') return null;
  const url = typeof window !== 'undefined' ? `${window.location.origin}/login` : '/login';
  const msg = s.loginPhone && s.loginPin ? t({ uk: `Вхід у Murly: ${url}\nНомер: ${fmtPhone(s.loginPhone)}\nPIN: ${s.loginPin}`, ru: `Вход в Murly: ${url}\nНомер: ${fmtPhone(s.loginPhone)}\nPIN: ${s.loginPin}`, en: `Murly login: ${url}\nNumber: ${fmtPhone(s.loginPhone)}\nPIN: ${s.loginPin}` }) : '';
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('');
    const r = await setLogin(id, phone, pin);
    setBusy(false);
    if (r.ok) { setOpen(false); return; }
    setErr(r.error === 'bad_phone' ? t({ uk: 'Перевір номер телефону.', ru: 'Проверь номер телефона.', en: 'Check the phone number.' })
      : r.error === 'bad_pin' ? t({ uk: 'PIN: від 4 до 8 цифр або латинських літер.', ru: 'PIN: от 4 до 8 цифр или латинских букв.', en: 'PIN: 4 to 8 digits or Latin letters.' })
      : r.error === 'pin_taken' ? t({ uk: 'На цьому номері вже є учень з таким PIN. Обери інший PIN.', ru: 'На этом номере уже есть ученик с таким PIN. Выбери другой PIN.', en: 'Another student on this number has this PIN. Pick a different one.' })
      : t({ uk: 'Не вдалося зберегти. Спробуй ще раз.', ru: 'Не удалось сохранить. Попробуй ещё раз.', en: 'Could not save. Please try again.' }));
  };
  const copy = async () => { try { await navigator.clipboard.writeText(msg); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* */ } };

  return (
    <div className="t-card t-login t-private">
      <div className="t-card__head">
        <h2><Icon id="d-phone" />{t({ uk: 'Вхід за номером і PIN', ru: 'Вход по номеру и PIN', en: 'Login with phone and PIN' })}</h2>
        {s.loginPin && !open && <button type="button" className="t-link-btn" onClick={() => setOpen(true)}>{t({ uk: 'Змінити', ru: 'Изменить', en: 'Change' })}</button>}
      </div>
      {s.loginPhone && s.loginPin && !open ? (
        <>
          <div className="t-login__show">
            <span>{t({ uk: 'Номер', ru: 'Номер', en: 'Number' })}: <b>{fmtPhone(s.loginPhone)}</b></span>
            <span>PIN: <b className="t-login__pin">{showPin ? s.loginPin : '•'.repeat(s.loginPin.length)}</b>{' '}
              <button type="button" className="t-link-btn" onClick={() => setShowPin((v) => !v)}>{showPin ? t({ uk: 'Сховати', ru: 'Скрыть', en: 'Hide' }) : t({ uk: 'Показати', ru: 'Показать', en: 'Show' })}</button></span>
          </div>
          <p className="t-muted">{t({ uk: `Учень входить на ${url}: номер і PIN, без пошти і пароля.`, ru: `Ученик входит на ${url}: номер и PIN, без почты и пароля.`, en: `The student logs in at ${url} with the number and PIN, no email or password.` })}</p>
          <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={copy}>{copied ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати для учня', ru: 'Копировать для ученика', en: 'Copy for the student' })}</button>
        </>
      ) : (
        <>
          {!s.loginPin && <p className="t-muted">{t({ uk: 'Вхід за номером телефону і PIN.', ru: 'Вход по номеру телефона и PIN.', en: 'Log in with a phone number and PIN.' })}</p>}
          <form className="t-login__form" onSubmit={save}>
            <label>{t({ uk: 'Номер телефону', ru: 'Номер телефона', en: 'Phone number' })}<input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+380 67 123 45 67" required /></label>
            <label>PIN<input value={pin} onChange={(e) => setPin(e.target.value.trim())} maxLength={8} required className="t-login__pin" /></label>
            <button type="submit" className="mu-btn mu-btn--lime t-btn-sm" disabled={busy}>{busy ? '…' : t({ uk: 'Зберегти', ru: 'Сохранить', en: 'Save' })}</button>
            {s.loginPin && <button type="button" className="t-link-btn" onClick={() => setOpen(false)}>{t({ uk: 'Скасувати', ru: 'Отмена', en: 'Cancel' })}</button>}
          </form>
          {err && <p className="t-neg">{err}</p>}
        </>
      )}
    </div>
  );
}

const GAMES = [
  { id: 'quiz', label: { uk: 'Квіз', ru: 'Квиз', en: 'Quiz' } as T }, { id: 'match', label: { uk: 'Пари', ru: 'Пары', en: 'Pairs' } as T },
  { id: 'anagram', label: { uk: 'Анаграма', ru: 'Анаграмма', en: 'Anagram' } as T }, { id: 'cards', label: { uk: 'Картки', ru: 'Карточки', en: 'Cards' } as T }, { id: 'hangman', label: { uk: 'Вгадай слово', ru: 'Угадай слово', en: 'Hangman' } as T }, { id: 'spell', label: { uk: 'Напиши слово', ru: 'Напиши слово', en: 'Spell it' } as T }, { id: 'listen', label: { uk: 'Слово на слух', ru: 'Слово на слух', en: 'Listen and pick' } as T }, { id: 'memory', label: { uk: 'Пари на час', ru: 'Пары на время', en: 'Memory race' } as T }, { id: 'crossword', label: { uk: 'Кросворд', ru: 'Кроссворд', en: 'Crossword' } as T }, { id: 'any', label: { uk: 'Учень обирає сам', ru: 'Ученик выбирает сам', en: 'Student picks' } as T },
] as const;

function defaultDue() {
  const d = new Date(); d.setDate(d.getDate() + 3); d.setHours(20, 0, 0, 0);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

function HomeworkTab({ id }: { id: string }) {
  const t = useT();
  const { data, updateStudent } = useTeacher();
  const stu = data.students.find((x) => x.id === id);
  const list = data.homework.filter((h) => h.studentId === id);
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="t-card">
        <div className="t-card__head"><h2>{t({ uk: 'Домашні завдання', ru: 'Домашние задания', en: 'Homework' })}</h2>
          <button className="mu-btn mu-btn--lime t-btn-sm" onClick={() => setOpen(!open)}>{open ? t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' }) : t({ uk: '+ Задати', ru: '+ Задать', en: '+ Assign' })}</button></div>
        {open && <HomeworkForm studentIds={[id]} onDone={() => setOpen(false)} />}
        {stu && !stu.adult && (
          <label className="t-remind t-remind--inline">
            <input type="checkbox" checked={!stu.passOff} onChange={(e) => updateStudent(id, { passOff: !e.target.checked })} />
            <span><b>{t({ uk: 'Пропуск за монетки', ru: 'Пропуск за монетки', en: 'Coin pass' })}</b><small className="t-muted">{t({ uk: 'Учень може раз на тиждень віддати 30 монеток і отримати +1 день до терміну.', ru: 'Ученик может раз в неделю отдать 30 монеток и получить +1 день к сроку.', en: 'Once a week the student can spend 30 coins for 1 extra day.' })}</small></span>
          </label>
        )}
        {!list.length && !open && <p className="t-empty">{t({ uk: 'Ще немає завдань. Задай гру зі словника або письмове завдання, і учень побачить його у своєму кабінеті.', ru: 'Заданий пока нет. Задай игру со словами из словаря или письменное задание, и ученик увидит его в своём кабинете.', en: 'No homework yet. Assign a vocabulary game or a written task and your student will see it in their account.' })}</p>}
      </div>
      {list.map((h) => <HomeworkItem key={h.id} hwId={h.id} />)}
    </>
  );
}

// Форма домашки: для одного учня або для всієї групи (кожному свій екземпляр)
export function HomeworkForm({ studentIds, groupId, onDone, pickedOutside }: { studentIds: string[]; groupId?: string; onDone?: () => void; pickedOutside?: boolean }) { // pickedOutside: учнів обирають над формою
  const t = useT();
  const { data, addHomework } = useTeacher();
  const words = studentIds.length ? Math.min(...studentIds.map((sid) => data.words.filter((w) => w.studentId === sid).length)) : 0;
  const wordsRu = plural(words, 'ru', { uk: ['слово', 'слова', 'слів'], ru: ['слово', 'слова', 'слов'], en: ['word', 'words'] });
  const [kind, setKind] = useState<'game' | 'text' | 'exercise' | 'mock' | 'quest'>(pickedOutside ? 'text' : 'exercise');
  const [mock, setMock] = useState(MOCK_IDS[0]);
  const [quest, setQuest] = useState(QUEST_LIST[0].id);
  const [sections, setSections] = useState<Section[]>([]);
  const [game, setGame] = useState<'quiz' | 'match' | 'anagram' | 'cards' | 'hangman' | 'spell' | 'listen' | 'memory' | 'crossword' | 'any'>('any');
  const [direction, setDirection] = useState<'en' | 'uk'>('en');
  const [title, setTitle] = useState('');
  const [instructions, setInstructions] = useState('');
  const [due, setDue] = useState(defaultDue());
  const [formKey, setFormKey] = useState(0);
  const [files, setFiles] = useState<HwFile[]>([]);
  // слова для гри: учитель обирає конкретні слова зі словника учня (порожньо = усі слова)
  const pool = studentIds.length === 1 ? data.words.filter((w) => w.studentId === studentIds[0]) : [];
  const [picked, setPicked] = useState<string[]>([]);
  // «Задати ще й іншим»: та сама домашка кільком учням без повторного набору
  const [extra, setExtra] = useState<string[]>([]);
  const others = groupId || pickedOutside ? [] : data.students.filter((x) => !studentIds.includes(x.id));
  const targets = [...studentIds, ...extra.filter((x) => others.some((o) => o.id === x))];
  const kids = data.students.filter((x) => targets.includes(x.id) && !x.adult);
  const [toParent, setToParent] = useState<boolean | null>(null);
  const parentOn = toParent ?? kids.some((x) => x.parentTg);
  const group = targets.length > 1 || Boolean(groupId);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targets.length) return;
    // упражнение без вопросов, но с картинкой або текстом відправляємо як письмове завдання
    const k0 = kind === 'exercise' && !sections.length && (files.length || instructions.trim()) ? 'text' : kind;
    if (k0 === 'text' && !instructions.trim() && !files.length) return;
    if (k0 === 'exercise' && !sections.length) return;
    const gameLabel = game === 'any' ? t({ uk: 'Гра на вибір', ru: 'Игра на выбор', en: 'Game of your choice' }) : t(GAMES.find((g) => g.id === game)!.label);
    const base = {
      kind: k0 === 'quest' ? 'game' as const : k0,
      title: title.trim() || (kind === 'quest' ? `${t({ uk: 'Знайди мене', ru: 'Найди меня', en: 'Find me' })} ${t(QUEST_LIST.find((q) => q.id === quest)!.title)}` : kind === 'mock' ? t({ uk: `Пробний НМТ №${mock}`, ru: `Пробный НМТ №${mock}`, en: `NMT mock test #${mock}` }) : kind === 'game' ? `${t({ uk: 'Слова', ru: 'Слова', en: 'Words' })}: ${gameLabel.toLowerCase()}` : k0 === 'exercise' ? t({ uk: 'Вправа', ru: 'Упражнение', en: 'Exercise' }) : t({ uk: 'Письмове завдання', ru: 'Письменное задание', en: 'Written task' })),
      items: k0 === 'exercise' ? sections : undefined,
      instructions: instructions.trim() || undefined,
      game: kind === 'quest' ? quest : kind === 'game' ? game : kind === 'mock' ? mock : undefined,
      direction: kind === 'game' ? direction : undefined,
      files: files.length ? files : undefined,
      wordList: kind === 'game' && picked.length >= 2 ? pool.filter((w) => picked.includes(w.id)).map((w) => ({ en: w.en, uk: w.uk })) : undefined,
      due: due ? new Date(due).toISOString() : undefined,
      groupId,
    } as const;
    targets.forEach((sid) => addHomework({ ...base, studentId: sid, toParent: parentOn && kids.some((k) => k.id === sid) ? true : undefined }));
    setExtra([]);
    setTitle(''); setInstructions(''); setDue(defaultDue()); setSections([]); setFormKey((k) => k + 1); setFiles([]); setPicked([]);
    onDone?.();
  };

  return (
    <form className="t-hw-form" onSubmit={submit}>
      <div className="g-chips" style={{ justifyContent: 'flex-start' }}>
        <button type="button" className={`g-chip ${kind === 'exercise' ? 'is-on' : ''}`} onClick={() => setKind('exercise')}>{t({ uk: 'Вправа з автоперевіркою', ru: 'Упражнение с автопроверкой', en: 'Auto-checked exercise' })}</button>
        <button type="button" className={`g-chip ${kind === 'game' ? 'is-on' : ''}`} onClick={() => setKind('game')}>{t({ uk: 'Гра зі словника', ru: 'Игра со словами из словаря', en: 'Vocabulary game' })}</button>
        <button type="button" className={`g-chip ${kind === 'text' ? 'is-on' : ''}`} onClick={() => setKind('text')}>{t({ uk: 'Письмове завдання', ru: 'Письменное задание', en: 'Written task' })}</button>
        <button type="button" className={`g-chip ${kind === 'quest' ? 'is-on' : ''}`} onClick={() => setKind('quest')}>{t({ uk: 'Гра-квест (діти)', ru: 'Игра-квест (дети)', en: 'Quest game (kids)' })}</button>
        <button type="button" className={`g-chip ${kind === 'mock' ? 'is-on' : ''}`} onClick={() => setKind('mock')}>{t({ uk: 'Пробний НМТ', ru: 'Пробный НМТ', en: 'NMT mock test' })}</button>
      </div>
      {kind === 'quest' && (
        <div className="t-form">
          <label>{t({ uk: 'Місце', ru: 'Место', en: 'Place' })}<select value={quest} onChange={(e) => setQuest(e.target.value)}>{QUEST_LIST.map((q) => <option key={q.id} value={q.id}>{t(q.title)}</option>)}</select></label>
          <p className="t-muted t-form__wide">{t({ uk: '«Знайди мене»: 9 озвучених завдань англійською (A1–A2). Результат «з першої спроби» прийде в домашку.', ru: '«Найди меня»: 9 озвученных заданий на английском (A1–A2). Результат «с первой попытки» придёт в домашку.', en: '“Find me”: 9 voiced tasks in English (A1–A2). The first-try score is saved to the homework.' })}</p>
        </div>
      )}
      {kind === 'mock' && (
        <div className="t-form">
          <label>{t({ uk: 'Варіант', ru: 'Вариант', en: 'Variant' })}<select value={mock} onChange={(e) => setMock(e.target.value)}>{MOCK_IDS.map((id) => <option key={id} value={id}>{t({ uk: `Пробний НМТ №${id}`, ru: `Пробный НМТ №${id}`, en: `NMT mock test #${id}` })}</option>)}</select></label>
          <p className="t-muted t-form__wide">{t({ uk: 'Бал збережеться в домашці сам.', ru: 'Балл сохранится в домашке сам.', en: 'The score is saved to the homework automatically.' })}</p>
        </div>
      )}
      {kind === 'game' && words < 4 && <p className="t-neg">{group
        ? t({ uk: 'У когось із групи в словнику менше 4 слів. Додай слова кожному, щоб задати гру.', ru: 'У кого-то из группы в словаре меньше 4 слов. Добавь слова каждому, чтобы задать игру.', en: 'Someone in the group has fewer than 4 words. Add words for everyone to assign a game.' })
        : t({ uk: `У словнику учня ${words} слів. Додай хоча б 4, щоб задати гру.`, ru: `В словаре ученика ${words} ${wordsRu}. Добавь хотя бы 4, чтобы задать игру.`, en: `The student has ${words} ${words === 1 ? 'word' : 'words'} in their vocabulary. Add at least 4 to assign a game.` })}</p>}
      {kind === 'game' && (
        <div className="t-form">
          <label>{t({ uk: 'Гра', ru: 'Игра', en: 'Game' })}<select value={game} onChange={(e) => setGame(e.target.value as typeof game)}>{GAMES.map((g) => <option key={g.id} value={g.id}>{t(g.label)}</option>)}</select></label>
          <label>{t({ uk: 'Напрямок', ru: 'Направление', en: 'Direction' })}<select value={direction} onChange={(e) => setDirection(e.target.value as 'en' | 'uk')}>
            <option value="en">{t({ uk: 'Англ → Укр', ru: 'Англ → Укр', en: 'Eng → Ukr' })}</option><option value="uk">{t({ uk: 'Укр → Англ', ru: 'Укр → Англ', en: 'Ukr → Eng' })}</option></select></label>
        </div>
      )}
      {kind === 'exercise' && <ExerciseEditor key={formKey} onChange={setSections} />}
      {kind === 'exercise' && pickedOutside && sections.length > 0 && !targets.length && <HwLinkBox key={JSON.stringify(sections)} title={title.trim() || t({ uk: 'Вправа', ru: 'Упражнение', en: 'Exercise' })} items={sections} />}
      {kind === 'game' && pool.length >= 4 && (
        <div className="hw-pick">
          <div className="hw-pick__head">
            <b>{t({ uk: 'Які слова в гру', ru: 'Какие слова в игру', en: 'Which words go into the game' })}</b>
            <span className="t-muted">{picked.length ? t({ uk: `Обрано: ${picked.length}`, ru: `Выбрано: ${picked.length}`, en: `Selected: ${picked.length}` }) : t({ uk: 'Нічого не обрано = усі слова словника', ru: 'Ничего не выбрано = все слова словаря', en: 'Nothing selected = all words' })}</span>
            <button type="button" className="g-chip" onClick={() => setPicked(pool.slice(0, 10).map((w) => w.id))}>{t({ uk: 'Останні 10', ru: 'Последние 10', en: 'Last 10' })}</button>
            <button type="button" className="g-chip" onClick={() => setPicked(pool.slice(0, 20).map((w) => w.id))}>{t({ uk: 'Останні 20', ru: 'Последние 20', en: 'Last 20' })}</button>
            <button type="button" className="g-chip" onClick={() => setPicked([])}>{t({ uk: 'Усі', ru: 'Все', en: 'All' })}</button>
          </div>
          <div className="hw-pick__list">
            {pool.map((w) => (
              <label key={w.id} className={picked.includes(w.id) ? 'on' : ''}><input type="checkbox" checked={picked.includes(w.id)} onChange={(e) => setPicked((p) => (e.target.checked ? [...p, w.id] : p.filter((x) => x !== w.id)))} /><b>{w.en}</b><span>{w.uk}</span></label>
            ))}
          </div>
          {picked.length > 0 && picked.length < 4 && <p className="t-neg" style={{ fontSize: 13 }}>{t({ uk: 'Для гри потрібно хоча б 4 слова.', ru: 'Для игры нужно хотя бы 4 слова.', en: 'A game needs at least 4 words.' })}</p>}
        </div>
      )}
      {kind !== 'mock' && kind !== 'quest' && (
        <div className="hw-attach">
          <b>{t({ uk: 'Картинки й файли до завдання', ru: 'Картинки и файлы к заданию', en: 'Pictures and files for the task' })}</b>
          <span className="t-muted">{t({ uk: 'Напр. картинка, яку треба описати, або PDF з текстом', ru: 'Напр. картинка, которую нужно описать, или PDF с текстом', en: 'e.g. a picture to describe or a PDF with a text' })}</span>
          <HwFileList files={files} onRemove={(i) => setFiles((f) => f.filter((_, k) => k !== i))} />
          <HwUpload paste count={files.length} onAdd={(f) => setFiles((x) => [...x, ...f])} />
        </div>
      )}
      <div className="t-form">
        <label>{t({ uk: 'Назва', ru: 'Название', en: 'Title' })}<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={kind === 'game' ? t({ uk: 'Напр. Слова з Unit 5', ru: 'Напр. Слова из Unit 5', en: 'e.g. Words from Unit 5' }) : kind === 'exercise' ? t({ uk: 'Напр. Past Simple, Unit 3', ru: 'Напр. Past Simple, Unit 3', en: 'e.g. Past Simple, Unit 3' }) : t({ uk: 'Напр. Твір про літо', ru: 'Напр. Сочинение о лете', en: 'e.g. Essay about summer' })} /></label>
        <div className="t-form__wide"><WhenPicker value={due} onChange={setDue} /></div>
        <label className="t-form__wide">{kind === 'text' ? t({ uk: 'Завдання', ru: 'Задание', en: 'Task' }) : t({ uk: 'Коментар для учня (необов’язково)', ru: 'Комментарий для ученика (необязательно)', en: 'Comment for the student (optional)' })}
          <textarea rows={3} value={instructions} onChange={(e) => setInstructions(e.target.value)}
            placeholder={kind === 'text' ? t({ uk: 'Напр. Напиши 5 речень у Present Perfect про свій тиждень', ru: 'Напр. Напиши 5 предложений в Present Perfect о своей неделе', en: 'e.g. Write 5 sentences in Present Perfect about your week' }) : t({ uk: 'Напр. Пройди двічі, поки не буде без помилок', ru: 'Напр. Пройди дважды, пока не будет без ошибок', en: 'e.g. Do it twice until there are no mistakes' })} required={kind === 'text'} />
        </label>
        {others.length > 0 && (
          <div className="t-form__wide t-hw-more">
            <small>{t({ uk: 'Задати це ж завдання ще й іншим учням', ru: 'Задать это же задание ещё и другим ученикам', en: 'Also assign this task to' })}</small>
            <div className="g-chips" style={{ justifyContent: 'flex-start' }}>
              {others.map((o) => <button key={o.id} type="button" className={`g-chip ${extra.includes(o.id) ? 'is-on' : ''}`} aria-pressed={extra.includes(o.id)} onClick={() => setExtra((x) => (x.includes(o.id) ? x.filter((y) => y !== o.id) : [...x, o.id]))}>{o.name}</button>)}
            </div>
          </div>
        )}
        {kids.length > 0 && <ParentToggle on={parentOn} set={setToParent} kids={kids} />}
        {pickedOutside && !targets.length && <p className="t-muted t-form__wide">{t({ uk: 'Обери, кому задати, вгорі.', ru: 'Выбери вверху, кому задать.', en: 'Choose the students above first.' })}</p>}
        <div className="t-form__actions"><button className="mu-btn mu-btn--lime" type="submit" disabled={!targets.length || (kind === 'game' && words < 4) || (kind === 'game' && picked.length > 0 && picked.length < 4) || (kind === 'exercise' && !sections.length && !files.length && !instructions.trim()) || (kind === 'text' && !instructions.trim() && !files.length)}>{group ? t({ uk: `Задати всім (${targets.length})`, ru: `Задать всем (${targets.length})`, en: `Assign to all (${targets.length})` }) : t({ uk: 'Задати', ru: 'Задать', en: 'Assign' })}</button></div>
      </div>
    </form>
  );
}

export function HomeworkItem({ hwId, showStudent }: { hwId: string; showStudent?: boolean }) {
  const t = useT();
  const { data, updateHomework, removeHomework } = useTeacher();
  const h = data.homework.find((x) => x.id === hwId)!;
  const [fb, setFb] = useState(h.feedback ?? '');
  const [copy, setCopy] = useState(false);
  const [aiBusy, setAiBusy] = useState(false);
  const aiOn = !!data.settings.ai;
  const overdue = h.status === 'assigned' && h.due && new Date(h.due) < new Date();
  // задати ще раз: новий термін (за замовчуванням +3 дні, 20:00) і повідомлення учню
  const plus3 = () => { const d = new Date(Date.now() + 3 * 86400000); d.setHours(20, 0, 0, 0); const z = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T20:00`; };
  const [again, setAgain] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const resend = async () => {
    if (!again) return;
    const due = new Date(again).toISOString();
    updateHomework(h.id, { due, status: 'assigned' });
    await fetch('/api/teacher', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'resendHomework', p: { id: h.id, due } }) }).catch(() => {});
    setAgain(null); setSent(true); setTimeout(() => setSent(false), 4000);
  };
  const statusTag = h.status === 'checked' ? <span className="t-tag t-tag--done">{t({ uk: 'Перевірено', ru: 'Проверено', en: 'Checked' })}</span>
    : h.status === 'done' ? <span className="t-tag t-tag--warn">{t({ uk: 'Чекає перевірки', ru: 'Ждёт проверки', en: 'Waiting for review' })}</span>
    : overdue ? <span className="t-tag t-tag--late">{t({ uk: 'Прострочено', ru: 'Просрочено', en: 'Overdue' })}</span> : <span className="t-tag">{t({ uk: 'Задано', ru: 'Задано', en: 'Assigned' })}</span>;

  return (
    <div className={`t-card t-hw is-${h.status}`}>
      <div className="t-card__head">
        <h2 style={{ fontSize: 19 }}>{showStudent && (() => { const st = data.students.find((x) => x.id === h.studentId); return st ? <Link href={`/teacher/students/${st.id}?tab=hw`} className="t-hw__who">{st.name}</Link> : null; })()}{h.title}</h2>
        <div className="t-hw__meta">{statusTag}{h.due && <span className="t-muted">{t({ uk: 'до', ru: 'до', en: 'due' })} {fmtDate(h.due, t.lang)}</span>}</div>
      </div>
      {(overdue || again !== null || sent) && (
        <div className="t-hw__again">
          {again === null
            ? (sent ? <span className="t-pos" role="status">{t({ uk: 'Надіслано ще раз, учень отримав повідомлення.', ru: 'Отправлено ещё раз, ученик получил уведомление.', en: 'Sent again, the student was notified.' })}</span>
              : <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={() => setAgain(plus3())}>{t({ uk: 'Задати ще раз', ru: 'Задать ещё раз', en: 'Assign again' })}</button>)
            : <>
              <label>{t({ uk: 'Новий термін', ru: 'Новый срок', en: 'New due date' })} <input type="datetime-local" value={again} onChange={(e) => setAgain(e.target.value)} /></label>
              <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={resend}>{t({ uk: 'Надіслати учню', ru: 'Отправить ученику', en: 'Send to the student' })}</button>
              <button type="button" className="mu-btn t-btn-sm" onClick={() => setAgain(null)}>{t({ uk: 'Скасувати', ru: 'Отмена', en: 'Cancel' })}</button>
            </>}
        </div>
      )}
      {h.passUsed && <p className="t-muted" style={{ fontSize: 13 }}>{t({ uk: 'Учень узяв пропуск за монетки: +1 день.', ru: 'Ученик взял пропуск за монетки: +1 день.', en: 'The student used a coin pass: +1 day.' })}</p>}
      {h.instructions && <p className="t-hw__text"><LinkText text={h.instructions} /></p>}
      {h.files?.length ? <HwFileList files={h.files} /> : null}
      {h.wordList?.length ? <p className="t-muted" style={{ fontSize: 13 }}>{t({ uk: 'Слова в грі', ru: 'Слова в игре', en: 'Words in the game' })}: {h.wordList.map((w) => w.en).join(', ')}</p> : null}
      {h.studentFiles?.length ? <div className="t-hw__answer"><small>{t({ uk: 'Фото й файли від учня', ru: 'Фото и файлы от ученика', en: 'Photos and files from the student' })}</small><HwFileList files={h.studentFiles} /></div> : null}
      {h.kind !== 'text' && h.score != null && (() => {
        // для вправ рахуємо наживо: враховує ✓ / ✕ вчителя
        const live = (h.kind === 'exercise' || h.kind === 'lesson') && h.items && h.answers ? grade(h.kind === 'lesson' ? lessonSections(h.items as Block[]) : (h.items as Section[]), h.answers, h.overrides) : null;
        const sc = live ? live.score : h.score; const tot = live ? live.total : h.total;
        return tot ? <p><b>{t({ uk: 'Результат', ru: 'Результат', en: 'Score' })}: {sc} / {tot}</b></p> : null;
      })()}
      {(h.kind === 'exercise' || h.kind === 'lesson') && h.items && (() => {
        const secs = h.kind === 'lesson' ? lessonSections(h.items as Block[]) : (h.items as Section[]);
        return (
          <details className="t-hw__details" open={h.status === 'done'}>
            <summary>{h.answers ? t({ uk: 'Відповіді учня', ru: 'Ответы ученика', en: 'Student answers' }) : t({ uk: 'Завдання', ru: 'Задание', en: 'Task' })}</summary>
            <ExerciseView sections={secs} answers={h.answers ?? {}} marks={h.answers ? grade(secs, h.answers, h.overrides).marks : undefined}
              showCorrect={!!h.answers} overrides={h.overrides} onOverride={(k, v) => {
                const ov = { ...(h.overrides ?? {}) };
                if (v == null) delete ov[k]; else ov[k] = v;
                const g = grade(secs, h.answers ?? {}, ov);
                updateHomework(h.id, { overrides: ov, score: g.score, total: g.total });
              }} aiNotes={h.aiNotes} />
            {h.answers && (() => {
              const todo = manualKeys(secs, h.answers).filter((k) => !(k in (h.overrides ?? {})));
              return todo.length ? (
                <div className="t-judge-all">
                  <span>{t({ uk: `Без автоперевірки: ${todo.length}. Познач ✓ або ✕ біля кожної відповіді.`, ru: `Без автопроверки: ${todo.length}. Отметь ✓ или ✕ у каждого ответа.`, en: `Not auto-checked: ${todo.length}. Mark each answer ✓ or ✕.` })}</span>
                  <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={() => {
                    const ov = { ...(h.overrides ?? {}) }; todo.forEach((k) => { ov[k] = true; });
                    const g = grade(secs, h.answers ?? {}, ov);
                    updateHomework(h.id, { overrides: ov, score: g.score, total: g.total });
                  }}>{t({ uk: 'Решта правильно', ru: 'Остальные верно', en: 'All the rest correct' })}</button>
                  {aiOn && <button type="button" className="mu-btn t-btn-sm" disabled={aiBusy} onClick={async () => {
                    setAiBusy(true);
                    try {
                      const r = await fetch('/api/teacher', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'aiCheckHomework', p: { id: h.id } }) });
                      const j = await r.json();
                      if (j.ok) updateHomework(h.id, { overrides: j.overrides, aiNotes: j.aiNotes, score: j.score, total: j.total });
                      else alert(t({ uk: 'Не вдалося перевірити, спробуй ще раз', ru: 'Не получилось проверить, попробуй ещё раз', en: 'Could not check, try again' }));
                    } finally { setAiBusy(false); }
                  }}>{aiBusy ? t({ uk: 'Перевіряю…', ru: 'Проверяю…', en: 'Checking…' }) : t({ uk: 'Перевірити ІІ', ru: 'Проверить ИИ', en: 'Check with AI' })}</button>}
                </div>
              ) : <p className="t-muted" style={{ fontSize: 14 }}>{t({ uk: 'Помилилась перевірка? Натисни «Зарахувати» біля відповіді.', ru: 'Ошиблась проверка? Нажми «Засчитать» у ответа.', en: 'Auto-check wrong? Click “Accept” next to the answer.' })}</p>;
            })()}
          </details>
        );
      })()}
      {h.kind === 'text' && h.answer && <div className="t-hw__answer"><small>{t({ uk: 'Відповідь учня', ru: 'Ответ ученика', en: 'Student answer' })}</small><p style={{ whiteSpace: 'pre-line' }}>{h.answer}</p></div>}
      {h.note && <div className="t-hw__answer t-hw__note"><small>{t({ uk: 'Заметки й питання учня', ru: 'Заметки и вопросы ученика', en: 'Student notes and questions' })}</small><p style={{ whiteSpace: 'pre-line' }}>{h.note}</p></div>}
      {h.status !== 'assigned' && (
        <form className="t-note-form" onSubmit={(e) => { e.preventDefault(); updateHomework(h.id, { feedback: fb.trim() || undefined, status: 'checked' }); }}>
          <textarea className="t-hw__fb" rows={8} value={fb} onChange={(e) => setFb(e.target.value)} placeholder={t({ uk: 'Коментар для учня: що вийшло, над чим попрацювати', ru: 'Комментарий для ученика: что получилось, над чем поработать', en: 'Comment for the student: what went well, what to work on' })} />
          <button className="mu-btn mu-btn--lime t-btn-sm" type="submit">{h.status === 'checked' ? t({ uk: 'Оновити коментар', ru: 'Обновить комментарий', en: 'Update comment' }) : t({ uk: 'Перевірено', ru: 'Проверено', en: 'Mark as checked' })}</button>
        </form>
      )}
      <div className="t-danger" style={{ marginTop: 0, paddingTop: 8 }}>
        <button className="t-link-btn" onClick={() => setCopy(!copy)}>{t({ uk: 'Задати іншому учню', ru: 'Задать другому ученику', en: 'Assign to another student' })}</button>
        <button className="t-link-btn" onClick={() => removeHomework(h.id)}>{t({ uk: 'Видалити завдання', ru: 'Удалить задание', en: 'Delete task' })}</button>
      </div>
      {copy && <CopyHomework hwId={h.id} onDone={() => setCopy(false)} />}
    </div>
  );
}

// Копія домашки іншим учням: те саме завдання, нові екземпляри, свіжий термін
function CopyHomework({ hwId, onDone }: { hwId: string; onDone: () => void }) {
  const t = useT();
  const { data, addHomework } = useTeacher();
  const h = data.homework.find((x) => x.id === hwId);
  const [pick, setPick] = useState<string[]>([]);
  const [due, setDue] = useState(defaultDue());
  const [toParent, setToParent] = useState<boolean | null>(null);
  const [done, setDone] = useState(0);
  if (!h) return null;
  const others = data.students.filter((x) => x.id !== h.studentId);
  const kids = others.filter((x) => pick.includes(x.id) && !x.adult);
  const parentOn = toParent ?? kids.some((x) => x.parentTg);
  const go = () => {
    pick.forEach((sid) => addHomework({
      studentId: sid, kind: h.kind, title: h.title, instructions: h.instructions, items: h.items, game: h.game, direction: h.direction,
      due: due ? new Date(due).toISOString() : undefined,
      toParent: parentOn && kids.some((k) => k.id === sid) ? true : undefined,
    }));
    setDone(pick.length); setPick([]);
    window.setTimeout(onDone, 1600);
  };
  if (!others.length) return <p className="t-muted">{t({ uk: 'Інших учнів поки немає.', ru: 'Других учеников пока нет.', en: 'No other students yet.' })}</p>;
  return (
    <div className="t-hw-copy">
      <WhoPicker students={others} groups={data.groups.map((g) => ({ ...g, studentIds: g.studentIds.filter((x) => x !== h.studentId) }))} ids={pick} setIds={setPick} />
      <div className="t-form">
        <div className="t-form__wide"><WhenPicker value={due} onChange={setDue} /></div>
        {kids.length > 0 && <ParentToggle on={parentOn} set={setToParent} kids={kids} />}
        <div className="t-form__actions">
          {done > 0 ? <span className="t-pos">{t({ uk: `Задано: ${done}`, ru: `Задано: ${done}`, en: `Assigned: ${done}` })}</span>
            : <button type="button" className="mu-btn mu-btn--lime t-btn-sm" disabled={!pick.length} onClick={go}>{t({ uk: `Задати (${pick.length})`, ru: `Задать (${pick.length})`, en: `Assign (${pick.length})` })}</button>}
        </div>
      </div>
    </div>
  );
}

// Галочка «Надіслати батькам у Telegram» (лише для дітей)
function ParentToggle({ on, set, kids }: { on: boolean; set: (v: boolean) => void; kids: { id: string; name: string; parentTg?: boolean }[] }) {
  const t = useT();
  const missing = kids.filter((k) => !k.parentTg);
  return (
    <div className="t-form__wide t-hw-parent">
      <label className="t-check"><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} />
        {t({ uk: 'Надіслати батькам у Telegram', ru: 'Отправить родителям в Telegram', en: 'Send to parents on Telegram' })}</label>
      {on && missing.length > 0 && <small className="t-muted">{t({
        uk: `Батьки ще не підключили бота: ${missing.map((k) => k.name).join(', ')}. Посилання для них: кнопка «Telegram» у картці учня.`,
        ru: `Родители ещё не подключили бота: ${missing.map((k) => k.name).join(', ')}. Ссылка для них: кнопка «Telegram» в карточке ученика.`,
        en: `Parents have not connected the bot yet: ${missing.map((k) => k.name).join(', ')}. Their link is under the Telegram button on the student card.`,
      })}</small>}
    </div>
  );
}

// Статистика учня: відвідуваність, домашки, бал, слова (зручно показати батькам)
function StudentStats({ id }: { id: string }) {
  const t = useT();
  const { data } = useTeacher();
  const ls = data.lessons.filter((l) => l.studentId === id);
  const held = ls.filter((l) => l.status === 'done').length;
  const missed = ls.filter((l) => l.status === 'missed' || l.status === 'charged').length;
  const att = held + missed ? Math.round((held / (held + missed)) * 100) : null;
  const hw = data.homework.filter((h) => h.studentId === id);
  const hwDone = hw.filter((h) => h.status !== 'assigned');
  const scored = hwDone.filter((h) => h.total);
  const avg = scored.length ? Math.round((scored.reduce((n, h) => n + (h.score ?? 0) / (h.total || 1), 0) / scored.length) * 100) : null;
  const late = hw.filter((h) => h.status === 'assigned' && h.due && new Date(h.due) < new Date()).length;
  const words = data.words.filter((w) => w.studentId === id).length;
  // останні 8 оцінок: міні-графік
  const last = scored.slice().sort((a, b) => (a.doneAt || a.createdAt).localeCompare(b.doneAt || b.createdAt)).slice(-8);
  const items: { v: string; l: string; warn?: boolean }[] = [
    { v: String(held), l: t({ uk: 'занять проведено', ru: 'занятий проведено', en: 'lessons held' }) },
    { v: att != null ? `${att}%` : '–', l: t({ uk: `відвідуваність${missed ? `, пропусків ${missed}` : ''}`, ru: `посещаемость${missed ? `, пропусков ${missed}` : ''}`, en: `attendance${missed ? `, ${missed} missed` : ''}` }), warn: att != null && att < 80 },
    { v: `${hwDone.length}/${hw.length}`, l: t({ uk: `домашок здано${late ? `, прострочено ${late}` : ''}`, ru: `домашек сдано${late ? `, просрочено ${late}` : ''}`, en: `homework done${late ? `, ${late} overdue` : ''}` }), warn: late > 0 },
    { v: avg != null ? `${avg}%` : '–', l: t({ uk: 'середній бал', ru: 'средний балл', en: 'average score' }) },
    { v: String(words), l: t({ uk: 'слів у словнику', ru: 'слов в словаре', en: 'words learned' }) },
  ];
  if (!ls.length && !hw.length && !words) return null;
  return (
    <div className="t-stats" aria-label={t({ uk: 'Статистика', ru: 'Статистика', en: 'Stats' })}>
      {items.map((x) => <div key={x.l} className={`t-stats__item ${x.warn ? 'is-warn' : ''}`}><b>{x.v}</b><span>{x.l}</span></div>)}
      {last.length >= 2 && (
        <div className="t-stats__item t-stats__chart" title={t({ uk: 'Останні результати', ru: 'Последние результаты', en: 'Recent scores' })}>
          <div className="t-bars">{last.map((h) => { const p = Math.round(((h.score ?? 0) / (h.total || 1)) * 100); return <i key={h.id} style={{ height: `${Math.max(6, p)}%` }} title={`${h.title}: ${p}%`} />; })}</div>
          <span>{t({ uk: 'останні результати', ru: 'последние результаты', en: 'recent scores' })}</span>
        </div>
      )}
    </div>
  );
}

// Готові повідомлення, які вчитель пересилає в месенджер: одразу видно, навіщо це посилання
type ML = 'uk' | 'ru' | 'en';
const pickL = (l: ML, o: { uk: string; ru: string; en: string }) => o[l];
const parentMsg = (l: ML, name: string, url: string) => pickL(l, {
  uk: `Вітаю! Підключіть бота Murly в Telegram, щоб будь-коли бачити все про заняття англійською (${name}):\n• розклад, минулі заняття й відвідуваність\n• скільки оплачено або до сплати\n• домашні завдання й оцінки\n• нові домашки приходитимуть самі\n\nРеєструватися не потрібно: натисніть посилання і «Start», далі все в кнопках меню.\n${url}`,
  ru: `Здравствуйте! Подключите бота Murly в Telegram, чтобы в любой момент видеть всё о занятиях английским (${name}):\n• расписание, прошедшие занятия и посещаемость\n• сколько оплачено или к оплате\n• домашние задания и оценки\n• новые домашки будут приходить сами\n\nРегистрироваться не нужно: нажмите на ссылку и «Start», дальше всё в кнопках меню.\n${url}`,
  en: `Hello! Connect the Murly bot in Telegram to see everything about ${name}'s English lessons at any time:\n• schedule, past lessons and attendance\n• lessons paid or to pay\n• homework and scores\n• new homework arrives automatically\n\nNo sign-up needed: tap the link and press Start, then use the menu buttons.\n${url}`,
});
const studentMsg = (l: ML, url: string) => pickL(l, {
  uk: `Підключи бота Murly в Telegram, він:\n• нагадає про урок\n• надішле нову домашку\n• покаже твої монетки й успіхи\n\nНатисни посилання і «Start»:\n${url}`,
  ru: `Подключи бота Murly в Telegram, он:\n• напомнит об уроке\n• пришлёт новую домашку\n• покажет твои монетки и успехи\n\nНажми на ссылку и «Start»:\n${url}`,
  en: `Connect the Murly bot in Telegram. It will:\n• remind you about lessons\n• send new homework\n• show your coins and progress\n\nTap the link and press Start:\n${url}`,
});

const loginMsg = (l: ML, url: string, phone: string, pin: string) => pickL(l, {
  uk: `Привіт! Це вхід у твій кабінет Murly з англійської.

1. Відкрий посилання: ${url}
2. Введи номер: ${phone}
3. Введи PIN: ${pin}

Пошта й пароль не потрібні. Там твоя домашка, слова й ігри.`,
  ru: `Привет! Это вход в твой кабинет Murly по английскому.

1. Открой ссылку: ${url}
2. Введи номер: ${phone}
3. Введи PIN: ${pin}

Почта и пароль не нужны. Там твоя домашка, слова и игры.`,
  en: `Hi! Here is how to open your Murly English account.

1. Open the link: ${url}
2. Enter the number: ${phone}
3. Enter the PIN: ${pin}

No email or password needed. Your homework, words and games are there.`,
});

// Один зрозумілий блок «як підключити учня»: вхід по номеру і PIN, бот для батьків, бот для учня.
// Кожен крок: одна кнопка, яка копіює готове повідомлення. Коли все підключено, блок згортається.
function AccessCard({ id, fresh }: { id: string; fresh?: boolean }) {
  const t = useT();
  const { data, mode, setLogin } = useTeacher();
  const s = data.students.find((x) => x.id === id)!;
  const lang = (s.trLang ?? (t.lang as ML)) as ML;
  const [tg, setTg] = useState<{ ready?: boolean; student?: { linked: boolean; link: string }; parent?: { linked: boolean; link: string } } | null>(null);
  const [copied, setCopied] = useState('');
  const [phone, setPhone] = useState(s.loginPhone ? `+${s.loginPhone}` : (s.contact && /\d{9,}/.test(s.contact.replace(/\D/g, '')) ? s.contact : '') || (s.parent && /\d{9,}/.test(s.parent.replace(/\D/g, '')) ? s.parent : ''));
  const [pin] = useState(s.loginPin ?? randomPin());
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [edit, setEdit] = useState(false); const [showPin, setShowPin] = useState(false);
  useEffect(() => { fetch(`/api/tg-links?student=${id}&lang=${lang}`).then((r) => r.json()).then(setTg).catch(() => setTg({ ready: false })); }, [id, lang]);
  // блок можна згорнути хрестиком; пам'ятаємо для кожного учня окремо
  const shutKey = `murly:access-shut:${id}`;
  const [shut, setShut] = useState(false);
  // учень уже має вхід: за замовчуванням блок згорнутий, щоб на телефоні одразу було видно «Що було на уроці»
  const joinedAlready = !!(s.joined || (s.loginPhone && s.loginPin));
  useEffect(() => { try { const v = localStorage.getItem(shutKey); setShut(v === '1' || (v === null && joinedAlready)); } catch { /* */ } }, [shutKey, joinedAlready]);
  const toggleShut = (v: boolean) => { setShut(v); try { localStorage.setItem(shutKey, v ? '1' : '0'); } catch { /* */ } };
  if (mode !== 'cloud') return null;
  const url = typeof window !== 'undefined' ? `${window.location.origin}/login` : 'https://murly.com.ua/login';
  const copy = async (key: string, text: string) => { track('invite_copied', { kind: key }); track('first_invite', {}, true); try { await navigator.clipboard.writeText(text); } catch { window.prompt('', text); } setCopied(key); window.setTimeout(() => setCopied(''), 2500); };
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('');
    const r = await setLogin(id, phone, s.loginPin && !edit ? s.loginPin : pin); setBusy(false);
    if (r.ok) { setEdit(false); return; }
    setErr(r.error === 'bad_phone' ? t({ uk: 'Перевір номер телефону.', ru: 'Проверь номер телефона.', en: 'Check the phone number.' })
      : r.error === 'pin_taken' ? t({ uk: 'На цьому номері вже є учень з таким PIN. Спробуй ще раз.', ru: 'На этом номере уже есть ученик с таким PIN. Попробуй ещё раз.', en: 'Another student on this number has this PIN. Try again.' })
      : t({ uk: 'Не вдалося зберегти. Спробуй ще раз.', ru: 'Не удалось сохранить. Попробуй ещё раз.', en: 'Could not save. Please try again.' }));
  };
  const hasLogin = !!(s.loginPhone && s.loginPin);
  const loginDone = s.joined || hasLogin;
  const parentDone = s.adult || !!tg?.parent?.linked;
  const allDone = loginDone && parentDone;
  const ok = <span className="t-step__ok"><i className="t-check" />{t({ uk: 'Готово', ru: 'Готово', en: 'Done' })}</span>;

  const body = (
    <ol className="t-steps">
      <li className={loginDone ? 'is-done' : ''}>
        <div className="t-step__head"><b>{t({ uk: 'Вхід учня в кабінет', ru: 'Вход ученика в кабинет', en: 'Student login' })}</b>{loginDone && ok}</div>
        {s.joined && !hasLogin ? <p className="t-muted">{t({ uk: 'Учень уже зайшов у свій кабінет.', ru: 'Ученик уже зашёл в свой кабинет.', en: 'The student has already signed in.' })}</p>
          : hasLogin && !edit ? <>
            <p className="t-muted">{t({ uk: 'Натисни кнопку: скопіюється готове повідомлення. Встав його учню або батькам у Telegram чи Viber. Учень відкриє посилання, введе номер і PIN і потрапить у свій кабінет.', ru: 'Нажми кнопку: скопируется готовое сообщение. Вставь его ученику или родителям в Telegram или Viber. Ученик откроет ссылку, введёт номер и PIN и попадёт в свой кабинет.', en: 'Press the button to copy a ready message. Paste it to the student or parents in Telegram or Viber. They open the link, enter the number and PIN, and they are in.' })}</p>
            <button type="button" className="mu-btn mu-btn--lime" onClick={() => copy('login', loginMsg(lang, url, fmtPhone(s.loginPhone!), s.loginPin!))}>{copied === 'login' ? t({ uk: 'Скопійовано! Встав у месенджер', ru: 'Скопировано! Вставь в мессенджер', en: 'Copied! Paste it in a messenger' }) : t({ uk: 'Копіювати повідомлення для учня', ru: 'Копировать сообщение для ученика', en: 'Copy the message for the student' })}</button>
            <p className="t-step__small">{t({ uk: 'Номер', ru: 'Номер', en: 'Number' })}: <b>{fmtPhone(s.loginPhone!)}</b> · PIN: <b>{showPin ? s.loginPin : '•'.repeat(s.loginPin!.length)}</b> <button type="button" className="t-link-btn" onClick={() => setShowPin((v) => !v)}>{showPin ? t({ uk: 'сховати', ru: 'скрыть', en: 'hide' }) : t({ uk: 'показати', ru: 'показать', en: 'show' })}</button> · <button type="button" className="t-link-btn" onClick={() => setEdit(true)}>{t({ uk: 'змінити номер', ru: 'изменить номер', en: 'change the number' })}</button></p>
          </> : <>
            <p className="t-muted">{t({ uk: 'Учень заходитиме за номером телефону і PIN-кодом, без пошти й пароля. Впиши номер учня або когось із батьків, PIN ми придумаємо самі.', ru: 'Ученик будет заходить по номеру телефона и PIN-коду, без почты и пароля. Впиши номер ученика или кого-то из родителей, PIN мы придумаем сами.', en: 'The student will log in with a phone number and a PIN, no email or password. Enter the student’s or a parent’s number, we will make the PIN.' })}</p>
            <form className="t-login__form" onSubmit={save}>
              <label>{t({ uk: 'Номер телефону', ru: 'Номер телефона', en: 'Phone number' })}<input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+380 67 123 45 67" required /></label>
              <button type="submit" className="mu-btn mu-btn--lime" disabled={busy}>{busy ? '…' : t({ uk: 'Створити вхід', ru: 'Создать вход', en: 'Create the login' })}</button>
              {edit && <button type="button" className="t-link-btn" onClick={() => setEdit(false)}>{t({ uk: 'Скасувати', ru: 'Отмена', en: 'Cancel' })}</button>}
            </form>
            {err && <p className="t-neg">{err}</p>}
          </>}
      </li>
      {!s.adult && <li className={parentDone ? 'is-done' : ''}>
        <div className="t-step__head"><b>{t({ uk: 'Бот для батьків у Telegram', ru: 'Бот для родителей в Telegram', en: 'Parent bot in Telegram' })}</b>{parentDone && ok}</div>
        <p className="t-muted">{t({ uk: 'Батьки самі бачитимуть розклад, домашку й оплату, а нагадування прийдуть без тебе. Натисни кнопку і встав повідомлення батькам.', ru: 'Родители сами будут видеть расписание, домашку и оплату, а напоминания придут без тебя. Нажми кнопку и вставь сообщение родителям.', en: 'Parents will see the schedule, homework and payments, and reminders arrive on their own. Press the button and paste the message to the parents.' })}</p>
        {tg?.ready && tg.parent ? <button type="button" className={`mu-btn ${parentDone ? '' : 'mu-btn--lime'}`} onClick={() => copy('parent', parentMsg(lang, s.name, tg.parent!.link))}>{copied === 'parent' ? t({ uk: 'Скопійовано! Встав батькам', ru: 'Скопировано! Вставь родителям', en: 'Copied! Paste it to the parents' }) : t({ uk: 'Копіювати повідомлення для батьків', ru: 'Копировать сообщение для родителей', en: 'Copy the message for the parents' })}</button>
          : <p className="t-muted">{tg ? t({ uk: 'Бот ще не налаштований.', ru: 'Бот ещё не настроен.', en: 'The bot is not set up yet.' }) : '…'}</p>}
      </li>}
      <li className={tg?.student?.linked ? 'is-done' : ''}>
        <div className="t-step__head"><b>{t({ uk: 'Бот для учня (за бажанням)', ru: 'Бот для ученика (по желанию)', en: 'Student bot (optional)' })}</b>{tg?.student?.linked && ok}</div>
        <p className="t-muted">{t({ uk: 'Нагадує учню про урок і надсилає нову домашку.', ru: 'Напоминает ученику об уроке и присылает новую домашку.', en: 'Reminds the student about lessons and sends new homework.' })}</p>
        {tg?.ready && tg.student && <button type="button" className="mu-btn" onClick={() => copy('student', studentMsg(lang, tg.student!.link))}>{copied === 'student' ? t({ uk: 'Скопійовано!', ru: 'Скопировано!', en: 'Copied!' }) : t({ uk: 'Копіювати повідомлення для учня', ru: 'Копировать сообщение для ученика', en: 'Copy the message for the student' })}</button>}
      </li>
    </ol>
  );
  const other = !s.joined && <details className="t-access__other"><summary>{t({ uk: 'Інший спосіб: посилання-запрошення (для тих, хто входить через пошту або Google)', ru: 'Другой способ: ссылка-приглашение (для тех, кто входит через почту или Google)', en: 'Another way: an invite link (for those who sign in with email or Google)' })}</summary><InviteBox id={id} /></details>;

  return allDone ? (
    <details className="t-card t-access t-private">
      <summary><i className="t-check" />{t({ uk: `${s.name}: вхід і бот підключені`, ru: `${s.name}: вход и бот подключены`, en: `${s.name}: login and bot connected` })} <span className="t-muted">{t({ uk: '(показати)', ru: '(показать)', en: '(show)' })}</span></summary>
      {body}
      <div className="t-access__tg"><TelegramButton who="parent" id={s.id} name={s.name} lang={lang} /><TelegramButton who="student" id={s.id} name={s.name} lang={lang} /></div>
    </details>
  ) : shut && !fresh ? (
    <button type="button" className="t-card t-access t-access--shut t-private" onClick={() => toggleShut(false)} aria-expanded={false}>
      <Icon id="d-send" /><b>{t({ uk: `Як підключити ${s.name}`, ru: `Как подключить: ${s.name}`, en: `How to connect ${s.name}` })}</b><span className="t-access__more">{t({ uk: 'Розгорнути', ru: 'Развернуть', en: 'Expand' })} ▾</span>
    </button>
  ) : (
    <div className={`t-card t-access t-private ${fresh ? 't-access--fresh' : ''}`}>
      <button type="button" className="t-access__x" onClick={() => toggleShut(true)} aria-label={t({ uk: 'Згорнути', ru: 'Свернуть', en: 'Collapse' })} title={t({ uk: 'Згорнути', ru: 'Свернуть', en: 'Collapse' })}>×</button>
      {fresh
        ? <h2><Icon id="d-send" />{t({ uk: `Готово, ${s.name} у списку! Тепер надішли доступ`, ru: `Готово, ${s.name} в списке! Теперь отправь доступ`, en: `Done, ${s.name} is added! Now send the access` })}</h2>
        : <h2><Icon id="d-send" />{t({ uk: `Як підключити ${s.name}`, ru: `Как подключить: ${s.name}`, en: `How to connect ${s.name}` })}</h2>}
      {body}{other}
    </div>
  );
}

// Бот Murly для учня або батьків: копіюємо повідомлення з поясненням, що робить бот
function TelegramButton({ who, id, name, lang }: { who: 'student' | 'parent'; id: string; name: string; lang: ML }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [d, setD] = useState<{ ready?: boolean; student?: { linked: boolean; link: string }; parent?: { linked: boolean; link: string } } | null>(null);
  const par = who === 'parent';
  const [copied, setCopied] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    fetch(`/api/tg-links?student=${id}&lang=${lang}`).then((r) => r.json()).then(setD).catch(() => setD({ ready: false }));
    const down = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('pointerdown', down); window.addEventListener('keydown', key);
    return () => { window.removeEventListener('pointerdown', down); window.removeEventListener('keydown', key); };
  }, [open, id, lang]);
  const copy = async (link: string) => { const msg = par ? parentMsg(lang, name, link) : studentMsg(lang, link); try { await navigator.clipboard.writeText(msg); setCopied(true); window.setTimeout(() => setCopied(false), 2500); } catch { window.prompt('', msg); } };
  const x = par ? d?.parent : d?.student;
  const unlink = async () => {
    if (!window.confirm(t({ uk: 'Відключити цей Telegram? Бот перестане надсилати сюди повідомлення про цього учня.', ru: 'Отключить этот Telegram? Бот перестанет присылать туда сообщения об этом ученике.', en: 'Disconnect this Telegram? The bot will stop messaging it about this student.' }))) return;
    await fetch(`/api/tg-links?student=${id}&who=${who}`, { method: 'DELETE' }).catch(() => null);
    setD((v) => v ? { ...v, [who]: { ...(par ? v.parent : v.student)!, linked: false } } : v);
  };
  return (
    <span className="t-tg t-private" ref={box}>
      <button type="button" className="mu-btn t-btn-sm" aria-expanded={open} onClick={() => setOpen(!open)}><Icon id={par ? 'd-heart' : 'd-send'} />{par ? t({ uk: 'Бот для батьків', ru: 'Бот для родителей', en: 'Parent bot' }) : t({ uk: 'Бот для учня', ru: 'Бот для ученика', en: 'Student bot' })}</button>
      {open && (
        <div className="t-tg__pop" role="dialog" aria-label="Telegram">
          {!d && <p className="t-muted">…</p>}
          {d && d.ready === false && <p className="t-muted">{t({ uk: 'Бот ще не налаштований.', ru: 'Бот ещё не настроен.', en: 'The bot is not set up yet.' })}</p>}
          {d?.ready && x && <>
            <p className="t-tg__what">{par
              ? t({ uk: 'Бот Murly в Telegram для батьків: у будь-який момент показує розклад і минулі заняття, відвідуваність, оплату або борг, домашки й оцінки. Нові домашки приходять самі. Реєстрація не потрібна.', ru: 'Бот Murly в Telegram для родителей: в любой момент показывает расписание и прошедшие занятия, посещаемость, оплату или долг, домашки и оценки. Новые домашки приходят сами. Регистрация не нужна.', en: 'The Murly Telegram bot for parents: schedule and past lessons, attendance, payments, homework and scores at any time. New homework arrives automatically. No sign-up.' })
              : t({ uk: 'Бот Murly в Telegram для учня: нагадує про уроки, надсилає нові домашки, показує монетки й успіхи.', ru: 'Бот Murly в Telegram для ученика: напоминает об уроках, присылает новые домашки, показывает монетки и успехи.', en: 'The Murly Telegram bot for the student: lesson reminders, new homework, coins and progress.' })}</p>
            <div className="t-tg__row">
              {x.linked ? <><span className="t-tag t-tag--done">{par ? t({ uk: 'Батьки вже підключили', ru: 'Родители уже подключили', en: 'Already connected' }) : t({ uk: 'Учень уже підключив', ru: 'Ученик уже подключил', en: 'Already connected' })}</span><button type="button" className="t-link-btn" onClick={unlink} title={t({ uk: 'Якщо підключили не той Telegram', ru: 'Если подключили не тот Telegram', en: 'If the wrong Telegram was connected' })}>{t({ uk: 'Відключити', ru: 'Отключить', en: 'Disconnect' })}</button></> : <span className="t-tag">{t({ uk: 'Ще не підключено', ru: 'Ещё не подключено', en: 'Not connected yet' })}</span>}
              <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={() => copy(x.link)}>{copied ? t({ uk: 'Скопійовано!', ru: 'Скопировано!', en: 'Copied!' }) : (par ? t({ uk: 'Копіювати повідомлення батькам', ru: 'Копировать сообщение родителям', en: 'Copy message for parents' }) : t({ uk: 'Копіювати повідомлення учню', ru: 'Копировать сообщение ученику', en: 'Copy message for the student' }))}</button>
            </div>
            <p className="t-muted" style={{ fontSize: 12, margin: '6px 0 0' }}>{par ? t({ uk: 'Скопіюється текст з поясненням і посиланням. Встав його батькам у Telegram або Viber.', ru: 'Скопируется текст с объяснением и ссылкой. Вставь его родителям в Telegram или Viber.', en: 'This copies a message with an explanation and the link. Paste it to the parents in any messenger.' }) : t({ uk: 'Скопіюється текст з поясненням і посиланням.', ru: 'Скопируется текст с объяснением и ссылкой.', en: 'This copies a message with an explanation and the link.' })}</p>
          </>}
        </div>
      )}
    </span>
  );
}
