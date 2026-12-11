// Авторські уроки Murly: одна сторінка з пультом учителя (public/game-lessons/<id>.html), зроблені для живих уроків
import type { T } from './i18n';
import type { Age } from './lesson';

export type AuthorLesson = { id: string; title: string; level: string; age: Age; photo: string; focus: string[]; about: T };

export const AUTHOR_LESSONS: AuthorLesson[] = [
  { id: 'nmt-words-present-perfect', title: 'NMT words + Present Perfect', level: 'B1', age: 'teens', photo: '1509062522246-3755977927d7', focus: ['НМТ', 'Grammar', 'Vocabulary'],
    about: { uk: '20 ключових слів НМТ, Present Perfect, 24 неправильні дієслова, читання як на НМТ', ru: '20 ключевых слов НМТ, Present Perfect, 24 неправильных глагола, чтение как на НМТ', en: '20 key NMT words, Present Perfect, 24 irregular verbs, NMT-style reading' } },
  { id: 'snow-day-past-simple', title: 'Snow day: Past Simple', level: 'A2', age: 'teens', photo: '1414541944151-2f3ec1cfd87d', focus: ['Grammar', 'Reading', 'Speaking'],
    about: { uk: 'Зимові слова, Past Simple, заперечення і питання, гра «Дві правди й одна брехня»', ru: 'Зимние слова, Past Simple, отрицания и вопросы, игра «Две правды и одна ложь»', en: 'Winter words, Past Simple, negatives and questions, Two truths and a lie' } },
  { id: 'party-countdown-ppc', title: 'Party countdown', level: 'B1', age: 'teens', photo: '1492684223066-81342ee5ff30', focus: ['Grammar', 'Vocabulary', 'Speaking'],
    about: { uk: 'Present Perfect Continuous і 10 живих ідіом, читання і гра «Машина відмовок»', ru: 'Present Perfect Continuous и 10 живых идиом, чтение и игра «Машина отговорок»', en: 'Present Perfect Continuous and 10 everyday idioms, reading and an excuse game' } },
  { id: 'do-or-make', title: 'Do or make? Checklist', level: 'A2', age: 'teens', photo: '1528712306091-ed0763094c98', focus: ['Vocabulary', 'Grammar'],
    about: { uk: 'Одне правило, 60 фраз з do і make за групами, вправи, переклад, друк у PDF', ru: 'Одно правило, 60 фраз с do и make по группам, упражнения, перевод, печать в PDF', en: 'One rule, 60 do and make phrases in groups, practice, translation, printable' } },
];

export const authorPhoto = (l: AuthorLesson, w = 640) => `https://images.unsplash.com/photo-${l.photo}?auto=format&fit=crop&w=${w}&h=${Math.round(w * 0.5)}&q=70`;
