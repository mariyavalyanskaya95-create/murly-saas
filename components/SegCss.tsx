'use client';
import { usePathname } from 'next/navigation';

// Стилі розділу сайту: кожна сторінка вантажить ядро (globals.css) і лише свій файл з public/css.
// Файли й таблицю генерує scripts/css-split/run.sh зі styles/site.css (не редагувати вручну).
const MAP: Record<string, string> = {
  "about": "about.2553d7b8.css",
  "activities": "activities.fc3a5ddc.css",
  "baby-english": "baby-english.2895083a.css",
  "blog": "blog.f969fa1b.css",
  "bonus": "bonus.72a5c93e.css",
  "books": "books.987cea03.css",
  "cartoons": "cartoons.f2b1745c.css",
  "challenge": "challenge.153ac759.css",
  "cheatsheets": "cheatsheets.20d30254.css",
  "contact": "contact.f1b1e83c.css",
  "crosswords": "crosswords.539fee84.css",
  "feed": "feed.1e125473.css",
  "for-parents": "for-parents.5e230714.css",
  "for-teachers": "for-teachers.af28ae37.css",
  "game-lessons": "game-lessons.19dd10fd.css",
  "games": "games.c5f32471.css",
  "get": "get.082d2c72.css",
  "grammar-book": "grammar-book.a868cb5b.css",
  "grammar": "grammar.4bd2f147.css",
  "heroes": "heroes.82241784.css",
  "irregular-verbs": "irregular-verbs.9e75296e.css",
  "join": "join.ba5b7f51.css",
  "learn": "learn.080023cd.css",
  "legal": "legal.58573748.css",
  "lessons": "lessons.4a54bff1.css",
  "level-test": "level-test.089334d9.css",
  "nmt": "nmt.50c2c884.css",
  "p": "p.9f337003.css",
  "play": "play.c8b1d65a.css",
  "practice": "practice.8e270a55.css",
  "pricing": "pricing.205898f0.css",
  "print": "print.ba4f2ba6.css",
  "quiz": "quiz.a6d3cb1d.css",
  "result": "result.6a921179.css",
  "root": "root.d9bbcee1.css",
  "series": "series.033f0d76.css",
  "sheet": "sheet.54706bec.css",
  "shop": "shop.b014eb2d.css",
  "shorts": "shorts.6abeaad9.css",
  "sign-in": "sign-in.4f58defe.css",
  "sign-up": "sign-up.428e0b4b.css",
  "songs": "songs.4092665b.css",
  "stories": "stories.4d25de60.css",
  "student": "student.b6a52c18.css",
  "t": "t.b16878e0.css",
  "teach": "teach.c4f256c2.css",
  "teacher": "teacher.5c529678.css",
  "teachers": "teachers.e9f13f98.css",
  "thanks": "thanks.b7e8cfeb.css",
  "tongue-twisters": "tongue-twisters.45a80d7b.css",
  "welcome": "welcome.69ee6f6c.css",
  "worlds": "worlds.75a135f6.css"
};

export default function SegCss() {
  const seg = (usePathname() || '/').split('/')[1] || 'root';
  const f = MAP[seg];
  if (!f) return null;
  // precedence: React піднімає стиль у <head> і чекає на нього, тож без «стрибка» верстки
  return <link {...({ rel: 'stylesheet', href: `/css/${f}`, precedence: 'seg' } as React.LinkHTMLAttributes<HTMLLinkElement>)} />;
}
