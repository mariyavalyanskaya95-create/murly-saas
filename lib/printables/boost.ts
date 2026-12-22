// Розширення матеріалів для друку: нові вправи з ключами, лайфхаки і таблиці.
// Вправи з keys мають власні ключі; index.ts додає їх у кінець документа окремим блоком.
import type { Block, L2 } from './types';

const L = (uk: string, ru: string): L2 => ({ uk, ru });
// вправа з ключами: пункти «речення ___ (a / b)» і відповідь до кожного
const T = (uk: string, ru: string, rows: [string, string][]): Block => ({ tasks: { title: L(uk, ru), items: rows.map((r) => r[0]), keys: rows.map((r) => r[1]) } });
// письмова вправа без ключів
const W = (uk: string, ru: string, n: number, start = '___'): Block => ({ tasks: { title: L(uk, ru), items: Array.from({ length: n }, () => start), keys: [] } });

export type Boost = { before?: string; blocks: Block[]; head?: Block[] }; // head: одразу після вступного абзацу

// ---------- НМТ: план на 8 тижнів ----------
const WEEK_TESTS: [string, string, [string, string][]][] = [
  ['Тиждень 1', 'Неделя 1', [
    ['She usually ___ to school by bus. (goes / is going)', 'goes'],
    ['Look! It ___ outside. (snows / is snowing)', 'is snowing'],
    ['I ___ what you mean. (know / am knowing)', 'know'],
    ['They ___ for the exam this week. (revise / are revising)', 'are revising'],
    ['How often ___ you check your phone? (do / are)', 'do'],
    ['This bag ___ to my sister. (belongs / is belonging)', 'belongs'],
  ]],
  ['Тиждень 2', 'Неделя 2', [
    ['I ___ a shower when the lights went out. (had / was having)', 'was having'],
    ['We ___ to the seaside last summer. (went / were going)', 'went'],
    ['When I was a child, I ___ play outside every day. (used to / am used to)', 'used to'],
    ['While she ___ , her brother was cooking. (studied / was studying)', 'was studying'],
    ['He ___ the email two hours ago. (sent / has sent)', 'sent'],
    ['My grandad ___ tell us funny stories every evening. (would / was)', 'would'],
  ]],
  ['Тиждень 3', 'Неделя 3', [
    ['I ___ never been to London. (have / did)', 'have'],
    ['She has lived here ___ 2019. (since / for)', 'since'],
    ['___ you finished your homework yet? (Have / Did)', 'Have'],
    ['I ___ my keys yesterday. (lost / have lost)', 'lost'],
    ['We have been waiting ___ two hours. (for / since)', 'for'],
    ['He has ___ arrived, he is in the kitchen now. (just / yet)', 'just'],
  ]],
  ['Тиждень 4', 'Неделя 4', [
    ['Look at those clouds! It ___ rain. (is going to / will)', 'is going to'],
    ['“The bag is heavy.” “I ___ help you.” (will / am going to)', 'will'],
    ['We ___ our grandparents on Sunday, the tickets are booked. (are visiting / will visit)', 'are visiting'],
    ['Call me as soon as you ___ home. (get / will get)', 'get'],
    ['The film ___ at 7 p.m., don’t be late. (starts / is starting)', 'starts'],
    ['I promise I ___ tell anyone. (won’t / am not going)', 'won’t'],
  ]],
  ['Тиждень 5', 'Неделя 5', [
    ['The bridge ___ in 1890. (was built / built)', 'was built'],
    ['English ___ all over the world. (is spoken / speaks)', 'is spoken'],
    ['The results will ___ next week. (be announced / announce)', 'be announced'],
    ['I’m going to have my hair ___ tomorrow. (cut / cutting)', 'cut'],
    ['She is very ___ , she always helps people. (helpful / helpless)', 'helpful'],
    ['The ___ of the new park made everyone happy. (opening / open)', 'opening'],
  ]],
  ['Тиждень 6', 'Неделя 6', [
    ['If it rains, we ___ at home. (will stay / would stay)', 'will stay'],
    ['If I ___ rich, I would travel the world. (were / am)', 'were'],
    ['If she had studied, she ___ the test. (would have passed / would pass)', 'would have passed'],
    ['You ___ wear a uniform at our school, it’s a rule. (have to / might)', 'have to'],
    ['You ___ come tomorrow, we have enough help. (needn’t / mustn’t)', 'needn’t'],
    ['I wish I ___ more free time. (had / have)', 'had'],
  ]],
  ['Тиждень 7', 'Неделя 7', [
    ['I enjoy ___ in the rain. (walking / to walk)', 'walking'],
    ['She decided ___ a new language. (to learn / learning)', 'to learn'],
    ['This is the girl ___ won the contest. (who / which)', 'who'],
    ['That’s the café ___ we first met. (where / which)', 'where'],
    ['He said that he ___ tired. (was / is)', 'was'],
    ['She asked me ___ I liked pizza. (if / that)', 'if'],
  ]],
  ['Тиждень 8', 'Неделя 8', [
    ['The Nile is ___ river in the world. (the longest / longer)', 'the longest'],
    ['I’ve been learning English ___ five years. (for / since)', 'for'],
    ['We arrived ___ the airport late. (at / in)', 'at'],
    ['She is interested ___ art. (in / on)', 'in'],
    ['By the time we got there, the film ___ . (had started / started)', 'had started'],
    ['He can’t ___ at home, his car isn’t here. (be / to be)', 'be'],
  ]],
];

const NMT_PLAN: Boost = {
  before: 'Таблица прогресса по неделям',
  blocks: [
    { h: L('Одне заняття на 50 хвилин', 'Одно занятие на 50 минут') },
    {
      table: {
        head: [L('Хвилини', 'Минуты'), L('Що робимо', 'Что делаем'), L('Лайфхак', 'Лайфхак')],
        rows: [
          ['0-10', L('Слова тижня', 'Слова недели'), L('Спершу згадай слово сам, потім глянь у переклад. Так воно запам’ятовується вдвічі краще.', 'Сначала вспомни слово сам, потом посмотри перевод. Так оно запоминается вдвое лучше.')],
          ['10-25', L('Граматика тижня', 'Грамматика недели'), L('Напиши 5 речень про себе на нове правило. Свої речення пам’ятаються довше за чужі.', 'Напиши 5 предложений о себе на новое правило. Свои предложения помнятся дольше чужих.')],
          ['25-40', L('Читання або use of English', 'Чтение или use of English'), L('Став таймер. На іспиті часу мало, тож звикай до темпу заздалегідь.', 'Ставь таймер. На экзамене времени мало, так что привыкай к темпу заранее.')],
          ['40-50', L('Зошит помилок', 'Тетрадь ошибок'), L('Пиши тільки правильний варіант і коротке правило. Так у голові лишається правильне.', 'Пиши только правильный вариант и короткое правило. Так в голове остается правильное.')],
        ],
      },
    },
    { h: L('10 лайфхаків, які додають бали', '10 лайфхаков, которые добавляют баллы') },
    {
      list: [
        L('Учи слова фразами з прийменником: to rely on, to be keen on, to apply for. На тесті часто перевіряють саме прийменник.', 'Учи слова фразами с предлогом: to rely on, to be keen on, to apply for. На тесте часто проверяют именно предлог.'),
        L('Маркер у реченні підказує час: yesterday означає Past Simple, since і for означають Perfect.', 'Маркер в предложении подсказывает время: yesterday значит Past Simple, since и for значат Perfect.'),
        L('Після when, if, as soon as про майбутнє ставимо Present: when I get home.', 'После when, if, as soon as о будущем ставим Present: when I get home.'),
        L('Після enjoy, avoid, finish, mind йде -ing. Запам’ятай фразою: I enjoy avoiding finishing.', 'После enjoy, avoid, finish, mind идет -ing. Запомни фразой: I enjoy avoiding finishing.'),
        L('Після decide, want, hope, plan йде to: I decided to plan.', 'После decide, want, hope, plan идет to: I decided to plan.'),
        L('У читанні правильна відповідь зазвичай сказана іншими словами, ніж у тексті.', 'В чтении правильный ответ обычно сказан другими словами, чем в тексте.'),
        L('Не знаєш відповідь? Відкинь два найменш схожі варіанти і обирай з двох.', 'Не знаешь ответ? Отбрось два наименее похожих варианта и выбирай из двух.'),
        L('Слухай англійську 10 хвилин щодня: подкаст, серіал, пісні. Вухо звикає до фраз.', 'Слушай английский 10 минут каждый день: подкаст, сериал, песни. Ухо привыкает к фразам.'),
        L('Перед сном повтори 10 слів. Мозок закріплює їх уві сні.', 'Перед сном повтори 10 слов. Мозг закрепляет их во сне.'),
        L('Раз на тиждень пояснюй комусь правило вголос. Якщо можеш пояснити, значить знаєш.', 'Раз в неделю объясняй кому-то правило вслух. Если можешь объяснить, значит знаешь.'),
      ],
    },
    { pagebreak: true },
    { h: L('Міні-тести після кожного тижня', 'Мини-тесты после каждой недели') },
    { p: L('Роби тест у неділю. 6 з 6 означає, що тема засвоєна. Менше 5: повтори тему перед новим тижнем. Ключі в кінці.', 'Делай тест в воскресенье. 6 из 6 значит, что тема усвоена. Меньше 5: повтори тему перед новой неделей. Ключи в конце.') },
    ...WEEK_TESTS.map(([u, r, rows]) => T(`${u}: міні-тест`, `${r}: мини-тест`, rows)),
    { pagebreak: true },
  ],
};

// ---------- НМТ: стратегії ----------
const NMT_STRAT: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Слова-сигнали: що вони підказують', 'Слова-сигналы: что они подсказывают') },
    {
      table: {
        head: [L('Слово', 'Слово'), L('Що означає', 'Что значит'), L('Приклад', 'Пример')],
        rows: [
          ['but, however', L('протиставлення', 'противопоставление'), 'It was cheap. However, it was great.'],
          ['so, therefore', L('наслідок', 'следствие'), 'I was tired, so I went to bed.'],
          ['because, as, since', L('причина', 'причина'), 'We stayed in because it was cold.'],
          ['although, even though', L('всупереч', 'несмотря на'), 'Although it rained, we went out.'],
          ['for example, such as', L('приклад', 'пример'), 'sports such as tennis'],
          ['moreover, in addition', L('ще одна думка', 'еще одна мысль'), 'In addition, it’s free.'],
          ['instead (of)', L('заміна', 'замена'), 'Let’s walk instead of driving.'],
          ['unless', L('якщо не', 'если не'), 'You’ll be late unless you hurry.'],
          ['finally, in the end', L('завершення', 'завершение'), 'In the end, we won.'],
        ],
      },
    },
    { h: L('Як текст каже те саме іншими словами', 'Как текст говорит то же самое другими словами') },
    { p: L('Ліворуч слова з тексту, праворуч так це звучить у правильній відповіді. Вчися бачити пари.', 'Слева слова из текста, справа так это звучит в правильном ответе. Учись видеть пары.') },
    {
      table: {
        head: [L('У тексті', 'В тексте'), L('У відповіді', 'В ответе')],
        rows: [
          ['free of charge', 'you don’t have to pay'],
          ['for all ages', 'suitable for families'],
          ['book in advance', 'reserve your place early'],
          ['not allowed', 'forbidden'],
          ['a must', 'you have to'],
          ['it’s worth it', 'it’s a good idea'],
          ['I couldn’t stand it', 'I didn’t like it at all'],
          ['I gave up', 'I stopped trying'],
          ['as a beginner', 'with no experience'],
          ['it took ages', 'it took a long time'],
        ],
      },
    },
    { pagebreak: true },
    { h: L('Тренування з ключами', 'Тренировка с ключами') },
    T('Тренування 1. Обери сполучник', 'Тренировка 1. Выбери союз', [
      ['I wanted to go out, ___ it was raining. (but / so)', 'but'],
      ['It was raining, ___ we stayed at home. (so / because)', 'so'],
      ['We stayed at home ___ it was raining. (because / although)', 'because'],
      ['___ he was tired, he finished the project. (Although / Because)', 'Although'],
      ['The flat is small. ___ , it’s very cosy. (However / Therefore)', 'However'],
      ['You can take the bus ___ walk, it’s only ten minutes. (or / so)', 'or'],
      ['I like sports, ___ football and tennis. (for example / however)', 'for example'],
      ['She speaks English. ___ , she speaks French. (In addition / Instead)', 'In addition'],
      ['Let’s stay in ___ of going out. (instead / unless)', 'instead'],
      ['You won’t pass ___ you practise. (unless / if)', 'unless'],
    ]),
    T('Тренування 2. Make чи do, take чи get', 'Тренировка 2. Make или do, take или get', [
      ['___ a decision (make / do)', 'make'],
      ['___ your homework (do / make)', 'do'],
      ['___ a photo (take / make)', 'take'],
      ['___ a mistake (make / do)', 'make'],
      ['___ ready (get / take)', 'get'],
      ['___ an exam (take / make)', 'take'],
      ['___ friends (make / do)', 'make'],
      ['___ the shopping (do / make)', 'do'],
      ['___ attention (pay / give)', 'pay'],
      ['___ a break (take / do)', 'take'],
    ]),
    T('Тренування 3. Яке слово підходить за змістом', 'Тренировка 3. Какое слово подходит по смыслу', [
      ['Could you ___ me your pen? (lend / borrow)', 'lend'],
      ['Can I ___ your charger for a minute? (borrow / lend)', 'borrow'],
      ['___ me to call Mum, please. (Remind / Remember)', 'Remind'],
      ['He ___ me that the shop was closed. (told / said)', 'told'],
      ['She ___ that she was busy. (said / told)', 'said'],
      ['We need to ___ the problem quickly. (solve / decide)', 'solve'],
      ['I can’t ___ a new phone right now. (afford / allow)', 'afford'],
      ['The museum is ___ visiting. (worth / cost)', 'worth'],
      ['Don’t ___ the bus, it leaves at 8. (miss / lose)', 'miss'],
      ['I ___ my wallet and couldn’t find it. (lost / missed)', 'lost'],
    ]),
    T('Тренування 4. Граматична форма', 'Тренировка 4. Грамматическая форма', [
      ['She ___ in Kyiv since 2020. (has lived / lives)', 'has lived'],
      ['If I ___ you, I would apologise. (were / am)', 'were'],
      ['The letter ___ yesterday. (was sent / sent)', 'was sent'],
      ['I’m looking forward to ___ you. (seeing / see)', 'seeing'],
      ['He is the ___ student in our class. (tallest / taller)', 'tallest'],
      ['They ___ TV when I came in. (were watching / watched)', 'were watching'],
      ['I’ve never ___ sushi. (eaten / ate)', 'eaten'],
      ['She made me ___ the dishes. (wash / to wash)', 'wash'],
      ['There isn’t ___ milk left. (any / some)', 'any'],
      ['He suggested ___ to the cinema. (going / to go)', 'going'],
    ]),
    T('Тренування 5. Яка мета оголошення? Обери a або b', 'Тренировка 5. Какая цель объявления? Выбери a или b', [
      ['“Small grey cat lost near the park. Please call 555-0134.”: a) to find a pet  b) to sell a pet', 'a'],
      ['“Tired of cooking? Order from Tasty Box and get 20% off.”: a) to teach cooking  b) to advertise a food service', 'b'],
      ['“Volunteers needed to clean the beach this Sunday.”: a) to sell gloves  b) to ask people to help', 'b'],
      ['“Free guitar lessons for beginners every Saturday.”: a) to invite people to learn  b) to sell a guitar', 'a'],
      ['“Please keep your phones silent during the show.”: a) to ask for quiet  b) to sell phones', 'a'],
      ['“The pool is closed on Monday for cleaning.”: a) to invite people to swim  b) to give information', 'b'],
    ]),
  ],
};

// ---------- 100 слів НМТ ----------
const WORDS: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Як вивчити 100 слів і не забути', 'Как выучить 100 слов и не забыть') },
    {
      list: [
        L('10 слів на день, не більше. Через 10 днів усі 100, ще 5 днів на повторення.', '10 слов в день, не больше. Через 10 дней все 100, еще 5 дней на повторение.'),
        L('Повторюй за схемою 1-3-7: через день, через три дні, через тиждень.', 'Повторяй по схеме 1-3-7: через день, через три дня, через неделю.'),
        L('Закрий англійську колонку і згадуй слово за перекладом. Це в рази корисніше, ніж просто читати.', 'Закрой английскую колонку и вспоминай слово по переводу. Это в разы полезнее, чем просто читать.'),
        L('Склади з кожним словом речення про себе: I always revise for tests at night.', 'Составь с каждым словом предложение о себе: I always revise for tests at night.'),
        L('Вчи дієслово разом із прийменником: rely on, look forward to, deal with.', 'Учи глагол вместе с предлогом: rely on, look forward to, deal with.'),
        L('Наклей стікери на речі вдома: luggage на валізу, receipt на гаманець.', 'Наклей стикеры на вещи дома: luggage на чемодан, receipt на кошелек.'),
      ],
    },
    T('Вправа 1. Обери слово', 'Упражнение 1. Выбери слово', [
      ['I need to ___ for my history test tonight. (revise / reduce)', 'revise'],
      ['This website is not ___ , the information is often wrong. (reliable / ambitious)', 'reliable'],
      ['We should ___ plastic bottles, not throw them away. (recycle / recover)', 'recycle'],
      ['Sleep is important. Try to get ___ sleep. (enough / healthy)', 'enough'],
      ['Our flight had a two-hour ___ . (delay / journey)', 'delay'],
      ['She has a good ___ , she earns a lot. (salary / skill)', 'salary'],
      ['He is very ___ , he always shares his things. (generous / shy)', 'generous'],
      ['This jacket was a real ___ , only 300 hryvnias. (bargain / receipt)', 'bargain'],
      ['The ___ clapped for five minutes after the show. (audience / exhibition)', 'audience'],
      ['The bus was so ___ that I couldn’t sit down. (crowded / entertaining)', 'crowded'],
    ]),
    T('Вправа 2. Допиши прийменник', 'Упражнение 2. Допиши предлог', [
      ['You can always rely ___ me. (on / at)', 'on'],
      ['Please pay attention ___ the board. (to / on)', 'to'],
      ['I’m looking forward ___ the holidays. (to / for)', 'to'],
      ['She is keen ___ photography. (on / in)', 'on'],
      ['I want to apply ___ this job. (for / to)', 'for'],
      ['Who looks ___ your dog when you travel? (after / for)', 'after'],
      ['I get on well ___ my brother. (with / to)', 'with'],
      ['He is saving up ___ a new bike. (for / on)', 'for'],
      ['How much do you spend ___ clothes? (on / for)', 'on'],
      ['I look up ___ my older sister. (to / at)', 'to'],
    ]),
    { pagebreak: true },
    T('Вправа 3. Те саме іншими словами', 'Упражнение 3. То же самое другими словами', [
      ['to quit smoking = to give ___ smoking (up / off)', 'up'],
      ['to make money = to ___ money (earn / win)', 'earn'],
      ['a trip = a ___ (journey / luggage)', 'journey'],
      ['to start a trip = to set ___ (off / up)', 'off'],
      ['to spend time with friends = to hang ___ (out / up)', 'out'],
      ['to say sorry = to ___ (apologise / argue)', 'apologise'],
      ['a lower price = a ___ (discount / salary)', 'discount'],
      ['a place to stay = ___ (accommodation / destination)', 'accommodation'],
      ['to handle a problem = to ___ with a problem (deal / solve)', 'deal'],
      ['a chance = an ___ (opportunity / community)', 'opportunity'],
    ]),
    T('Вправа 4. Яка форма слова потрібна', 'Упражнение 4. Какая форма слова нужна', [
      ['Healthy food is important for your ___ . (health / healthy)', 'health'],
      ['Air ___ is a big problem in cities. (pollution / pollute)', 'pollution'],
      ['She has a lot of ___ in teaching. (experience / experienced)', 'experience'],
      ['He is very ___ , he wants to run a big company. (ambitious / ambition)', 'ambitious'],
      ['The show was really ___ . (entertaining / entertain)', 'entertaining'],
      ['My ___ of science is growing. (knowledge / know)', 'knowledge'],
      ['Thank you for your ___ ! (support / supportive)', 'support'],
      ['Be ___ , the bus will come soon. (patient / patience)', 'patient'],
      ['I made a lot of ___ this year. (progress / progressive)', 'progress'],
      ['We need more ___ energy. (renewable / renew)', 'renewable'],
    ]),
    W('Вправа 5. Напиши 5 речень про себе з новими словами', 'Упражнение 5. Напиши 5 предложений о себе с новыми словами', 5),
  ],
};

const WORDS_TEST: Boost = {
  before: 'Мой результат',
  blocks: [
    { pagebreak: true },
    T('Тест 5. Обери слово, що підходить', 'Тест 5. Выбери подходящее слово', [
      ['I studied hard and ___ the exam with a high score. (passed / failed)', 'passed'],
      ['Can you ___ me 100 hryvnias until Friday? (lend / borrow)', 'lend'],
      ['We ___ our tickets online a month before. (booked / missed)', 'booked'],
      ['My phone needs an ___ , it’s very slow. (update / advertisement)', 'update'],
      ['Many animals are ___ because people cut down forests. (endangered / renewable)', 'endangered'],
      ['She ___ from university last year. (graduated / improved)', 'graduated'],
      ['I want to ___ part in the competition. (take / make)', 'take'],
      ['The ___ of our trip was Paris. (destination / delay)', 'destination'],
      ['I can’t ___ this car, it’s too expensive. (afford / return)', 'afford'],
      ['Let’s ___ the problem together. (solve / support)', 'solve'],
    ]),
    T('Тест 6. Що це? Обери слово за поясненням', 'Тест 6. Что это? Выбери слово по объяснению', [
      ['a person you work with: ___ (colleague / audience)', 'colleague'],
      ['money you get for your work: ___ (salary / bargain)', 'salary'],
      ['the bags you take on a trip: ___ (luggage / receipt)', 'luggage'],
      ['a paper you get after you pay: ___ (receipt / discount)', 'receipt'],
      ['something you do often without thinking: ___ (habit / skill)', 'habit'],
      ['the last day to finish work: ___ (deadline / delay)', 'deadline'],
      ['the area around your home: ___ (neighbourhood / environment)', 'neighbourhood'],
      ['energy from the sun and wind: ___ (renewable energy / pollution)', 'renewable energy'],
      ['a meeting for a job: ___ (interview / exhibition)', 'interview'],
      ['visiting famous places: ___ (sightseeing / accommodation)', 'sightseeing'],
    ]),
    W('Тест 7. Напиши речення з цими словами: deadline, to afford, to get on with, crowded, to look forward to', 'Тест 7. Напиши предложения с этими словами: deadline, to afford, to get on with, crowded, to look forward to', 5),
  ],
};

// ---------- 30 днів неправильних дієслів ----------
const GROUPS: Block = {
  table: {
    head: [L('Група', 'Группа'), L('Дієслова', 'Глаголы'), L('Лайфхак', 'Лайфхак')],
    rows: [
      [L('Усі три однакові', 'Все три одинаковые'), 'cut, hit, let, set, shut, cost, hurt, put', L('Вчиш одне слово, а знаєш три форми.', 'Учишь одно слово, а знаешь три формы.')],
      [L('Закінчення -ought / -aught', 'Окончание -ought / -aught'), 'bring-brought, buy-bought, think-thought, catch-caught, teach-taught, seek-sought', L('Усі римуються з «bought», вимовляй як «бот».', 'Все рифмуются с «bought», произноси как «бот».')],
      [L('Пісенька i-a-u', 'Песенка i-a-u'), 'begin-began-begun, drink-drank-drunk, sing-sang-sung, ring-rang-rung, swim-swam-swum', L('Проспівай: і, е, а. Голосна змінюється за абеткою.', 'Пропой: и, э, а. Гласная меняется по алфавиту.')],
      [L('Закінчення -ew / -own', 'Окончание -ew / -own'), 'grow-grew-grown, know-knew-known, throw-threw-thrown, fly-flew-flown, draw-drew-drawn', L('Друга форма на -ew, третя на -n.', 'Вторая форма на -ew, третья на -n.')],
      [L('Друга і третя на -t', 'Вторая и третья на -t'), 'sleep-slept, keep-kept, feel-felt, leave-left, meet-met, spend-spent, send-sent, build-built, lend-lent, mean-meant', L('Друга і третя однакові, просто додай -t.', 'Вторая и третья одинаковые, просто добавь -t.')],
      [L('Третя форма на -en', 'Третья форма на -en'), 'speak-spoke-spoken, break-broke-broken, choose-chose-chosen, write-wrote-written, drive-drove-driven, ride-rode-ridden, forget-forgot-forgotten', L('Бери другу форму і додай -en.', 'Бери вторую форму и добавь -en.')],
    ],
  },
};

const VERBS_PLAN: Boost = {
  blocks: [
    { h: L('Лайфхак: вчи дієслова групами', 'Лайфхак: учи глаголы группами') },
    { p: L('Неправильні дієслова не такі вже хаотичні. Більшість з них потрапляє в кілька груп, і вчити їх групою в рази легше.', 'Неправильные глаголы не такие уж хаотичные. Большинство из них попадает в несколько групп, и учить их группой в разы легче.') },
    GROUPS,
    { pagebreak: true },
    { h: L('Підсумковий тест після 30 днів', 'Итоговый тест после 30 дней') },
    T('Частина 1. Друга форма в реченні', 'Часть 1. Вторая форма в предложении', [
      ['Yesterday I ___ to the cinema. (go)', 'went'],
      ['We ___ pizza for dinner. (eat)', 'ate'],
      ['She ___ me a funny story. (tell)', 'told'],
      ['They ___ a new house last year. (buy)', 'bought'],
      ['I ___ my keys this morning. (lose)', 'lost'],
      ['He ___ the window by accident. (break)', 'broke'],
      ['We ___ in the sea all day. (swim)', 'swam'],
      ['My mum ___ me to school. (drive)', 'drove'],
      ['I ___ a strange noise at night. (hear)', 'heard'],
      ['The film ___ at 8 o’clock. (begin)', 'began'],
    ]),
    T('Частина 2. Третя форма в реченні', 'Часть 2. Третья форма в предложении', [
      ['I have ___ three letters today. (write)', 'written'],
      ['Have you ever ___ a horse? (ride)', 'ridden'],
      ['She has ___ all the cake! (eat)', 'eaten'],
      ['We have ___ this film twice. (see)', 'seen'],
      ['He has ___ his homework. (do)', 'done'],
      ['They have ___ to Spain. (fly)', 'flown'],
      ['I have ___ my password. (forget)', 'forgotten'],
      ['Prices have ___ again. (rise)', 'risen'],
      ['Has the bell ___ ? (ring)', 'rung'],
      ['The kids have ___ up so fast! (grow)', 'grown'],
    ]),
    T('Частина 3. Друга чи третя форма?', 'Часть 3. Вторая или третья форма?', [
      ['Yesterday she ___ a cake. (made / has made)', 'made'],
      ['I’ve ___ my homework. (done / did)', 'done'],
      ['We ___ him at the party last night. (met / have met)', 'met'],
      ['Have you ___ my phone? (seen / saw)', 'seen'],
      ['He ___ the race last Sunday. (won / has won)', 'won'],
      ['She has ___ a new dress. (bought / buy)', 'bought'],
      ['I ___ well last night. (slept / have slept)', 'slept'],
      ['They have already ___ . (left / leave)', 'left'],
      ['Who ___ this picture? (drew / drawn)', 'drew'],
      ['The glass is ___ . (broken / broke)', 'broken'],
    ]),
    { table: {
      head: [L('Правильних відповідей', 'Правильных ответов'), L('Що це означає', 'Что это значит')],
      rows: [
        ['27-30', L('Супер! Дієслова в тебе в голові. Переходь до Present Perfect і пасиву.', 'Супер! Глаголы у тебя в голове. Переходи к Present Perfect и пассиву.')],
        ['20-26', L('Добре. Повтори групи з таблиці вище ще тиждень.', 'Хорошо. Повтори группы из таблицы выше еще неделю.')],
        ['0-19', L('Пройди дні 16-30 ще раз з картками. Це нормально, дієслова вчаться по колу.', 'Пройди дни 16-30 еще раз с карточками. Это нормально, глаголы учатся по кругу.')],
      ],
    } },
  ],
};

const VERBS_CARDS: Boost = {
  head: [
    { h: L('6 ігор з картками', '6 игр с карточками') },
    {
      list: [
        L('«Швидкі руки»: тягни картку, називай три форми за 3 секунди. Встиг, картка твоя.', '«Быстрые руки»: тяни карточку, называй три формы за 3 секунды. Успел, карточка твоя.'),
        L('«Історія»: витягни 5 карток і розкажи історію про вчора, використовуючи всі 5 дієслів.', '«История»: вытяни 5 карточек и расскажи историю про вчера, используя все 5 глаголов.'),
        L('«Пари»: розклади картки групами з таблиці нижче, хто швидше.', '«Пары»: разложи карточки группами из таблицы ниже, кто быстрее.'),
        L('«Have you ever...?»: тягни картку і питай друга з третьою формою: Have you ever flown?', '«Have you ever...?»: тяни карточку и спрашивай друга с третьей формой: Have you ever flown?'),
        L('«Пантоміма»: покажи дієслово без слів, друг вгадує і називає три форми.', '«Пантомима»: покажи глагол без слов, друг угадывает и называет три формы.'),
        L('«Дві купки»: ті, що знаєш, і ті, що ні. Щодня друга купка має меншати.', '«Две кучки»: те, что знаешь, и те, что нет. Каждый день вторая кучка должна уменьшаться.'),
      ],
    },
    { h: L('Групи дієслів', 'Группы глаголов') },
    GROUPS,
  ],
  blocks: [
    { pagebreak: true },
    T('Вправа. Встав дієслово в правильній формі', 'Упражнение. Вставь глагол в правильной форме', [
      ['I ___ a letter to my friend yesterday. (send)', 'sent'],
      ['She ___ a beautiful song at the concert. (sing)', 'sang'],
      ['We ___ on the bench and talked. (sit)', 'sat'],
      ['He ___ the ball and ran. (catch)', 'caught'],
      ['My dad ___ this table himself. (build)', 'built'],
      ['I ___ my old bike to a neighbour. (sell)', 'sold'],
      ['The teacher ___ us a new game. (teach)', 'taught'],
      ['She ___ the door and left. (shut)', 'shut'],
      ['They ___ a lot of money on the trip. (spend)', 'spent'],
      ['I ___ up at 6 a.m. today. (wake)', 'woke'],
      ['The cat ___ under the bed. (hide)', 'hid'],
      ['He ___ me his new phone. (show)', 'showed'],
      ['I have never ___ coffee. (drink)', 'drunk'],
      ['Have you ___ my brother? (meet)', 'met'],
      ['The book has ___ a bestseller. (become)', 'become'],
    ]),
    W('Напиши 5 речень про свої вихідні, використай 5 карток', 'Напиши 5 предложений о своих выходных, используй 5 карточек', 5),
  ],
};

// ---------- 50 ідіом ----------
const IDIOMS: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Лайфхак: вчи ідіоми темами', 'Лайфхак: учи идиомы темами') },
    {
      table: {
        head: [L('Тема', 'Тема'), L('Ідіоми', 'Идиомы')],
        rows: [
          [L('Гроші', 'Деньги'), 'cost an arm and a leg, make ends meet, save for a rainy day'],
          [L('Час', 'Время'), 'time flies, once in a blue moon, call it a day, better late than never'],
          [L('Настрій', 'Настроение'), 'on cloud nine, feel blue, under the weather, keep your chin up'],
          [L('Навчання', 'Учеба'), 'hit the books, learn something by heart, a piece of cake'],
          [L('Розмова', 'Разговор'), 'break the ice, spill the beans, beat around the bush, be all ears'],
          [L('Рішення', 'Решения'), 'sit on the fence, get cold feet, play it by ear, the ball is in your court'],
          [L('Проблеми', 'Проблемы'), 'in hot water, get out of hand, the last straw, in the same boat'],
        ],
      },
    },
    { tip: L('Лайфхак: намалюй ідіому буквально. Кіт, який вибирається з мішка, запам’ятається краще за переклад.', 'Лайфхак: нарисуй идиому буквально. Кот, который выбирается из мешка, запомнится лучше перевода.') },
    T('Вправа 4. Яка ідіома підходить до ситуації', 'Упражнение 4. Какая идиома подходит к ситуации', [
      ['Your friend is nervous before his wedding and wants to cancel it. He has got ___ . (cold feet / a sweet tooth)', 'cold feet'],
      ['You see your cousin only once every few years. You see her ___ . (once in a blue moon / on cloud nine)', 'once in a blue moon'],
      ['Your new phone was very expensive. It cost ___ . (an arm and a leg / a piece of cake)', 'an arm and a leg'],
      ['You love cakes and sweets. You have ___ . (a sweet tooth / cold feet)', 'a sweet tooth'],
      ['You tell a joke to make new classmates relax. You ___ . (break the ice / hit the books)', 'break the ice'],
      ['You just got your dream job. You are ___ . (on cloud nine / under the weather)', 'on cloud nine'],
      ['Your friend says something funny that isn’t true. He is ___ . (pulling your leg / sitting on the fence)', 'pulling your leg'],
      ['You talk about Anna, and Anna comes in. You say: ___ ! (Speak of the devil / Time flies)', 'Speak of the devil'],
      ['You have a big test tomorrow. Tonight you need to ___ . (hit the books / call it a day)', 'hit the books'],
      ['You and your friend have the same problem. You are ___ . (in the same boat / in hot water)', 'in the same boat'],
    ]),
    T('Вправа 5. Закінчи ідіому', 'Упражнение 5. Закончи идиому', [
      ['Every cloud has a silver ___ .', 'lining'],
      ['Better late than ___ .', 'never'],
      ['No pain, no ___ .', 'gain'],
      ['Easier said than ___ .', 'done'],
      ['It’s raining cats and ___ .', 'dogs'],
      ['Keep your ___ up!', 'chin'],
      ['The ball is in your ___ .', 'court'],
      ['Don’t beat around the ___ .', 'bush'],
      ['You hit the nail on the ___ .', 'head'],
      ['That’s not my cup of ___ .', 'tea'],
    ]),
  ],
};

// ---------- сленг ----------
const SLANG_UK: Boost = {
  blocks: [
    { pagebreak: true },
    T('Вправа 2. Що це означає? Обери a або b', 'Упражнение 2. Что это значит? Выбери a или b', [
      ['I’m knackered: a) I’m very tired  b) I’m very happy', 'a'],
      ['I’m skint: a) I’m ill  b) I have no money', 'b'],
      ['I’m chuffed: a) I’m angry  b) I’m pleased', 'b'],
      ['I’m gutted: a) I’m very disappointed  b) I’m hungry', 'a'],
      ['I’m peckish: a) a bit tired  b) a bit hungry', 'b'],
      ['It looks dodgy: a) it looks suspicious  b) it looks great', 'a'],
      ['Where’s the loo?: a) the toilet  b) the kitchen', 'a'],
      ['That’s rubbish!: a) that’s great  b) that’s bad', 'b'],
      ['He’s a nice bloke: a) a man  b) a dog', 'a'],
      ['I was gobsmacked: a) very bored  b) very surprised', 'b'],
    ]),
    T('Вправа 3. Діалоги: встав слово', 'Упражнение 3. Диалоги: вставь слово', [
      ['A: Fancy a ___ ? B: Yes, please, with milk. (cuppa / quid)', 'cuppa'],
      ['A: How much is it? B: Five ___ . (quid / mates)', 'quid'],
      ['A: Is everything ___ for the party? B: Yes, all done! (sorted / skint)', 'sorted'],
      ['A: I’m just going to ___ to the shop. B: OK, see you. (pop out / faff)', 'pop out'],
      ['A: Stop ___ about and get ready! (faffing / popping)', 'faffing'],
      ['A: Was the film good? B: It was ___ good! (proper / dodgy)', 'proper'],
      ['A: Thanks, ___ ! B: No problem. (mate / loo)', 'mate'],
      ['A: What’s in your bag? B: Just ___ : keys, pens, sweets. (bits and bobs / cuppas)', 'bits and bobs'],
    ]),
    { tip: L('Лайфхак: британський сленг найкраще чути в серіалах Doctor Who, Sherlock і The Great British Bake Off. Дивись з англійськими субтитрами.', 'Лайфхак: британский сленг лучше всего слышно в сериалах Doctor Who, Sherlock и The Great British Bake Off. Смотри с английскими субтитрами.') },
  ],
};

const SLANG_US: Boost = {
  blocks: [
    { pagebreak: true },
    T('Вправа 2. Що це означає? Обери a або b', 'Упражнение 2. Что это значит? Выбери a или b', [
      ['I’m beat: a) I’m very tired  b) I won', 'a'],
      ['She’s salty: a) she’s hungry  b) she’s upset and annoyed', 'b'],
      ['He ghosted me: a) he stopped answering me  b) he scared me', 'a'],
      ['No cap: a) without a hat  b) for real, no lie', 'b'],
      ['I’m down for pizza: a) I want pizza too  b) I don’t like pizza', 'a'],
      ['My bad: a) I feel ill  b) my fault, sorry', 'b'],
      ['That party was lit: a) boring  b) amazing', 'b'],
      ['He bailed on us: a) he didn’t come in the end  b) he paid for us', 'a'],
      ['She has a crush on him: a) she likes him  b) she hit him', 'a'],
      ['Hit me up: a) visit me at work  b) call or text me', 'b'],
    ]),
    T('Вправа 3. Діалоги: встав слово', 'Упражнение 3. Диалоги: вставь слово', [
      ['A: Wanna ___ after school? B: Sure! (hang out / bail)', 'hang out'],
      ['A: I got 100 on the test! B: No ___ ! (way / cap)', 'way'],
      ['A: Hey ___ , how are you? B: Good, man. (dude / buck)', 'dude'],
      ['A: Are you ___ for a movie tonight? B: Yeah! (down / salty)', 'down'],
      ['A: Is this website ___ ? B: Yes, it’s safe. (legit / beat)', 'legit'],
      ['A: ___ ! I’m sitting in front! (Shotgun / Awesome)', 'Shotgun'],
      ['A: Where are ___ going? B: To the beach! (y’all / dude)', 'y’all'],
      ['A: I’m really ___ K-pop right now. (into / down)', 'into'],
    ]),
    { tip: L('Лайфхак: американський сленг живе в серіалах Stranger Things, Wednesday і Never Have I Ever. Дивись з англійськими субтитрами і став на паузу, коли чуєш нове слово.', 'Лайфхак: американский сленг живет в сериалах Stranger Things, Wednesday и Never Have I Ever. Смотри с английскими субтитрами и ставь на паузу, когда слышишь новое слово.') },
  ],
};

// ---------- 60 фразових дієслів ----------
const PHRASAL: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Лайфхак: що означає маленьке слово в кінці', 'Лайфхак: что значит маленькое слово в конце') },
    {
      table: {
        head: [L('Частка', 'Частица'), L('Значення', 'Значение'), L('Приклади', 'Примеры')],
        rows: [
          ['up', L('до кінця, повністю; вгору', 'до конца, полностью; вверх'), 'tidy up, grow up, cheer up, pick up'],
          ['out', L('назовні; з’ясувати', 'наружу; выяснить'), 'find out, figure out, work out, eat out'],
          ['off', L('геть, відкласти, вимкнути', 'прочь, отложить, выключить'), 'take off, put off, switch off, set off'],
          ['on', L('продовжувати; вдягати', 'продолжать; надевать'), 'carry on, go on, put on, try on'],
          ['down', L('менше, вниз, спокійніше', 'меньше, вниз, спокойнее'), 'calm down, cut down on, turn down, break down'],
          ['back', L('назад', 'назад'), 'call back, give back, get back'],
          ['over', L('подолати; взяти на себе', 'преодолеть; взять на себя'), 'get over, take over'],
          ['in', L('всередину; вписати', 'внутрь; вписать'), 'fill in, move in, check in, hand in, join in'],
        ],
      },
    },
    { tip: L('Лайфхак: вчи фразове дієслово разом з однослівним синонімом. put off = postpone, find out = discover. Так ти зрозумієш і розмову, і текст на іспиті.', 'Лайфхак: учи фразовый глагол вместе с однословным синонимом. put off = postpone, find out = discover. Так ты поймешь и разговор, и текст на экзамене.') },
    T('Вправа 3. Те саме фразовим дієсловом', 'Упражнение 3. То же самое фразовым глаголом', [
      ['to discover = to find ___ (out / up)', 'out'],
      ['to continue = to carry ___ (on / off)', 'on'],
      ['to postpone = to put ___ (off / on)', 'off'],
      ['to invent an idea = to come ___ with (up / out)', 'up'],
      ['to arrive = to show ___ (up / off)', 'up'],
      ['to search = to look ___ (for / after)', 'for'],
      ['to recover = to get ___ (over / through)', 'over'],
      ['to refuse = to turn ___ (down / up)', 'down'],
      ['to start a company = to set ___ (up / out)', 'up'],
      ['to have no more = to run ___ of (out / off)', 'out'],
      ['to look like a parent = to take ___ (after / over)', 'after'],
      ['to register = to sign ___ for (up / in)', 'up'],
    ]),
    T('Вправа 4. Обери фразове дієслово', 'Упражнение 4. Выбери фразовый глагол', [
      ['The plane ___ at 6 a.m. (took off / took after)', 'took off'],
      ['Can you ___ the kids from school today? (pick up / put up)', 'pick up'],
      ['I ___ with my best friend, but we made up the next day. (fell out / fell in)', 'fell out'],
      ['Please ___ this form. (fill in / give in)', 'fill in'],
      ['Our car ___ on the way to the sea. (broke down / broke up)', 'broke down'],
      ['Don’t worry, I’ll ___ the problem. (sort out / show off)', 'sort out'],
      ['She always ___ her new clothes on Instagram. (shows off / shows up)', 'shows off'],
      ['We ___ eating pizza at midnight. (ended up / looked up)', 'ended up'],
      ['I need to ___ sugar. (cut down on / count on)', 'cut down on'],
      ['Can I ___ these jeans? (try on / take on)', 'try on'],
      ['You can always ___ me. (count on / come across)', 'count on'],
      ['He ___ his old car and bought a new one. (got rid of / got over)', 'got rid of'],
    ]),
  ],
};

// ---------- діти: картки для розмови ----------
const KIDS_CARDS: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Фрази-допомоги для дитини', 'Фразы-помощники для ребенка') },
    { p: L('Покладіть цю сторінку поруч під час гри. Дитина бере початок фрази і закінчує його своїми словами.', 'Положите эту страницу рядом во время игры. Ребенок берет начало фразы и заканчивает его своими словами.') },
    {
      table: {
        head: [L('Фраза', 'Фраза'), L('Переклад', 'Перевод'), L('Приклад', 'Пример')],
        rows: [
          ['I like...', L('Мені подобається...', 'Мне нравится...'), 'I like cats.'],
          ['I don’t like...', L('Мені не подобається...', 'Мне не нравится...'), 'I don’t like soup.'],
          ['I have got...', L('У мене є...', 'У меня есть...'), 'I have got a brother.'],
          ['My favourite ... is...', L('Мій улюблений ... це...', 'Мой любимый ... это...'), 'My favourite colour is pink.'],
          ['I can...', L('Я вмію...', 'Я умею...'), 'I can swim.'],
          ['It is...', L('Це... / Воно...', 'Это... / Оно...'), 'It is big and brown.'],
          ['I want...', L('Я хочу...', 'Я хочу...'), 'I want ice cream.'],
          ['I don’t know.', L('Я не знаю.', 'Я не знаю.'), 'I don’t know. Can you help me?'],
        ],
      },
    },
    { tip: L('Лайфхак: хваліть за спробу, а не за ідеальну відповідь. Якщо дитина сказала «I like cat», просто повторіть красиво: «Oh, you like cats! Me too!» Без «неправильно».', 'Лайфхак: хвалите за попытку, а не за идеальный ответ. Если ребенок сказал «I like cat», просто повторите красиво: «Oh, you like cats! Me too!» Без «неправильно».') },
    { pagebreak: true },
    T('Вправа 1. Обведи правильне слово', 'Упражнение 1. Обведи правильное слово', [
      ['My mum’s mum is my ___ . (grandma / sister)', 'grandma'],
      ['A cat says ___ . (meow / woof)', 'meow'],
      ['I eat soup with a ___ . (spoon / pencil)', 'spoon'],
      ['I write with a ___ . (pen / banana)', 'pen'],
      ['In winter it is ___ . (cold / hot)', 'cold'],
      ['A fish can ___ . (swim / fly)', 'swim'],
      ['I play with my ___ . (ball / milk)', 'ball'],
      ['The sun is ___ . (yellow / blue)', 'yellow'],
    ]),
    T('Вправа 2. Have got чи has got?', 'Упражнение 2. Have got или has got?', [
      ['I ___ a brother. (have got / has got)', 'have got'],
      ['She ___ a red bag. (has got / have got)', 'has got'],
      ['We ___ a cat. (have got / has got)', 'have got'],
      ['My dad ___ a car. (has got / have got)', 'has got'],
      ['They ___ two dogs. (have got / has got)', 'have got'],
      ['He ___ blue eyes. (has got / have got)', 'has got'],
    ]),
    T('Вправа 3. Can чи can’t?', 'Упражнение 3. Can или can’t?', [
      ['A fish ___ swim. (can / can’t)', 'can'],
      ['A dog ___ fly. (can / can’t)', 'can’t'],
      ['A bird ___ fly. (can / can’t)', 'can'],
      ['A cat ___ read. (can / can’t)', 'can’t'],
      ['A horse ___ run fast. (can / can’t)', 'can'],
      ['An elephant ___ climb a tree. (can / can’t)', 'can’t'],
    ]),
    W('Вправа 4. Намалюй свою улюблену іграшку і закінчи речення', 'Упражнение 4. Нарисуй свою любимую игрушку и закончи предложения', 3, 'My toy is ___'),
  ],
};

// ---------- діти: ігри для друку ----------
const WS_WORDS = ['CAT', 'DOG', 'FISH', 'BIRD', 'LION', 'FROG', 'BEAR', 'DUCK'];
function wordSearch(): { rows: string[][]; where: string[] } {
  const N = 10;
  const g: string[][] = Array.from({ length: N }, () => Array(N).fill(''));
  // фіксоване розміщення: щоб ключ завжди збігався з сіткою
  const place: [string, number, number, 'r' | 'd'][] = [
    ['CAT', 0, 1, 'r'], ['DOG', 2, 6, 'r'], ['FISH', 4, 0, 'r'], ['BIRD', 9, 5, 'r'],
    ['LION', 1, 9, 'd'], ['FROG', 3, 7, 'd'], ['BEAR', 5, 2, 'd'], ['DUCK', 8, 4, 'r'],
  ];
  const where: string[] = [];
  for (const [w, r, c, d] of place) {
    for (let i = 0; i < w.length; i++) g[d === 'd' ? r + i : r][d === 'r' ? c + i : c] = w[i];
    where.push(`${w}: row ${r + 1}, ${d === 'r' ? '→' : '↓'}`);
  }
  let seed = 7;
  const abc = 'ABCEGHKMNPRSTUWY';
  for (const row of g) for (let i = 0; i < N; i++) if (!row[i]) { seed = (seed * 9301 + 49297) % 233280; row[i] = abc[seed % abc.length]; }
  return { rows: g.map((row, i) => [String(i + 1), ...row]), where };
}
const WS = wordSearch();

const KIDS_GAMES: Boost = {
  blocks: [
    { pagebreak: true },
    { h: '7. Word search' },
    { p: L(`Знайди 8 тварин: ${WS_WORDS.join(', ')}. Слова йдуть праворуч або вниз. Знайшов, назви тварину вголос і скажи, яка вона: The cat is small.`, `Найди 8 животных: ${WS_WORDS.join(', ')}. Слова идут вправо или вниз. Нашел, назови животное вслух и скажи, какое оно: The cat is small.`) },
    { table: { head: ['', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], rows: WS.rows } },
    { pagebreak: true },
    { h: L('8. Збери слово', '8. Собери слово') },
    T('Розстав букви в правильному порядку', 'Расставь буквы в правильном порядке', [
      ['t a c → ___', 'cat'],
      ['g o d → ___', 'dog'],
      ['p p l e a → ___', 'apple'],
      ['k o o b → ___', 'book'],
      ['l l a b → ___', 'ball'],
      ['s u o h e → ___', 'house'],
      ['n u s → ___', 'sun'],
      ['d e r → ___', 'red'],
      ['k l i m → ___', 'milk'],
      ['c h o o l s → ___', 'school'],
    ]),
    { h: L('9. Хто зайвий?', '9. Кто лишний?') },
    T('Обведи слово, яке не підходить до інших', 'Обведи слово, которое не подходит к остальным', [
      ['cat, dog, apple: ___ (apple / dog)', 'apple'],
      ['red, blue, table: ___ (table / blue)', 'table'],
      ['banana, pizza, pencil: ___ (pencil / pizza)', 'pencil'],
      ['mum, dad, ball: ___ (ball / dad)', 'ball'],
      ['one, two, green: ___ (green / two)', 'green'],
      ['bus, car, chair: ___ (chair / car)', 'chair'],
      ['sunny, rainy, happy: ___ (happy / rainy)', 'happy'],
      ['run, jump, milk: ___ (milk / jump)', 'milk'],
    ]),
    { answers: { title: L('Ключ: Word search', 'Ключ: Word search'), items: WS.where } },
  ],
};

// ---------- клуб розмовної: 10 занять ----------
const CLUB_10: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Фрази для дискусії (роздайте учням)', 'Фразы для дискуссии (раздайте ученикам)') },
    {
      table: {
        head: [L('Навіщо', 'Зачем'), 'Phrase'],
        rows: [
          [L('Сказати думку', 'Высказать мнение'), 'I think... / In my opinion... / Personally, I believe...'],
          [L('Погодитися', 'Согласиться'), 'I totally agree. / That’s a good point. / Exactly!'],
          [L('Ввічливо не погодитися', 'Вежливо не согласиться'), 'I see what you mean, but... / I’m not so sure about that.'],
          [L('Попросити пояснити', 'Попросить объяснить'), 'What do you mean by...? / Could you give an example?'],
          [L('Виграти час', 'Выиграть время'), 'Let me think... / That’s a tricky question.'],
          [L('Залучити іншого', 'Вовлечь другого'), 'What do you think, ...? / Have you ever...?'],
          [L('Повернутися до теми', 'Вернуться к теме'), 'Anyway, ... / Going back to...'],
          [L('Підсумувати', 'Подвести итог'), 'So, to sum up... / All in all...'],
        ],
      },
    },
    { tip: L('Лайфхак для вчителя: давайте кожному учню 3 картки-фішки. Сказав фразу з таблиці, віддає фішку. Мета: віддати всі три за заняття. Говорять навіть мовчуни.', 'Лайфхак для учителя: давайте каждому ученику 3 карточки-фишки. Сказал фразу из таблицы, отдает фишку. Цель: отдать все три за занятие. Говорят даже молчуны.') },
    { h: L('Бонус: 10 розігрівів на будь-яке заняття', 'Бонус: 10 разминок на любое занятие') },
    {
      list: [
        'Two truths and a lie: say 3 facts about you, the group guesses the lie.',
        'Would you rather: travel to the past or to the future?',
        'One word: describe your week in one word and explain it.',
        'Best and worst: the best and the worst thing this week.',
        'If I were...: if you were an animal, which one and why?',
        'Desert island: 3 things you take with you.',
        'Hot take: say one unpopular opinion (not about people).',
        'Photo story: show the last photo on your phone and tell its story.',
        'Fast questions: 60 seconds of quick yes/no questions.',
        'Guess who: describe a famous person, others guess.',
      ],
    },
    { pagebreak: true },
    T('Повторення лексики 10 занять', 'Повторение лексики 10 занятий', [
      ['We got ___ in the old town without a map. (lost / around)', 'lost'],
      ['I always ___ my suitcase the night before a trip. (pack / book)', 'pack'],
      ['Let’s ___ out tonight, I don’t want to cook. (eat / cut)', 'eat'],
      ['I’m trying to cut down ___ sugar. (on / off)', 'on'],
      ['Don’t forget to ___ up your files. (back / log)', 'back'],
      ['It’s hard to keep up ___ all the new apps. (with / on)', 'with'],
      ['We had a fight, but then we made ___ . (up / out)', 'up'],
      ['I lost ___ with my school friends. (touch / time)', 'touch'],
      ['I’m saving ___ for a new laptop. (up / on)', 'up'],
      ['She ___ out on a very expensive dress. (splashed / spent)', 'splashed'],
      ['He wants to ___ for a job in IT. (apply / hire)', 'apply'],
      ['My video went ___ ! (viral / follow)', 'viral'],
      ['Please turn ___ the lights when you leave. (off / out)', 'off'],
      ['It takes me an hour to ___ to work. (commute / settle)', 'commute'],
      ['I want to ___ the habit of reading every day. (get into / give up)', 'get into'],
    ]),
    { h: L('Анкета зворотного зв’язку після клубу', 'Анкета обратной связи после клуба') },
    {
      table: {
        head: [L('Питання', 'Вопрос'), '1', '2', '3', '4', '5'],
        rows: [
          [L('Наскільки цікава була тема?', 'Насколько интересной была тема?'), '', '', '', '', ''],
          [L('Скільки я говорив(ла)?', 'Сколько я говорил(а)?'), '', '', '', '', ''],
          [L('Чи вивчив(ла) я нові слова?', 'Выучил(а) ли я новые слова?'), '', '', '', '', ''],
          [L('Чи прийду наступного разу?', 'Приду ли в следующий раз?'), '', '', '', '', ''],
        ],
      },
    },
    { p: L('Яку тему хочу наступного разу:', 'Какую тему хочу в следующий раз:') },
    { lines: 2 },
  ],
};

// ---------- клуб розмовної: картки ----------
const CLUB_CARDS: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Бонус: Would you rather', 'Бонус: Would you rather') },
    {
      cards: [
        { front: 'Would you rather live by the sea or in the mountains?', back: L('Почни так: I’d rather live... because...', 'Начни так: I’d rather live... because...') },
        { front: 'Would you rather be famous or rich?', back: L('Почни так: I’d rather be... because...', 'Начни так: I’d rather be... because...') },
        { front: 'Would you rather have no phone or no internet for a month?', back: L('Почни так: I’d rather have no...', 'Начни так: I’d rather have no...') },
        { front: 'Would you rather read the book or watch the film?', back: L('Почни так: I’d rather... because...', 'Начни так: I’d rather... because...') },
        { front: 'Would you rather travel alone or with friends?', back: L('Почни так: I’d rather travel...', 'Начни так: I’d rather travel...') },
        { front: 'Would you rather speak every language or play every instrument?', back: L('Почни так: I’d rather...', 'Начни так: I’d rather...') },
        { front: 'Would you rather work from home or in an office?', back: L('Почни так: I’d rather work...', 'Начни так: I’d rather work...') },
        { front: 'Would you rather have a cat or a dog?', back: L('Почни так: I’d rather have...', 'Начни так: I’d rather have...') },
      ],
    },
    { pagebreak: true },
    { h: L('Як підтримати розмову', 'Как поддержать разговор') },
    {
      table: {
        head: [L('Коли', 'Когда'), 'Phrase'],
        rows: [
          [L('Нема що сказати', 'Нечего сказать'), 'That’s a good question. Let me think...'],
          [L('Забув слово', 'Забыл слово'), 'How do you say...? / It’s a thing you use to...'],
          [L('Хочеш дізнатися більше', 'Хочешь узнать больше'), 'Why? / What happened next? / How did you feel?'],
          [L('Цікава історія', 'Интересная история'), 'Really? / No way! / That sounds amazing!'],
          [L('Додати своє', 'Добавить свое'), 'Me too! / Same here. / Actually, I...'],
          [L('Передати слово', 'Передать слово'), 'What about you?'],
        ],
      },
    },
    { h: L('Питання, які розкручують будь-яку відповідь', 'Вопросы, которые раскручивают любой ответ') },
    {
      list: [
        'Why do you think so?',
        'Can you give me an example?',
        'Has it always been like that?',
        'What would you change?',
        'What would your parents say about it?',
        'Will it be the same in 10 years?',
      ],
    },
  ],
};

// ---------- перший урок ----------
const FIRST: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Експрес-тест рівня (15 хвилин)', 'Экспресс-тест уровня (15 минут)') },
    { p: L('Дайте учню зробити тест самостійно, без словника. Зупиніться, якщо він вгадує навмання в кількох підряд.', 'Дайте ученику сделать тест самостоятельно, без словаря. Остановитесь, если он угадывает наугад в нескольких подряд.') },
    { tip: L('Тест показує граматику. Обов’язково поговоріть 5 хвилин: часто учень пише на B1, а говорить на A2. План будуйте за слабшим навиком.', 'Тест показывает грамматику. Обязательно поговорите 5 минут: часто ученик пишет на B1, а говорит на A2. План стройте по более слабому навыку.') },
    T('Тест рівня A1-B2', 'Тест уровня A1-B2', [
      ['My name ___ Anna. (is / are)', 'is'],
      ['___ you like pizza? (Do / Are)', 'Do'],
      ['She ___ two brothers. (has / have)', 'has'],
      ['There ___ three books on the table. (are / is)', 'are'],
      ['I ___ TV every evening. (watch / watches)', 'watch'],
      ['Yesterday we ___ to the park. (went / go)', 'went'],
      ['She is ___ than her sister. (taller / tallest)', 'taller'],
      ['I’m ___ to visit my aunt tomorrow. (going / will)', 'going'],
      ['He ___ dinner when I called. (was cooking / cooked)', 'was cooking'],
      ['How ___ water do you drink? (much / many)', 'much'],
      ['I’ve lived here ___ 2018. (since / for)', 'since'],
      ['If it rains, we ___ at home. (will stay / stayed)', 'will stay'],
      ['This bridge ___ in 1900. (was built / built)', 'was built'],
      ['I’m used to ___ early. (getting up / get up)', 'getting up'],
      ['She asked me where I ___ . (lived / live)', 'lived'],
      ['If I had known, I ___ you. (would have told / would tell)', 'would have told'],
      ['By next June, I ___ my degree. (will have finished / will finish)', 'will have finished'],
      ['I wish I ___ that. (hadn’t said / didn’t say)', 'hadn’t said'],
      ['She denied ___ the window. (breaking / to break)', 'breaking'],
      ['Hardly ___ I sat down when the phone rang. (had / did)', 'had'],
    ]),
    {
      table: {
        head: [L('Правильних', 'Правильных'), L('Орієнтовний рівень', 'Ориентировочный уровень'), L('З чого почати', 'С чего начать')],
        rows: [
          ['0-6', 'A1', L('to be, Present Simple, базові слова', 'to be, Present Simple, базовые слова')],
          ['7-11', 'A2', L('Past Simple, порівняння, майбутній час', 'Past Simple, сравнения, будущее время')],
          ['12-16', 'B1', L('Present Perfect, умовні речення, пасив', 'Present Perfect, условные предложения, пассив')],
          ['17-20', 'B2', L('складні умовні, Perfect-часи, розмова і письмо', 'сложные условные, Perfect-времена, разговор и письмо')],
        ],
      },
    },
    { h: L('Фрази для уроку англійською', 'Фразы для урока на английском') },
    { p: L('Вчіть ці фрази з учнем з першого уроку. Через місяць урок іде англійською майже без зусиль.', 'Учите эти фразы с учеником с первого урока. Через месяц урок идет на английском почти без усилий.') },
    {
      table: {
        head: ['English', 'Українською', 'По-російськи'],
        rows: [
          ['Let’s get started.', 'Давай почнемо.', 'Давай начнем.'],
          ['Can you repeat, please?', 'Повтори, будь ласка.', 'Повтори, пожалуйста.'],
          ['What does this word mean?', 'Що означає це слово?', 'Что значит это слово?'],
          ['How do you say it in English?', 'Як це сказати англійською?', 'Как это сказать по-английски?'],
          ['Can you speak more slowly?', 'Можна повільніше?', 'Можно помедленнее?'],
          ['I don’t understand.', 'Я не розумію.', 'Я не понимаю.'],
          ['It’s your turn.', 'Твоя черга.', 'Твоя очередь.'],
          ['Well done!', 'Молодець!', 'Молодец!'],
          ['Let’s check your homework.', 'Перевіримо домашнє завдання.', 'Проверим домашнее задание.'],
          ['Any questions?', 'Є питання?', 'Есть вопросы?'],
          ['Can you see my screen?', 'Тобі видно мій екран?', 'Тебе видно мой экран?'],
          ['See you on Thursday!', 'До зустрічі в четвер!', 'До встречи в четверг!'],
        ],
      },
    },
  ],
};

export const BOOST: Record<string, Boost> = {
  'nmt-plan-8w': NMT_PLAN,
  'nmt-strategies': NMT_STRAT,
  'words-100': WORDS,
  'words-100-test': WORDS_TEST,
  'verbs-30-plan': VERBS_PLAN,
  'verbs-30-cards': VERBS_CARDS,
  'idioms-50': IDIOMS,
  'slang-uk': SLANG_UK,
  'slang-us': SLANG_US,
  'phrasal-verbs-60': PHRASAL,
  'kids-speaking-cards': KIDS_CARDS,
  'kids-games-print': KIDS_GAMES,
  'speaking-club-10': CLUB_10,
  'speaking-club-cards': CLUB_CARDS,
  'first-lesson': FIRST,
};

// Граматика: ще 10 речень до кожної теми (за назвою теми)
export const GRAMMAR_MORE: Record<string, [string, string][]> = {
  'Present Simple': [
    ['He ___ football every Sunday. (plays / play)', 'plays'],
    ['We ___ in a big city. (live / lives)', 'live'],
    ['___ she speak French? (Does / Do)', 'Does'],
    ['I ___ like cold weather. (don’t / doesn’t)', 'don’t'],
    ['The shop ___ at 9 a.m. (opens / open)', 'opens'],
    ['My cat ___ milk. (loves / love)', 'loves'],
    ['They ___ go to school on Saturday. (don’t / doesn’t)', 'don’t'],
    ['What time ___ you get up? (do / does)', 'do'],
    ['Water ___ at 100 degrees. (boils / boil)', 'boils'],
    ['My dad ___ coffee every morning. (drinks / drink)', 'drinks'],
  ],
  'Present Continuous': [
    ['Look! The kids ___ in the garden. (are playing / play)', 'are playing'],
    ['I ___ a book right now. (am reading / read)', 'am reading'],
    ['She ___ to music at the moment. (is listening / listens)', 'is listening'],
    ['What ___ you doing? (are / do)', 'are'],
    ['We ___ dinner now, call later. (are having / have)', 'are having'],
    ['Listen! Someone ___ . (is singing / sings)', 'is singing'],
    ['He ___ working today, he’s ill. (isn’t / doesn’t)', 'isn’t'],
    ['They ___ a new house this year. (are building / build)', 'are building'],
    ['___ it raining? (Is / Does)', 'Is'],
    ['I ___ my friend tonight, we have plans. (am meeting / meet)', 'am meeting'],
  ],
  'Past Simple': [
    ['We ___ a great film last night. (watched / watch)', 'watched'],
    ['She ___ to Paris in 2022. (went / goes)', 'went'],
    ['___ you see the news yesterday? (Did / Do)', 'Did'],
    ['I ___ go out last weekend. (didn’t / don’t)', 'didn’t'],
    ['He ___ a new phone two days ago. (bought / buys)', 'bought'],
    ['They ___ at home on Sunday. (were / was)', 'were'],
    ['When ___ you arrive? (did / do)', 'did'],
    ['I ___ tired after the trip. (was / were)', 'was'],
    ['Mum ___ a cake for my birthday. (made / makes)', 'made'],
    ['We ___ the bus, so we took a taxi. (missed / miss)', 'missed'],
  ],
  'Past Continuous': [
    ['I ___ when you called. (was sleeping / slept)', 'was sleeping'],
    ['They ___ football at 5 p.m. yesterday. (were playing / played)', 'were playing'],
    ['While she ___ , the phone rang. (was cooking / cooked)', 'was cooking'],
    ['What ___ you doing at 8 o’clock? (were / did)', 'were'],
    ['It ___ when we left the house. (was raining / rained)', 'was raining'],
    ['He ___ listening to me, he was on his phone. (wasn’t / didn’t)', 'wasn’t'],
    ['We ___ TV when the lights went out. (were watching / watched)', 'were watching'],
    ['The sun ___ and the birds were singing. (was shining / shone)', 'was shining'],
    ['I saw Tom while I ___ to school. (was walking / walked)', 'was walking'],
    ['___ she wearing a red dress? (Was / Did)', 'Was'],
  ],
  'Present Perfect': [
    ['I ___ finished my homework. (have / has)', 'have'],
    ['She ___ never been to Italy. (has / have)', 'has'],
    ['___ you ever tried sushi? (Have / Did)', 'Have'],
    ['We have known each other ___ ten years. (for / since)', 'for'],
    ['He has worked here ___ May. (since / for)', 'since'],
    ['I haven’t seen this film ___ . (yet / already)', 'yet'],
    ['They have ___ arrived, look! (just / yet)', 'just'],
    ['My brother ___ lost his keys again. (has / have)', 'has'],
    ['I’ve ___ read this book. (already / yet)', 'already'],
    ['How long ___ you lived here? (have / did)', 'have'],
  ],
  'Will vs Going to': [
    ['It’s cold in here. I ___ close the window. (will / am going to)', 'will'],
    ['Look at the sky! It ___ rain. (is going to / will)', 'is going to'],
    ['We ___ visit Grandma on Sunday, we planned it. (are going to / will)', 'are going to'],
    ['I promise I ___ call you tonight. (will / am going to)', 'will'],
    ['Maybe she ___ come to the party. (will / is going to)', 'will'],
    ['He has bought paint. He ___ paint his room. (is going to / will)', 'is going to'],
    ['“The bag is heavy.” “I ___ help you.” (will / am going to)', 'will'],
    ['I think people ___ live on Mars one day. (will / are going to)', 'will'],
    ['Be careful! You ___ fall! (are going to / will)', 'are going to'],
    ['What ___ you going to do tomorrow? (are / will)', 'are'],
  ],
  'Articles: a, an, the': [
    ['I have ___ dog. (a / an)', 'a'],
    ['She eats ___ apple every day. (an / a)', 'an'],
    ['___ sun is very bright today. (The / A)', 'The'],
    ['He is ___ honest man. (an / a)', 'an'],
    ['Can you close ___ door, please? (the / a)', 'the'],
    ['I saw ___ elephant at the zoo. (an / a)', 'an'],
    ['My mum is ___ doctor. (a / the)', 'a'],
    ['___ moon goes around the Earth. (The / A)', 'The'],
    ['We went to ___ cinema last night. (the / an)', 'the'],
    ['It’s ___ university in London. (a / an)', 'a'],
  ],
  'Comparatives & Superlatives': [
    ['My bag is ___ than yours. (bigger / biggest)', 'bigger'],
    ['This is the ___ day of my life! (best / better)', 'best'],
    ['Summer is ___ than winter. (hotter / hottest)', 'hotter'],
    ['She is ___ than her brother. (more careful / most careful)', 'more careful'],
    ['Everest is the ___ mountain in the world. (highest / higher)', 'highest'],
    ['Today is ___ than yesterday. (worse / worst)', 'worse'],
    ['This is the ___ interesting book I’ve read. (most / more)', 'most'],
    ['A car is ___ than a bike. (faster / fastest)', 'faster'],
    ['He is as tall ___ his dad. (as / than)', 'as'],
    ['My room is ___ than my sister’s. (tidier / tidiest)', 'tidier'],
  ],
  Conditionals: [
    ['If you heat ice, it ___ . (melts / melted)', 'melts'],
    ['If it rains tomorrow, we ___ stay at home. (will / would)', 'will'],
    ['If I ___ a million dollars, I would buy a house. (had / have)', 'had'],
    ['If she studies, she ___ pass. (will / would)', 'will'],
    ['If I were you, I ___ go to the doctor. (would / will)', 'would'],
    ['What would you do if you ___ a superhero? (were / are)', 'were'],
    ['If you don’t hurry, you ___ miss the bus. (will / would)', 'will'],
    ['If I had more time, I ___ read more. (would / will)', 'would'],
    ['If you mix red and white, you ___ pink. (get / got)', 'get'],
    ['Unless you call me, I ___ come. (won’t / wouldn’t)', 'won’t'],
  ],
  'Passive Voice': [
    ['English ___ in many countries. (is spoken / speaks)', 'is spoken'],
    ['The house ___ in 1950. (was built / is built)', 'was built'],
    ['These phones ___ in China. (are made / is made)', 'are made'],
    ['The window ___ by the wind yesterday. (was broken / broke)', 'was broken'],
    ['Dinner ___ at 7 every day. (is served / serves)', 'is served'],
    ['The letter ___ last week. (was sent / sends)', 'was sent'],
    ['The winners ___ tomorrow. (will be announced / will announce)', 'will be announced'],
    ['This picture ___ by my daughter. (was painted / painted)', 'was painted'],
    ['Cars ___ in this street. (aren’t allowed / don’t allow)', 'aren’t allowed'],
    ['Was the parcel ___ on time? (delivered / deliver)', 'delivered'],
  ],
};
