'use client';
// Повний текст старої пісні (public domain) з перекладом під кожним рядком.
// Натиснув рядок: озвучка. Можна сховати переклад і співати самому.
import { useState } from 'react';
import type { PdSong } from '@/lib/songs-pd-types';
import { say, stopSpeak } from '@/lib/speak';
import { useT } from '@/components/LangProvider';

export default function PdLyrics({ song }: { song: PdSong }) {
  const t = useT();
  const [show, setShow] = useState(true);
  const [on, setOn] = useState('');
  const [all, setAll] = useState(false);
  const trOf = (l: { uk: string; ru: string }) => (t.lang === 'ru' ? l.ru : l.uk);
  const lines = song.stanzas.flatMap((s, i) => s.lines.map((l, j) => ({ ...l, k: `${i}-${j}` })));
  const play = (k: string, text: string) => { setOn(k); say(text, { onEnd: () => setOn((x) => (x === k ? '' : x)) }); };
  const playAll = () => {
    if (all) { stopSpeak(); setAll(false); setOn(''); return; }
    setAll(true);
    const next = (i: number) => {
      if (i >= lines.length) { setAll(false); setOn(''); return; }
      setOn(lines[i].k);
      say(lines[i].en, { onEnd: () => setTimeout(() => next(i + 1), 200) });
    };
    next(0);
  };
  const btn: React.CSSProperties = { font: 'inherit', fontWeight: 700, padding: '8px 14px', border: '2px solid var(--mu-ink)', borderRadius: 12, background: '#fff', cursor: 'pointer' };
  return (
    <div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '4px 0 14px' }}>
        <button type="button" style={{ ...btn, background: 'var(--mu-lime)' }} onClick={playAll}>{all ? t({ uk: 'Стоп', ru: 'Стоп', en: 'Stop' }) : t({ uk: 'Прочитати весь текст уголос', ru: 'Прочитать весь текст вслух', en: 'Read the whole text aloud' })}</button>
        {t.lang !== 'en' && <button type="button" style={btn} onClick={() => setShow(!show)}>{show ? t({ uk: 'Сховати переклад', ru: 'Скрыть перевод', en: 'Hide translation' }) : t({ uk: 'Показати переклад', ru: 'Показать перевод', en: 'Show translation' })}</button>}
      </div>
      <div style={{ display: 'grid', gap: 14 }}>
        {song.stanzas.map((s, i) => (
          <div key={i} style={{ border: '2px solid var(--mu-ink)', borderRadius: 16, padding: '12px 16px', background: s.label === 'chorus' ? 'var(--mu-paper)' : '#fff' }}>
            <p style={{ margin: '0 0 6px', fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.04em', color: '#55606E' }}>{s.label === 'chorus' ? t({ uk: 'Приспів', ru: 'Припев', en: 'Chorus' }) : t({ uk: 'Куплет', ru: 'Куплет', en: 'Verse' })}</p>
            {s.lines.map((l, j) => {
              const k = `${i}-${j}`;
              return (
                <div key={j} style={{ padding: '4px 0' }}>
                  <button type="button" onClick={() => play(k, l.en)} style={{ border: 0, padding: '2px 6px', margin: '0 -6px', borderRadius: 8, font: 'inherit', fontSize: 19, fontWeight: 600, textAlign: 'left', cursor: 'pointer', color: 'var(--mu-ink)', background: on === k ? '#fff3a6' : 'transparent' }}>{l.en}</button>
                  {show && t.lang !== 'en' && <div style={{ fontSize: 15, color: '#55606E', marginTop: 2 }}>{trOf(l)}</div>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
