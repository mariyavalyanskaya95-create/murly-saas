// Мова на сервері: з cookie
import { cookies, headers, type UnsafeUnwrappedCookies, type UnsafeUnwrappedHeaders } from 'next/headers';
import { DEFAULT_LANG, LANG_COOKIE, isLang, pick, type Lang, type T } from './i18n';

export function getLang(): Lang {
  // ?lang=ru в адресі (для пошуковиків) має перевагу над cookie
  const q = (/* @next-codemod-ignore синхронний доступ працює в Next 15; перед Next 16 перевести на await */
  headers() as unknown as UnsafeUnwrappedHeaders).get('x-lang');
  if (isLang(q)) return q;
  const v = (/* @next-codemod-ignore синхронний доступ працює в Next 15; перед Next 16 перевести на await */
  cookies() as unknown as UnsafeUnwrappedCookies).get(LANG_COOKIE)?.value;
  if (isLang(v)) return v;
  // Мову ще не обирали: сайт український, тож за замовчуванням українська.
  // Російську чи англійську людина вмикає сама перемикачем (запам'ятовуємо в cookie).
  return DEFAULT_LANG;
}
// Зручно в серверних компонентах: const t = tr(); t({ uk, ru, en })
export function tr() {
  const lang = getLang();
  return Object.assign((x: T) => pick(x, lang), { lang });
}
