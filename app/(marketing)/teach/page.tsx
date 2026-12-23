import Link from 'next/link';
import StickyCta from '@/components/StickyCta';
import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import Kit from '@/components/Kit';
import Faq from '@/components/Faq';
import { LangSwitch } from '@/components/LangProvider';
import { tr } from '@/lib/i18n-server';
import type { T } from '@/lib/i18n';

// Сторінка під рекламу для вчителів: без меню сайту, одна дія «Створити кабінет»
export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Кабінет для вчителя англійської: готові уроки й домашка | Murly', ru: 'Кабинет для учителя английского: готовые уроки и домашка | Murly', en: 'A dashboard for English teachers: ready lessons and homework | Murly' }),
    description: t({
      uk: '100+ готових інтерактивних уроків, пульт учителя з відповідями, домашка з автоперевіркою, учні й розклад.',
      ru: '100+ готовых интерактивных уроков, пульт учителя с ответами, домашка с автопроверкой, ученики и расписание.',
      en: '100+ ready interactive lessons, a teacher panel with answers, auto-checked homework, students and schedule.',
    }),
    robots: { index: false, follow: true },
  };
}

const SIGNUP = '/sign-up?role=teacher';

const FEATURES: { img: string; w: number; h: number; tag: T; title: T; text: T; pts: T[] }[] = [
  {
    img: '/teach/animals.webp', w: 1024, h: 648,
    tag: { uk: 'Готові уроки', ru: 'Готовые уроки', en: 'Ready lessons' },
    title: { uk: 'Урок на 60 хвилин без підготовки', ru: 'Урок на 60 минут без подготовки', en: 'A 60-minute lesson with no prep' },
    text: { uk: 'Відкриваєте урок, вмикаєте демонстрацію вкладки в Zoom чи Meet і ведете. Лексика з фото, читання, аудіювання, граматика й розмова вже на одній сторінці.', ru: 'Открываете урок, включаете демонстрацию вкладки в Zoom или Meet и ведёте. Лексика с фото, чтение, аудирование, грамматика и разговор уже на одной странице.', en: 'Open a lesson, share the tab in Zoom or Meet and teach. Vocabulary with photos, reading, listening, grammar and speaking are all on one page.' },
    pts: [],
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
      { uk: 'Надсилаєте посилання, учень робить без реєстрації', ru: 'Отправляете ссылку, ученик делает без регистрации', en: 'Send a link, the student works without signing up' },
      { uk: 'Автоперевірка тестів і пропусків', ru: 'Автопроверка тестов и пропусков', en: 'Auto-checked tests and gap fills' },
      { uk: 'Велике поле для письма і фото зошита', ru: 'Большое поле для письма и фото тетради', en: 'A big writing box and notebook photos' },
      { uk: 'Нагадування учню про прострочену домашку', ru: 'Напоминание ученику о просроченной домашке', en: 'Reminders about overdue homework' },
    ],
  },
  {
    img: '/teach/students.webp', w: 1257, h: 799,
    tag: { uk: 'Учні', ru: 'Ученики', en: 'Students' },
    title: { uk: 'Учні, розклад, словник і оплати в одному місці', ru: 'Ученики, расписание, словарь и оплаты в одном месте', en: 'Students, schedule, word lists and payments in one place' },
    text: { uk: 'У кожного учня свій кабінет: домашка, слова з уроків з іграми, монетки для мотивації. Батьки бачать прогрес.', ru: 'У каждого ученика свой кабинет: домашка, слова с уроков с играми, монетки для мотивации. Родители видят прогресс.', en: 'Every student gets their own space: homework, words from lessons with games, coins for motivation. Parents see progress.' },
    pts: [
      { uk: 'Розклад з посиланням на Zoom або Meet', ru: 'Расписание со ссылкой на Zoom или Meet', en: 'Schedule with a Zoom or Meet link' },
      { uk: 'Оплати без таблиць', ru: 'Оплаты без таблиц', en: 'Payments without spreadsheets' },
      { uk: 'Переїзд з іншої платформи за 5 хвилин: учні одним списком', ru: 'Переезд с другой платформы за 5 минут: ученики одним списком', en: 'Move from another platform in 5 minutes: add students as one list' },
      { uk: 'Telegram-бот для тебе, учнів і батьків', ru: 'Telegram-бот для тебя, учеников и родителей', en: 'A Telegram bot for you, students and parents' },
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
      {t({ uk: 'Створити кабінет', ru: 'Создать кабинет', en: 'Create your dashboard' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span>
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
          <h1>{t({ uk: 'Усе, що потрібно вчителю', ru: 'Всё, что нужно учителю', en: 'Everything a teacher needs' })} <em>{t({ uk: 'для викладання англійської мови.', ru: 'для преподавания английского языка.', en: 'to teach English.' })}</em></h1>
          <div className="tl-cta">{cta()}</div>
          <p style={{ margin: '10px 0 0', fontWeight: 600, color: 'var(--mu-ink-soft, #3d4466)' }}>{t({ uk: 'Домашка за посиланням: учню не потрібна реєстрація. Зараз усе безкоштовно.', ru: 'Домашка по ссылке: ученику не нужна регистрация. Сейчас всё бесплатно.', en: 'Homework by link: students don’t need to sign up. Everything is free now.' })}</p>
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
            {f.pts.length ? <ul className="mu-ticks">{f.pts.map((p) => <li key={p.uk}>{t(p)}</li>)}</ul> : <p>{t(f.text)}</p>}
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

      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px 40px' }}>
        <div style={{ background: 'var(--mu-lime)', border: '3px solid var(--mu-ink)', borderRadius: 28, padding: '24px 26px', boxShadow: '0 8px 0 var(--mu-ink)' }}>
          <h2 style={{ margin: '0 0 10px' }}>{t({ uk: 'Подарунок одразу після реєстрації', ru: 'Подарок сразу после регистрации', en: 'A gift right after you sign up' })}</h2>
          <ul style={{ margin: '0 0 16px', paddingLeft: 20, fontWeight: 600, lineHeight: 1.6 }}>
            <li>{t({ uk: '20 кросвордів у PDF від A1 до B2, з відповідями', ru: '20 кроссвордов в PDF от A1 до B2, с ответами', en: '20 crosswords as a PDF, A1 to B2, with answers' })}</li>
            <li>{t({ uk: 'Готові уроки на 60 хвилин: відкрив і ведеш, без підготовки', ru: 'Готовые уроки на 60 минут: открыл и ведёшь, без подготовки', en: 'Ready 60-minute lessons: open and teach, no prep' })}</li>
            <li>{t({ uk: 'Ігри зі словника кожного учня: кросворд, пошук слів, квіз', ru: 'Игры из словаря каждого ученика: кроссворд, поиск слов, квиз', en: 'Games from each student’s words: crossword, word search, quiz' })}</li>
          </ul>
          {cta('')}
        </div>
      </section>

      <section className="tl-faq">
        <h2>{t({ uk: 'Питання вчителів', ru: 'Вопросы учителей', en: 'Teacher questions' })}</h2>
        <Faq items={FAQ.map((f) => ({ q: t(f.q), a: t(f.a) }))} />
      </section>

      <section className="tl-final">
        <Kit id="il-cat-teacher" className="tl-final__cat" style={{ marginBottom: 22 }} />
        {cta('mu-btn--tomato')}
      </section>

      <footer className="tl-foot">
        <span>Murly · murly.com.ua</span>
        <Link href="/for-teachers">{t({ uk: 'Детальніше для вчителів', ru: 'Подробнее для учителей', en: 'More for teachers' })}</Link>
        <Link href="/legal/privacy">{t({ uk: 'Конфіденційність', ru: 'Конфиденциальность', en: 'Privacy' })}</Link>
      </footer>
      <StickyCta href={SIGNUP} label={t({ uk: 'Створити кабінет', ru: 'Создать кабинет', en: 'Create your dashboard' })} />
    </div>
  );
}
