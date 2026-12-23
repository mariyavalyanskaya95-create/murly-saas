// Куди веде другий QR у PDF: сторінка сайту з іграми й завданнями на ту саму тему
import type { L2 } from './types';

type Play = { path: string; label: L2 };
const P = (path: string, uk: string, ru: string): Play => ({ path, label: { uk, ru } });

export const PLAY: Record<string, Play> = {
  'nmt-plan-8w': P('/nmt/mock', 'Пробні НМТ з розбором кожної відповіді', 'Пробные НМТ с разбором каждого ответа'),
  'nmt-strategies': P('/sheet/nmt-strategies/games', 'Ігри зі слів і завдань цього чек-листа', 'Игры из слов и заданий этого чек-листа'),
  'nmt-phrases': P('/sheet/nmt-phrases/games', 'Ці ж фрази в іграх: квіз, пари, картки', 'Эти же фразы в играх: квиз, пары, карточки'),
  'words-100': P('/bonus/100-words', '100 слів НМТ в іграх: квіз, пари, картки', '100 слов НМТ в играх: квиз, пары, карточки'),
  'words-100-test': P('/bonus/100-words', '100 слів НМТ в іграх: квіз, пари, картки', '100 слов НМТ в играх: квиз, пары, карточки'),
  'verbs-30-plan': P('/bonus/verbs-30', 'Дієслова за 30 днів: ігри на кожен день', 'Глаголы за 30 дней: игры на каждый день'),
  'verbs-30-cards': P('/irregular-verbs/games', 'Ігри з неправильними дієсловами', 'Игры с неправильными глаголами'),
  'grammar-a1b1': P('/sheet/grammar-a1b1/games', 'Кожна тема в іграх: обери, перевір, повтори', 'Каждая тема в играх: выбери, проверь, повтори'),
  'grammar-easy': P('/sheet/grammar-easy/games', 'Усі 10 правил у швидких іграх', 'Все 10 правил в быстрых играх'),
  'tenses-cheatsheet': P('/sheet/tenses-cheatsheet/games', 'Впізнай час: ігри з 12 часами', 'Узнай время: игры с 12 временами'),
  'phrasal-verbs-60': P('/sheet/phrasal-verbs-60/games', '100 дієслів в іграх: квіз, пари, анаграми, кросворд', '100 глаголов в играх: квиз, пары, анаграммы, кроссворд'),
  'nmt-phrasal': P('/sheet/nmt-phrasal/games', '50 дієслів в іграх: квіз, пари, картки, тексти', '50 глаголов в играх: квиз, пары, карточки, тексты'),
  'do-make': P('/sheet/do-make/games', 'Do чи make: швидка гра на всі 65 фраз', 'Do или make: быстрая игра на все 65 фраз'),
  'idioms-50': P('/sheet/idioms-50/games', 'Ці ж ідіоми в іграх: квіз, пари, на слух', 'Эти же идиомы в играх: квиз, пары, на слух'),
  'slang-uk': P('/sheet/slang-uk/games', 'Британський сленг в іграх: квіз, пари, на слух', 'Британский сленг в играх: квиз, пары, на слух'),
  'slang-us': P('/sheet/slang-us/games', 'Американський сленг в іграх: квіз, пари, на слух', 'Американский сленг в играх: квиз, пары, на слух'),
  'writing-templates': P('/sheet/writing-templates/games', 'Слова-зв’язки і сильні слова в іграх', 'Слова-связки и сильные слова в играх'),
  'kids-speaking-cards': P('/sheet/kids-speaking-cards/games', 'Ці ж теми в коротких іграх', 'Эти же темы в коротких играх'),
  'kids-games-print': P('/sheet/kids-games-print/games', 'Слова з бінго в іграх: квіз, пари, анаграми', 'Слова из бинго в играх: квиз, пары, анаграммы'),
  'xmas-lesson-pack': P('/sheet/xmas-lesson-pack/games', 'Святкові слова в іграх: квіз, пари, кросворд', 'Праздничные слова в играх: квиз, пары, кроссворд'),
  'speaking-club-10': P('/sheet/speaking-club-10/games', 'Лексика всіх 10 занять в іграх', 'Лексика всех 10 занятий в играх'),
  'speaking-club-cards': P('/sheet/speaking-club-10/games', 'Лексика занять в іграх', 'Лексика занятий в играх'),
  'first-lesson': P('/level-test', 'Тест на рівень для першого уроку', 'Тест на уровень для первого урока'),
};

// повна адреса з мітками, щоб в аналітиці було видно переходи з PDF
export const playUrl = (doc: string, lang: 'uk' | 'ru', token?: string) => {
  const p = PLAY[doc]; if (!p) return null;
  const sep = p.path.includes('?') ? '&' : '?';
  return `https://murly.com.ua${p.path}${sep}${token && p.path.startsWith('/sheet/') ? `t=${encodeURIComponent(token)}&` : ''}${lang === 'ru' || p.path.startsWith('/sheet/') ? `lang=${lang}&` : ''}utm_source=pdf&utm_medium=qr&utm_campaign=${doc}`;
};

// Сторінки відпрацювання, які відкриті для пошуку: по одній на тему, без дублів із /bonus та /irregular-verbs
export const PUBLIC_GAMES = ['phrasal-verbs-60', 'nmt-phrasal', 'nmt-phrases', 'nmt-strategies', 'idioms-50', 'slang-uk', 'slang-us', 'do-make', 'tenses-cheatsheet', 'grammar-a1b1', 'grammar-easy', 'writing-templates', 'kids-games-print', 'speaking-club-10'];
