import Link from 'next/link';
import type { Metadata } from 'next';
import { alt } from '@/lib/seo';
import Icon from '@/components/Icon';
import Kit from '@/components/Kit';
import Stickers from '@/components/Stickers';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import Faq from '@/components/Faq';
import XmasWords, { type XmasWord } from '@/components/XmasWords';
import LessonCard from '@/components/lesson/LessonCard';
import { tr } from '@/lib/i18n-server';
import type { T } from '@/lib/i18n';
import { LIBRARY } from '@/lib/library';
import { localizeLesson } from '@/lib/content/lessons';
import { toCard } from '@/lib/plan-card';
import { PD_XMAS } from '@/lib/songs-pd-xmas';
import { SONGS_XMAS } from '@/lib/songs-xmas';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Різдво й Новий рік англійською: слова, уроки, пісні, кросворди | Murly', ru: 'Рождество и Новый год на английском: слова, уроки, песни, кроссворды | Murly', en: 'Christmas and New Year in English: words, lessons, songs, crosswords | Murly' }),
    description: t({
      uk: 'Новорічні й різдвяні слова англійською з перекладом і озвучкою, 13 готових святкових уроків для дітей, підлітків і дорослих, колядки з перекладом, зимові кросворди. Усе безкоштовно.',
      ru: 'Новогодние и рождественские слова на английском с переводом и озвучкой, 13 готовых праздничных уроков для детей, подростков и взрослых, колядки с переводом, зимние кроссворды. Всё бесплатно.',
      en: 'Christmas and New Year words with translation and audio, 13 ready holiday lessons for kids, teens and adults, carols with translation and winter crosswords.',
    }),
    alternates: alt('/christmas'),
  };
}

const LESSON_IDS: Record<'kids' | 'teens' | 'adults', string[]> = {
  kids: ['lib-kids-christmas-with-muffin', 'lib-kids-decorate-tree', 'lib-kids-santa-night', 'lib-kids-dear-santa', 'lib-kids-snowman-sea'],
  teens: ['lib-teens-pony-christmas', 'lib-teens-weird-traditions', 'lib-teens-worst-present', 'lib-teens-snowed-in', 'lib-teens-resolutions'],
  adults: ['lib-adults-christmas-back-in-the-day', 'lib-adults-secret-santa', 'lib-adults-hygge-home', 'lib-adults-holiday-survival', 'lib-adults-new-year-new-me'],
};
const AGE: Record<string, T> = { kids: { uk: 'Дітям', ru: 'Детям', en: 'Kids' }, teens: { uk: 'Підліткам', ru: 'Подросткам', en: 'Teens' }, adults: { uk: 'Дорослим', ru: 'Взрослым', en: 'Adults' } };

const WORDS: XmasWord[] = [
  { en: 'Merry Christmas!', uk: 'Веселого Різдва!', ru: 'Счастливого Рождества!', ex: 'Merry Christmas, Grandma!' },
  { en: 'Happy New Year!', uk: 'З Новим роком!', ru: 'С Новым годом!', ex: 'Happy New Year, everyone!' },
  { en: 'a Christmas tree', uk: 'ялинка', ru: 'ёлка', ex: 'We decorate the Christmas tree together.' },
  { en: 'a present', uk: 'подарунок', ru: 'подарок', ex: 'There are lots of presents under the tree.' },
  { en: 'to wrap', uk: 'загортати (подарунок)', ru: 'заворачивать (подарок)', ex: 'Mum wraps the presents at night.' },
  { en: 'to unwrap', uk: 'розгортати', ru: 'разворачивать', ex: 'I can’t wait to unwrap my present!' },
  { en: 'to decorate', uk: 'прикрашати', ru: 'украшать', ex: 'Let’s decorate the house!' },
  { en: 'lights', uk: 'гірлянда, вогники', ru: 'гирлянда, огоньки', ex: 'The lights are red and gold.' },
  { en: 'a star', uk: 'зірка', ru: 'звезда', ex: 'Put the star on the top of the tree.' },
  { en: 'a snowflake', uk: 'сніжинка', ru: 'снежинка', ex: 'A snowflake fell on my nose.' },
  { en: 'a snowman', uk: 'сніговик', ru: 'снеговик', ex: 'Let’s build a snowman!' },
  { en: 'a sleigh', uk: 'сани', ru: 'сани', ex: 'Santa flies in a sleigh.' },
  { en: 'a reindeer', uk: 'північний олень', ru: 'северный олень', ex: 'Rudolph is a reindeer with a red nose.' },
  { en: 'an elf (elves)', uk: 'ельф', ru: 'эльф', ex: 'The elves make toys.' },
  { en: 'a stocking', uk: 'різдвяна шкарпетка', ru: 'рождественский носок', ex: 'Santa puts sweets in my stocking.' },
  { en: 'gingerbread', uk: 'імбирне печиво', ru: 'имбирное печенье', ex: 'We bake gingerbread men.' },
  { en: 'tangerines', uk: 'мандарини', ru: 'мандарины', ex: 'New Year smells like tangerines.' },
  { en: 'hot chocolate', uk: 'гарячий шоколад', ru: 'горячий шоколад', ex: 'I drink hot chocolate with marshmallows.' },
  { en: 'a feast', uk: 'святкове застілля', ru: 'праздничное застолье', ex: 'We have a big feast on New Year’s Eve.' },
  { en: 'leftovers', uk: 'залишки їжі', ru: 'остатки еды', ex: 'We ate the leftovers for three days.' },
  { en: 'Christmas Eve', uk: 'Святвечір', ru: 'Сочельник', ex: 'On Christmas Eve we sing carols.' },
  { en: 'New Year’s Eve', uk: 'переддень Нового року, 31 грудня', ru: 'канун Нового года, 31 декабря', ex: 'What do you do on New Year’s Eve?' },
  { en: 'the countdown', uk: 'зворотний відлік', ru: 'обратный отсчёт', ex: 'Three, two, one! The countdown is over!' },
  { en: 'fireworks', uk: 'феєрверк', ru: 'фейерверк', ex: 'We watch the fireworks at midnight.' },
  { en: 'to make a wish', uk: 'загадати бажання', ru: 'загадать желание', ex: 'Close your eyes and make a wish.' },
  { en: 'a New Year’s resolution', uk: 'новорічна обіцянка собі', ru: 'новогоднее обещание себе', ex: 'My resolution is to read more.' },
  { en: 'a carol', uk: 'колядка', ru: 'рождественская песня, колядка', ex: 'We sing carols with our friends.' },
  { en: 'cosy', uk: 'затишний', ru: 'уютный', ex: 'Our living room is so cosy in winter.' },
  { en: 'It’s freezing!', uk: 'Дуже холодно!', ru: 'Ужасно холодно!', ex: 'Put on your hat, it’s freezing!' },
  { en: 'I can’t wait!', uk: 'Не можу дочекатися!', ru: 'Не могу дождаться!', ex: 'Christmas is tomorrow. I can’t wait!' },
];

const GAMES: { href: string; icon: string; title: T; text: T }[] = [
  { href: '/crosswords?t=christmas', icon: 'e-abc', title: { uk: 'Кросворд «Christmas and New Year»', ru: 'Кроссворд «Christmas and New Year»', en: 'Crossword: Christmas and New Year' }, text: { uk: 'A2, з підказками перекладом або англійською', ru: 'A2, с подсказками переводом или на английском', en: 'A2, clues in English or translated' } },
  { href: '/crosswords?t=winter', icon: 'e-abc', title: { uk: 'Кросворд «Winter»', ru: 'Кроссворд «Winter»', en: 'Crossword: Winter' }, text: { uk: 'A1, зимові слова для малечі', ru: 'A1, зимние слова для малышей', en: 'A1, winter words for little ones' } },
  { href: '/crosswords?t=resolutions', icon: 'e-abc', title: { uk: 'Кросворд «New Year goals»', ru: 'Кроссворд «New Year goals»', en: 'Crossword: New Year goals' }, text: { uk: 'B1, цілі й обіцянки на новий рік', ru: 'B1, цели и обещания на новый год', en: 'B1, goals and resolutions' } },
  { href: '/word-search?t=christmas', icon: 'e-trophy', title: { uk: 'Пошук слів «Christmas»', ru: 'Поиск слов «Christmas»', en: 'Word search: Christmas' }, text: { uk: 'Знайди святкові слова в сітці', ru: 'Найди праздничные слова в сетке', en: 'Find the holiday words in the grid' } },
];

const FAQ: { q: T; a: T }[] = [
  { q: { uk: 'Як привітати англійською з Різдвом і Новим роком?', ru: 'Как поздравить на английском с Рождеством и Новым годом?', en: 'How do you say Merry Christmas and Happy New Year?' }, a: { uk: 'Найпростіше: Merry Christmas and a Happy New Year! Якщо людина не святкує Різдво, кажуть Happy holidays! або Season’s greetings! А 31 грудня опівночі просто Happy New Year!', ru: 'Проще всего: Merry Christmas and a Happy New Year! Если человек не празднует Рождество, говорят Happy holidays! или Season’s greetings! А 31 декабря в полночь просто Happy New Year!', en: 'Merry Christmas and a Happy New Year! If someone does not celebrate Christmas, say Happy holidays! or Season’s greetings!' } },
  { q: { uk: 'Чим Christmas Eve відрізняється від New Year’s Eve?', ru: 'Чем Christmas Eve отличается от New Year’s Eve?', en: 'What is the difference between Christmas Eve and New Year’s Eve?' }, a: { uk: 'Christmas Eve це вечір перед Різдвом (24 грудня), New Year’s Eve це 31 грудня, остання ніч року. Слово eve означає «вечір напередодні».', ru: 'Christmas Eve это вечер перед Рождеством (24 декабря), New Year’s Eve это 31 декабря, последняя ночь года. Слово eve значит «вечер накануне».', en: 'Christmas Eve is 24 December, the evening before Christmas. New Year’s Eve is 31 December, the last night of the year.' } },
  { q: { uk: 'Які уроки підійдуть дитині 6-10 років?', ru: 'Какие уроки подойдут ребёнку 6-10 лет?', en: 'Which lessons suit a 6-10 year old?' }, a: { uk: 'Почніть з «Let’s decorate the tree!» та «Dear Santa»: прості слова з озвучкою, гра й лист Санті англійською. Потім кросворд «Winter».', ru: 'Начните с «Let’s decorate the tree!» и «Dear Santa»: простые слова с озвучкой, игра и письмо Санте на английском. Потом кроссворд «Winter».', en: 'Start with “Let’s decorate the tree!” and “Dear Santa”: simple words with audio, a game and a letter to Santa. Then the Winter crossword.' } },
  { q: { uk: 'Чи можна провести святковий урок з учнем онлайн?', ru: 'Можно ли провести праздничный урок с учеником онлайн?', en: 'Can I teach a holiday lesson online?' }, a: { uk: 'Так. Кожен урок відкривається на одній сторінці, у вчителя є пульт з відповідями й підказками, а завдання з уроку можна задати домашкою в кабінеті Murly.', ru: 'Да. Каждый урок открывается на одной странице, у учителя есть пульт с ответами и подсказками, а задания из урока можно задать домашкой в кабинете Murly.', en: 'Yes. Each lesson opens on one page, the teacher has a panel with answers and tips, and tasks can be set as homework in the Murly dashboard.' } },
];

export default function ChristmasPage() {
  const t = tr();
  const lessons = (ids: string[]) => localizeLesson(LIBRARY.filter((p) => ids.includes(p.id)), t.lang).map(toCard);
  const songs = [...PD_XMAS.map((s) => ({ id: s.id, title: s.title, sub: t({ uk: 'колядка з перекладом', ru: 'колядка с переводом', en: 'carol with translation' }) })), ...SONGS_XMAS.map((s) => ({ id: s.id, title: s.title, sub: s.artist }))];
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero" data-stickers="6">
        <div className="mu-container">
          <Kit id="st-cat-heart" className="kit-hero" />
          <h1>{t({ uk: 'Різдво й Новий рік', ru: 'Рождество и Новый год', en: 'Christmas and New Year' })} <em>{t({ uk: 'англійською.', ru: 'на английском.', en: 'in English.' })}</em></h1>
          <p>{t({ uk: 'Святкові слова з озвучкою, готові уроки, колядки й кросворди. Для дітей, підлітків і дорослих.', ru: 'Праздничные слова с озвучкой, готовые уроки, колядки и кроссворды. Для детей, подростков и взрослых.', en: 'Holiday words with audio, ready lessons, carols and crosswords. For kids, teens and adults.' })}</p>
          <div className="mu-hero__cta">
            <a href="#words" className="mu-btn mu-btn--lime mu-btn--lg">{t({ uk: '30 святкових слів', ru: '30 праздничных слов', en: '30 holiday words' })}</a>
            <a href="#lessons" className="mu-btn mu-btn--blue mu-btn--lg">{t({ uk: 'Уроки', ru: 'Уроки', en: 'Lessons' })}</a>
          </div>
        </div>
      </section>

      <section className="mu-section" id="words" style={{ paddingTop: 24, scrollMarginTop: 90 }}>
        <div className="mu-container">
          <div className="mu-section__head">
            <h2 className="mu-section__title">{t({ uk: '30 святкових', ru: '30 праздничных', en: '30 holiday' })} <em>{t({ uk: 'слів і фраз.', ru: 'слов и фраз.', en: 'words and phrases.' })}</em></h2>
            <p className="mu-section__lead">{t({ uk: 'Натисни на картку, щоб почути слово й приклад.', ru: 'Нажми на карточку, чтобы услышать слово и пример.', en: 'Tap a card to hear the word and the example.' })}</p>
          </div>
          <XmasWords words={WORDS} />
        </div>
      </section>

      <section className="mu-section" id="lessons" style={{ paddingTop: 0, scrollMarginTop: 90 }}>
        <div className="mu-container">
          <div className="mu-section__head">
            <h2 className="mu-section__title">{t({ uk: 'Святкові', ru: 'Праздничные', en: 'Holiday' })} <em>{t({ uk: 'уроки.', ru: 'уроки.', en: 'lessons.' })}</em></h2>
            <p className="mu-section__lead">{t({ uk: 'Уроки на 60 хвилин з іграми, читанням і розмовою. У вчителя пульт з відповідями.', ru: 'Уроки на 60 минут с играми, чтением и разговором. У учителя пульт с ответами.', en: '60-minute lessons with games, reading and speaking. Teachers get a panel with answers.' })}</p>
          </div>
          {(['kids', 'teens', 'adults'] as const).map((age) => (
            <div key={age} className="xm-age">
              <h3>{t(AGE[age])}</h3>
              <div className="lc-grid">{lessons(LESSON_IDS[age]).map((p) => <LessonCard key={p.id} p={p} href={`/lessons/${p.id.replace(/^lib-/, '')}`} fav={false} />)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mu-section" id="songs" style={{ paddingTop: 0, scrollMarginTop: 90 }}>
        <div className="mu-container">
          <div className="mu-section__head">
            <h2 className="mu-section__title">{t({ uk: 'Пісні', ru: 'Песни', en: 'Songs' })} <em>{t({ uk: 'з перекладом.', ru: 'с переводом.', en: 'with translation.' })}</em></h2>
            <p className="mu-section__lead">{t({ uk: 'Колядки з повним текстом і новорічні хіти з розбором фраз.', ru: 'Колядки с полным текстом и новогодние хиты с разбором фраз.', en: 'Carols with full lyrics and holiday hits with phrase breakdowns.' })}</p>
          </div>
          <div className="xm-list">
            {songs.map((s) => (
              <Link key={s.id} href={`/songs/${s.id}`} className="xm-item"><Icon id="e-head" /><span><b>{s.title}</b><small>{s.sub}</small></span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mu-section" id="games" style={{ paddingTop: 0, scrollMarginTop: 90 }}>
        <div className="mu-container">
          <div className="mu-section__head">
            <h2 className="mu-section__title">{t({ uk: 'Кросворди', ru: 'Кроссворды', en: 'Crosswords' })} <em>{t({ uk: 'та ігри.', ru: 'и игры.', en: 'and games.' })}</em></h2>
          </div>
          <div className="xm-list">
            {GAMES.map((g) => (
              <Link key={g.href} href={g.href} className="xm-item"><Icon id={g.icon} /><span><b>{t(g.title)}</b><small>{t(g.text)}</small></span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container">
          <div className="mu-section__head">
            <h2 className="mu-section__title">{t({ uk: 'Часті', ru: 'Частые', en: 'Common' })} <em>{t({ uk: 'питання.', ru: 'вопросы.', en: 'questions.' })}</em></h2>
          </div>
          <Faq items={FAQ.map((f) => ({ q: t(f.q), a: t(f.a) }))} />
        </div>
      </section>
      <SiteFooter />
      <Stickers />
    </>
  );
}
