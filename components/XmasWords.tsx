'use client';
// Святкові слова з озвучкою: натиснув на картку, почув слово й приклад
import Icon from './Icon';
import { useT } from './LangProvider';
import { speakEn } from '@/lib/speak';

export type XmasWord = { en: string; uk: string; ru: string; ex: string };

export default function XmasWords({ words }: { words: XmasWord[] }) {
  const t = useT();
  return (
    <div className="xw-grid">
      {words.map((w) => (
        <button key={w.en} type="button" className="xw" onClick={() => speakEn(`${w.en}. ${w.ex}`)} aria-label={`${w.en}: ${t({ uk: 'послухати', ru: 'послушать', en: 'listen' })}`}>
          <span className="xw__top"><b>{w.en}</b><Icon id="e-head" /></span>
          <span className="xw__tr">{t.lang === 'ru' ? w.ru : t.lang === 'en' ? '' : w.uk}</span>
          <em>{w.ex}</em>
        </button>
      ))}
    </div>
  );
}
