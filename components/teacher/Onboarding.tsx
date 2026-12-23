'use client';
// Перші кроки вчителя: три головні кроки з галочками (урок, домашка, учень).
// Решта (вхід учню, Zoom, бот, кросворди) сховано в «Ще можна», щоб око бачило одне.
// Картка зникає, коли все зроблено або вчитель її сховав.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from '../Icon';
import { useT } from '../LangProvider';
import { isDemo, useTeacher } from '@/lib/teacher-store';

const HIDE = 'murly:onboard-hidden';
export const LESSON_OPENED = 'murly:lesson-opened';

type Step = { done: boolean; title: string; hint: string; act: React.ReactNode };

export default function Onboarding({ onAddStudent, onAddLesson }: { onAddStudent: () => void; onAddLesson: () => void }) {
  const t = useT();
  const { data } = useTeacher();
  const [tg, setTg] = useState<{ linked: boolean; link?: string } | null>(null);
  const [hidden, setHidden] = useState(true);
  const [opened, setOpened] = useState(false);
  const [linkMade, setLinkMade] = useState(false);
  useEffect(() => {
    try {
      setHidden(localStorage.getItem(HIDE) === '1');
      setOpened(!!localStorage.getItem(LESSON_OPENED));
      setLinkMade(!!localStorage.getItem('murly:hwlink-made'));
    } catch { setHidden(false); }
    fetch(`/api/telegram?lang=${t.lang}`).then((r) => r.json()).then((j) => setTg({ linked: !!j.linked, link: j.link })).catch(() => setTg({ linked: false }));
  }, [t.lang]);

  // демо-учень не рахується: кроки про справжніх учнів
  const real = data.students.filter((s) => !isDemo(s));
  const ids = new Set(real.map((s) => s.id));
  const first = real.find((s) => !s.joined && !s.loginPin) ?? real[0];

  const main: Step[] = [
    {
      done: opened || data.lessons.some((l) => ids.has(l.studentId)),
      title: t({ uk: 'Відкрий готовий урок', ru: 'Открой готовый урок', en: 'Open a ready lesson' }),
      hint: t({ uk: 'Показуєш екран учню, а відповіді й підказки бачиш тільки ти.', ru: 'Показываешь экран ученику, а ответы и подсказки видишь только ты.', en: 'Share your screen; only you see the answers and tips.' }),
      act: <Link href="/teacher/lessons">{t({ uk: 'Обрати урок', ru: 'Выбрать урок', en: 'Pick a lesson' })}</Link>,
    },
    {
      done: linkMade || data.homework.some((h) => ids.has(h.studentId)),
      title: t({ uk: 'Надішли домашку', ru: 'Отправь домашку', en: 'Send homework' }),
      hint: first
        ? t({ uk: 'Гра, вправа або пробний НМТ. Перевіряється сама.', ru: 'Игра, упражнение или пробный НМТ. Проверяется сама.', en: 'A game, an exercise or a mock test. It checks itself.' })
        : t({ uk: 'У готовому уроці натисни «Зробити посилання». Учню не потрібна реєстрація.', ru: 'В готовом уроке нажми «Сделать ссылку». Ученику не нужна регистрация.', en: 'Press “Make a link” in a ready lesson. The student does not sign up.' }),
      act: first
        ? <Link href={`/teacher/students/${first.id}?tab=hw`}>{t({ uk: `Задати: ${first.name}`, ru: `Задать: ${first.name}`, en: `Set for ${first.name}` })}</Link>
        : <Link href="/teacher/lessons/lib-gr-present-simple?send=1">{t({ uk: 'Спробувати', ru: 'Попробовать', en: 'Try it' })}</Link>,
    },
    {
      done: real.length > 0,
      title: t({ uk: 'Додай учня', ru: 'Добавь ученика', en: 'Add a student' }),
      hint: t({ uk: 'Ім’я, рівень і ціна заняття. Решту можна потім.', ru: 'Имя, уровень и цена занятия. Остальное можно потом.', en: 'Name, level and price. The rest can wait.' }),
      act: <><button type="button" className="t-link-btn" onClick={onAddStudent}>{t({ uk: 'Додати', ru: 'Добавить', en: 'Add' })}</button><Link href="/teacher/students?import=1">{t({ uk: 'Вставити список', ru: 'Вставить список', en: 'Paste a list' })}</Link></>,
    },
  ];

  const more: Step[] = [
    { done: real.length > 0 && real.every((s) => s.joined || s.loginPin), title: t({ uk: 'Дай учню вхід у кабінет', ru: 'Дай ученику вход в кабинет', en: 'Give the student a login' }), hint: t({ uk: 'Номер телефону і PIN або посилання. Там же бот для батьків.', ru: 'Номер телефона и PIN или ссылка. Там же бот для родителей.', en: 'Phone and PIN, or a link. The parent bot is there too.' }), act: first ? <Link href={`/teacher/students/${first.id}`}>{t({ uk: 'Відкрити учня', ru: 'Открыть ученика', en: 'Open the student' })}</Link> : null },
    { done: data.lessons.some((l) => ids.has(l.studentId)), title: t({ uk: 'Заплануй заняття', ru: 'Запланируй занятие', en: 'Schedule a lesson' }), hint: t({ uk: 'Учню прийде нагадування.', ru: 'Ученику придёт напоминание.', en: 'The student gets a reminder.' }), act: <button type="button" className="t-link-btn" onClick={onAddLesson}>{t({ uk: 'Запланувати', ru: 'Запланировать', en: 'Schedule' })}</button> },
    { done: !!data.settings.link, title: t({ uk: 'Посилання Zoom або Google Meet', ru: 'Ссылка Zoom или Google Meet', en: 'Zoom or Google Meet link' }), hint: t({ uk: 'У кабінеті учня з’явиться кнопка «Увійти на урок».', ru: 'В кабинете ученика появится кнопка «Войти на урок».', en: 'The student gets a “Join the lesson” button.' }), act: <Link href="/teacher/settings">{t({ uk: 'Налаштування', ru: 'Настройки', en: 'Settings' })}</Link> },
    { done: !!tg?.linked, title: t({ uk: 'Бот у Telegram', ru: 'Бот в Telegram', en: 'Telegram bot' }), hint: t({ uk: 'Розклад, оплати й домашки на телефоні.', ru: 'Расписание, оплаты и домашки в телефоне.', en: 'Schedule, payments and homework on your phone.' }), act: tg?.link ? <a href={tg.link} target="_blank" rel="noreferrer">{t({ uk: 'Підключити', ru: 'Подключить', en: 'Connect' })}</a> : null },
  ];

  const n = main.filter((s) => s.done).length;
  const moreLeft = more.filter((s) => !s.done);
  if (hidden || (n === main.length && moreLeft.length === 0)) return null;
  const allMain = n === main.length;

  const row = (s: Step, i: number, num: boolean) => (
    <li key={i} className={s.done ? 'is-done' : ''}>
      <span className="t-onb__dot">{s.done ? '✓' : num ? i + 1 : '·'}</span>
      <span className="t-onb__title">{s.title}{!s.done && <small className="t-onb__hint">{s.hint}</small>}</span>
      {!s.done && s.act && <span className="t-onb__act">{s.act}</span>}
    </li>
  );

  return (
    <section className="t-card t-onb">
      <div className="t-onb__head">
        <h2><Icon id="c-cat-glass" />{allMain ? t({ uk: 'Головне зроблено', ru: 'Главное сделано', en: 'The basics are done' }) : t({ uk: 'Три кроки до першого уроку', ru: 'Три шага до первого урока', en: 'Three steps to your first lesson' })}</h2>
        <span className="t-onb__count">{n} / {main.length}</span>
      </div>
      <div className="t-onb__bar"><i style={{ width: `${(n / main.length) * 100}%` }} /></div>
      {!allMain && <ol className="t-onb__list">{main.map((s, i) => row(s, i, true))}</ol>}
      {moreLeft.length > 0 && (
        <details className="t-onb__more" open={allMain}>
          <summary>{t({ uk: 'Ще можна', ru: 'Ещё можно', en: 'You can also' })}</summary>
          <ul className="t-onb__list">{more.map((s, i) => row(s, i, false))}</ul>
          <p className="t-onb__gift"><a href="/murly-20-crosswords.pdf" download>{t({ uk: '20 кросвордів у PDF', ru: '20 кроссвордов в PDF', en: '20 crosswords (PDF)' })}</a></p>
        </details>
      )}
      <button type="button" className="t-onb__hide" onClick={() => { try { localStorage.setItem(HIDE, '1'); } catch { /* */ } setHidden(true); }}>{t({ uk: 'Сховати', ru: 'Скрыть', en: 'Hide' })}</button>
    </section>
  );
}
