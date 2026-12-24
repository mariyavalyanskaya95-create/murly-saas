// Закритий тест для тих, хто ще не купив набір. Самі завдання сюди не передаються
import Link from 'next/link';
import Kit from '@/components/Kit';
import { getProduct } from '@/lib/shop';
import { PAID_IDS, PAID_SET } from '@/lib/mock/ids';
import { tr } from '@/lib/i18n-server';

export default function MockLocked({ id }: { id: string }) {
  const t = tr();
  const p = getProduct(PAID_SET)!;
  return (
    <div className="mk-locked" data-free>
      <Kit id="il-cat-exam" className="mk-locked__cat" />
      <div>
        <h2>{t({ uk: 'Цей тест відкривається з набором «Усе для НМТ»', ru: 'Этот тест открывается с набором «Всё для НМТ»', en: 'This test comes with the “Everything for the NMT” set' })}</h2>
        <p>{t({ uk: `У наборі 9 матеріалів для друку, понад 850 завдань з ключами і ${PAID_IDS.length} закритих пробних НМТ, яких немає у вільному доступі.`, ru: `В наборе 9 материалов для печати, больше 850 заданий с ключами и ${PAID_IDS.length} закрытых пробных НМТ, которых нет в открытом доступе.`, en: `The set has 9 printable packs, over 850 tasks with keys and ${PAID_IDS.length} closed mock tests you won’t find on the free pages.` })}</p>
        <div className="nb-mock__go">
          <Link href={`/shop/${PAID_SET}`} className="mu-btn mu-btn--lime">{t({ uk: `Подивитися набір, ${p.price} ₴`, ru: `Посмотреть набор, ${p.price} ₴`, en: `See the set, ${p.price} ₴` })}</Link>
          <Link href="/nmt/mock" className="mu-btn">{t({ uk: '20 безкоштовних тестів', ru: '20 бесплатных тестов', en: '20 free tests' })}</Link>
        </div>
        <p className="mk-locked__have"><b>{t({ uk: 'Уже маєш набір?', ru: 'Уже есть набор?', en: 'Already have the set?' })}</b> {t({ uk: 'Відкрий посилання з листа про покупку і натисни там на тест.', ru: 'Открой ссылку из письма о покупке и нажми там на тест.', en: 'Open the link in your purchase email and tap the test there.' })} {t({ uk: 'Або ', ru: 'Или ', en: 'Or ' })}<Link href={`/sign-in?redirect_url=${encodeURIComponent(`/nmt/mock/${id}`)}`}>{t({ uk: 'увійди з тією самою поштою', ru: 'войди с той же почтой', en: 'sign in with the same email' })}</Link>.</p>
      </div>
    </div>
  );
}
