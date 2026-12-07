'use client';
// На які уроки вчитель уже написав план: один запит на всю сторінку
import { useEffect, useState } from 'react';

let cache: Record<string, number> | null = null;
let wait: Promise<Record<string, number>> | null = null;
export function useAgendaMarks() {
  const [m, setM] = useState<Record<string, number>>(cache || {});
  useEffect(() => {
    if (cache) return;
    wait = wait || fetch('/api/agenda?marks=1').then((r) => (r.ok ? r.json() : { marks: {} })).then((j) => (cache = j.marks || {})).catch(() => ({}));
    wait.then((x) => setM(x));
  }, []);
  return m;
}
