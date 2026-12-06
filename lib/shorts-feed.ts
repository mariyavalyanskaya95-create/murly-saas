// Стрічка коротких уроків від учителів (YouTube Shorts з публічних сторінок) і каталог учителів
import { db, dbReady } from './db';
import { ytId } from './trial';

export type FeedTeacher = { slug: string; name: string; photo?: string; levels: string[]; ages: string[]; trial: 'free' | 'paid'; trialPrice?: number | null; price?: number | null; about?: string; shorts: number };
export type FeedItem = { id: string; title: string; teacher: FeedTeacher };

type Row = Record<string, unknown>;
const teacherOf = (r: Row): FeedTeacher => ({
  slug: String(r.slug), name: String(r.name || ''), photo: r.photo ? String(r.photo) : undefined,
  levels: (r.levels as string[]) || [], ages: (r.ages as string[]) || [],
  trial: r.trial === 'paid' ? 'paid' : 'free', trialPrice: r.trial_price == null ? null : Number(r.trial_price),
  price: r.price == null ? null : Number(r.price), about: r.about ? String(r.about).slice(0, 220) : undefined,
  shorts: Array.isArray(r.shorts) ? (r.shorts as string[]).filter((x) => ytId(x)).length : 0,
});

export async function publicTeachers(): Promise<{ row: Row; t: FeedTeacher }[]> {
  if (!dbReady()) return [];
  const rows = await db.query('teacher_profiles?is_on=is.true&select=*&order=updated_at.desc&limit=300').catch(() => []);
  // без імені й без жодного вільного часу сторінка порожня, у каталог її не беремо
  return rows.filter((r) => String(r.name || '').trim() && ((Array.isArray(r.slots) && r.slots.length > 0) || (Array.isArray(r.shorts) && r.shorts.length > 0))).map((row) => ({ row, t: teacherOf(row) }));
}

// Назва ролика через oEmbed YouTube (без ключа), кеш на добу
async function title(id: string): Promise<string> {
  try {
    const r = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/shorts/${id}`)}&format=json`, { next: { revalidate: 86400 } });
    if (!r.ok) return '';
    const j = await r.json();
    return String(j.title || '').slice(0, 140);
  } catch { return ''; }
}

// Перемішуємо учителів «по колу», щоб в одного не йшло десять роликів поспіль
export async function shortsFeed(limit = 80): Promise<FeedItem[]> {
  const list = (await publicTeachers()).map(({ row, t }) => ({ t, ids: [...new Set(((row.shorts as string[]) || []).map(ytId).filter(Boolean) as string[])] })).filter((x) => x.ids.length);
  const out: { id: string; t: FeedTeacher }[] = [];
  for (let k = 0; out.length < limit && list.some((x) => x.ids[k]); k++) {
    for (const x of list) if (x.ids[k] && out.length < limit) out.push({ id: x.ids[k], t: x.t });
  }
  const titles = await Promise.all(out.map((x) => title(x.id)));
  return out.map((x, i) => ({ id: x.id, title: titles[i], teacher: x.t }));
}
