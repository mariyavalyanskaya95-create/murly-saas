// Набори з власною посадковою сторінкою: /shop/<id>. Коротка адреса для реклами й біо: next.config.js
type T = { uk: string; ru: string; en: string };
export type TryTask = { q: string; o: string[]; a: number; why: T };
export type Bundle = {
  h1: T; lead: T; nums: { n: string; t: T }[]; stack: string[]; pages: { k: string; t: T }[];
  tasks?: TryTask[]; more?: T; parts: string[]; bonus?: { id: string; t: T }; game: string; anchor: string; one: T; mid?: { id: string; t: T }; all: T;
};
const N = {
  mat: { uk: 'матеріалів', ru: 'материалов', en: 'materials' },
  tasks: { uk: 'завдань з ключами', ru: 'заданий с ключами', en: 'tasks with keys' }, cards: { uk: 'карток', ru: 'карточек', en: 'flashcards' },
};

// Короткі відео «папір, QR, гра»: public/video/<id>.mp4 і <id>.webp. Який ролик до якої сторінки
export const VIDEO: Record<string, 'nmt' | 'grammar' | 'idioms' | 'teachers'> = {
  'nmt-all': 'nmt', 'nmt-phrasal': 'nmt', 'nmt-start': 'nmt', 'grammar-all': 'grammar', 'grammar-a1b1': 'grammar', 'speak-all': 'idioms', 'idioms-50': 'idioms', 'teacher-all': 'teachers', 'kids-pack': 'teachers',
};

export const BUNDLES: Record<string, Bundle> = {
  'nmt-all': {
    h1: { uk: 'Усе для НМТ з англійської', ru: 'Всё для НМТ по английскому', en: 'Everything for the NMT in English' },
    lead: { uk: 'Один набір замість десятка вкладок: план на 8 тижнів, граматика, слова, фрази і вправи з ключами. Друкуєш PDF або тренуєшся з телефона.', ru: 'Один набор вместо десятка вкладок: план на 8 недель, грамматика, слова, фразы и упражнения с ключами. Печатаешь PDF или тренируешься с телефона.', en: 'One set instead of a dozen tabs: an 8-week plan, grammar, words, phrases and exercises with keys. Print the PDFs or practise on your phone.' },
    nums: [{ n: '9', t: N.mat }, { n: '850+', t: N.tasks }, { n: '300', t: N.cards }],
    stack: ['words', 'plan', 'phrasal'],
    pages: [
      { k: 'phrasal', t: { uk: '50 фразових дієслів', ru: '50 фразовых глаголов', en: '50 phrasal verbs' } },
      { k: 'plan', t: { uk: 'План на 8 тижнів', ru: 'План на 8 недель', en: '8-week plan' } },
      { k: 'strategy', t: { uk: 'Стратегії і слова-сигнали', ru: 'Стратегии и слова-сигналы', en: 'Strategies and signal words' } },
      { k: 'words', t: { uk: '100 важливих слів', ru: '100 важных слов', en: '100 key words' } },
      { k: 'tenses', t: { uk: '12 часів', ru: '12 времён', en: '12 tenses' } },
      { k: 'phrases', t: { uk: '40 фраз', ru: '40 фраз', en: '40 phrases' } },
    ],
    tasks: [
      { q: 'The students ___ an experiment to test the idea.', o: ['dropped out of', 'carried out', 'kept up with', 'applied for'], a: 1, why: { uk: 'Carry out означає «проводити»: carry out an experiment, a survey, a study.', ru: 'Carry out значит «проводить»: carry out an experiment, a survey, a study.', en: 'Carry out means to do or conduct: carry out an experiment, a survey, a study.' } },
      { q: '___ the bad weather, the match went on.', o: ['Although', 'However', 'Despite', 'Because'], a: 2, why: { uk: 'Після despite йде іменник без дієслова: despite the weather.', ru: 'После despite идёт существительное без глагола: despite the weather.', en: 'Despite is followed by a noun, not a clause: despite the weather.' } },
      { q: 'I ___ in this city since 2020.', o: ['have lived', 'live', 'lived', 'am living'], a: 0, why: { uk: 'Since 2020: дія почалася в минулому і триває досі, тому Present Perfect.', ru: 'Since 2020: действие началось в прошлом и длится до сих пор, поэтому Present Perfect.', en: 'Since 2020: it started in the past and still continues, so Present Perfect.' } },
      { q: 'She is very interested ___ history.', o: ['about', 'on', 'for', 'in'], a: 3, why: { uk: 'Interested завжди з in. Такі пари вчи цілком.', ru: 'Interested всегда с in. Такие пары учи целиком.', en: 'Interested always takes in. Learn such pairs as one piece.' } },
    ],
    more: { uk: 'У наборі ще понад 850 завдань, до кожного є ключ.', ru: 'В наборе ещё больше 850 заданий, к каждому есть ключ.', en: 'The set has over 850 more tasks, each with a key.' },
    parts: ['nmt-checklist', 'nmt-phrases', 'nmt-phrasal', 'words-100', 'grammar-a1b1', 'tenses', 'verbs-30', 'phrasal-60', 'writing'],
    bonus: { id: 'writing', t: { uk: 'На НМТ окремого завдання на письмо немає, шаблони згодяться для школи', ru: 'На НМТ отдельного задания на письмо нет, шаблоны пригодятся для школы', en: 'The NMT has no writing task, the templates are for school' } },
    game: 'nmt-phrasal', anchor: 'nmt',
    one: { uk: 'Підтягнути одну тему: слова, часи або фразові дієслова', ru: 'Подтянуть одну тему: слова, времена или фразовые глаголы', en: 'Fix one topic: words, tenses or phrasal verbs' },
    mid: { id: 'nmt-start', t: { uk: 'План, стратегії, 100 слів і неправильні дієслова', ru: 'План, стратегии, 100 слов и неправильные глаголы', en: 'Plan, strategies, 100 words and irregular verbs' } },
    all: { uk: 'Усі 9 матеріалів і закриті пробні НМТ: ще граматика, часи, фрази і фразові дієслова', ru: 'Все 9 материалов и закрытые пробные НМТ: ещё грамматика, времена, фразы и фразовые глаголы', en: 'All 9 materials and the closed mock tests: plus grammar, tenses, phrases and phrasal verbs' },
  },
  'grammar-all': {
    h1: { uk: 'Уся граматика англійської в одному наборі', ru: 'Вся грамматика английского в одном наборе', en: 'All English grammar in one set' },
    lead: { uk: 'Почни з 10 головних правил, далі йди за темами від A1 до B1. Після кожного правила одразу вправи з ключами.', ru: 'Начни с 10 главных правил, дальше иди по темам от A1 до B1. После каждого правила сразу упражнения с ключами.', en: 'Start with 10 key rules, then go topic by topic from A1 to B1. Every rule comes with exercises and keys.' },
    nums: [{ n: '16', t: { uk: 'тем A1-B1', ru: 'тем A1-B1', en: 'A1-B1 topics' } }, { n: '420+', t: N.tasks }, { n: '150', t: { uk: 'карток з дієсловами', ru: 'карточек с глаголами', en: 'verb cards' } }],
    stack: ['tenses', 'verbcards', 'grammar'],
    pages: [
      { k: 'grammar', t: { uk: 'Тема з вправами', ru: 'Тема с упражнениями', en: 'A topic with exercises' } },
      { k: 'easy', t: { uk: '10 головних правил', ru: '10 главных правил', en: '10 key rules' } },
      { k: 'tenses', t: { uk: 'Таблиця часів', ru: 'Таблица времён', en: 'Tenses chart' } },
      { k: 'verbcards', t: { uk: 'Картки з дієсловами', ru: 'Карточки с глаголами', en: 'Verb cards' } },
    ],
    tasks: [
      { q: 'Look! The baby ___.', o: ['sleeps', 'sleep', 'is sleeping', 'slept'], a: 2, why: { uk: 'Look! підказує, що дія відбувається зараз: is + sleeping.', ru: 'Look! подсказывает, что действие происходит сейчас: is + sleeping.', en: 'Look! tells us it is happening now: is + sleeping.' } },
      { q: 'If I ___ time, I would help you.', o: ['have', 'had', 'will have', 'would have'], a: 1, why: { uk: 'У другій частині would, отже після if ставимо минулу форму: had.', ru: 'Во второй части would, значит после if ставим прошедшую форму: had.', en: 'The other part has would, so after if we use the past form: had.' } },
      { q: 'This bridge ___ in 1950.', o: ['was built', 'built', 'is built', 'has built'], a: 0, why: { uk: 'Міст не будував, його збудували: пасив у минулому, was + V3.', ru: 'Мост не строил, его построили: пассив в прошлом, was + V3.', en: 'The bridge did not build, someone built it: past passive, was + V3.' } },
      { q: 'She has ___ a letter to her friend.', o: ['wrote', 'write', 'writing', 'written'], a: 3, why: { uk: 'Після has потрібна третя форма: write, wrote, written.', ru: 'После has нужна третья форма: write, wrote, written.', en: 'After has we need the third form: write, wrote, written.' } },
    ],
    more: { uk: 'У наборі ще понад 420 завдань, до кожного є ключ.', ru: 'В наборе ещё больше 420 заданий, к каждому есть ключ.', en: 'The set has over 420 more tasks, each with a key.' },
    parts: ['grammar-easy', 'grammar-a1b1', 'tenses', 'verbs-30'],
    game: 'grammar-a1b1', anchor: 'english',
    one: { uk: 'Тільки часи або тільки неправильні дієслова', ru: 'Только времена или только неправильные глаголы', en: 'Just the tenses or just irregular verbs' },
    all: { uk: 'Усі 4 матеріали: правила, теми A1-B1, часи і дієслова', ru: 'Все 4 материала: правила, темы A1-B1, времена и глаголы', en: 'All 4 materials: rules, A1-B1 topics, tenses and verbs' },
  },
  'speak-all': {
    h1: { uk: 'Жива англійська: як говорять насправді', ru: 'Живой английский: как говорят на самом деле', en: 'Real-life English: how people actually talk' },
    lead: { uk: 'Фразові дієслова, ідіоми, сленг і do чи make. Те, що чуєш у серіалах, з перекладом і прикладами.', ru: 'Фразовые глаголы, идиомы, сленг и do или make. То, что слышишь в сериалах, с переводом и примерами.', en: 'Phrasal verbs, idioms, slang and do or make. What you hear in TV series, with translations and examples.' },
    nums: [{ n: '100', t: { uk: 'фразових дієслів', ru: 'фразовых глаголов', en: 'phrasal verbs' } }, { n: '70', t: { uk: 'ідіом', ru: 'идиом', en: 'idioms' } }, { n: '330+', t: N.tasks }],
    stack: ['domake', 'slang', 'phrasal100'],
    pages: [
      { k: 'phrasal100', t: { uk: 'Фразові дієслова за темами', ru: 'Фразовые глаголы по темам', en: 'Phrasal verbs by topic' } },
      { k: 'idioms', t: { uk: 'Ідіоми з прикладами', ru: 'Идиомы с примерами', en: 'Idioms with examples' } },
      { k: 'slang', t: { uk: 'Британський сленг', ru: 'Британский сленг', en: 'British slang' } },
      { k: 'slangus', t: { uk: 'Американський сленг', ru: 'Американский сленг', en: 'American slang' } },
      { k: 'domake', t: { uk: 'Do чи make', ru: 'Do или make', en: 'Do or make' } },
    ],
    tasks: [
      { q: '“It’s a piece of cake” means it is ___.', o: ['very tasty', 'too expensive', 'very easy', 'a bit late'], a: 2, why: { uk: 'A piece of cake: дуже легко, раз плюнути.', ru: 'A piece of cake: очень легко, раз плюнуть.', en: 'A piece of cake is something very easy.' } },
      { q: 'Can you ___ the music? It’s too loud.', o: ['turn down', 'turn up', 'put on', 'look for'], a: 0, why: { uk: 'Turn down: зробити тихіше. Turn up: зробити гучніше.', ru: 'Turn down: сделать тише. Turn up: сделать громче.', en: 'Turn down is to make quieter, turn up is to make louder.' } },
      { q: 'I always ___ the dishes after dinner.', o: ['make', 'do', 'have', 'take'], a: 1, why: { uk: 'Хатні справи зазвичай із do: do the dishes, do the laundry.', ru: 'Домашние дела обычно с do: do the dishes, do the laundry.', en: 'Housework usually takes do: do the dishes, do the laundry.' } },
      { q: 'A British friend says: “I’m knackered.” He is ___.', o: ['very hungry', 'very happy', 'a little ill', 'very tired'], a: 3, why: { uk: 'Knackered: британський сленг, «без сил». З друзями можна, з учителем краще tired.', ru: 'Knackered: британский сленг, «без сил». С друзьями можно, с учителем лучше tired.', en: 'Knackered is British slang for exhausted. Fine with friends, use tired with a teacher.' } },
    ],
    more: { uk: 'У наборі ще понад 330 завдань, до кожного є ключ.', ru: 'В наборе ещё больше 330 заданий, к каждому есть ключ.', en: 'The set has over 330 more tasks, each with a key.' },
    parts: ['phrasal-60', 'idioms-50', 'slang', 'do-make'],
    game: 'idioms-50', anchor: 'english',
    one: { uk: 'Тільки ідіоми, сленг або do чи make', ru: 'Только идиомы, сленг или do или make', en: 'Just idioms, slang, or do or make' },
    all: { uk: 'Усі 4 матеріали разом, з картками й іграми', ru: 'Все 4 материала вместе, с карточками и играми', en: 'All 4 materials together, with cards and games' },
  },
  'teacher-all': {
    h1: { uk: 'Набір для вчителя англійської', ru: 'Набор для учителя английского', en: 'A set for English teachers' },
    lead: { uk: 'Перше знайомство з учнем, розмовний клуб і заняття з дітьми. Роздруковуєш і йдеш на урок.', ru: 'Первое знакомство с учеником, разговорный клуб и занятия с детьми. Распечатываешь и идёшь на урок.', en: 'Meeting a new student, a speaking club and lessons with kids. Print it and go teach.' },
    nums: [{ n: '11', t: { uk: 'занять на 60 хвилин', ru: 'занятий на 60 минут', en: '60-minute sessions' } }, { n: '170+', t: N.cards }, { n: '9', t: { uk: 'ігор для дітей', ru: 'игр для детей', en: 'games for kids' } }],
    stack: ['bingo', 'talkcards', 'lesson'],
    pages: [
      { k: 'lesson', t: { uk: 'Заняття Speaking club', ru: 'Занятие Speaking club', en: 'A Speaking club session' } },
      { k: 'talkcards', t: { uk: 'Картки з питаннями', ru: 'Карточки с вопросами', en: 'Question cards' } },
      { k: 'first', t: { uk: 'Усна перевірка рівня', ru: 'Устная проверка уровня', en: 'Oral level check' } },
      { k: 'kidscards', t: { uk: 'Картки для дітей', ru: 'Карточки для детей', en: 'Cards for kids' } },
      { k: 'bingo', t: { uk: 'Бінго', ru: 'Бинго', en: 'Bingo' } },
    ],
    parts: ['first-lesson', 'speaking-club', 'kids-pack'],
    game: 'speaking-club-10', anchor: 'teachers',
    one: { uk: 'Тільки перший урок, клуб або матеріали для дітей', ru: 'Только первый урок, клуб или материалы для детей', en: 'Just the first lesson, the club or the kids pack' },
    all: { uk: 'Усі 3 матеріали: перший урок, 10 занять клубу й ігри для дітей', ru: 'Все 3 материала: первый урок, 10 занятий клуба и игры для детей', en: 'All 3: the first lesson, 10 club sessions and games for kids' },
  },
};
