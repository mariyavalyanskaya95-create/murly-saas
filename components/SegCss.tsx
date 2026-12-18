'use client';
import { usePathname } from 'next/navigation';

// Стилі розділу сайту: кожна сторінка вантажить ядро (globals.css) і лише свій файл з public/css.
// Файли й таблицю генерує scripts/css-split/run.sh зі styles/site.css (не редагувати вручну).
const MAP: Record<string, string> = {
  "about": "about.2553d7b8.css",
  "activities": "activities.d3ce759a.css",
  "baby-english": "baby-english.2895083a.css",
  "blog": "blog.e54eb1e6.css",
  "bonus": "bonus.096582fc.css",
  "books": "books.84da5cb3.css",
  "cartoons": "cartoons.f2b1745c.css",
  "challenge": "challenge.66d88b51.css",
  "cheatsheets": "cheatsheets.20d30254.css",
  "contact": "contact.f1b1e83c.css",
  "crosswords": "crosswords.addb6c28.css",
  "feed": "feed.67dd9b3e.css",
  "for-parents": "for-parents.5e230714.css",
  "for-teachers": "for-teachers.af28ae37.css",
  "game-lessons": "game-lessons.19dd10fd.css",
  "games": "games.c5f32471.css",
  "get": "get.21b00b1f.css",
  "grammar-book": "grammar-book.151cb4a2.css",
  "grammar": "grammar.d2f5c11d.css",
  "heroes": "heroes.9f217a3e.css",
  "irregular-verbs": "irregular-verbs.98e36536.css",
  "join": "join.ba5b7f51.css",
  "learn": "learn.4d94d1b9.css",
  "legal": "legal.58573748.css",
  "lessons": "lessons.8b44d2a4.css",
  "level-test": "level-test.0cc2b3b1.css",
  "nmt": "nmt.d54628ff.css",
  "p": "p.bc90aa33.css",
  "play": "play.8c206213.css",
  "practice": "practice.6f258da2.css",
  "pricing": "pricing.82670b04.css",
  "print": "print.cf9586e8.css",
  "quiz": "quiz.a6d3cb1d.css",
  "result": "result.6a921179.css",
  "root": "root.a5875730.css",
  "series": "series.ee441350.css",
  "sheet": "sheet.e8e14d41.css",
  "shop": "shop.92d3864b.css",
  "shorts": "shorts.7267e327.css",
  "sign-in": "sign-in.e77ee464.css",
  "sign-up": "sign-up.da45b0b8.css",
  "songs": "songs.be8cc2a8.css",
  "stories": "stories.82002078.css",
  "student": "student.74ab29ab.css",
  "t": "t.80f60bd0.css",
  "teach": "teach.ffd1bfe6.css",
  "teacher": "teacher.b66308f6.css",
  "teachers": "teachers.cdfbf5fc.css",
  "thanks": "thanks.e53254bc.css",
  "tongue-twisters": "tongue-twisters.7d5323d2.css",
  "welcome": "welcome.69ee6f6c.css",
  "word-search": "word-search.50def141.css",
  "worlds": "worlds.75a135f6.css"
};

export default function SegCss() {
  const seg = (usePathname() || '/').split('/')[1] || 'root';
  const f = MAP[seg];
  if (!f) return null;
  // precedence: React піднімає стиль у <head> і чекає на нього, тож без «стрибка» верстки
  return <link {...({ rel: 'stylesheet', href: `/css/${f}`, precedence: 'seg' } as React.LinkHTMLAttributes<HTMLLinkElement>)} />;
}
