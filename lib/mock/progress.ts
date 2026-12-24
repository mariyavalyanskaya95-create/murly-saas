// Прогрес пробних НМТ на цьому пристрої. Пише components/mock/MockTest.tsx
import { MOCK_IDS, PAID_IDS } from './ids';
export type MockProgress = { id: string; cur: number; answered: number; total: number; done: boolean; score: number; at: number };

export function readMock(id: string): MockProgress | null {
  try {
    const s = JSON.parse(localStorage.getItem(`murly-mock-${id}`) || 'null');
    const answered = s?.ans ? Object.keys(s.ans).length : 0;
    if (!s || (!answered && !s.done)) return null;
    return { id, cur: Number(s.cur) || 0, answered, total: Number(s.total) || 32, done: Boolean(s.done), score: Number(s.score) || 0, at: Number(s.at) || 0 };
  } catch { return null; }
}
// Останній незавершений тест, або null
export function lastMock(): MockProgress | null {
  const all = [...MOCK_IDS, ...PAID_IDS].map(readMock).filter((x): x is MockProgress => Boolean(x && !x.done));
  return all.sort((a, b) => b.at - a.at)[0] ?? null;
}
