// Смішні шпаргалки з котиками: 12 часів, слова-конструктори, A1 проти C1.
// Фото котиків з Unsplash (Unsplash License, можна в комерції, вантажимо з їхнього CDN)
import type { T } from './i18n';

export const cat = (id: string, w = 520) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${w}&q=70`;

export type Tense = { name: string; sense: T; formula: string; en: string; tr: T; joke: T; photo: string; link?: string };

export const TENSES: Tense[] = [
  { name: 'Present Simple', sense: { uk: 'Факт або звичка. Так є завжди.', ru: 'Факт или привычка. Так всегда.', en: 'A fact or a habit. Always true.' }, formula: 'V / V+s',
    en: 'My cat sleeps 16 hours a day.', tr: { uk: 'Мій кіт спить 16 годин на день.', ru: 'Мой кот спит 16 часов в день.', en: '' },
    joke: { uk: 'Це не лінь. Це розклад.', ru: 'Это не лень. Это расписание.', en: 'Not lazy. Scheduled.' }, photo: '1548802673-380ab8ebc7b7', link: '/grammar/present-simple' },
  { name: 'Present Continuous', sense: { uk: 'Відбувається прямо зараз.', ru: 'Происходит прямо сейчас.', en: 'Happening right now.' }, formula: 'am / is / are + V-ing',
    en: 'The cat is lying on my laptop.', tr: { uk: 'Кіт лежить на моєму ноутбуці.', ru: 'Кот лежит на моём ноутбуке.', en: '' },
    joke: { uk: 'Робочий день офіційно закінчено.', ru: 'Рабочий день официально окончен.', en: 'The workday is officially over.' }, photo: '1514888286974-6c03e2ca1dba', link: '/grammar/present-continuous' },
  { name: 'Present Perfect', sense: { uk: 'Вже сталося, і результат видно зараз.', ru: 'Уже случилось, и результат виден сейчас.', en: 'Already happened, the result is visible now.' }, formula: 'have / has + V3',
    en: 'The cat has eaten my breakfast.', tr: { uk: 'Кіт з’їв мій сніданок.', ru: 'Кот съел мой завтрак.', en: '' },
    joke: { uk: 'Сніданку немає. Свідків теж.', ru: 'Завтрака нет. Свидетелей тоже.', en: 'No breakfast. No witnesses.' }, photo: '1594318142972-1e2ea7487a3e', link: '/grammar/present-perfect' },
  { name: 'Present Perfect Continuous', sense: { uk: 'Почалося давно і досі триває.', ru: 'Началось давно и до сих пор длится.', en: 'Started a while ago and still going.' }, formula: 'have / has been + V-ing',
    en: 'He has been staring at the wall for an hour.', tr: { uk: 'Він дивиться в стіну вже годину.', ru: 'Он смотрит в стену уже час.', en: '' },
    joke: { uk: 'Там щось є. Ти просто не бачиш.', ru: 'Там что-то есть. Ты просто не видишь.', en: 'Something is there. You just can’t see it.' }, photo: '1638947693941-669835e07b4c' },
  { name: 'Past Simple', sense: { uk: 'Сталося в минулому і закінчилося.', ru: 'Случилось в прошлом и закончилось.', en: 'Happened in the past and finished.' }, formula: 'V2 / V-ed',
    en: 'Yesterday the cat knocked my cup off the table.', tr: { uk: 'Учора кіт скинув мою чашку зі столу.', ru: 'Вчера кот скинул мою чашку со стола.', en: '' },
    joke: { uk: 'Дивився в очі. Не шкодує.', ru: 'Смотрел в глаза. Не жалеет.', en: 'Eye contact. Zero regrets.' }, photo: '1761789863383-25219c2618ee', link: '/grammar/past-simple' },
  { name: 'Past Continuous', sense: { uk: 'Тривало в якийсь момент у минулому.', ru: 'Длилось в какой-то момент в прошлом.', en: 'Was in progress at a moment in the past.' }, formula: 'was / were + V-ing',
    en: 'I was sleeping when the cat started singing.', tr: { uk: 'Я спала, коли кіт почав співати.', ru: 'Я спала, когда кот начал петь.', en: '' },
    joke: { uk: 'Концерт о 4:00. Квитки не продавались.', ru: 'Концерт в 4:00. Билеты не продавались.', en: 'A 4 a.m. concert. No tickets sold.' }, photo: '1757971979463-ca54b4f01dd6', link: '/grammar/past-continuous' },
  { name: 'Past Perfect', sense: { uk: 'Сталося раніше за іншу дію в минулому.', ru: 'Случилось раньше другого действия в прошлом.', en: 'Happened before another past action.' }, formula: 'had + V3',
    en: 'When I came home, the cat had already opened the fridge.', tr: { uk: 'Коли я прийшла, кіт уже відчинив холодильник.', ru: 'Когда я пришла, кот уже открыл холодильник.', en: '' },
    joke: { uk: 'Холодильник був зачинений. Колись.', ru: 'Холодильник был закрыт. Когда-то.', en: 'The fridge was closed. Once.' }, photo: '1606425271492-57c2d77cb3fe' },
  { name: 'Past Perfect Continuous', sense: { uk: 'Тривало якийсь час до моменту в минулому.', ru: 'Длилось какое-то время до момента в прошлом.', en: 'Lasted for a while up to a past moment.' }, formula: 'had been + V-ing',
    en: 'He had been waiting by the bowl for two hours before I woke up.', tr: { uk: 'Він чекав біля миски дві години, поки я не прокинулась.', ru: 'Он ждал у миски два часа, пока я не проснулась.', en: '' },
    joke: { uk: 'Мовчки. З докором.', ru: 'Молча. С укором.', en: 'Silently. Judging.' }, photo: '1615674720854-12ccbf2001b8' },
  { name: 'Future Simple', sense: { uk: 'Рішення, обіцянка або прогноз.', ru: 'Решение, обещание или прогноз.', en: 'A decision, a promise or a prediction.' }, formula: 'will + V',
    en: 'I will never let him on the bed again.', tr: { uk: 'Я більше ніколи не пущу його на ліжко.', ru: 'Я больше никогда не пущу его на кровать.', en: '' },
    joke: { uk: 'Спойлер: пустиш. Сьогодні ж.', ru: 'Спойлер: пустишь. Сегодня же.', en: 'Spoiler: you will. Tonight.' }, photo: '1541781774459-bb2af2f05b55', link: '/grammar/future-forms' },
  { name: 'Future Continuous', sense: { uk: 'Буде в процесі в певний момент у майбутньому.', ru: 'Будет в процессе в определённый момент в будущем.', en: 'Will be in progress at a future moment.' }, formula: 'will be + V-ing',
    en: 'At 9 tomorrow the cat will be sitting in your bag.', tr: { uk: 'Завтра о 9 кіт сидітиме у твоїй сумці.', ru: 'Завтра в 9 кот будет сидеть в твоей сумке.', en: '' },
    joke: { uk: 'Саме тоді, коли ти запізнюєшся.', ru: 'Именно тогда, когда ты опаздываешь.', en: 'Exactly when you’re running late.' }, photo: '1692382496182-05f3984391fc' },
  { name: 'Future Perfect', sense: { uk: 'Буде зроблено до певного моменту.', ru: 'Будет сделано к определённому моменту.', en: 'Will be done by a certain moment.' }, formula: 'will have + V3',
    en: 'By the time you get home, he will have eaten all the plants.', tr: { uk: 'Поки ти прийдеш, він уже з’їсть усі вазони.', ru: 'Пока ты придёшь, он уже съест все цветы.', en: '' },
    joke: { uk: 'Ботанік. Самоучка.', ru: 'Ботаник. Самоучка.', en: 'A self-taught botanist.' }, photo: '1766213768684-f5c8f6cd782b' },
  { name: 'Future Perfect Continuous', sense: { uk: 'Триватиме вже якийсь час до моменту в майбутньому.', ru: 'Будет длиться уже какое-то время к моменту в будущем.', en: 'Will have been going on for a while by a future moment.' }, formula: 'will have been + V-ing',
    en: 'In March we will have been living with this cat for five years.', tr: { uk: 'У березні ми житимемо з цим котом уже п’ять років.', ru: 'В марте мы будем жить с этим котом уже пять лет.', en: '' },
    joke: { uk: 'Він досі вважає, що це його квартира.', ru: 'Он до сих пор считает, что это его квартира.', en: 'He still thinks it’s his flat.' }, photo: '1782481091163-ace8ae21ede8' },
];

export type Compound = { a: string; b: string; word: string; ta: T; tb: T; tw: T };
export const COMPOUNDS: Compound[] = [
  { a: 'butter', b: 'fly', word: 'butterfly', ta: { uk: 'масло', ru: 'масло', en: '' }, tb: { uk: 'муха', ru: 'муха', en: '' }, tw: { uk: 'метелик', ru: 'бабочка', en: '' } },
  { a: 'pine', b: 'apple', word: 'pineapple', ta: { uk: 'сосна', ru: 'сосна', en: '' }, tb: { uk: 'яблуко', ru: 'яблоко', en: '' }, tw: { uk: 'ананас', ru: 'ананас', en: '' } },
  { a: 'lady', b: 'bug', word: 'ladybug', ta: { uk: 'пані', ru: 'дама', en: '' }, tb: { uk: 'жук', ru: 'жук', en: '' }, tw: { uk: 'сонечко', ru: 'божья коровка', en: '' } },
  { a: 'jelly', b: 'fish', word: 'jellyfish', ta: { uk: 'желе', ru: 'желе', en: '' }, tb: { uk: 'риба', ru: 'рыба', en: '' }, tw: { uk: 'медуза', ru: 'медуза', en: '' } },
  { a: 'hot', b: 'dog', word: 'hot dog', ta: { uk: 'гарячий', ru: 'горячий', en: '' }, tb: { uk: 'пес', ru: 'пёс', en: '' }, tw: { uk: 'хот-дог', ru: 'хот-дог', en: '' } },
  { a: 'cup', b: 'board', word: 'cupboard', ta: { uk: 'чашка', ru: 'чашка', en: '' }, tb: { uk: 'дошка', ru: 'доска', en: '' }, tw: { uk: 'шафа для посуду', ru: 'шкаф для посуды', en: '' } },
  { a: 'honey', b: 'moon', word: 'honeymoon', ta: { uk: 'мед', ru: 'мёд', en: '' }, tb: { uk: 'місяць', ru: 'луна', en: '' }, tw: { uk: 'медовий місяць', ru: 'медовый месяц', en: '' } },
  { a: 'rain', b: 'bow', word: 'rainbow', ta: { uk: 'дощ', ru: 'дождь', en: '' }, tb: { uk: 'дуга, бант', ru: 'дуга, бант', en: '' }, tw: { uk: 'веселка', ru: 'радуга', en: '' } },
  { a: 'star', b: 'fish', word: 'starfish', ta: { uk: 'зірка', ru: 'звезда', en: '' }, tb: { uk: 'риба', ru: 'рыба', en: '' }, tw: { uk: 'морська зірка', ru: 'морская звезда', en: '' } },
  { a: 'pop', b: 'corn', word: 'popcorn', ta: { uk: 'бах!', ru: 'бах!', en: '' }, tb: { uk: 'кукурудза', ru: 'кукуруза', en: '' }, tw: { uk: 'попкорн', ru: 'попкорн', en: '' } },
  { a: 'snow', b: 'man', word: 'snowman', ta: { uk: 'сніг', ru: 'снег', en: '' }, tb: { uk: 'чоловік', ru: 'мужчина', en: '' }, tw: { uk: 'сніговик', ru: 'снеговик', en: '' } },
  { a: 'eye', b: 'brow', word: 'eyebrow', ta: { uk: 'око', ru: 'глаз', en: '' }, tb: { uk: 'чоло', ru: 'лоб', en: '' }, tw: { uk: 'брова', ru: 'бровь', en: '' } },
  { a: 'tooth', b: 'brush', word: 'toothbrush', ta: { uk: 'зуб', ru: 'зуб', en: '' }, tb: { uk: 'щітка', ru: 'щётка', en: '' }, tw: { uk: 'зубна щітка', ru: 'зубная щётка', en: '' } },
  { a: 'door', b: 'bell', word: 'doorbell', ta: { uk: 'двері', ru: 'дверь', en: '' }, tb: { uk: 'дзвоник', ru: 'колокольчик', en: '' }, tw: { uk: 'дверний дзвінок', ru: 'дверной звонок', en: '' } },
  { a: 'week', b: 'end', word: 'weekend', ta: { uk: 'тиждень', ru: 'неделя', en: '' }, tb: { uk: 'кінець', ru: 'конец', en: '' }, tw: { uk: 'вихідні', ru: 'выходные', en: '' } },
  { a: 'water', b: 'melon', word: 'watermelon', ta: { uk: 'вода', ru: 'вода', en: '' }, tb: { uk: 'диня', ru: 'дыня', en: '' }, tw: { uk: 'кавун', ru: 'арбуз', en: '' } },
];

export type Level = { a1: string; c1: string; sense: T; ex: string; low: string; high: string };
// low: «простий» котик, high: «C1» котик з характером
export const LEVELS_UP: Level[] = [
  { a1: 'very hungry', c1: 'starving', sense: { uk: 'дуже голодний', ru: 'очень голодный', en: 'very hungry' }, ex: 'I’m starving, is there any pizza left?', low: '1550414485-9f22b971dbf0', high: '1606225457115-9b0de873c5db' },
  { a1: 'very good', c1: 'brilliant', sense: { uk: 'чудовий', ru: 'отличный', en: 'very good' }, ex: 'That was a brilliant idea!', low: '1561948955-570b270e7c36', high: '1533738363-b7f9aef128ce' },
  { a1: 'I don’t know', c1: 'No idea / Beats me', sense: { uk: 'гадки не маю', ru: 'понятия не имею', en: 'I don’t know' }, ex: 'Where are my keys? Beats me.', low: '1594318142972-1e2ea7487a3e', high: '1655633466587-96d59f794d0f' },
  { a1: 'very cold', c1: 'freezing', sense: { uk: 'дуже холодно', ru: 'очень холодно', en: 'very cold' }, ex: 'It’s freezing outside, take a hat.', low: '1541781774459-bb2af2f05b55', high: '1494256997604-768d1f608cac' },
  { a1: 'very angry', c1: 'furious', sense: { uk: 'розлючений', ru: 'в ярости', en: 'very angry' }, ex: 'She was furious about the broken vase.', low: '1615674720854-12ccbf2001b8', high: '1761789863383-25219c2618ee' },
  { a1: 'very happy', c1: 'over the moon', sense: { uk: 'на сьомому небі', ru: 'на седьмом небе', en: 'very happy' }, ex: 'He was over the moon with his new bike.', low: '1561948955-570b270e7c36', high: '1543852786-1cf6624b9987' },
  { a1: 'I think', c1: 'I reckon', sense: { uk: 'я гадаю', ru: 'я думаю, по-моему', en: 'I think' }, ex: 'I reckon it’s going to rain.', low: '1638947693941-669835e07b4c', high: '1782481091163-ace8ae21ede8' },
  { a1: 'it’s easy', c1: 'it’s a piece of cake', sense: { uk: 'це простіше простого', ru: 'проще простого', en: 'it’s easy' }, ex: 'The test? A piece of cake.', low: '1550414485-9f22b971dbf0', high: '1533738363-b7f9aef128ce' },
  { a1: 'very small', c1: 'tiny', sense: { uk: 'крихітний', ru: 'крошечный', en: 'very small' }, ex: 'Look at this tiny kitten!', low: '1692382496182-05f3984391fc', high: '1606225457115-9b0de873c5db' },
  { a1: 'very bad', c1: 'awful', sense: { uk: 'жахливий', ru: 'ужасный', en: 'very bad' }, ex: 'The weather was awful all week.', low: '1757971979463-ca54b4f01dd6', high: '1655633466587-96d59f794d0f' },
  { a1: 'very funny', c1: 'hilarious', sense: { uk: 'дуже смішний', ru: 'уморительный', en: 'very funny' }, ex: 'That video was hilarious!', low: '1594318142972-1e2ea7487a3e', high: '1543852786-1cf6624b9987' },
  { a1: 'very interesting', c1: 'fascinating', sense: { uk: 'захопливий', ru: 'захватывающий', en: 'very interesting' }, ex: 'What a fascinating story!', low: '1638947693941-669835e07b4c', high: '1494256997604-768d1f608cac' },
];
