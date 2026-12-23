'use client';
import { usePathname } from 'next/navigation';

// Стилі розділу сайту: кожна сторінка вантажить ядро (globals.css) і лише свій файл з public/css.
// Файли й таблицю генерує scripts/css-split/run.sh зі styles/site.css (не редагувати вручну).
const MAP: Record<string, string> = {
  "about": "about.f460f8cf.css",
  "activities": "activities.d3ce759a.css",
  "baby-english": "baby-english.d2435a25.css",
  "blog": "blog.e54eb1e6.css",
  "bonus": "bonus.c8f14cd4.css",
  "books": "books.3d8bbd2c.css",
  "cartoons": "cartoons.e009de97.css",
  "challenge": "challenge.66d88b51.css",
  "cheatsheets": "cheatsheets.20d30254.css",
  "christmas": "christmas.cc1bf5e2.css",
  "contact": "contact.0e0b549e.css",
  "crosswords": "crosswords.e4329f64.css",
  "feed": "feed.67dd9b3e.css",
  "for-parents": "for-parents.06af193d.css",
  "for-teachers": "for-teachers.f2837add.css",
  "game-lessons": "game-lessons.19dd10fd.css",
  "games": "games.0dac6626.css",
  "get": "get.66eda65a.css",
  "grammar-book": "grammar-book.f6659577.css",
  "grammar": "grammar.0b1c87b3.css",
  "h": "h.9d40fe65.css",
  "heroes": "heroes.fb415757.css",
  "irregular-verbs": "irregular-verbs.70f69b5e.css",
  "join": "join.bc971df9.css",
  "learn": "learn.3aaedfd2.css",
  "legal": "legal.58573748.css",
  "lessons": "lessons.8f5e63c7.css",
  "level-test": "level-test.031c9aaa.css",
  "nmt": "nmt.74dbb6c1.css",
  "p": "p.bc90aa33.css",
  "play": "play.b0d76fd7.css",
  "practice": "practice.bdf26970.css",
  "pricing": "pricing.fdf0949c.css",
  "print": "print.4143e649.css",
  "quiz": "quiz.a6d3cb1d.css",
  "read": "read.76f10dd4.css",
  "result": "result.6a921179.css",
  "root": "root.78b67429.css",
  "series": "series.232c9914.css",
  "sheet": "sheet.7978ff6e.css",
  "shop": "shop.248c7e04.css",
  "shorts": "shorts.7267e327.css",
  "sign-in": "sign-in.4e79ddfe.css",
  "sign-up": "sign-up.ca249070.css",
  "songs": "songs.f8ab94bc.css",
  "stories": "stories.85d81627.css",
  "student": "student.f77a3aa7.css",
  "t": "t.80f60bd0.css",
  "teach": "teach.ffd1bfe6.css",
  "teacher": "teacher.6e2ac8e4.css",
  "teachers": "teachers.cdfbf5fc.css",
  "thanks": "thanks.e53254bc.css",
  "tongue-twisters": "tongue-twisters.1eec5db4.css",
  "welcome": "welcome.3222b61e.css",
  "word-search": "word-search.7948d807.css",
  "worlds": "worlds.75a135f6.css"
};

export default function SegCss() {
  const seg = (usePathname() || '/').split('/')[1] || 'root';
  const f = MAP[seg];
  if (!f) return null;
  // precedence: React піднімає стиль у <head> і чекає на нього, тож без «стрибка» верстки
  return <link {...({ rel: 'stylesheet', href: `/css/${f}`, precedence: 'seg' } as React.LinkHTMLAttributes<HTMLLinkElement>)} />;
}
