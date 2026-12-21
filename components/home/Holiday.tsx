'use client';
// Святковий настрій на головній з 1 грудня до 7 січня: гірлянда над першим екраном,
// плашка-посилання на /christmas і два котики Murly у шапках замість звичайного котика.
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import Icon from '@/components/Icon';
import MurlyCat from '@/components/MurlyCat';
import { useT } from '@/components/LangProvider';
import { isHoliday } from '@/lib/holiday';


function useHoliday(initial: boolean) {
  const [on, setOn] = useState(initial);
  useEffect(() => { setOn(isHoliday()); }, []);
  return on;
}

const BULBS = ['#F4C0D1', '#C9F26B', '#A9BCF2', '#F2C14E', '#E7799E', '#8FA8EC'];

export function HolidayGarland({ initial }: { initial: boolean }) {
  const on = useHoliday(initial);
  if (!on) return null;
  const n = 22;
  const pts = Array.from({ length: n }, (_, i) => { const x = 20 + (i * 1160) / (n - 1); const y = 14 + 12 * Math.sin((i / (n - 1)) * Math.PI * 6) ** 2; return { x, y }; });
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  return (
    <svg className="hp-garland" viewBox="0 0 1200 48" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" stroke="var(--mu-ink)" strokeWidth="1.6" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {pts.map((p, i) => (
        <g key={i} className="hp-garland__bulb" style={{ animationDelay: `${(i % 5) * -0.55}s` }}>
          <rect x={p.x - 3} y={p.y - 1} width="6" height="5" rx="1" fill="var(--mu-ink)" />
          <ellipse cx={p.x} cy={p.y + 11} rx="5.5" ry="8" fill={BULBS[i % BULBS.length]} stroke="var(--mu-ink)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
        </g>
      ))}
    </svg>
  );
}

export function HolidayBadge({ initial }: { initial: boolean }) {
  const t = useT();
  const on = useHoliday(initial);
  if (!on) return null;
  return (
    <Link href="/christmas" className="hp-xmas">
      <Icon id="d-spark" />
      <span>{t({ uk: 'Різдво й Новий рік англійською: слова, уроки, колядки', ru: 'Рождество и Новый год на английском: слова, уроки, колядки', en: 'Christmas and New Year in English: words, lessons, carols' })}</span>
      <Icon id="e-arrow" />
    </Link>
  );
}

export function HolidayCats({ initial, children }: { initial: boolean; children: ReactNode }) {
  const on = useHoliday(initial);
  if (!on) return <>{children}</>;
  return (
    <>
      <MurlyCat className="hp-mcat hp-mcat--a" greet={1400} hi="Merry Christmas!" />
      <MurlyCat className="hp-mcat hp-mcat--b" skin="peach" greet={3200} hi="Happy New Year!" />
    </>
  );
}
