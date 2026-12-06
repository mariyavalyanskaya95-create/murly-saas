// Запис на пробний урок: публічний профіль учителя, вільні слоти, заявки
import type { T } from './i18n';

export type WeekSlot = { d: number; t: string }; // d: 1 = понеділок … 7 = неділя, t: 'HH:MM' за часом учителя
export type TrialProfile = {
  slug: string; on: boolean; name: string; photo?: string; about?: string;
  levels: string[]; ages: string[]; price?: number | null;
  trial: 'free' | 'paid'; trialPrice?: number | null; trialMin: number;
  slots: WeekSlot[]; shorts: string[];
};
export type TrialStatus = 'new' | 'accepted' | 'declined';
export type TrialRequest = {
  id: string; name: string; contact: string; age?: string; level?: string; goal?: string; note?: string;
  slot?: string | null; status: TrialStatus; studentId?: string | null; createdAt: string;
};

export const LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
export const AGES: { id: string; label: T }[] = [
  { id: 'kids', label: { uk: 'Діти 6-11', ru: 'Дети 6-11', en: 'Kids 6-11' } },
  { id: 'teens', label: { uk: 'Підлітки 12-17', ru: 'Подростки 12-17', en: 'Teens 12-17' } },
  { id: 'adults', label: { uk: 'Дорослі', ru: 'Взрослые', en: 'Adults' } },
  { id: 'nmt', label: { uk: 'НМТ', ru: 'НМТ', en: 'NMT exam' } },
];
export const DAYS: T[] = [
  { uk: 'Пн', ru: 'Пн', en: 'Mon' }, { uk: 'Вт', ru: 'Вт', en: 'Tue' }, { uk: 'Ср', ru: 'Ср', en: 'Wed' },
  { uk: 'Чт', ru: 'Чт', en: 'Thu' }, { uk: 'Пт', ru: 'Пт', en: 'Fri' }, { uk: 'Сб', ru: 'Сб', en: 'Sat' }, { uk: 'Нд', ru: 'Вс', en: 'Sun' },
];

const TR: Record<string, string> = { а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ie', ж: 'zh', з: 'z', и: 'y', і: 'i', ї: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ь: '', ю: 'iu', я: 'ia', ы: 'y', э: 'e', ё: 'e', ъ: '' };
export function slugify(s: string) {
  return s.toLowerCase().split('').map((c) => TR[c] ?? c).join('').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
}
export const SLUG_RE = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/;

export const cleanSlots = (v: unknown): WeekSlot[] => {
  if (!Array.isArray(v)) return [];
  const seen = new Set<string>();
  return v.flatMap((x) => {
    const d = Number((x as WeekSlot)?.d); const t = String((x as WeekSlot)?.t || '');
    if (!(d >= 1 && d <= 7) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(t)) return [];
    const k = `${d}-${t}`; if (seen.has(k)) return []; seen.add(k);
    return [{ d, t }];
  }).sort((a, b) => a.d - b.d || a.t.localeCompare(b.t)).slice(0, 60);
};

// YouTube Shorts / відео: дістаємо id з посилання
export function ytId(url: string): string | null {
  const m = String(url).match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

// Зсув часового поясу (хвилини) у момент ts
function offsetMin(tz: string, ts: number) {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(ts));
  const g = (k: string) => Number(p.find((x) => x.type === k)?.value);
  return (Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute')) - Math.floor(ts / 60000) * 60000) / 60000;
}
// Місцевий час учителя → UTC
export function zonedToUtc(y: number, m: number, d: number, hh: number, mm: number, tz: string) {
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  const off = offsetMin(tz, guess);
  const t = guess - off * 60000;
  const off2 = offsetMin(tz, t);
  return off2 === off ? t : guess - off2 * 60000;
}

// Вільні слоти на найближчі days днів (від завтра, щоб учитель встиг підготуватися)
export function freeSlots(slots: WeekSlot[], tz: string, busy: { start: number; end: number }[], dur = 30, days = 14, now = Date.now()) {
  const out: number[] = [];
  const zone = tz || 'Europe/Kyiv';
  const minStart = now + 12 * 3600 * 1000;
  for (let k = 0; k <= days; k++) {
    const base = new Date(now + k * 86400000);
    const p = new Intl.DateTimeFormat('en-US', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(base);
    const y = Number(p.find((x) => x.type === 'year')?.value), mo = Number(p.find((x) => x.type === 'month')?.value), dd = Number(p.find((x) => x.type === 'day')?.value);
    const wd = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(String(p.find((x) => x.type === 'weekday')?.value)) + 1;
    for (const s of slots) {
      if (s.d !== wd) continue;
      const [hh, mm] = s.t.split(':').map(Number);
      const at = zonedToUtc(y, mo, dd, hh, mm, zone);
      if (at < minStart) continue;
      if (busy.some((b) => at < b.end && at + dur * 60000 > b.start)) continue;
      if (!out.includes(at)) out.push(at);
    }
  }
  return out.sort((a, b) => a - b);
}
