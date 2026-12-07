// Домашка учня його мовою: інструкції, питання й тексти беремо зі словника уроків,
// а все, з чим звіряється відповідь (варіанти, ключі, пропуски), лишаємо як є, щоб перевірка не зламалась.
import { localizeLesson } from './lessons';
import type { Lang } from '../i18n';

const KEEP = new Set(['answers', 'a', 'options', 'en', 'url', 'audioUrl', 'kit', 'id', 'type', 't']);

function restore(o: unknown, l: unknown): unknown {
  if (Array.isArray(o)) return o.map((x, i) => restore(x, Array.isArray(l) ? l[i] : x));
  if (o && typeof o === 'object') {
    const oo = o as Record<string, unknown>;
    if (oo.t === 'gap' || oo.t === 'choice') return o;
    const ll = (l && typeof l === 'object' ? l : {}) as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(oo)) out[k] = KEEP.has(k) ? oo[k] : restore(oo[k], ll[k]);
    return out;
  }
  return typeof l === typeof o ? l : o;
}

export function localizeHw<T>(data: T, lang: string): T {
  if ((lang !== 'ru' && lang !== 'en') || data == null || typeof data !== 'object') return data;
  return restore(data, localizeLesson(data as unknown as object, lang as Lang)) as T;
}
export function localizeHwText(s: string | undefined, lang: string): string | undefined {
  if (!s || (lang !== 'ru' && lang !== 'en')) return s;
  return localizeHw({ v: s }, lang).v;
}
