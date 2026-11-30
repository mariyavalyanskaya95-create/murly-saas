// Обрізаємо задовгі title і description, щоб Google не різав їх сам посеред слова.
import type { Metadata } from 'next';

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

export function fitMeta(m: Metadata): Metadata {
  const out = { ...m };
  const t = out.title as unknown;
  if (typeof t === 'string') out.title = fitTitle(t);
  else if (t && typeof t === 'object' && typeof (t as { absolute?: unknown }).absolute === 'string') out.title = { absolute: fitTitle((t as { absolute: string }).absolute) };
  if (typeof out.description === 'string') out.description = fitDesc(out.description);
  return out;
}
