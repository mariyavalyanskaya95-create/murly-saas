// Переклад слова з урахуванням контексту (частина мови, сталий вираз).
// Правило перевіряється на шматку тексту навколо слова, де саме слово взяте в «».
// Перше правило, що підійшло, перемагає; якщо жодне не підійшло, береться звичайний BOOK_DICT.
type Rule = { re: RegExp; en: string; uk: string; ru: string };

export const BOOK_CTX: Record<string, Rule[]> = {
  can: [{ re: /an? «can» of/i, en: 'a metal tin for food or drink', uk: 'бляшанка, консервна банка', ru: 'жестяная банка, консервы' }],
  bit: [{ re: /she «bit» and|and «bit»,/i, en: 'bit with her teeth (past)', uk: 'гризла', ru: 'грызла' }],
  bite: [{ re: /«bite» mark/i, en: 'the mark from teeth (bite mark)', uk: 'укус (bite mark = слід від укусу)', ru: 'укус (bite mark = след от укуса)' }],
  clean: [{ re: /thin «clean»/i, en: 'not dirty', uk: 'чистий', ru: 'чистый' }],
  close: [
    { re: /how «close»/i, en: 'near, not far', uk: 'близько', ru: 'близко' },
    { re: /«close» (our|the|your)/i, en: 'shut (close your eyes = shut them)', uk: 'закрити, заплющити', ru: 'закрыть' },
  ],
  dance: [{ re: /(her|a|the) «dance»|«dance» partner/i, en: 'moving to music (a dance)', uk: 'танець', ru: 'танец' }],
  dancing: [{ re: /the «dancing» video/i, en: 'with dancing in it', uk: 'з танцями (відео з танцями)', ru: 'с танцами (видео с танцами)' }],
  dry: [{ re: /a «dry»/i, en: 'not wet', uk: 'сухий', ru: 'сухой' }],
  end: [{ re: /will «end»/i, en: 'stop, finish', uk: 'закінчитися', ru: 'закончиться' }],
  finish: [
    { re: /to «finish» his/i, en: 'eat all of it, finish', uk: 'доїсти, закінчити', ru: 'доесть, закончить' },
    { re: /and «finish» at/i, en: 'get to the end of a race', uk: 'фінішувати, закінчитися', ru: 'финишировать, закончиться' },
  ],
  hurry: [{ re: /«hurry» up/i, en: 'be quick! (hurry up)', uk: 'поспішай!', ru: 'поторопись!' }],
  kind: [{ re: /this «kind» of|different «kind»/i, en: 'a type, a sort (this kind of = like this)', uk: 'вид, тип (this kind of = такий)', ru: 'вид, тип (this kind of = такой)' }],
  laughing: [{ re: /the «laughing»/i, en: 'the sound of people laughing', uk: 'сміх', ru: 'смех' }],
  left: [
    { re: /looked «left»|goes «left»|go «left»|(left|right)\. «left»|«left»\. (left|right)/i, en: 'the direction of your left hand', uk: 'ліворуч, наліво', ru: 'налево' },
    { re: /be «left» in/i, en: 'not taken, still there (be left)', uk: 'залишити (be left = бути залишеним)', ru: 'оставить (be left = быть оставленным)' },
  ],
  like: [
    { re: /would (she|you|i|we|they|he) «like»|i «like»|you «like»|we «like»|they «like»|(did|do|does) not «like»|n[’']t «like»/i, en: 'want, enjoy (would like = want)', uk: 'подобатися (would like = хотіти б)', ru: 'нравиться (would like = хотеть бы)' },
  ],
  lives: [{ re: /for their «lives»/i, en: 'run very fast to be safe (run for their lives)', uk: 'життя (run for their lives = рятуватися втечею)', ru: 'жизнь (run for their lives = спасаться бегством)' }],
  look: [{ re: /the «look»/i, en: 'the way someone looks at you', uk: 'погляд', ru: 'взгляд' }],
  love: [
    { re: /^\W*«love»,|[.!?”"\s]«love», lulu/i, en: 'with love (at the end of a letter)', uk: 'з любов’ю (у кінці листа)', ru: 'с любовью (в конце письма)' },
    { re: /(strange|of|the|a lot of) «love»/i, en: 'the warm feeling for someone you care about', uk: 'любов', ru: 'любовь' },
  ],
  rest: [{ re: /to «rest»/i, en: 'stop and relax', uk: 'відпочити', ru: 'отдохнуть' }],
  ring: [{ re: /«ring»/i, en: 'a loud sound from an alarm clock', uk: 'дзінь (звук будильника)', ru: 'дзинь (звук будильника)' }],
  show: [{ re: /(the|cooking) «show»/i, en: 'a TV programme', uk: 'шоу', ru: 'шоу' }],
  try: [{ re: /(third|first|second|next) «try»/i, en: 'a go, an attempt (first try)', uk: 'спроба', ru: 'попытка' }],
  walk: [{ re: /(they|to|we|i|you) «walk»/i, en: 'go on foot', uk: 'іти пішки, йти', ru: 'идти пешком, идти' }],
  walks: [{ re: /(mo|he|she|it|biscuit) «walks»|«walks»\. (through|slowly)/i, en: 'goes on foot', uk: 'іде, йде пішки', ru: 'идёт пешком' }],
  trap: [{ re: /to «trap»/i, en: 'catch in a trap', uk: 'заманювати в пастку', ru: 'заманивать в ловушку' }],
  round: [
    { re: /came «round»/i, en: 'visited (come round = visit)', uk: 'зайшов (come round = зайти в гості)', ru: 'зашёл (come round = зайти в гости)' },
    { re: /«round» and «?round|and «round» the/i, en: 'in circles (round and round)', uk: 'по колу (round and round = кругами)', ru: 'по кругу (round and round = кругами)' },
    { re: /went «round» the/i, en: 'around, to the other side', uk: 'навколо, в обхід', ru: 'вокруг, в обход' },
  ],
  right: [
    { re: /looked «right»|go «right»|(left|right)\. «right»|«right»\. (left|right)/i, en: 'the direction of your right hand', uk: 'праворуч, направо', ru: 'направо' },
    { re: /(were|was|are|is|am|you’re|you're) «right»/i, en: 'correct (be right = say the true thing)', uk: 'правий (be right = мати рацію)', ru: 'прав (be right = быть правым)' },
    { re: /«right» (in front|away)/i, en: 'just, at once (right away = now)', uk: 'прямо, одразу (right away = негайно)', ru: 'прямо, сразу (right away = немедленно)' },
    { re: /just «right»/i, en: 'perfect (just right = exactly good)', uk: 'якраз (just right = саме те)', ru: 'как раз (just right = то, что надо)' },
  ],
  back: [
    { re: /fluffy «back»|on the «back»/i, en: 'the part of the body behind you', uk: 'спина', ru: 'спина' },
    { re: /the «back» door/i, en: 'at the back (back door)', uk: 'задній (back door = задні двері)', ru: 'задний (back door = задняя дверь)' },
    { re: /the «back» of/i, en: 'the part behind (round the back = behind)', uk: 'задня частина (round the back = позаду)', ru: 'задняя часть (round the back = сзади)' },
  ],
  last: [
    { re: /will only «last»/i, en: 'go on, work for some time', uk: 'тривати, діяти', ru: 'длиться, действовать' },
    { re: /«last» (year|night|week|month|time)/i, en: 'the one before now (last year)', uk: 'минулий (last year = торік)', ru: 'прошлый (last year = в прошлом году)' },
  ],
  second: [
    { re: /the «second» of/i, en: 'the 2nd day of the month', uk: 'друге (число місяця)', ru: 'второе (число месяца)' },
    { re: /(^|[.!?]\s)«second»,/i, en: 'next point (secondly)', uk: 'по-друге', ru: 'во-вторых' },
  ],
  home: [{ re: /at «home»|worked at «home»/i, en: 'the place where you live (at home)', uk: 'дім (at home = вдома)', ru: 'дом (at home = дома)' }],
  film: [{ re: /to «film»/i, en: 'make a video of', uk: 'зняти на відео', ru: 'снять на видео' }],
  cooking: [{ re: /«cooking» show/i, en: 'about cooking (cooking show)', uk: 'кулінарний (cooking show = кулінарне шоу)', ru: 'кулинарный (cooking show = кулинарное шоу)' }],
  swimming: [{ re: /«swimming» pool/i, en: 'for swimming (swimming pool)', uk: 'плавальний (swimming pool = басейн)', ru: 'для плавания (swimming pool = бассейн)' }],
  hard: [
    { re: /so «hard»/i, en: 'very strongly', uk: 'сильно', ru: 'сильно' },
    { re: /thought «hard»/i, en: 'with a lot of thinking', uk: 'старанно, напружено', ru: 'усердно, напряжённо' },
  ],
  long: [{ re: /before «long»/i, en: 'soon (before long)', uk: 'незабаром (before long)', ru: 'вскоре (before long)' }],
  live: [
    { re: /a «live»|the «live»/i, en: 'happening now, on TV or online', uk: 'наживо, у прямому ефірі', ru: 'в прямом эфире' },
    { re: /went «live»/i, en: 'started showing live (go live)', uk: 'вийшли в прямий ефір (go live)', ru: 'вышли в прямой эфир (go live)' },
  ],
  top: [{ re: /the «top» level/i, en: 'the highest', uk: 'верхній', ru: 'верхний' }],
  call: [{ re: /cats «call»/i, en: 'give a name to', uk: 'називати', ru: 'называть' }],
  race: [{ re: /«race» you/i, en: 'have a race against', uk: 'позмагатися в перегонах', ru: 'посоревноваться в гонке' }],
  fair: [{ re: /to be «fair»/i, en: 'right and equal for everyone', uk: 'справедливий', ru: 'справедливый' }],
  set: [{ re: /«set» up/i, en: 'put in place (set up)', uk: 'встановив (set up = встановити)', ru: 'установил (set up = установить)' }, { re: /«set» a trap/i, en: 'put ready to catch (set a trap)', uk: 'поставили (set a trap = поставити пастку)', ru: 'поставили (set a trap = поставить ловушку)' }],
  used: [{ re: /«used» (the|her|his|a)/i, en: 'took and did something with', uk: 'використала, використав', ru: 'использовала, использовал' }],
  kept: [{ re: /«kept» her promise/i, en: 'did what she said (keep a promise)', uk: 'дотримала (keep a promise = дотримати слова)', ru: 'сдержала (keep a promise = сдержать слово)' }],
  well: [{ re: /(^|[“"]|[.!?]\s)«well»[,.…]/i, en: 'so, um (at the start of a sentence)', uk: 'ну (на початку фрази)', ru: 'ну (в начале фразы)' }],
};

// Правила для історій героїв, частина 2 (Мо 7-9, Пеппер 7-9, Джиджі 7-9, Бісквітик 11-13, Пенні, Болт)
const MORE: Record<string, Rule[]> = {
  match: [{ re: /football «match»|the «match» starts|after the «match»/i, en: 'a sports game (football match)', uk: 'матч', ru: 'матч' }],
  show: [{ re: /talent «show»|cat «show»|at a «show»/i, en: 'an event where people perform (talent show)', uk: 'шоу (talent show = шоу талантів)', ru: 'шоу (talent show = шоу талантов)' }],
  left: [
    { re: /turned «left»/i, en: 'the direction of your left hand', uk: 'ліворуч, наліво', ru: 'налево' },
    { re: /was «left»/i, en: 'still there, not taken (be left)', uk: 'залишився (be left = лишитися)', ru: 'остался (be left = остаться)' },
  ],
  right: [
    { re: /turned «right»/i, en: 'the direction of your right hand', uk: 'праворуч, направо', ru: 'направо' },
    { re: /the «right» moment/i, en: 'the best, the perfect (right moment)', uk: 'потрібний, слушний', ru: 'нужный, подходящий' },
  ],
  turned: [
    { re: /«turned» (left|right)/i, en: 'moved to a new direction', uk: 'повернув', ru: 'повернул' },
    { re: /«turned» (red|blue|pink|green)|«turned» \w+ again/i, en: 'became (turn red = become red)', uk: 'стали (turn red = почервоніти)', ru: 'стали (turn red = покраснеть)' },
    { re: /heads «turned»/i, en: 'looked round', uk: 'обернулися', ru: 'обернулись' },
    { re: /«turned» to/i, en: 'turned to face someone', uk: 'повернувся (до)', ru: 'повернулся (к)' },
  ],
  top: [{ re: /on «top»/i, en: 'on the highest part (on top of)', uk: 'зверху (on top of = на)', ru: 'сверху (on top of = на)' }],
  record: [{ re: /the «record» is/i, en: 'the best result ever', uk: 'рекорд', ru: 'рекорд' }],
  watch: [{ re: /(her|his|my) «watch»/i, en: 'a small clock you wear on your arm', uk: 'годинник (на руці)', ru: 'часы (наручные)' }],
  hard: [
    { re: /raining.{0,20}«hard»/i, en: 'very much, strongly', uk: 'сильно', ru: 'сильно' },
    { re: /trying very «hard»/i, en: 'a lot (try hard = do your best)', uk: 'дуже (try hard = дуже старатися)', ru: 'очень (try hard = очень стараться)' },
  ],
  still: [{ re: /(very|stand|sat|sit) «still»/i, en: 'not moving at all', uk: 'нерухомо', ru: 'неподвижно' }],
  part: [{ re: /main «part»/i, en: 'a role (main part = the biggest role)', uk: 'роль (main part = головна роль)', ru: 'роль (main part = главная роль)' }],
  play: [{ re: /school «play»/i, en: 'a show at school with actors', uk: 'вистава', ru: 'спектакль' }],
  second: [{ re: /for a «second»/i, en: 'a very short moment', uk: 'секунда', ru: 'секунда' }],
  back: [
    { re: /the «back» (fence|row)/i, en: 'at the back', uk: 'задній', ru: 'задний' },
    { re: /skeleton[’']s «back»/i, en: 'the part of the body behind you', uk: 'спина', ru: 'спина' },
  ],
  head: [{ re: /«head» (teacher|judge)/i, en: 'the most important (head teacher = boss of a school)', uk: 'головний (head teacher = директор школи)', ru: 'главный (head teacher = директор школы)' }],
  line: [{ re: /in the «line»/i, en: 'a row of people waiting', uk: 'черга', ru: 'очередь' }],
  home: [{ re: /a «home» robot/i, en: 'for the house (a home robot)', uk: 'домашній', ru: 'домашний' }],
  glasses: [{ re: /(her|his) «glasses»/i, en: 'things you wear to see better', uk: 'окуляри', ru: 'очки' }],
  alarm: [{ re: /an «alarm» started/i, en: 'a loud warning sound', uk: 'тривога, сигнал', ru: 'тревога, сигнал' }],
  player: [
    { re: /one «player»|«player» name/i, en: 'a person in a game', uk: 'гравець', ru: 'игрок' },
    { re: /keyboard «player»/i, en: 'a musician (keyboard player)', uk: 'музикант (keyboard player = клавішник)', ru: 'музыкант (keyboard player = клавишник)' },
  ],
  steady: [{ re: /ready, «steady»/i, en: 'get set (ready, steady, go!)', uk: 'увага (ready, steady, go = на старт, увага, руш)', ru: 'внимание (ready, steady, go = на старт, внимание, марш)' }],
  got: [
    { re: /«got» to the/i, en: 'arrived at', uk: 'дійшли, потрапили', ru: 'дошли, попали' },
    { re: /«got» (three|a gold|ten)/i, en: 'won, received', uk: 'отримав, набрав', ru: 'получил, набрал' },
    { re: /[’']ve «got»/i, en: 'have (have got = have)', uk: 'маю (have got = мати)', ru: 'есть (have got = иметь)' },
  ],
  went: [
    { re: /light «went» on/i, en: 'started to shine (go on)', uk: 'увімкнулося (go on)', ru: 'включился (go on)' },
    { re: /light «went» out/i, en: 'stopped shining (go out)', uk: 'згасло (go out)', ru: 'погас (go out)' },
    { re: /«went» red/i, en: 'became red (go red)', uk: 'почервонів (go red)', ru: 'покраснел (go red)' },
    { re: /tail «went» very/i, en: 'became (go big = become big)', uk: 'став (go big = стати великим)', ru: 'стал (go big = стать большим)' },
    { re: /photo «went» on/i, en: 'was put on, appeared on', uk: 'потрапило, повісили', ru: 'попало, повесили' },
  ],
  gets: [{ re: /«gets» out/i, en: 'goes out, climbs out', uk: 'виходить, вилазить', ru: 'выходит, вылезает' }],
};
for (const [k, v] of Object.entries(MORE)) BOOK_CTX[k] = [...v, ...(BOOK_CTX[k] || [])];

// шматок тексту навколо слова з позначкою «слово»
export function ctxOf(text: string, at: number, w: string): string {
  return text.slice(Math.max(0, at - 40), at) + '«' + w + '»' + text.slice(at + w.length, at + w.length + 40);
}

export function ctxSense(word: string, text: string, at: number): [string, string, string] | null {
  const k = word.toLowerCase().replace(/’/g, "'");
  const rules = BOOK_CTX[k];
  if (!rules) return null;
  const win = ctxOf(text, at, word);
  const hit = rules.find((r) => r.re.test(win));
  return hit ? [hit.uk, hit.ru, hit.en] : null;
}
