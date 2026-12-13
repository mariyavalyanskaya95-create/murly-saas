'use client';
// «Версія як на комп’ютері» для телефона: ширина сторінки 1280, як на десктопі. Вибір пам’ятаємо (localStorage murly:full).
// Показуємо кнопку лише на вузьких екранах або коли повна версія вже ввімкнена (щоб можна було повернутися).
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useT } from './LangProvider';
import { FULL_SITE_KEY as KEY } from '@/lib/full-site';

function apply(on: boolean) {
  const m = document.querySelector('meta[name=viewport]');
  if (m) m.setAttribute('content', on ? 'width=1280' : 'width=device-width, initial-scale=1');
  document.documentElement.classList.toggle('mu-full', on);
}

export default function FullSiteToggle({ className = '' }: { className?: string }) {
  const t = useT();
  const [full, setFull] = useState(false);
  const [small, setSmall] = useState(false);
  const path = usePathname();
  useEffect(() => {
    let on = false;
    try { on = localStorage.getItem(KEY) === '1'; } catch { /* */ }
    setFull(on);
    if (on) apply(true); // Next може оновити meta viewport при переході між сторінками
    setSmall(Math.min(window.screen.width, window.screen.height) < 820);
  }, [path]);
  if (!small && !full) return null;
  const toggle = () => {
    const next = !full;
    try { if (next) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch { /* */ }
    apply(next); setFull(next); window.scrollTo(0, 0);
  };
  return (
    <button type="button" className={className.includes('t-side__link') ? className : `mu-fullsite ${className}`} onClick={toggle} aria-pressed={full}>
      {full ? t({ uk: 'Мобільна версія', ru: 'Мобильная версия', en: 'Mobile version' }) : t({ uk: 'Версія як на комп’ютері', ru: 'Версия как на компьютере', en: 'Desktop version' })}
    </button>
  );
}
