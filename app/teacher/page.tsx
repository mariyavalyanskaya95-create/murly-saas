'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import LessonRow from '@/components/teacher/LessonRow';
import { LessonForm, StudentForm } from '@/components/teacher/forms';
import { balanceOf, balanceText, fmtMoney, localeOf, plural, sameDay, useTeacher , isBilled, isDemo } from '@/lib/teacher-store';
import { useT } from '@/components/LangProvider';
import Onboarding from '@/components/teacher/Onboarding';
import MurlyLoader from '@/components/MurlyLoader';
import { birthdayInfo } from '@/components/teacher/StudentDossier';

export default function TeacherToday() {
  const t = useT();
  const { data, ready } = useTeacher();
  const [open, setOpen] = useState<'student' | 'lesson' | null>(null);
  // з листа «Додайте першого учня» (?start=student) одразу відкриваємо форму
  useEffect(() => { try { if (new URLSearchParams(window.location.search).get('start') === 'student') setOpen('student'); } catch { /* */ } }, []);
  if (!ready) return <MurlyLoader />;
  const demo = data.students.find((s) => isDemo(s));
  const realCount = data.students.length - (demo ? 1 : 0);

  const today = new Date();
  const weekEnd = new Date(); weekEnd.setDate(weekEnd.getDate() + 7);
  const planned = data.lessons.filter((l) => l.status === 'planned').sort((a, b) => a.start.localeCompare(b.start));
  const todays = planned.filter((l) => sameDay(new Date(l.start), today));
  const week = planned.filter((l) => new Date(l.start) <= weekEnd && new Date(l.start) >= today);
  const overdue = planned.filter((l) => new Date(l.start).getTime() + l.duration * 60000 < Date.now());
  const debtors = data.students.map((s) => ({ s, b: balanceOf(data, s.id) })).filter((x) => x.b < 0);
  // заробіток: проведені уроки × ціна учня, по тижнях (з понеділка) і за місяць
  const price = (sid: string) => data.students.find((x) => x.id === sid)?.price ?? 0;
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
  const nextMon = new Date(monday); nextMon.setDate(monday.getDate() + 7);
  const prevMon = new Date(monday); prevMon.setDate(monday.getDate() - 7);
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const inRange = (iso: string, a: Date, b: Date) => { const d = new Date(iso); return d >= a && d < b; };
  const earned = (a: Date, b: Date) => data.lessons.filter((l) => isBilled(l.status) && l.trial !== 'free' && inRange(l.start, a, b));
  const sum = (ls: typeof data.lessons) => ls.reduce((n, l) => n + price(l.studentId), 0);
  const thisWeek = earned(monday, nextMon);
  const lastWeek = earned(prevMon, monday);
  const thisMonth = earned(monthStart, new Date(today.getFullYear(), today.getMonth() + 1, 1));
  const ahead = data.lessons.filter((l) => l.status === 'planned' && inRange(l.start, today, nextMon));
  const paidWeek = data.payments.filter((x) => inRange(x.at, monday, nextMon)).reduce((n, x) => n + x.amount, 0);
  const lessonsWord = (n: number) => plural(n, t.lang, { uk: ['урок', 'уроки', 'уроків'], ru: ['урок', 'урока', 'уроков'], en: ['lesson', 'lessons'] });
  const hour = today.getHours();
  const hello = hour < 12 ? t({ uk: 'Доброго ранку', ru: 'Доброе утро', en: 'Good morning' }) : hour < 18 ? t({ uk: 'Добрий день', ru: 'Добрый день', en: 'Good afternoon' }) : t({ uk: 'Добрий вечір', ru: 'Добрый вечер', en: 'Good evening' });

  return (
    <div className="t-page">
      <div className="t-head">
        <div>
          <p className="t-eyebrow">{today.toLocaleDateString(localeOf(t.lang), { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h1>{hello}{data.settings.name ? `, ${data.settings.name}` : ''}!</h1>
        </div>
        <div className="t-head__actions">
          <button className="mu-btn" onClick={() => setOpen(open === 'student' ? null : 'student')}>{t({ uk: '+ Учень', ru: '+ Ученик', en: '+ Student' })}</button>
          <button className="mu-btn mu-btn--lime" onClick={() => setOpen(open === 'lesson' ? null : 'lesson')}>{t({ uk: '+ Заняття', ru: '+ Занятие', en: '+ Lesson' })}</button>
        </div>
      </div>

      {open === 'student' && <div className="t-card"><h2>{t({ uk: 'Новий учень', ru: 'Новый ученик', en: 'New student' })}</h2><StudentForm onDone={() => setOpen(null)} /></div>}
      {open === 'lesson' && <div className="t-card"><h2>{t({ uk: 'Нове заняття', ru: 'Новое занятие', en: 'New lesson' })}</h2><LessonForm onDone={() => setOpen(null)} /></div>}

      {realCount === 0 && open !== 'student' && (
        <section className="t-card t-first">
          <h2>{t({ uk: 'Почніть з одного учня', ru: 'Начните с одного ученика', en: 'Start with one student' })}</h2>
          <p>{t({ uk: 'Це займе хвилину: потрібне лише ім’я. Учень одразу отримає свій кабінет з домашкою, словником та іграми, а у вас з’являться розклад, оплати й статистика.', ru: 'Это займёт минуту: нужно только имя. Ученик сразу получит свой кабинет с домашкой, словарём и играми, а у вас появятся расписание, оплаты и статистика.', en: 'It takes a minute: you only need a name. Your student gets their own space with homework, words and games, and you get a schedule, payments and progress.' })}</p>
          <button type="button" className="mu-btn mu-btn--lime t-first__go" onClick={() => setOpen('student')}>{t({ uk: '+ Додати першого учня', ru: '+ Добавить первого ученика', en: '+ Add your first student' })}</button>
          {demo && <p className="t-first__demo">{t({ uk: 'Хочете спершу подивитися, як це виглядає? ', ru: 'Хотите сначала посмотреть, как это выглядит? ', en: 'Want to see how it looks first? ' })}<Link href={`/teacher/students/${demo.id}?tab=hw`}>{t({ uk: 'Відкрийте домашку демо-учня', ru: 'Откройте домашку демо-ученика', en: 'Open the demo student’s homework' })}</Link>.</p>}
          <p className="t-first__alt">{t({ uk: 'Або спершу подивіться ', ru: 'Или сначала посмотрите ', en: 'Or first look at ' })}<Link href="/teacher/lessons">{t({ uk: 'готові уроки', ru: 'готовые уроки', en: 'ready-made lessons' })}</Link>{t({ uk: ' чи ', ru: ' или ', en: ' or ' })}<Link href="/teacher/games">{t({ uk: 'ігри для заняття', ru: 'игры для занятия', en: 'games for class' })}</Link>. <Link href="/teacher/guide">{t({ uk: 'Чому Murly і як почати', ru: 'Почему Murly и как начать', en: 'Why Murly and how to start' })}</Link></p>
        </section>
      )}
      <Onboarding onAddStudent={() => setOpen('student')} onAddLesson={() => setOpen('lesson')} />

      <div className="t-stats">
        <Link href="/teacher/students" className="t-stat t-stat--lime"><b>{data.students.length}</b><span>{plural(data.students.length, t.lang, { uk: ['учень', 'учні', 'учнів'], ru: ['ученик', 'ученика', 'учеников'], en: ['student', 'students'] })}</span></Link>
        <Link href="/teacher/schedule" className="t-stat t-stat--sky"><b>{todays.length}</b><span>{t({ uk: 'занять сьогодні', ru: 'занятий сегодня', en: 'lessons today' })}</span></Link>
        <Link href="/teacher/schedule" className="t-stat t-stat--mustard"><b>{week.length}</b><span>{t({ uk: 'на 7 днів', ru: 'на 7 дней', en: 'next 7 days' })}</span></Link>
        <Link href="/teacher/payments" className="t-stat t-stat--tomato"><b>{debtors.length}</b><span>{t({ uk: 'чекають оплату', ru: 'ждут оплату', en: 'awaiting payment' })}</span></Link>
      </div>

      <div className="t-card t-earn">
        <h2><Icon id="d-money" />{t({ uk: 'Заробіток', ru: 'Заработок', en: 'Earnings' })}</h2>
        <div className="t-earn__grid">
          <div className="t-earn__main">
            <small>{t({ uk: 'Цей тиждень', ru: 'Эта неделя', en: 'This week' })}</small>
            <b>{fmtMoney(sum(thisWeek), t.lang)}</b>
            <span>{thisWeek.length} {lessonsWord(thisWeek.length)} {t({ uk: 'проведено', ru: 'проведено', en: 'done' })}{ahead.length ? ` · ${t({ uk: 'ще', ru: 'ещё', en: 'plus' })} ${fmtMoney(sum(ahead), t.lang)} ${t({ uk: 'до неділі', ru: 'до воскресенья', en: 'by Sunday' })}` : ''}</span>
          </div>
          <div><small>{t({ uk: 'Минулий тиждень', ru: 'Прошлая неделя', en: 'Last week' })}</small><b>{fmtMoney(sum(lastWeek), t.lang)}</b><span>{lastWeek.length} {lessonsWord(lastWeek.length)}</span></div>
          <div><small>{t({ uk: 'Цей місяць', ru: 'Этот месяц', en: 'This month' })}</small><b>{fmtMoney(sum(thisMonth), t.lang)}</b><span>{thisMonth.length} {lessonsWord(thisMonth.length)}</span></div>
          <div><small>{t({ uk: 'Отримано оплат за тиждень', ru: 'Получено оплат за неделю', en: 'Payments received this week' })}</small><b>{fmtMoney(paidWeek, t.lang)}</b></div>
        </div>
      </div>

      <section className="t-card">
        <h2><Icon id="e-cal" />{t({ uk: 'Сьогодні', ru: 'Сегодня', en: 'Today' })}</h2>
        {todays.length ? todays.map((l) => <LessonRow key={l.id} l={l} showDate={false} />) : <p className="t-empty">{t({ uk: 'Сьогодні занять немає.', ru: 'Сегодня занятий нет.', en: 'No lessons today.' })}</p>}
      </section>

      {overdue.filter((l) => !sameDay(new Date(l.start), today)).length > 0 && (
        <section className="t-card t-card--warn">
          <h2><Icon id="d-bolt" />{t({ uk: 'Не позначені', ru: 'Не отмечены', en: 'Not marked' })}</h2>
          {overdue.filter((l) => !sameDay(new Date(l.start), today)).map((l) => <LessonRow key={l.id} l={l} />)}
        </section>
      )}

      {data.homework.some((h) => h.status === 'done') && (
        <section className="t-card">
          <h2><Icon id="e-board" />{t({ uk: 'Домашка на перевірку', ru: 'Домашка на проверку', en: 'Homework to check' })}</h2>
          {data.homework.filter((h) => h.status === 'done').map((h) => {
            const st = data.students.find((s) => s.id === h.studentId);
            return (
              <Link key={h.id} href={`/teacher/students/${h.studentId}?tab=hw`} className="t-row-link">
                <span><span className={`t-dot t-dot--${st?.color ?? 'lime'}`} />{st?.name ?? t({ uk: 'Учень', ru: 'Ученик', en: 'Student' })} · {h.title}</span>
                <b>{h.score != null ? `${h.score}/${h.total}` : t({ uk: 'відповідь', ru: 'ответ', en: 'answer' })}</b>
              </Link>
            );
          })}
        </section>
      )}

      <OverdueHomework />

      {(() => {
        const bd = data.students.map((s) => ({ s, b: birthdayInfo(s.profile?.birthday) })).filter((x) => x.b && x.b.days <= 7).sort((a, b) => a.b!.days - b.b!.days);
        return bd.length ? (
          <section className="t-card t-private">
            <h2><Icon id="d-heart" />{t({ uk: 'Дні народження цього тижня', ru: 'Дни рождения на этой неделе', en: 'Birthdays this week' })}</h2>
            {bd.map(({ s, b }) => (
              <Link key={s.id} href={`/teacher/students/${s.id}`} className="t-row-link">
                <span><span className={`t-dot t-dot--${s.color}`} />{s.name}{b!.turns ? ` · ${b!.turns} ${t({ uk: 'р.', ru: 'г.', en: 'y.o.' })}` : ''}</span>
                <b>{b!.days === 0 ? t({ uk: 'сьогодні!', ru: 'сегодня!', en: 'today!' }) : b!.days === 1 ? t({ uk: 'завтра', ru: 'завтра', en: 'tomorrow' }) : t({ uk: `через ${b!.days} дн.`, ru: `через ${b!.days} дн.`, en: `in ${b!.days} days` })}</b>
              </Link>
            ))}
          </section>
        ) : null;
      })()}

      {debtors.length > 0 && (
        <section className="t-card">
          <h2><Icon id="d-money" />{t({ uk: 'Очікують оплату', ru: 'Ожидают оплату', en: 'Awaiting payment' })}</h2>
          {debtors.map(({ s, b }) => (
            <Link key={s.id} href={`/teacher/students/${s.id}?tab=pay`} className="t-row-link">
              <span><span className={`t-dot t-dot--${s.color}`} />{s.name}</span>
              {(() => { const bt = balanceText(s, b, t.lang); return <b className={bt.cls}>{bt.text}</b>; })()}
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}

// Прострочена домашка: список і одна кнопка «Нагадати всім» (новий термін +3 дні, учень отримує повідомлення)
function OverdueHomework() {
  const t = useT();
  const { data, updateHomework } = useTeacher();
  const [state, setState] = useState<'idle' | 'busy' | 'sent'>('idle');
  const demoIds = new Set(data.students.filter((s) => isDemo(s)).map((s) => s.id));
  const late = data.homework.filter((h) => h.status === 'assigned' && h.due && new Date(h.due) < new Date() && !demoIds.has(h.studentId));
  if (!late.length && state !== 'sent') return null;
  const remind = async () => {
    setState('busy');
    const d = new Date(Date.now() + 3 * 86400000); d.setHours(20, 0, 0, 0);
    const due = d.toISOString();
    for (const h of late) {
      updateHomework(h.id, { due, status: 'assigned' });
      await fetch('/api/teacher', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'resendHomework', p: { id: h.id, due } }) }).catch(() => {});
    }
    setState('sent');
  };
  if (state === 'sent') return <section className="t-card"><p className="t-pos" role="status">{t({ uk: 'Нагадали учням. Новий термін: +3 дні.', ru: 'Напомнили ученикам. Новый срок: +3 дня.', en: 'Students reminded. New due date: +3 days.' })}</p></section>;
  return (
    <section className="t-card t-card--warn">
      <h2><Icon id="d-bolt" />{t({ uk: 'Прострочена домашка', ru: 'Просроченная домашка', en: 'Overdue homework' })} · {late.length}</h2>
      {late.map((h) => {
        const st = data.students.find((s) => s.id === h.studentId);
        return (
          <Link key={h.id} href={`/teacher/students/${h.studentId}?tab=hw`} className="t-row-link">
            <span><span className={`t-dot t-dot--${st?.color ?? 'lime'}`} />{st?.name ?? t({ uk: 'Учень', ru: 'Ученик', en: 'Student' })} · {h.title}</span>
          </Link>
        );
      })}
      <button type="button" className="mu-btn mu-btn--lime t-btn-sm" style={{ marginTop: 10 }} disabled={state === 'busy'} onClick={remind}>
        {t({ uk: 'Нагадати всім (+3 дні)', ru: 'Напомнить всем (+3 дня)', en: 'Remind everyone (+3 days)' })}
      </button>
    </section>
  );
}
