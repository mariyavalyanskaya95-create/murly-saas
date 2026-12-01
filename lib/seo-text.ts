// Обрізаємо задовгі title і description, щоб Google не різав їх сам посеред слова.
import type { Metadata } from 'next';
import { getLang } from './i18n-server';

const BRAND = ' | Murly';
const cut = (s: string, n: number) => {
  if (s.length <= n) return s;
  const part = s.slice(0, n - 1);
  const sp = part.lastIndexOf(' ');
  return `${(sp > n * 0.6 ? part.slice(0, sp) : part).replace(/[\s,.:;(–-]+$/, '')}…`;
};

export function fitTitle(t: string, max = 62) {
  if (t.length <= max) return t;
  const noBrand = t.endsWith(BRAND) ? t.slice(0, -BRAND.length) : t;
  if (noBrand.length <= max) return noBrand;
  // спершу прибираємо хвіст після останньої коми або двокрапки
  const m = noBrand.match(/^(.{20,}?)([,:]) [^,:]+$/);
  if (m && m[1].length <= max) return m[1];
  return cut(noBrand, max);
}

export const fitDesc = (d: string, max = 158) => cut(d.replace(/\s+/g, ' ').trim(), max);

const LOCALE = { uk: 'uk_UA', ru: 'ru_UA', en: 'en_US' } as const;

// Обрізає title/description і додає прев’ю для соцмереж (Telegram, Viber, Facebook) з тим самим заголовком
export function fitMeta(m: Metadata, opts: { image?: string } = {}): Metadata {
  const out = { ...m };
  const t = out.title as unknown;
  let title = '';
  if (typeof t === 'string') { title = fitTitle(t); out.title = title; }
  else if (t && typeof t === 'object' && typeof (t as { absolute?: unknown }).absolute === 'string') { title = fitTitle((t as { absolute: string }).absolute); out.title = { absolute: title }; }
  const description = typeof out.description === 'string' ? fitDesc(out.description) : undefined;
  if (description) out.description = description;
  if (title) {
    const canon = out.alternates?.canonical;
    const url = typeof canon === 'string' ? canon : canon instanceof URL ? canon.toString() : undefined;
    const images = opts.image ? [{ url: opts.image, width: 480, height: 360 }] : undefined;
    out.openGraph = { title, description, type: 'article', siteName: 'Murly', locale: LOCALE[getLang()], ...(url ? { url } : {}), ...(images ? { images } : {}), ...(out.openGraph || {}) };
    out.twitter = { card: images ? 'summary_large_image' : 'summary', title, description, ...(images ? { images: [opts.image!] } : {}), ...(out.twitter || {}) };
  }
  return out;
}
