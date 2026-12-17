// Хіти 80-х і 90-х: спільне правило для /songs (фільтр), /songs/hits-80s-90s і сторінок пісень.
import { XMAS_IDS } from './songs-xmas-ids';
export const isRetroSong = (s: { id: string; year?: number }) => !!s.year && s.year >= 1980 && s.year < 2000 && !XMAS_IDS.includes(s.id);
