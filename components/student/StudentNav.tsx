'use client';
// Меню кабінету учня: іконки, підсвічений поточний розділ і кнопка «Як користуватися»
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from '../Icon';
import Tour from '../Tour';
import { useT } from '../LangProvider';
import { STUDENT_TOUR } from '@/lib/tours';

export default function StudentNav({ any, nmt, games }: { any: boolean; nmt: boolean; games: boolean }) {
  const t = useT();
  const path = usePathname();
  const [hash, setHash] = useState('');
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [open]);
  useEffect(() => {
    if (!any) return;
    fetch('/api/chat', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null))
      .then((j) => setUnread(Array.isArray(j?.teachers) ? j.teachers.reduce((a: number, x: { unread: number }) => a + (x.unread || 0), 0) : 0)).catch(() => {});
  }, [any, path]);
  useEffect(() => { const h = () => setHash(window.location.hash); h(); window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h); }, []);
  // на виду лише головне: головна, словник, домашка, ігри; решта в «Ще». На телефоні це нижнє меню, чат іде в «Ще»
  const chatInMore = any && games;
  const items = [
    { href: '/student', icon: 'd-home', label: { uk: 'Головна', ru: 'Главная', en: 'Home' }, on: path === '/student' && !hash },
    ...(any ? [
      { href: '/student#words', icon: 'e-abc', label: { uk: 'Словник', ru: 'Словарь', en: 'Words' }, on: path === '/student' && hash === '#words' },
      { href: '/student#homework', icon: 'e-pencil', label: { uk: 'Домашка', ru: 'Домашка', en: 'Homework' }, on: path === '/student' && hash === '#homework' },
      { href: '/student/chat', icon: 'd-chat', label: { uk: 'Чат', ru: 'Чат', en: 'Chat' }, on: path === '/student/chat', chat: true },
    ] : []),
    ...(games ? [{ href: '/games', icon: 'e-game', label: { uk: 'Ігри', ru: 'Игры', en: 'Games' }, on: false }] : []),
  ];
  const more = [
    ...(chatInMore ? [{ href: '/student/chat', icon: 'd-chat', label: { uk: 'Чат з учителем', ru: 'Чат с учителем', en: 'Chat with teacher' }, on: path === '/student/chat', mob: true }] : []),
    { href: '/learn', icon: 'e-head', label: { uk: 'Вчитися самому', ru: 'Учиться самому', en: 'Learn on my own' }, on: false },
    ...(nmt ? [{ href: '/nmt/mock', icon: 'e-cap', label: { uk: 'Пробні НМТ', ru: 'Пробные НМТ', en: 'Mock NMT' }, on: false }] : []),
    { href: '/student/guide', icon: 'd-bulb', label: { uk: 'Допомога', ru: 'Помощь', en: 'Help' }, on: path === '/student/guide' },
  ];
  const badge = unread && path !== '/student/chat' ? unread : 0;
  // на уроці й дошці нижнє меню не заважає: там лишається верхній рядок
  const room = path.startsWith('/student/lesson') || path.startsWith('/student/board');
  const go = (href: string) => { const i = href.indexOf('#'); setHash(i >= 0 ? href.slice(i) : ''); };
  const moreOn = more.some((x) => x.on);
  return (
    <>
      <div className={`s-navw ${room ? 'is-room' : ''}`}>
        <nav className="s-nav" aria-label={t({ uk: 'Розділи', ru: 'Разделы', en: 'Sections' })}>
          {items.map((x) => (
            <Link key={x.href} href={x.href} onClick={() => go(x.href)} className={`${x.on ? 'is-on' : ''} ${'chat' in x && chatInMore ? 's-nav__chat' : ''}`} aria-current={x.on ? 'page' : undefined}><Icon id={x.icon} /><span className="s-nav__lb">{t(x.label)}</span>{'chat' in x && badge ? <span className="t-side__badge" aria-label={String(badge)}>{badge}</span> : null}</Link>
          ))}
          <button type="button" className={`s-nav__more ${moreOn ? 'is-on' : ''}`} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(!open)}><Icon id="d-spark" /><span className="s-nav__lb">{t({ uk: 'Ще', ru: 'Ещё', en: 'More' })}</span>{chatInMore && badge ? <span className="t-side__badge s-nav__mbadge" aria-label={String(badge)}>{badge}</span> : null}</button>
        </nav>
        {open && <button type="button" className="s-navback" aria-label={t({ uk: 'Закрити меню', ru: 'Закрыть меню', en: 'Close menu' })} onClick={() => setOpen(false)} />}
        {open && (
          <div className="s-navmenu">
            {more.map((x) => (
              <Link key={x.href} href={x.href} className={`${x.on ? 'is-on' : ''} ${'mob' in x ? 's-navmenu__mob' : ''}`} onClick={() => setOpen(false)}><Icon id={x.icon} />{t(x.label)}{'mob' in x && badge ? <span className="t-side__badge">{badge}</span> : null}</Link>
            ))}
          </div>
        )}
      </div>
      <Tour id="student" steps={STUDENT_TOUR} />
    </>
  );
}
