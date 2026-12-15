'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import LessonRow from '@/components/teacher/LessonRow';
import { LessonForm, StudentForm } from '@/components/teacher/forms';
import { balanceOf, balanceText, fmtMoney, localeOf, plural, sameDay, useTeacher , isBilled, isDemo } from '@/lib/teacher-store';
import { useT } from '@/components/LangProvider';
import Onboarding from '@/components/teacher/Onboarding';
import JoinLinkCard from '@/components/teacher/JoinLinkCard';
import InstallNudge from '@/components/teacher/InstallNudge';
import TSkeleton from '@/components/teacher/Skeleton';
import { birthdayInfo } from '@/components/teacher/StudentDossier';

export default function TeacherToday() {
  const t = useT();
  const { data, ready } = useTeacher();
  const [open, setOpen] = useState<'student' | 'lesson' | null>(null);
  // з листа «Додайте першого учня» (?start=student) одразу відкриваємо форму
  useEffect(() => { try { if (new URLSearchParams(window.location.search).get('start') === 'student') setOpen('student'); } catch { /* */ } }, []);
  if (!ready) return <TSkeleton cards={3} />;
  const demo = data.students.find((s) => isDemo(s));
  const realCount = data.students.length - (demo ? 1 : 0);

  const today = new Date();
  const planned = data.lessons.filter((l) => l.status === 'planned').sort((a, b) => a.start.localeCompare(b.start));
  const todays = planned.filter((l) => sameDay(new Date(l.start), today));
  const overdue = planned.filter((l) => new Date(l.start).getTime() + l.duration * 60000 < Date.now());
  const debtors = data.students.map((s) => ({ s, b: balanceOf(data, s.id) })).filter((x) => x.b < 0);
  // заробіток: проведені уроки × ціна учня, по тижнях (з понеділка) і за місяць
  const price = (sid: string) => data.students.find((x) => x.id === sid)?.price ?? 0;
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
  const nextMon = new Date(monday); nextMon.setDate(monday.getDate() + 7);
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const inRange = (iso: string, a: Date, b: Date) => { const d = new Date(iso); return d >= a && d < b; };
  const earned = (a: Date, b: Date) => data.lessons.filter((l) => isBilled(l.status) && l.trial !== 'free' && inRange(l.start, a, b));
  const sum = (ls: typeof data.lessons) => ls.reduce((n, l) => n + price(l.studentId), 0);
  const thisWeek = earned(monday, nextMon);
  const thisMonth = earned(monthStart, new Date(today.getFullYear(), today.getMonth() + 1, 1));
  const ahead = data.lessons.filter((l) => l.status === 'planned' && inRange(l.start, today, nextMon));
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

      <InstallNudge />

      {open === 'student' && <div className="t-card"><h2>{t({ uk: 'Новий учень', ru: 'Новый ученик', en: 'New student' })}</h2><StudentForm onDone={() => setOpen(null)} /></div>}
      {open === 'lesson' && <div className="t-card"><h2>{t({ uk: 'Нове заняття', ru: 'Новое занятие', en: 'New lesson' })}</h2><LessonForm onDone={() => setOpen(null)} /></div>}

      {realCount === 0 && open !== 'student' && (
        <section className="t-card t-first">
          <h2>{t({ uk: 'Крок 1: додайте учнів', ru: 'Шаг 1: добавьте учеников', en: 'Step 1: add your students' })}</h2>
          <p>{t({ uk: 'Оберіть зручний спосіб. Учень одразу отримає свій кабінет з домашкою, словником та іграми, а у вас з’являться розклад, оплати й статистика.', ru: 'Выберите удобный способ. Ученик сразу получит свой кабинет с домашкой, словарём и играми, а у вас появятся расписание, оплаты и статистика.', en: 'Pick the easiest way. Each student gets their own space with homework, words and games, and you get a schedule, payments and progress.' })}</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="mu-btn mu-btn--lime t-first__go" onClick={() => setOpen('student')}>{t({ uk: '+ Додати одного учня', ru: '+ Добавить одного ученика', en: '+ Add one student' })}</button>
            <Link href="/teacher/students?import=1" className="mu-btn">{t({ uk: 'Вставити список учнів', ru: 'Вставить список учеников', en: 'Paste a list of students' })}</Link>
          </div>
          {demo && <p className="t-first__demo">{t({ uk: 'Хочете спершу подивитися, як це виглядає? ', ru: 'Хотите сначала посмотреть, как это выглядит? ', en: 'Want to see how it looks first? ' })}<Link href={`/teacher/students/${demo.id}?tab=hw`}>{t({ uk: 'Відкрийте домашку демо-учня', ru: 'Откройте домашку демо-ученика', en: 'Open the demo student’s homework' })}</Link>.</p>}
        </section>
      )}
      {realCount === 0 && open !== 'student' && <JoinLinkCard big />}
      {realCount === 0 && open !== 'student' && (
        <section className="t-card" style={{ background: 'var(--mu-lime)' }}>
          <h2><Icon id="e-book" />{t({ uk: 'Ваші подарунки', ru: 'Ваши подарки', en: 'Your gifts' })}</h2>
          <p style={{ margin: '0 0 12px' }}>{t({ uk: 'Можна почати вже сьогодні: готовий урок без підготовки й кросворди для друку.', ru: 'Можно начать уже сегодня: готовый урок без подготовки и кроссворды для печати.', en: 'Start today: a ready lesson with no prep and printable crosswords.' })}</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link href="/lessons" className="mu-btn">{t({ uk: 'Готові уроки на 60 хв', ru: 'Готовые уроки на 60 мин', en: 'Ready 60-min lessons' })}</Link>
            <a href="/murly-20-crosswords.pdf" download className="mu-btn">{t({ uk: '20 кросвордів у PDF', ru: '20 кроссвордов в PDF', en: '20 crosswords (PDF)' })}</a>
          </div>
        </section>
      )}

      {realCount > 0 && <Onboarding onAddStudent={() => setOpen('student')} onAddLesson={() => setOpen('lesson')} />}

      <section className="t-card">
        <h2><Icon id="e-cal" />{t({ uk: 'Сьогодні', ru: 'Сегодня', en: 'Today' })}</h2>
        {todays.length ? todays.map((l) => <LessonRow key={l.id} l={l} showDate={false} />) : (() => {
          // уроки вже пройшли: кажемо «на сьогодні все» і показуємо найближче заняття, а не «занять немає»
          const doneToday = data.lessons.filter((l) => l.status === 'done' && sameDay(new Date(l.start), today)).length;
          const next = planned.find((l) => new Date(l.start).getTime() > Date.now());
          const who = next ? data.students.find((s) => s.id === next.studentId)?.name ?? '' : '';
          const when = next ? new Date(next.start).toLocaleString(t.lang === 'en' ? 'en-GB' : t.lang === 'ru' ? 'ru-RU' : 'uk-UA', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';
          return (
            <p className="t-empty">
              {doneToday ? t({ uk: `На сьогодні все: проведено ${doneToday} ${lessonsWord(doneToday)}.`, ru: `На сегодня всё: проведено ${doneToday} ${lessonsWord(doneToday)}.`, en: `All done for today: ${doneToday} ${lessonsWord(doneToday)}.` }) : t({ uk: 'Сьогодні занять немає.', ru: 'Сегодня занятий нет.', en: 'No lessons today.' })}
              {next && <> {t({ uk: 'Наступне:', ru: 'Следующее:', en: 'Next:' })} <b>{when}{who ? `, ${who}` : ''}</b></>}
            </p>
          );
        })()}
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
      <div className="t-card t-earn">
        <h2><Icon id="d-money" />{t({ uk: 'Заробіток', ru: 'Заработок', en: 'Earnings' })}</h2>
        <div className="t-earn__grid">
          <div className="t-earn__main">
            <small>{t({ uk: 'Цей тиждень', ru: 'Эта неделя', en: 'This week' })}</small>
            <b>{fmtMoney(sum(thisWeek), t.lang)}</b>
            <span>{thisWeek.length} {lessonsWord(thisWeek.length)} {t({ uk: 'проведено', ru: 'проведено', en: 'done' })}{ahead.length ? ` · ${t({ uk: 'ще', ru: 'ещё', en: 'plus' })} ${fmtMoney(sum(ahead), t.lang)} ${t({ uk: 'до неділі', ru: 'до воскресенья', en: 'by Sunday' })}` : ''}</span>
          </div>
          <div><small>{t({ uk: 'Цей місяць', ru: 'Этот месяц', en: 'This month' })}</small><b>{fmtMoney(sum(thisMonth), t.lang)}</b><span>{thisMonth.length} {lessonsWord(thisMonth.length)}</span></div>
        </div>
      </div>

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
