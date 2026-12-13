import Link from 'next/link';
import FullSiteToggle from '@/components/FullSiteToggle';
import { alt } from '@/lib/seo';
import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import JoinCode from '@/components/JoinCode';
import { tr } from '@/lib/i18n-server';
import type { T } from '@/lib/i18n';
import Kit from '@/components/Kit';
import Tour from '@/components/Tour';
import HomeContinue from '@/components/home/HomeContinue';
import { SITE_TOUR } from '@/lib/tours';

export function generateMetadata(): Metadata {
  const t = tr();
  const title = t({ uk: 'Murly (Мурлі): англійська онлайн для дітей і дорослих', ru: 'Murly (Мурли): английский онлайн для детей и взрослых', en: 'Murly: online English for kids, teens and adults' });
  const description = t({
    uk: 'Мурлі (Murly), платформа англійської: готові уроки, домашка-гра, граматика, пробні НМТ і кабінет вчителя з розкладом.',
    ru: 'Мурли (Murly), платформа английского: готовые уроки, домашка-игра, грамматика, пробные НМТ и кабинет учителя с расписанием.',
    en: 'An English platform: ready lessons, homework as a game, grammar, NMT mock tests and a teacher dashboard with a schedule.',
  });
  return {
    title, description,
    alternates: alt('/'),
    openGraph: { title, description, type: 'website', siteName: 'Murly', url: '/' },
  };
}

// Хто ти: три дороги, у кожній одне посилання
const ROLES: { id: string; kit: string; mod: string; who: T; line: T; link: { href: string; label: T } }[] = [
  {
    id: 'teachers', kit: 'st-cat-coffee', mod: 'hp-role--a',
    who: { uk: 'Вчителю', ru: 'Учителю', en: 'For teachers' },
    line: { uk: 'Учні, розклад, готові уроки й домашка з автоперевіркою в одному кабінеті.', ru: 'Ученики, расписание, готовые уроки и домашка с автопроверкой в одном кабинете.', en: 'Students, schedule, ready lessons and auto-checked homework in one place.' },
    link: { href: '/sign-up?role=teacher', label: { uk: 'Створити кабінет', ru: 'Создать кабинет', en: 'Create a dashboard' } },
  },
  {
    id: 'students', kit: 'st-boy-backpack', mod: 'hp-role--b',
    who: { uk: 'Учню і батькам', ru: 'Ученику и родителям', en: 'Students and parents' },
    line: { uk: 'Домашка-гра, свій словник і монетки за навчання. Для дітей з 6 років.', ru: 'Домашка-игра, свой словарь и монетки за учёбу. Для детей с 6 лет.', en: 'Homework as a game, your own word list and coins for learning. From age 6.' },
    link: { href: '/sign-up?role=student', label: { uk: 'Почати вчитися', ru: 'Начать учиться', en: 'Start learning' } },
  },
  {
    id: 'nmt', kit: 'st-cat-cool', mod: 'hp-role--c',
    who: { uk: 'До НМТ і дорослим', ru: 'К НМТ и взрослым', en: 'NMT and adults' },
    line: { uk: '20 пробних НМТ з розбором, граматика простими словами й тексти з аудіо.', ru: '20 пробных НМТ с разбором, грамматика простыми словами и тексты с аудио.', en: '20 NMT mock tests with explanations, simple grammar and texts with audio.' },
    link: { href: '/nmt', label: { uk: 'Готуватися до НМТ', ru: 'Готовиться к НМТ', en: 'Prepare for the NMT' } },
  },
];

// Що всередині: чотири головні речі, решта в каталозі
const INSIDE: { icon: string; href: string; title: T; line: T }[] = [
  { icon: 'e-board', href: '/lessons', title: { uk: 'Уроки', ru: 'Уроки', en: 'Lessons' }, line: { uk: 'Готові уроки на 60 хвилин, A1-C1. Відкрив і ведеш.', ru: 'Готовые уроки на 60 минут, A1-C1. Открыл и ведёшь.', en: 'Ready 60-minute lessons, A1-C1. Open and teach.' } },
  { icon: 'e-pencil', href: '/for-teachers#homework', title: { uk: 'Домашка', ru: 'Домашка', en: 'Homework' }, line: { uk: 'Задаєш у один клік, перевіряється сама.', ru: 'Задаёшь в один клик, проверяется сама.', en: 'Set it in one click, it checks itself.' } },
  { icon: 'd-rocket', href: '/games', title: { uk: 'Ігри', ru: 'Игры', en: 'Games' }, line: { uk: 'Ігри зі словами учня і своє 3D-містечко.', ru: 'Игры со словами ученика и свой 3D-городок.', en: 'Games with the student’s words and a 3D town.' } },
  { icon: 'e-trophy', href: '/nmt', title: { uk: 'НМТ', ru: 'НМТ', en: 'NMT' }, line: { uk: 'Пробні тести як на іспиті, з поясненнями.', ru: 'Пробные тесты как на экзамене, с объяснениями.', en: 'Exam-style mock tests with explanations.' } },
];

const HOW: { img: string; title: T; text: T }[] = [
  { img: '/teach/students.webp', title: { uk: 'Створи кабінет', ru: 'Создай кабинет', en: 'Create a dashboard' }, text: { uk: 'Додай учнів і надішли кожному код.', ru: 'Добавь учеников и отправь каждому код.', en: 'Add students and send each one a code.' } },
  { img: '/teach/vocab.webp', title: { uk: 'Проведи урок', ru: 'Проведи урок', en: 'Teach the lesson' }, text: { uk: 'Відкрий готовий урок і покажи екран учню.', ru: 'Открой готовый урок и покажи экран ученику.', en: 'Open a ready lesson and share your screen.' } },
  { img: '/teach/homework.webp', title: { uk: 'Задай домашку', ru: 'Задай домашку', en: 'Set homework' }, text: { uk: 'Учень грає, отримує монетки, ти бачиш результат.', ru: 'Ученик играет, получает монетки, ты видишь результат.', en: 'The student plays, earns coins, you see the result.' } },
];

// Телефон: вчитися самому (з телефону кабінетом ніхто не працює, тому тут лише навчання)
const SELF: { icon: string; href: string; title: T; line: T }[] = [
  { icon: 'e-board', href: '/lessons', title: { uk: 'Уроки', ru: 'Уроки', en: 'Lessons' }, line: { uk: 'Завдання з перевіркою', ru: 'Задания с проверкой', en: 'Tasks that check themselves' } },
  { icon: 'e-book', href: '/heroes', title: { uk: 'Історії', ru: 'Истории', en: 'Stories' }, line: { uk: 'Тапни слово, побач переклад', ru: 'Тапни слово, увидишь перевод', en: 'Tap a word to translate' } },
  { icon: 'e-cap', href: '/level-test', title: { uk: 'Тест на рівень', ru: 'Тест на уровень', en: 'Level test' }, line: { uk: '10 хвилин', ru: '10 минут', en: '10 minutes' } },
  { icon: 'e-pencil', href: '/grammar', title: { uk: 'Граматика', ru: 'Грамматика', en: 'Grammar' }, line: { uk: 'Просто і з тренажерами', ru: 'Просто и с тренажёрами', en: 'Simple, with drills' } },
  { icon: 'e-game', href: '/games', title: { uk: 'Ігри', ru: 'Игры', en: 'Games' }, line: { uk: 'Слова в грі', ru: 'Слова в игре', en: 'Words in games' } },
  { icon: 'e-trophy', href: '/nmt', title: { uk: 'НМТ', ru: 'НМТ', en: 'NMT' }, line: { uk: 'Пробні тести', ru: 'Пробные тесты', en: 'Mock tests' } },
];

const NUMS: { n: string; label: T }[] = [
  { n: '140+', label: { uk: 'готових уроків', ru: 'готовых уроков', en: 'ready lessons' } },
  { n: '67', label: { uk: 'тем граматики', ru: 'тем грамматики', en: 'grammar topics' } },
  { n: '20', label: { uk: 'пробних НМТ', ru: 'пробных НМТ', en: 'NMT mock tests' } },
  { n: '23', label: { uk: 'книжки з перекладом', ru: 'книжки с переводом', en: 'books with translation' } },
];

export default function HomePage() {
  const t = tr();
  return (
    <main id="main" className="mk-main">
      <SiteNav />

      {/* 1. Перший екран: одна обіцянка, одна кнопка, справжній кабінет */}
      <section className="hp-hero">
        <div className="mu-container hp-hero__grid">
          <div className="hp-hero__text">
            <h1 className="hp-hero__title">
              {t({ uk: 'Англійська, яку ', ru: 'Английский, который ', en: 'English you ' })}
              <em>{t({ uk: 'хочеться', ru: 'хочется', en: 'actually want' })}</em>
              {t({ uk: ' вчити', ru: ' учить', en: ' to learn' })}
            </h1>
            <p className="hp-hero__lead hp-desk">{t({ uk: 'Обери готовий урок, проведи його і задай домашку-гру в один клік.', ru: 'Выбери готовый урок, проведи его и задай домашку-игру в один клик.', en: 'Pick a ready lesson, teach it and set game homework in one click.' })}</p>
            <p className="hp-hero__lead hp-mob">{t({ uk: 'Уроки, історії та ігри. Вчись сам прямо з телефону.', ru: 'Уроки, истории и игры. Учись сам прямо с телефона.', en: 'Lessons, stories and games. Learn on your own, right from your phone.' })}</p>
            <div className="hp-hero__cta">
              <Link href="/sign-up" className="mu-btn mu-btn--ink mu-btn--lg hp-desk">{t({ uk: 'Почати безкоштовно', ru: 'Начать бесплатно', en: 'Start for free' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span></Link>
              <Link href="/lessons" className="mu-btn mu-btn--ink mu-btn--lg hp-mob">{t({ uk: 'Почати вчитися', ru: 'Начать учиться', en: 'Start learning' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span></Link>
              <Link href="/#code" className="mu-textlink hp-desk">{t({ uk: 'Я учень, маю код', ru: 'Я ученик, есть код', en: 'I’m a student with a code' })}</Link>
              <Link href="/#code-m" className="mu-textlink hp-mob">{t({ uk: 'Я учень, маю код', ru: 'Я ученик, есть код', en: 'I’m a student with a code' })}</Link>
            </div>
          </div>
          <div className="hp-hero__shot" aria-hidden="true">
            <Kit id="st-cat-blep" className="hp-hero__cat" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hp-shot hp-shot--main" src="/teach/students.webp" alt="" width={1257} height={799} fetchPriority="high" decoding="async" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hp-shot hp-shot--side" src="/teach/homework.webp" alt="" width={1100} height={840} loading="lazy" />
          </div>
        </div>
      </section>

      <HomeContinue />

      {/* Телефон: шість дверей у навчання замість розповіді про кабінет */}
      <section className="hp-self hp-mob" aria-labelledby="hp-self-h">
        <div className="mu-container">
          <h2 id="hp-self-h" className="hp-h2">{t({ uk: 'Вчись сам', ru: 'Учись сам', en: 'Learn on your own' })}</h2>
          <div className="hp-self__grid">
            {SELF.map((f) => (
              <Link key={f.href} href={f.href} className="hp-self__tile">
                <span className="hp-tile__ic"><Icon id={f.icon} /></span>
                <b>{t(f.title)}</b>
                <span>{t(f.line)}</span>
              </Link>
            ))}
          </div>
          <div id="code-m" className="hp-code hp-self__code"><JoinCode /></div>
          <p className="hp-self__teach">{t({ uk: 'Ти вчитель? Кабінет зручніше відкривати з комп’ютера.', ru: 'Ты учитель? Кабинет удобнее открывать с компьютера.', en: 'A teacher? The dashboard works best on a computer.' })} <Link href="/for-teachers" className="mu-textlink">{t({ uk: 'Що є для вчителя', ru: 'Что есть для учителя', en: 'What teachers get' })}</Link></p>
          <p className="hp-self__teach"><FullSiteToggle /></p>
        </div>
      </section>

      {/* 2. Хто ти */}
      <section className="hp-desk hp-sec" id="who">
        <div className="mu-container">
          <h2 className="hp-h2">{t({ uk: 'Для кого Murly', ru: 'Для кого Murly', en: 'Who Murly is for' })}</h2>
          <div className="hp-roles">
            {ROLES.map((r) => (
              <Link key={r.id} id={r.id} href={r.link.href} className={`hp-role ${r.mod}`}>
                <Kit id={r.kit} className="hp-role__kit" />
                <h3>{t(r.who)}</h3>
                <p>{t(r.line)}</p>
                <span className="hp-more">{t(r.link.label)}<Icon id="e-arrow" /></span>
              </Link>
            ))}
          </div>
          <div id="code" className="hp-code"><JoinCode /></div>
        </div>
      </section>

      {/* 3. Що всередині */}
      <section className="hp-desk hp-sec hp-sec--soft" id="features">
        <div className="mu-container">
          <h2 className="hp-h2">{t({ uk: 'Що всередині', ru: 'Что внутри', en: 'What’s inside' })}</h2>
          <div className="hp-tiles">
            {INSIDE.map((f) => (
              <Link key={f.href} href={f.href} className="hp-tile">
                <span className="hp-tile__ic"><Icon id={f.icon} /></span>
                <h3>{t(f.title)}</h3>
                <p>{t(f.line)}</p>
              </Link>
            ))}
          </div>
          <p className="hp-center"><Link href="/learn" className="mu-textlink">{t({ uk: 'Усі матеріали: граматика, книжки, пісні, словник', ru: 'Все материалы: грамматика, книжки, песни, словарь', en: 'All materials: grammar, books, songs, words' })}</Link></p>
        </div>
      </section>

      {/* 4. Як це працює */}
      <section className="hp-desk hp-sec" id="how">
        <div className="mu-container">
          <h2 className="hp-h2">{t({ uk: 'Як це працює', ru: 'Как это работает', en: 'How it works' })}</h2>
          <ol className="hp-how">
            {HOW.map((s, i) => (
              <li key={s.img} className="hp-how__step">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt="" loading="lazy" />
                <span className="hp-how__n">{i + 1}</span>
                <h3>{t(s.title)}</h3>
                <p>{t(s.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Цифри */}
      <section className="hp-desk hp-sec hp-sec--tight">
        <div className="mu-container">
          <ul className="hp-nums">
            {NUMS.map((x) => <li key={x.n}><b>{x.n}</b><span>{t(x.label)}</span></li>)}
          </ul>
        </div>
      </section>

      {/* 6. Один фінальний заклик */}
      <section className="hp-desk hp-sec">
        <div className="mu-container">
          <div className="hp-final">
            <Kit id="st-cat-heart" className="hp-final__cat" />
            <h2 className="hp-h2">{t({ uk: 'Спробуй перший урок сьогодні', ru: 'Попробуй первый урок сегодня', en: 'Try your first lesson today' })}</h2>
            <p>{t({ uk: 'Реєстрація займає хвилину.', ru: 'Регистрация занимает минуту.', en: 'Signing up takes a minute.' })}</p>
            <Link href="/sign-up" className="mu-btn mu-btn--ink mu-btn--lg">{t({ uk: 'Почати', ru: 'Начать', en: 'Get started' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span></Link>
          </div>
        </div>
      </section>

      {/* навчання по сайту лише за посиланням у футері, без вікна на першому екрані */}
      <Tour id="site" steps={SITE_TOUR} auto={false} />
      <SiteFooter note={false} fullToggle={false} />
    </main>
  );
}
