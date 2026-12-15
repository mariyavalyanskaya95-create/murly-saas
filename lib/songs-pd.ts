// Старі пісні з повним текстом і перекладом (лише public domain, тексти до 1929 року).
import type { PdSong } from './songs-pd-types';
import { PD_XMAS } from './songs-pd-xmas';
import { PD_KIDS } from './songs-pd-kids';
export type { PdSong } from './songs-pd-types';
export const PD_SONGS: PdSong[] = [...PD_XMAS, ...PD_KIDS];
export const pdById = (id: string) => PD_SONGS.find((s) => s.id === id);
