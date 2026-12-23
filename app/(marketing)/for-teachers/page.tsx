import RelatedPosts from '@/components/blog/RelatedPosts';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import Stickers from '@/components/Stickers';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import Faq from '@/components/Faq';
import { tr } from '@/lib/i18n-server';
import type { T } from '@/lib/i18n';
import Kit from '@/components/Kit';
import LessonCard from '@/components/lesson/LessonCard';
import { BATCH_12 } from '@/lib/lessons/batch-12';
import { localizeLesson } from '@/lib/content/lessons';
import { toCard } from '@/lib/plan-card';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Кабінет вчителя англійської: 100+ готових уроків, домашка, розклад | Murly', ru: 'Кабинет учителя английского: 100+ готовых уроков, домашка, расписание | Murly', en: 'English teacher dashboard: 100+ ready lessons, homework, schedule | Murly' }),
    description: t({
      uk: 'Онлайн-кабінет для вчителя й репетитора англійської: учні, розклад, 100+ готових уроків на 60 хвилин з відповідями, домашка з автоперевіркою, оплати й Telegram-бот.',
      ru: 'Онлайн-кабинет для учителя и репетитора английского: ученики, расписание, 100+ готовых уроков на 60 минут с ответами, домашка с автопроверкой, оплаты и Telegram-бот.',
      en: 'An online dashboard for English teachers and tutors: students, schedule, 100+ ready 60-minute lessons with answers, auto-checked homework, payments and a Telegram bot.',
    }),
    alternates: alt('/for-teachers'),
  };
}

// Три групи замість 12 карток: що є в кабінеті вчителя
const GROUPS: { id: string; icon: string; title: T; pts: T[] }[] = [
  { id: 'students', icon: 'd-team', title: { uk: 'Учні й розклад', ru: 'Ученики и расписание', en: 'Students and schedule' }, pts: [
    { uk: 'Картка учня, нотатки, дні народження', ru: 'Карточка ученика, заметки, дни рождения', en: 'Student card, notes, birthdays' },
    { uk: 'Розклад і посилання на Zoom або Meet', ru: 'Расписание и ссылки на Zoom или Meet', en: 'Schedule with Zoom or Meet links' },
    { uk: 'Оплати без таблиць', ru: 'Оплаты без таблиц', en: 'Payments without spreadsheets' },
    { uk: 'Telegram-бот для тебе, учнів і батьків', ru: 'Telegram-бот для тебя, учеников и родителей', en: 'Telegram bot for you, students and parents' },
  ] },
  { id: 'lessons', icon: 'e-board', title: { uk: 'Уроки', ru: 'Уроки', en: 'Lessons' }, pts: [
    { uk: '100+ готових уроків на 60 хвилин, A1-C1', ru: '100+ готовых уроков на 60 минут, A1-C1', en: '100+ ready 60-minute lessons, A1-C1' },
    { uk: 'Пульт учителя з відповідями, учень їх не бачить', ru: 'Пульт учителя с ответами, ученик их не видит', en: 'A teacher panel with answers the student can’t see' },
    { uk: 'Уроки за іграми: Minecraft, Roblox та інші', ru: 'Уроки по играм: Minecraft, Roblox и другие', en: 'Game lessons: Minecraft, Roblox and more' },
    { uk: 'Розмовні activities і дошка', ru: 'Разговорные activities и доска', en: 'Speaking activities and a whiteboard' },
  ] },
  { id: 'homework', icon: 'e-pencil', title: { uk: 'Домашка й мотивація', ru: 'Домашка и мотивация', en: 'Homework and motivation' }, pts: [
    { uk: 'Вправи з автоперевіркою', ru: 'Упражнения с автопроверкой', en: 'Auto-checked exercises' },
    { uk: 'Словник учня та ігри з його словами', ru: 'Словарь ученика и игры с его словами', en: 'Student word list and games with it' },
    { uk: 'XP і монетки для дітей', ru: 'XP и монетки для детей', en: 'XP and coins for kids' },
    { uk: 'Сторінка успіхів для батьків', ru: 'Страница успехов для родителей', en: 'A progress page for parents' },
  ] },
];

const STEPS: { n: string; icon: string; title: T; text: T }[] = [
  { n: '01', icon: 'd-team', title: { uk: 'Створи кабінет', ru: 'Создай кабинет', en: 'Create a dashboard' }, text: { uk: 'Реєстрація за хвилину, без картки. Додай учнів по одному або встав список.', ru: 'Регистрация за минуту, без карты. Добавь учеников по одному или вставь список.', en: 'Sign up in a minute, no card. Add students one by one or paste a list.' } },
  { n: '02', icon: 'd-send', title: { uk: 'Надішли код', ru: 'Отправь код', en: 'Send the code' }, text: { uk: 'Учень входить за номером телефону й PIN або за посиланням. Пошта не потрібна.', ru: 'Ученик входит по номеру телефона и PIN или по ссылке. Почта не нужна.', en: 'Students log in with a phone number and PIN, or a link. No email needed.' } },
  { n: '03', icon: 'e-board', title: { uk: 'Проведи урок', ru: 'Проведи урок', en: 'Teach the lesson' }, text: { uk: 'Відкрий готовий урок на 60 хвилин або свій. Нові слова одразу в словник учня.', ru: 'Открой готовый урок на 60 минут или свой. Новые слова сразу в словарь ученика.', en: 'Open a ready 60-minute lesson or your own. New words go straight into the student’s word list.' } },
  { n: '04', icon: 'e-pencil', title: { uk: 'Задай домашку', ru: 'Задай домашку', en: 'Set homework' }, text: { uk: 'Завдання з уроку стають домашкою в один клік. Вправи перевіряються самі.', ru: 'Задания из урока становятся домашкой в один клик. Упражнения проверяются сами.', en: 'Lesson tasks become homework in one click. Exercises check themselves.' } },
];

const NEW_IDS = ['lib-adults-nice-to-meet-you', 'lib-kids-my-crazy-pet', 'lib-teens-gamer-talk', 'lib-adults-job-interview', 'lib-adults-left-on-read', 'lib-adults-knock-on-wood'];

const FAQ: { q: T; a: T }[] = [
  { q: { uk: 'Як показати урок учню, щоб він не бачив відповідей?', ru: 'Как показать урок ученику, чтобы он не видел ответов?', en: 'How do I show a lesson without the student seeing the answers?' }, a: { uk: 'Урок відкривається на одній сторінці, її показуєш через Zoom або Meet. Відповіді, переклади й підказки відкриваються в окремому пульті вчителя, який бачиш тільки ти.', ru: 'Урок открывается на одной странице, её показываешь через Zoom или Meet. Ответы, переводы и подсказки открываются в отдельном пульте учителя, который видишь только ты.', en: 'The lesson opens on one page that you share in Zoom or Meet. Answers, translations and hints open in a separate teacher panel only you see.' } },
  { q: { uk: 'Учням теж треба платити?', ru: 'Ученикам тоже нужно платить?', en: 'Do my students have to pay?' }, a: { uk: 'Ні. Учні вчителя користуються своїм кабінетом без оплати.', ru: 'Нет. Ученики учителя пользуются своим кабинетом без оплаты.', en: 'No. A teacher’s students use their dashboard at no cost.' } },
  { q: { uk: 'Чи можна вести дітей і дорослих?', ru: 'Можно ли вести детей и взрослых?', en: 'Can I teach both kids and adults?' }, a: { uk: 'Так. Уроки розбиті за рівнями й віком: діти, підлітки, дорослі, а також підготовка до НМТ.', ru: 'Да. Уроки разбиты по уровням и возрасту: дети, подростки, взрослые, а также подготовка к НМТ.', en: 'Yes. Lessons are sorted by level and age: kids, teens, adults, plus NMT (Ukrainian school exam) prep.' } },
  { q: { uk: 'Чи можна додавати свої уроки й завдання?', ru: 'Можно ли добавлять свои уроки и задания?', en: 'Can I add my own lessons and tasks?' }, a: { uk: 'Так. Є конструктор уроків: тексти, вправи, аудіо, відео. Готовий урок з бібліотеки теж можна змінити під себе.', ru: 'Да. Есть конструктор уроков: тексты, упражнения, аудио, видео. Готовый урок из библиотеки тоже можно изменить под себя.', en: 'Yes. There is a lesson builder: texts, exercises, audio, video. You can also adapt any ready lesson from the library.' } },
  { q: { uk: 'Що бачить учень?', ru: 'Что видит ученик?', en: 'What does the student see?' }, a: { uk: 'Свій розклад, домашку, словник від тебе, ігри зі своїми словами і монетки.', ru: 'Своё расписание, домашку, словарь от тебя, игры со своими словами и монетки.', en: 'Their schedule, homework, the word list from you, games with their words and coins.' } },
  { q: { uk: 'Скільки коштує?', ru: 'Сколько стоит?', en: 'How much does it cost?' }, a: { uk: 'Зараз усе відкрито. Тарифи запрацюють пізніше, ми попередимо заздалегідь.', ru: 'Сейчас всё открыто. Тарифы заработают позже, мы предупредим заранее.', en: 'Everything is open right now. Plans will start later, and we will tell you in advance.' } },
];

export default function ForTeachersPage() {
  const t = tr();
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero" data-stickers="6">
        <div className="mu-container">
          <Kit id="il-cat-teacher" className="kit-hero" />
          <h1>{t({ uk: 'Усе для уроків англійської', ru: 'Всё для уроков английского', en: 'Everything for English lessons' })} <em>{t({ uk: 'в одному кабінеті.', ru: 'в одном кабинете.', en: 'in one dashboard.' })}</em></h1>
          <p>{t({ uk: 'Учні, розклад, готові уроки й домашка. Домашку надсилаєш посиланням, учню не потрібна реєстрація.', ru: 'Ученики, расписание, готовые уроки и домашка. Домашку отправляешь ссылкой, ученику не нужна регистрация.', en: 'Students, schedule, ready lessons and homework. Open a lesson and teach, no prep.' })}</p>
          <div className="mu-hero__cta">
            <Link href="/sign-up?role=teacher" className="mu-btn mu-btn--lime mu-btn--lg">
              {t({ uk: 'Створити кабінет', ru: 'Создать кабинет', en: 'Create a dashboard' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span>
            </Link>
            <Link href="/lessons" className="mu-btn mu-btn--blue mu-btn--lg">{t({ uk: 'Подивитися уроки', ru: 'Посмотреть уроки', en: 'See the lessons' })}</Link>
          </div>
        </div>
      </section>

      <section className="mu-section" style={{ paddingTop: 24 }}>
        <div className="mu-container">
          <h2 className="sr-only">{t({ uk: 'Що є в кабінеті вчителя', ru: 'Что есть в кабинете учителя', en: 'What the teacher dashboard has' })}</h2>
          <div className="mu-cards">
            {GROUPS.map((g) => (
              <div key={g.id} id={g.id} className="mu-card" style={{ scrollMarginTop: 110 }}>
                <div className="mu-card__icon"><Icon id={g.icon} /></div>
                <h3 className="mu-card__title">{t(g.title)}</h3>
                <ul className="mu-ticks">{g.pts.map((x) => <li key={x.uk}>{t(x)}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mu-hero__note" style={{ textAlign: 'center', marginTop: 28 }}><Link href="/pricing/pro">{t({ uk: 'Зараз усе безкоштовно. Що входить у тарифи', ru: 'Сейчас всё бесплатно. Что входит в тарифы', en: 'Everything is free right now. What the plans include' })}</Link></p>
        </div>
      </section>

      <section className="mu-section ft-look">
        <div className="mu-container">
          <div className="mu-section__head">
            <h2 className="mu-section__title">{t({ uk: 'Як це', ru: 'Как это', en: 'What it' })} <em>{t({ uk: 'виглядає.', ru: 'выглядит.', en: 'looks like.' })}</em></h2>
          </div>
          <div className="ft-shots">
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/teach/lesson.webp" width={1100} height={831} loading="lazy" alt={t({ uk: 'Готовий урок Murly на одній сторінці', ru: 'Готовый урок Murly на одной странице', en: 'A ready Murly lesson on one page' })} />
              <figcaption>{t({ uk: 'Урок на одній сторінці: слова, граматика, текст, гра', ru: 'Урок на одной странице: слова, грамматика, текст, игра', en: 'A lesson on one page: words, grammar, text, game' })}</figcaption>
            </figure>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/teach/homework.webp" width={1100} height={840} loading="lazy" alt={t({ uk: 'Домашка учня з автоперевіркою', ru: 'Домашка ученика с автопроверкой', en: 'Student homework with auto-check' })} />
              <figcaption>{t({ uk: 'Домашка перевіряється сама, ти бачиш результат', ru: 'Домашка проверяется сама, ты видишь результат', en: 'Homework checks itself, you see the result' })}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          <div className="mu-section__head">
            <h2 className="mu-section__title">{t({ uk: 'Нові', ru: 'Новые', en: 'New' })} <em>{t({ uk: 'уроки.', ru: 'уроки.', en: 'lessons.' })}</em></h2>
          </div>
          <div className="lc-grid ft-new">
            {localizeLesson(BATCH_12.filter((p) => NEW_IDS.includes(p.id)), t.lang).map(toCard).map((p) => <LessonCard key={p.id} p={p} href={`/lessons/${p.id.replace(/^lib-/, '')}`} fav={false} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link href="/lessons" className="mu-btn mu-btn--blue">{t({ uk: 'Усі уроки', ru: 'Все уроки', en: 'All lessons' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span></Link>
          </div>
        </div>
      </section>

      <section className="mu-section" id="how" data-stickers="4" style={{ scrollMarginTop: 90 }}>
        <div className="mu-container">
          <div className="mu-section__head">
            <h2 className="mu-section__title">{t({ uk: 'Як це', ru: 'Как это', en: 'How it' })} <em>{t({ uk: 'працює.', ru: 'работает.', en: 'works.' })}</em></h2>
          </div>
          <div className="mu-steps">
            {STEPS.map((s) => (
              <div key={s.n} className="mu-step">
                <span className="mu-step__ic"><Icon id={s.icon} /></span>
                <div className="mu-step__num">{s.n}</div>
                <h3 className="mu-step__title">{t(s.title)}</h3>
                <p className="mu-step__text">{t(s.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          <div className="mu-section__head">
            <h2 className="mu-section__title">{t({ uk: 'Питання', ru: 'Вопросы', en: 'Teacher' })} <em>{t({ uk: 'вчителів.', ru: 'учителей.', en: 'questions.' })}</em></h2>
          </div>
          <Faq items={FAQ.map((f) => ({ q: t(f.q), a: t(f.a) }))} />
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link href="/sign-up?role=teacher" className="mu-btn mu-btn--tomato mu-btn--lg">
              {t({ uk: 'Створити кабінет', ru: 'Создать кабинет', en: 'Create a dashboard' })}<span className="mu-btn__arrow mu-btn__arrow--lime"><Icon id="e-arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      <RelatedPosts slugs={['igry-dlya-onlajn-uroku-anglijskoyi', 'temy-dlya-rozmovy-anglijskoyu', 'skilky-braty-za-urok-repetytoru-2026']} />
      <SiteFooter note={false} />
      <Stickers />
    </>
  );
}
