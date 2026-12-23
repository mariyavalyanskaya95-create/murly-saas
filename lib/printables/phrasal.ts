// Два матеріали з фразових дієслів: 100 найпотрібніших за темами і 50 для НМТ
import type { Block, L2, PrintDoc } from './types';
import { PHRASAL_THEMES } from './phrasal-data';

const L = (uk: string, ru: string): L2 => ({ uk, ru });
const PV = { head: ['Phrasal verb', L('Переклад', 'Перевод'), 'Example'] as (L2 | string)[] };
// 'речення (a / b / c)': перша відповідь у дужках правильна, порядок перемішує index.ts
const pick = (title: L2, items: string[]): Block => ({ tasks: { title, items, keys: items.map((x) => x.match(/\(([^()]*)\)\s*$/)![1].split(' / ')[0]) } });
// [речення з ___, відповідь]
const gap = (title: L2, items: [string, string][]): Block => ({ tasks: { title, items: items.map((x) => x[0]), keys: items.map((x) => x[1]) } });

// ---------- 100 ----------
// на кожну тему: 5 на вибір і 5 на пропуски; слова-підказки стоять у випадковому порядку
const TH: { pick: string[]; words: string; gap: [string, string][] }[] = [
  { pick: ['My alarm rings at seven, but I ___ at half past. (get up / put on / try on)', 'Can I ___ these trainers in a bigger size? (try on / lie down / stay up)', 'Please ___ your shoes at the door. (take off / wake up / get up)', 'Don’t ___ this jar, I can use it for pencils. (throw away / put on / tidy up)', 'It’s only Tuesday, we can’t ___ until midnight. (stay up / put away / try on)'],
    words: 'put away, lie down, wake up, tidy up, put on',
    gap: [['I always ___ before my alarm on Saturdays.', 'wake up'], ['___ your hat, it’s freezing outside.', 'Put on'], ['Fold your clothes and ___ them ___ in the wardrobe.', 'put, away'], ['If you feel dizzy, ___ for ten minutes.', 'lie down'], ['Let’s ___ the living room before Grandma comes.', 'tidy up']] },
  { pick: ['Do you ___ your new classmates? (get on with / take after / cheer up)', 'She ___ her brother because he told her secret. (fell out with / looked up to / hung out)', 'He has the same smile as his mum. He really ___ her. (takes after / lets down / breaks up)', 'I promised to help, and I don’t want to ___ you ___ . (let, down / cheer, up / make, up)', 'They had a silly argument, but they ___ an hour later. (made up / broke up / took after)'],
    words: 'look up to, get together, cheer up, hang out, break up',
    gap: [['We usually ___ at the skate park after lessons.', 'hang out'], ['Many kids ___ famous athletes.', 'look up to'], ['Let’s ___ next weekend and play board games.', 'get together'], ['I baked cookies to ___ my sister ___ after a bad day.', 'cheer, up'], ['After two years as a couple they decided to ___ .', 'break up']] },
  { pick: ['I didn’t know the word, so I ___ it ___ in a dictionary. (looked, up / handed, in / left, out)', 'How did you ___ about the competition? (find out / fill in / keep up with)', 'He speaks so fast that I can’t ___ him. (keep up with / drop out of / point out)', 'The teacher ___ two interesting facts in my report. (pointed out / filled in / dropped out of)', 'Let’s ___ the main dates once more before the history test. (go over / leave out / hand in)'],
    words: 'drop out of, hand in, leave out, fill in, figure out',
    gap: [['Write your name and ___ the rest of the form.', 'fill in'], ['It took me an hour to ___ this maths problem.', 'figure out'], ['We have to ___ our projects by Friday.', 'hand in'], ['Your summary is too long. You can ___ this paragraph.', 'leave out'], ['She didn’t want to ___ university, so she asked for help.', 'drop out of']] },
  { pick: ['It’s a long drive, so we should ___ before sunrise. (set off / check out / slow down)', 'The bus ___ in the middle of the bridge and we had to walk. (broke down / checked in / got on)', 'You’ll see the museum when you ___ the tram. (get off / set off / pick up)', 'There’s a school ahead, please ___ . (slow down / get back / look around)', 'You can ___ online and choose your seat on the plane. (check in / break down / get off)'],
    words: 'look around, check out, get back, pick up, get on',
    gap: [['Hurry, we have to ___ this train!', 'get on'], ['Can you ___ me ___ from the station at six?', 'pick, up'], ['We gave the keys to the receptionist and ___ of the hotel.', 'checked out'], ['We have an hour, so let’s ___ the old town.', 'look around'], ['I’ll call you when we ___ home from the trip.', 'get back']] },
  { pick: ['It’s getting dark, could you ___ the lamp? (turn on / log in / scroll down)', 'I can’t hear the song, ___ it ___ ! (turn, up / plug, in / back, up)', 'Don’t waste electricity: ___ the TV when nobody is watching. (turn off / scroll down / back up)', '___ your photos or you may lose them all. (Back up / Scroll down / Log in)', 'My brother helped me ___ the new printer. (set up / scroll down / log in)'],
    words: 'plug in, turn down, switch off, scroll down, log in',
    gap: [['The baby is asleep. Please ___ the music.', 'turn down'], ['The laptop is not broken, you just forgot to ___ it ___ .', 'plug, in'], ['The link is at the bottom of the page, just ___ .', 'scroll down'], ['The flight attendant asked us to ___ our phones completely.', 'switch off'], ['Enter your email and password to ___ to your account.', 'log in']] },
  { pick: ['The organisers ___ the concert because the singer was ill. (called off / showed up / signed up for)', 'I’m really ___ seeing you next week. (looking forward to / holding on / putting off)', 'We missed the last bus and ___ walking home. (ended up / called off / sorted out)', 'She ___ at the party an hour late. (showed up / put off / worked out)', 'He keeps ___ his visit to the dentist. (putting off / showing up / holding on)'],
    words: 'hurry up, sort out, sign up for, hold on, work out',
    gap: [['___ a second, someone is at the door.', 'Hold on'], ['I’d like to ___ the photography course.', 'sign up for'], ['___ , or we’ll be late for the show!', 'Hurry up'], ['There was a problem with the tickets, but Dad helped to ___ it ___ .', 'sort, out'], ['My uncle ___ at the gym every morning.', 'works out']] },
  { pick: ['My dad ___ smoking five years ago. (gave up / put up with / got through)', 'I’d like to ___ painting this summer. (take up / calm down / give in)', 'The doctor told him to ___ salt. (cut down on / show off / carry on)', 'How can you ___ that noise all day? (put up with / take up / give in)', 'He bought a sports car just to ___ . (show off / get over / cut down on)'],
    words: 'get over, carry on, get through, give in, calm down',
    gap: [['Take a deep breath and try to ___ .', 'calm down'], ['It started to rain, but they ___ playing.', 'carried on'], ['He asked for a dog every day until his parents ___ .', 'gave in'], ['It took me two weeks to ___ the cold.', 'get over'], ['My friends helped me ___ a very hard year.', 'get through']] },
  { pick: ['We’ve ___ paper. Can you buy some? (run out of / counted on / looked into)', 'She ___ a brilliant slogan for the shop. (came up with / gave back / called back)', 'It’s time to ___ all these old magazines. (get rid of / count on / take over)', 'You can ___ me, I never forget a promise. (count on / look into / pay back)', 'His daughter will ___ the family bakery next year. (take over / run out of / call back)'],
    words: 'look into, call back, deal with, pay back, give back',
    gap: [['Thanks for lending me 100 hryvnias, I’ll ___ you ___ tomorrow.', 'pay, back'], ['The manager promised to ___ our complaint and send a report.', 'look into'], ['Can I use your pen? I’ll ___ it ___ in a minute.', 'give, back'], ['She missed my call, but she’ll ___ after the meeting.', 'call back'], ['Nurses have to ___ stress every day.', 'deal with']] },
  { pick: ['I ___ an interesting article while I was looking for a recipe. (came across / kicked off / grew up)', 'The boring trip ___ to be the best day of the summer. (turned out / looked out / ran away)', 'With that red coat you really ___ in the crowd. (stand out / come back / go on)', '___ ! There’s a car coming! (Look out / Grow up / Go on)', 'Guess who I ___ at the airport? My first teacher! (ran into / kicked off / stood out)'],
    words: 'come back, grow up, kick off, run away, go on',
    gap: [['There’s a crowd outside. What’s ___ ?', 'going on'], ['She ___ in a village, so she knows a lot about animals.', 'grew up'], ['The festival will ___ with a parade.', 'kick off'], ['The rabbit ___ because someone left the cage open.', 'ran away'], ['They moved to Spain in 2020 and ___ last spring.', 'came back']] },
  { pick: ['Who ___ your dog when you’re on holiday? (looks after / fits in / dresses up)', 'I’m ___ my keys. Have you seen them? (looking for / bringing up / joining in)', 'Nobody wants to cook tonight, so let’s ___ . (eat out / move in / fit in)', 'We always ___ for the school carnival. (dress up / look for / catch up with)', 'Walk faster if you want to ___ the others. (catch up with / bring up / look after)'],
    words: 'join in, move in, go out, bring up, fit in',
    gap: [['We’ve bought a flat and we’re going to ___ next month.', 'move in'], ['It isn’t easy to ___ three children.', 'bring up'], ['We’re singing karaoke. Come and ___ !', 'join in'], ['It was raining, so we didn’t ___ on Friday night.', 'go out'], ['On his first day he was worried that he wouldn’t ___ .', 'fit in']] },
];

const PHRASAL_100: PrintDoc = {
  id: 'phrasal-verbs-60', level: 'A2-B2',
  title: L('100 фразових дієслів, які справді потрібні', '100 фразовых глаголов, которые действительно нужны'),
  subtitle: L('10 тем, приклади, 150 завдань з ключами, 100 карток', '10 тем, примеры, 150 заданий с ключами, 100 карточек'),
  blocks: [
    { p: L('Фразове дієслово = дієслово + маленьке слово (up, out, off, on...). Разом вони мають своє значення: look for = шукати, look after = доглядати. Тут 100 таких дієслів за темами. Одна тема = один день.', 'Фразовый глагол = глагол + маленькое слово (up, out, off, on...). Вместе у них своё значение: look for = искать, look after = присматривать. Здесь 100 таких глаголов по темам. Одна тема = один день.') },
    { h: L('План на 12 днів', 'План на 12 дней') },
    { check: [
      ...PHRASAL_THEMES.map((t, i) => L(`День ${i + 1}. ${t.uk}: 10 дієслів і 10 завдань`, `День ${i + 1}. ${t.ru}: 10 глаголов и 10 заданий`)),
      L('День 11. Те саме одним словом: 20 завдань', 'День 11. То же одним словом: 20 заданий'),
      L('День 12. Підсумковий тест на 30 завдань', 'День 12. Итоговый тест на 30 заданий'),
    ] },
    { tip: L('Прочитай 10 прикладів уголос, закрий переклад рукою і повтори. Потім зроби вправи. Увечері візьми картки цієї теми й розклади на дві купки: «знаю» і «ще ні».', 'Прочитай 10 примеров вслух, закрой перевод рукой и повтори. Потом сделай упражнения. Вечером возьми карточки этой темы и разложи на две стопки: «знаю» и «ещё нет».') },
    { pagebreak: true },
    { h: L('Куди ставити слово-додаток', 'Куда ставить дополнение') },
    { table: { head: [L('Що маємо', 'Что имеем'), L('Як кажемо', 'Как говорим'), 'Examples'], rows: [
      [L('Додаток-іменник', 'Дополнение-существительное'), L('можна і всередині, і після', 'можно и внутри, и после'), 'turn off the light = turn the light off'],
      [L('it, them, me, him, her', 'it, them, me, him, her'), L('тільки всередині', 'только внутри'), 'turn it off, pick me up, look them up'],
      [L('look after, look for, get over, run into, deal with, count on', 'look after, look for, get over, run into, deal with, count on'), L('завжди разом', 'всегда вместе'), 'look after him, look for it'],
      [L('Три слова: get on with, run out of, look up to', 'Три слова: get on with, run out of, look up to'), L('завжди разом', 'всегда вместе'), 'put up with it, look up to her'],
    ] } },
    { h: L('Що підказує маленьке слово', 'Что подсказывает маленькое слово') },
    { table: { head: [L('Частка', 'Частица'), L('Часто означає', 'Часто означает'), 'Examples'], rows: [
      ['up', L('до кінця, більше, вгору', 'до конца, больше, вверх'), 'tidy up, turn up, grow up, wake up'],
      ['down', L('менше, спокійніше, перестати працювати', 'меньше, спокойнее, перестать работать'), 'slow down, calm down, turn down, break down'],
      ['out', L('з’ясувати; назовні', 'выяснить; наружу'), 'find out, figure out, eat out, go out'],
      ['off', L('геть, зупинити', 'прочь, остановить'), 'take off, set off, turn off, call off'],
      ['on', L('продовжувати; на себе', 'продолжать; на себя'), 'carry on, go on, put on, try on'],
      ['back', L('назад', 'назад'), 'give back, pay back, call back, get back'],
      ['away', L('геть, на місце', 'прочь, на место'), 'throw away, run away, put away'],
      ['over', L('ще раз; подолати', 'ещё раз; преодолеть'), 'go over, get over, take over'],
    ] } },
    ...PHRASAL_THEMES.flatMap((t, i): Block[] => [
      { pagebreak: true },
      { h: L(`${i + 1}. ${t.uk}`, `${i + 1}. ${t.ru}`) },
      { table: { head: PV.head, rows: t.verbs.map((v) => [v[0], L(v[1], v[2]), v[3]]) } },
      pick(L(`Вправа ${i * 2 + 1}. ${t.uk}: обери дієслово`, `Упражнение ${i * 2 + 1}. ${t.ru}: выбери глагол`), TH[i].pick),
      gap(L(`Вправа ${i * 2 + 2}. ${t.uk}, встав у правильній формі: ${TH[i].words}`, `Упражнение ${i * 2 + 2}. ${t.ru}, вставь в правильной форме: ${TH[i].words}`), TH[i].gap),
    ]),
    { pagebreak: true },
    { h: L('Те саме одним словом', 'То же одним словом') },
    pick(L('Вправа 21. Знайди фразове дієслово до слова', 'Упражнение 21. Найди фразовый глагол к слову'), [
      'continue = ___ (carry on / carry out / call off)', 'cancel = ___ (call off / call back / put on)', 'postpone = ___ (put off / put on / put away)', 'tolerate = ___ (put up with / keep up with / come up with)', 'discover = ___ (find out / turn out / leave out)',
      'admire = ___ (look up to / look after / look into)', 'investigate = ___ (look into / look for / look out)', 'surrender = ___ (give in / give back / get in)', 'return = ___ (come back / come across / call back)', 'arrive = ___ (show up / show off / set off)',
      'omit = ___ (leave out / hang out / eat out)', 'submit = ___ (hand in / join in / move in)', 'recover from = ___ (get over / go over / take over)', 'raise (a child) = ___ (bring up / grow up / get up)', 'start (a hobby) = ___ (take up / take off / take over)',
      'quit = ___ (give up / stay up / dress up)', 'relax and stop shouting = ___ (calm down / break down / lie down)', 'invent = ___ (come up with / catch up with / put up with)', 'meet by chance = ___ (run into / run away / look into)', 'solve = ___ (sort out / check out / stand out)',
    ]),
    { pagebreak: true },
    { h: L('Підсумковий тест', 'Итоговый тест') },
    pick(L('Тест, частина 1. Обери відповідь', 'Тест, часть 1. Выбери ответ'), [
      'The film ___ to be much funnier than I expected. (turned out / turned up / turned down / turned off)', 'I must ___ this essay by five o’clock. (hand in / join in / plug in / check in)', 'We were late, so the match had already ___ . (kicked off / called off / taken off / shown off)', 'My phone died because I forgot to ___ the charger ___ . (plug, in / log, in / give, in / fill, in)', 'When the director retired, his deputy ___ . (took over / went over / got over / turned up)',
      'I ___ an old diary while I was cleaning the attic. (came across / came back / came up with / got through)', 'Everybody ___ when the band played our favourite song. (joined in / moved in / gave in / checked in)', 'We don’t have much time, so let’s ___ the introduction. (leave out / go out / eat out / hang out)', 'He is a good leader, his team really ___ him. (looks up to / looks for / looks into / looks around)', 'I can’t ___ people who lie. (put up with / keep up with / come up with / catch up with)',
      'She was upset, so I told a joke to ___ her ___ . (cheer, up / wake, up / turn, up / pick, up)', 'The plane ___ and soon we could see the clouds below us. (took off / set up / got on / put off)', 'You should ___ sweets if you want healthy teeth. (cut down on / slow down / turn down / break down)', 'We ___ early to miss the traffic. (set off / put off / turned off / called off)', 'Can I ___ you to feed the fish while I’m away? (count on / try on / carry on / hold on)',
    ]),
    gap(L('Тест, частина 2. Історія: run out of, end up, look for, break down, get on with, sort out, show up, look forward to, find out, set off, give up, stay up, pick up, go on, grow up', 'Тест, часть 2. История: run out of, end up, look for, break down, get on with, sort out, show up, look forward to, find out, set off, give up, stay up, pick up, go on, grow up'), [
      ['My cousin Tom and I ___ in the same street, so we know each other very well.', 'grew up'], ['We ___ each other really well and never argue.', 'get on with'], ['Last July we decided to visit the sea. We were ___ the trip for weeks.', 'looking forward to'], ['The night before, we ___ until one, packing and laughing.', 'stayed up'], ['Tom’s dad ___ us ___ at six in his old van.', 'picked, up'],
      ['We ___ with music and sandwiches.', 'set off'], ['After two hours the van made a strange noise and ___ .', 'broke down'], ['“What’s ___ ?” asked Tom, who had been asleep.', 'going on'], ['We checked everything and ___ that there was no petrol!', 'found out'], ['We had simply ___ it.', 'run out of'],
      ['We ___ a petrol station on the map, but there was none nearby.', 'looked for'], ['We were ready to ___ and go home.', 'give up'], ['Then a farmer ___ on a tractor with a can of petrol.', 'showed up'], ['He ___ our problem in five minutes.', 'sorted out'], ['We never saw the sea that day. We ___ at his farm, eating pancakes, and it was the best day of the summer.', 'ended up'],
    ]),
    { p: L('Мій результат: ___ / 30. 27-30: чудово. 20-26: повтори теми, де були помилки. Менше 20: повернися до карток на тиждень і спробуй ще раз.', 'Мой результат: ___ / 30. 27-30: отлично. 20-26: повтори темы, где были ошибки. Меньше 20: вернись к карточкам на неделю и попробуй ещё раз.') },
    { pagebreak: true },
    { h: L('100 карток для вирізання', '100 карточек для вырезания') },
    { cards: PHRASAL_THEMES.flatMap((t) => t.verbs.map((v) => ({ front: v[0], back: L(v[1], v[2]) }))) },
  ],
};

// ---------- 50 для НМТ ----------
type Row = [string, string, string, string, string]; // дієслово, синонім, укр, рос, приклад
const NMT: { uk: string; ru: string; rows: Row[] }[] = [
  { uk: 'Навчання і робота', ru: 'Учёба и работа', rows: [
    ['carry out', 'do, perform', 'проводити, виконувати', 'проводить, выполнять', 'Scientists carried out a survey of 500 teenagers.'],
    ['find out', 'discover', 'дізнатися', 'узнать', 'Students can find out more on the website.'],
    ['point out', 'mention', 'зазначити, звернути увагу', 'отметить, обратить внимание', 'The author points out that sleep is important.'],
    ['work out', 'solve, calculate', 'розв’язати, обчислити', 'решить, вычислить', 'I worked out the answer without a calculator.'],
    ['come up with', 'invent, think of', 'придумати', 'придумать', 'The team came up with a clever solution.'],
    ['set up', 'start, establish', 'заснувати', 'основать', 'She set up her own business at nineteen.'],
    ['apply for', 'ask for (officially)', 'подати заявку на', 'подать заявку на', 'He applied for a summer job at a café.'],
    ['take on', 'accept', 'взяти на себе', 'взять на себя', 'Don’t take on too many projects at once.'],
    ['keep up with', 'go as fast as', 'не відставати від', 'не отставать от', 'It is hard to keep up with new technology.'],
    ['drop out of', 'leave, quit', 'кинути (навчання)', 'бросить (учёбу)', 'He dropped out of college to become a chef.'],
  ] },
  { uk: 'Люди і стосунки', ru: 'Люди и отношения', rows: [
    ['look after', 'take care of', 'доглядати', 'присматривать, заботиться', 'Volunteers look after homeless animals.'],
    ['look up to', 'admire, respect', 'захоплюватися кимось', 'восхищаться кем-то', 'Young players look up to their captain.'],
    ['get on with', 'have a good relationship with', 'ладнати з', 'ладить с', 'She gets on with all her colleagues.'],
    ['bring up', 'raise', 'виховувати', 'воспитывать', 'He was brought up by his grandparents.'],
    ['grow up', 'become an adult', 'вирости, дорослішати', 'вырасти, взрослеть', 'The writer grew up in a small fishing village.'],
    ['take after', 'be similar to', 'бути схожим на (родича)', 'быть похожим на (родственника)', 'He takes after his father, who is also a musician.'],
    ['let down', 'disappoint', 'підвести', 'подвести', 'I trusted him, but he let me down.'],
    ['rely on', 'trust, depend on', 'покладатися на', 'полагаться на', 'Older people often rely on their neighbours.'],
    ['turn to', 'ask for help', 'звернутися по допомогу до', 'обратиться за помощью к', 'She turned to a friend for advice.'],
    ['put up with', 'tolerate', 'терпіти', 'терпеть', 'Residents have to put up with the noise.'],
  ] },
  { uk: 'Подорожі і місто', ru: 'Путешествия и город', rows: [
    ['set off', 'leave, start a journey', 'вирушити', 'отправиться', 'The group set off at dawn.'],
    ['take off', 'leave the ground', 'злетіти', 'взлететь', 'The plane took off an hour late.'],
    ['check in', 'register', 'зареєструватися', 'зарегистрироваться', 'Guests can check in after 2 p.m.'],
    ['get around', 'travel, move', 'пересуватися (містом)', 'передвигаться (по городу)', 'Cycling is the best way to get around the city.'],
    ['pick up', 'collect', 'забрати', 'забрать', 'A bus will pick you up from the hotel.'],
    ['break down', 'stop working', 'зламатися', 'сломаться', 'The lift broke down again this morning.'],
    ['look forward to', 'wait with pleasure', 'чекати з нетерпінням', 'ждать с нетерпением', 'We look forward to welcoming you.'],
    ['turn up', 'arrive, appear', 'з’явитися, прийти', 'появиться, прийти', 'Over 200 people turned up for the tour.'],
    ['run out of', 'have no more', 'вичерпати (запас)', 'исчерпать (запас)', 'The hikers ran out of water.'],
    ['end up', 'finally be', 'зрештою опинитися', 'в итоге оказаться', 'They got lost and ended up on a farm.'],
  ] },
  { uk: 'Здоров’я і звички', ru: 'Здоровье и привычки', rows: [
    ['give up', 'stop, quit', 'кинути, відмовитися', 'бросить, отказаться', 'He gave up fast food two years ago.'],
    ['cut down on', 'reduce', 'скоротити', 'сократить', 'Doctors advise us to cut down on sugar.'],
    ['take up', 'start (a hobby)', 'почати займатися', 'начать заниматься', 'She took up running to feel better.'],
    ['get over', 'recover from', 'одужати, пережити', 'выздороветь, пережить', 'It took him a week to get over the flu.'],
    ['go on', 'continue; happen', 'продовжувати; відбуватися', 'продолжать; происходить', 'The meeting went on for three hours.'],
    ['carry on', 'continue', 'продовжувати', 'продолжать', 'They carried on walking in the rain.'],
    ['deal with', 'handle, solve', 'впоратися з', 'справляться с', 'Sport helps teenagers deal with stress.'],
    ['suffer from', 'have (an illness)', 'страждати від', 'страдать от', 'Many people suffer from headaches.'],
    ['stay up', 'not go to bed', 'не лягати спати', 'не ложиться спать', 'Teenagers who stay up late feel tired at school.'],
    ['go off', 'ring, make a loud noise', 'задзвонити (про будильник)', 'зазвенеть (о будильнике)', 'My alarm goes off at half past six.'],
  ] },
  { uk: 'Світ навколо і новини', ru: 'Мир вокруг и новости', rows: [
    ['throw away', 'put in the bin', 'викидати', 'выбрасывать', 'We throw away tonnes of food every year.'],
    ['get rid of', 'remove', 'позбутися', 'избавиться', 'The city wants to get rid of plastic bags.'],
    ['turn into', 'become', 'перетворитися на', 'превратиться в', 'The old factory has turned into a museum.'],
    ['put off', 'postpone, delay', 'відкласти', 'отложить', 'They put off the opening until May.'],
    ['call off', 'cancel', 'скасувати', 'отменить', 'The concert was called off because of the storm.'],
    ['take place', 'happen', 'відбуватися (сталий вираз)', 'проходить (устойчивое выражение)', 'The festival takes place every June.'],
    ['turn out', 'prove to be', 'виявитися', 'оказаться', 'The idea turned out to be a success.'],
    ['turn down', 'refuse, reject', 'відхилити', 'отклонить', 'She turned down the offer.'],
    ['come across', 'find by chance', 'випадково натрапити', 'случайно наткнуться', 'I came across this photo in an old book.'],
    ['take part in', 'participate in', 'брати участь у (сталий вираз)', 'принимать участие в (устойчивое выражение)', 'Twelve schools took part in the project.'],
  ] },
];

const PHRASAL_NMT: PrintDoc = {
  id: 'nmt-phrasal', level: 'B1-B2',
  title: L('50 фразових дієслів для НМТ', '50 фразовых глаголов для НМТ'),
  subtitle: L('Синоніми, 76 завдань у стилі іспиту, план на 10 днів і картки', 'Синонимы, 76 заданий в стиле экзамена, план на 10 дней и карточки'),
  blocks: [
    { p: L('На НМТ фразові дієслова потрібні двічі: у пропусках, де треба обрати слово з чотирьох, і в читанні, де в тексті написано one way, а у відповіді те саме іншими словами. Тому тут біля кожного дієслова стоїть синонім.', 'На НМТ фразовые глаголы нужны дважды: в пропусках, где надо выбрать слово из четырёх, и в чтении, где в тексте написано одно, а в ответе то же самое другими словами. Поэтому здесь рядом с каждым глаголом стоит синоним.') },
    { tip: L('Офіційного списку фразових дієслів для НМТ немає. Ми взяли ті, що підходять до тем іспиту: навчання, робота, люди, подорожі, здоров’я, довкілля. Поруч стоять і сталі вирази (take part in, take place), бо в пропусках їх перевіряють так само.', 'Официального списка фразовых глаголов для НМТ нет. Мы взяли те, что подходят к темам экзамена: учёба, работа, люди, путешествия, здоровье, окружающая среда. Рядом стоят и устойчивые выражения (take part in, take place), потому что в пропусках их проверяют так же.') },
    { h: L('План на 10 днів', 'План на 10 дней') },
    { check: [
      ...NMT.map((t, i) => L(`День ${i + 1}. ${t.uk}: 10 дієслів і вправа`, `День ${i + 1}. ${t.ru}: 10 глаголов и упражнение`)),
      L('День 6. Look, take, get, turn, put: як не сплутати', 'День 6. Look, take, get, turn, put: как не спутать'),
      L('День 7. Ті самі думки іншими словами', 'День 7. Те же мысли другими словами'),
      L('День 8. Перший текст з пропусками', 'День 8. Первый текст с пропусками'),
      L('День 9. Другий текст з пропусками', 'День 9. Второй текст с пропусками'),
      L('День 10. Картки, які ще не знаєш, і пробний НМТ на Murly', 'День 10. Карточки, которые ещё не знаешь, и пробный НМТ на Murly'),
    ] },
    ...NMT.flatMap((t, i): Block[] => [
      { pagebreak: true },
      { h: L(`${i + 1}. ${t.uk}`, `${i + 1}. ${t.ru}`) },
      { table: { head: ['Phrasal verb', L('Переклад', 'Перевод'), 'Example', L('Синонім', 'Синоним')], rows: t.rows.map((r) => [r[0], L(r[2], r[3]), r[4], r[1]]) } },
      pick(L(`Вправа ${i + 1}. ${t.uk}: обери відповідь`, `Упражнение ${i + 1}. ${t.ru}: выбери ответ`), [
        ['The students ___ an experiment to test the idea. (carried out / dropped out of / kept up with / applied for)', 'Over fifty people ___ the job, but only one got it. (applied for / worked out / pointed out / set up)', 'Our teacher ___ that the deadline was on Monday. (pointed out / took on / carried out / dropped out of)', 'Two friends ___ a company that repairs old bikes. (set up / worked out / found out / kept up with)', 'Who ___ the idea for this advert? (came up with / kept up with / dropped out of / took on)', 'Can you help me ___ how much paint we need? (work out / take on / set up / apply for)'],
        ['My aunt ___ two children on her own. (brought up / grew up / took after / turned to)', 'I ___ my older brother because he never gives up. (look up to / look after / let down / put up with)', 'You can always ___ Emma, she keeps her promises. (rely on / let down / take after / bring up)', 'How do you ___ your neighbours? Are they friendly? (get on with / put up with / grow up / let down)', 'When he lost his passport, he ___ the embassy for help. (turned to / relied on / took after / looked after)', 'We had to ___ cold rooms until the heating was repaired. (put up with / get on with / look up to / bring up)'],
        ['We ___ early because the road was long. (set off / took off / broke down / ended up)', 'The easiest way to ___ London is by Underground. (get around / check in / turn up / pick up)', 'Our car ___ , so we had to call a taxi. (broke down / turned up / set off / ran out of)', 'The shop ___ bread by noon. (ran out of / ended up / got around / checked in)', 'Only ten people ___ to the lecture. (turned up / took off / picked up / set off)', 'I took the wrong train and ___ in another city. (ended up / broke down / picked up / checked in)'],
        ['To save money, she ___ buying coffee every day. (gave up / took up / got over / went off)', 'People should ___ the time they spend online. (cut down on / carry on / suffer from / stay up)', 'My grandfather ___ painting when he retired. (took up / gave up / got over / dealt with)', 'The fire alarm ___ and everyone left the building. (went off / went on / stayed up / carried on)', 'There are many ways to ___ exam stress. (deal with / suffer from / take up / stay up)', 'It took the team a long time to ___ the defeat. (get over / cut down on / go off / give up)'],
        ['The caterpillar ___ a beautiful butterfly. (turned into / turned down / turned out / came across)', 'He ___ the job because the salary was too low. (turned down / turned into / put off / got rid of)', 'The weather forecast was bad, but the day ___ sunny. (turned out / called off / put off / took place)', 'Don’t ___ glass bottles, recycle them. (throw away / call off / turn down / put off)', 'Let’s not ___ this decision any longer. (put off / turn into / come across / take part in)', 'I ___ an old map while I was reading about the castle. (came across / got rid of / took part in / turned down)'],
      ][i]),
    ]),
    { pagebreak: true },
    { h: L('Look, take, get, turn, put: як не сплутати', 'Look, take, get, turn, put: как не спутать') },
    { table: { head: [L('Дієслово', 'Глагол'), L('Зі словами', 'Со словами'), L('Значення', 'Значение')], rows: [
      ['look', 'after · for · up to · forward to', L('доглядати · шукати · захоплюватися · чекати з нетерпінням', 'присматривать · искать · восхищаться · ждать с нетерпением')],
      ['take', 'after · off · on · up', L('бути схожим · злетіти · взяти на себе · почати займатися', 'быть похожим · взлететь · взять на себя · начать заниматься')],
      ['get', 'around · on with · over · rid of', L('пересуватися · ладнати · одужати · позбутися', 'передвигаться · ладить · выздороветь · избавиться')],
      ['turn', 'down · into · out · up', L('відхилити · перетворитися · виявитися · з’явитися', 'отклонить · превратиться · оказаться · появиться')],
      ['put', 'off · up with · on · away', L('відкласти · терпіти · одягти · прибрати на місце', 'отложить · терпеть · надеть · убрать на место')],
    ] } },
    pick(L('Вправа 6. Обери маленьке слово', 'Упражнение 6. Выбери маленькое слово'), [
      'My neighbours look ___ my cat when I’m away. (after / for / up / forward)', 'We’re looking ___ a flat near the park. (for / after / into / out)', 'He took ___ chess at the age of six. (up / off / after / on)', 'The plane takes ___ at 8.40. (off / up / after / over)', 'She takes ___ her mother, they both sing well. (after / up / on / off)',
      'It’s not easy to get ___ a serious illness. (over / around / on / off)', 'Do you get ___ with your cousins? (on / over / around / up)', 'The party turned ___ to be great fun. (out / into / down / off)', 'The snow turned ___ rain. (into / out / down / up)', 'She turned ___ the invitation because she was busy. (down / into / out / on)',
      'They put ___ the picnic because of the wind. (off / on / up / away)', 'I can’t put ___ with his bad jokes. (up / off / on / away)', 'Put your phone ___ , please, and look at the board. (away / up / off / on)', 'We look ___ to hearing from you. (forward / up / after / for)',
    ]),
    { pagebreak: true },
    { h: L('Ті самі думки іншими словами', 'Те же мысли другими словами') },
    { p: L('У читанні НМТ правильна відповідь рідко повторює текст слово в слово. Знайди фразове дієслово до виділеної думки.', 'В чтении НМТ правильный ответ редко повторяет текст слово в слово. Найди фразовый глагол к нужной мысли.') },
    pick(L('Вправа 7. Знайди те саме іншими словами', 'Упражнение 7. Найди то же другими словами'), [
      'The match was cancelled. = The match was ___ . (called off / put off / turned down)', 'He participates in many contests. = He ___ many contests. (takes part in / takes place / takes after)', 'She raised three sons. = She ___ three sons. (brought up / grew up / looked up to)', 'They removed the old furniture. = They ___ the old furniture. (got rid of / ran out of / came across)', 'He respects his coach. = He ___ his coach. (looks up to / looks after / gets over)',
      'We reduced our costs. = We ___ our costs. (cut down on / carried out / gave up)', 'The event happens in March. = The event ___ in March. (takes place / takes part in / goes off)', 'She refused the offer. = She ___ the offer. (turned down / turned into / put off)', 'I found this ring by chance. = I ___ this ring. (came across / came up with / found out)', 'He has recovered from the flu. = He has ___ the flu. (got over / suffered from / put up with)',
      'They continued working. = They ___ working. (carried on / carried out / gave up)', 'She discovered the truth. = She ___ the truth. (found out / turned out / pointed out)',
    ]),
    { pagebreak: true },
    { h: L('Тексти з пропусками', 'Тексты с пропусками') },
    { p: 'A café with no waste. When Olha was a student, she worked in a restaurant that threw a lot of good food in the bin every night. Five years later she opened a place where almost nothing goes to waste. Complete the sentences about her café.' },
    pick(L('Вправа 8. Текст 1: A café with no waste', 'Упражнение 8. Текст 1: A café with no waste'), [
      'Olha was shocked that the restaurant ___ good food every night. (threw away / took away / ran away / gave up)', 'She talked to the owner, but he ___ her idea to change the menu. (turned down / turned into / turned up / turned out)', 'So she decided to ___ her own café. (set up / set off / take off / bring up)', 'Finding money was hard, and she ___ her family for help. (turned to / turned into / looked for / let down)', 'Her brother ___ a clever name: The Last Spoon. (came up with / put up with / kept up with / got on with)',
      'On the first day only six people ___ . (turned up / turned down / took up / set off)', 'But Olha didn’t ___ . (give up / grow up / stay up / pick up)', 'Soon the café ___ a popular meeting place. (turned into / turned to / looked into / got over)', 'Now she sometimes ___ soup by lunchtime because so many people come. (runs out of / gets rid of / drops out of / cuts down on)', 'This year she is going to ___ a national competition for small businesses. (take part in / take place / take after / take off)',
    ]),
    { p: 'The boy who built a map. Danylo, 17, could not find a map of his city for people in wheelchairs. So he made one. Complete the sentences about his project.' },
    pick(L('Вправа 9. Текст 2: The boy who built a map', 'Упражнение 9. Текст 2: The boy who built a map'), [
      'Danylo’s grandmother uses a wheelchair, and he often ___ her. (looks after / looks up / takes after / turns into)', 'He noticed how hard it was for her to ___ the city. (get around / get over / get rid of / get on with)', 'He looked online and ___ that no good map existed. (found out / carried out / worked on / turned out)', 'First he ___ a survey of 200 streets with his classmates. (carried out / carried on / broke down / went off)', 'It was difficult to do it and ___ schoolwork at the same time. (keep up with / put up with / come up with / drop out of)',
      'Once his computer ___ and he lost a week of work. (broke down / cut down / let down / turned down)', 'His friends told him to stop, but he ___ . (carried on / called off / put off / gave in)', 'The launch was ___ twice because the app was not ready. (put off / set off / taken off / gone off)', 'Finally it ___ to be a great success. (turned out / found out / worked out / pointed out)', 'Today thousands of people ___ his map every day. (rely on / take on / go on / carry on)',
    ]),
    { p: L('Мій результат за тексти: ___ / 20', 'Мой результат за тексты: ___ / 20') },
    { pagebreak: true },
    { h: L('50 карток для вирізання', '50 карточек для вырезания') },
    { cards: NMT.flatMap((t) => t.rows.map((r) => ({ front: r[0], back: L(r[2], r[3]) }))) },
  ],
};

export const PHRASALS: PrintDoc[] = [PHRASAL_100, PHRASAL_NMT];
