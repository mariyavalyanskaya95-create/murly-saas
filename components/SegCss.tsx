'use client';
import { usePathname } from 'next/navigation';

// Стилі розділу сайту: кожна сторінка вантажить ядро (globals.css) і лише свій файл з public/css.
// Файли й таблицю генерує scripts/css-split/run.sh зі styles/site.css (не редагувати вручну).
const MAP: Record<string, string> = {
  "about": "about.43ffa5a6.css",
  "activities": "activities.9aa4fb44.css",
  "baby-english": "baby-english.a5e88efc.css",
  "blog": "blog.86b7a24a.css",
  "bonus": "bonus.1d1a9fee.css",
  "books": "books.2da74125.css",
  "cartoons": "cartoons.ec96d8b8.css",
  "challenge": "challenge.f74724ec.css",
  "cheatsheets": "cheatsheets.fca07811.css",
  "christmas": "christmas.6a69a78a.css",
  "contact": "contact.1fb203a4.css",
  "crosswords": "crosswords.94a90a39.css",
  "feed": "feed.67dd9b3e.css",
  "for-parents": "for-parents.a6824d75.css",
  "for-teachers": "for-teachers.dac89d91.css",
  "game-lessons": "game-lessons.977b4102.css",
  "games": "games.cfed037e.css",
  "get": "get.423f990a.css",
  "grammar-book": "grammar-book.adcc4632.css",
  "grammar": "grammar.d7f4aea2.css",
  "h": "h.9d40fe65.css",
  "heroes": "heroes.fa996a45.css",
  "irregular-verbs": "irregular-verbs.ab7c54c4.css",
  "join": "join.bc971df9.css",
  "learn": "learn.9f8c4be6.css",
  "legal": "legal.52620321.css",
  "lessons": "lessons.b6654d39.css",
  "level-test": "level-test.4d0b45a7.css",
  "nmt-pult": "nmt-pult.0d0c367c.css",
  "nmt": "nmt.cfb6d746.css",
  "p": "p.bc90aa33.css",
  "play": "play.b8ee91ed.css",
  "practice": "practice.e93dd8f0.css",
  "pricing": "pricing.f2d77453.css",
  "print": "print.b0a46b43.css",
  "quiz": "quiz.a6d3cb1d.css",
  "read": "read.0f6a56e2.css",
  "result": "result.6a921179.css",
  "root": "root.78b67429.css",
  "series": "series.797e43e3.css",
  "sheet": "sheet.1e7697ce.css",
  "shop": "shop.4ab24712.css",
  "shorts": "shorts.01e52735.css",
  "sign-in": "sign-in.4e79ddfe.css",
  "sign-up": "sign-up.ca249070.css",
  "songs": "songs.a7fb75e8.css",
  "stories": "stories.a1b6131b.css",
  "student": "student.6ff17831.css",
  "t": "t.7d8a0f96.css",
  "teach": "teach.ffd1bfe6.css",
  "teacher": "teacher.58fc064a.css",
  "teachers": "teachers.282101fc.css",
  "thanks": "thanks.738d509c.css",
  "tongue-twisters": "tongue-twisters.6fa07d07.css",
  "welcome": "welcome.3222b61e.css",
  "word-search": "word-search.4c7b276e.css",
  "worlds": "worlds.84b32266.css"
};

export default function SegCss() {
  const seg = (usePathname() || '/').split('/')[1] || 'root';
  const f = MAP[seg];
  if (!f) return null;
  // precedence: React піднімає стиль у <head> і чекає на нього, тож без «стрибка» верстки
  return <link {...({ rel: 'stylesheet', href: `/css/${f}`, precedence: 'seg' } as React.LinkHTMLAttributes<HTMLLinkElement>)} />;
}
