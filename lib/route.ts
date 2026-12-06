// Маршрут учня по темах: граматичні теми рівнями A1-B2 (тренажери /grammar/trainer/<slug>)
// Тільки для сервера: тягне увесь контент тренажерів.
import { DRILLS } from './drills';
import { GRAMMAR_GROUPS } from './grammar-groups';
import { DRILL_RU, DRILL_EN } from './content/drills';
import type { Lang } from './i18n';

export type RouteTopic = { slug: string; title: string; name: string; level: string };
export type RouteMark = { status: 'learning' | 'done'; by: string; score?: number | null; total?: number | null; at: string };
export type RouteMarks = Record<string, RouteMark>;
export const ROUTE_LEVELS = ['A1', 'A2', 'B1', 'B2'];

const ORDER = GRAMMAR_GROUPS.flatMap((g) => g.slugs);
const pos = (s: string) => { const i = ORDER.indexOf(s); return i < 0 ? 999 : i; };

export function routeTopics(lang: Lang): RouteTopic[] {
  const dict = lang === 'ru' ? DRILL_RU : lang === 'en' ? DRILL_EN : null;
  return DRILLS.filter((d) => ROUTE_LEVELS.includes(d.level))
    .map((d) => ({ slug: d.slug, title: d.title, name: dict ? dict[d.uk] ?? d.uk : d.uk, level: d.level }))
    .sort((a, b) => ROUTE_LEVELS.indexOf(a.level) - ROUTE_LEVELS.indexOf(b.level) || pos(a.slug) - pos(b.slug));
}
export const isTopic = (slug: string) => DRILLS.some((d) => d.slug === slug && ROUTE_LEVELS.includes(d.level));

// Рівень учня → рівень маршруту (A0 починає з A1, C1 бачить B2)
export const routeLevel = (lvl?: string) => {
  const l = String(lvl || '').toUpperCase().slice(0, 2);
  if (ROUTE_LEVELS.includes(l)) return l;
  return l === 'C1' || l === 'C2' ? 'B2' : 'A1';
};

// Злиття позначок з кількох джерел: «вивчено» сильніше за «вчу»
export function mergeMarks(rows: Record<string, unknown>[]): RouteMarks {
  const out: RouteMarks = {};
  for (const r of rows) {
    const k = String(r.topic); const m: RouteMark = { status: r.status === 'learning' ? 'learning' : 'done', by: String(r.by || 'self'), score: r.score as number | null, total: r.total as number | null, at: String(r.at) };
    const cur = out[k];
    if (!cur || (cur.status === 'learning' && m.status === 'done') || (cur.status === m.status && m.at > cur.at)) out[k] = m;
  }
  return out;
}
