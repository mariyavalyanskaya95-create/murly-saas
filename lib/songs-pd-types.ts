// Старі народні пісні, вільні від авторських прав (понад 100 років): повний текст, переклад кожного рядка й розбір.
// Сюди йдуть ЛИШЕ тексти, написані до 1929 року, у традиційній редакції. Сучасні пісні тут не публікуємо.
export type L = { uk: string; ru: string; en: string };
export type PdLine = { en: string; uk: string; ru: string };
export type PdSong = {
  id: string;            // slug, напр. 'jingle-bells'
  title: string;         // 'Jingle Bells'
  year: string;          // рік тексту, напр. '1857'
  author: string;        // автор тексту англійською або 'Traditional'
  level: 'A1' | 'A2' | 'B1';
  group: 'xmas' | 'kids';
  about: L;              // 1-2 речення: про що пісня
  story: L[];            // 2-4 абзаци: історія пісні, цікаві факти
  stanzas: { label: 'verse' | 'chorus'; lines: PdLine[] }[];
  words: { en: string; uk: string; ru: string; note?: L }[]; // 8-14 слів і старих виразів з пояснением
  grammar: L;            // яка граматика в пісні, коротко
  talk: string[];        // 4-6 питань англійською для обговорення
};
