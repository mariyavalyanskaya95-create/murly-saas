// Переклад слова з урахуванням контексту (частина мови, сталий вираз).
// Правило перевіряється на шматку тексту навколо слова, де саме слово взяте в «».
// Перше правило, що підійшло, перемагає; якщо жодне не підійшло, береться звичайний BOOK_DICT.
type Rule = { re: RegExp; uk: string; ru: string };

export const BOOK_CTX: Record<string, Rule[]> = {
  can: [{ re: /an? «can» of/i, uk: 'бляшанка, консервна банка', ru: 'жестяная банка, консервы' }],
  bit: [{ re: /she «bit» and|and «bit»,/i, uk: 'гризла', ru: 'грызла' }],
  bite: [{ re: /«bite» mark/i, uk: 'укус (bite mark = слід від укусу)', ru: 'укус (bite mark = след от укуса)' }],
  clean: [{ re: /thin «clean»/i, uk: 'чистий', ru: 'чистый' }],
  close: [
    { re: /how «close»/i, uk: 'близько', ru: 'близко' },
    { re: /«close» (our|the|your)/i, uk: 'закрити, заплющити', ru: 'закрыть' },
  ],
  dance: [{ re: /(her|a|the) «dance»|«dance» partner/i, uk: 'танець', ru: 'танец' }],
  dancing: [{ re: /the «dancing» video/i, uk: 'з танцями (відео з танцями)', ru: 'с танцами (видео с танцами)' }],
  dry: [{ re: /a «dry»/i, uk: 'сухий', ru: 'сухой' }],
  end: [{ re: /will «end»/i, uk: 'закінчитися', ru: 'закончиться' }],
  finish: [
    { re: /to «finish» his/i, uk: 'доїсти, закінчити', ru: 'доесть, закончить' },
    { re: /and «finish» at/i, uk: 'фінішувати, закінчитися', ru: 'финишировать, закончиться' },
  ],
  hurry: [{ re: /«hurry» up/i, uk: 'поспішай!', ru: 'поторопись!' }],
  kind: [{ re: /this «kind» of|different «kind»/i, uk: 'вид, тип (this kind of = такий)', ru: 'вид, тип (this kind of = такой)' }],
  laughing: [{ re: /the «laughing»/i, uk: 'сміх', ru: 'смех' }],
  left: [
    { re: /looked «left»|goes «left»|go «left»|(left|right)\. «left»|«left»\. (left|right)/i, uk: 'ліворуч, наліво', ru: 'налево' },
    { re: /be «left» in/i, uk: 'залишити (be left = бути залишеним)', ru: 'оставить (be left = быть оставленным)' },
  ],
  like: [
    { re: /would (she|you|i|we|they|he) «like»|i «like»|you «like»|we «like»|they «like»|(did|do|does) not «like»|n[’']t «like»/i, uk: 'подобатися (would like = хотіти б)', ru: 'нравиться (would like = хотеть бы)' },
  ],
  lives: [{ re: /for their «lives»/i, uk: 'життя (run for their lives = рятуватися втечею)', ru: 'жизнь (run for their lives = спасаться бегством)' }],
  look: [{ re: /the «look»/i, uk: 'погляд', ru: 'взгляд' }],
  love: [
    { re: /^\W*«love»,|[.!?”"\s]«love», lulu/i, uk: 'з любов’ю (у кінці листа)', ru: 'с любовью (в конце письма)' },
    { re: /(strange|of|the|a lot of) «love»/i, uk: 'любов', ru: 'любовь' },
  ],
  rest: [{ re: /to «rest»/i, uk: 'відпочити', ru: 'отдохнуть' }],
  ring: [{ re: /«ring»/i, uk: 'дзінь (звук будильника)', ru: 'дзинь (звук будильника)' }],
  show: [{ re: /(the|cooking) «show»/i, uk: 'шоу', ru: 'шоу' }],
  try: [{ re: /(third|first|second|next) «try»/i, uk: 'спроба', ru: 'попытка' }],
  walk: [{ re: /(they|to|we|i|you) «walk»/i, uk: 'іти пішки, йти', ru: 'идти пешком, идти' }],
  walks: [{ re: /(mo|he|she|it|biscuit) «walks»|«walks»\. (through|slowly)/i, uk: 'іде, йде пішки', ru: 'идёт пешком' }],
  trap: [{ re: /to «trap»/i, uk: 'заманювати в пастку', ru: 'заманивать в ловушку' }],
  round: [
    { re: /came «round»/i, uk: 'зайшов (come round = зайти в гості)', ru: 'зашёл (come round = зайти в гости)' },
    { re: /«round» and «?round|and «round» the/i, uk: 'по колу (round and round = кругами)', ru: 'по кругу (round and round = кругами)' },
    { re: /went «round» the/i, uk: 'навколо, в обхід', ru: 'вокруг, в обход' },
  ],
  right: [
    { re: /looked «right»|go «right»|(left|right)\. «right»|«right»\. (left|right)/i, uk: 'праворуч, направо', ru: 'направо' },
    { re: /(were|was|are|is|am|you’re|you're) «right»/i, uk: 'правий (be right = мати рацію)', ru: 'прав (be right = быть правым)' },
    { re: /«right» (in front|away)/i, uk: 'прямо, одразу (right away = негайно)', ru: 'прямо, сразу (right away = немедленно)' },
    { re: /just «right»/i, uk: 'якраз (just right = саме те)', ru: 'как раз (just right = то, что надо)' },
  ],
  back: [
    { re: /fluffy «back»|on the «back»/i, uk: 'спина', ru: 'спина' },
    { re: /the «back» door/i, uk: 'задній (back door = задні двері)', ru: 'задний (back door = задняя дверь)' },
    { re: /the «back» of/i, uk: 'задня частина (round the back = позаду)', ru: 'задняя часть (round the back = сзади)' },
  ],
  last: [
    { re: /will only «last»/i, uk: 'тривати, діяти', ru: 'длиться, действовать' },
    { re: /«last» (year|night|week|month|time)/i, uk: 'минулий (last year = торік)', ru: 'прошлый (last year = в прошлом году)' },
  ],
  second: [
    { re: /the «second» of/i, uk: 'друге (число місяця)', ru: 'второе (число месяца)' },
    { re: /(^|[.!?]\s)«second»,/i, uk: 'по-друге', ru: 'во-вторых' },
  ],
  home: [{ re: /at «home»|worked at «home»/i, uk: 'дім (at home = вдома)', ru: 'дом (at home = дома)' }],
  film: [{ re: /to «film»/i, uk: 'зняти на відео', ru: 'снять на видео' }],
  cooking: [{ re: /«cooking» show/i, uk: 'кулінарний (cooking show = кулінарне шоу)', ru: 'кулинарный (cooking show = кулинарное шоу)' }],
  swimming: [{ re: /«swimming» pool/i, uk: 'плавальний (swimming pool = басейн)', ru: 'для плавания (swimming pool = бассейн)' }],
  hard: [
    { re: /so «hard»/i, uk: 'сильно', ru: 'сильно' },
    { re: /thought «hard»/i, uk: 'старанно, напружено', ru: 'усердно, напряжённо' },
  ],
  long: [{ re: /before «long»/i, uk: 'незабаром (before long)', ru: 'вскоре (before long)' }],
  live: [
    { re: /a «live»|the «live»/i, uk: 'наживо, у прямому ефірі', ru: 'в прямом эфире' },
    { re: /went «live»/i, uk: 'вийшли в прямий ефір (go live)', ru: 'вышли в прямой эфир (go live)' },
  ],
  top: [{ re: /the «top» level/i, uk: 'верхній', ru: 'верхний' }],
  call: [{ re: /cats «call»/i, uk: 'називати', ru: 'называть' }],
  race: [{ re: /«race» you/i, uk: 'позмагатися в перегонах', ru: 'посоревноваться в гонке' }],
  fair: [{ re: /to be «fair»/i, uk: 'справедливий', ru: 'справедливый' }],
  set: [{ re: /«set» up/i, uk: 'встановив (set up = встановити)', ru: 'установил (set up = установить)' }, { re: /«set» a trap/i, uk: 'поставили (set a trap = поставити пастку)', ru: 'поставили (set a trap = поставить ловушку)' }],
  used: [{ re: /«used» (the|her|his|a)/i, uk: 'використала, використав', ru: 'использовала, использовал' }],
  kept: [{ re: /«kept» her promise/i, uk: 'дотримала (keep a promise = дотримати слова)', ru: 'сдержала (keep a promise = сдержать слово)' }],
  well: [{ re: /(^|[“"]|[.!?]\s)«well»[,.…]/i, uk: 'ну (на початку фрази)', ru: 'ну (в начале фразы)' }],
};

// Правила для історій героїв, частина 2 (Мо 7-9, Пеппер 7-9, Джиджі 7-9, Бісквітик 11-13, Пенні, Болт)
const MORE: Record<string, Rule[]> = {
  match: [{ re: /football «match»|the «match» starts|after the «match»/i, uk: 'матч', ru: 'матч' }],
  show: [{ re: /talent «show»|cat «show»|at a «show»/i, uk: 'шоу (talent show = шоу талантів)', ru: 'шоу (talent show = шоу талантов)' }],
  left: [
    { re: /turned «left»/i, uk: 'ліворуч, наліво', ru: 'налево' },
    { re: /was «left»/i, uk: 'залишився (be left = лишитися)', ru: 'остался (be left = остаться)' },
  ],
  right: [
    { re: /turned «right»/i, uk: 'праворуч, направо', ru: 'направо' },
    { re: /the «right» moment/i, uk: 'потрібний, слушний', ru: 'нужный, подходящий' },
  ],
  turned: [
    { re: /«turned» (left|right)/i, uk: 'повернув', ru: 'повернул' },
    { re: /«turned» (red|blue|pink|green)|«turned» \w+ again/i, uk: 'стали (turn red = почервоніти)', ru: 'стали (turn red = покраснеть)' },
    { re: /heads «turned»/i, uk: 'обернулися', ru: 'обернулись' },
    { re: /«turned» to/i, uk: 'повернувся (до)', ru: 'повернулся (к)' },
  ],
  top: [{ re: /on «top»/i, uk: 'зверху (on top of = на)', ru: 'сверху (on top of = на)' }],
  record: [{ re: /the «record» is/i, uk: 'рекорд', ru: 'рекорд' }],
  watch: [{ re: /(her|his|my) «watch»/i, uk: 'годинник (на руці)', ru: 'часы (наручные)' }],
  hard: [
    { re: /raining.{0,20}«hard»/i, uk: 'сильно', ru: 'сильно' },
    { re: /trying very «hard»/i, uk: 'дуже (try hard = дуже старатися)', ru: 'очень (try hard = очень стараться)' },
  ],
  still: [{ re: /(very|stand|sat|sit) «still»/i, uk: 'нерухомо', ru: 'неподвижно' }],
  part: [{ re: /main «part»/i, uk: 'роль (main part = головна роль)', ru: 'роль (main part = главная роль)' }],
  play: [{ re: /school «play»/i, uk: 'вистава', ru: 'спектакль' }],
  second: [{ re: /for a «second»/i, uk: 'секунда', ru: 'секунда' }],
  back: [
    { re: /the «back» (fence|row)/i, uk: 'задній', ru: 'задний' },
    { re: /skeleton[’']s «back»/i, uk: 'спина', ru: 'спина' },
  ],
  head: [{ re: /«head» (teacher|judge)/i, uk: 'головний (head teacher = директор школи)', ru: 'главный (head teacher = директор школы)' }],
  line: [{ re: /in the «line»/i, uk: 'черга', ru: 'очередь' }],
  home: [{ re: /a «home» robot/i, uk: 'домашній', ru: 'домашний' }],
  glasses: [{ re: /(her|his) «glasses»/i, uk: 'окуляри', ru: 'очки' }],
  alarm: [{ re: /an «alarm» started/i, uk: 'тривога, сигнал', ru: 'тревога, сигнал' }],
  player: [
    { re: /one «player»|«player» name/i, uk: 'гравець', ru: 'игрок' },
    { re: /keyboard «player»/i, uk: 'музикант (keyboard player = клавішник)', ru: 'музыкант (keyboard player = клавишник)' },
  ],
  steady: [{ re: /ready, «steady»/i, uk: 'увага (ready, steady, go = на старт, увага, руш)', ru: 'внимание (ready, steady, go = на старт, внимание, марш)' }],
  got: [
    { re: /«got» to the/i, uk: 'дійшли, потрапили', ru: 'дошли, попали' },
    { re: /«got» (three|a gold|ten)/i, uk: 'отримав, набрав', ru: 'получил, набрал' },
    { re: /[’']ve «got»/i, uk: 'маю (have got = мати)', ru: 'есть (have got = иметь)' },
  ],
  went: [
    { re: /light «went» on/i, uk: 'увімкнулося (go on)', ru: 'включился (go on)' },
    { re: /light «went» out/i, uk: 'згасло (go out)', ru: 'погас (go out)' },
    { re: /«went» red/i, uk: 'почервонів (go red)', ru: 'покраснел (go red)' },
    { re: /tail «went» very/i, uk: 'став (go big = стати великим)', ru: 'стал (go big = стать большим)' },
    { re: /photo «went» on/i, uk: 'потрапило, повісили', ru: 'попало, повесили' },
  ],
  gets: [{ re: /«gets» out/i, uk: 'виходить, вилазить', ru: 'выходит, вылезает' }],
};
for (const [k, v] of Object.entries(MORE)) BOOK_CTX[k] = [...v, ...(BOOK_CTX[k] || [])];

// шматок тексту навколо слова з позначкою «слово»
export function ctxOf(text: string, at: number, w: string): string {
  return text.slice(Math.max(0, at - 40), at) + '«' + w + '»' + text.slice(at + w.length, at + w.length + 40);
}

export function ctxSense(word: string, text: string, at: number): [string, string] | null {
  const k = word.toLowerCase().replace(/’/g, "'");
  const rules = BOOK_CTX[k];
  if (!rules) return null;
  const win = ctxOf(text, at, word);
  const hit = rules.find((r) => r.re.test(win));
  return hit ? [hit.uk, hit.ru] : null;
}
