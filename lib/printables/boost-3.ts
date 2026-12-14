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
  ['quid in', 'у виграші', 'в выигрыше', 'If they pay us back, we’re quid in.'],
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
  ['my bad', 'моя помилка, вибач', 'моя ошибка, извини', 'My bad, I forgot to call you.'],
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
      ['Bye, Anna → Yours ___ , Anna (ім’я адресата невідоме)', 'faithfully'],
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

export const BOOST_3: Record<string, Boost> = {
  'slang-uk': SLANG_UK_3,
  'slang-us': SLANG_US_3,
  'idioms-50': IDIOMS_3,
  'writing-templates': WRITING_3,
};
