// Стрічка «Знайди вчителя»: пости вчителів (фото, відео, Reels/TikTok/Shorts) і запити «шукаю вчителя»
import { db, dbReady } from './db';
import { ytId } from './trial';

export type FeedAuthor = { slug?: string; name: string; photo?: string; levels: string[]; ages: string[]; trial?: 'free' | 'paid'; trialPrice?: number | null; price?: number | null };
export type FeedPost = {
  id: string; kind: 'teacher' | 'seek'; media: 'photo' | 'video' | 'embed' | 'none';
  url?: string; poster?: string; provider?: 'youtube' | 'instagram' | 'tiktok'; embedId?: string;
  caption: string; levels: string[]; ages: string[]; forChild: boolean; childAge?: string; budget?: number | null;
  likes: number; createdAt: string; author: FeedAuthor; mine?: boolean;
};

// Посилання на ролик → провайдер і id (тільки YouTube, Instagram, TikTok)
export function parseEmbed(u: string): { provider: 'youtube' | 'instagram' | 'tiktok'; id: string } | null {
  const s = u.trim();
  const yt = ytId(s);
  if (yt) return { provider: 'youtube', id: yt };
  const ig = s.match(/^https?:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(?:reel|reels|p|tv)\/([\w-]{5,40})/i);
  if (ig) return { provider: 'instagram', id: ig[1] };
  const tt = s.match(/^https?:\/\/(?:www\.|m\.)?tiktok\.com\/@[\w.-]+\/video\/(\d{8,25})/i);
  if (tt) return { provider: 'tiktok', id: tt[1] };
  return null;
}

export function embedSrc(p: FeedPost) {
  if (p.provider === 'youtube') return `https://www.youtube-nocookie.com/embed/${p.embedId}?autoplay=1&mute=1&playsinline=1&rel=0&loop=1&playlist=${p.embedId}`;
  if (p.provider === 'instagram') return `https://www.instagram.com/reel/${p.embedId}/embed/`;
  if (p.provider === 'tiktok') return `https://www.tiktok.com/player/v1/${p.embedId}?autoplay=1&muted=1&loop=1&rel=0`;
  return '';
}

// У запитах «шукаю вчителя» прибираємо контакти: телефони, @ніки, посилання, пошту
export function stripContacts(s: string) {
  return s
    .replace(/https?:\/\/\S+|www\.\S+/gi, '…')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '…')
    .replace(/@[A-Za-z0-9_]{3,}/g, '…')
    .replace(/(?:\+?\d[\s()-]*){9,}/g, '…');
}

type Row = Record<string, unknown>;
const authorOf = (r?: Row): FeedAuthor => r ? ({
  slug: String(r.slug), name: String(r.name || ''), photo: r.photo ? String(r.photo) : undefined,
  levels: (r.levels as string[]) || [], ages: (r.ages as string[]) || [],
  trial: r.trial === 'paid' ? 'paid' : 'free', trialPrice: r.trial_price == null ? null : Number(r.trial_price),
  price: r.price == null ? null : Number(r.price),
}) : { name: '', levels: [], ages: [] };

export function postOf(r: Row, prof?: Row, me?: string | null): FeedPost {
  const kind = r.kind === 'seek' ? 'seek' : 'teacher';
  return {
    id: String(r.id), kind, media: (r.media_type as FeedPost['media']) || 'none',
    url: r.media_url ? String(r.media_url) : undefined, poster: r.poster_url ? String(r.poster_url) : undefined,
    provider: (r.embed_provider as FeedPost['provider']) || undefined, embedId: r.embed_id ? String(r.embed_id) : undefined,
    caption: String(r.caption || ''), levels: (r.levels as string[]) || [], ages: (r.ages as string[]) || [],
    forChild: Boolean(r.for_child), childAge: r.child_age ? String(r.child_age) : undefined, budget: r.budget == null ? null : Number(r.budget),
    likes: Number(r.likes) || 0, createdAt: String(r.created_at),
    author: kind === 'teacher' ? authorOf(prof) : { name: String(r.author_name || ''), levels: [], ages: [] },
    mine: me ? String(r.author_id) === me : undefined,
  };
}

// Перша сторінка стрічки: свіжі пости + Shorts зі сторінок учителів, перемішані «по колу»
export async function loadFeed(opts: { kind?: 'teacher' | 'seek' | ''; before?: string; me?: string | null; limit?: number } = {}): Promise<FeedPost[]> {
  if (!dbReady()) return [];
  const lim = Math.min(opts.limit || 24, 50);
  const f = [`status=eq.live`, opts.kind ? `kind=eq.${opts.kind}` : '', opts.before ? `created_at=lt.${encodeURIComponent(opts.before)}` : ''].filter(Boolean).join('&');
  const rows = await db.query(`feed_posts?${f}&order=created_at.desc&limit=${lim}&select=*`).catch(() => []);
  const ids = [...new Set(rows.filter((r) => r.kind === 'teacher').map((r) => String(r.author_id)))];
  const profs = ids.length ? await db.query(`teacher_profiles?teacher_id=in.(${ids.map((x) => `"${x}"`).join(',')})&is_on=is.true&select=*`).catch(() => []) : [];
  const by = new Map(profs.map((p) => [String(p.teacher_id), p]));
  const posts = rows
    .filter((r) => r.kind === 'seek' || by.has(String(r.author_id)))
    .map((r) => postOf(r, by.get(String(r.author_id)), opts.me));

  // Shorts учителів, яких ще немає в стрічці постами (тільки на першій сторінці)
  if (!opts.before && opts.kind !== 'seek') {
    const tp = await db.query('teacher_profiles?is_on=is.true&select=*&order=updated_at.desc&limit=100').catch(() => []);
    const have = new Set(posts.filter((p) => p.provider === 'youtube').map((p) => p.embedId));
    const extra: FeedPost[] = [];
    for (let k = 0; k < 6; k++) {
      for (const t of tp) {
        const id = ((t.shorts as string[]) || []).map(ytId).filter(Boolean)[k] as string | undefined;
        if (!id || have.has(id) || !String(t.name || '').trim()) continue;
        have.add(id);
        extra.push({ id: `yt-${id}`, kind: 'teacher', media: 'embed', provider: 'youtube', embedId: id, caption: '', levels: [], ages: [], forChild: false, likes: 0, createdAt: String(t.updated_at || ''), author: authorOf(t) });
      }
    }
    // вплітаємо: після кожних двох постів один Shorts
    const out: FeedPost[] = [];
    let e = 0;
    posts.forEach((p, i) => { out.push(p); if (i % 2 === 1 && extra[e]) out.push(extra[e++]); });
    while (extra[e] && out.length < lim + 12) out.push(extra[e++]);
    return out;
  }
  return posts;
}
