import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { getMock, isPaidMock } from '@/lib/mock';
import { hasNmtSet } from '@/lib/mock/access';
import { localizeMock } from '@/lib/mock/ru';
import { mockTranslations } from '@/lib/mock/key-tr';
import { mockOrder } from '@/lib/mock/order';
import { LETTERS } from '@/lib/mock/types';
import { isTeacher } from '@/lib/student-data';
import { tr } from '@/lib/i18n-server';
import MockPult, { type PultItem } from '@/components/mock/MockPult';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Пульт учителя · НМТ | Murly', robots: { index: false, follow: false } };

const TASK: Record<string, { uk: string; ru: string }> = {
  ads: { uk: 'Оголошення', ru: 'Объявления' },
  reading: { uk: 'Читання', ru: 'Чтение' },
  people: { uk: 'Тексти про людей', ru: 'Тексты о людях' },
  gapped: { uk: 'Текст із пропусками', ru: 'Текст с пропусками' },
  cloze: { uk: 'Пропуски', ru: 'Пропуски' },
};

// Пульт учителя для пробного НМТ: окреме вікно, іде за поточним завданням у тесті
export default async function NmtPult(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const t = tr();
  const raw = getMock(params.id);
  if (!raw || (isPaidMock(raw.id) && !(await hasNmtSet()))) notFound();
  const { userId } = await auth();
  const ok = userId ? await isTeacher(userId).catch(() => false) : false;
  if (!ok) return <p style={{ padding: 24 }}>{t({ uk: 'Увійдіть у Murly як учитель, щоб відкрити пульт.', ru: 'Войдите в Murly как учитель, чтобы открыть пульт.', en: 'Sign in as a teacher to open the panel.' })}</p>;
  const v = localizeMock(raw, t.lang);
  const T = await mockTranslations(raw, t.lang);
  const tx = (s?: string) => (s && T[s]) || '';
  const items: PultItem[] = [];
  v.tasks.forEach((task, ti) => {
    const shared = 'options' in task ? task.options : undefined;
    task.items.forEach((it0, qi) => {
      const it = it0 as { answer: number; why: string; hint?: string; q?: string; name?: string; options?: string[]; poster?: { title: string } };
      const base = it.options ?? shared ?? [];
      const ord = task.kind === 'cloze' ? mockOrder(`${v.id}.${ti}.${qi}`, base.length) : base.map((_, i) => i);
      items.push({
        task: ti + 1,
        kind: t(TASK[task.kind]),
        title: 'title' in task ? task.title : '',
        titleTr: 'title' in task ? tx(task.title) : '',
        label: it.name || it.poster?.title || '',
        q: it.q || '',
        qTr: tx(it.q),
        opts: ord.map((i, pos) => ({ l: LETTERS[pos], text: base[i], tr: tx(base[i]), ok: i === it.answer })),
        hint: it.hint || '',
        why: it.why,
      });
    });
  });
  return <MockPult id={v.id} items={items} lang={t.lang} />;
}
