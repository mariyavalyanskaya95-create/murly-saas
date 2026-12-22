// SEO: адреси мовних версій. Українська без параметра, російська й англійська з ?lang=ru / ?lang=en.
import { headers, type UnsafeUnwrappedHeaders } from 'next/headers';
import type { Metadata } from 'next';
import { getLang } from './i18n-server';

export const SITE_URL = 'https://murly.com.ua';
export const withLang = (path: string, lang: string) => (lang === 'uk' ? path : `${path}${path.includes('?') ? '&' : '?'}lang=${lang}`);

// canonical для поточної мови + hreflang для uk і ru (англійські копії ?lang=en не індексуємо)
export function alt(path?: string): Metadata['alternates'] {
  const p = path ?? ((/* @next-codemod-ignore синхронний доступ працює в Next 15; перед Next 16 перевести на await */
  headers() as unknown as UnsafeUnwrappedHeaders).get('x-path') || '/');
  const lang = getLang();
  return {
    canonical: withLang(p, lang),
    languages: { 'uk-UA': withLang(p, 'uk'), 'ru-UA': withLang(p, 'ru'), 'x-default': p },
  };
}

// Сторінки кабінетів і службові: не індексуємо
export const PRIVATE_PREFIXES = ['/teacher', '/student', '/dashboard', '/api', '/p/', '/join', '/sign-in', '/sign-up', '/login', '/r/', '/play/g/', '/welcome'];

// Повна адреса сторінки поточною мовою (для JSON-LD)
export const absUrl = (path: string, lang: string = getLang()) => `${SITE_URL}${withLang(path, lang)}`;

// Наші соцмережі: для розмітки (sameAs) і підвалу
export const SOCIALS = [
  { name: 'Instagram', url: 'https://www.instagram.com/murly.com.ua/' },
  { name: 'Threads', url: 'https://www.threads.com/@murly.com.ua' },
  { name: 'Facebook', url: 'https://www.facebook.com/murly.com.ua' },
];
