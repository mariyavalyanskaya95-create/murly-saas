'use client';
// Для тих, хто повернувся: остання історія з кнопкою «Читати далі» і слово дня
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '../Icon';
import { useT } from '../LangProvider';
import { wordOfDay, type DayWord } from '@/lib/word-day';
import { speakEn } from '@/lib/speak';
import type { LastRead } from '../heroes/ReadMarks';

const isRead = (id: string) => { try { return Boolean(localStorage.getItem(`murly:read:${id}`)); } catch { return false; } };

export default function HomeContinue() {
  const t = useT();
  const [last, setLast] = useState<LastRead | null>(null);
  const [word, setWord] = useState<DayWord | null>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem('murly:last');
      if (!raw) return;
      const x = JSON.parse(raw) as LastRead;
      if (x && x.id && x.title) { setLast(x); setWord(wordOfDay()); }
    } catch { /* */ }
  }, []);
  if (!last || !word) return null;

  // прочитав до кінця: пропонуємо наступну частину, інакше повертаємо в ту саму історію
  const done = isRead(last.id);
  const go = done && last.next ? last.next : { id: last.id, title: last.title };
  const part = done && last.next && last.part ? last.part + 1 : last.part;
  const finished = done && !last.next;
  const pct = finished ? 100 : last.total && part ? Math.round(((part - 1) / last.total) * 100) : 0;
  const tr = t.lang === 'ru' ? word.ru : word.uk;

  return (
    <section className="hc" aria-label={t({ uk: 'Продовжити навчання', ru: 'Продолжить обучение', en: 'Pick up where you left off' })}>
      <div className="mu-container hc__grid">
        <div className="hc__read">
          <p className="hc__eyebrow">{t({ uk: 'Продовжимо?', ru: 'Продолжим?', en: 'Shall we go on?' })}</p>
          <div className="hc__book">
            <span className="hc__cover" style={{ background: last.color }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {last.img && <img src={last.img} alt="" width={64} height={64} loading="lazy" decoding="async" />}
            </span>
            <span className="hc__info">
              <b>{last.series || go.title}</b>
              {last.series && <span>{go.title}</span>}
              {finished ? <span className="hc__part">{t({ uk: 'Збірку прочитано', ru: 'Сборник прочитан', en: 'Series finished' })}</span> : last.total && part ? <span className="hc__part">{t({ uk: `Частина ${part} з ${last.total}`, ru: `Часть ${part} из ${last.total}`, en: `Part ${part} of ${last.total}` })}</span> : null}
              {last.total ? <span className="hc__bar" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span> : null}
            </span>
          </div>
          <Link href={finished ? '/heroes' : `/books/${go.id}`} className="mu-btn mu-btn--ink hc__btn">{finished ? t({ uk: 'Інші герої', ru: 'Другие герои', en: 'More characters' }) : done && last.next ? t({ uk: 'Наступна частина', ru: 'Следующая часть', en: 'Next part' }) : t({ uk: 'Читати далі', ru: 'Читать дальше', en: 'Keep reading' })}</Link>
        </div>
        <div className="hc__word">
          <p className="hc__eyebrow">{t({ uk: 'Слово дня', ru: 'Слово дня', en: 'Word of the day' })}</p>
          <div className="hc__wordrow">
            <b lang="en">{word.en}</b>
            <button type="button" className="hc__say" onClick={() => speakEn(word.en, 0.85)} aria-label={t({ uk: `Послухати: ${word.en}`, ru: `Послушать: ${word.en}`, en: `Listen: ${word.en}` })}><Icon id="e-speak" /></button>
          </div>
          <p className="hc__tr">{tr}</p>
          <p className="hc__ex" lang="en">{word.ex}</p>
        </div>
      </div>
    </section>
  );
}
