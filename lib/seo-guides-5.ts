// Розширені пояснення, частина 5: Present Simple і Present Continuous (~14 800 пошуків на місяць кожен, грудень 2026).
import type { Guide } from './seo-guides';

type Row = [string, string, string];
const pick = (u: boolean) => (r: Row) => [r[0], u ? r[1] : r[2]] as [string, string];

// ---------- Present Simple ----------
const PS_EX: Row[] = [
  ['I get up at seven every day.', 'Я встаю о сьомій щодня.', 'Я встаю в семь каждый день.'],
  ['She works in a hospital.', 'Вона працює в лікарні.', 'Она работает в больнице.'],
  ['We usually have pizza on Fridays.', 'Ми зазвичай їмо піцу по п’ятницях.', 'Мы обычно едим пиццу по пятницам.'],
  ['He plays football twice a week.', 'Він грає у футбол двічі на тиждень.', 'Он играет в футбол два раза в неделю.'],
  ['My cat sleeps all day.', 'Мій кіт спить цілий день.', 'Мой кот спит весь день.'],
  ['Water boils at 100 degrees.', 'Вода кипить при 100 градусах.', 'Вода кипит при 100 градусах.'],
  ['I don’t like coffee.', 'Я не люблю каву.', 'Я не люблю кофе.'],
  ['She doesn’t eat meat.', 'Вона не їсть м’яса.', 'Она не ест мясо.'],
  ['Do you speak English?', 'Ти розмовляєш англійською?', 'Ты говоришь по-английски?'],
  ['Does he live in London?', 'Він живе в Лондоні?', 'Он живёт в Лондоне?'],
  ['What time does the film start?', 'О котрій починається фільм?', 'Во сколько начинается фильм?'],
  ['They never watch TV in the morning.', 'Вони ніколи не дивляться телевізор уранці.', 'Они никогда не смотрят телевизор утром.'],
  ['The train leaves at 8:15.', 'Потяг відправляється о 8:15.', 'Поезд отправляется в 8:15.'],
  ['My mum always makes pancakes on Sunday.', 'Мама завжди пече млинці в неділю.', 'Мама всегда печёт блины в воскресенье.'],
  ['How often do you go to the gym?', 'Як часто ти ходиш у спортзал?', 'Как часто ты ходишь в спортзал?'],
];
const ps = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  return {
    title: u ? 'Present Simple: таблиця, правила -s, слова-маркери, приклади' : 'Present Simple: таблица, правила -s, слова-маркеры, примеры',
    blocks: [
      { t: 'p', text: u ? '**Present Simple** (теперішній простий час) розповідає про звички, розклад і факти: що ми робимо **зазвичай, щодня, завжди**. Формула проста: дієслово в першій формі, а з **he, she, it** додаємо **-s**: I work, she work**s**. У запереченні й питанні допомагають **do / does**.' : '**Present Simple** (настоящее простое время) рассказывает о привычках, расписании и фактах: что мы делаем **обычно, каждый день, всегда**. Формула простая: глагол в первой форме, а с **he, she, it** добавляем **-s**: I work, she work**s**. В отрицании и вопросе помогают **do / does**.' },
      { t: 'h2', text: u ? 'Таблиця Present Simple' : 'Таблица Present Simple' },
      { t: 'table', head: u ? ['', 'Ствердження', 'Заперечення', 'Питання'] : ['', 'Утверждение', 'Отрицание', 'Вопрос'], rows: [
        ['I / you / we / they', 'I work', 'I don’t work', 'Do you work?'],
        ['he / she / it', 'She works', 'She doesn’t work', 'Does she work?'],
      ] },
      { t: 'p', text: u ? '**Лайфхак з книги Murly:** he, she і it хотіли вкрасти долари, а вкрали тільки букву **s** і тепер чіпляють її до дієслова: she play**s**. Коли приходить **does** або **doesn’t**, воришки віддають букву йому: Does she play? She doesn’t play.' : '**Лайфхак из книги Murly:** he, she и it хотели украсть доллары, а украли только букву **s** и теперь цепляют её к глаголу: she play**s**. Когда приходит **does** или **doesn’t**, воришки отдают букву ему: Does she play? She doesn’t play.' },
      { t: 'h2', text: u ? 'Як додати -s або -es' : 'Как добавить -s или -es' },
      { t: 'ul', items: u ? ['Звичайно просто -s: work → works, play → plays.', 'Після s, sh, ch, x, o додаємо -es: watch → watches, go → goes, do → does.', 'Приголосна + y: y → ies, study → studies, fly → flies.', 'Особлива форма: have → has.'] : ['Обычно просто -s: work → works, play → plays.', 'После s, sh, ch, x, o добавляем -es: watch → watches, go → goes, do → does.', 'Согласная + y: y → ies, study → studies, fly → flies.', 'Особая форма: have → has.'] },
      { t: 'h2', text: u ? 'Коли вживається Present Simple' : 'Когда употребляется Present Simple' },
      { t: 'ul', items: u ? ['Звички й регулярні дії: **I go to the gym on Mondays.**', 'Факти й те, що правда завжди: **The sun rises in the east.**', 'Розклад: **The lesson starts at 5.**', 'Почуття й стани: **I love music. She knows the answer.**'] : ['Привычки и регулярные действия: **I go to the gym on Mondays.**', 'Факты и то, что правда всегда: **The sun rises in the east.**', 'Расписание: **The lesson starts at 5.**', 'Чувства и состояния: **I love music. She knows the answer.**'] },
      { t: 'h2', text: u ? 'Слова-маркери і де вони стоять' : 'Слова-маркеры и где они стоят' },
      { t: 'table', head: u ? ['Маркер', 'Як часто', 'Приклад'] : ['Маркер', 'Как часто', 'Пример'], rows: [
        ['always', '100%', 'I always brush my teeth.'],
        ['usually', '80%', 'She usually walks to school.'],
        ['often', '60%', 'We often watch films.'],
        ['sometimes', '40%', 'He sometimes cooks dinner.'],
        ['never', '0%', 'They never eat fast food.'],
        ['every day, on Mondays, twice a week', u ? 'у кінці речення' : 'в конце предложения', 'I play tennis twice a week.'],
      ] },
      { t: 'p', text: u ? 'Always, usually, often, sometimes, never стоять **перед** звичайним дієсловом (I always get up early), але **після** am, is, are (She is always late).' : 'Always, usually, often, sometimes, never стоят **перед** обычным глаголом (I always get up early), но **после** am, is, are (She is always late).' },
      { t: 'h2', text: u ? '15 прикладів з перекладом' : '15 примеров с переводом' },
      { t: 'ex', items: PS_EX.map(pick(u)) },
      { t: 'h2', text: u ? 'Present Simple чи Present Continuous' : 'Present Simple или Present Continuous' },
      { t: 'p', text: u ? 'Present Simple для того, що відбувається **регулярно**: **I play tennis on Mondays.** [Present Continuous](/grammar/present-continuous) для того, що відбувається **зараз**: **I am playing tennis now.** Потренуватися можна в [тренажері Simple чи Continuous](/grammar/trainer/simple-vs-continuous).' : 'Present Simple для того, что происходит **регулярно**: **I play tennis on Mondays.** [Present Continuous](/grammar/present-continuous) для того, что происходит **сейчас**: **I am playing tennis now.** Потренироваться можно в [тренажёре Simple или Continuous](/grammar/trainer/simple-vs-continuous).' },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['She ___ (live) in Manchester.', 'lives'],
        ['My brother ___ (watch) cartoons every morning.', 'watches'],
        ['I ___ (not / like) milk.', 'don’t like'],
        ['He ___ (not / play) the guitar.', 'doesn’t play'],
        ['___ you ___ (speak) Spanish?', 'Do you speak'],
        ['___ your dad ___ (work) at home?', 'Does your dad work'],
        ['The bus ___ (leave) at 7:30.', 'leaves'],
        ['My cat ___ (fly) off the sofa when it ___ (see) a dog.', 'flies, sees'],
      ] },
    ],
    faq: u ? [
      { q: 'Коли вживається Present Simple?', a: 'Для звичок (I get up at 7), фактів (Water boils at 100 degrees), розкладу (The train leaves at 8) і станів (I like music).' },
      { q: 'Яка формула Present Simple?', a: 'Ствердження: дієслово, з he, she, it додаємо -s (I work, she works). Заперечення: don’t / doesn’t + дієслово. Питання: Do / Does + підмет + дієслово.' },
      { q: 'Коли додавати -s?', a: 'Тільки з he, she, it та з одним предметом чи людиною (my mum, the cat): she works, the cat sleeps. Після does і doesn’t дієслово знову без -s.' },
      { q: 'Які слова-маркери Present Simple?', a: 'always, usually, often, sometimes, never, every day, every week, on Mondays, twice a week, in the morning.' },
      { q: 'Як поставити питання в Present Simple?', a: 'Do для I, you, we, they: Do you like cats? Does для he, she, it: Does she like cats? З питальним словом: What do you do? Where does he live?' },
    ] : [
      { q: 'Когда употребляется Present Simple?', a: 'Для привычек (I get up at 7), фактов (Water boils at 100 degrees), расписания (The train leaves at 8) и состояний (I like music).' },
      { q: 'Какая формула Present Simple?', a: 'Утверждение: глагол, с he, she, it добавляем -s (I work, she works). Отрицание: don’t / doesn’t + глагол. Вопрос: Do / Does + подлежащее + глагол.' },
      { q: 'Когда добавлять -s?', a: 'Только с he, she, it и с одним предметом или человеком (my mum, the cat): she works, the cat sleeps. После does и doesn’t глагол снова без -s.' },
      { q: 'Какие слова-маркеры Present Simple?', a: 'always, usually, often, sometimes, never, every day, every week, on Mondays, twice a week, in the morning.' },
      { q: 'Как задать вопрос в Present Simple?', a: 'Do для I, you, we, they: Do you like cats? Does для he, she, it: Does she like cats? С вопросительным словом: What do you do? Where does he live?' },
    ],
    links: [
      { href: '/grammar-book/beginner/present-simple', label: u ? 'Present Simple для початківців' : 'Present Simple для начинающих' },
      { href: '/grammar/present-continuous', label: 'Present Continuous' },
      { href: '/grammar/trainer/simple-vs-continuous', label: u ? 'Тренажер Simple чи Continuous' : 'Тренажёр Simple или Continuous' },
      { href: '/grammar/past-simple', label: 'Past Simple' },
    ],
  };
};

// ---------- Present Continuous (розширений) ----------
const PC_EX: Row[] = [
  ['I am reading a book now.', 'Я зараз читаю книжку.', 'Я сейчас читаю книгу.'],
  ['She is cooking dinner.', 'Вона готує вечерю.', 'Она готовит ужин.'],
  ['They are playing football in the park.', 'Вони грають у футбол у парку.', 'Они играют в футбол в парке.'],
  ['It is raining again.', 'Знову йде дощ.', 'Опять идёт дождь.'],
  ['We aren’t watching TV.', 'Ми не дивимося телевізор.', 'Мы не смотрим телевизор.'],
  ['He isn’t sleeping, he’s doing his homework.', 'Він не спить, він робить домашку.', 'Он не спит, он делает домашку.'],
  ['Are you listening to me?', 'Ти мене слухаєш?', 'Ты меня слушаешь?'],
  ['What are you doing?', 'Що ти робиш?', 'Что ты делаешь?'],
  ['Why is the baby crying?', 'Чому дитина плаче?', 'Почему ребёнок плачет?'],
  ['I’m meeting Emma tomorrow.', 'Завтра я зустрічаюся з Еммою.', 'Завтра я встречаюсь с Эммой.'],
  ['My brother is learning to drive this month.', 'Мій брат цього місяця вчиться водити.', 'Мой брат в этом месяце учится водить.'],
  ['Look! The cat is climbing the tree.', 'Дивись! Кіт лізе на дерево.', 'Смотри! Кот лезет на дерево.'],
  ['Prices are going up.', 'Ціни зростають.', 'Цены растут.'],
  ['We’re flying to London on Friday.', 'У п’ятницю ми летимо до Лондона.', 'В пятницу мы летим в Лондон.'],
  ['Is she still working?', 'Вона ще працює?', 'Она ещё работает?'],
];
const pc = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  return {
    title: u ? 'Present Continuous: таблиця, правила -ing, маркери, приклади й вправи' : 'Present Continuous: таблица, правила -ing, маркеры, примеры и упражнения',
    blocks: [
      { t: 'p', text: u ? '**Present Continuous** (теперішній тривалий час) описує дію, яка відбувається **зараз**, у **цей період** або **запланована** на найближчий час. Формула: **am / is / are + дієслово з -ing**.' : '**Present Continuous** (настоящее длительное время) описывает действие, которое происходит **сейчас**, в **этот период** или **запланировано** на ближайшее время. Формула: **am / is / are + глагол с -ing**.' },
      { t: 'h2', text: u ? 'Таблиця Present Continuous' : 'Таблица Present Continuous' },
      { t: 'table', head: u ? ['', 'Ствердження', 'Заперечення', 'Питання'] : ['', 'Утверждение', 'Отрицание', 'Вопрос'], rows: [
        ['I', 'I am (I’m) working', 'I’m not working', 'Am I working?'],
        ['he / she / it', 'She is (she’s) working', 'She isn’t working', 'Is she working?'],
        ['you / we / they', 'They are (they’re) working', 'They aren’t working', 'Are they working?'],
      ] },
      { t: 'h2', text: u ? 'Як додати -ing' : 'Как добавить -ing' },
      { t: 'ul', items: u ? ['Звичайно просто -ing: read → reading, play → playing.', 'Німа -e зникає: make → making, write → writing.', 'Коротке слово на приголосну після однієї голосної: подвоюємо, run → running, sit → sitting, swim → swimming.', '-ie → -y: lie → lying, die → dying.'] : ['Обычно просто -ing: read → reading, play → playing.', 'Немая -e исчезает: make → making, write → writing.', 'Короткое слово на согласную после одной гласной: удваиваем, run → running, sit → sitting, swim → swimming.', '-ie → -y: lie → lying, die → dying.'] },
      { t: 'h2', text: u ? 'Коли вживається Present Continuous' : 'Когда употребляется Present Continuous' },
      { t: 'table', head: u ? ['Коли', 'Приклад'] : ['Когда', 'Пример'], rows: u ? [
        ['дія відбувається зараз', 'I’m talking on the phone.'],
        ['тимчасова ситуація в цей період', 'She’s living with her aunt this month.'],
        ['план на найближчий час', 'We’re going to the cinema tonight.'],
        ['щось змінюється', 'Your English is getting better!'],
        ['звичка, яка дратує (з always)', 'He’s always losing his keys!'],
      ] : [
        ['действие происходит сейчас', 'I’m talking on the phone.'],
        ['временная ситуация в этот период', 'She’s living with her aunt this month.'],
        ['план на ближайшее время', 'We’re going to the cinema tonight.'],
        ['что-то меняется', 'Your English is getting better!'],
        ['привычка, которая раздражает (с always)', 'He’s always losing his keys!'],
      ] },
      { t: 'h2', text: u ? 'Слова-маркери' : 'Слова-маркеры' },
      { t: 'p', text: 'now, right now, at the moment, today, this week, this month, these days, currently, still, Look!, Listen!, tonight, tomorrow' },
      { t: 'h2', text: u ? '15 прикладів з перекладом' : '15 примеров с переводом' },
      { t: 'ex', items: PC_EX.map(pick(u)) },
      { t: 'h2', text: u ? 'Дієслова стану' : 'Глаголы состояния' },
      { t: 'p', text: u ? 'Деякі дієслова описують стан, а не дію: **know, like, love, hate, want, need, understand, believe, own**. Їх ставимо в Present Simple навіть «зараз»: **I know the answer. I want a pizza now.**' : 'Некоторые глаголы описывают состояние, а не действие: **know, like, love, hate, want, need, understand, believe, own**. Их ставим в Present Simple даже «сейчас»: **I know the answer. I want a pizza now.**' },
      { t: 'h2', text: u ? 'Present Continuous чи Present Simple' : 'Present Continuous или Present Simple' },
      { t: 'p', text: u ? '[Present Simple](/grammar/present-simple) про звички й факти: **I play tennis on Mondays.** Present Continuous про те, що відбувається зараз: **I am playing tennis now.** Детальніше в [тренажері Simple чи Continuous](/grammar/trainer/simple-vs-continuous).' : '[Present Simple](/grammar/present-simple) про привычки и факты: **I play tennis on Mondays.** Present Continuous про то, что происходит сейчас: **I am playing tennis now.** Подробнее в [тренажёре Simple или Continuous](/grammar/trainer/simple-vs-continuous).' },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['Look! The baby ___ (sleep).', 'is sleeping'],
        ['They ___ (not / watch) TV now.', 'aren’t watching'],
        ['___ you ___ (listen) to music?', 'Are you listening'],
        ['I ___ (write) a letter at the moment.', 'am writing'],
        ['She ___ (run) in the park.', 'is running'],
        ['We ___ (meet) Jack tonight.', 'are meeting'],
        ['Why ___ you ___ (laugh)?', 'are you laughing'],
        ['It ___ (get) dark.', 'is getting'],
      ] },
    ],
    faq: u ? [
      { q: 'Коли вживається Present Continuous?', a: 'Коли дія відбувається зараз (I am reading), у цей період (I am learning Spanish this year), коли щось змінюється (It is getting colder) або запланована на найближчий час (I am meeting Tom tomorrow).' },
      { q: 'Яка формула Present Continuous?', a: 'am / is / are + дієслово з закінченням -ing: I am working, she is working, they are working. Заперечення: isn’t / aren’t / am not + -ing.' },
      { q: 'Які слова-маркери Present Continuous?', a: 'now, right now, at the moment, today, this week, these days, still, Look!, Listen!' },
      { q: 'Чому know, like і want не мають -ing?', a: 'Це дієслова стану, а не дії, тому навіть про «зараз» кажемо в Present Simple: I know, I like, I want.' },
      { q: 'Як сказати про плани в Present Continuous?', a: 'Якщо вже домовились про час і місце: I’m seeing the dentist on Monday. We’re flying to Paris on Friday.' },
    ] : [
      { q: 'Когда употребляется Present Continuous?', a: 'Когда действие происходит сейчас (I am reading), в этот период (I am learning Spanish this year), когда что-то меняется (It is getting colder) или запланировано на ближайшее время (I am meeting Tom tomorrow).' },
      { q: 'Какая формула Present Continuous?', a: 'am / is / are + глагол с окончанием -ing: I am working, she is working, they are working. Отрицание: isn’t / aren’t / am not + -ing.' },
      { q: 'Какие слова-маркеры Present Continuous?', a: 'now, right now, at the moment, today, this week, these days, still, Look!, Listen!' },
      { q: 'Почему у know, like и want нет -ing?', a: 'Это глаголы состояния, а не действия, поэтому даже про «сейчас» говорим в Present Simple: I know, I like, I want.' },
      { q: 'Как сказать о планах в Present Continuous?', a: 'Если уже договорились о времени и месте: I’m seeing the dentist on Monday. We’re flying to Paris on Friday.' },
    ],
    links: [
      { href: '/grammar-book/beginner/present-continuous', label: u ? 'Present Continuous для початківців' : 'Present Continuous для начинающих' },
      { href: '/grammar/present-simple', label: 'Present Simple' },
      { href: '/grammar/trainer/simple-vs-continuous', label: u ? 'Тренажер Simple чи Continuous' : 'Тренажёр Simple или Continuous' },
      { href: '/grammar/past-continuous', label: 'Past Continuous' },
    ],
  };
};

export const GUIDES_5: Record<string, { uk: Guide; ru: Guide }> = {
  'grammar:present-simple': { uk: ps('uk'), ru: ps('ru') },
  'grammar:present-continuous': { uk: pc('uk'), ru: pc('ru') },
};
