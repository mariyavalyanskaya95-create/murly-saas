// Картинки таблиці неправильних дієслів для Google Картинок: сторінка /irregular-verbs, JSON-LD і image-sitemap.xml
import { VERBS } from '@/lib/irregular-verbs';

export type VerbImg = { src: string; w: number; h: number; title: string; alt: string; cap: string };

const BASE = { uk: '/img/irregular-verbs/tablytsia-nepravylnykh-diiesliv', ru: '/img/irregular-verbs/tablitsa-nepravilnykh-glagolov' };

// ті самі 5 сторінок, що й у плакаті /irregular-verbs/poster?pages=3
function ranges() {
  const v = [...VERBS].sort((a, b) => a.base.localeCompare(b.base));
  const n = Math.ceil(VERBS.length / 46);
  const per = Math.ceil(v.length / n);
  return Array.from({ length: n }, (_, i) => v.slice(i * per, (i + 1) * per)).map((c) => [c[0].base, c[c.length - 1].base] as const);
}

export function verbImages(lang: string): VerbImg[] {
  const ru = lang === 'ru';
  const base = ru ? BASE.ru : BASE.uk;
  const r = ranges();
  const pages = r.map(([a, b], i) => ({
    src: `${base}-${i + 1}.webp`, w: 1200, h: 1959, cap: `${i + 1}/${r.length}: ${a} – ${b}`,
    title: ru ? `Таблица неправильных глаголов ${i + 1}/${r.length}: ${a} – ${b}` : `Таблиця неправильних дієслів ${i + 1}/${r.length}: ${a} – ${b}`,
    alt: ru
      ? `Таблица неправильных глаголов английского языка с переводом, часть ${i + 1} из ${r.length}: три формы V1, V2, V3 от ${a} до ${b}`
      : `Таблиця неправильних дієслів англійської мови з перекладом, частина ${i + 1} з ${r.length}: три форми V1, V2, V3 від ${a} до ${b}`,
  }));
  const poster: VerbImg = {
    src: `${base}-plakat.webp`, w: 1600, h: 1765, cap: ru ? 'Плакат на 1 листе' : 'Плакат на 1 аркуші',
    title: ru ? 'Плакат неправильных глаголов на одном листе' : 'Плакат неправильних дієслів на одному аркуші',
    alt: ru ? 'Плакат: основные неправильные глаголы английского языка с переводом на одном листе A4' : 'Плакат: основні неправильні дієслова англійської мови з перекладом на одному аркуші A4',
  };
  return [poster, ...pages];
}

export const verbOgImage = (lang: string) => (lang === 'ru' ? BASE.ru : BASE.uk) + '-plakat.jpg';
