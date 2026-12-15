'use client';
// Липка кнопка внизу екрана на телефоні: з’являється, коли перша кнопка вже прокручена (для лендингу з реклами)
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function StickyCta({ href, label }: { href: string; label: string }) {
  const [on, setOn] = useState(false);
  const [lift, setLift] = useState(0); // над банером cookies, поки він на екрані
  useEffect(() => {
    const f = () => {
      const ck = document.querySelector('.mu-cookie') as HTMLElement | null;
      setLift(ck ? ck.getBoundingClientRect().height + 10 : 0);
      setOn(window.innerWidth < 760 && window.scrollY > 650 && window.innerHeight + window.scrollY < document.body.scrollHeight - 500);
    };
    f(); window.addEventListener('scroll', f, { passive: true }); window.addEventListener('resize', f);
    return () => { window.removeEventListener('scroll', f); window.removeEventListener('resize', f); };
  }, []);
  if (!on) return null;
  return (
    <div style={{ position: 'fixed', left: 12, right: 12, bottom: `calc(${12 + lift}px + env(safe-area-inset-bottom))`, zIndex: 40 }}>
      <Link href={href} className="mu-btn mu-btn--lime mu-btn--lg" style={{ width: '100%', justifyContent: 'center', boxShadow: '0 6px 0 #1B2140' }}>{label}</Link>
    </div>
  );
}
