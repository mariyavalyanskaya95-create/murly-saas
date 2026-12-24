// Лендинг «Усе для НМТ»: тренажер з пробними тестами. Тести безкоштовні для всіх після реєстрації, прямо так і пишемо
import Icon from '../Icon';
import { MockStart } from '../mock/MockProgress';
import { MOCK_IDS, PAID_IDS } from '@/lib/mock/ids';
import { tr } from '@/lib/i18n-server';

export default function MockBlock({ cta }: { cta: string }) {
  const t = tr();
  const l = t.lang === 'ru' ? 'ru' : 'uk';
  const n = MOCK_IDS.length;
  const shots = [
    { k: 'mockhint', b: { uk: 'Тренажер з підказками', ru: 'Тренажёр с подсказками', en: 'Practice with hints' }, s: { uk: 'Не знаєш відповіді, відкрий підказку. Після вибору кнопка «Чому так?» пояснить правило.', ru: 'Не знаешь ответа, открой подсказку. После выбора кнопка «Почему так?» объяснит правило.', en: 'Stuck? Open a hint. After you answer, «Why?» explains the rule.' } },
    { k: 'mockexam', b: { uk: 'Режим «Як на іспиті»', ru: 'Режим «Как на экзамене»', en: 'Exam mode' }, s: { uk: '32 завдання, відлік 60 хвилин, без підказок. Бал і розбір помилок наприкінці.', ru: '32 задания, отсчёт 60 минут, без подсказок. Балл и разбор ошибок в конце.', en: '32 questions, a 60-minute countdown, no hints. Score and review at the end.' } },
  ];
  return (
    <section className="mu-section nb-sec">
      <div className="mu-container shop-body">
        <h2>{t({ uk: 'Вивчив тему? Перевір себе на пробному НМТ', ru: 'Выучил тему? Проверь себя на пробном НМТ', en: 'Learned a topic? Check yourself with a mock NMT' })}</h2>
        <p>{t({ uk: `На сайті Murly є ${n} пробних тестів з англійської у форматі НМТ. Проходь їх з телефона або комп’ютера в одному з двох режимів.`, ru: `На сайте Murly есть ${n} пробных тестов по английскому в формате НМТ. Проходи их с телефона или компьютера в одном из двух режимов.`, en: `Murly has ${n} mock tests in the NMT format. Take them on your phone or computer in either of two modes.` })}</p>
        <div className="nb-mock">
          {shots.map((x) => (
            <figure key={x.k}><img src={`/img/nmt/${x.k}-${l}.webp`} width={640} height={800} loading="lazy" alt={t(x.b)} /><figcaption><b>{t(x.b)}</b>{t(x.s)}</figcaption></figure>
          ))}
        </div>
        <p className="shop-qr"><Icon id="d-clock" />{t({ uk: 'Можна зупинитись будь-коли. Сайт запам’ятає тест, завдання і час на цьому пристрої, і ти продовжиш з того самого місця.', ru: 'Можно остановиться в любой момент. Сайт запомнит тест, задание и время на этом устройстве, и ты продолжишь с того же места.', en: 'Stop whenever you like. The site remembers the test, question and time on this device, so you pick up where you left off.' })}</p>
        <div className="nb-closed">
          <b>{t({ uk: `+${PAID_IDS.length} закритих тестів у наборі`, ru: `+${PAID_IDS.length} закрытых тестов в наборе`, en: `+${PAID_IDS.length} closed tests in the set` })}</b>
          <p>{t({ uk: `Варіанти ${PAID_IDS[0]}-${PAID_IDS[PAID_IDS.length - 1]} відкриваються лише тим, хто має набір. Пишемо нові, вони додадуться до твого доступу без доплати.`, ru: `Варианты ${PAID_IDS[0]}-${PAID_IDS[PAID_IDS.length - 1]} открываются только тем, у кого есть набор. Пишем новые, они добавятся к твоему доступу без доплаты.`, en: `Tests ${PAID_IDS[0]}-${PAID_IDS[PAID_IDS.length - 1]} open only for set owners. We are writing more, and they will be added to your access at no extra cost.` })}</p>
        </div>
        <div className="nb-mock__go"><a href="#buy" className="mu-btn mu-btn--lime">{cta}</a><MockStart /></div>
        <small className="nb-note">{t({ uk: 'Варіанти 1-20 безкоштовні для всіх, потрібна лише реєстрація на сайті.', ru: 'Варианты 1-20 бесплатны для всех, нужна только регистрация на сайте.', en: 'Tests 1-20 are free for everyone, you only need to sign up.' })}</small>
      </div>
    </section>
  );
}
