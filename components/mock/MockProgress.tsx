'use client';
// Де людина зупинилась у пробних НМТ: позначка на картці тесту і кнопка «Продовжити»
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import { lastMock, readMock, type MockProgress } from '@/lib/mock/progress';

export function MockStatus({ id }: { id: string }) {
  const t = useT();
  const [p, setP] = useState<MockProgress | null>(null);
  useEffect(() => setP(readMock(id)), [id]);
  if (!p) return <span className="mu-btn mu-btn--lime">{t({ uk: 'Почати', ru: 'Начать', en: 'Start' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span></span>;
  return (
    <>
      <span className="mk-prog"><i style={{ width: `${Math.round(((p.done ? p.score : p.answered) / p.total) * 100)}%` }} /></span>
      <p><b>{p.done
        ? t({ uk: `Результат: ${p.score} з ${p.total}`, ru: `Результат: ${p.score} из ${p.total}`, en: `Score: ${p.score} of ${p.total}` })
        : t({ uk: `Ти на завданні ${p.cur + 1} з ${p.total}`, ru: `Ты на задании ${p.cur + 1} из ${p.total}`, en: `You are on question ${p.cur + 1} of ${p.total}` })}</b></p>
      <span className={`mu-btn ${p.done ? '' : 'mu-btn--lime'}`}>{p.done ? t({ uk: 'Розібрати помилки', ru: 'Разобрать ошибки', en: 'Review mistakes' }) : t({ uk: 'Продовжити', ru: 'Продолжить', en: 'Continue' })}</span>
    </>
  );
}

export function MockStart({ className = 'mu-btn' }: { className?: string }) {
  const t = useT();
  const [p, setP] = useState<MockProgress | null>(null);
  useEffect(() => setP(lastMock()), []);
  return (
    <Link href={`/nmt/mock/${p?.id ?? '1'}`} className={className}>
      {p ? t({ uk: `Продовжити варіант ${p.id}, завдання ${p.cur + 1}`, ru: `Продолжить вариант ${p.id}, задание ${p.cur + 1}`, en: `Continue test ${p.id}, question ${p.cur + 1}` })
        : t({ uk: 'Спробувати пробний НМТ', ru: 'Попробовать пробный НМТ', en: 'Try a mock NMT' })}
    </Link>
  );
}
