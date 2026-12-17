// Розширені уроки до пісень: тип і об'єднання частин A і B. Тексти пісень не публікуємо.
type L = { uk: string; ru: string; en: string };
export type SongLesson = {
  lyricVideo?: string;
  facts: L[];
  warmup: string[];
  vocab: { group: L; items: { en: string; uk: string; ru: string; ex: string }[] }[];
  grammar: L;
  grammarEx: { q: string; opts: string[]; a: string }[];
  gapfill: { q: string; a: string }[];
  listen: L[];
  speaking: string[];
  roleplay: L;
  writing: L;
};
import { MORE_A } from './songs-more-a';
import { MORE_B } from './songs-more-b';
import { MORE_C } from './songs-extra';
import { MORE_D } from './songs-extra2';
import { MORE_E } from './songs-extra3';
import { MORE_F } from './songs-extra4';
import { MORE_G } from './songs-extra5';
import { MORE_H } from './songs-extra6';
import { MORE_I } from './songs-extra7';
import { MORE_J } from './songs-extra8';
import { MORE_K } from './songs-more-k';
import { MORE_L } from './songs-more-l';
import { MORE_M } from './songs-more-m';
export const SONG_LESSONS: Record<string, SongLesson> = { ...MORE_A, ...MORE_B, ...MORE_C, ...MORE_D, ...MORE_E, ...MORE_F, ...MORE_G, ...MORE_H, ...MORE_I, ...MORE_J, ...MORE_K, ...MORE_L, ...MORE_M };
