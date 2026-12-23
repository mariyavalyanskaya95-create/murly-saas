// «Як це працює»: ролик і три кроки. Показуємо на лендингах наборів і сторінках чек-листів, для яких є відео
import PromoVideo from './PromoVideo';
import { VIDEO } from '@/lib/bundles';
import { tr } from '@/lib/i18n-server';

export default function HowItWorks({ product }: { product: string }) {
  const t = tr();
  const id = VIDEO[product];
  if (!id) return null;
  return (
    <div className="nb-work">
      <PromoVideo id={id} label={t({ uk: 'Відео без звуку: чек-лист, QR-код і гра на телефоні', ru: 'Видео без звука: чек-лист, QR-код и игра на телефоне', en: 'Silent video: a checklist, a QR code and a game on the phone' })} />
      <div>
        <h2>{t({ uk: 'Як це працює', ru: 'Как это работает', en: 'How it works' })}</h2>
        <ol>
          <li><b>{t({ uk: 'Роздрукуй або відкрий на екрані', ru: 'Распечатай или открой на экране', en: 'Print it or open it on screen' })}</b>{t({ uk: 'Правило або слова, приклади, вправи і ключі.', ru: 'Правило или слова, примеры, упражнения и ключи.', en: 'The rule or words, examples, exercises and keys.' })}</li>
          <li><b>{t({ uk: 'Наведи камеру на QR', ru: 'Наведи камеру на QR', en: 'Scan the QR code' })}</b>{t({ uk: 'На телефоні відкриється ця сама тема. Застосунок не потрібен.', ru: 'На телефоне откроется эта же тема. Приложение не нужно.', en: 'The same topic opens on your phone. No app needed.' })}</li>
          <li><b>{t({ uk: 'Грай і перевіряй себе', ru: 'Играй и проверяй себя', en: 'Play and check yourself' })}</b>{t({ uk: 'Відповіді перевіряються одразу, помилки можна пройти ще раз.', ru: 'Ответы проверяются сразу, ошибки можно пройти ещё раз.', en: 'Answers are checked at once, and you can redo the ones you missed.' })}</li>
        </ol>
      </div>
    </div>
  );
}
