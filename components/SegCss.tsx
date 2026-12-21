'use client';
import { usePathname } from 'next/navigation';

// Стилі розділу сайту: кожна сторінка вантажить ядро (globals.css) і лише свій файл з public/css.
// Файли й таблицю генерує scripts/css-split/run.sh зі styles/site.css (не редагувати вручну).
const MAP: Record<string, string> = {
  "about": "about.2553d7b8.css",
  "activities": "activities.d3ce759a.css",
  "baby-english": "baby-english.2895083a.css",
  "blog": "blog.e54eb1e6.css",
  "bonus": "bonus.2c3dec36.css",
  "books": "books.4c069a62.css",
  "cartoons": "cartoons.f2b1745c.css",
  "challenge": "challenge.66d88b51.css",
  "cheatsheets": "cheatsheets.20d30254.css",
  "christmas": "christmas.d9a2fd3b.css",
  "contact": "contact.f1b1e83c.css",
  "crosswords": "crosswords.12cb7742.css",
  "feed": "feed.67dd9b3e.css",
  "for-parents": "for-parents.5e230714.css",
  "for-teachers": "for-teachers.2ee27baa.css",
  "game-lessons": "game-lessons.19dd10fd.css",
  "games": "games.c5f32471.css",
  "get": "get.21b00b1f.css",
  "grammar-book": "grammar-book.45c09a0e.css",
  "grammar": "grammar.81c325df.css",
  "heroes": "heroes.a0458d72.css",
  "irregular-verbs": "irregular-verbs.af419813.css",
  "join": "join.ba5b7f51.css",
  "learn": "learn.f265004e.css",
  "legal": "legal.58573748.css",
  "lessons": "lessons.d698cb0c.css",
  "level-test": "level-test.b87486ce.css",
  "nmt": "nmt.d54628ff.css",
  "p": "p.bc90aa33.css",
  "play": "play.3426647e.css",
  "practice": "practice.e86b3298.css",
  "pricing": "pricing.82670b04.css",
  "print": "print.cf9586e8.css",
  "quiz": "quiz.a6d3cb1d.css",
  "read": "read.76f10dd4.css",
  "result": "result.6a921179.css",
  "root": "root.78b67429.css",
  "series": "series.ee441350.css",
  "sheet": "sheet.e8e14d41.css",
  "shop": "shop.92d3864b.css",
  "shorts": "shorts.7267e327.css",
  "sign-in": "sign-in.4e79ddfe.css",
  "sign-up": "sign-up.ca249070.css",
  "songs": "songs.be8cc2a8.css",
  "stories": "stories.ede9a97e.css",
  "student": "student.70dbfe49.css",
  "t": "t.80f60bd0.css",
  "teach": "teach.ffd1bfe6.css",
  "teacher": "teacher.2ec22ee6.css",
  "teachers": "teachers.cdfbf5fc.css",
  "thanks": "thanks.e53254bc.css",
  "tongue-twisters": "tongue-twisters.7d5323d2.css",
  "welcome": "welcome.3222b61e.css",
  "word-search": "word-search.e1b7ba98.css",
  "worlds": "worlds.75a135f6.css"
};

export default function SegCss() {
  const seg = (usePathname() || '/').split('/')[1] || 'root';
  const f = MAP[seg];
  if (!f) return null;
  // precedence: React піднімає стиль у <head> і чекає на нього, тож без «стрибка» верстки
  return <link {...({ rel: 'stylesheet', href: `/css/${f}`, precedence: 'seg' } as React.LinkHTMLAttributes<HTMLLinkElement>)} />;
}
