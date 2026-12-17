// Розширені пояснення, частина 6: таблиця неправильних дієслів (запит «таблиця неправильних дієслів», ~9 900 пошуків на місяць).
import type { Guide } from './seo-guides';

// Топ-30: V1, V2, V3, переклад uk, переклад ru
const TOP30: [string, string, string, string, string][] = [
  ['be', 'was / were', 'been', 'бути', 'быть'],
  ['have', 'had', 'had', 'мати', 'иметь'],
  ['do', 'did', 'done', 'робити', 'делать'],
  ['go', 'went', 'gone', 'йти, їхати', 'идти, ехать'],
  ['say', 'said', 'said', 'казати', 'говорить, сказать'],
  ['get', 'got', 'got / gotten', 'отримувати, діставатися', 'получать, добираться'],
  ['make', 'made', 'made', 'робити, створювати', 'делать, создавать'],
  ['know', 'knew', 'known', 'знати', 'знать'],
  ['think', 'thought', 'thought', 'думати', 'думать'],
  ['take', 'took', 'taken', 'брати', 'брать'],
  ['see', 'saw', 'seen', 'бачити', 'видеть'],
  ['come', 'came', 'come', 'приходити', 'приходить'],
  ['give', 'gave', 'given', 'давати', 'давать'],
  ['find', 'found', 'found', 'знаходити', 'находить'],
  ['tell', 'told', 'told', 'розповідати', 'рассказывать'],
  ['feel', 'felt', 'felt', 'відчувати', 'чувствовать'],
  ['leave', 'left', 'left', 'залишати, їхати', 'оставлять, уезжать'],
  ['put', 'put', 'put', 'класти', 'класть'],
  ['bring', 'brought', 'brought', 'приносити', 'приносить'],
  ['begin', 'began', 'begun', 'починати', 'начинать'],
  ['write', 'wrote', 'written', 'писати', 'писать'],
  ['read', 'read', 'read', 'читати', 'читать'],
  ['eat', 'ate', 'eaten', 'їсти', 'есть'],
  ['drink', 'drank', 'drunk', 'пити', 'пить'],
  ['buy', 'bought', 'bought', 'купувати', 'покупать'],
  ['speak', 'spoke', 'spoken', 'говорити', 'говорить'],
  ['meet', 'met', 'met', 'зустрічати', 'встречать'],
  ['sleep', 'slept', 'slept', 'спати', 'спать'],
  ['swim', 'swam', 'swum', 'плавати', 'плавать'],
  ['forget', 'forgot', 'forgotten', 'забувати', 'забывать'],
];

const EX: [string, string, string][] = [
  ['I usually go to school by bus.', 'Я зазвичай їжджу до школи автобусом.', 'Я обычно езжу в школу на автобусе.'],
  ['Yesterday I went to the cinema with Emma.', 'Учора я ходив у кіно з Еммою.', 'Вчера я ходил в кино с Эммой.'],
  ['Have you ever been to London?', 'Ти коли-небудь був у Лондоні?', 'Ты когда-нибудь был в Лондоне?'],
  ['Did you see the new film?', 'Ти бачив новий фільм?', 'Ты видел новый фильм?'],
  ['She has already eaten her lunch.', 'Вона вже з’їла свій обід.', 'Она уже съела свой обед.'],
  ['We bought a cake for Mum.', 'Ми купили торт для мами.', 'Мы купили торт для мамы.'],
  ['This book was written in 1950.', 'Цю книжку написали в 1950 році.', 'Эту книгу написали в 1950 году.'],
  ['I didn’t sleep well last night.', 'Я погано спав минулої ночі.', 'Я плохо спал прошлой ночью.'],
  ['Tom has lost his keys again.', 'Том знову загубив ключі.', 'Том снова потерял ключи.'],
  ['The lesson began at nine.', 'Урок почався о дев’ятій.', 'Урок начался в девять.'],
  ['I have never swum in the ocean.', 'Я ніколи не плавав в океані.', 'Я никогда не плавал в океане.'],
  ['When I came home, everyone had left.', 'Коли я прийшов додому, всі вже пішли.', 'Когда я пришёл домой, все уже ушли.'],
];

const verbs = (l: 'uk' | 'ru'): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'Як вживати три форми неправильних дієслів' : 'Как употреблять три формы неправильных глаголов',
    blocks: [
      { t: 'p', text: u
        ? 'У кожного дієслова три форми: **V1** (Infinitive), **V2** (Past Simple) і **V3** (Past Participle). У правильних дієслів друга й третя форми закінчуються на -ed: work, worked, worked. Неправильні змінюються по-своєму: go, went, gone. Головне не просто вивчити таблицю, а знати, де яка форма потрібна.'
        : 'У каждого глагола три формы: **V1** (Infinitive), **V2** (Past Simple) и **V3** (Past Participle). У правильных глаголов вторая и третья формы заканчиваются на -ed: work, worked, worked. Неправильные меняются по-своему: go, went, gone. Главное не просто выучить таблицу, а знать, где какая форма нужна.' },
      { t: 'table', head: u ? ['Форма', 'Де вживаємо', 'Приклад'] : ['Форма', 'Где употребляем', 'Пример'], rows: [
        ['V1 go', u ? 'Present Simple, майбутній час, після to, can, must, did' : 'Present Simple, будущее время, после to, can, must, did', 'I go. I will go. Did you go?'],
        ['V2 went', u ? 'Past Simple, тільки у ствердженнях' : 'Past Simple, только в утверждениях', 'I went home yesterday.'],
        ['V3 gone', u ? 'Present Perfect, Past Perfect, пасив' : 'Present Perfect, Past Perfect, пассив', 'She has gone. It was written.'],
      ] },
      { t: 'p', text: u
        ? '**Лайфхак:** у питаннях і запереченнях Past Simple минуле вже «сидить» у слові did, тому дієслово повертається в першу форму: Did you **go**? I didn’t **go**. Більше про це в темі [Past Simple](/grammar/past-simple).'
        : '**Лайфхак:** в вопросах и отрицаниях Past Simple прошлое уже «сидит» в слове did, поэтому глагол возвращается в первую форму: Did you **go**? I didn’t **go**. Подробнее в теме [Past Simple](/grammar/past-simple).' },
      { t: 'h2', text: u ? '4 типи неправильних дієслів: вчити легше групами' : '4 типа неправильных глаголов: учить легче группами' },
      { t: 'table', head: u ? ['Тип', 'Як змінюється', 'Приклади'] : ['Тип', 'Как меняется', 'Примеры'], rows: [
        ['A A A', u ? 'усі три форми однакові' : 'все три формы одинаковые', 'cut, put, let, hit, cost, shut, set, hurt, read'],
        ['A B B', u ? 'друга і третя однакові' : 'вторая и третья одинаковые', 'buy, bought, bought; think, teach, catch, bring, find, keep, sleep, feel, leave, meet, send, spend, make, say, tell, sell'],
        ['A B C', u ? 'усі три різні' : 'все три разные', 'go, went, gone; see, eat, write, take, give, speak, drive, know, begin, drink, swim'],
        ['A B A', u ? 'третя як перша' : 'третья как первая', 'come, came, come; become, became, become; run, ran, run'],
      ] },
      { t: 'p', text: u
        ? 'Найпростіше почати з групи A A A: там нічого не змінюється. Далі A B B, бо треба запам’ятати лише одну нову форму. Найбільше уваги потребує група A B C.'
        : 'Проще всего начать с группы A A A: там ничего не меняется. Дальше A B B, потому что нужно запомнить только одну новую форму. Больше всего внимания требует группа A B C.' },
      { t: 'h2', text: u ? 'Топ-30 неправильних дієслів, які потрібні першими' : 'Топ-30 неправильных глаголов, которые нужны первыми' },
      { t: 'p', text: u
        ? 'Ці 30 дієслів трапляються в розмові й текстах найчастіше. Вивчіть їх першими, решту з [повної таблиці](/irregular-verbs/print) додавайте поступово.'
        : 'Эти 30 глаголов встречаются в разговоре и текстах чаще всего. Выучите их первыми, остальные из [полной таблицы](/irregular-verbs/print) добавляйте постепенно.' },
      { t: 'table', head: ['V1', 'V2', 'V3', u ? 'Переклад' : 'Перевод'], rows: TOP30.map(([a, b, c, uk, ru]) => [a, b, c, u ? uk : ru]) },
      { t: 'h2', text: u ? '12 прикладів з перекладом' : '12 примеров с переводом' },
      { t: 'ex', items: EX.map(([en, uk, ru]) => [en, u ? uk : ru] as [string, string]) },
      { t: 'h2', text: u ? 'План: 200 дієслів за 4 тижні' : 'План: 200 глаголов за 4 недели' },
      { t: 'ul', items: u
        ? ['**Тиждень 1.** Група A A A і топ-30 з таблиці вище. По 5–7 дієслів на день.', '**Тиждень 2.** Група A B B: buy, bought, bought і схожі. Кажіть форми вголос і складайте з ними речення про свій день.', '**Тиждень 3.** Група A B C. Тут допомагають римовані трійки: sing, sang, sung; drink, drank, drunk; swim, swam, swum.', '**Тиждень 4.** Повторення всієї таблиці в [іграх з дієсловами](/irregular-verbs/games) і [друк плаката](/irregular-verbs/poster) на стіну.']
        : ['**Неделя 1.** Группа A A A и топ-30 из таблицы выше. По 5–7 глаголов в день.', '**Неделя 2.** Группа A B B: buy, bought, bought и похожие. Произносите формы вслух и составляйте с ними предложения о своём дне.', '**Неделя 3.** Группа A B C. Здесь помогают рифмованные тройки: sing, sang, sung; drink, drank, drunk; swim, swam, swum.', '**Неделя 4.** Повторение всей таблицы в [играх с глаголами](/irregular-verbs/games) и [печать плаката](/irregular-verbs/poster) на стену.'] },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['Yesterday I ___ (buy) new shoes.', 'bought'],
        ['Have you ___ (see) my phone?', 'seen'],
        ['She ___ (write) a letter to her grandma last week.', 'wrote'],
        ['Did you ___ (eat) breakfast?', 'eat'],
        ['The window was ___ (break) by the ball.', 'broken'],
        ['We have ___ (know) each other for years.', 'known'],
        ['Tom ___ (come) home late last night.', 'came'],
        ['I have never ___ (drink) coffee.', 'drunk'],
        ['They ___ (leave) the party at ten.', 'left'],
        ['Has she ___ (begin) her new job?', 'begun'],
      ] },
    ],
    faq: u ? [
      { q: 'Чим відрізняється друга форма від третьої?', a: 'Друга форма (V2) для минулого часу: I saw him yesterday. Третя (V3) працює разом з have, has, had або в пасиві: I have seen this film. The film was seen by millions.' },
      { q: 'Чому в питанні Did you go перша форма?', a: 'Бо минулий час уже показує слово did. Тому після did, didn’t завжди перша форма: Did she call? He didn’t come.' },
      { q: 'Коли was, а коли were?', a: 'Was з I, he, she, it: I was tired. Were з you, we, they: They were at home.' },
      { q: 'Чому в деяких дієслів дві форми, як learnt і learned?', a: 'Це британський і американський варіанти. Learnt, burnt, dreamt частіше в Британії, learned, burned, dreamed в США. Обидва варіанти правильні.' },
      { q: 'Які неправильні дієслова найважливіші для НМТ?', a: 'Почніть з топ-30 з таблиці вище, потім пройдіть усі 136. На НМТ форми дієслів трапляються в завданнях на граматику й у текстах, тож знати всю таблицю корисно.' },
    ] : [
      { q: 'Чем отличается вторая форма от третьей?', a: 'Вторая форма (V2) для прошедшего времени: I saw him yesterday. Третья (V3) работает вместе с have, has, had или в пассиве: I have seen this film. The film was seen by millions.' },
      { q: 'Почему в вопросе Did you go первая форма?', a: 'Потому что прошедшее время уже показывает слово did. Поэтому после did, didn’t всегда первая форма: Did she call? He didn’t come.' },
      { q: 'Когда was, а когда were?', a: 'Was с I, he, she, it: I was tired. Were с you, we, they: They were at home.' },
      { q: 'Почему у некоторых глаголов две формы, как learnt и learned?', a: 'Это британский и американский варианты. Learnt, burnt, dreamt чаще в Британии, learned, burned, dreamed в США. Оба варианта правильные.' },
      { q: 'Какие неправильные глаголы важнее всего для НМТ?', a: 'Начните с топ-30 из таблицы выше, потом пройдите все 136. На НМТ формы глаголов встречаются в заданиях на грамматику и в текстах, так что знать всю таблицу полезно.' },
    ],
    links: [
      { href: '/irregular-verbs/games', label: u ? 'Ігри з неправильними дієсловами' : 'Игры с неправильными глаголами' },
      { href: '/grammar/past-simple', label: 'Past Simple' },
      { href: '/grammar/present-perfect', label: 'Present Perfect' },
      { href: '/grammar/passive-voice', label: 'Passive Voice' },
    ],
  };
};

export const GUIDES_6: Record<string, { uk: Guide; ru: Guide }> = {
  'page:irregular-verbs': { uk: verbs('uk'), ru: verbs('ru') },
};
