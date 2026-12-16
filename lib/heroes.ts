// Герої Murly: у кожного своя збірка історій, читати по черзі
import type { T } from './i18n';
import { BOOKS, type Book } from './books';

export type Hero = { id: string; prefix: string; name: T; who: T; story: T; level: string; age: string; color: string; img: string };

export const HEROES: Hero[] = [
  {
    id: 'biscuit', prefix: 'biscuit-', img: '/books/biscuit-1.webp', color: '#FFE08A', level: 'A1-A2', age: '6-99',
    name: { uk: 'Кіт Бісквітик', ru: 'Кот Бисквитик', en: 'Biscuit the cat' },
    who: { uk: 'Рудий кіт, який любить поїсти і щоразу щось утне, поки Емми немає вдома.', ru: 'Рыжий кот, который любит поесть и каждый раз что-то вытворяет, пока Эммы нет дома.', en: 'A big orange cat who loves food and gets into trouble whenever Emma is out.' },
    story: { uk: 'Пригоди Бісквітика', ru: 'Приключения Бисквитика', en: 'The adventures of Biscuit' },
  },
  {
    id: 'mo', prefix: 'mo-', img: '/books/mo-4.webp', color: '#CDEBC0', level: 'A1', age: '6-9',
    name: { uk: 'Лінивець Мо', ru: 'Ленивец Мо', en: 'Mo the sloth' },
    who: { uk: 'Найповільніший і найдобріший лінивець у лісі. Скрізь запізнюється, але завжди доходить.', ru: 'Самый медленный и самый добрый ленивец в лесу. Везде опаздывает, но всегда доходит.', en: 'The slowest and kindest sloth in the forest. Always late, but always gets there.' },
    story: { uk: 'Повільні історії Мо', ru: 'Медленные истории Мо', en: 'Mo’s slow stories' },
  },
  {
    id: 'pepper', prefix: 'pepper-', img: '/books/pepper-2.webp', color: '#F4C0D1', level: 'A2-B1', age: '11-15',
    name: { uk: 'Собака-детектив Пеппер', ru: 'Собака-детектив Пеппер', en: 'Pepper the detective dog' },
    who: { uk: 'Маленька собака з великим носом. Разом з Лео розплутує загадки в містечку біля моря. Спробуй розгадати раніше!', ru: 'Маленькая собака с большим носом. Вместе с Лео распутывает загадки в городке у моря. Попробуй разгадать раньше!', en: 'A small dog with a big nose who solves mysteries with Leo in a town by the sea. Can you solve them first?' },
    story: { uk: 'Справи Пеппер', ru: 'Дела Пеппер', en: 'The Pepper files' },
  },
  {
    id: 'gigi', prefix: 'gigi-', img: '/books/gigi-1.webp', color: '#B9DBE9', level: 'A2-B1', age: '13-99',
    name: { uk: 'Бабуся Джиджі', ru: 'Бабушка Джиджи', en: 'Grandma Gigi' },
    who: { uk: 'Їй 74, у неї фіолетове волосся, скейт і два мільйони переглядів. Для підлітків і дорослих.', ru: 'Ей 74, у неё фиолетовые волосы, скейт и два миллиона просмотров. Для подростков и взрослых.', en: 'She is 74, with purple hair, a skateboard and two million views. For teens and adults.' },
    story: { uk: 'Бабуся Джиджі відривається', ru: 'Бабушка Джиджи отрывается', en: 'Grandma Gigi goes wild' },
  },
  {
    id: 'penny', prefix: 'penny-', img: '/books/penny-1.webp', color: '#C9E4F5', level: 'A1', age: '6-9',
    name: { uk: 'Пінгвінка Пенні', ru: 'Пингвинка Пенни', en: 'Penny the penguin' },
    who: { uk: 'Маленька пінгвінка з міського зоопарку. У місті спекотно, а їй хочеться льоду, снігу й пригод.', ru: 'Маленькая пингвинка из городского зоопарка. В городе жарко, а ей хочется льда, снега и приключений.', en: 'A little penguin from the city zoo. The city is hot, and she wants ice, snow and adventures.' },
    story: { uk: 'Пенні в місті', ru: 'Пенни в городе', en: 'Penny in the city' },
  },
  {
    id: 'bolt', prefix: 'bolt-', img: '/books/bolt-1.webp', color: '#FFD9B8', level: 'A2-B1', age: '10-15',
    name: { uk: 'Робот Болт', ru: 'Робот Болт', en: 'Bolt the robot' },
    who: { uk: 'Домашній робот, який розуміє все буквально. Кожна історія вчить кількох англійських ідіом.', ru: 'Домашний робот, который понимает всё буквально. Каждая история учит нескольким английским идиомам.', en: 'A home robot who takes every word literally. Each story teaches a few English idioms.' },
    story: { uk: 'Болт і ідіоми', ru: 'Болт и идиомы', en: 'Bolt and the idioms' },
  },
  {
    id: 'jake', prefix: 'jake-', img: '/books/jake-1.webp', color: '#D5CCF5', level: 'B1-B2', age: '14-99',
    name: { uk: 'Джейк і повідомлення з завтра', ru: 'Джейк и сообщения из завтра', en: 'Jake and the messages from tomorrow' },
    who: { uk: 'Джейку 15, і на його старий телефон приходять повідомлення із завтрашнього дня. Для підлітків: майбутній час і умовні речення.', ru: 'Джейку 15, и на его старый телефон приходят сообщения из завтрашнего дня. Для подростков: будущее время и условные предложения.', en: 'Jake is 15, and his old phone gets messages from tomorrow. For teens: future forms and conditionals.' },
    story: { uk: 'Повідомлення з завтра', ru: 'Сообщения из завтра', en: 'Messages from tomorrow' },
  },
  {
    id: 'clara', prefix: 'clara-', img: '/books/clara-2.webp', color: '#F2D3B8', level: 'B2-C1', age: '18-99',
    name: { uk: 'Клара починає спочатку', ru: 'Клара начинает сначала', en: 'Clara starts over' },
    who: { uk: 'Кларі 34. Вона кидає офіс у Лондоні й іде працювати в маленьку пекарню. Для дорослих: фразові дієслова, сталі вирази, ідіоми.', ru: 'Кларе 34. Она бросает офис в Лондоне и идёт работать в маленькую пекарню. Для взрослых: фразовые глаголы, устойчивые выражения, идиомы.', en: 'Clara is 34. She quits her London office job and starts working at a small bakery. For adults: phrasal verbs, collocations, idioms.' },
    story: { uk: 'Клара починає спочатку', ru: 'Клара начинает сначала', en: 'Clara starts over' },
  },
];

export const heroById = (id: string) => HEROES.find((h) => h.id === id);
export const heroOf = (bookId: string) => HEROES.find((h) => bookId.startsWith(h.prefix));
export const booksOf = (h: Hero): Book[] => BOOKS.filter((b) => b.id.startsWith(h.prefix));
