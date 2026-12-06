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
  useEffect(() => {
    if (!any) return;
    fetch('/api/chat', { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null))
      .then((j) => setUnread(Array.isArray(j?.teachers) ? j.teachers.reduce((a: number, x: { unread: number }) => a + (x.unread || 0), 0) : 0)).catch(() => {});
  }, [any, path]);
  useEffect(() => { const h = () => setHash(window.location.hash); h(); window.addEventListener('hashchange', h); return () => window.removeEventListener('hashchange', h); }, []);
  const items = [
    { href: '/student', icon: 'd-smile', label: { uk: 'Сьогодні', ru: 'Сегодня', en: 'Today' }, on: path === '/student' && !hash },
    ...(any ? [
      { href: '/student#homework', icon: 'e-pencil', label: { uk: 'Домашка', ru: 'Домашка', en: 'Homework' }, on: path === '/student' && hash === '#homework' },
      { href: '/student#words', icon: 'e-abc', label: { uk: 'Словник', ru: 'Словарь', en: 'Words' }, on: path === '/student' && hash === '#words' },
      { href: '/student/chat', icon: 'd-chat', label: { uk: 'Чат', ru: 'Чат', en: 'Chat' }, on: path === '/student/chat' },
    ] : []),
    ...(nmt ? [{ href: '/nmt/mock', icon: 'e-cap', label: { uk: 'Пробні НМТ', ru: 'Пробные НМТ', en: 'Mock NMT' }, on: false }] : []),
    { href: '/learn', icon: 'e-head', label: { uk: 'Вчитися самому', ru: 'Учиться самому', en: 'Learn on my own' }, on: false },
    ...(games ? [{ href: '/games', icon: 'e-trophy', label: { uk: 'Ігри', ru: 'Игры', en: 'Games' }, on: false }] : []),
    { href: '/student/guide', icon: 'd-bulb', label: { uk: 'Допомога', ru: 'Помощь', en: 'Help' }, on: path === '/student/guide' },
  ];
  return (
    <>
      <nav className="s-nav" aria-label={t({ uk: 'Розділи', ru: 'Разделы', en: 'Sections' })}>
        {items.map((x) => (
          <Link key={x.href} href={x.href} className={x.on ? 'is-on' : ''} aria-current={x.on ? 'page' : undefined}><Icon id={x.icon} />{t(x.label)}{x.href === '/student/chat' && unread && path !== '/student/chat' ? <span className="t-side__badge" aria-label={String(unread)}>{unread}</span> : null}</Link>
        ))}
      </nav>
      <Tour id="student" steps={STUDENT_TOUR} />
    </>
  );
}
