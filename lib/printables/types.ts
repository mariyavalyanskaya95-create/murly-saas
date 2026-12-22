// Матеріали для друку (міні-продукти). Інструкції українською й російською, англійський контент англійською.
export type L2 = { uk: string; ru: string };
export type Block =
  | { h: L2 | string }                               // підзаголовок
  | { p: L2 | string }                               // абзац
  | { list: (L2 | string)[] }                        // маркований список
  | { check: (L2 | string)[] }                       // чек-лист з квадратиками для галочок
  | { table: { head: (L2 | string)[]; rows: (L2 | string)[][] } }
  | { cards: { front: string; back: L2 | string }[] } // картки для вирізання (лицьова англ., зворот переклад/пояснення)
  | { tasks: { title: L2 | string; items: string[]; keys?: string[] } } // вправа: пункти з ___ для відповіді; keys: власні ключі
  | { answers: { title: L2 | string; items: (L2 | string)[]; auto?: true } } // ключі (друкуються в кінці, окремо); auto: зібрані з keys
  | { lines: number }                                 // порожні рядки для письма
  | { tip: L2 | string }                              // рамка-порада
  | { pagebreak: true };
export type PrintDoc = { id: string; title: L2; subtitle?: L2; level?: string; blocks: Block[] };

// Пункт вправи «Я люблю чай. / Я люблю чай по-русски.»: показуємо лише мову читача
const CYR = /[а-яіїєґё]/i;
export function sideOf(raw: string, lang: 'uk' | 'ru'): string {
  const m = raw.match(/^(\s*\d+[.)]\s*)?([^/_()]+?) \/ ([^/_():]+?)(:.*)?$/);
  if (!m || !CYR.test(m[2]) || !CYR.test(m[3]) || /[a-z]{2}/i.test(m[2] + m[3])) return raw;
  return `${m[1] || ''}${lang === 'ru' ? m[3] : m[2]}${m[4] || ''}`;
}
