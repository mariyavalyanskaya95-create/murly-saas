// Новорічний урок англійської: готовий набір для вчителя (A1-B1), грудень 2026.
import type { Block, L2, PrintDoc } from './types';

const L = (uk: string, ru: string): L2 => ({ uk, ru });
const T = (uk: string, ru: string, rows: [string, string][]): Block => ({ tasks: { title: L(uk, ru), items: rows.map((r) => r[0]), keys: rows.map((r) => r[1]) } });

// пошук слів: фіксоване розміщення, щоб ключ завжди збігався з сіткою
function wordSearch() {
  const N = 10;
  const g: string[][] = Array.from({ length: N }, () => Array(N).fill(''));
  const place: [string, number, number, 'r' | 'd'][] = [
    ['SNOWMAN', 0, 0, 'r'], ['CANDLE', 2, 4, 'r'], ['SLEIGH', 2, 0, 'd'], ['TREE', 4, 3, 'r'], ['GIFT', 4, 9, 'd'],
    ['WISH', 4, 2, 'd'], ['ELF', 5, 7, 'd'], ['BELL', 8, 4, 'r'], ['STAR', 9, 2, 'r'],
  ];
  const where: string[] = [];
  for (const [w, r, c, d] of place) {
    for (let i = 0; i < w.length; i++) g[d === 'd' ? r + i : r][d === 'r' ? c + i : c] = w[i];
    where.push(`${w}: row ${r + 1}, ${d === 'r' ? '→' : '↓'}`);
  }
  let seed = 11;
  const abc = 'ABCDEGHKMNOPRTUY';
  for (const row of g) for (let i = 0; i < N; i++) if (!row[i]) { seed = (seed * 9301 + 49297) % 233280; row[i] = abc[seed % abc.length]; }
  return { rows: g.map((row, i) => [String(i + 1), ...row]), where, words: place.map((p) => p[0]) };
}
const WS = wordSearch();

const WORDS: [string, string, string, string][] = [
  ['a Christmas tree', 'ялинка', 'ёлка', 'We decorate the Christmas tree together.'],
  ['a decoration', 'прикраса', 'украшение', 'This glass decoration is from my grandma.'],
  ['a present (a gift)', 'подарунок', 'подарок', 'I got a present from my best friend.'],
  ['to wrap a present', 'загорнути подарунок', 'завернуть подарок', 'Can you help me wrap this present?'],
  ['a stocking', 'різдвяна панчоха', 'рождественский носок', 'There were sweets in my stocking.'],
  ['a snowman', 'сніговик', 'снеговик', 'Let’s build a snowman!'],
  ['a snowflake', 'сніжинка', 'снежинка', 'No two snowflakes are the same.'],
  ['a sledge', 'санки', 'санки', 'We went down the hill on a sledge.'],
  ['fireworks', 'феєрверк', 'фейерверк', 'The fireworks started at midnight.'],
  ['a candle', 'свічка', 'свеча', 'Mum lit a candle on the table.'],
  ['fairy lights', 'гірлянда', 'гирлянда', 'Our window is full of fairy lights.'],
  ['a sleigh', 'сани', 'сани', 'Santa’s sleigh flies in the sky.'],
  ['a reindeer', 'північний олень', 'северный олень', 'Rudolph is a reindeer with a red nose.'],
  ['an elf', 'ельф', 'эльф', 'Santa’s elves make toys.'],
  ['gingerbread', 'імбирне печиво', 'имбирное печенье', 'We baked gingerbread men.'],
  ['hot chocolate', 'гаряче какао', 'горячий шоколад', 'I love hot chocolate with marshmallows.'],
  ['to make a wish', 'загадати бажання', 'загадать желание', 'Close your eyes and make a wish.'],
  ['to celebrate', 'святкувати', 'праздновать', 'How do you celebrate New Year?'],
  ['midnight', 'північ', 'полночь', 'We open presents after midnight.'],
  ['a New Year’s resolution', 'новорічна обіцянка', 'новогоднее обещание', 'My resolution is to read more.'],
];

const GIFTS: [string, string][] = [
  ['a teddy bear', 'It’s soft. You can sleep with it.'],
  ['a scarf', 'You wear it around your neck in winter.'],
  ['a phone', 'You can call and text with it.'],
  ['a puzzle', 'It has a lot of small pieces.'],
  ['a book', 'It has pages and a story.'],
  ['a ball', 'It’s round. You can kick it.'],
  ['warm socks', 'You wear them on your feet.'],
  ['a cake', 'It’s sweet. You can eat it.'],
  ['a board game', 'You play it with family at the table.'],
  ['chocolate', 'It’s brown and sweet.'],
  ['a bike', 'It has two wheels.'],
  ['a watch', 'It tells you the time.'],
];

const WYR: [string, string][] = [
  ['Would you rather get one big present or ten small ones?', 'Why? What would the big present be?'],
  ['Would you rather spend New Year in the mountains or by the sea?', 'Who would you take with you?'],
  ['Would you rather eat only sweets or only salad at the party?', 'What is your favourite holiday food?'],
  ['Would you rather be Santa for a day or his elf for a week?', 'What would you do first?'],
  ['Would you rather have snow all year or never see snow again?', 'What do you love about winter?'],
  ['Would you rather open presents at midnight or in the morning?', 'When do you open them now?'],
  ['Would you rather watch fireworks or make a snowman?', 'What did you do last New Year?'],
  ['Would you rather get a book or a video game?', 'What is the best present you have ever got?'],
  ['Would you rather sing a song or dance at the party?', 'What is your favourite holiday song?'],
  ['Would you rather celebrate with a big family or with two friends?', 'Who do you usually celebrate with?'],
  ['Would you rather go skating or skiing?', 'Have you ever tried it?'],
  ['Would you rather have a white Christmas tree or a pink one?', 'How do you decorate your tree?'],
  ['Would you rather drink hot chocolate or tea with lemon?', 'What do you drink in winter?'],
  ['Would you rather write a letter to Santa or get one from him?', 'What would you write?'],
  ['Would you rather sleep until noon on 1 January or get up early?', 'What do you do on 1 January?'],
  ['Would you rather travel to Lapland or New York for Christmas?', 'What would you want to see there?'],
];

const xmasPack: PrintDoc = {
  id: 'xmas-lesson-pack',
  level: 'A1-B1',
  title: L('Новорічний урок англійської: готовий набір', 'Новогодний урок английского: готовый набор'),
  subtitle: L('План на 60 хвилин, 20 слів, пошук слів, 28 карток, лист Санті і вправи з ключами. A1-B1', 'План на 60 минут, 20 слов, поиск слов, 28 карточек, письмо Санте и упражнения с ключами. A1-B1'),
  blocks: [
    { h: L('План уроку на 60 хвилин', 'План урока на 60 минут') },
    {
      table: {
        head: [L('Хвилини', 'Минуты'), L('Що робимо', 'Что делаем'), L('Матеріал', 'Материал')],
        rows: [
          ['0-5', L('Розминка: What do you love about winter?', 'Разминка: What do you love about winter?'), L('2-3 картки Would you rather', '2-3 карточки Would you rather')],
          ['5-15', L('20 святкових слів: читаємо, повторюємо, шукаємо в сітці', '20 праздничных слов: читаем, повторяем, ищем в сетке'), L('Таблиця слів і пошук слів', 'Таблица слов и поиск слов')],
          ['15-25', L('Гра «What’s in the box?»', 'Игра «What’s in the box?»'), L('12 карток-подарунків', '12 карточек-подарков')],
          ['25-40', L('Лист Санті або новорічні обіцянки', 'Письмо Санте или новогодние обещания'), L('Шаблон листа і вправа на going to / will', 'Шаблон письма и упражнение на going to / will')],
          ['40-55', L('Would you rather: учень обирає і пояснює', 'Would you rather: ученик выбирает и объясняет'), L('16 карток', '16 карточек')],
          ['55-60', L('Підсумки року: 3 питання', 'Итоги года: 3 вопроса'), L('Питання в кінці набору', 'Вопросы в конце набора')],
        ],
      },
    },
    { tip: L('Лайфхак: дітям 6-10 років беріть пошук слів, «What’s in the box?» і лист Санті. Підліткам і дорослим Would you rather, обіцянки і підсумки року. Усе не вміщайте, трьох активностей досить на урок.', 'Лайфхак: детям 6-10 лет берите поиск слов, «What’s in the box?» и письмо Санте. Подросткам и взрослым Would you rather, обещания и итоги года. Всё не вмещайте, трёх активностей хватит на урок.') },
    { h: L('20 святкових слів', '20 праздничных слов') },
    { table: { head: ['English', L('Переклад', 'Перевод'), 'Example'], rows: WORDS.map(([en, uk, ru, ex]) => [en, L(uk, ru), ex]) } },
    { tip: L('Лайфхак: закрийте англійську колонку і згадуйте слова за перекладом. Хто згадав більше за хвилину, той перемагає.', 'Лайфхак: закройте английскую колонку и вспоминайте слова по переводу. Кто вспомнил больше за минуту, тот побеждает.') },
    { pagebreak: true },
    { h: 'Word search' },
    { p: L(`Знайди 9 слів: ${WS.words.join(', ')}. Слова йдуть праворуч або вниз. Знайшов, склади з ним речення: I can see a star on the tree.`, `Найди 9 слов: ${WS.words.join(', ')}. Слова идут вправо или вниз. Нашёл, составь с ним предложение: I can see a star on the tree.`) },
    { table: { head: ['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], rows: WS.rows } },
    { pagebreak: true },
    { h: 'What’s in the box?' },
    { p: L('Як грати: учень бере картку і не показує її. Інші ставлять питання Yes/No: Is it big? Can you eat it? Do you wear it? Хто вгадав, бере наступну картку. На звороті підказка англійською, якщо питання закінчилися.', 'Как играть: ученик берёт карточку и не показывает её. Остальные задают вопросы Yes/No: Is it big? Can you eat it? Do you wear it? Кто угадал, берёт следующую карточку. На обороте подсказка на английском, если вопросы закончились.') },
    { cards: GIFTS.map(([front, back]) => ({ front, back })) },
    { pagebreak: true },
    { h: 'Would you rather…?' },
    { p: L('Учень читає питання, обирає і пояснює: I’d rather… because… На звороті питання, щоб продовжити розмову.', 'Ученик читает вопрос, выбирает и объясняет: I’d rather… because… На обороте вопрос, чтобы продолжить разговор.') },
    { cards: WYR.map(([front, back]) => ({ front, back })) },
    { pagebreak: true },
    { h: L('Лист Санті', 'Письмо Санте') },
    { p: L('Дітям: 5 речень за зразками. Підліткам і дорослим: жартівливий лист, чому цього року ви були дуже хорошими, з Present Perfect.', 'Детям: 5 предложений по образцам. Подросткам и взрослым: шуточное письмо, почему в этом году вы были очень хорошими, с Present Perfect.') },
    { list: ['Dear Santa,', 'My name is … and I am … years old.', 'This year I was very good because I …', 'I have helped … / I have learned …', 'For Christmas I would like …', 'I also want … for my family.', 'Thank you! Love, …'] },
    { lines: 8 },
    T('Вправа 1. Святкові слова: обери слово', 'Упражнение 1. Праздничные слова: выбери слово', [
      ['We put the presents under the ___ . (tree / snowman)', 'tree'],
      ['Close your eyes and make a ___ ! (wish / gift)', 'wish'],
      ['Santa’s ___ pulls his sleigh. (reindeer / elf)', 'reindeer'],
      ['Let’s ___ the presents in nice paper. (wrap / celebrate)', 'wrap'],
      ['At ___ everybody says “Happy New Year!” (midnight / morning)', 'midnight'],
      ['The kids built a big ___ in the garden. (snowman / candle)', 'snowman'],
      ['We drink hot ___ when it’s cold. (chocolate / gingerbread)', 'chocolate'],
      ['Look at the ___ in the sky! They’re so loud. (fireworks / snowflakes)', 'fireworks'],
      ['Every ___ is different. (snowflake / reindeer)', 'snowflake'],
      ['How do you ___ New Year in your family? (celebrate / wrap)', 'celebrate'],
    ]),
    { h: L('Новорічні обіцянки: going to чи will', 'Новогодние обещания: going to или will') },
    { tip: L('Лайфхак: going to, коли вже є план або ознаки (купив кросівки, отже біг). Will, коли вирішуєш зараз, обіцяєш або просто думаєш.', 'Лайфхак: going to, когда уже есть план или признаки (купил кроссовки, значит бег). Will, когда решаешь сейчас, обещаешь или просто думаешь.') },
    T('Вправа 2. Going to чи will?', 'Упражнение 2. Going to или will?', [
      ['I have already bought running shoes. I ___ run every morning. (am going to / will)', 'am going to'],
      ['“It’s so cold!” “I ___ make you some hot chocolate.” (will / am going to)', 'will'],
      ['Next year I ___ learn to swim, I’ve booked lessons. (am going to / will)', 'am going to'],
      ['I think 2027 ___ be a great year. (will / is going to)', 'will'],
      ['Look at those clouds! It ___ snow. (is going to / will)', 'is going to'],
      ['I promise I ___ eat less sugar. (will / am going to)', 'will'],
      ['We ___ visit Grandma on 1 January, the tickets are booked. (are going to / will)', 'are going to'],
      ['Maybe I ___ start a blog. (will / am going to)', 'will'],
    ]),
    { tasks: { title: L('Вправа 3. Мої обіцянки на новий рік', 'Упражнение 3. Мои обещания на новый год'), items: ['Next year I’m going to ___', 'I will ___', 'I won’t ___'], keys: [] } },
    { h: L('Підсумки року', 'Итоги года') },
    { list: ['What was the best moment of your year?', 'What new thing did you learn this year?', 'What are you proud of?', 'What do you want to try next year?', 'Which English word from this year do you like most?'] },
    { h: 'Christmas around the world' },
    { list: ['In the UK people pull Christmas crackers at dinner. Have you ever tried?', 'In the USA children leave milk and cookies for Santa. What do you leave?', 'In many countries people open presents on 25 December. When do you open them?', 'What is a New Year tradition in your family?'] },
    { answers: { title: L('Ключ: Word search', 'Ключ: Word search'), items: WS.where } },
  ],
};

export const XMAS: PrintDoc[] = [xmasPack];
