import { LIGHTHOUSE } from './lighthouse';
import { WRONG_SUITCASE } from './wrong-suitcase';
import { VOICE_NOTES } from './voice-notes';
export const SERIES = [LIGHTHOUSE, WRONG_SUITCASE, VOICE_NOTES];
export const getSeries = (slug: string) => SERIES.find((s) => s.slug === slug);
