'use client';
import StudentAgenda from '../agenda/StudentAgenda';
import { useEffect, useMemo, useState } from 'react';
import TzSelect, { browserTz } from '../TzSelect';
import Icon from '../Icon';
import GameHub from '../games/GameHub';
import WeeklyCrossword from './WeeklyCrossword';
import HomeworkList from './HomeworkList';
import WordReview from './WordReview';
import CoinsCard from './CoinsCard';
import IslandCard from './IslandCard';
import { GameFinishContext } from '../games/finish';
import type { Enrollment } from '@/lib/student-data';
import { useT } from '@/components/LangProvider';
import AppInstall from '../AppInstall';
import type { Lang } from '@/lib/i18n';
import { speakEn } from '@/lib/speak';
import VocabList from '../VocabList';
import XpCard from '../xp/XpCard';
import { gainXp } from '@/lib/xp-client';
import { track } from '@/lib/track';

const LOCALE: Record<Lang, string> = { uk: 'uk-UA', ru: 'ru-RU', en: 'en-GB' };

const fmtDay = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(LOCALE[lang], { weekday: 'long', day: 'numeric', month: 'long' });
const fmtTime = (iso: string, lang: Lang) => new Date(iso).toLocaleTimeString(LOCALE[lang], { hour: '2-digit', minute: '2-digit' });

export default function StudentHome({ enrollments, name, top, children }: { enrollments: Enrollment[]; name: string; top?: React.ReactNode; children?: React.ReactNode }) {
  const t = useT();
  const lang = t.lang;
  const [idx, setIdx] = useState(0);
  const [live, setLive] = useState<Record<string, Enrollment['words']>>({});
  // воронка: учень дійшов до кабінету (перший раз і з учителем чи сам)
  useEffect(() => { track('first_student_visit', { with_teacher: enrollments.length ? 1 : 0 }, true); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const e0 = enrollments[idx];
  const e = live[e0.studentId] ? { ...e0, words: live[e0.studentId] } : e0;
  const hwOpen = e.homework.filter((h) => h.status === 'assigned').length;
  // слова, які вчитель додає на уроці, з’являються без перезавантаження
  useEffect(() => {
    const id = e0.studentId;
    const tick = () => {
      if (document.hidden) return;
      fetch(`/api/word-pick?list=${encodeURIComponent(id)}`).then((r) => r.json()).then((d) => {
        if (Array.isArray(d.words)) setLive((m) => (JSON.stringify(m[id] ?? e0.words) === JSON.stringify(d.words) ? m : { ...m, [id]: d.words }));
      }).catch(() => {});
    };
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, [e0.studentId]);
  const next = e.lessons[0];
  const soon = next && new Date(next.start).getTime() - Date.now() < 15 * 60000; // за 15 хв до початку
  const [play, setPlay] = useState(false);
  const [pool, setPool] = useState<typeof e.words | null>(null); // гра словами одного уроку
  // гра зі словами: 1 монетка за кожну правильну відповідь (до 10 за гру, до 40 на день)
  const earnWords = (score: number) => {
    gainXp(`wg:${Date.now()}`, Math.max(5, Math.min(30, Math.round(score) * 2)), 'game', 'game');
    if (e.adult) return;
    const n = Math.min(10, Math.max(0, Math.round(score)));
    if (!n) return;
    fetch('/api/coins', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'earn', amount: n, source: 'words', reason: 'word game' }) })
      .then(() => window.dispatchEvent(new Event('murly:coins'))).catch(() => {});
  };

  const sets = useMemo(() => [
    { id: 'en', title: t({ uk: 'Англ → Укр', ru: 'Англ → Перевод', en: 'English → Translation' }), prompt: t({ uk: 'Як це перекладається?', ru: 'Как это переводится?', en: 'What does it mean?' }), items: (pool ?? e.words).map((w) => ({ q: w.en, a: w.uk })) },
    { id: 'uk', title: t({ uk: 'Укр → Англ', ru: 'Перевод → Англ', en: 'Translation → English' }), prompt: t({ uk: 'Як це англійською?', ru: 'Как это по-английски?', en: 'How do you say it in English?' }), items: (pool ?? e.words).map((w) => ({ q: w.uk, a: w.en })) },
  ], [e.words, pool, lang]);

  return (
    <div className="t-page">
      <div className="t-head">
        <div>
          {e.teacherName && <p className="t-eyebrow">{t({ uk: 'Вчитель', ru: 'Учитель', en: 'Teacher' })}: {e.teacherName}</p>}
          <h1>{t({ uk: 'Привіт', ru: 'Привет', en: 'Hi' })}{name ? `, ${name}` : ''}!</h1>
        </div>
        {enrollments.length > 1 && (
          <div className="g-chips">
            {enrollments.map((x, i) => (
              <button key={x.studentId} className={`g-chip ${i === idx ? 'is-on' : ''}`} onClick={() => { setIdx(i); setPlay(false); }}>{x.teacherName || `${t({ uk: 'Учитель', ru: 'Учитель', en: 'Teacher' })} ${i + 1}`}</button>
            ))}
          </div>
        )}
      </div>


      <Zone icon="e-cal" title={t({ uk: 'Зараз', ru: 'Сейчас', en: 'Now' })} hint={t({ uk: 'Урок і домашка', ru: 'Урок и домашка', en: 'Lesson and homework' })} />
      <section className={`t-card s-next ${next ? '' : 's-next--empty'}`}>
        <h2><Icon id="e-cal" />{t({ uk: 'Наступне заняття', ru: 'Следующее занятие', en: 'Next lesson' })}</h2>
        {next ? (
          <div className="s-next__row">
            <div>
              <div className="s-next__day">{fmtDay(next.start, lang)}</div>
              <div className="s-next__time">{fmtTime(next.start, lang)}<span> · {next.duration} {t({ uk: 'хв', ru: 'мин', en: 'min' })}</span></div>
              {next.topic && <div className="t-muted">{t({ uk: 'Тема', ru: 'Тема', en: 'Topic' })}: {next.topic}</div>}
            </div>
            <a href={`/student/lesson?s=${e.studentId}`} className={`mu-btn mu-btn--lg ${soon ? 'mu-btn--lime' : ''}`}>
              <Icon id="d-phone" />{t({ uk: 'Увійти на урок', ru: 'Войти на урок', en: 'Join the lesson' })}
            </a>
          </div>
        ) : <p className="t-empty">{t({ uk: 'Поки немає запланованих занять.', ru: 'Пока нет запланированных занятий.', en: 'No lessons planned yet.' })}</p>}
        {e.lessons.length > 1 && (
          <div className="s-later">
            {e.lessons.slice(1, 6).map((l) => (
              <div key={l.id} className="t-row"><span>{fmtDay(l.start, lang)}</span><b>{fmtTime(l.start, lang)}</b></div>
            ))}
          </div>
        )}
      </section>

      {/* швидкий доступ: словник і домашка одразу під уроком, щоб не шукати внизу */}
      <div className="s-quick">
        <a href="#words" className="s-quick__tile s-quick__tile--words" onClick={(ev) => { ev.preventDefault(); document.getElementById('words')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
          <Icon id="e-abc" /><span><b>{t({ uk: 'Мій словник', ru: 'Мой словарь', en: 'My dictionary' })}</b><small>{t({ uk: `${e.words.length} слів`, ru: `${e.words.length} слов`, en: `${e.words.length} words` })}</small></span>
        </a>
        <a href="#homework" className="s-quick__tile" onClick={(ev) => { const el = document.getElementById('homework'); if (el) { ev.preventDefault(); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }}>
          <Icon id="e-pencil" /><span><b>{t({ uk: 'Домашка', ru: 'Домашка', en: 'Homework' })}</b><small>{hwOpen ? t({ uk: `чекає: ${hwOpen}`, ru: `ждёт: ${hwOpen}`, en: `to do: ${hwOpen}` }) : t({ uk: 'усе зроблено', ru: 'всё сделано', en: 'all done' })}</small></span>
        </a>
      </div>

      <StudentAgenda />

      {/* «Сьогодні»: спершу те, що треба зробити: домашка, слова на повторення, гра */}
      <HomeworkList key={e.studentId} homework={e.homework} words={e.words} passOk={e.passOk} />

      {top}

      <Zone icon="e-abc" title={t({ uk: 'Слова', ru: 'Слова', en: 'Words' })} hint={t({ uk: 'Повторюю і граю', ru: 'Повторяю и играю', en: 'Review and play' })} />
      <WordReview key={`r${e.studentId}`} words={e.words} adult={e.adult} />
      <GameFinishContext.Provider value={earnWords}><WeeklyCrossword key={`c${e.studentId}`} words={e.words} /></GameFinishContext.Provider>
      <section className="t-card" id="words">
        <div className="t-card__head">
          <h2><Icon id="e-abc" />{t({ uk: 'Мій словник', ru: 'Мой словарь', en: 'My dictionary' })} ({e.words.length})</h2>
          {e.words.length > 0 && <a href={`/print/words/${e.studentId}`} className="mu-btn t-btn-sm"><Icon id="e-book" />{t({ uk: 'Друк / PDF', ru: 'Печать / PDF', en: 'Print / PDF' })}</a>}
          {e.words.length >= 4 && (
            <button className="mu-btn mu-btn--lime t-btn-sm" onClick={() => { setPool(null); setPlay(!play); }}><Icon id="e-trophy" />{play ? t({ uk: 'Сховати гру', ru: 'Скрыть игру', en: 'Hide game' }) : t({ uk: 'Грати моїми словами', ru: 'Играть моими словами', en: 'Play with my words' })}</button>
          )}
        </div>
        {play && <div className="t-game"><GameFinishContext.Provider value={earnWords}><GameHub sets={sets} /></GameFinishContext.Provider></div>}
        {e.words.length ? (
          <VocabList words={e.words} onSpeak={(en) => speakEn(en, 0.9)}
            printHref={(day) => `/print/words/${e.studentId}?day=${day}`}
            onPlay={(ws) => { if (ws.length < 4) return; setPool(ws); setPlay(true); document.getElementById('words')?.scrollIntoView({ behavior: 'smooth' }); }} />
        ) : <p className="t-empty">{t({ uk: 'Тут з’являться слова, які додасть учитель.', ru: 'Здесь появятся слова, которые добавит учитель.', en: 'Words from your teacher will appear here.' })}</p>}
      </section>
      {!e.adult && (
        <>
          <Zone icon="c-fish" title={t({ uk: 'Мій світ', ru: 'Мой мир', en: 'My world' })} hint={t({ uk: 'Монетки за навчання', ru: 'Монетки за учёбу', en: 'Coins for learning' })} />
          <div className="s-world">
            <CoinsCard />
            <IslandCard />
          </div>
          <XpCard />
        </>
      )}
      <Progress e={e} />

      <details className="t-card s-more">
        <summary><h2>{t({ uk: 'Ще: матеріали, Telegram, мій вхід', ru: 'Ещё: материалы, Telegram, мой вход', en: 'More: materials, Telegram, my login' })}</h2></summary>
        <div className="s-more__body">
      {e.materials.length > 0 && (
        <section className="t-card" id="materials">
          <h2><Icon id="e-book" />{t({ uk: 'Матеріали з уроків', ru: 'Материалы с уроков', en: 'Lesson materials' })}</h2>
          {e.materials.map((m, i) => (
            <div key={i} className="s-mat">
              <small className="t-muted">{fmtDay(m.at, lang)}</small>
              <div className="t-docs">{m.files.map((f) => <a key={f.url} href={f.url} target="_blank" rel="noreferrer" className="t-doc"><Icon id="e-book" />{f.name}</a>)}</div>
            </div>
          ))}
        </section>
      )}
          <a href={`/student/board?s=${e.studentId}`} className="mu-btn"><Icon id="e-pencil" />{t({ uk: 'Моя дошка', ru: 'Моя доска', en: 'My board' })}</a>


      <section className="t-card">
        <h2><Icon id="d-spark" />{t({ uk: 'Тренуйся сам', ru: 'Тренируйся сам', en: 'Practise on your own' })}</h2>
        <div className="t-head__actions">
          <a href="/learn" className="mu-btn mu-btn--lime">{t({ uk: 'Усі матеріали за рівнем', ru: 'Все материалы по уровню', en: 'All materials by level' })}</a>
          <a href="/grammar" className="mu-btn">{t({ uk: 'Граматика', ru: 'Грамматика', en: 'Grammar' })}</a>
          <a href="/stories" className="mu-btn">{t({ uk: 'Читання і слухання', ru: 'Чтение и аудирование', en: 'Reading and listening' })}</a>
          <a href="/quiz/teen-life" className="mu-btn">{t({ uk: 'Квізи', ru: 'Квизы', en: 'Quizzes' })}</a>
        </div>
      </section>


      <AppInstall who="student" />

      {e.tgLink && (
        <section className="t-card s-tg">
          <h2><Icon id="d-send" />{t({ uk: 'Сповіщення в Telegram', ru: 'Уведомления в Telegram', en: 'Telegram notifications' })}</h2>
          {e.tgLinked
            ? <p>{t({ uk: 'Підключено. Нові домашки, нагадування про заняття й коментарі вчителя приходять у Telegram.', ru: 'Подключено. Новые домашки, напоминания о занятиях и комментарии учителя приходят в Telegram.', en: 'Connected. New homework, lesson reminders and teacher comments arrive in Telegram.' })} <a href={e.tgLink} target="_blank" rel="noreferrer" className="t-link-btn">{t({ uk: 'Підключити інший Telegram', ru: 'Подключить другой Telegram', en: 'Use another Telegram' })}</a></p>
            : <>
                <p className="t-muted">{t({ uk: 'Нові домашки й нагадування прийдуть у Telegram.', ru: 'Новые домашки и напоминания придут в Telegram.', en: 'New homework and reminders will come to Telegram.' })}</p>
                <a href={e.tgLink} target="_blank" rel="noreferrer" className="mu-btn mu-btn--lime">{t({ uk: 'Підключити Telegram', ru: 'Подключить Telegram', en: 'Connect Telegram' })}</a>
              </>}
        </section>
      )}

      <MyTz key={'tz' + e.studentId} studentId={e.studentId} tz0={e.tz} />

      <MyLogin key={e.studentId} phone={e.loginPhone} pin={e.loginPin} />
          {children}
        </div>
      </details>
    </div>
  );
}

// Мій прогрес: скільки здано домашок, середній бал, слова
function Progress({ e }: { e: Enrollment }) {
  const t = useT();
  const done = e.homework.filter((h) => h.status !== 'assigned');
  const scored = done.filter((h) => h.total);
  const avg = scored.length ? Math.round((scored.reduce((s, h) => s + (h.score ?? 0) / (h.total || 1), 0) / scored.length) * 100) : null;
  if (!e.homework.length && !e.words.length) return null;
  return (
    <section className="s-prog" aria-label={t({ uk: 'Мій прогрес', ru: 'Мой прогресс', en: 'My progress' })}>
      <div className="s-prog__item"><b>{done.length}/{e.homework.length}</b><span>{t({ uk: 'домашок здано', ru: 'домашек сдано', en: 'homework done' })}</span>
        <i className="s-prog__bar"><i style={{ width: `${e.homework.length ? Math.round((done.length / e.homework.length) * 100) : 0}%` }} /></i></div>
      <div className="s-prog__item"><b>{avg != null ? `${avg}%` : '–'}</b><span>{t({ uk: 'середній результат', ru: 'средний результат', en: 'average score' })}</span></div>
      <div className="s-prog__item"><b>{e.words.length}</b><span>{t({ uk: 'слів у словнику', ru: 'слов в словаре', en: 'words in my dictionary' })}</span></div>
    </section>
  );
}

// «Мій вхід»: номер і PIN, щоб заходити з будь-якого пристрою без пароля
function MyLogin({ phone: phone0, pin: pin0 }: { phone?: string; pin?: string }) {
  const t = useT();
  const [cur, setCur] = useState({ phone: phone0, pin: pin0 });
  const [open, setOpen] = useState(false);
  const [showPin, setShowPin] = useState(false);
  const [phone, setPhone] = useState(phone0 ? `+${phone0}` : '');
  const [pin, setPin] = useState(pin0 ?? '');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const save = async (ev: React.FormEvent) => {
    ev.preventDefault(); setBusy(true); setErr('');
    const r = await fetch('/api/student', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'setPin', phone, pin }) }).catch(() => null);
    const j = r ? await r.json().catch(() => ({})) : {};
    setBusy(false);
    if (r && r.ok) { setCur({ phone: j.phone, pin: j.pin }); setOpen(false); return; }
    setErr(j.error === 'bad_phone' ? t({ uk: 'Перевір номер телефону.', ru: 'Проверь номер телефона.', en: 'Check the phone number.' })
      : j.error === 'bad_pin' ? t({ uk: 'PIN: від 4 до 8 цифр або латинських літер.', ru: 'PIN: от 4 до 8 цифр или латинских букв.', en: 'PIN: 4 to 8 digits or Latin letters.' })
      : j.error === 'pin_taken' ? t({ uk: 'Такий PIN на цьому номері вже зайнятий, обери інший.', ru: 'Такой PIN на этом номере уже занят, выбери другой.', en: 'This PIN is taken for this number, pick another.' })
      : t({ uk: 'Не вдалося зберегти. Спробуй ще раз.', ru: 'Не удалось сохранить. Попробуй ещё раз.', en: 'Could not save. Please try again.' }));
  };
  return (
    <section className="t-card s-login">
      <h2><Icon id="d-lock" />{t({ uk: 'Мій вхід', ru: 'Мой вход', en: 'My login' })}</h2>
      {cur.pin && !open ? (
        <>
          <p>{t({ uk: 'Номер', ru: 'Номер', en: 'Number' })}: <b>{cur.phone ? `+${cur.phone}` : ''}</b> · PIN: <b className="t-login__pin">{showPin ? cur.pin : '••••'}</b> <button type="button" className="t-link-btn" onClick={() => setShowPin(!showPin)}>{showPin ? t({ uk: 'Сховати', ru: 'Скрыть', en: 'Hide' }) : t({ uk: 'Показати', ru: 'Показать', en: 'Show' })}</button></p>
          <p className="t-muted">{t({ uk: 'З будь-якого телефону чи компʼютера: murly.com.ua/login, номер і PIN.', ru: 'С любого телефона или компьютера: murly.com.ua/login, номер и PIN.', en: 'From any phone or computer: murly.com.ua/login, number and PIN.' })}</p>
          <button type="button" className="t-link-btn" onClick={() => setOpen(true)}>{t({ uk: 'Змінити', ru: 'Изменить', en: 'Change' })}</button>
        </>
      ) : (
        <>
          <p className="t-muted">{t({ uk: 'Придумай PIN, щоб входити з будь-якого пристрою.', ru: 'Придумай PIN, чтобы входить с любого устройства.', en: 'Make up a PIN to log in from any device.' })}</p>
          <form className="t-login__form" onSubmit={save}>
            <label>{t({ uk: 'Номер телефону', ru: 'Номер телефона', en: 'Phone number' })}<input type="tel" value={phone} onChange={(ev) => setPhone(ev.target.value)} placeholder="+380 67 123 45 67" required /></label>
            <label>PIN<input value={pin} onChange={(ev) => setPin(ev.target.value.trim())} maxLength={8} required className="t-login__pin" /></label>
            <button type="submit" className="mu-btn mu-btn--lime t-btn-sm" disabled={busy}>{busy ? '…' : t({ uk: 'Зберегти', ru: 'Сохранить', en: 'Save' })}</button>
          </form>
          {err && <p className="t-neg">{err}</p>}
        </>
      )}
    </section>
  );
}

// Часовий пояс учня: перший раз беремо з браузера і зберігаємо, далі можна змінити
function MyTz({ studentId, tz0 }: { studentId: string; tz0?: string }) {
  const t = useT();
  const [tz, setTz] = useState(tz0 || '');
  const save = (v: string) => { setTz(v); fetch('/api/student', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'setTz', id: studentId, tz: v }) }).catch(() => null); };
  useEffect(() => { if (!tz0) save(browserTz()); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section className="t-card">
      <h2>{t({ uk: 'Мій часовий пояс', ru: 'Мой часовой пояс', en: 'My time zone' })}</h2>
      <p className="t-muted">{t({ uk: 'Нагадування про заняття в Telegram приходять у твоєму часі.', ru: 'Напоминания о занятиях в Telegram приходят в твоём времени.', en: 'Lesson reminders in Telegram come in your local time.' })}</p>
      <TzSelect value={tz || undefined} onChange={save} />
    </section>
  );
}

// Підпис зони кабінету: «Зараз», «Слова», «Мій світ»
function Zone({ icon, title, hint }: { icon: string; title: string; hint: string }) {
  return (
    <div className="s-zone">
      <span className="s-zone__ic"><Icon id={icon} /></span>
      <b>{title}</b>
      <small>{hint}</small>
    </div>
  );
}
