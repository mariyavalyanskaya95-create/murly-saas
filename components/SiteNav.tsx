'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import Icon from './Icon';
import NavSearch from './NavSearch';
import { LangSelect, LangSwitch, useT } from './LangProvider';
import type { T } from '@/lib/i18n';
import Kit from '@/components/Kit';

// Головні розділи: видно завжди
const TOP: { href: string; label: T }[] = [
  { href: '/for-teachers', label: { uk: 'Вчителям', ru: 'Учителям', en: 'Teachers' } },
  { href: '/lessons', label: { uk: 'Уроки', ru: 'Уроки', en: 'Lessons' } },
  { href: '/games', label: { uk: 'Ігри', ru: 'Игры', en: 'Games' } },
  { href: '/nmt', label: { uk: 'НМТ', ru: 'НМТ', en: 'NMT' } },
];

// Усе, що є на сайті: відкривається кнопкою «Меню»
const MENU: { title: T; items: { href: string; icon: string; label: T; text: T; soon?: boolean }[] }[] = [
  {
    title: { uk: 'Вчитися самому', ru: 'Учиться самому', en: 'Learn on your own' },
    items: [
      { href: '/learn', icon: 'd-spark', label: { uk: 'Усі матеріали', ru: 'Все материалы', en: 'All materials' }, text: { uk: 'За навичками й рівнем A1-C1', ru: 'По навыкам и уровню A1-C1', en: 'By skill and level A1-C1' } },
      { href: '/level-test', icon: 'e-trophy', label: { uk: 'Тест на рівень', ru: 'Тест на уровень', en: 'Level test' }, text: { uk: 'A1-C1 за 10 хвилин, для дітей гра', ru: 'A1-C1 за 10 минут, для детей игра', en: 'A1-C1 in 10 minutes, a game for kids' } },
      { href: '/challenge', icon: 'e-flame', label: { uk: 'Челендж на канікули', ru: 'Челлендж на каникулы', en: 'Holiday challenge' }, text: { uk: '10 днів по 15 хвилин, безкоштовно', ru: '10 дней по 15 минут, бесплатно', en: '10 days, 15 minutes a day, free' } },
      { href: '/songs', icon: 'e-speak', label: { uk: 'Пісні', ru: 'Песни', en: 'Songs' }, text: { uk: 'Taylor Swift, Katy Perry, The Weeknd: вирази й квізи', ru: 'Taylor Swift, Katy Perry, The Weeknd: выражения и квизы', en: 'Taylor Swift, Katy Perry, The Weeknd: phrases and quizzes' } },
      { href: '/cartoons', icon: 'e-speak', label: { uk: 'Мультики', ru: 'Мультики', en: 'Cartoons' }, text: { uk: 'Peppa Pig, Bluey, Numberblocks: фрази й поради', ru: 'Peppa Pig, Bluey, Numberblocks: фразы и советы', en: 'Peppa Pig, Bluey, Numberblocks: phrases and tips' } },
      { href: '/shorts', icon: 'e-mic', label: { uk: 'Короткі уроки', ru: 'Короткие уроки', en: 'Short lessons' }, text: { uk: 'Хвилинні відео від вчителів', ru: 'Минутные видео от учителей', en: 'One-minute videos from teachers' } },
      { href: '/heroes', icon: 'c-cat-sit', label: { uk: 'Історії з героями', ru: 'Истории с героями', en: 'Stories with characters' }, text: { uk: 'Кіт Бісквітик, лінивець Мо, Пеппер, бабуся Джиджі', ru: 'Кот Бисквитик, ленивец Мо, Пеппер, бабушка Джиджи', en: 'Biscuit, Mo the sloth, Pepper, Grandma Gigi' } },
      { href: '/stories', icon: 'e-head', label: { uk: 'Історії й серіали', ru: 'Истории и сериалы', en: 'Stories and series' }, text: { uk: 'Історії, аудіо, аудіосеріали', ru: 'Истории, аудио, аудиосериалы', en: 'Stories, audio, audio series' } },
      { href: '/lessons', icon: 'e-board', label: { uk: 'Уроки', ru: 'Уроки', en: 'Lessons' }, text: { uk: 'Готові уроки A1-C1, відкриваються одразу', ru: 'Готовые уроки A1-C1, открываются сразу', en: 'Ready-made A1-C1 lessons, open right away' } },
      { href: '/games', icon: 'e-trophy', label: { uk: 'Ігри', ru: 'Игры', en: 'Games' }, text: { uk: 'Murly Island, боулінг, квести й ігри зі словами', ru: 'Murly Island, боулинг, квесты и игры со словами', en: 'Murly Island, bowling, quests and word games' } },
      { href: '/cheatsheets', icon: 'c-cat-glass', label: { uk: 'Шпаргалки з котиками', ru: 'Шпаргалки с котиками', en: 'Cheat sheets with cats' }, text: { uk: '12 часів, слова-конструктори, A1 проти C1', ru: '12 времён, слова-конструкторы, A1 против C1', en: '12 tenses, compound words, A1 vs C1' } },
      { href: '/grammar', icon: 'e-abc', label: { uk: 'Граматика', ru: 'Грамматика', en: 'Grammar' }, text: { uk: '67 тем і тренажери на 100 завдань', ru: '67 тем и тренажёры на 100 заданий', en: '67 topics and 100-task trainers' } },
      { href: '/grammar-book', icon: 'e-book', label: { uk: 'Книга граматики', ru: 'Книга грамматики', en: 'Grammar book' }, text: { uk: 'Правило і вправи з кумедними картинками', ru: 'Правило и упражнения со смешными картинками', en: 'Rules and practice with funny pictures' } },
      { href: '/irregular-verbs', icon: 'e-book', label: { uk: 'Неправильні дієслова', ru: 'Неправильные глаголы', en: 'Irregular verbs' }, text: { uk: 'Таблиця з озвучкою, картки й ігри', ru: 'Таблица с озвучкой, карточки и игры', en: 'Voiced table, cards and games' } },
    ],
  },
  {
    title: { uk: 'НМТ', ru: 'НМТ', en: 'NMT exam' },
    items: [
      { href: '/nmt/mock', icon: 'e-trophy', label: { uk: 'Пробні НМТ', ru: 'Пробные НМТ', en: 'Mock NMT tests' }, text: { uk: '20 тестів як на іспиті, з розбором «Чому так?»', ru: '20 тестов как на экзамене, с разбором «Почему так?»', en: '20 exam-style tests with «Why?» explanations' } },
      { href: '/bonus/nmt-checklist', icon: 'e-pencil', label: { uk: 'НМТ: чек-листи', ru: 'НМТ: чек-листы', en: 'NMT checklists' }, text: { uk: 'План підготовки і безкоштовні вправи', ru: 'План подготовки и бесплатные упражнения', en: 'A prep plan and free drills' } },
    ],
  },
  {
    title: { uk: 'З учителем', ru: 'С учителем', en: 'With a teacher' },
    items: [
      { href: '/feed', icon: 'd-team', label: { uk: 'Знайти вчителя', ru: 'Найти учителя', en: 'Find a teacher' }, text: { uk: 'Стрічка відео від вчителів і запити учнів', ru: 'Лента видео от учителей и запросы учеников', en: 'Teacher videos and student requests' } },
      { href: '/teachers', icon: 'e-board', label: { uk: 'Усі вчителі', ru: 'Все учителя', en: 'All teachers' }, text: { uk: 'Пробний урок онлайн, без комісій', ru: 'Пробный урок онлайн, без комиссий', en: 'Online trial lesson, no fees' } },
      { href: '/#code', icon: 'd-lock', label: { uk: 'Є код від учителя?', ru: 'Есть код от учителя?', en: 'Have a teacher code?' }, text: { uk: 'Приєднатися і бачити домашку', ru: 'Присоединиться и видеть домашку', en: 'Join and see your homework' } },
      { href: '/lessons', icon: 'e-board', label: { uk: 'Готові уроки', ru: 'Готовые уроки', en: 'Ready-made lessons' }, text: { uk: 'Версія учня і версія вчителя', ru: 'Версия ученика и версия учителя', en: 'Student’s and teacher’s versions' } },
      { href: '/game-lessons', icon: 'e-trophy', label: { uk: 'Уроки за іграми', ru: 'Уроки по играм', en: 'Game-based lessons' }, text: { uk: 'Minecraft, Roblox, мода, будівництво', ru: 'Minecraft, Roblox, мода, стройка', en: 'Minecraft, Roblox, fashion, building' } },
      { href: '/activities', icon: 'e-speak', label: { uk: 'Розмовні activities', ru: 'Разговорные activities', en: 'Speaking activities' }, text: { uk: 'Картки, слайди і PDF для уроку', ru: 'Карточки, слайды и PDF для урока', en: 'Cards, slides and PDF for class' } },
    ],
  },
  {
    title: { uk: 'Murly', ru: 'Murly', en: 'Murly' },
    items: [
      { href: '/baby-english', icon: 'c-cat-sit', label: { uk: 'Англійська з малюком', ru: 'Английский с малышом', en: 'English with little ones' }, text: { uk: 'Поради, казки, ігри для друку 0-7', ru: 'Советы, сказки, игры для печати 0-7', en: 'Tips, stories, printable games 0-7' } },
      { href: '/shop', icon: 'd-cup', label: { uk: 'Магазин', ru: 'Магазин', en: 'Shop' }, text: { uk: 'Матеріали для друку від 85 ₴', ru: 'Материалы для печати от 85 ₴', en: 'Printables from 85 ₴' } },
      { href: '/thanks', icon: 'd-heart', label: { uk: 'Подякувати Murly', ru: 'Сказать спасибо', en: 'Say thanks' }, text: { uk: 'Будь-яка сума, як на каву', ru: 'Любая сумма, как на кофе', en: 'Any amount, like a coffee' } },
      { href: '/pricing', icon: 'd-money', label: { uk: 'Тарифи', ru: 'Тарифы', en: 'Pricing' }, text: { uk: 'Від 0 ₴, міні-продукти', ru: 'От 0 ₴, мини-продукты', en: 'From 0 ₴, mini products' } },
      { href: '/blog', icon: 'e-book', label: { uk: 'Блог', ru: 'Блог', en: 'Blog' }, text: { uk: 'Статті для вчителів, учнів і батьків', ru: 'Статьи для учителей, учеников и родителей', en: 'Articles for teachers, students and parents' } },
      { href: '/about', icon: 'c-cat', label: { uk: 'Про нас', ru: 'О нас', en: 'About us' }, text: { uk: 'Чотири правила Murly', ru: 'Четыре правила Murly', en: 'Murly’s four rules' } },
      { href: '/contact', icon: 'd-phone', label: { uk: 'Контакти', ru: 'Контакты', en: 'Contact' }, text: { uk: 'Пошта і часті питання', ru: 'Почта и частые вопросы', en: 'Email and FAQ' } },
    ],
  },
];

export default function SiteNav() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);
  // на телефоні групи меню згортаються, а пошук фільтрує пункти
  const [groups, setGroups] = useState<number[]>([0]);
  const [q, setQ] = useState('');
  const closeSearch = useCallback(() => setSearch(false), []);
  const path = usePathname();
  useEffect(() => { setOpen(false); setSearch(false); }, [path]);
  useEffect(() => { if (!open) setQ(''); }, [open]);
  const needle = q.trim().toLowerCase();
  const hit = (it: (typeof MENU)[number]['items'][number]) => !needle || [it.label, it.text].some((x) => Object.values(x).some((v) => String(v).toLowerCase().includes(needle)));
  const toggle = (i: number) => setGroups((g) => (g.includes(i) ? g.filter((x) => x !== i) : [...g, i]));
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    document.body.classList.add('mu-noscroll');
    return () => { window.removeEventListener('keydown', onKey); document.body.classList.remove('mu-noscroll'); };
  }, [open]);

  return (
    <nav className={`mu-nav ${open ? 'is-open' : ''} ${search ? 'is-search' : ''}`} aria-label={t({ uk: 'Головне меню', ru: 'Главное меню', en: 'Main menu' })}>
      <div className="mu-nav__inner">
        <Link href="/" className="mu-logo" aria-label={t({ uk: 'Murly, на головну', ru: 'Murly, на главную', en: 'Murly, home' })}>
          MUR<Kit id="st-cat-blep" className="mu-logo__cat" />LY
        </Link>
        <div className="mu-nav__links">
          {TOP.map((l) => <Link key={l.href} href={l.href} className={path === l.href ? 'is-on' : ''}>{t(l.label)}</Link>)}
        </div>
        <div className="mu-nav__cta">
          <NavSearch open={search} onOpen={() => { setSearch(true); setOpen(false); }} onClose={closeSearch} />
          <LangSwitch className="mu-nav__desk" />
          <LangSelect className="mu-nav__mob" />
          <SignedOut>
            <Link href="/sign-in" className="mu-nav__login"><Icon id="c-paw" />{t({ uk: 'Увійти', ru: 'Войти', en: 'Log in' })}</Link>
            <Link href="/sign-up" className="mu-btn mu-btn--lime mu-nav__desk">
              {t({ uk: 'Почати', ru: 'Начать', en: 'Start' })}
              <span className="mu-btn__arrow"><Icon id="e-arrow" /></span>
            </Link>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard" className="mu-btn mu-btn--lime mu-nav__cab"><span className="mu-nav__cab-l">{t({ uk: 'Мій кабінет', ru: 'Мой кабинет', en: 'My dashboard' })}</span><span className="mu-nav__cab-s">{t({ uk: 'Кабінет', ru: 'Кабинет', en: 'Account' })}</span></Link>
            <UserButton />
          </SignedIn>
          <button className="mu-menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mu-mega" aria-label={open ? t({ uk: 'Закрити меню', ru: 'Закрыть меню', en: 'Close menu' }) : t({ uk: 'Усі матеріали', ru: 'Все материалы', en: 'All materials' })}>
            <span className="mu-burger" aria-hidden="true"><span /><span /><span /></span>
            <span className="mu-menu-btn__txt">{open ? t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' }) : t({ uk: 'Усі матеріали', ru: 'Все материалы', en: 'All materials' })}</span>
          </button>
        </div>
      </div>
      {open && (
        <div className="mu-mega" id="mu-mega">
          <SignedOut>
            <div className="mu-mega__auth mu-mega__auth--top">
              <Link href="/sign-in" className="mu-btn" onClick={() => setOpen(false)}>{t({ uk: 'Увійти в кабінет', ru: 'Войти в кабинет', en: 'Log in' })}</Link>
              <Link href="/sign-up" className="mu-btn mu-btn--lime" onClick={() => setOpen(false)}>{t({ uk: 'Почати безкоштовно', ru: 'Начать бесплатно', en: 'Start for free' })}</Link>
            </div>
          </SignedOut>
          <SignedIn>
            <div className="mu-mega__auth mu-mega__auth--top"><Link href="/dashboard" className="mu-btn mu-btn--lime" onClick={() => setOpen(false)}>{t({ uk: 'Мій кабінет', ru: 'Мой кабинет', en: 'My dashboard' })}</Link></div>
          </SignedIn>
          <div className="mu-mega__top">
            <LangSwitch />
            {TOP.map((l) => <Link key={l.href} href={l.href} className="g-chip" onClick={() => setOpen(false)}>{t(l.label)}</Link>)}
          </div>
          <label className="mu-mega__find">
            <Icon id="d-seo" />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t({ uk: 'Знайти в меню: пісні, НМТ, ігри', ru: 'Найти в меню: песни, НМТ, игры', en: 'Find in menu: songs, NMT, games' })} aria-label={t({ uk: 'Знайти в меню', ru: 'Найти в меню', en: 'Find in menu' })} />
          </label>
          <div className={`mu-mega__grid ${needle ? 'is-find' : ''}`}>
            {MENU.map((g, gi) => {
              const items = g.items.filter(hit);
              if (needle && !items.length) return null;
              const on = needle || groups.includes(gi);
              return (
                <div key={g.title.uk} className={`mu-mega__col ${on ? 'is-open' : ''}`}>
                  <h3><button type="button" className="mu-mega__head" aria-expanded={Boolean(on)} onClick={() => toggle(gi)}>{t(g.title)}<span className="mu-mega__n">{items.length}</span><span className="mu-mega__chev" aria-hidden="true" /></button></h3>
                  {items.map((it) => (
                    <Link key={it.label.uk} href={it.href} className={`mu-mega__item ${it.soon ? 'is-soon' : ''}`} onClick={() => setOpen(false)}>
                      <span className="mu-mega__ic"><Icon id={it.icon} /></span>
                      <span><b>{t(it.label)}</b><small>{t(it.text)}</small></span>
                    </Link>
                  ))}
                </div>
              );
            })}
            {needle && !MENU.some((g) => g.items.some(hit)) && <p className="mu-mega__none">{t({ uk: 'Нічого не знайшли. Спробуй інше слово або пошук по сайту.', ru: 'Ничего не нашли. Попробуй другое слово или поиск по сайту.', en: 'Nothing found. Try another word or the site search.' })}</p>}
          </div>
        </div>
      )}
    </nav>
  );
}
