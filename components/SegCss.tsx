'use client';
import { usePathname } from 'next/navigation';

// Стилі розділу сайту: кожна сторінка вантажить ядро (globals.css) і лише свій файл з public/css.
// Файли й таблицю генерує scripts/css-split/run.sh зі styles/site.css (не редагувати вручну).
const MAP: Record<string, string> = {
  "about": "about.f460f8cf.css",
  "activities": "activities.d3ce759a.css",
  "baby-english": "baby-english.d2435a25.css",
  "blog": "blog.e54eb1e6.css",
  "bonus": "bonus.a377b673.css",
  "books": "books.e15b2453.css",
  "cartoons": "cartoons.f2b1745c.css",
  "challenge": "challenge.66d88b51.css",
  "cheatsheets": "cheatsheets.20d30254.css",
  "christmas": "christmas.58f3e99e.css",
  "contact": "contact.0e0b549e.css",
  "crosswords": "crosswords.76cf3022.css",
  "feed": "feed.67dd9b3e.css",
  "for-parents": "for-parents.06af193d.css",
  "for-teachers": "for-teachers.98b11cac.css",
  "game-lessons": "game-lessons.19dd10fd.css",
  "games": "games.d5458624.css",
  "get": "get.21b00b1f.css",
  "grammar-book": "grammar-book.45c09a0e.css",
  "grammar": "grammar.e6875743.css",
  "h": "h.9d40fe65.css",
  "heroes": "heroes.a0458d72.css",
  "irregular-verbs": "irregular-verbs.48d44d6a.css",
  "join": "join.bc971df9.css",
  "learn": "learn.f265004e.css",
  "legal": "legal.58573748.css",
  "lessons": "lessons.033ae96b.css",
  "level-test": "level-test.b87486ce.css",
  "nmt": "nmt.3a447e13.css",
  "p": "p.bc90aa33.css",
  "play": "play.3426647e.css",
  "practice": "practice.08c7e145.css",
  "pricing": "pricing.fdf0949c.css",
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
  "stories": "stories.f76cc5ce.css",
  "student": "student.70dbfe49.css",
  "t": "t.80f60bd0.css",
  "teach": "teach.ffd1bfe6.css",
  "teacher": "teacher.49bc4d65.css",
  "teachers": "teachers.cdfbf5fc.css",
  "thanks": "thanks.e53254bc.css",
  "tongue-twisters": "tongue-twisters.3e6e200a.css",
  "welcome": "welcome.3222b61e.css",
  "word-search": "word-search.f65c8977.css",
  "worlds": "worlds.75a135f6.css"
};

export default function SegCss() {
  const seg = (usePathname() || '/').split('/')[1] || 'root';
  const f = MAP[seg];
  if (!f) return null;
  // precedence: React піднімає стиль у <head> і чекає на нього, тож без «стрибка» верстки
  return <link {...({ rel: 'stylesheet', href: `/css/${f}`, precedence: 'seg' } as React.LinkHTMLAttributes<HTMLLinkElement>)} />;
}
