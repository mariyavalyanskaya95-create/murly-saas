'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useT } from '@/components/LangProvider';

const KEY = (id: string) => `murly:read:${id}`;
const isRead = (id: string) => { try { return Boolean(localStorage.getItem(KEY(id))); } catch { return false; } };

// Позначка «прочитано»: ставимо, коли людина догортала до сторінки з питаннями (після останньої сторінки історії)
export function MarkRead({ id }: { id: string }) {
  useEffect(() => {
    const tick = setInterval(() => {
      if (document.querySelector('.bk-q')) { try { localStorage.setItem(KEY(id), '1'); } catch { /* */ } clearInterval(tick); }
    }, 1000);
    return () => clearInterval(tick);
  }, [id]);
  return null;
}

// Галочки на картках збірки і кнопка «Читати далі»
export function SeriesProgress({ ids, titles }: { ids: string[]; titles: string[] }) {
  const t = useT();
  const [read, setRead] = useState<string[]>([]);
  useEffect(() => {
    const r = ids.filter(isRead); setRead(r);
    document.querySelectorAll<HTMLElement>('[data-book]').forEach((el) => { if (r.includes(el.dataset.book || '')) el.classList.add('is-read'); });
  }, [ids]);
  const next = ids.findIndex((x) => !read.includes(x));
  const done = read.length === ids.length && ids.length > 0;
  return (
    <div className="hr-progress">
      <span className="hr-progress__bar" aria-hidden="true"><i style={{ width: `${(read.length / Math.max(1, ids.length)) * 100}%` }} /></span>
      <span>{t({ uk: `Прочитано ${read.length} з ${ids.length}`, ru: `Прочитано ${read.length} из ${ids.length}`, en: `${read.length} of ${ids.length} read` })}</span>
      {!done && <Link href={`/books/${ids[next < 0 ? 0 : next]}`} className="mu-btn mu-btn--lime t-btn-sm">{read.length ? t({ uk: 'Читати далі', ru: 'Читать дальше', en: 'Keep reading' }) : t({ uk: 'Почати з першої', ru: 'Начать с первой', en: 'Start from part 1' })}: {titles[next < 0 ? 0 : next]}</Link>}
      {done && <b>{t({ uk: 'Усю збірку прочитано. Нові історії вже пишемо!', ru: 'Весь сборник прочитан. Новые истории уже пишем!', en: 'You have read them all. New stories are coming!' })}</b>}
    </div>
  );
}

// Лише галочки «прочитано» на картках (для загальної сторінки героїв)
export function ReadCards() {
  useEffect(() => {
    document.querySelectorAll<HTMLElement>('[data-book]').forEach((el) => { if (isRead(el.dataset.book || '')) el.classList.add('is-read'); });
  }, []);
  return null;
}

// Остання відкрита історія: з неї головна пропонує «Продовжити читати»
export type LastRead = { id: string; title: string; img?: string; color: string; series?: string; part?: number; total?: number; next?: { id: string; title: string } | null };
export function RememberLast(props: LastRead) {
  useEffect(() => {
    try { localStorage.setItem('murly:last', JSON.stringify({ ...props, at: Date.now() })); } catch { /* */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.id]);
  return null;
}
