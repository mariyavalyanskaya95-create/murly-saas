'use client';
import Link from 'next/link';
import FullSiteToggle from '@/components/FullSiteToggle';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LessonModeProvider, useLessonMode } from '@/lib/lesson-mode';
import { UserButton } from '@clerk/nextjs';
import Icon from '../Icon';
import { TeacherProvider, useTeacher } from '@/lib/teacher-store';
import { LangSwitch, useT } from '../LangProvider';
import type { T } from '@/lib/i18n';
import Kit from '@/components/Kit';
import { FeedbackButton, TrialPill } from './Growth';
import Tour from '../Tour';
import { TEACHER_TOUR } from '@/lib/tours';

// Головне меню: 5 пунктів + «Ще» (розклад відкривають щодня, тому він на виду). Решту ховаємо в «Ще», щоб око бачило головне.
type NavItem = { href: string; icon: string; label: T; short?: T; priv?: boolean };
const NAV: NavItem[] = [
  { href: '/teacher', icon: 'e-cal', label: { uk: 'Сьогодні', ru: 'Сегодня', en: 'Today' }, priv: true },
  { href: '/teacher/schedule', icon: 'd-clock', label: { uk: 'Розклад', ru: 'Расписание', en: 'Schedule' }, priv: true },
  { href: '/teacher/students', icon: 'd-kid', label: { uk: 'Учні', ru: 'Ученики', en: 'Students' } },
  { href: '/teacher/review', icon: 'e-pencil', label: { uk: 'Домашка', ru: 'Домашка', en: 'Homework' } },
  { href: '/teacher/lessons', icon: 'e-book', label: { uk: 'Бібліотека', ru: 'Библиотека', en: 'Library' } },
];
const MORE: NavItem[] = [
  { href: '/teacher/chats', icon: 'd-chat', label: { uk: 'Чати', ru: 'Чаты', en: 'Chats' } },
  { href: '/teacher/requests', icon: 'd-send', label: { uk: 'Заявки', ru: 'Заявки', en: 'Requests' }, priv: true },
  { href: '/teacher/payments', icon: 'd-money', label: { uk: 'Оплати', ru: 'Оплаты', en: 'Payments' }, priv: true },
  { href: '/teacher/settings', icon: 'd-log', label: { uk: 'Налаштування', ru: 'Настройки', en: 'Settings' }, priv: true },
  { href: '/teacher/guide', icon: 'd-bulb', label: { uk: 'Допомога', ru: 'Помощь', en: 'Help' } },
];

export default function TeacherShell(props: { userId: string; name: string; children: React.ReactNode }) {
  return <LessonModeProvider><Shell {...props} /></LessonModeProvider>;
}

function Shell({ userId, name, children }: { userId: string; name: string; children: React.ReactNode }) {
  const t = useT();
  const path = usePathname();
  const router = useRouter();
  const lesson = useLessonMode();
  const inMore = MORE.some((n) => path.startsWith(n.href));
  const [more, setMore] = useState(false);
  useEffect(() => { setMore(false); }, [path]);
  const active = (href: string) => (href === '/teacher' ? path === href : path.startsWith(href) || (href === '/teacher/students' && path.startsWith('/teacher/groups')));
  const privPage = [...NAV, ...MORE].some((n) => n.priv && (n.href === '/teacher' ? path === '/teacher' : path.startsWith(n.href)));
  // у режимі уроку зі сторінок з розкладом і грошима переходимо до учнів
  useEffect(() => { if (lesson.ready && lesson.on && privPage) router.replace('/teacher/students'); }, [lesson.ready, lesson.on, privPage, router]);

  return (
    <TeacherProvider userId={userId}>
      <div className={`t-app ${lesson.on ? 'is-lesson' : ''}`}>
        <header className="t-top">
          <Link href="/" className="mu-logo">MUR<Kit id="st-cat-blep" className="mu-logo__cat" />LY</Link>
          <span className="t-top__badge">{t({ uk: 'Кабінет вчителя', ru: 'Кабинет учителя', en: 'Teacher dashboard' })}</span>
          <button type="button" className={`t-lesson-btn ${lesson.on ? 'is-on' : ''}`} onClick={lesson.toggle} aria-pressed={lesson.on}
            title={t({ uk: 'Ховає ціни, оплати, розклад і нотатки, поки ти показуєш екран учню', ru: 'Скрывает цены, оплаты, расписание и заметки, пока ты показываешь экран ученику', en: 'Hides prices, payments, schedule and notes while you share your screen' })}>
            <EyeIcon off={lesson.on} />{t({ uk: 'Режим уроку', ru: 'Режим урока', en: 'Lesson mode' })}
          </button>
          <TrialPill />
          <div className="t-top__user">
            <LangSwitch />
            <span>{name}</span>
            <UserButton />
          </div>
        </header>
        <div className="t-body">
          <nav className="t-side" aria-label={t({ uk: 'Меню кабінету', ru: 'Меню кабинета', en: 'Dashboard menu' })}>
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`t-side__link ${active(n.href) ? 'is-on' : ''} ${n.priv ? 't-private' : ''}`}
                aria-current={active(n.href) ? 'page' : undefined}>
                <Icon id={n.icon} /><span className="t-side__full">{t(n.label)}</span><span className="t-side__short">{t(n.short ?? n.label)}</span>{n.href === '/teacher/review' && <ReviewBadge />}
              </Link>
            ))}
            <button type="button" className={`t-side__link t-side__more ${inMore ? 'is-on' : ''}`} aria-expanded={more || inMore} onClick={() => setMore(!more)}>
              <Icon id="d-spark" /><span>{t({ uk: 'Ще', ru: 'Ещё', en: 'More' })}</span>{!more && <><RequestBadge /><ChatBadge /></>}
            </button>
            <div className={`t-navmore ${more ? 'is-open' : ''} ${inMore ? 'is-in' : ''}`}>
              {MORE.map((n) => (
                <Link key={n.href} href={n.href} className={`t-side__link ${active(n.href) ? 'is-on' : ''} ${n.priv ? 't-private' : ''}`}
                  aria-current={active(n.href) ? 'page' : undefined}>
                  <Icon id={n.icon} /><span>{t(n.label)}</span>{n.href === '/teacher/requests' && <RequestBadge />}{n.href === '/teacher/chats' && <ChatBadge />}
                </Link>
              ))}
              <FeedbackButton name={name} />
              <FullSiteToggle className="t-side__link" />
            </div>
          </nav>
          <main className="t-main">
            <SyncBanner />
            <LessonNote on={lesson.on} />
            {lesson.on && privPage ? null : children}
          </main>
        </div>
      </div>
      {/* підказки лише з кнопки в «Допомозі»: новий учитель спершу бачить «Почни з готового уроку», а не вікно поверх кабінету */}
      {!lesson.on && <Tour id="teacher" steps={TEACHER_TOUR} auto={false} />}
    </TeacherProvider>
  );
}

function SyncBanner() {
  const t = useT();
  const { mode, syncError } = useTeacher();
  if (syncError) return (
    <div className="t-demo t-demo--err"><Icon id="d-bolt" /><span>{t({ uk: 'Частину змін не вдалося зберегти. Онови сторінку і перевір останні дії.', ru: 'Часть изменений не удалось сохранить. Обнови страницу и проверь последние действия.', en: 'Some changes could not be saved. Refresh the page and check your latest actions.' })}</span></div>
  );
  if (mode !== 'local') return null;
  return (
    <div className="t-demo"><Icon id="d-lock" /><span>{t({ uk: 'Поки що дані зберігаються тільки в цьому браузері. Синхронізацію між пристроями і доступ для учнів підключимо найближчим часом.', ru: 'Пока данные хранятся только в этом браузере. Синхронизацию между устройствами и доступ для учеников подключим в ближайшее время.', en: 'For now your data is saved only in this browser. Sync across devices and student access are coming soon.' })}</span></div>
  );
}

// око: відкрите або перекреслене (свій простий SVG)
function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" />
      {off && <path d="M3 3l18 18" />}
    </svg>
  );
}

// Скільки зданих домашок чекає перевірки
// Нові заявки на пробний урок (раз на відкриття кабінету)
function RequestBadge() {
  const path = usePathname();
  const [n, setN] = useState(0);
  useEffect(() => {
    fetch('/api/trial').then((r) => (r.ok ? r.json() : null)).then((j) => setN(Array.isArray(j?.requests) ? j.requests.filter((x: { status: string }) => x.status === 'new').length : 0)).catch(() => {});
  }, [path === '/teacher/requests']); // eslint-disable-line react-hooks/exhaustive-deps
  return n ? <span className="t-side__badge" aria-label={String(n)}>{n}</span> : null;
}

// Непрочитані повідомлення від учнів (оновлюємо раз на хвилину)
function ChatBadge() {
  const path = usePathname();
  const [n, setN] = useState(0);
  useEffect(() => {
    const load = () => fetch('/api/chat', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null))
      .then((j) => setN(j?.unread ? Object.values(j.unread as Record<string, number>).reduce((a, b) => a + b, 0) : 0)).catch(() => {});
    load();
    const id = window.setInterval(() => { if (document.visibilityState === 'visible') load(); }, 60000);
    return () => window.clearInterval(id);
  }, [path]);
  return n ? <span className="t-side__badge" aria-label={String(n)}>{n}</span> : null;
}

function ReviewBadge() {
  const { data, ready } = useTeacher();
  const n = ready ? data.homework.filter((h) => h.status === 'done').length : 0;
  return n ? <span className="t-side__badge" aria-label={String(n)}>{n}</span> : null;
}

// Режим уроку: коротке спливаюче вікно замість жовтої плашки. «Зрозуміло» ховає до наступного вмикання,
// «Більше не показувати» ховає назавжди на цьому пристрої.
function LessonNote({ on }: { on: boolean }) {
  const t = useT();
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (!on) { sessionStorage.removeItem('murly:lesson-note-seen'); setShow(false); return; }
      setShow(localStorage.getItem('murly:lesson-note-off') !== '1' && sessionStorage.getItem('murly:lesson-note-seen') !== '1');
    } catch { setShow(on); }
  }, [on]);
  if (!show) return null;
  const close = (forever: boolean) => {
    setShow(false);
    try { sessionStorage.setItem('murly:lesson-note-seen', '1'); if (forever) localStorage.setItem('murly:lesson-note-off', '1'); } catch { /* */ }
  };
  return (
    <div className="t-lesson-pop" role="dialog" aria-live="polite" aria-label={t({ uk: 'Режим уроку', ru: 'Режим урока', en: 'Lesson mode' })}>
      <p>{t({ uk: 'Режим уроку увімкнено: ціни, оплати й доступи сховані. Вимкнути можна кнопкою з оком угорі.', ru: 'Режим урока включён: цены, оплаты и доступы скрыты. Выключить можно кнопкой с глазом вверху.', en: 'Lesson mode is on: prices, payments and access are hidden. Turn it off with the eye button at the top.' })}</p>
      <div className="t-lesson-pop__row">
        <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={() => close(false)}>{t({ uk: 'Зрозуміло', ru: 'Понятно', en: 'Got it' })}</button>
        <button type="button" className="t-link-btn" onClick={() => close(true)}>{t({ uk: 'Більше не показувати', ru: 'Больше не показывать', en: "Don't show again" })}</button>
      </div>
    </div>
  );
}
