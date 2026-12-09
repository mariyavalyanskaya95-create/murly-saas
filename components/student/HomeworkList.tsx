'use client';
import { HwFileList, HwUpload, type HwFile } from '../HwFiles';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '../Icon';
import LinkText from '../LinkText';
import QuizGame from '../games/QuizGame';
import MatchGame from '../games/MatchGame';
import AnagramGame from '../games/AnagramGame';
import CardsGame from '../games/CardsGame';
import HangmanGame from '../games/HangmanGame';
import SpellGame from '../games/SpellGame';
import MemoryGame from '../games/MemoryGame';
import ListenGame from '../games/ListenGame';
import CrosswordGame from '../games/CrosswordGame';
import { GameFinishContext } from '../games/finish';
import ExerciseView, { WritingAttach } from '../exercise/ExerciseView';
import { grade, type Answers, type Section } from '@/lib/exercise';
import LessonView from '../lesson/LessonView';
import { lessonSections, type Block } from '@/lib/lesson';
import type { StudentHomework, StudentWord } from '@/lib/student-data';
import { useT } from '@/components/LangProvider';
import { isQuest } from '@/lib/quest-list';
import { gainXp, gainXpMany } from '@/lib/xp-client';
import type { Lang } from '@/lib/i18n';

const LOCALE: Record<Lang, string> = { uk: 'uk-UA', ru: 'ru-RU', en: 'en-GB' };

const fmtDue = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(LOCALE[lang], { weekday: 'short', day: 'numeric', month: 'long' });

async function send(id: string, p: { score?: number; total?: number; answer?: string; answers?: Answers }) {
  const r = await fetch('/api/student', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'submitHomework', id, ...p }) });
  if (r.ok) window.dispatchEvent(new Event('murly:coins'));
  return r.ok;
}

export default function HomeworkList({ homework, words, passOk = false }: { homework: StudentHomework[]; words: StudentWord[]; passOk?: boolean }) {
  const t = useT();
  const [list, setList] = useState(homework);
  const [openId, setOpenId] = useState<string | null>(null);
  // нова домашка від учителя з'являється без перезавантаження: коли учень повертається на вкладку (не частіше ніж раз на 20 с) і щохвилини
  const router = useRouter();
  const last = useRef(Date.now());
  useEffect(() => { setList(homework); }, [homework]);
  useEffect(() => {
    const pull = () => { if (document.visibilityState !== 'visible' || Date.now() - last.current < 20000) return; last.current = Date.now(); router.refresh(); };
    document.addEventListener('visibilitychange', pull); window.addEventListener('focus', pull);
    const iv = window.setInterval(pull, 180000);
    return () => { document.removeEventListener('visibilitychange', pull); window.removeEventListener('focus', pull); window.clearInterval(iv); };
  }, [router]);
  // спочатку те, що здати найближчим часом
  const todo = list.filter((h) => h.status === 'assigned').sort((a, b) => (a.due ? +new Date(a.due) : Infinity) - (b.due ? +new Date(b.due) : Infinity));
  const done = list.filter((h) => h.status !== 'assigned');
  const patch = (id: string, p: Partial<StudentHomework>) => setList((l) => l.map((h) => (h.id === id ? { ...h, ...p } : h)));

  // порожньо: усе одно показуємо блок, щоб пункт меню «Домашка» вів сюди, а не нікуди
  if (!list.length) return (
    <section className="t-card s-hw" id="homework">
      <h2><Icon id="e-board" />{t({ uk: 'Домашка', ru: 'Домашка', en: 'Homework' })}</h2>
      <p className="t-muted">{t({ uk: 'Поки немає. Коли вчитель задасть, вона з’явиться тут.', ru: 'Пока нет. Когда учитель задаст, она появится здесь.', en: 'Nothing yet. When your teacher sets homework, it will appear here.' })}</p>
    </section>
  );

  return (
    <section className="t-card s-hw" id="homework">
      <h2><Icon id="e-board" />{t({ uk: 'Домашка', ru: 'Домашка', en: 'Homework' })}{todo.length ? <span className="s-hw__todo">{t({ uk: `${todo.length} здати`, ru: `${todo.length} сдать`, en: `${todo.length} to do` })}</span> : null}</h2>
      {!todo.length && <p className="t-muted">{t({ uk: 'Усе здано. Молодець!', ru: 'Всё сдано. Молодец!', en: 'All done. Well done!' })}</p>}
      {[...todo, ...done].map((h) => (
        <HomeworkRow key={h.id} h={h} words={words} open={openId === h.id} passOk={passOk}
          onToggle={() => setOpenId(openId === h.id ? null : h.id)} onPatch={(p) => patch(h.id, p)} />
      ))}
    </section>
  );
}

const HW_GAMES = [
  { id: 'quiz', label: { uk: 'Квіз', ru: 'Квиз', en: 'Quiz' } }, { id: 'match', label: { uk: 'Пари', ru: 'Пары', en: 'Pairs' } },
  { id: 'cards', label: { uk: 'Картки', ru: 'Карточки', en: 'Cards' } }, { id: 'memory', label: { uk: 'Пари на час', ru: 'Пары на время', en: 'Memory race' } },
  { id: 'hangman', label: { uk: 'Вгадай слово', ru: 'Угадай слово', en: 'Hangman' } }, { id: 'anagram', label: { uk: 'Анаграма', ru: 'Анаграмма', en: 'Anagram' } },
  { id: 'spell', label: { uk: 'Напиши слово', ru: 'Напиши слово', en: 'Spell it' } }, { id: 'listen', label: { uk: 'Слово на слух', ru: 'Слово на слух', en: 'Listen and pick' } },
  { id: 'crossword', label: { uk: 'Кросворд', ru: 'Кроссворд', en: 'Crossword' } },
];

function HomeworkRow({ h, words, open, onToggle, onPatch, passOk = false }: {
  h: StudentHomework; words: StudentWord[]; open: boolean; onToggle: () => void; onPatch: (p: Partial<StudentHomework>) => void; passOk?: boolean;
}) {
  const t = useT();
  const [answer, setAnswer] = useState(h.answer ?? '');
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState(false);
  const overdue = h.status === 'assigned' && h.due && new Date(h.due) < new Date();
  // «Учень обирає сам»: гру вибирає учень, вибір пам'ятаємо на цьому пристрої
  const choose = h.game === 'any';
  const [gm, setGm] = useState<string>(() => { if (!choose) return h.game || 'quiz'; try { return localStorage.getItem(`murly-hwgame-${h.id}`) || ''; } catch { return ''; } });
  const pickGame = (g: string) => { setGm(g); try { localStorage.setItem(`murly-hwgame-${h.id}`, g); } catch { /* */ } };

  const items = useMemo(() => (h.wordList?.length ? h.wordList : words).map((w) => (h.direction === 'uk' || gm === 'crossword' ? { q: w.uk, a: w.en } : { q: w.en, a: w.uk })), [words, h.direction, gm]);
  const onFinish = async (score: number, total: number) => {
    onPatch({ score, total, status: h.status === 'checked' ? 'checked' : 'done' });
    gainXp(`hw:${h.id}:game`, Math.max(10, Math.min(50, Math.round(total ? (score / total) * 50 : 20))), 'homework', 'homework');
    if (!(await send(h.id, { score, total }))) setErr(true);
  };
  const submitText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) return;
    setSaving(true); setErr(false);
    const ok = await send(h.id, { answer: answer.trim() });
    setSaving(false);
    if (ok) gainXp(`hw:${h.id}:done`, 20, 'homework', 'homework');
    if (ok) onPatch({ answer: answer.trim(), status: h.status === 'checked' ? 'checked' : 'done' }); else setErr(true);
  };

  const tag = h.status === 'checked' ? <span className="t-tag t-tag--done">{t({ uk: 'Перевірено', ru: 'Проверено', en: 'Checked' })}</span>
    : h.status === 'done' ? <span className="t-tag t-tag--warn">{t({ uk: 'Здано', ru: 'Сдано', en: 'Handed in' })}</span>
    : overdue ? <span className="t-tag t-tag--late">{t({ uk: 'Прострочено', ru: 'Просрочено', en: 'Late' })}</span>
    : h.due ? <span className="t-tag">{t({ uk: 'до', ru: 'до', en: 'due' })} {fmtDue(h.due, t.lang)}</span> : null;

  return (
    <div className={`s-hw__item is-${h.status} ${open ? 'is-open' : ''}`}>
      <button className="s-hw__head" onClick={onToggle} aria-expanded={open}>
        <span className="s-hw__title"><Icon id={h.kind === 'mock' ? 'e-cap' : h.kind === 'game' ? 'e-trophy' : h.kind === 'exercise' ? 'e-abc' : h.kind === 'lesson' ? 'e-book' : 'e-pencil'} />{h.title}</span>
        <span className="s-hw__right">{h.score != null && <b>{h.score}/{h.total}</b>}{tag}</span>
      </button>
      {open && (
        <div className="s-hw__body">
          {h.instructions && <p className="t-hw__text"><LinkText text={h.instructions} /></p>}
          {h.files?.length ? <HwFileList files={h.files} /> : null}
          {passOk && h.status === 'assigned' && !h.passUsed && <PassButton h={h} onPatch={onPatch} />}
          {h.feedback && <div className="s-hw__fb"><small>{t({ uk: 'Коментар учителя', ru: 'Комментарий учителя', en: 'Teacher’s comment' })}</small><p>{h.feedback}</p></div>}
          {h.kind === 'game' && isQuest(h.game) && (
            <p><a className="mu-btn mu-btn--lime" href={`/play/quest/${h.game}?hw=${encodeURIComponent(h.id)}`}>{h.status === 'assigned' ? t({ uk: 'Грати квест', ru: 'Играть квест', en: 'Play the quest' }) : t({ uk: 'Зіграти ще раз', ru: 'Сыграть ещё раз', en: 'Play again' })}</a></p>
          )}
          {h.kind === 'game' && !isQuest(h.game) && (
            items.length >= 4
              ? <GameFinishContext.Provider value={onFinish}>
                  {choose && <div className="s-hw__pick"><p><b>{t({ uk: 'Обери гру', ru: 'Выбери игру', en: 'Pick a game' })}</b> <span className="t-muted">{t({ uk: 'слова ті самі, гра будь-яка', ru: 'слова те же, игра любая', en: 'same words, any game' })}</span></p>
                    <div className="rq-chips">{HW_GAMES.map((g) => <button key={g.id} type="button" aria-pressed={gm === g.id} className={`g-chip ${gm === g.id ? 'is-on' : ''}`} onClick={() => pickGame(g.id)}>{t(g.label)}</button>)}</div></div>}
                  {gm && <div className="g-stage" key={gm}>
                    {gm === 'match' ? <MatchGame items={items} /> : gm === 'anagram' ? <AnagramGame items={items} /> : gm === 'cards' ? <CardsGame items={items} /> : gm === 'hangman' ? <HangmanGame items={items} /> : gm === 'spell' ? <SpellGame items={items} /> : gm === 'memory' ? <MemoryGame items={items} /> : gm === 'listen' ? <ListenGame items={items} /> : gm === 'crossword' ? <CrosswordGame items={items} /> : <QuizGame items={items} />}
                  </div>}
                </GameFinishContext.Provider>
              : <p className="t-muted">{t({ uk: 'У словнику поки замало слів для гри.', ru: 'В словаре пока мало слов для игры.', en: 'There are not enough words in your dictionary for a game yet.' })}</p>
          )}
          {h.kind === 'mock' && h.game && (
            <p><a className="mu-btn mu-btn--lime" href={`/nmt/mock/${h.game}?hw=${encodeURIComponent(h.id)}${h.direction && /^q\d+$/.test(h.direction) ? `&q=${h.direction.slice(1)}` : ''}`}>{h.status === 'assigned' ? t({ uk: 'Пройти тест', ru: 'Пройти тест', en: 'Take the test' }) : t({ uk: 'Пройти ще раз', ru: 'Пройти ещё раз', en: 'Take it again' })}</a>
              <span className="t-muted" style={{ display: 'block', marginTop: 8 }}>{t({ uk: 'Коли завершиш тест, бал сам потрапить у домашку.', ru: 'Когда завершишь тест, балл сам попадёт в домашку.', en: 'When you finish, your score is saved here automatically.' })}</span></p>
          )}
          <WritingAttach.Provider value={() => <InlineFiles h={h} onPatch={onPatch} />}>
          {h.kind === 'exercise' && h.items && <ExercisePlayer h={h} onPatch={onPatch} />}
          {h.kind === 'lesson' && h.items && (
            <div className="s-lesson">
              <LessonView plan={{ title: '', blocks: h.items as Block[] }} initialAnswers={h.answers} overrides={h.overrides} xpScope={`hw:${h.id}`}
                submitLabel={t({ uk: 'Перевірити і здати урок', ru: 'Проверить и сдать урок', en: 'Check and hand in the lesson' })}
                onSubmit={async (answers) => {
                  const ok = await send(h.id, { answers });
                  if (ok) { const g = grade(lessonSections(h.items as Block[]), answers, h.overrides); onPatch({ answers, score: g.score, total: g.total, status: h.status === 'checked' ? 'checked' : 'done' }); }
                  return ok;
                }} />
            </div>
          )}
          </WritingAttach.Provider>
          {h.kind === 'text' && (
            <form className="t-note-form" onSubmit={submitText}>
              <textarea className="ex-write" rows={8} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder={t({ uk: 'Пиши відповідь тут', ru: 'Пиши ответ здесь', en: 'Write your answer here' })} />
              <button className="mu-btn mu-btn--lime" type="submit" disabled={saving}>{saving ? t({ uk: 'Надсилаю…', ru: 'Отправляю…', en: 'Sending…' }) : h.answer ? t({ uk: 'Оновити відповідь', ru: 'Обновить ответ', en: 'Update answer' }) : t({ uk: 'Здати', ru: 'Сдать', en: 'Hand in' })}</button>
            </form>
          )}
          {h.kind !== 'game' && h.kind !== 'mock' && <StudentFiles h={h} onPatch={onPatch} />}
          <HomeworkNote h={h} onPatch={onPatch} />
          {err && <p className="t-neg">{t({ uk: 'Не вдалося зберегти. Перевір інтернет і спробуй ще раз.', ru: 'Не удалось сохранить. Проверь интернет и попробуй ещё раз.', en: 'Could not save. Check your internet and try again.' })}</p>}
        </div>
      )}
    </div>
  );
}

// Заметки й питання до вчителя: можна вписати відповіді, якщо в завданні немає поля, або спитати щось
function HomeworkNote({ h, onPatch }: { h: StudentHomework; onPatch: (p: Partial<StudentHomework>) => void }) {
  const t = useT();
  const [open, setOpen] = useState(!!h.note);
  const [text, setText] = useState(h.note ?? '');
  const [state, setState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const save = async () => {
    setState('saving');
    const r = await fetch('/api/student', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'homeworkNote', id: h.id, note: text }) }).catch(() => null);
    if (r?.ok) { setState('saved'); onPatch({ note: text.trim() || undefined }); } else setState('error');
  };
  if (!open) return (
    <button type="button" className="s-note__open" onClick={() => setOpen(true)}>
      <Icon id="e-pencil" />{t({ uk: 'Заметки й питання вчителю', ru: 'Заметки и вопросы учителю', en: 'Notes and questions for the teacher' })}
    </button>
  );
  return (
    <div className="s-note">
      <label htmlFor={`note-${h.id}`}>{t({ uk: 'Заметки й питання вчителю', ru: 'Заметки и вопросы учителю', en: 'Notes and questions for the teacher' })}</label>
      <textarea id={`note-${h.id}`} rows={3} value={text} onChange={(e) => { setText(e.target.value); setState('idle'); }}
        placeholder={t({ uk: 'Тут можна написати відповіді, якщо для них немає поля, або спитати щось у вчителя', ru: 'Здесь можно написать ответы, если для них нет поля, или спросить что-то у учителя', en: 'Write answers here if there is no field for them, or ask your teacher something' })} />
      <div className="s-note__bar">
        <button type="button" className="mu-btn t-btn-sm" onClick={save} disabled={state === 'saving' || text.trim() === (h.note ?? '')}>{state === 'saving' ? t({ uk: 'Зберігаю…', ru: 'Сохраняю…', en: 'Saving…' }) : t({ uk: 'Надіслати вчителю', ru: 'Отправить учителю', en: 'Send to teacher' })}</button>
        {state === 'saved' && <span className="t-muted">{t({ uk: 'Надіслано, вчитель побачить.', ru: 'Отправлено, учитель увидит.', en: 'Sent, your teacher will see it.' })}</span>}
        {state === 'error' && <span className="t-neg">{t({ uk: 'Не вдалося надіслати.', ru: 'Не удалось отправить.', en: 'Could not send.' })}</span>}
      </div>
    </div>
  );
}

function ExercisePlayer({ h, onPatch }: { h: StudentHomework; onPatch: (p: Partial<StudentHomework>) => void }) {
  const t = useT();
  const sections = (h.items ?? []) as Section[];
  const [answers, setAnswers] = useState<Answers>(h.answers ?? {});
  // здано, лише якщо учень справді щось відповів (порожнє {} не блокує поля)
  const [checked, setChecked] = useState(Object.values(h.answers ?? {}).some((v) => String(v ?? '').trim()));
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState(false);
  const result = useMemo(() => (checked ? grade(sections, answers, h.overrides) : null), [checked, sections, answers, h.overrides]);

  const submit = async () => {
    setSaving(true); setErr(false);
    const ok = await send(h.id, { answers });
    setSaving(false);
    if (!ok) { setErr(true); return; }
    const g = grade(sections, answers, h.overrides);
    setChecked(true);
    const xp = Object.entries(g.marks).filter(([, v]) => v).map(([k]) => ({ key: `hw:${h.id}:${k}`, amount: 5 }));
    xp.push({ key: `hw:${h.id}:done`, amount: 20 });
    if (g.total && g.score === g.total) xp.push({ key: `hw:${h.id}:perfect`, amount: 15 });
    gainXpMany(xp, 'homework', 'homework');
    onPatch({ answers, score: g.score, total: g.total, status: h.status === 'checked' ? 'checked' : 'done' });
  };

  return (
    <div className="ex-play">
      <ExerciseView sections={sections} answers={answers}
        onChange={checked ? undefined : (k, v) => setAnswers((a) => ({ ...a, [k]: v }))}
        marks={result?.marks} showCorrect={checked} overrides={h.overrides} />
      {result && (
        <div className="ex-result">
          <b>{result.score} / {result.total}</b>
          <span>{result.total && result.score === result.total ? t({ uk: 'Ідеально, усе правильно!', ru: 'Идеально, всё правильно!', en: 'Perfect, all correct!' }) : t({ uk: 'Правильні відповіді підсвічені під помилками.', ru: 'Правильные ответы показаны под ошибками.', en: 'The correct answers are shown under your mistakes.' })}</span>
        </div>
      )}
      <div className="ex-play__bar">
        {!checked
          ? <button className="mu-btn mu-btn--lime" onClick={submit} disabled={saving}>{saving ? t({ uk: 'Перевіряю…', ru: 'Проверяю…', en: 'Checking…' }) : t({ uk: 'Перевірити і здати', ru: 'Проверить и сдать', en: 'Check and hand in' })}</button>
          : <button className="mu-btn" onClick={() => setChecked(false)}>{t({ uk: 'Виправити і здати ще раз', ru: 'Исправить и сдать ещё раз', en: 'Fix and hand in again' })}</button>}
      </div>
      {err && <p className="t-neg">{t({ uk: 'Не вдалося зберегти. Перевір інтернет і спробуй ще раз.', ru: 'Не удалось сохранить. Проверь интернет и попробуй ещё раз.', en: 'Could not save. Check your internet and try again.' })}</p>}
    </div>
  );
}

// «Пропуск» за монетки: +1 день до терміну, раз на тиждень
function PassButton({ h, onPatch }: { h: StudentHomework; onPatch: (p: Partial<StudentHomework>) => void }) {
  const t = useT();
  const [state, setState] = useState<'idle' | 'ask' | 'busy' | string>('idle');
  const go = async () => {
    setState('busy');
    const r = await fetch('/api/student', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'usePass', id: h.id }) }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    if (r?.ok && j.due) { onPatch({ due: j.due, passUsed: true }); window.dispatchEvent(new Event('murly:coins')); setState('idle'); return; }
    setState(j.error === 'coins' ? t({ uk: 'Не вистачає монеток. Заробляй їх за домашку і слова!', ru: 'Не хватает монеток. Зарабатывай их за домашку и слова!', en: 'Not enough coins. Earn them with homework and words!' })
      : j.error === 'week' ? t({ uk: 'Пропуск можна брати раз на тиждень.', ru: 'Пропуск можно брать раз в неделю.', en: 'You can use a pass once a week.' })
      : t({ uk: 'Зараз не вийшло. Спробуй пізніше.', ru: 'Сейчас не получилось. Попробуй позже.', en: 'That didn’t work. Try later.' }));
  };
  if (state === 'ask') return (
    <div className="s-pass">
      <span>{t({ uk: 'Віддати 30 монеток і отримати ще 1 день? Учитель це побачить.', ru: 'Отдать 30 монеток и получить ещё 1 день? Учитель это увидит.', en: 'Spend 30 coins for 1 more day? Your teacher will see it.' })}</span>
      <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={go}>{t({ uk: 'Так', ru: 'Да', en: 'Yes' })}</button>
      <button type="button" className="mu-btn t-btn-sm" onClick={() => setState('idle')}>{t({ uk: 'Ні', ru: 'Нет', en: 'No' })}</button>
    </div>
  );
  return (
    <div className="s-pass">
      <button type="button" className="mu-textlink" disabled={state === 'busy'} onClick={() => setState('ask')}>{t({ uk: 'Не встигаю: +1 день за 30 монеток', ru: 'Не успеваю: +1 день за 30 монеток', en: 'Need more time: +1 day for 30 coins' })}</button>
      {state !== 'idle' && state !== 'busy' && <small className="t-muted">{state}</small>}
    </div>
  );
}

// Фото чи файли від учня: сфотографував зошит, прикріпив документ. Зберігається одразу
function useStudentFiles(h: StudentHomework, onPatch: (p: Partial<StudentHomework>) => void) {
  const [err, setErr] = useState(false);
  const save = async (files: HwFile[]) => {
    setErr(false);
    const r = await fetch('/api/student', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'homeworkFiles', id: h.id, files }) }).catch(() => null);
    const d = r ? await r.json().catch(() => ({})) : {};
    if (!r?.ok) { setErr(true); return; }
    onPatch({ studentFiles: d.files, status: d.status ?? h.status });
  };
  return { list: h.studentFiles ?? [], save, err };
}

// Фото зошита просто під письмовим завданням (той самий список, що й унизу домашки)
function InlineFiles({ h, onPatch }: { h: StudentHomework; onPatch: (p: Partial<StudentHomework>) => void }) {
  const t = useT();
  const { list, save, err } = useStudentFiles(h, onPatch);
  return (
    <>
      <HwFileList files={list} onRemove={(i) => void save(list.filter((_, k) => k !== i))} />
      <HwUpload count={list.length} onAdd={(f) => void save([...list, ...f])} />
      {err && <p className="t-neg">{t({ uk: 'Не вдалося зберегти. Спробуй ще раз.', ru: 'Не удалось сохранить. Попробуй ещё раз.', en: 'Could not save. Please try again.' })}</p>}
    </>
  );
}

function StudentFiles({ h, onPatch }: { h: StudentHomework; onPatch: (p: Partial<StudentHomework>) => void }) {
  const t = useT();
  const { list, save, err } = useStudentFiles(h, onPatch);
  return (
    <div className="hw-attach hw-attach--student">
      <b>{t({ uk: 'Фото чи файл з відповіддю', ru: 'Фото или файл с ответом', en: 'Photo or file with your answer' })}</b>
      <span className="t-muted">{t({ uk: 'Писав у зошиті? Сфотографуй і додай сюди, учитель побачить.', ru: 'Писал в тетради? Сфотографируй и добавь сюда, учитель увидит.', en: 'Wrote it in your notebook? Take a photo and add it here, your teacher will see it.' })}</span>
      <HwFileList files={list} onRemove={(i) => void save(list.filter((_, k) => k !== i))} />
      <HwUpload count={list.length} onAdd={(f) => void save([...list, ...f])} />
      {err && <p className="t-neg">{t({ uk: 'Не вдалося зберегти. Спробуй ще раз.', ru: 'Не удалось сохранить. Попробуй ещё раз.', en: 'Could not save. Please try again.' })}</p>}
    </div>
  );
}
