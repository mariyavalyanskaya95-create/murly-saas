// Карта сайту: усі публічні сторінки трьома мовами (uk без параметра, ru/en з ?lang=)
import type { MetadataRoute } from 'next';
import { ACTIVITIES } from '@/lib/activities';
import { PRACTICE } from '@/lib/practice';
import { DRILLS } from '@/lib/drills';
import { GRAMMAR } from '@/lib/grammar';
import { PLAN_PAGES } from '@/lib/plan-pages';
import { ALL_STORIES } from '@/lib/stories';
import { MOCKS } from '@/lib/mock';
import { SERIES } from '@/lib/series';
import { SKILLS } from '@/lib/skills';
import { BATCH_1 } from '@/lib/lessons/batch-1';
import { BATCH_2 } from '@/lib/lessons/batch-2';
import { BATCH_3 } from '@/lib/lessons/batch-3';
import { BATCH_4 } from '@/lib/lessons/batch-4';
import { BATCH_5 } from '@/lib/lessons/batch-5';
import { BATCH_6 } from '@/lib/lessons/batch-6';
import { BATCH_7 } from '@/lib/lessons/batch-7';
import { BATCH_8 } from '@/lib/lessons/batch-8';
import { BATCH_9 } from '@/lib/lessons/batch-9';
import { BATCH_10 } from '@/lib/lessons/batch-10';
import { SITE_URL } from '@/lib/seo';
import { BLOG } from '@/lib/blog';
import { GAME_LESSONS } from '@/lib/game-lessons';
import { SONGS } from '@/lib/songs';
import { VERBS } from '@/lib/irregular-verbs';
import { PD_SONGS } from '@/lib/songs-pd';
import { BATCH_11 } from '@/lib/lessons/batch-11';
import { BATCH_12 } from '@/lib/lessons/batch-12';
import { BATCH_13 } from '@/lib/lessons/batch-13';
import { PRODUCTS } from '@/lib/shop';
import { PUBLIC_GAMES } from '@/lib/printables/play-links';
import { QUEST_LIST } from '@/lib/quest-list';
import { QUIZZES } from '@/lib/quizzes';

const STATIC: [string, number][] = [
  ['/', 1], ['/nmt', 0.9], ['/nmt/mock', 0.9], ['/nmt/english', 0.9], ['/irregular-verbs', 0.9], ['/irregular-verbs/games', 0.7], ['/crosswords', 0.7], ['/word-search', 0.8], ['/christmas', 0.9],
  ['/grammar', 0.9], ['/grammar-book', 0.9], ['/grammar-book/beginner/am-is-are', 0.7], ['/grammar-book/beginner/am-is-are-questions', 0.7], ['/grammar-book/beginner/present-continuous', 0.7], ['/grammar-book/beginner/present-continuous-questions', 0.7], ['/grammar-book/beginner/present-simple', 0.7], ['/grammar-book/beginner/present-simple-negative', 0.6], ['/grammar-book/beginner/present-simple-questions', 0.6], ['/grammar-book/beginner/present-continuous-or-simple', 0.6], ['/grammar-book/beginner/have-and-have-got', 0.6], ['/grammar-book/beginner/was-were', 0.6], ['/level-test', 0.9], ['/challenge', 0.7], ['/nmt/calculator', 0.9], ['/irregular-verbs/poster', 0.8], ['/irregular-verbs/print', 0.7], ['/play/stickers', 0.7], ['/play/stop-go', 0.7], ['/play/garden', 0.7], ['/play/city', 0.7], ['/play/town', 0.6], ['/play/island', 0.7], ['/play/quest', 0.7], ['/play/story', 0.5], ['/songs', 0.8], ['/cartoons', 0.8], ['/cheatsheets', 0.8], ['/books', 0.8], ['/heroes', 0.8], ['/heroes/biscuit', 0.7], ['/heroes/mo', 0.7], ['/heroes/pepper', 0.7], ['/heroes/gigi', 0.7], ['/heroes/penny', 0.7], ['/heroes/bolt', 0.7], ['/heroes/jake', 0.7], ['/heroes/clara', 0.7], ['/books/biscuit-14', 0.6], ['/books/biscuit-15', 0.6], ['/books/biscuit-16', 0.6], ['/books/penny-4', 0.6], ['/books/penny-5', 0.6], ['/books/penny-6', 0.6], ['/books/gigi-10', 0.6], ['/books/gigi-11', 0.6], ['/books/gigi-12', 0.6], ['/books/bolt-4', 0.6], ['/books/bolt-5', 0.6], ['/books/bolt-6', 0.6], ['/books/jake-1', 0.6], ['/books/jake-2', 0.6], ['/books/jake-3', 0.6], ['/books/clara-1', 0.6], ['/books/clara-2', 0.6], ['/books/clara-3', 0.6], ['/books/mo-7', 0.6], ['/books/mo-8', 0.6], ['/books/mo-9', 0.6], ['/books/pepper-7', 0.6], ['/books/pepper-8', 0.6], ['/books/pepper-9', 0.6], ['/books/gigi-7', 0.6], ['/books/gigi-8', 0.6], ['/books/gigi-9', 0.6], ['/books/biscuit-11', 0.6], ['/books/biscuit-12', 0.6], ['/books/biscuit-13', 0.6], ['/books/penny-1', 0.6], ['/books/penny-2', 0.6], ['/books/penny-3', 0.6], ['/books/bolt-1', 0.6], ['/books/bolt-2', 0.6], ['/books/bolt-3', 0.6], ['/books/mo-1', 0.6], ['/books/mo-2', 0.6], ['/books/mo-3', 0.6], ['/books/pepper-1', 0.6], ['/books/pepper-2', 0.6], ['/books/pepper-3', 0.6], ['/books/gigi-1', 0.6], ['/books/gigi-2', 0.6], ['/books/gigi-3', 0.6], ['/books/mo-4', 0.6], ['/books/mo-5', 0.6], ['/books/mo-6', 0.6], ['/books/pepper-4', 0.6], ['/books/pepper-5', 0.6], ['/books/pepper-6', 0.6], ['/books/gigi-4', 0.6], ['/books/gigi-5', 0.6], ['/books/gigi-6', 0.6], ['/books/biscuit-8', 0.6], ['/books/biscuit-9', 0.6], ['/books/biscuit-10', 0.6], ['/books/biscuit-1', 0.7], ['/books/biscuit-2', 0.7], ['/books/biscuit-3', 0.7], ['/books/biscuit-4', 0.7], ['/books/biscuit-5', 0.7], ['/books/biscuit-6', 0.7], ['/books/biscuit-7', 0.7], ['/books/three-little-pigs', 0.7], ['/books/little-red-riding-hood', 0.7], ['/books/cinderella', 0.7], ['/books/ugly-duckling', 0.7], ['/books/hansel-and-gretel', 0.7], ['/books/goldilocks', 0.7], ['/books/tortoise-and-hare', 0.7], ['/books/lion-and-mouse', 0.7], ['/books/three-little-pigs-b1', 0.6], ['/books/little-red-riding-hood-b1', 0.6], ['/books/cinderella-b1', 0.6], ['/books/ugly-duckling-b1', 0.6], ['/books/hansel-and-gretel-b1', 0.6], ['/books/goldilocks-b1', 0.6], ['/books/tortoise-and-hare-b1', 0.6], ['/books/lion-and-mouse-b1', 0.6], ['/grammar/trainer', 0.8], ['/activities', 0.9], ['/game-lessons', 0.8], ['/for-teachers', 0.9], ['/for-parents', 0.8], ['/baby-english', 0.8],
  ['/pricing', 0.8], ['/lessons', 0.8], ['/learn', 0.7], ['/practice', 0.7], ['/read', 0.8], ['/stories', 0.7], ['/series', 0.7], ['/games', 0.7],
  ['/tongue-twisters', 0.6], ['/about', 0.5], ['/blog', 0.8], ['/contact', 0.4], ['/legal/rules', 0.3],
  ['/bonus/nmt-checklist', 0.6], ['/bonus/100-words', 0.6], ['/bonus/verbs-30', 0.6],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lessons = [...BATCH_1, ...BATCH_2, ...BATCH_3, ...BATCH_4, ...BATCH_5, ...BATCH_6, ...BATCH_7, ...BATCH_8, ...BATCH_9, ...BATCH_10, ...BATCH_11, ...BATCH_12, ...BATCH_13];
  const dyn: [string, number][] = [
    ...ACTIVITIES.map((a) => [`/activities/${a.slug}`, 0.7] as [string, number]),
    ...GRAMMAR.map((g) => [`/grammar/${g.slug}`, 0.7] as [string, number]),
    ...DRILLS.map((d) => [`/grammar/trainer/${d.slug}`, 0.7] as [string, number]),
    ...PRACTICE.map((p) => [`/practice/${p.id.replace(/^lib-/, '')}`, 0.5] as [string, number]),
    ...PLAN_PAGES.map((p) => [`/pricing/${p.slug}`, 0.6] as [string, number]),
    ...ALL_STORIES.map((s) => [`/stories/${s.id}`, 0.5] as [string, number]),
    ...MOCKS.map((m) => [`/nmt/mock/${m.id}`, 0.8] as [string, number]),
    ...SONGS.map((x) => [`/songs/${x.id}`, 0.6] as [string, number]),
    ...VERBS.map((v) => [`/irregular-verbs/${v.base}`, v.more ? 0.4 : 0.6] as [string, number]),
    ['/songs/lyrics', 0.8] as [string, number],
    ['/songs/hits-80s-90s', 0.8] as [string, number],
    ...PD_SONGS.map((x) => [`/songs/${x.id}`, 0.7] as [string, number]),
    ...PRODUCTS.map((x) => [`/shop/${x.id}`, 0.7] as [string, number]),
    ...PUBLIC_GAMES.map((x) => [`/sheet/${x}/games`, 0.6] as [string, number]),
    ...QUEST_LIST.map((q) => [`/play/quest/${q.id}`, 0.5] as [string, number]),
    ...QUIZZES.map((q) => [`/quiz/${q.slug}`, 0.6] as [string, number]),
    ...SERIES.flatMap((s) => [[`/series/${s.slug}`, 0.6] as [string, number], ...s.episodes.map((e) => [`/series/${s.slug}/${e.n}`, 0.5] as [string, number])]),
    ...SKILLS.filter((s) => s.id !== 'nmt').map((s) => [`/learn/${s.id}`, 0.6] as [string, number]),
    ...lessons.map((l) => [`/lessons/${l.id.replace(/^lib-/, '')}`, 0.6] as [string, number]),
  ];
  const now = new Date();
  const u = (p: string, l?: string) => `${SITE_URL}${p}${l ? `?lang=${l}` : ''}`;
  // статті блогу: тільки uk і ru
  // кожна мовна версія окремим записом (так радить Google), з повним набором hreflang
  const blog = BLOG.filter((b) => b.slug !== 'tablycya-nepravylnyh-diyesliv').flatMap((b) => {
    const languages = { 'uk-UA': u(`/blog/${b.slug}`), 'ru-UA': u(`/blog/${b.slug}`, 'ru') };
    return [undefined, 'ru'].map((l) => ({ url: u(`/blog/${b.slug}`, l), lastModified: new Date(b.date), changeFrequency: 'monthly' as const, priority: 0.8, alternates: { languages } }));
  });
  // уроки за іграми: окремі англомовні сторінки
  const games = GAME_LESSONS.filter((g) => g.ready).map((g) => ({ url: `${SITE_URL}/game-lessons/${g.id}.html`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 }));
  return [...blog, ...games, ...[...STATIC, ...dyn].flatMap(([path, priority]) => {
    // англійські копії (?lang=en) закриті від індексу (noindex у middleware), тому в карті лише uk і ru
    const languages = { 'uk-UA': u(path), 'ru-UA': u(path, 'ru') };
    return [undefined, 'ru'].map((l) => ({ url: u(path, l), lastModified: now, changeFrequency: 'weekly' as const, priority, alternates: { languages } }));
  })];
}
