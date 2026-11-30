'use client';
// Кнопка «Пульт учителя» на сторінці пробного НМТ: відкриває пульт окремим вікном, як в уроках
import { useT } from '@/components/LangProvider';

export default function MockPultButton({ id }: { id: string }) {
  const t = useT();
  const open = () => {
    const w = window.open(`/nmt-pult/${id}`, `murly-nmt-pult-${id}`, 'width=480,height=860');
    if (!w) location.href = `/nmt-pult/${id}`;
  };
  return (
    <button type="button" onClick={open} className="mu-btn mu-btn--lime t-btn-sm">
      {t({ uk: 'Пульт учителя', ru: 'Пульт учителя', en: 'Teacher panel' })}
    </button>
  );
}
