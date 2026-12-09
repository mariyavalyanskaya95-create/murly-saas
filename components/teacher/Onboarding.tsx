'use client';
// Чек-лист першого тижня: 6 кроків з прогресом. Зникає, коли все зроблено (або вчитель його сховав).
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from '../Icon';
import { useT } from '../LangProvider';
import { isDemo, useTeacher } from '@/lib/teacher-store';

const HIDE = 'murly:onboard-hidden';

export default function Onboarding({ onAddStudent, onAddLesson }: { onAddStudent: () => void; onAddLesson: () => void }) {
  const t = useT();
  const { data } = useTeacher();
  const [tg, setTg] = useState<{ linked: boolean; link?: string } | null>(null);
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    try { setHidden(localStorage.getItem(HIDE) === '1'); } catch { setHidden(false); }
    fetch(`/api/telegram?lang=${t.lang}`).then((r) => r.json()).then((j) => setTg({ linked: !!j.linked, link: j.link })).catch(() => setTg({ linked: false }));
  }, [t.lang]);

  // демо-учень не рахується: кроки про справжніх учнів
  const real = data.students.filter((s) => !isDemo(s));
  const ids = new Set(real.map((s) => s.id));
  const noLogin = real.find((s) => !s.joined && !s.loginPin) ?? real[0];
  // кроки в порядку, в якому вчитель реально починає: учень, доступ, урок, домашка; посилання на урок і бот у кінці
  const steps: { done: boolean; title: string; hint: string; act: React.ReactNode }[] = [
    { done: real.length > 0, title: t({ uk: 'Додай першого учня', ru: 'Добавь первого ученика', en: 'Add your first student' }), hint: t({ uk: 'Ім’я, рівень і ціна заняття. Решту можна потім.', ru: 'Имя, уровень и цена занятия. Остальное можно потом.', en: 'Name, level and price. The rest can wait.' }), act: <button type="button" className="t-link-btn" onClick={onAddStudent}>{t({ uk: 'Додати учня', ru: 'Добавить ученика', en: 'Add a student' })}</button> },
    { done: real.length > 0 && real.every((s) => s.joined || s.loginPin), title: t({ uk: 'Дай учню вхід у кабінет', ru: 'Дай ученику вход в кабинет', en: 'Give the student a login' }), hint: t({ uk: 'Відкрий учня, впиши номер телефону, натисни «Копіювати повідомлення» і перешли учню. Там же бот для батьків.', ru: 'Открой ученика, впиши номер телефона, нажми «Копировать сообщение» и перешли ученику. Там же бот для родителей.', en: 'Open the student, enter a phone number, press “Copy the message” and send it. The parent bot is there too.' }), act: noLogin ? <Link href={`/teacher/students/${noLogin.id}`}>{t({ uk: `Відкрити: ${noLogin.name}`, ru: `Открыть: ${noLogin.name}`, en: `Open ${noLogin.name}` })}</Link> : <Link href="/teacher/students">{t({ uk: 'Учні', ru: 'Ученики', en: 'Students' })}</Link> },
    { done: data.lessons.some((l) => ids.has(l.studentId)), title: t({ uk: 'Заплануй перше заняття', ru: 'Запланируй первое занятие', en: 'Schedule your first lesson' }), hint: t({ uk: 'Якщо учень підключив бот, нагадування прийде йому саме.', ru: 'Если ученик подключил бот, напоминание придёт ему само.', en: 'If the student connected the bot, the reminder comes automatically.' }), act: <button type="button" className="t-link-btn" onClick={onAddLesson}>{t({ uk: 'Запланувати', ru: 'Запланировать', en: 'Schedule' })}</button> },
    { done: data.homework.some((h) => ids.has(h.studentId)), title: t({ uk: 'Задай першу домашку', ru: 'Задай первую домашку', en: 'Set your first homework' }), hint: t({ uk: 'Учень → «Практика» → «Домашка»: обери гру, вправу або пробний НМТ.', ru: 'Ученик → «Практика» → «Домашка»: выбери игру, упражнение или пробный НМТ.', en: 'Student → Practice → Homework: pick a game, an exercise or a mock test.' }), act: <Link href={noLogin ? `/teacher/students/${noLogin.id}?tab=hw` : '/teacher/students'}>{t({ uk: 'Обрати учня', ru: 'Выбрать ученика', en: 'Pick a student' })}</Link> },
    { done: !!data.settings.link, title: t({ uk: 'Встав посилання Zoom або Google Meet', ru: 'Вставь ссылку Zoom или Google Meet', en: 'Add your Zoom or Google Meet link' }), hint: t({ uk: 'Учень побачить кнопку «Увійти на урок» у своєму кабінеті.', ru: 'Ученик увидит кнопку «Войти на урок» в своём кабинете.', en: 'The student will see a “Join the lesson” button.' }), act: <Link href="/teacher/settings">{t({ uk: 'Налаштування', ru: 'Настройки', en: 'Settings' })}</Link> },
    { done: !!tg?.linked, title: t({ uk: 'Підключи свій бот у Telegram', ru: 'Подключи свой бот в Telegram', en: 'Connect your Telegram bot' }), hint: t({ uk: 'Розклад, оплати й нові домашки на телефоні.', ru: 'Расписание, оплаты и новые домашки в телефоне.', en: 'Schedule, payments and new homework on your phone.' }), act: tg?.link ? <a href={tg.link} target="_blank" rel="noreferrer">{t({ uk: 'Підключити', ru: 'Подключить', en: 'Connect' })}</a> : null },
  ];
  const n = steps.filter((s) => s.done).length;
  if (hidden || n === steps.length || tg === null) return null;
  return (
    <section className="t-card t-onb">
      <div className="t-onb__head">
        <h2><Icon id="c-cat-glass" />{t({ uk: 'Перші кроки: по черзі, зверху вниз', ru: 'Первые шаги: по очереди, сверху вниз', en: 'First steps: one by one, top to bottom' })}</h2>
        <span className="t-onb__count">{n} / {steps.length}</span>
      </div>
      <div className="t-onb__bar"><i style={{ width: `${(n / steps.length) * 100}%` }} /></div>
      <ol className="t-onb__list">
        {steps.map((s, i) => (
          <li key={i} className={s.done ? 'is-done' : ''}>
            <span className="t-onb__dot">{s.done ? '✓' : i + 1}</span>
            <span className="t-onb__title">{s.title}{!s.done && <small className="t-onb__hint">{s.hint}</small>}</span>
            {!s.done && <span className="t-onb__act">{s.act}</span>}
          </li>
        ))}
      </ol>
      <button type="button" className="t-onb__hide" onClick={() => { try { localStorage.setItem(HIDE, '1'); } catch { /* */ } setHidden(true); }}>{t({ uk: 'Сховати', ru: 'Скрыть', en: 'Hide' })}</button>
    </section>
  );
}
