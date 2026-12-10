'use client';
// Рядок вкладок розділу: на телефоні гортається пальцем, поточна вкладка завжди на виду
import { useEffect, useRef } from 'react';

export default function SecTabsRow({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = ref.current;
    const on = row?.querySelector<HTMLElement>('.sec-tab.is-on');
    if (!row || !on || row.scrollWidth <= row.clientWidth) return;
    row.scrollLeft = on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2;
  }, []);
  return <div ref={ref} className="sec-tabs__row">{children}</div>;
}
