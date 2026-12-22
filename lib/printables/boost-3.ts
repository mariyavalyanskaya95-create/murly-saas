// Розширення платних матеріалів, частина 3: сленг UK і US, ідіоми, шаблони письма.
import type { Block, L2 } from './types';
import type { Boost } from './boost';

const L = (uk: string, ru: string): L2 => ({ uk, ru });
const T = (uk: string, ru: string, rows: [string, string][]): Block => ({ tasks: { title: L(uk, ru), items: rows.map((r) => r[0]), keys: rows.map((r) => r[1]) } });
type W4 = [string, string, string, string]; // вираз, uk, ru, приклад
const table = (rows: W4[], n0 = 0): Block => ({ table: { head: [L('Вираз', 'Выражение'), L('Що означає', 'Что значит'), 'Example'], rows: rows.map(([w, uk, ru, ex], i) => [n0 ? `${n0 + i}. ${w}` : w, L(uk, ru), ex]) } });
const cards = (rows: W4[]): Block => ({ cards: rows.map(([w, uk, ru]) => ({ front: w, back: L(uk, ru) })) });

// ---------- Британський сленг ----------
const UK_MORE: W4[] = [
  ['telly', 'телевізор', 'телевизор', 'Is there anything good on the telly?'],
  ['fortnight', 'два тижні', 'две недели', 'We’re going to Cornwall for a fortnight.'],
  ['kip', 'короткий сон', 'короткий сон', 'I need a quick kip before dinner.'],
  ['brolly', 'парасолька', 'зонтик', 'Take a brolly, it’s going to rain.'],
  ['posh', 'шикарний, пафосний', 'шикарный, пафосный', 'That’s a very posh restaurant.'],
  ['cheeky', 'нахабний (по-доброму)', 'нахальный (по-доброму)', 'What a cheeky smile!'],
  ['naff', 'несмачний, банальний', 'безвкусный, банальный', 'That jumper is a bit naff.'],
  ['skive', 'прогулювати', 'прогуливать', 'He skived off school on Friday.'],
  ['grub', 'їжа, харчі', 'еда, жратва', 'Let’s get some grub, I’m starving.'],
  ['a tenner', 'десять фунтів', 'десять фунтов', 'Can you lend me a tenner?'],
  ['ta', 'дякую (дуже коротко)', 'спасибо (очень коротко)', 'Ta for the tea!'],
  ['lovely jubbly', 'чудово, супер', 'отлично, супер', 'Pizza’s here? Lovely jubbly!'],
  ['all right?', 'привіт, як ти?', 'привет, как ты?', 'All right, mate? Yeah, good, you?'],
  ['a doddle', 'дуже легко', 'очень легко', 'The test was a doddle.'],
  ['blimey', 'ого, нічого собі', 'ого, ничего себе', 'Blimey, it’s cold today!'],
  ['to be on about', 'мати на увазі, говорити про', 'иметь в виду, говорить о', 'What are you on about?'],
  ['to have a go', 'спробувати', 'попробовать', 'Can I have a go on your bike?'],
  ['to be gutted about', 'дуже засмутитися через', 'очень расстроиться из-за', 'She was gutted about missing the concert.'],
  ['sound', 'надійний, нормальний (про людину)', 'надёжный, нормальный (о человеке)', 'Tom’s sound, you can trust him.'],
  ['mardy', 'вередливий', 'капризный', 'Don’t be so mardy!'],
];
const BRIT_AM: [string, string, L2][] = [
  ['flat', 'apartment', L('квартира', 'квартира')], ['lift', 'elevator', L('ліфт', 'лифт')], ['biscuit', 'cookie', L('печиво', 'печенье')],
  ['crisps', 'chips', L('чипси', 'чипсы')], ['chips', 'fries', L('картопля фрі', 'картошка фри')], ['holiday', 'vacation', L('відпустка, канікули', 'отпуск, каникулы')],
  ['trainers', 'sneakers', L('кросівки', 'кроссовки')], ['rubbish', 'trash / garbage', L('сміття', 'мусор')], ['queue', 'line', L('черга', 'очередь')],
  ['autumn', 'fall', L('осінь', 'осень')], ['mobile', 'cell phone', L('мобільний', 'мобильный')], ['football', 'soccer', L('футбол', 'футбол')],
  ['sweets', 'candy', L('цукерки', 'конфеты')], ['pavement', 'sidewalk', L('тротуар', 'тротуар')], ['Mum', 'Mom', L('мама', 'мама')],
];
const SLANG_UK_3: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Ще 20 британських слів і фраз', 'Ещё 20 британских слов и фраз') },
    table(UK_MORE, 26),
    { h: L('Британська чи американська англійська: 15 пар слів', 'Британский или американский английский: 15 пар слов') },
    { table: { head: ['British', 'American', L('Переклад', 'Перевод')], rows: BRIT_AM.map(([b, a, tr]) => [b, a, tr]) } },
    { tip: L('Лайфхак: у Британії chips це картопля фрі, а пакетик чипсів це crisps. В Америці навпаки: chips це чипси, а фрі це fries.', 'Лайфхак: в Британии chips это картошка фри, а пачка чипсов это crisps. В Америке наоборот: chips это чипсы, а фри это fries.') },
    { h: L('Сценки: як це звучить у житті', 'Сценки: как это звучит в жизни') },
    { list: [
      'A: All right, mate? Fancy a cuppa? B: Ta, lovely jubbly. I’m knackered.',
      'A: Blimey, the queue is huge! B: No worries, let’s pop out and come back in a bit.',
      'A: How was the test? B: A doddle! I’m chuffed to bits.',
      'A: Where’s my brolly? B: Check by the door, it’s with all your bits and bobs.',
    ] },
    { pagebreak: true },
    T('Вправа 4. Британська чи американська? Напиши пару', 'Упражнение 4. Британский или американский? Напиши пару', [
      ['flat = ___ (US)', 'apartment'], ['cookie = ___ (UK)', 'biscuit'], ['trainers = ___ (US)', 'sneakers'], ['vacation = ___ (UK)', 'holiday'],
      ['fries = ___ (UK)', 'chips'], ['line = ___ (UK)', 'queue'], ['lift = ___ (US)', 'elevator'], ['candy = ___ (UK)', 'sweets'],
    ]),
    T('Вправа 5. Встав слово: kip, posh, doddle, skived, grub, fortnight, telly, have a go', 'Упражнение 5. Вставь слово: kip, posh, doddle, skived, grub, fortnight, telly, have a go', [
      ['The homework was a ___ , I finished in ten minutes.', 'doddle'],
      ['I’m so tired, I need a ___ .', 'kip'],
      ['We’re staying at my gran’s for a ___ .', 'fortnight'],
      ['They ___ off PE and went to the shop.', 'skived'],
      ['What’s on the ___ tonight?', 'telly'],
      ['Can I ___ on your skateboard?', 'have a go'],
      ['The hotel was really ___ , with gold taps!', 'posh'],
      ['Let’s get some ___ , I haven’t eaten since breakfast.', 'grub'],
    ]),
    { h: L('Картки для вирізання: 20 нових слів', 'Карточки для вырезания: 20 новых слов') },
    cards(UK_MORE),
  ],
};

// ---------- Американський сленг ----------
const US_MORE: W4[] = [
  ['vibe', 'атмосфера, настрій', 'атмосфера, настроение', 'This café has a great vibe.'],
  ['sus', 'підозрілий', 'подозрительный', 'That message looks kind of sus.'],
  ['lowkey', 'трохи, потай', 'немного, втихую', 'I’m lowkey excited about the trip.'],
  ['highkey', 'відверто, дуже', 'откровенно, очень', 'I highkey love this song.'],
  ['GOAT', 'найкращий усіх часів', 'лучший всех времён', 'Our captain is the GOAT.'],
  ['extra', 'занадто, перебільшено', 'слишком, чересчур', 'Ten balloons for a Tuesday? That’s so extra.'],
  ['to flex', 'хизуватися', 'хвастаться', 'He’s always flexing his new phone.'],
  ['cringe', 'незручно, сором за когось', 'кринж, испанский стыд', 'That video was so cringe.'],
  ['bet', 'домовились, ок', 'договорились, ок', 'See you at six? Bet.'],
  ['hype', 'ажіотаж', 'ажиотаж, хайп', 'There’s so much hype about the new game.'],
  ['to spill the tea', 'розповісти плітки', 'рассказать сплетни', 'Come on, spill the tea!'],
  ['to be over it', 'набриднути, втомитися від', 'надоесть, устать от', 'I’m so over this rain.'],
  ['heads-up', 'попередження заздалегідь', 'предупреждение заранее', 'Just a heads-up: the shop closes at six.'],
  ['to bounce', 'піти, звалити', 'уйти, свалить', 'It’s late, I’m gonna bounce.'],
  ['kinda / sorta', 'трохи, ніби', 'немного, вроде', 'It’s kinda cold today.'],
  ['totally', 'повністю, звісно', 'полностью, конечно', 'You’re totally right.'],
  ['to binge-watch', 'дивитися серіал запоєм', 'смотреть сериал запоем', 'We binge-watched the whole season.'],
  ['a no-brainer', 'очевидне рішення', 'очевидное решение', 'A free pizza? That’s a no-brainer.'],
  ['to have someone’s back', 'підтримати, прикрити', 'поддержать, прикрыть', 'Don’t worry, I’ve got your back.'],
  ['Same.', 'У мене так само.', 'У меня так же.', 'I’m tired. Same.'],
];
const TEXTING: [string, string, L2][] = [
  ['LOL', 'laughing out loud', L('сміюся', 'смеюсь')], ['BRB', 'be right back', L('зараз повернуся', 'сейчас вернусь')], ['IDK', 'I don’t know', L('не знаю', 'не знаю')],
  ['TBH', 'to be honest', L('чесно кажучи', 'честно говоря')], ['BTW', 'by the way', L('до речі', 'кстати')], ['IMO', 'in my opinion', L('на мою думку', 'по-моему')],
  ['OMG', 'oh my God', L('о боже', 'о боже')], ['NVM', 'never mind', L('не зважай', 'не важно')], ['TY / THX', 'thank you / thanks', L('дякую', 'спасибо')],
  ['ASAP', 'as soon as possible', L('якнайшвидше', 'как можно скорее')], ['FYI', 'for your information', L('до відома', 'к сведению')], ['GG', 'good game', L('гарна гра', 'хорошая игра')],
];
const SLANG_US_3: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Ще 20 американських слів і фраз', 'Ещё 20 американских слов и фраз') },
    table(US_MORE, 26),
    { h: L('Скорочення в чатах: 12 найчастіших', 'Сокращения в чатах: 12 самых частых') },
    { table: { head: [L('Скорочення', 'Сокращение'), L('Повністю', 'Полностью'), L('Переклад', 'Перевод')], rows: TEXTING.map(([a, f, tr]) => [a, f, tr]) } },
    { h: L('Сценки: як це звучить у житті', 'Сценки: как это звучит в жизни') },
    { list: [
      'A: Wanna hang out later? B: Bet. Pizza at six?',
      'A: Did you see Jake’s new sneakers? B: Yeah, he’s been flexing all day.',
      'A: We binge-watched the whole show. B: Same! The ending was lowkey sad.',
      'A: This link looks sus. B: Don’t click it. I’ve got your back.',
    ] },
    { pagebreak: true },
    T('Вправа 4. Розшифруй повідомлення', 'Упражнение 4. Расшифруй сообщение', [
      ['IDK what to wear. → I ___ what to wear.', 'don’t know'],
      ['BRB, dinner! → ___ , dinner!', 'Be right back'],
      ['TBH, I didn’t like it. → ___ , I didn’t like it.', 'To be honest'],
      ['BTW, it’s Sam’s birthday. → ___ , it’s Sam’s birthday.', 'By the way'],
      ['Call me ASAP. → Call me ___ .', 'as soon as possible'],
      ['IMO, it’s the best film. → ___ , it’s the best film.', 'In my opinion'],
    ]),
    T('Вправа 5. Встав слово: vibe, sus, extra, cringe, bounce, no-brainer, hype, GOAT', 'Упражнение 5. Вставь слово: vibe, sus, extra, cringe, bounce, no-brainer, hype, GOAT', [
      ['This party has a really good ___ .', 'vibe'],
      ['Ten selfies in one minute? That’s so ___ .', 'extra'],
      ['My old videos are so ___ , I can’t watch them.', 'cringe'],
      ['It’s getting late, let’s ___ .', 'bounce'],
      ['A free ticket to the game? That’s a ___ .', 'no-brainer'],
      ['Everyone’s talking about the new phone. So much ___ !', 'hype'],
      ['He scored five goals. He’s the ___ !', 'GOAT'],
      ['That guy keeps looking at our bags. He’s a bit ___ .', 'sus'],
    ]),
    { h: L('Картки для вирізання: 20 нових слів', 'Карточки для вырезания: 20 новых слов') },
    cards(US_MORE),
  ],
};

// ---------- 50 ідіом ----------
const ID_MORE: W4[] = [
  ['break a leg', 'ні пуху ні пера', 'ни пуха ни пера', 'Break a leg at your concert tonight!'],
  ['hit the sack', 'лягти спати', 'лечь спать', 'I’m exhausted, I’m going to hit the sack.'],
  ['a couch potato', 'лежень біля телевізора', 'лежебока у телевизора', 'Don’t be a couch potato, let’s go out!'],
  ['the icing on the cake', 'вишенька на торті', 'вишенка на торте', 'We won, and the icing on the cake was meeting the players.'],
  ['in a nutshell', 'коротко кажучи', 'короче говоря', 'In a nutshell, the plan is simple.'],
  ['once and for all', 'раз і назавжди', 'раз и навсегда', 'Let’s sort this out once and for all.'],
  ['to have your head in the clouds', 'витати в хмарах', 'витать в облаках', 'Stop having your head in the clouds and listen.'],
  ['to get the hang of it', 'набити руку, зрозуміти як', 'набить руку, понять как', 'Skating is hard at first, but you’ll get the hang of it.'],
  ['to be up to your ears', 'бути по вуха в справах', 'быть по уши в делах', 'I’m up to my ears in homework.'],
  ['to cross your fingers', 'тримати кулаки', 'держать кулачки', 'Cross your fingers for me!'],
  ['to go bananas', 'збожеволіти (від емоцій)', 'сходить с ума (от эмоций)', 'The fans went bananas when we scored.'],
  ['a piece of the pie', 'частка, своя частина', 'доля, своя часть', 'Everyone wants a piece of the pie.'],
  ['to play it safe', 'не ризикувати', 'не рисковать', 'Let’s play it safe and leave early.'],
  ['to be on the same page', 'розуміти одне одного', 'понимать друг друга', 'Before we start, let’s make sure we’re on the same page.'],
  ['to have a blast', 'чудово провести час', 'отлично провести время', 'We had a blast at the party.'],
  ['to cut to the chase', 'перейти до суті', 'перейти к сути', 'Let’s cut to the chase: what do you need?'],
  ['to keep your finger on the pulse', 'тримати руку на пульсі', 'держать руку на пульсе', 'She keeps her finger on the pulse of music trends.'],
  ['to turn over a new leaf', 'почати з чистого аркуша', 'начать с чистого листа', 'This year I’ll turn over a new leaf and read every day.'],
  ['to bend over backwards', 'зі шкіри геть лізти', 'из кожи вон лезть', 'Our teacher bent over backwards to help us.'],
  ['to call the shots', 'бути головним, вирішувати', 'быть главным, решать', 'In this team, the captain calls the shots.'],
];
const IDIOMS_3: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Бонус: ще 20 ідіом, які люблять носії', 'Бонус: ещё 20 идиом, которые любят носители') },
    table(ID_MORE, 51),
    { tip: L('Лайфхак: ідіома запам’ятовується, коли ти уявляєш її буквально. Break a leg: актор на сцені «ламає ногу», а насправді йому бажають успіху.', 'Лайфхак: идиома запоминается, когда представляешь её буквально. Break a leg: актёр на сцене «ломает ногу», а на самом деле ему желают успеха.') },
    { h: L('Історія з ідіомами: прочитай і знайди 8 ідіом', 'История с идиомами: прочитай и найди 8 идиом') },
    { p: 'Last Friday Emma was up to her ears in homework. Her friend Jake called: “Let’s cut to the chase. There’s a concert tonight. Are you in?” Emma wanted to play it safe, but in a nutshell, she couldn’t say no. They had a blast! The band was amazing, and the icing on the cake was a free T-shirt. At midnight Emma said: “Time to hit the sack.” On Monday she turned over a new leaf and did her homework first.' },
    { pagebreak: true },
    T('Вправа 6. Закінчи ідіому', 'Упражнение 6. Закончи идиому', [
      ['break a ___', 'leg'], ['in a ___', 'nutshell'], ['hit the ___', 'sack'], ['have a ___', 'blast'],
      ['the icing on the ___', 'cake'], ['cut to the ___', 'chase'], ['cross your ___', 'fingers'], ['call the ___', 'shots'],
      ['turn over a new ___', 'leaf'], ['go ___ (crazy with joy)', 'bananas'],
    ]),
    T('Вправа 7. Яка ідіома підходить?', 'Упражнение 7. Какая идиома подходит?', [
      ['Your friend has an exam tomorrow. You say: “___!”', 'Break a leg'],
      ['You understood how to ride a bike after a week. You finally ___ .', 'got the hang of it'],
      ['You have five tests this week. You are ___ in work.', 'up to your ears'],
      ['Your brother watches TV all day. He is a ___ .', 'couch potato'],
      ['You want to say something short: “___ , the trip was great.”', 'In a nutshell'],
      ['You and your friend agree on the plan. You are ___ .', 'on the same page'],
    ]),
    { h: L('Картки для вирізання: 20 нових ідіом', 'Карточки для вырезания: 20 новых идиом') },
    cards(ID_MORE),
  ],
};

// ---------- Шаблони для письма ----------
const WRITING_3: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('3. Офіційний лист (formal email): структура', '3. Официальное письмо (formal email): структура') },
    { table: { head: [L('Частина', 'Часть'), L('Фрази', 'Фразы')], rows: [
      [L('Звертання', 'Обращение'), 'Dear Mr Smith, / Dear Sir or Madam,'],
      [L('Мета листа', 'Цель письма'), 'I am writing to ask about… / I am writing to apply for…'],
      [L('Деталі', 'Детали'), 'I would like to know… / Could you please tell me…? / I would be grateful if…'],
      [L('Завершення', 'Завершение'), 'I look forward to hearing from you. / Thank you in advance.'],
      [L('Підпис', 'Подпись'), 'Yours sincerely, (якщо знаєш ім’я) / Yours faithfully, (якщо не знаєш)'],
    ] } },
    { h: L('Зразок офіційного листа', 'Образец официального письма') },
    { p: 'Dear Sir or Madam, I am writing to ask about the summer English camp in Brighton. I would like to know how long the course lasts and how many students are in each group. Could you also tell me if accommodation is included in the price? I would be grateful if you could send me a timetable. I look forward to hearing from you. Yours faithfully, Emily Clark' },
    { h: L('4. Розповідь (story): структура', '4. Рассказ (story): структура') },
    { list: [
      L('Початок: де, коли, хто. One rainy Saturday, Max was…', 'Начало: где, когда, кто. One rainy Saturday, Max was…'),
      L('Подія: щось несподіване. Suddenly, … / All of a sudden, …', 'Событие: что-то неожиданное. Suddenly, … / All of a sudden, …'),
      L('Розвиток: що зробив герой. At first… Then… After that…', 'Развитие: что сделал герой. At first… Then… After that…'),
      L('Кінець і почуття: In the end… He felt… It was the best day ever.', 'Конец и чувства: In the end… He felt… It was the best day ever.'),
    ] },
    { tip: L('Лайфхак для історії: додай 2 почуття (excited, nervous, relieved) і 1 фразу з прямою мовою. Текст одразу оживає.', 'Лайфхак для рассказа: добавь 2 чувства (excited, nervous, relieved) и 1 фразу с прямой речью. Текст сразу оживает.') },
    { h: L('40 фраз-кліше на всі випадки', '40 фраз-клише на все случаи') },
    { table: { head: [L('Для чого', 'Для чего'), L('Фрази', 'Фразы')], rows: [
      [L('Почати', 'Начать'), 'I’m writing to tell you… / It was great to hear from you. / Sorry I haven’t written for ages.'],
      [L('Порадити', 'Посоветовать'), 'If I were you, I’d… / Why don’t you…? / It might be a good idea to… / You’d better…'],
      [L('Запросити', 'Пригласить'), 'Would you like to…? / How about…? / I’d love it if you could come.'],
      [L('Подякувати', 'Поблагодарить'), 'Thanks a lot for… / I really appreciate… / It was so kind of you to…'],
      [L('Вибачитися', 'Извиниться'), 'I’m really sorry about… / I apologise for… / I didn’t mean to…'],
      [L('Висловити думку', 'Выразить мнение'), 'In my opinion… / I believe… / From my point of view… / It seems to me that…'],
      [L('Погодитися / ні', 'Согласиться / нет'), 'I totally agree that… / I see your point, but… / I’m not sure that…'],
      [L('Додати', 'Добавить'), 'What is more, … / Besides, … / On top of that, … / Not only… but also…'],
      [L('Протиставити', 'Противопоставить'), 'However, … / On the other hand, … / Although… / Despite…'],
      [L('Підсумувати', 'Подытожить'), 'To sum up, … / All in all, … / In conclusion, … / That’s why I think…'],
      [L('Закінчити', 'Закончить'), 'Write back soon! / Can’t wait to see you. / Take care, / Best wishes,'],
    ] } },
    { pagebreak: true },
    T('Вправа 2. Офіційно чи дружньо? Заміни фразу офіційною', 'Упражнение 2. Официально или дружески? Замени фразу официальной', [
      ['Hi Mr Brown! → ___ Mr Brown,', 'Dear'],
      ['I want to know… → I would ___ to know…', 'like'],
      ['Can you tell me…? → ___ you please tell me…?', 'Could'],
      ['Write back soon! → I look forward to ___ from you.', 'hearing'],
      ['Thanks! → Thank you in ___ .', 'advance'],
      ['Bye, Anna → Yours ___ , Anna (you don’t know the name)', 'faithfully'],
    ]),
    T('Вправа 3. Збери абзац: встав зв’язку', 'Упражнение 3. Собери абзац: вставь связку', [
      ['___ , I think school uniforms are useful.', 'In my opinion'],
      ['___ , they save time in the morning.', 'Firstly'],
      ['___ , nobody worries about fashion at school.', 'What is more'],
      ['___ , some students feel they can’t show their style.', 'On the other hand'],
      ['___ , I believe uniforms are a good idea.', 'To sum up'],
    ]),
    { h: L('Чек-лист: мій текст готовий, якщо…', 'Чек-лист: мой текст готов, если…') },
    { check: [
      L('є звертання і підпис у правильному стилі (офіційний чи дружній)', 'есть обращение и подпись в правильном стиле (официальный или дружеский)'),
      L('кожен абзац починається з головної думки', 'каждый абзац начинается с главной мысли'),
      L('використано щонайменше 4 різні слова-зв’язки', 'использовано минимум 4 разных слова-связки'),
      L('немає повторів одного й того самого слова поруч', 'нет повторов одного и того же слова рядом'),
      L('перевірено часи дієслів і закінчення -s', 'проверены времена глаголов и окончание -s'),
      L('текст прочитано вголос: звучить природно', 'текст прочитан вслух: звучит естественно'),
    ] },
  ],
};

// ---------- Новорічний урок ----------
const XMAS_3: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('Christmas quiz: традиції Британії та США', 'Christmas quiz: традиции Британии и США') },
    T('Квіз. Обери a, b або c', 'Квиз. Выбери a, b или c', [
      ['What do British people pull at Christmas dinner? a) crackers  b) socks  c) ribbons', 'a'],
      ['Where do children hang stockings? a) on the door  b) by the fireplace  c) on the tree', 'b'],
      ['What do American kids leave for Santa? a) tea and cake  b) milk and cookies  c) juice and sweets', 'b'],
      ['What is Santa’s helper called? a) an elf  b) a fairy  c) a gnome', 'a'],
      ['What day is 26 December in the UK? a) Boxing Day  b) Gift Day  c) Snow Day', 'a'],
      ['Which animals pull Santa’s sleigh? a) horses  b) dogs  c) reindeer', 'c'],
      ['What is the name of the red-nosed reindeer? a) Rudolph  b) Robin  c) Ralph', 'a'],
      ['What traditional pudding do British people eat? a) apple pie  b) Christmas pudding  c) cheesecake', 'b'],
      ['What do people hang over doors to kiss under? a) holly  b) mistletoe  c) ivy', 'b'],
      ['What is a “white Christmas”? a) Christmas with snow  b) Christmas with white gifts  c) a quiet Christmas', 'a'],
      ['What do Americans celebrate in late November? a) Halloween  b) Thanksgiving  c) Easter', 'b'],
      ['Which famous clock tower do Londoners watch on New Year’s Eve? a) Big Ben  b) Big Tom  c) Big Bell', 'a'],
      ['What do people sing at midnight on New Year’s Eve? a) Jingle Bells  b) Auld Lang Syne  c) Silent Night', 'b'],
      ['What is a “Secret Santa”? a) a gift game with hidden names  b) a Christmas film  c) a cake', 'a'],
      ['What do you say on 1 January? a) Merry Christmas!  b) Happy New Year!  c) Happy Birthday!', 'b'],
    ]),
    { h: L('10 зимових виразів, які звучать у фільмах', '10 зимних выражений, которые звучат в фильмах') },
    table([
      ['to be snowed under', 'бути завантаженим по вуха', 'быть заваленным делами', 'I’m snowed under with homework.'],
      ['to break the ice', 'розрядити атмосферу', 'разрядить обстановку', 'A funny game helped us break the ice.'],
      ['the tip of the iceberg', 'верхівка айсберга', 'верхушка айсберга', 'This problem is just the tip of the iceberg.'],
      ['to put something on ice', 'відкласти', 'отложить', 'Let’s put the plan on ice until spring.'],
      ['to feel under the weather', 'нездужати', 'неважно себя чувствовать', 'I feel a bit under the weather today.'],
      ['to be full of the joys of spring', 'сяяти від радості', 'сиять от радости', 'She came in full of the joys of spring.'],
      ['a cold shoulder', 'холодний прийом', 'холодный приём', 'He gave me the cold shoulder.'],
      ['to chill out', 'відпочити, розслабитися', 'отдохнуть, расслабиться', 'Let’s chill out after the party.'],
      ['a snowball effect', 'ефект снігової кулі', 'эффект снежного кома', 'One small idea had a snowball effect.'],
      ['the season of goodwill', 'час доброти', 'время доброты', 'It’s the season of goodwill, so be kind!'],
    ]),
    { pagebreak: true },
    { h: L('Настільна гра «Christmas race»: 24 клітинки', 'Настольная игра «Christmas race»: 24 клетки') },
    { p: L('Гравці по черзі кидають кубик і виконують завдання на клітинці. Хто перший дійде до 24, отримує зірку. Можна грати 2-4 гравцям або командами.', 'Игроки по очереди бросают кубик и выполняют задание на клетке. Кто первым дойдёт до 24, получает звезду. Можно играть 2-4 игрокам или командами.') },
    { table: { head: ['№', 'Task', '№', 'Task'], rows: [
      ['1', 'Name 3 winter clothes.', '13', 'Say what you did last New Year’s Eve.'],
      ['2', 'Spell “snowman”.', '14', 'Describe your perfect Christmas dinner.'],
      ['3', 'What colour is Santa’s coat?', '15', 'Name 5 things on a Christmas tree.'],
      ['4', 'Say 2 New Year’s resolutions with going to.', '16', 'Go back 2 squares!'],
      ['5', 'Sing one line of a Christmas song.', '17', 'What would you buy for your best friend?'],
      ['6', 'Go forward 2 squares!', '18', 'Say 3 words that rhyme with “snow”.'],
      ['7', 'What is your favourite winter activity? Why?', '19', 'Make a sentence with “will”.'],
      ['8', 'Name 4 animals that live where it’s cold.', '20', 'Miss a turn: you’re making snow angels!'],
      ['9', 'Miss a turn: you’re building a snowman!', '21', 'Tell a winter story in 3 sentences.'],
      ['10', 'Describe a present without saying what it is.', '22', 'What was the best moment of your year?'],
      ['11', 'Ask the player on your left a winter question.', '23', 'Say “Happy New Year” in 3 languages.'],
      ['12', 'What do you usually eat on holidays?', '24', 'FINISH! Shout “Merry Christmas!”'],
    ] } },
    { h: L('Secret Santa англійською: правила і фрази', 'Secret Santa на английском: правила и фразы') },
    { list: [
      L('Кожен витягує ім’я іншого учня і готує йому маленький подарунок або листівку.', 'Каждый вытягивает имя другого ученика и готовит ему маленький подарок или открытку.'),
      L('На уроці учні по черзі описують подарунок англійською, а інші вгадують, кому він.', 'На уроке ученики по очереди описывают подарок на английском, а остальные угадывают, кому он.'),
      'Useful phrases: This is for someone who loves… / I chose it because… / I hope you like it! / Thank you so much, it’s lovely! / How did you know?',
    ] },
  ],
};

// ---------- Перший урок: ігри-криголами і що робити, якщо… ----------
const FIRST_3: Boost = {
  blocks: [
    { pagebreak: true },
    { h: L('10 ігор-криголамів для першого уроку', '10 игр-ледоколов для первого урока') },
    { table: { head: [L('Гра', 'Игра'), L('Як грати', 'Как играть'), L('Рівень', 'Уровень')], rows: [
      ['Two truths and a lie', L('Учень каже 3 факти про себе, один вигаданий. Вчитель вгадує, потім навпаки.', 'Ученик говорит 3 факта о себе, один выдуманный. Учитель угадывает, потом наоборот.'), 'A2+'],
      ['Would you rather…?', L('Вибір з двох варіантів і пояснення because…', 'Выбор из двух вариантов и объяснение because…'), 'A1+'],
      ['My week in 3 pictures', L('Учень показує 3 фото з телефону і розповідає.', 'Ученик показывает 3 фото с телефона и рассказывает.'), 'A2+'],
      ['Find 5 things', L('За 1 хвилину знайти вдома 5 предметів на задану літеру і назвати їх.', 'За 1 минуту найти дома 5 предметов на заданную букву и назвать их.'), 'A1'],
      ['This or that', L('Швидкі питання: tea or coffee, cats or dogs, summer or winter.', 'Быстрые вопросы: tea or coffee, cats or dogs, summer or winter.'), 'A1'],
      ['Guess who', L('Вчитель описує відомого персонажа мультфільму, учень вгадує, потім навпаки.', 'Учитель описывает известного персонажа мультфильма, ученик угадывает, потом наоборот.'), 'A2+'],
      ['Desert island', L('Які 3 речі взяти на безлюдний острів і чому.', 'Какие 3 вещи взять на необитаемый остров и почему.'), 'A2+'],
      ['Word chain', L('Остання літера слова = перша літера наступного.', 'Последняя буква слова = первая буква следующего.'), 'A1'],
      ['Hot seat', L('Учень 2 хвилини відповідає на швидкі питання без пауз.', 'Ученик 2 минуты отвечает на быстрые вопросы без пауз.'), 'B1+'],
      ['Dream day', L('Опиши свій ідеальний день від ранку до вечора.', 'Опиши свой идеальный день с утра до вечера.'), 'B1+'],
    ] } },
    { h: L('Що робити, якщо…', 'Что делать, если…') },
    { table: { head: [L('Ситуація', 'Ситуация'), L('Що допоможе', 'Что поможет')], rows: [
      [L('Учень соромиться і мовчить', 'Ученик стесняется и молчит'), L('Почніть з вибору з двох варіантів і жестів, хваліть кожну спробу, говоріть повільніше. Дайте 10 секунд подумати.', 'Начните с выбора из двух вариантов и жестов, хвалите каждую попытку, говорите медленнее. Дайте 10 секунд подумать.')],
      [L('Рівень вищий, ніж казали', 'Уровень выше, чем говорили'), L('Перейдіть до відкритих питань і дискусії, запропонуйте тест B1-B2 і ціль на складніші тексти.', 'Перейдите к открытым вопросам и дискуссии, предложите тест B1-B2 и цель на более сложные тексты.')],
      [L('Рівень нижчий, ніж казали', 'Уровень ниже, чем говорили'), L('Не показуйте розчарування. Поверніться до картинок і простих питань, зафіксуйте 3 речі, які учень уже вміє.', 'Не показывайте разочарование. Вернитесь к картинкам и простым вопросам, зафиксируйте 3 вещи, которые ученик уже умеет.')],
      [L('Учень говорить тільки українською', 'Ученик говорит только по-русски или по-украински'), L('Дозвольте одне слово рідною мовою в реченні англійською, потім підкажіть англійський варіант.', 'Разрешите одно слово на родном языке в английском предложении, потом подскажите английский вариант.')],
      [L('Батьки хочуть швидкого результату', 'Родители хотят быстрого результата'), L('Покажіть шаблон цілей і план на 8 тижнів, домовтеся про короткий звіт щомісяця.', 'Покажите шаблон целей и план на 8 недель, договоритесь о коротком отчёте каждый месяц.')],
      [L('Урок закінчився раніше', 'Урок закончился раньше'), L('Тримайте в запасі 2 гри з таблиці вище: Would you rather і Word chain.', 'Держите в запасе 2 игры из таблицы выше: Would you rather и Word chain.')],
    ] } },
    { tip: L('Лайфхак: наприкінці першого уроку попросіть учня назвати 3 нові слова, які він запам’ятав. Так урок закінчується відчуттям успіху.', 'Лайфхак: в конце первого урока попросите ученика назвать 3 новых слова, которые он запомнил. Так урок заканчивается ощущением успеха.') },
  ],
};

// ---------- Тест 100 слів: ще 2 частини ----------
const W100T_3: Boost = {
  blocks: [
    { pagebreak: true },
    T('Тест 8. Що з чим поєднується? Обери дієслово', 'Тест 8. Что с чем сочетается? Выбери глагол', [
      ['___ a decision (make / do)', 'make'], ['___ your homework (do / make)', 'do'], ['___ part in (take / make)', 'take'],
      ['___ attention to (pay / give)', 'pay'], ['___ a mistake (make / do)', 'make'], ['___ care of (take / have)', 'take'],
      ['___ a good time (have / make)', 'have'], ['___ progress (make / do)', 'make'], ['___ your best (do / make)', 'do'], ['___ a photo (take / make)', 'take'],
    ]),
    T('Тест 9. Переклади англійською', 'Тест 9. Переведи на английский', [
      ['Я не можу собі цього дозволити. / Я не могу себе этого позволить.', 'I can’t afford it.'],
      ['Чекаю на канікули з нетерпінням. / Жду каникулы с нетерпением.', 'I’m looking forward to the holidays.'],
      ['Ми забронювали номер у готелі. / Мы забронировали номер в отеле.', 'We booked a hotel room.'],
      ['Він добре ладнає з братом. / Он хорошо ладит с братом.', 'He gets on well with his brother.'],
      ['У нас закінчилося молоко. / У нас закончилось молоко.', 'We have run out of milk.'],
      ['Потяг був переповнений. / Поезд был переполнен.', 'The train was crowded.'],
      ['Вибач, що запізнився. / Извини, что опоздал.', 'Sorry I’m late.'],
      ['Мені треба покращити англійську. / Мне нужно улучшить английский.', 'I need to improve my English.'],
    ]),
  ],
};

export const BOOST_3: Record<string, Boost> = {
  'slang-uk': SLANG_UK_3,
  'slang-us': SLANG_US_3,
  'idioms-50': IDIOMS_3,
  'writing-templates': WRITING_3,
  'xmas-lesson-pack': XMAS_3,
  'first-lesson': FIRST_3,
  'words-100-test': W100T_3,
};
