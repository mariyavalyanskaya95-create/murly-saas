// Розширені пояснення, частина 2: сторінки на позиціях 8-15 (грудень 2026).
import type { Guide } from './seo-guides';

type Row = [string, string, string];
const pick = (u: boolean) => (r: Row) => [r[0], u ? r[1] : r[2]] as [string, string];

// ---------- Comparatives and superlatives ----------
const CMP_EX: Row[] = [
  ['My bag is bigger than yours.', 'Моя сумка більша за твою.', 'Моя сумка больше твоей.'],
  ['This test is easier than the last one.', 'Цей тест легший за минулий.', 'Этот тест легче прошлого.'],
  ['Summer is hotter than spring.', 'Літо спекотніше за весну.', 'Лето жарче весны.'],
  ['English is more interesting than maths for me.', 'Для мене англійська цікавіша за математику.', 'Для меня английский интереснее математики.'],
  ['Kyiv is the biggest city in Ukraine.', 'Київ найбільше місто України.', 'Киев самый большой город Украины.'],
  ['It was the best day of my life.', 'Це був найкращий день у моєму житті.', 'Это был лучший день в моей жизни.'],
  ['She is the most famous singer in the world.', 'Вона найвідоміша співачка у світі.', 'Она самая известная певица в мире.'],
  ['Today is worse than yesterday.', 'Сьогодні гірше, ніж учора.', 'Сегодня хуже, чем вчера.'],
  ['My brother is as tall as my dad.', 'Мій брат такий самий високий, як тато.', 'Мой брат такой же высокий, как папа.'],
  ['This film isn’t as good as the book.', 'Цей фільм не такий хороший, як книжка.', 'Этот фильм не такой хороший, как книга.'],
  ['The more you read, the better you write.', 'Що більше читаєш, то краще пишеш.', 'Чем больше читаешь, тем лучше пишешь.'],
  ['Who is the youngest in your family?', 'Хто наймолодший у твоїй сім’ї?', 'Кто самый младший в твоей семье?'],
];
const cmp = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  return {
    title: u ? 'Comparatives and superlatives: таблиця, приклади й вправи' : 'Comparatives and superlatives: таблица, примеры и упражнения',
    blocks: [
      { t: 'p', text: u ? '**Comparative** (вищий ступінь) порівнює двох: bigger, more interesting. **Superlative** (найвищий ступінь) виділяє одного з групи: the biggest, the most interesting. Форма залежить від довжини прикметника.' : '**Comparative** (сравнительная степень) сравнивает двоих: bigger, more interesting. **Superlative** (превосходная степень) выделяет одного из группы: the biggest, the most interesting. Форма зависит от длины прилагательного.' },
      { t: 'h2', text: u ? 'Таблиця comparative and superlative' : 'Таблица comparative and superlative' },
      { t: 'table', head: u ? ['Прикметник', 'Правило', 'Comparative', 'Superlative'] : ['Прилагательное', 'Правило', 'Comparative', 'Superlative'], rows: u ? [
        ['short, tall', 'один склад: + er / the + est', 'shorter, taller', 'the shortest, the tallest'],
        ['nice, large', 'на -e: + r / the + st', 'nicer, larger', 'the nicest, the largest'],
        ['big, hot', 'голосний + приголосний: подвоюємо', 'bigger, hotter', 'the biggest, the hottest'],
        ['happy, easy', '-y → -ier / the -iest', 'happier, easier', 'the happiest, the easiest'],
        ['famous, beautiful', 'два і більше склади: more / the most', 'more famous', 'the most famous'],
        ['good, bad, far', 'винятки', 'better, worse, further', 'the best, the worst, the furthest'],
      ] : [
        ['short, tall', 'один слог: + er / the + est', 'shorter, taller', 'the shortest, the tallest'],
        ['nice, large', 'на -e: + r / the + st', 'nicer, larger', 'the nicest, the largest'],
        ['big, hot', 'гласная + согласная: удваиваем', 'bigger, hotter', 'the biggest, the hottest'],
        ['happy, easy', '-y → -ier / the -iest', 'happier, easier', 'the happiest, the easiest'],
        ['famous, beautiful', 'два и больше слогов: more / the most', 'more famous', 'the most famous'],
        ['good, bad, far', 'исключения', 'better, worse, further', 'the best, the worst, the furthest'],
      ] },
      { t: 'p', text: u ? 'Після comparative ставимо **than**: older than me. Перед superlative майже завжди **the**: the oldest in the class. Ще кілька винятків: many / much → more → the most, little → less → the least.' : 'После comparative ставим **than**: older than me. Перед superlative почти всегда **the**: the oldest in the class. Ещё несколько исключений: many / much → more → the most, little → less → the least.' },
      { t: 'h2', text: u ? '12 прикладів з перекладом' : '12 примеров с переводом' },
      { t: 'ex', items: CMP_EX.map(pick(u)) },
      { t: 'h2', text: u ? 'As ... as і The more, the better' : 'As ... as и The more, the better' },
      { t: 'ul', items: u ? [
        '**as + прикметник + as**: такий самий, як. She is as clever as her sister.',
        '**not as ... as**: не такий, як. It isn’t as cold as yesterday.',
        '**the + comparative, the + comparative**: що більше, то краще. The sooner, the better.',
        '**much / a lot / a bit + comparative**: значно або трохи. Much bigger, a bit cheaper.',
      ] : [
        '**as + прилагательное + as**: такой же, как. She is as clever as her sister.',
        '**not as ... as**: не такой, как. It isn’t as cold as yesterday.',
        '**the + comparative, the + comparative**: чем больше, тем лучше. The sooner, the better.',
        '**much / a lot / a bit + comparative**: намного или немного. Much bigger, a bit cheaper.',
      ] },
      { t: 'h2', text: u ? 'Типові помилки' : 'Типичные ошибки' },
      { t: 'table', head: u ? ['Неправильно', 'Правильно'] : ['Неправильно', 'Правильно'], rows: [
        ['more bigger', 'bigger'],
        ['gooder, the goodest', 'better, the best'],
        ['taller then me', 'taller than me'],
        ['She is most famous', 'She is the most famous'],
        ['more easy', 'easier'],
      ] },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['An elephant is ___ (heavy) than a horse.', 'heavier'],
        ['This is ___ (good) pizza in town.', 'the best'],
        ['Maths is ___ (difficult) than art.', 'more difficult'],
        ['July is ___ (hot) month of the year.', 'the hottest'],
        ['My room is ___ (small) than yours.', 'smaller'],
        ['He is ___ (bad) player in the team.', 'the worst'],
        ['Tom is as ___ (tall) as Ben.', 'tall'],
        ['The ___ (early) we start, the ___ (soon) we finish.', 'earlier, sooner'],
      ] },
    ],
    faq: [
      { q: u ? 'Чим comparative відрізняється від superlative?' : 'Чем comparative отличается от superlative?', a: u ? 'Comparative порівнює двох (taller than Tom), superlative виділяє одного з групи (the tallest in the class).' : 'Comparative сравнивает двоих (taller than Tom), superlative выделяет одного из группы (the tallest in the class).' },
      { q: u ? 'Коли more, а коли -er?' : 'Когда more, а когда -er?', a: u ? 'Короткі прикметники з одного складу і на -y отримують -er (cheap → cheaper, funny → funnier). Довші беруть more (more expensive).' : 'Короткие прилагательные из одного слога и на -y получают -er (cheap → cheaper, funny → funnier). Длинные берут more (more expensive).' },
      { q: u ? 'Які винятки треба запам’ятати?' : 'Какие исключения нужно запомнить?', a: 'good → better → the best, bad → worse → the worst, far → further → the furthest, many / much → more → the most, little → less → the least.' },
      { q: u ? 'Чому перед superlative ставимо the?' : 'Почему перед superlative ставим the?', a: u ? 'Бо мова про одного конкретного з групи: найвищий у класі може бути тільки один.' : 'Потому что речь об одном конкретном из группы: самым высоким в классе может быть только один.' },
    ],
    links: [
      { href: '/grammar/trainer/comparatives', label: u ? 'Тренажер ступенів порівняння' : 'Тренажёр степеней сравнения' },
      { href: '/grammar/articles', label: u ? 'Артиклі a, an, the' : 'Артикли a, an, the' },
      { href: '/grammar', label: u ? 'Уся граматика' : 'Вся грамматика' },
    ],
  };
};

// ---------- Prepositions of place ----------
const PREP: Row[] = [
  ['in', 'у, всередині', 'в, внутри'],
  ['on', 'на (поверхні)', 'на (поверхности)'],
  ['under', 'під', 'под'],
  ['next to / beside', 'поруч з', 'рядом с'],
  ['behind', 'позаду, за', 'позади, за'],
  ['in front of', 'перед', 'перед'],
  ['between', 'між (двома)', 'между (двумя)'],
  ['opposite', 'навпроти', 'напротив'],
  ['above / over', 'над', 'над'],
  ['near', 'біля, недалеко', 'возле, недалеко'],
  ['at', 'у точці, біля (at the door, at school)', 'в точке, у (at the door, at school)'],
];
const PREP_EX: Row[] = [
  ['The cat is under the table.', 'Кіт під столом.', 'Кот под столом.'],
  ['My phone is on the sofa.', 'Мій телефон на дивані.', 'Мой телефон на диване.'],
  ['The keys are in my bag.', 'Ключі в моїй сумці.', 'Ключи в моей сумке.'],
  ['The bank is next to the café.', 'Банк поруч з кафе.', 'Банк рядом с кафе.'],
  ['The car is in front of the house.', 'Машина перед будинком.', 'Машина перед домом.'],
  ['The garden is behind the school.', 'Сад за школою.', 'Сад за школой.'],
  ['The shop is between the bank and the park.', 'Магазин між банком і парком.', 'Магазин между банком и парком.'],
  ['The lamp is above the bed.', 'Лампа над ліжком.', 'Лампа над кроватью.'],
  ['The pharmacy is opposite the station.', 'Аптека навпроти вокзалу.', 'Аптека напротив вокзала.'],
  ['Wait for me at the bus stop.', 'Чекай мене на зупинці.', 'Жди меня на остановке.'],
];
const prep = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  return {
    title: u ? 'Прийменники місця: in, on, under, next to, behind, in front of, between' : 'Предлоги места: in, on, under, next to, behind, in front of, between',
    blocks: [
      { t: 'p', text: u ? 'Прийменники місця відповідають на питання **Where?** (Де?). Їх зручно вчити парами з картинкою: кіт у коробці, на коробці, під коробкою, за коробкою.' : 'Предлоги места отвечают на вопрос **Where?** (Где?). Их удобно учить парами с картинкой: кот в коробке, на коробке, под коробкой, за коробкой.' },
      { t: 'h2', text: u ? 'Таблиця прийменників місця з перекладом' : 'Таблица предлогов места с переводом' },
      { t: 'table', head: u ? ['Прийменник', 'Переклад'] : ['Предлог', 'Перевод'], rows: PREP.map((r) => [r[0], u ? r[1] : r[2]]) },
      { t: 'h2', text: u ? 'In, on чи at' : 'In, on или at' },
      { t: 'ul', items: u ? [
        '**in**: всередині чогось або в межах місця. In the box, in the room, in Kyiv, in the park.',
        '**on**: на поверхні або на лінії. On the table, on the wall, on the floor, on the second floor.',
        '**at**: конкретна точка чи місце, де щось роблять. At the door, at school, at home, at the cinema.',
      ] : [
        '**in**: внутри чего-то или в пределах места. In the box, in the room, in Kyiv, in the park.',
        '**on**: на поверхности или на линии. On the table, on the wall, on the floor, on the second floor.',
        '**at**: конкретная точка или место, где что-то делают. At the door, at school, at home, at the cinema.',
      ] },
      { t: 'h2', text: u ? '10 прикладів з перекладом' : '10 примеров с переводом' },
      { t: 'ex', items: PREP_EX.map(pick(u)) },
      { t: 'p', text: u ? 'Зверніть увагу: **in front of** пишеться трьома словами, а **next to** двома. Between вживаємо для двох предметів, для більшої кількості частіше among.' : 'Обратите внимание: **in front of** пишется тремя словами, а **next to** двумя. Between употребляем для двух предметов, для большего количества чаще among.' },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['The book is ___ the shelf. (на)', 'on'],
        ['The dog is sleeping ___ the bed. (під)', 'under'],
        ['There is milk ___ the fridge. (у)', 'in'],
        ['The chair is ___ the desk and the window. (між)', 'between'],
        ['Meet me ___ the entrance. (біля входу)', 'at'],
        ['The tree is ___ the house. (перед)', 'in front of'],
      ] },
    ],
    faq: [
      { q: u ? 'Які прийменники місця вчать першими?' : 'Какие предлоги места учат первыми?', a: 'in, on, under, next to, behind, in front of, between.' },
      { q: u ? 'Як сказати «під» англійською?' : 'Как сказать «под» по-английски?', a: u ? 'Under: The cat is under the chair. Іноді below, якщо щось нижче, але не прямо під.' : 'Under: The cat is under the chair. Иногда below, если что-то ниже, но не прямо под.' },
      { q: u ? 'Чим above відрізняється від over?' : 'Чем above отличается от over?', a: u ? 'Обидва означають «над». Over частіше про рух або накриття (a bridge over the river), above просто вище (a picture above the sofa).' : 'Оба значат «над». Over чаще про движение или накрытие (a bridge over the river), above просто выше (a picture above the sofa).' },
      { q: u ? 'At home чи in home?' : 'At home или in home?', a: u ? 'Правильно at home. Так само at school, at work, at the station.' : 'Правильно at home. Так же at school, at work, at the station.' },
    ],
    links: [
      { href: '/grammar/trainer/prepositions-time', label: u ? 'Прийменники часу: in, on, at' : 'Предлоги времени: in, on, at' },
      { href: '/grammar/trainer/there-is-are', label: 'There is / there are' },
      { href: '/grammar/trainer', label: u ? 'Усі тренажери' : 'Все тренажёры' },
    ],
  };
};

// ---------- Have and have got ----------
const HAVE_EX: Row[] = [
  ['I have got a sister. = I have a sister.', 'У мене є сестра.', 'У меня есть сестра.'],
  ['She has got blue eyes.', 'У неї блакитні очі.', 'У неё голубые глаза.'],
  ['We haven’t got a car.', 'У нас немає машини.', 'У нас нет машины.'],
  ['Have you got a pen?', 'У тебе є ручка?', 'У тебя есть ручка?'],
  ['Do you have a pet?', 'У тебе є домашня тварина?', 'У тебя есть домашнее животное?'],
  ['He doesn’t have time today.', 'У нього сьогодні немає часу.', 'У него сегодня нет времени.'],
  ['They have got two cats.', 'У них двоє котів.', 'У них две кошки.'],
  ['Has your school got a gym?', 'У твоїй школі є спортзал?', 'В твоей школе есть спортзал?'],
  ['I have breakfast at 8.', 'Я снідаю о восьмій.', 'Я завтракаю в восемь.'],
  ['I had a bike when I was six.', 'У мене був велосипед, коли мені було шість.', 'У меня был велосипед, когда мне было шесть.'],
];
const have = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  return {
    title: u ? 'Have і have got: різниця, таблиця, вправи' : 'Have и have got: разница, таблица, упражнения',
    blocks: [
      { t: 'p', text: u ? 'І **have**, і **have got** означають «у мене є». Have got частіше звучить у британській розмовній мові, have підходить завжди. Головна різниця в тому, як будуються питання й заперечення.' : 'И **have**, и **have got** значат «у меня есть». Have got чаще звучит в британской разговорной речи, have подходит всегда. Главная разница в том, как строятся вопросы и отрицания.' },
      { t: 'h2', text: u ? 'Таблиця have got' : 'Таблица have got' },
      { t: 'table', head: u ? ['', 'Ствердження', 'Заперечення', 'Питання'] : ['', 'Утверждение', 'Отрицание', 'Вопрос'], rows: [
        ['I / you / we / they', 'I have got (I’ve got)', 'I haven’t got', 'Have you got...?'],
        ['he / she / it', 'She has got (she’s got)', 'She hasn’t got', 'Has she got...?'],
      ] },
      { t: 'h2', text: u ? 'Таблиця have' : 'Таблица have' },
      { t: 'table', head: u ? ['', 'Ствердження', 'Заперечення', 'Питання'] : ['', 'Утверждение', 'Отрицание', 'Вопрос'], rows: [
        ['I / you / we / they', 'I have', 'I don’t have', 'Do you have...?'],
        ['he / she / it', 'She has', 'She doesn’t have', 'Does she have...?'],
      ] },
      { t: 'p', text: u ? 'Не змішуйте: **Do you have got** неправильно. Або Have you got...?, або Do you have...? Відповідь коротка: Yes, I have. / No, I haven’t. або Yes, I do. / No, I don’t.' : 'Не смешивайте: **Do you have got** неправильно. Либо Have you got...?, либо Do you have...? Ответ короткий: Yes, I have. / No, I haven’t. или Yes, I do. / No, I don’t.' },
      { t: 'h2', text: u ? 'Коли have got не підходить' : 'Когда have got не подходит' },
      { t: 'ul', items: u ? [
        'Дії та звички: have breakfast, have a shower, have fun, have a lesson. Тут тільки have.',
        'Минулий час: I had a dog. Форми had got у значенні «було» майже не вживають.',
        'Американська англійська: частіше просто have і do you have.',
      ] : [
        'Действия и привычки: have breakfast, have a shower, have fun, have a lesson. Тут только have.',
        'Прошедшее время: I had a dog. Форму had got в значении «было» почти не используют.',
        'Американский английский: чаще просто have и do you have.',
      ] },
      { t: 'h2', text: u ? '10 прикладів з перекладом' : '10 примеров с переводом' },
      { t: 'ex', items: HAVE_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['She ___ got a new phone.', 'has'],
        ['___ you got any brothers?', 'Have'],
        ['We ___ got a garden. (заперечення)', 'haven’t'],
        ['___ he have a bike?', 'Does'],
        ['I ___ have time now. (заперечення)', 'don’t'],
        ['They ___ lunch at 1 o’clock.', 'have'],
      ] },
    ],
    faq: [
      { q: u ? 'Яка різниця між have і have got?' : 'Какая разница между have и have got?', a: u ? 'За значенням «мати» різниці немає. Have got розмовніше і британське, а питання й заперечення з ним без do: Have you got? I haven’t got.' : 'По значению «иметь» разницы нет. Have got разговорнее и британское, а вопросы и отрицания с ним без do: Have you got? I haven’t got.' },
      { q: u ? 'Коли has, а коли have?' : 'Когда has, а когда have?', a: u ? 'Has для he, she, it і одного предмета чи людини (my mum has). Have для I, you, we, they.' : 'Has для he, she, it и одного предмета или человека (my mum has). Have для I, you, we, they.' },
      { q: u ? 'Чи можна сказати I have got breakfast?' : 'Можно ли сказать I have got breakfast?', a: u ? 'Ні. Коли have означає дію (снідати, приймати душ), got не додаємо: I have breakfast.' : 'Нет. Когда have означает действие (завтракать, принимать душ), got не добавляем: I have breakfast.' },
    ],
    links: [
      { href: '/grammar-book/beginner/am-is-are', label: u ? 'Am, is, are' : 'Am, is, are' },
      { href: '/grammar/present-simple', label: 'Present Simple' },
      { href: '/lessons/gr-have-you-ever', label: u ? 'Have you ever' : 'Have you ever' },
    ],
  };
};

export const GUIDES_2: Record<string, { uk: Guide; ru: Guide }> = {
  'grammar:comparatives-superlatives': { uk: cmp('uk'), ru: cmp('ru') },
  'trainer:prepositions-place': { uk: prep('uk'), ru: prep('ru') },
  'book:have-and-have-got': { uk: have('uk'), ru: have('ru') },
};
