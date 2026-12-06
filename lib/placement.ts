// Тест-уроки на визначення рівня: вчитель проводить їх з новим учнем (пробний урок, демонстрація екрана).
// Завдання англійською, підказки вчителю трьома мовами. Усі питання наші.
import type { T } from './i18n';

export const BANDS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'] as const;
export type Band = (typeof BANDS)[number];

export type PItem =
  // вчитель питає усно, сам ставить ✓ / ½ / ✗
  | { k: 'ask'; band: Band; q: string; look?: string; colors?: string[]; digits?: string[] }
  // учень обирає варіант на екрані
  | { k: 'choice'; band: Band; q: string; o: string[]; a: number }
  // учень слухає (озвучка) і обирає
  | { k: 'listen'; band: Band; say: string; q: string; o: string[]; a: number };

export type PSection = { id: string; title: T; note: T; text?: string; items: PItem[] };
export type PTest = { id: string; title: T; who: T; minutes: number; bands: Band[]; intro: T; sections: PSection[] };

// Критерії говоріння: вчитель обирає рівень для кожного
export const RUBRIC: { id: string; title: T; hint: T }[] = [
  { id: 'fluency', title: { uk: 'Плавність', ru: 'Беглость', en: 'Fluency' }, hint: { uk: 'Говорить без довгих пауз, тримає розмову', ru: 'Говорит без долгих пауз, держит разговор', en: 'Speaks without long pauses, keeps going' } },
  { id: 'range', title: { uk: 'Словник', ru: 'Словарь', en: 'Range' }, hint: { uk: 'Скільки слів і фраз знає, чи вистачає на тему', ru: 'Сколько слов и фраз знает, хватает ли на тему', en: 'How many words and phrases, enough for the topic' } },
  { id: 'accuracy', title: { uk: 'Точність', ru: 'Точность', en: 'Accuracy' }, hint: { uk: 'Часи, порядок слів, помилки заважають чи ні', ru: 'Времена, порядок слов, мешают ли ошибки', en: 'Tenses, word order, do errors get in the way' } },
  { id: 'pron', title: { uk: 'Вимова', ru: 'Произношение', en: 'Pronunciation' }, hint: { uk: 'Чи легко розуміти', ru: 'Легко ли понимать', en: 'How easy to understand' } },
];

const ASK: T = { uk: 'Питай усно, учень відповідає. Слухай, чи відповідає реченням, а не одним словом.', ru: 'Спрашивай устно, ученик отвечает. Слушай, отвечает ли предложением, а не одним словом.', en: 'Ask out loud. Listen for full sentences, not single words.' };
const GRAM: T = { uk: 'Учень називає варіант, ти натискаєш його. Якщо поспіль 4 помилки на одному рівні, далі можна не йти: натисни «Пропустити розділ».', ru: 'Ученик называет вариант, ты нажимаешь его. Если подряд 4 ошибки на одном уровне, дальше можно не идти: нажми «Пропустить раздел».', en: 'The student says the option, you tap it. After 4 mistakes in a row at one level, tap “Skip section”.' };
const LIS: T = { uk: 'Натисни «Слухати», учень обирає. Можна прослухати двічі.', ru: 'Нажми «Слушать», ученик выбирает. Можно прослушать дважды.', en: 'Tap “Listen”, the student chooses. Play twice if needed.' };
const READ: T = { uk: 'Учень читає текст сам (1-2 хвилини), потім відповідає.', ru: 'Ученик читает текст сам (1-2 минуты), потом отвечает.', en: 'The student reads silently (1-2 minutes), then answers.' };
const SPEAK: T = { uk: 'Дай учню говорити 1-2 хвилини на кожне питання. Потім оціни критерії внизу.', ru: 'Дай ученику говорить 1-2 минуты на каждый вопрос. Потом оцени критерии внизу.', en: 'Let the student talk 1-2 minutes per question. Then rate the criteria below.' };

const KIDS: PTest = {
  id: 'kids', minutes: 25, bands: ['A0', 'A1', 'A2'],
  title: { uk: 'Тест-урок для дітей 6-11', ru: 'Тест-урок для детей 6-11', en: 'Placement lesson: kids 6-11' },
  who: { uk: 'Діти 6-11', ru: 'Дети 6-11', en: 'Kids 6-11' },
  intro: { uk: 'Граємося, а не екзаменуємо. Хвали за кожну спробу. Якщо дитина губиться, переходь до наступного розділу.', ru: 'Играем, а не экзаменуем. Хвали за каждую попытку. Если ребёнок теряется, переходи к следующему разделу.', en: 'Play, don’t examine. Praise every try. If the child gets lost, move to the next section.' },
  sections: [
    { id: 'hello', title: { uk: 'Знайомство', ru: 'Знакомство', en: 'Hello' }, note: ASK, items: [
      { k: 'ask', band: 'A0', q: 'What’s your name?', look: 'My name is… / I’m…' },
      { k: 'ask', band: 'A0', q: 'How old are you?', look: 'I’m eight.' },
      { k: 'ask', band: 'A1', q: 'What’s your favourite colour?', look: 'My favourite colour is…' },
      { k: 'ask', band: 'A1', q: 'Have you got a pet?', look: 'Yes, I have. I’ve got a cat.' },
      { k: 'ask', band: 'A1', q: 'What do you like doing after school?', look: 'I like playing / drawing…' },
    ] },
    { id: 'see', title: { uk: 'Кольори й числа', ru: 'Цвета и числа', en: 'Colours and numbers' }, note: { uk: 'Покажи на екрані й спитай. Рахуй правильною відповідь одним словом.', ru: 'Покажи на экране и спроси. Засчитывай ответ одним словом.', en: 'Point at the screen and ask. One-word answers are fine.' }, items: [
      { k: 'ask', band: 'A0', q: 'What colour is it?', colors: ['#E5483B', '#3C7DD9', '#3FA34D', '#F2C230'], look: 'red, blue, green, yellow' },
      { k: 'ask', band: 'A0', q: 'What colour is it?', colors: ['#F28C28', '#8E5AC8', '#F4A6C6', '#7A4E2D'], look: 'orange, purple, pink, brown' },
      { k: 'ask', band: 'A0', q: 'What number is it?', digits: ['7', '12', '15', '20'], look: 'seven, twelve, fifteen, twenty' },
      { k: 'ask', band: 'A1', q: 'What number is it?', digits: ['33', '48', '76', '100'], look: 'thirty-three, forty-eight, seventy-six, a hundred' },
    ] },
    { id: 'listen', title: { uk: 'Слухаємо', ru: 'Слушаем', en: 'Listening' }, note: LIS, items: [
      { k: 'listen', band: 'A0', say: 'a dog', q: 'Which one?', o: ['a duck', 'a dog', 'a doll'], a: 1 },
      { k: 'listen', band: 'A0', say: 'Touch your nose.', q: 'What should you touch?', o: ['your ears', 'your nose', 'your knees'], a: 1 },
      { k: 'listen', band: 'A1', say: 'The ball is under the bed.', q: 'Where is the ball?', o: ['on the bed', 'next to the bed', 'under the bed'], a: 2 },
      { k: 'listen', band: 'A1', say: 'My sister has got long brown hair.', q: 'What has she got?', o: ['short brown hair', 'long brown hair', 'long black hair'], a: 1 },
      { k: 'listen', band: 'A1', say: 'I can ride a bike, but I can’t swim.', q: 'What can’t they do?', o: ['swim', 'ride a bike', 'run'], a: 0 },
      { k: 'listen', band: 'A2', say: 'On Saturday we went to the zoo and saw two giraffes.', q: 'What did they see?', o: ['two monkeys', 'two giraffes', 'two lions'], a: 1 },
    ] },
    { id: 'words', title: { uk: 'Слова і речення', ru: 'Слова и предложения', en: 'Words and sentences' }, note: GRAM, items: [
      { k: 'choice', band: 'A1', q: 'I ___ nine years old.', o: ['is', 'am', 'are'], a: 1 },
      { k: 'choice', band: 'A1', q: 'There ___ three apples on the table.', o: ['is', 'am', 'are'], a: 2 },
      { k: 'choice', band: 'A1', q: '___ you like ice cream?', o: ['Do', 'Does', 'Are'], a: 0 },
      { k: 'choice', band: 'A1', q: 'My brother ___ football every Sunday.', o: ['play', 'plays', 'playing'], a: 1 },
      { k: 'choice', band: 'A1', q: 'She ___ got a little cat.', o: ['have', 'is', 'has'], a: 2 },
      { k: 'choice', band: 'A2', q: 'Yesterday we ___ a cake.', o: ['make', 'made', 'makes'], a: 1 },
      { k: 'choice', band: 'A2', q: 'Look! The baby ___.', o: ['is sleeping', 'sleeps', 'sleep'], a: 0 },
      { k: 'choice', band: 'A2', q: 'An elephant is ___ than a horse.', o: ['big', 'bigger', 'biggest'], a: 1 },
      { k: 'choice', band: 'A2', q: 'We ___ go to school on Saturday.', o: ['don’t', 'doesn’t', 'aren’t'], a: 0 },
    ] },
    { id: 'read', title: { uk: 'Читаємо', ru: 'Читаем', en: 'Reading' }, note: READ,
      text: 'Tom is nine. He lives in a small house with his mum, his dad and a dog called Max. Every morning Tom walks to school with Max. After school he plays football with his friends. Yesterday it was rainy, so Tom stayed at home and played computer games.',
      items: [
        { k: 'choice', band: 'A1', q: 'How old is Tom?', o: ['eight', 'nine', 'ten'], a: 1 },
        { k: 'choice', band: 'A1', q: 'Who is Max?', o: ['Tom’s brother', 'Tom’s friend', 'Tom’s dog'], a: 2 },
        { k: 'choice', band: 'A1', q: 'What does Tom do after school?', o: ['He plays football.', 'He walks the dog.', 'He reads books.'], a: 0 },
        { k: 'choice', band: 'A2', q: 'Why did Tom stay at home yesterday?', o: ['He was ill.', 'It was rainy.', 'Max was tired.'], a: 1 },
      ] },
    { id: 'talk', title: { uk: 'Розкажи мені', ru: 'Расскажи мне', en: 'Tell me' }, note: SPEAK, items: [
      { k: 'ask', band: 'A1', q: 'Tell me about your family.', look: 'I’ve got a mum, a dad and…' },
      { k: 'ask', band: 'A1', q: 'What’s your favourite animal? Why?', look: 'I like… because…' },
      { k: 'ask', band: 'A2', q: 'What did you do yesterday?', look: 'Past Simple: I played, I went…' },
      { k: 'ask', band: 'A2', q: 'Describe your room.', look: 'There is / there are, prepositions' },
    ] },
  ],
};

const TEENS: PTest = {
  id: 'teens', minutes: 30, bands: ['A1', 'A2', 'B1', 'B2'],
  title: { uk: 'Тест-урок для підлітків 12-17', ru: 'Тест-урок для подростков 12-17', en: 'Placement lesson: teens 12-17' },
  who: { uk: 'Підлітки 12-17', ru: 'Подростки 12-17', en: 'Teens 12-17' },
  intro: { uk: 'Почни з розмови, щоб зняти напругу. Граматику йди знизу вгору і зупиняйся, коли стає занадто важко. Наприкінці говоріння на рівень вище.', ru: 'Начни с разговора, чтобы снять напряжение. Грамматику иди снизу вверх и останавливайся, когда становится слишком сложно. В конце говорение на уровень выше.', en: 'Start with a chat to relax them. Go up the grammar ladder and stop when it gets too hard. Finish with speaking one level up.' },
  sections: [
    { id: 'chat', title: { uk: 'Розмова', ru: 'Разговор', en: 'Warm-up chat' }, note: ASK, items: [
      { k: 'ask', band: 'A1', q: 'Tell me a little about yourself.', look: 'name, age, school, family' },
      { k: 'ask', band: 'A1', q: 'What do you usually do in your free time?', look: 'Present Simple, I usually…' },
      { k: 'ask', band: 'A2', q: 'What did you do last weekend?', look: 'Past Simple, irregular verbs' },
      { k: 'ask', band: 'A2', q: 'What are you going to do this summer?', look: 'going to, will' },
      { k: 'ask', band: 'B1', q: 'What’s the best film or series you’ve seen recently? Why?', look: 'Present Perfect, opinions' },
    ] },
    { id: 'gram', title: { uk: 'Граматика: драбина', ru: 'Грамматика: лестница', en: 'Grammar ladder' }, note: GRAM, items: [
      { k: 'choice', band: 'A1', q: 'My best friend ___ fourteen.', o: ['are', 'is', 'am', 'be'], a: 1 },
      { k: 'choice', band: 'A1', q: 'We ___ basketball after school.', o: ['plays', 'playing', 'play', 'are play'], a: 2 },
      { k: 'choice', band: 'A1', q: '___ your sister speak French?', o: ['Do', 'Is', 'Does', 'Has'], a: 2 },
      { k: 'choice', band: 'A1', q: 'I can’t find ___ phone.', o: ['me', 'my', 'mine', 'I'], a: 1 },
      { k: 'choice', band: 'A1', q: 'There ___ a new student in our class.', o: ['are', 'is', 'have', 'has'], a: 1 },
      { k: 'choice', band: 'A2', q: 'Last summer I ___ to the sea with my cousins.', o: ['go', 'have gone', 'went', 'was go'], a: 2 },
      { k: 'choice', band: 'A2', q: 'Shh! Dad ___ on the phone.', o: ['talks', 'is talking', 'talk', 'talked'], a: 1 },
      { k: 'choice', band: 'A2', q: 'This is the ___ game I’ve ever played.', o: ['better', 'most good', 'best', 'goodest'], a: 2 },
      { k: 'choice', band: 'A2', q: 'You ___ eat in the computer room. It’s a rule.', o: ['mustn’t', 'don’t have to', 'needn’t', 'can'], a: 0 },
      { k: 'choice', band: 'A2', q: 'I was doing my homework when my friend ___.', o: ['was calling', 'calls', 'called', 'has called'], a: 2 },
      { k: 'choice', band: 'A2', q: 'How ___ time do we have before the bus?', o: ['many', 'much', 'lot', 'few'], a: 1 },
      { k: 'choice', band: 'B1', q: 'I ___ this band since I was eleven.', o: ['like', 'liked', 'have liked', 'am liking'], a: 2 },
      { k: 'choice', band: 'B1', q: 'If I ___ more money, I’d buy a new laptop.', o: ['have', 'had', 'would have', 'will have'], a: 1 },
      { k: 'choice', band: 'B1', q: 'The new sports hall ___ next year.', o: ['will build', 'is building', 'will be built', 'builds'], a: 2 },
      { k: 'choice', band: 'B1', q: 'She told me she ___ tired.', o: ['is', 'was', 'were', 'has'], a: 1 },
      { k: 'choice', band: 'B1', q: 'I’m really looking forward to ___ you.', o: ['see', 'seeing', 'saw', 'have seen'], a: 1 },
      { k: 'choice', band: 'B1', q: 'That’s the boy ___ brother won the competition.', o: ['who', 'which', 'whose', 'that'], a: 2 },
      { k: 'choice', band: 'B1', q: 'We used to ___ in a smaller flat.', o: ['living', 'live', 'lived', 'be live'], a: 1 },
      { k: 'choice', band: 'B2', q: 'If she had left earlier, she ___ the train.', o: ['would catch', 'had caught', 'would have caught', 'caught'], a: 2 },
      { k: 'choice', band: 'B2', q: 'By the time we got there, the film ___.', o: ['already started', 'had already started', 'has already started', 'was starting already'], a: 1 },
      { k: 'choice', band: 'B2', q: 'I wish I ___ so much time on my phone yesterday.', o: ['didn’t spend', 'hadn’t spent', 'wouldn’t spend', 'haven’t spent'], a: 1 },
      { k: 'choice', band: 'B2', q: 'He must ___ the message. He didn’t reply.', o: ['not see', 'haven’t seen', 'not have seen', 'didn’t see'], a: 2 },
      { k: 'choice', band: 'B2', q: 'It’s time we ___ for the exam.', o: ['start revising', 'started revising', 'will start revising', 'have started revising'], a: 1 },
      { k: 'choice', band: 'B2', q: 'The teacher made us ___ the essay again.', o: ['to write', 'writing', 'write', 'written'], a: 2 },
    ] },
    { id: 'vocab', title: { uk: 'Слова', ru: 'Слова', en: 'Vocabulary' }, note: GRAM, items: [
      { k: 'choice', band: 'A1', q: 'The opposite of “cheap” is ___.', o: ['expensive', 'easy', 'empty', 'early'], a: 0 },
      { k: 'choice', band: 'A2', q: 'I’m going to ___ a photo of the sunset.', o: ['make', 'take', 'do', 'get'], a: 1 },
      { k: 'choice', band: 'A2', q: 'Can you ___ me your charger, please?', o: ['borrow', 'lend', 'take', 'give back'], a: 1 },
      { k: 'choice', band: 'B1', q: 'I need to ___ my English before the trip.', o: ['improve', 'increase', 'grow', 'raise'], a: 0 },
      { k: 'choice', band: 'B1', q: 'Please ___ the music down. I’m studying.', o: ['put', 'turn', 'take', 'go'], a: 1 },
      { k: 'choice', band: 'B2', q: 'The match was ___ because of the storm.', o: ['called off', 'called up', 'called in', 'called back'], a: 0 },
      { k: 'choice', band: 'B2', q: 'Her answer was so vague that nobody could ___ what she meant.', o: ['make out', 'make up', 'make for', 'make over'], a: 0 },
    ] },
    { id: 'listen', title: { uk: 'Слухаємо', ru: 'Слушаем', en: 'Listening' }, note: LIS, items: [
      { k: 'listen', band: 'A1', say: 'The bus leaves at a quarter past eight.', q: 'When does the bus leave?', o: ['8:15', '8:45', '7:45'], a: 0 },
      { k: 'listen', band: 'A2', say: 'I wanted to buy the blue hoodie, but it was too small, so I got the black one.', q: 'What did they buy?', o: ['the blue hoodie', 'the black hoodie', 'nothing'], a: 1 },
      { k: 'listen', band: 'B1', say: 'If it’s still raining at four, we’ll watch a film at Jack’s instead of going to the park.', q: 'What will they do if it rains?', o: ['go to the park', 'stay at school', 'watch a film at Jack’s'], a: 2 },
      { k: 'listen', band: 'B2', say: 'I’d have joined the drama club, but the meetings clash with my piano lessons.', q: 'Why didn’t they join the drama club?', o: ['They don’t like drama.', 'The times are the same as piano.', 'The club was full.'], a: 1 },
    ] },
    { id: 'read', title: { uk: 'Читаємо', ru: 'Читаем', en: 'Reading' }, note: READ,
      text: 'When Lily started at her new school, she didn’t know anyone. For the first two weeks she ate lunch alone and spent the breaks looking at her phone. Then her science teacher put the class into groups for a robotics project. Lily had never built anything before, but she turned out to be good at programming. By the end of the term her team had won the school competition, and Lily had three new friends. “I nearly didn’t sign up for the project,” she says now. “I’m so glad I did.”',
      items: [
        { k: 'choice', band: 'A2', q: 'How did Lily spend the breaks at first?', o: ['With friends', 'On her phone', 'In the library'], a: 1 },
        { k: 'choice', band: 'B1', q: 'Who put the students into groups?', o: ['Lily', 'The head teacher', 'The science teacher'], a: 2 },
        { k: 'choice', band: 'B1', q: 'What was Lily good at?', o: ['Building robots by hand', 'Programming', 'Science tests'], a: 1 },
        { k: 'choice', band: 'B2', q: 'What does Lily mean by “I nearly didn’t sign up”?', o: ['She almost missed the project.', 'She signed up twice.', 'She didn’t enjoy it.'], a: 0 },
      ] },
    { id: 'talk', title: { uk: 'Говоримо', ru: 'Говорим', en: 'Speaking' }, note: SPEAK, items: [
      { k: 'ask', band: 'A2', q: 'Describe your perfect weekend.', look: 'would, like, plans' },
      { k: 'ask', band: 'B1', q: 'Tell me about a time you were really proud of yourself.', look: 'Past tenses, linking words' },
      { k: 'ask', band: 'B1', q: 'Is it better to study online or at school? Why?', look: 'comparing, giving reasons' },
      { k: 'ask', band: 'B2', q: 'Should phones be banned in schools? Give arguments for and against.', look: 'balanced opinion, although, however' },
      { k: 'ask', band: 'B2', q: 'If you could change one thing about your town, what would it be?', look: 'second conditional, explaining' },
    ] },
  ],
};

const ADULTS: PTest = {
  id: 'adults', minutes: 30, bands: ['A1', 'A2', 'B1', 'B2', 'C1'],
  title: { uk: 'Тест-урок для дорослих', ru: 'Тест-урок для взрослых', en: 'Placement lesson: adults' },
  who: { uk: 'Дорослі', ru: 'Взрослые', en: 'Adults' },
  intro: { uk: 'Спершу спитай про мету: робота, подорожі, переїзд, іспит. Граматику йди знизу вгору, зупиняйся, коли стає важко. Говоріння покаже реальний рівень краще за тест.', ru: 'Сначала спроси о цели: работа, путешествия, переезд, экзамен. Грамматику иди снизу вверх, останавливайся, когда становится трудно. Говорение покажет реальный уровень лучше теста.', en: 'Ask about their goal first: work, travel, moving, an exam. Climb the grammar ladder and stop when it gets hard. Speaking shows the real level better than the test.' },
  sections: [
    { id: 'chat', title: { uk: 'Знайомство і мета', ru: 'Знакомство и цель', en: 'Intro and goals' }, note: ASK, items: [
      { k: 'ask', band: 'A1', q: 'What do you do? Where do you work or study?', look: 'Present Simple' },
      { k: 'ask', band: 'A2', q: 'How long have you been learning English?', look: 'for, since, Present Perfect' },
      { k: 'ask', band: 'A2', q: 'Why do you need English? Where will you use it?', look: 'goals: work, travel, exam' },
      { k: 'ask', band: 'B1', q: 'What do you find most difficult in English?', look: 'self-assessment, -ing forms' },
    ] },
    { id: 'gram', title: { uk: 'Граматика: драбина', ru: 'Грамматика: лестница', en: 'Grammar ladder' }, note: GRAM, items: [
      { k: 'choice', band: 'A1', q: 'Our office ___ in the city centre.', o: ['are', 'is', 'be', 'has'], a: 1 },
      { k: 'choice', band: 'A1', q: 'I usually ___ to work by metro.', o: ['goes', 'going', 'go', 'am go'], a: 2 },
      { k: 'choice', band: 'A1', q: 'What time ___ the shop open?', o: ['do', 'is', 'does', 'has'], a: 2 },
      { k: 'choice', band: 'A1', q: 'Could you give ___ the menu, please?', o: ['I', 'me', 'my', 'mine'], a: 1 },
      { k: 'choice', band: 'A2', q: 'We ___ the contract last Friday.', o: ['sign', 'signed', 'have signed', 'were sign'], a: 1 },
      { k: 'choice', band: 'A2', q: 'I ___ a presentation at the moment, can I call you back?', o: ['prepare', 'am preparing', 'prepared', 'have prepare'], a: 1 },
      { k: 'choice', band: 'A2', q: 'This hotel is ___ than the one we stayed in last year.', o: ['more comfortable', 'comfortabler', 'most comfortable', 'more comfortabler'], a: 0 },
      { k: 'choice', band: 'A2', q: 'You don’t ___ bring a laptop. We’ll give you one.', o: ['must', 'have to', 'should to', 'need'], a: 1 },
      { k: 'choice', band: 'B1', q: 'I ___ for this company for six years.', o: ['work', 'am working', 'have worked', 'worked'], a: 2 },
      { k: 'choice', band: 'B1', q: 'If the client agrees, we ___ next month.', o: ['start', 'will start', 'would start', 'started'], a: 1 },
      { k: 'choice', band: 'B1', q: 'The report ___ by the finance team yesterday.', o: ['checked', 'has checked', 'was checked', 'is checking'], a: 2 },
      { k: 'choice', band: 'B1', q: 'He asked me what time the meeting ___.', o: ['starts', 'started', 'does start', 'did start'], a: 1 },
      { k: 'choice', band: 'B1', q: 'I’m thinking of ___ jobs.', o: ['change', 'to change', 'changing', 'changed'], a: 2 },
      { k: 'choice', band: 'B2', q: 'If we had booked earlier, it ___ so expensive.', o: ['wouldn’t be', 'wouldn’t have been', 'won’t be', 'hadn’t been'], a: 1 },
      { k: 'choice', band: 'B2', q: 'By the end of the year, we ___ three new offices.', o: ['will open', 'will have opened', 'are opening', 'open'], a: 1 },
      { k: 'choice', band: 'B2', q: 'She denied ___ the documents.', o: ['to lose', 'losing', 'lose', 'that lose'], a: 1 },
      { k: 'choice', band: 'B2', q: 'You ___ have told me. I already knew.', o: ['mustn’t', 'needn’t', 'couldn’t', 'shouldn’t to'], a: 1 },
      { k: 'choice', band: 'B2', q: 'I’d rather you ___ the details to anyone yet.', o: ['don’t mention', 'didn’t mention', 'won’t mention', 'not mention'], a: 1 },
      { k: 'choice', band: 'C1', q: 'Not only ___ late, but he also forgot the slides.', o: ['he arrived', 'did he arrive', 'he did arrive', 'arrived he'], a: 1 },
      { k: 'choice', band: 'C1', q: '___ you need any help, just let me know.', o: ['Should', 'Would', 'If only', 'Unless'], a: 0 },
      { k: 'choice', band: 'C1', q: 'Hardly ___ the office when it started to pour.', o: ['I had left', 'had I left', 'I left', 'did I leave'], a: 1 },
      { k: 'choice', band: 'C1', q: 'It’s high time the company ___ its pricing.', o: ['reviews', 'reviewed', 'will review', 'has reviewed'], a: 1 },
    ] },
    { id: 'vocab', title: { uk: 'Слова', ru: 'Слова', en: 'Vocabulary' }, note: GRAM, items: [
      { k: 'choice', band: 'A2', q: 'I’d like to ___ a table for two at eight.', o: ['book', 'order', 'take', 'make'], a: 0 },
      { k: 'choice', band: 'B1', q: 'We need to ___ a decision by Monday.', o: ['do', 'take', 'make', 'have'], a: 2 },
      { k: 'choice', band: 'B1', q: 'Can we ___ the meeting until Thursday?', o: ['put off', 'put on', 'put up', 'put out'], a: 0 },
      { k: 'choice', band: 'B2', q: 'The new manager is very ___: she always listens to the team.', o: ['approachable', 'available', 'appropriate', 'acceptable'], a: 0 },
      { k: 'choice', band: 'B2', q: 'Sales went up ___ 15% this quarter.', o: ['on', 'by', 'for', 'with'], a: 1 },
      { k: 'choice', band: 'C1', q: 'The proposal was rejected, which came as no ___ to anyone.', o: ['surprise', 'wonder', 'shock', 'amazement'], a: 0 },
      { k: 'choice', band: 'C1', q: 'Let’s not ___ the point. What do we actually need?', o: ['labour', 'stretch', 'push', 'drag'], a: 0 },
    ] },
    { id: 'listen', title: { uk: 'Слухаємо', ru: 'Слушаем', en: 'Listening' }, note: LIS, items: [
      { k: 'listen', band: 'A2', say: 'Your flight to London leaves from gate twelve at half past six.', q: 'When does the flight leave?', o: ['6:30', '12:30', '6:12'], a: 0 },
      { k: 'listen', band: 'B1', say: 'I’m afraid Mr Brown is in a meeting until three. Can I take a message?', q: 'Where is Mr Brown?', o: ['On holiday', 'In a meeting', 'At lunch'], a: 1 },
      { k: 'listen', band: 'B2', say: 'Had we known about the delay, we would have rescheduled the call for tomorrow morning.', q: 'What happened?', o: ['They moved the call.', 'They didn’t know about the delay in time.', 'The call was cancelled forever.'], a: 1 },
      { k: 'listen', band: 'C1', say: 'The figures look promising, but I’d be wary of reading too much into a single quarter.', q: 'What does the speaker think?', o: ['The results prove success.', 'One quarter is not enough to judge.', 'The figures are wrong.'], a: 1 },
    ] },
    { id: 'read', title: { uk: 'Читаємо', ru: 'Читаем', en: 'Reading' }, note: READ,
      text: 'Remote work was once seen as a perk offered by a handful of tech companies. Today, many employers treat it as standard. Supporters say it saves hours of commuting and lets people focus without constant interruptions. Critics argue that new employees, in particular, miss out on learning from colleagues and find it harder to build relationships. As a result, a growing number of firms are settling on a hybrid model, with two or three office days a week. Whether this compromise will last is still unclear.',
      items: [
        { k: 'choice', band: 'B1', q: 'How was remote work seen in the past?', o: ['As normal for everyone', 'As a perk at a few companies', 'As a problem'], a: 1 },
        { k: 'choice', band: 'B1', q: 'What do supporters say?', o: ['It saves commuting time.', 'It helps new employees.', 'It builds relationships.'], a: 0 },
        { k: 'choice', band: 'B2', q: 'Who suffers most, according to critics?', o: ['Managers', 'New employees', 'Tech companies'], a: 1 },
        { k: 'choice', band: 'C1', q: 'What is the writer’s view of the hybrid model?', o: ['It is the final answer.', 'It is a bad idea.', 'It may or may not last.'], a: 2 },
      ] },
    { id: 'talk', title: { uk: 'Говоримо', ru: 'Говорим', en: 'Speaking' }, note: SPEAK, items: [
      { k: 'ask', band: 'A2', q: 'Describe a typical day at work or at home.', look: 'routine, Present Simple' },
      { k: 'ask', band: 'B1', q: 'Tell me about a trip you really enjoyed.', look: 'Past tenses, details' },
      { k: 'ask', band: 'B2', q: 'What are the pros and cons of working from home?', look: 'balanced argument, linking' },
      { k: 'ask', band: 'B2', q: 'Tell me about a mistake you made at work and what you learnt from it.', look: 'narrative tenses, past modals' },
      { k: 'ask', band: 'C1', q: 'How do you think AI will change your profession in ten years?', look: 'speculation, hedging, range' },
    ] },
  ],
};

export const PLACEMENT: PTest[] = [KIDS, TEENS, ADULTS];
export const getPlacement = (id: string) => PLACEMENT.find((x) => x.id === id);

// Результат: найвищий рівень, де відповіді ≥ 60% і всі нижчі теж пройдені (одна «дірка» дозволена)
export function bandResult(test: PTest, score: Record<string, number>) {
  const per = test.bands.map((b) => {
    let got = 0; let max = 0;
    test.sections.forEach((s) => s.items.forEach((it, i) => {
      if (it.band !== b) return;
      const v = score[`${s.id}-${i}`];
      if (v === undefined) return;
      max += 1; got += v;
    }));
    return { band: b, got, max, ok: max > 0 && got / max >= 0.6 };
  });
  let level: Band = test.bands[0]; let misses = 0;
  for (const p of per) {
    if (!p.max) continue;
    if (p.ok) level = p.band; else if (++misses > 1) break;
  }
  return { per, level };
}
