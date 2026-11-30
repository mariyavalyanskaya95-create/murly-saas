'use client';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import { startTour } from '@/components/Tour';

// Запуск підказок по кабінету (раніше окремий пункт меню)
export default function TourButton({ id = 'teacher' }: { id?: 'teacher' | 'student' }) {
  const t = useT();
  return (
    <div className="t-card t-tourcta">
      <span>{t({ uk: 'Покажемо по кроках, де що в кабінеті.', ru: 'Покажем по шагам, где что в кабинете.', en: 'A quick step-by-step tour of your account.' })}</span>
      <button type="button" className="mu-btn mu-btn--lime" onClick={() => startTour(id)}><Icon id="d-bulb" />{t({ uk: 'Показати підказки', ru: 'Показать подсказки', en: 'Show the tour' })}</button>
    </div>
  );
}
