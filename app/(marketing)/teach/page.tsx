import Link from 'next/link';
import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import Kit from '@/components/Kit';
import Faq from '@/components/Faq';
import { LangSwitch } from '@/components/LangProvider';
import { tr } from '@/lib/i18n-server';
import type { T } from '@/lib/i18n';

// Сторінка під рекламу для вчителів: без меню сайту, одна дія «Спробувати безкоштовно»
export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Кабінет для вчителя англійської: готові уроки й домашка | Murly', ru: 'Кабинет для учителя английского: готовые уроки и домашка | Murly', en: 'A dashboard for English teachers: ready lessons and homework | Murly' }),
    description: t({
      uk: '112 готових інтерактивних уроків, пульт учителя з відповідями, домашка з автоперевіркою, учні й розклад. Зараз усе безкоштовно.',
      ru: '112 готовых интерактивных уроков, пульт учителя с ответами, домашка с автопроверкой, ученики и расписание. Сейчас всё бесплатно.',
      en: '112 ready interactive lessons, a teacher panel with answers, auto-checked homework, students and schedule. Everything is free right now.',
    }),
    robots: { index: false, follow: true },
  };
}

const SIGNUP = '/sign-up?role=teacher';

const FEATURES: { img: string; w: number; h: number; tag: T; title: T; text: T; pts: T[] }[] = [
  {
    img: '/teach/lesson.webp', w: 1100, h: 831,
    tag: { uk: 'Готові уроки', ru: 'Готовые уроки', en: 'Ready lessons' },
    title: { uk: 'Урок на 60 хвилин без підготовки', ru: 'Урок на 60 минут без подготовки', en: 'A 60-minute lesson with no prep' },
    text: { uk: 'Відкриваєте урок, вмикаєте демонстрацію вкладки в Zoom чи Meet і ведете. Лексика з фото, читання, аудіювання, граматика й розмова вже на одній сторінці.', ru: 'Открываете урок, включаете демонстрацию вкладки в Zoom или Meet и ведёте. Лексика с фото, чтение, аудирование, грамматика и разговор уже на одной странице.', en: 'Open a lesson, share the tab in Zoom or Meet and teach. Vocabulary with photos, reading, listening, grammar and speaking are all on one page.' },
    pts: [
      { uk: '112 уроків A1-C1 для дітей, підлітків і дорослих', ru: '112 уроков A1-C1 для детей, подростков и взрослых', en: '112 lessons A1-C1 for kids, teens and adults' },
      { uk: 'Фото «Опиши картинку» і питання для розмови', ru: 'Фото «Опиши картинку» и вопросы для разговора', en: '“Describe the picture” photos and speaking questions' },
      { uk: 'Уроки за іграми, піснями й підготовка до НМТ', ru: 'Уроки по играм, песням и подготовка к НМТ', en: 'Lessons on games and songs, plus NMT prep' },
    ],
  },
  {
    img: '/teach/pult.webp', w: 700, h: 1189,
    tag: { uk: 'Пульт учителя', ru: 'Пульт учителя', en: 'Teacher panel' },
    title: { uk: 'Відповіді й підказки бачите тільки ви', ru: 'Ответы и подсказки видите только вы', en: 'Only you see the answers and tips' },
    text: { uk: 'Пульт відкривається в окремому вікні: учень бачить урок, а ви бачите все, що допомагає його вести.', ru: 'Пульт открывается в отдельном окне: ученик видит урок, а вы видите всё, что помогает его вести.', en: 'The panel opens in a separate window: the student sees the lesson, you see everything that helps you teach it.' },
    pts: [
      { uk: 'Відповіді до кожної вправи і зразки відповідей на питання', ru: 'Ответы к каждому упражнению и образцы ответов на вопросы', en: 'Answers to every exercise and model answers to questions' },
      { uk: 'Підказки до кожного етапу, таймер і перекладач', ru: 'Подсказки к каждому этапу, таймер и переводчик', en: 'Tips for every stage, a timer and a translator' },
      { uk: '«Зупинилися тут»: наступного разу почнете з того ж місця', ru: '«Остановились здесь»: в следующий раз начнёте с того же места', en: '“We stopped here”: next time you start from the same place' },
    ],
  },
  {
    img: '/teach/homework.webp', w: 1100, h: 840,
    tag: { uk: 'Домашка', ru: 'Домашка', en: 'Homework' },
    title: { uk: 'Домашка, яка перевіряється сама', ru: 'Домашка, которая проверяется сама', en: 'Homework that checks itself' },
    text: { uk: 'Одна кнопка в пульті, і всі вправи уроку вже в кабінеті учня. Ви бачите результат і кожну відповідь повністю.', ru: 'Одна кнопка в пульте, и все упражнения урока уже в кабинете ученика. Вы видите результат и каждый ответ полностью.', en: 'One button in the panel and all the lesson’s exercises are in the student’s account. You see the score and every answer in full.' },
    pts: [
      { uk: 'Автоперевірка тестів і пропусків', ru: 'Автопроверка тестов и пропусков', en: 'Auto-checked tests and gap fills' },
      { uk: 'Велике поле для письма і фото зошита', ru: 'Большое поле для письма и фото тетради', en: 'A big writing box and notebook photos' },
      { uk: 'Нагадування учню про прострочену домашку', ru: 'Напоминание ученику о просроченной домашке', en: 'Reminders about overdue homework' },
    ],
  },
  {
    img: '/teach/vocab.webp', w: 1100, h: 675,
    tag: { uk: 'Учні', ru: 'Ученики', en: 'Students' },
    title: { uk: 'Учні, розклад, словник і оплати в одному місці', ru: 'Ученики, расписание, словарь и оплаты в одном месте', en: 'Students, schedule, word lists and payments in one place' },
    text: { uk: 'У кожного учня свій кабінет: домашка, слова з уроків з іграми, монетки для мотивації. Батьки бачать прогрес.', ru: 'У каждого ученика свой кабинет: домашка, слова с уроков с играми, монетки для мотивации. Родители видят прогресс.', en: 'Every student gets their own space: homework, words from lessons with games, coins for motivation. Parents see progress.' },
    pts: [
      { uk: 'Розклад з посиланням на Zoom або Meet', ru: 'Расписание со ссылкой на Zoom или Meet', en: 'Schedule with a Zoom or Meet link' },
      { uk: 'Оплати без таблиць', ru: 'Оплаты без таблиц', en: 'Payments without spreadsheets' },
      { uk: 'Telegram-бот для вас, учнів і батьків', ru: 'Telegram-бот для вас, учеников и родителей', en: 'A Telegram bot for you, students and parents' },
    ],
  },
];

const STEPS: { title: T; text: T }[] = [
  { title: { uk: 'Створіть кабінет', ru: 'Создайте кабинет', en: 'Create your account' }, text: { uk: 'Через Google або пошту, за хвилину. Картка не потрібна.', ru: 'Через Google или почту, за минуту. Карта не нужна.', en: 'With Google or email, in a minute. No card needed.' } },
  { title: { uk: 'Додайте учня', ru: 'Добавьте ученика', en: 'Add a student' }, text: { uk: 'Достатньо імені. Учень входить за кодом або номером телефону і PIN.', ru: 'Достаточно имени. Ученик входит по коду или номеру телефона и PIN.', en: 'A name is enough. The student logs in with a code or a phone number and PIN.' } },
  { title: { uk: 'Проведіть урок', ru: 'Проведите урок', en: 'Teach a lesson' }, text: { uk: 'Оберіть готовий урок, відкрийте пульт і задайте домашку однією кнопкою.', ru: 'Выберите готовый урок, откройте пульт и задайте домашку одной кнопкой.', en: 'Pick a ready lesson, open the panel and set homework with one button.' } },
];

const FAQ: { q: T; a: T }[] = [
  { q: { uk: 'Скільки це коштує?', ru: 'Сколько это стоит?', en: 'How much does it cost?' }, a: { uk: 'Зараз усе безкоштовно: кабінет, уроки, домашка й кабінети учнів. Картка для реєстрації не потрібна.', ru: 'Сейчас всё бесплатно: кабинет, уроки, домашка и кабинеты учеников. Карта для регистрации не нужна.', en: 'Everything is free right now: your account, lessons, homework and student accounts. No card is needed to sign up.' } },
  { q: { uk: 'Для кого уроки?', ru: 'Для кого уроки?', en: 'Who are the lessons for?' }, a: { uk: 'Для дітей, підлітків і дорослих, рівні A1-C1, а також підготовка до НМТ з пробними тестами.', ru: 'Для детей, подростков и взрослых, уровни A1-C1, а также подготовка к НМТ с пробными тестами.', en: 'Kids, teens and adults, levels A1-C1, plus NMT preparation with mock tests.' } },
  { q: { uk: 'Що потрібно учню?', ru: 'Что нужно ученику?', en: 'What does the student need?' }, a: { uk: 'Лише телефон або комп’ютер. Пошта не обов’язкова: учень входить за вашим кодом або номером телефону і PIN.', ru: 'Только телефон или компьютер. Почта не обязательна: ученик входит по вашему коду или номеру телефона и PIN.', en: 'Just a phone or a computer. No email needed: the student logs in with your code or a phone number and PIN.' } },
  { q: { uk: 'Чи можна додавати свої матеріали?', ru: 'Можно ли добавлять свои материалы?', en: 'Can I add my own materials?' }, a: { uk: 'Так: у конструкторі можна зібрати свій урок і вправи, додати файли, відео й посилання.', ru: 'Да: в конструкторе можно собрать свой урок и упражнения, добавить файлы, видео и ссылки.', en: 'Yes: build your own lessons and exercises in the builder, and add files, videos and links.' } },
  { q: { uk: 'Учні побачать відповіді?', ru: 'Ученики увидят ответы?', en: 'Will students see the answers?' }, a: { uk: 'Ні. Відповіді й підказки є лише в пульті вчителя. Показати відповіді учню можна однією кнопкою, коли ви самі вирішите.', ru: 'Нет. Ответы и подсказки есть только в пульте учителя. Показать ответы ученику можно одной кнопкой, когда вы сами решите.', en: 'No. Answers and tips are only in the teacher panel. You can show answers to the student with one button when you decide.' } },
];

export default function TeachLanding() {
  const t = tr();
  const cta = (cls = 'mu-btn--lime') => (
    <Link href={SIGNUP} className={`mu-btn ${cls} mu-btn--lg`}>
      {t({ uk: 'Спробувати безкоштовно', ru: 'Попробовать бесплатно', en: 'Try it for free' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span>
    </Link>
  );
  return (
    <div className="tl">
      <header className="tl-top">
        <Link href="/" className="mu-logo">MUR<Kit id="st-cat-blep" className="mu-logo__cat" />LY</Link>
        <div className="tl-top__r">
          <LangSwitch />
          <Link href="/sign-in" className="tl-top__in">{t({ uk: 'Увійти', ru: 'Войти', en: 'Log in' })}</Link>
        </div>
      </header>

      <section className="tl-hero">
        <div className="tl-hero__text">
          <span className="tl-free"><Icon id="d-heart" />{t({ uk: 'Зараз усе безкоштовно', ru: 'Сейчас всё бесплатно', en: 'Everything is free right now' })}</span>
          <h1>{t({ uk: 'Готові уроки, пульт і домашка', ru: 'Готовые уроки, пульт и домашка', en: 'Ready lessons, a teacher panel and homework' })} <em>{t({ uk: 'для вчителя англійської.', ru: 'для учителя английского.', en: 'for English teachers.' })}</em></h1>
          <p className="tl-lead">{t({ uk: 'Відкрили урок, провели, задали домашку однією кнопкою. Вправи перевіряються самі, а ви бачите кожну відповідь учня.', ru: 'Открыли урок, провели, задали домашку одной кнопкой. Упражнения проверяются сами, а вы видите каждый ответ ученика.', en: 'Open a lesson, teach it, set homework with one button. Exercises check themselves and you see every answer.' })}</p>
          <div className="tl-cta">{cta()}<small>{t({ uk: 'Реєстрація за хвилину, без картки', ru: 'Регистрация за минуту, без карты', en: 'Sign up in a minute, no card' })}</small></div>
          <ul className="tl-nums">
            <li><b>112</b><span>{t({ uk: 'готових уроків', ru: 'готовых уроков', en: 'ready lessons' })}</span></li>
            <li><b>A1-C1</b><span>{t({ uk: 'діти, підлітки, дорослі', ru: 'дети, подростки, взрослые', en: 'kids, teens, adults' })}</span></li>
            <li><b>0 ₴</b><span>{t({ uk: 'зараз за все', ru: 'сейчас за всё', en: 'right now for everything' })}</span></li>
          </ul>
        </div>
        <div className="tl-hero__pic">
          <img src="/teach/lesson.webp" width={1100} height={831} alt={t({ uk: 'Сторінка уроку Murly з фото для опису', ru: 'Страница урока Murly с фото для описания', en: 'A Murly lesson page with a photo to describe' })} />
          <img className="tl-hero__pult" src="/teach/pult.webp" width={700} height={1189} alt={t({ uk: 'Пульт учителя з відповідями', ru: 'Пульт учителя с ответами', en: 'The teacher panel with answers' })} />
        </div>
      </section>

      {FEATURES.map((f, i) => (
        <section key={f.img} className={`tl-feat ${i % 2 ? 'tl-feat--flip' : ''}`}>
          <div className="tl-feat__pic"><img src={f.img} width={f.w} height={f.h} alt={t(f.title)} loading="lazy" /></div>
          <div className="tl-feat__text">
            <span className="tl-tag">{t(f.tag)}</span>
            <h2>{t(f.title)}</h2>
            <p>{t(f.text)}</p>
            <ul className="mu-ticks">{f.pts.map((p) => <li key={p.uk}>{t(p)}</li>)}</ul>
          </div>
        </section>
      ))}

      <section className="tl-steps">
        <h2>{t({ uk: 'Три кроки до першого уроку', ru: 'Три шага до первого урока', en: 'Three steps to your first lesson' })}</h2>
        <ol>
          {STEPS.map((s, i) => <li key={i}><b>{i + 1}</b><h3>{t(s.title)}</h3><p>{t(s.text)}</p></li>)}
        </ol>
        <div className="tl-cta tl-cta--c">{cta()}</div>
      </section>

      <section className="tl-faq">
        <h2>{t({ uk: 'Питання вчителів', ru: 'Вопросы учителей', en: 'Teacher questions' })}</h2>
        <Faq items={FAQ.map((f) => ({ q: t(f.q), a: t(f.a) }))} />
      </section>

      <section className="tl-final">
        <Kit id="il-cat-teacher" className="tl-final__cat" />
        <h2>{t({ uk: 'Спробуйте на одному учні вже сьогодні', ru: 'Попробуйте на одном ученике уже сегодня', en: 'Try it with one student today' })}</h2>
        <p>{t({ uk: 'Зараз усе безкоштовно, тож ви нічого не втрачаєте.', ru: 'Сейчас всё бесплатно, так что вы ничего не теряете.', en: 'Everything is free right now, so you have nothing to lose.' })}</p>
        {cta('mu-btn--tomato')}
      </section>

      <footer className="tl-foot">
        <span>Murly · murly.com.ua</span>
        <Link href="/for-teachers">{t({ uk: 'Детальніше для вчителів', ru: 'Подробнее для учителей', en: 'More for teachers' })}</Link>
        <Link href="/legal/privacy">{t({ uk: 'Конфіденційність', ru: 'Конфиденциальность', en: 'Privacy' })}</Link>
      </footer>
    </div>
  );
}
