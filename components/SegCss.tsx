'use client';
import { usePathname } from 'next/navigation';

// Стилі розділу сайту: кожна сторінка вантажить ядро (globals.css) і лише свій файл з public/css.
// Файли й таблицю генерує scripts/css-split/run.sh зі styles/site.css (не редагувати вручну).
const MAP: Record<string, string> = {
  "about": "about.f460f8cf.css",
  "activities": "activities.d3ce759a.css",
  "baby-english": "baby-english.d2435a25.css",
  "blog": "blog.e54eb1e6.css",
  "bonus": "bonus.a8e1f1c2.css",
  "books": "books.a2f9b951.css",
  "cartoons": "cartoons.e009de97.css",
  "challenge": "challenge.66d88b51.css",
  "cheatsheets": "cheatsheets.20d30254.css",
  "christmas": "christmas.58f3e99e.css",
  "contact": "contact.0e0b549e.css",
  "crosswords": "crosswords.89dd8e82.css",
  "feed": "feed.67dd9b3e.css",
  "for-parents": "for-parents.06af193d.css",
  "for-teachers": "for-teachers.98b11cac.css",
  "game-lessons": "game-lessons.19dd10fd.css",
  "games": "games.0dac6626.css",
  "get": "get.2549959c.css",
  "grammar-book": "grammar-book.f6659577.css",
  "grammar": "grammar.9c1b1259.css",
  "h": "h.9d40fe65.css",
  "heroes": "heroes.fb415757.css",
  "irregular-verbs": "irregular-verbs.9a4028db.css",
  "join": "join.bc971df9.css",
  "learn": "learn.3aaedfd2.css",
  "legal": "legal.58573748.css",
  "lessons": "lessons.de4be3c0.css",
  "level-test": "level-test.26416c54.css",
  "nmt": "nmt.3a447e13.css",
  "p": "p.bc90aa33.css",
  "play": "play.c13c677d.css",
  "practice": "practice.0a1d3780.css",
  "pricing": "pricing.fdf0949c.css",
  "print": "print.010e36aa.css",
  "quiz": "quiz.a6d3cb1d.css",
  "read": "read.76f10dd4.css",
  "result": "result.6a921179.css",
  "root": "root.78b67429.css",
  "series": "series.232c9914.css",
  "sheet": "sheet.2b037664.css",
  "shop": "shop.8391fbe2.css",
  "shorts": "shorts.7267e327.css",
  "sign-in": "sign-in.4e79ddfe.css",
  "sign-up": "sign-up.ca249070.css",
  "songs": "songs.0cf00aa0.css",
  "stories": "stories.85d81627.css",
  "student": "student.fd7b7dd2.css",
  "t": "t.80f60bd0.css",
  "teach": "teach.ffd1bfe6.css",
  "teacher": "teacher.618037c4.css",
  "teachers": "teachers.cdfbf5fc.css",
  "thanks": "thanks.e53254bc.css",
  "tongue-twisters": "tongue-twisters.1eec5db4.css",
  "welcome": "welcome.3222b61e.css",
  "word-search": "word-search.cabe65ae.css",
  "worlds": "worlds.75a135f6.css"
};

export default function SegCss() {
  const seg = (usePathname() || '/').split('/')[1] || 'root';
  const f = MAP[seg];
  if (!f) return null;
  // precedence: React піднімає стиль у <head> і чекає на нього, тож без «стрибка» верстки
  return <link {...({ rel: 'stylesheet', href: `/css/${f}`, precedence: 'seg' } as React.LinkHTMLAttributes<HTMLLinkElement>)} />;
}
