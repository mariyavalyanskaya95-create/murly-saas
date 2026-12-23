// Друковані матеріали: шпаргалка з 12 часів, 60 фразових дієслів з вправою, шаблони для письма.
import type { PrintDoc, L2 } from './types';

const L = (uk: string, ru: string): L2 => ({ uk, ru });

// ---------- 1. Шпаргалка: 12 часів ----------

type Tense = { name: string; pos: string; neg: string; q: string; when: L2; markers: string; ex: string };

const T: Tense[] = [
  {
    name: 'Present Simple', pos: 'I work / she works', neg: 'I don’t work / she doesn’t work', q: 'Do you work? / Does she work?',
    when: L('Факти, звички, розклад', 'Факты, привычки, расписание'),
    markers: 'always, usually, often, every day, on Mondays', ex: 'She usually walks to school.',
  },
  {
    name: 'Present Continuous', pos: 'I am / he is / they are working', neg: 'I am not / he isn’t working', q: 'Are you working?',
    when: L('Дія зараз; тимчасова ситуація; домовлені плани', 'Действие сейчас; временная ситуация; договоренные планы'),
    markers: 'now, at the moment, today, this week, Look!', ex: 'I am reading a great book this week.',
  },
  {
    name: 'Present Perfect', pos: 'I have / she has worked', neg: 'I haven’t / she hasn’t worked', q: 'Have you worked?',
    when: L('Результат важливий зараз; досвід; час не названо', 'Результат важен сейчас; опыт; время не названо'),
    markers: 'already, yet, just, ever, never, since, for', ex: 'I have already done my homework.',
  },
  {
    name: 'Present Perfect Continuous', pos: 'I have been working', neg: 'I haven’t been working', q: 'Have you been working?',
    when: L('Дія почалась у минулому і триває досі (наголос на тривалості)', 'Действие началось в прошлом и продолжается (акцент на длительности)'),
    markers: 'for two hours, since morning, How long...?', ex: 'We have been waiting for 20 minutes.',
  },
  {
    name: 'Past Simple', pos: 'I worked / I went', neg: 'I didn’t work / go', q: 'Did you work / go?',
    when: L('Завершена дія в минулому, час відомий', 'Завершенное действие в прошлом, время известно'),
    markers: 'yesterday, last week, ago, in 2020, when', ex: 'We visited London two years ago.',
  },
  {
    name: 'Past Continuous', pos: 'I was / they were working', neg: 'I wasn’t / they weren’t working', q: 'Were you working?',
    when: L('Дія тривала в певний момент минулого; фон для іншої дії', 'Действие длилось в определенный момент прошлого; фон для другого действия'),
    markers: 'at 5 pm yesterday, while, when', ex: 'I was cooking when you called.',
  },
  {
    name: 'Past Perfect', pos: 'I had worked', neg: 'I hadn’t worked', q: 'Had you worked?',
    when: L('Дія сталася раніше за іншу дію в минулому', 'Действие произошло раньше другого действия в прошлом'),
    markers: 'before, after, by the time, already', ex: 'The film had started before we arrived.',
  },
  {
    name: 'Past Perfect Continuous', pos: 'I had been working', neg: 'I hadn’t been working', q: 'Had you been working?',
    when: L('Дія тривала до певного моменту в минулому', 'Действие длилось до определенного момента в прошлом'),
    markers: 'for, since, before, by the time', ex: 'She was tired because she had been running.',
  },
  {
    name: 'Future Simple', pos: 'I will work', neg: 'I won’t work', q: 'Will you work?',
    when: L('Рішення в момент мовлення; прогноз; обіцянка', 'Решение в момент речи; прогноз; обещание'),
    markers: 'tomorrow, next year, I think, probably', ex: 'I think it will rain tomorrow.',
  },
  {
    name: 'Future Continuous', pos: 'I will be working', neg: 'I won’t be working', q: 'Will you be working?',
    when: L('Дія триватиме в певний момент у майбутньому', 'Действие будет длиться в определенный момент в будущем'),
    markers: 'at this time tomorrow, at 8 pm on Friday', ex: 'At 10 am tomorrow I will be writing a test.',
  },
  {
    name: 'Future Perfect', pos: 'I will have worked', neg: 'I won’t have worked', q: 'Will you have worked?',
    when: L('Дія завершиться до певного моменту в майбутньому', 'Действие завершится к определенному моменту в будущем'),
    markers: 'by Friday, by the end of, by then', ex: 'I will have finished the book by Sunday.',
  },
  {
    name: 'Future Perfect Continuous', pos: 'I will have been working', neg: 'I won’t have been working', q: 'Will you have been working?',
    when: L('Скільки часу дія триватиме до моменту в майбутньому', 'Сколько времени действие будет длиться к моменту в будущем'),
    markers: 'for ... by, by then', ex: 'By June, I will have been learning English for five years.',
  },
];

const formHead: (L2 | string)[] = [L('Час', 'Время'), '(+)', '(-)', '(?)'];
const useHead: (L2 | string)[] = [L('Час', 'Время'), L('Коли вживати', 'Когда употреблять'), L('Маркери', 'Маркеры'), L('Приклад', 'Пример')];
const formRows = (ts: Tense[]) => ts.map((t) => [t.name, t.pos, t.neg, t.q]);
const useRows = (ts: Tense[]) => ts.map((t) => [t.name, t.when, t.markers, t.ex]);

const TENSES: PrintDoc = {
  id: 'tenses-cheatsheet',
  title: L('Шпаргалка: 12 часів англійської', 'Шпаргалка: 12 времен английского'),
  subtitle: L('Формули, коли вживати, маркери, 10 підказок і 55 завдань з ключами', 'Формулы, когда употреблять, маркеры, 10 подсказок и 55 заданий с ключами'),
  level: 'A2-B2',
  blocks: [
    { h: L('Теперішні та минулі часи: формули', 'Настоящие и прошедшие времена: формулы') },
    { table: { head: formHead, rows: formRows(T.slice(0, 8)) } },
    { h: L('Теперішні та минулі часи: коли вживати', 'Настоящие и прошедшие времена: когда употреблять') },
    { table: { head: useHead, rows: useRows(T.slice(0, 8)) } },
    {
      tip: L(
        'Simple: факт або завершена дія. Continuous (be + -ing): процес. Perfect (have + V3): результат до певного моменту. Perfect Continuous (have been + -ing): процес до певного моменту.',
        'Simple: факт или завершенное действие. Continuous (be + -ing): процесс. Perfect (have + V3): результат к определенному моменту. Perfect Continuous (have been + -ing): процесс до определенного момента.',
      ),
    },
    { pagebreak: true },
    { h: L('Майбутні часи: формули', 'Будущие времена: формулы') },
    { table: { head: formHead, rows: formRows(T.slice(8)) } },
    { h: L('Майбутні часи: коли вживати', 'Будущие времена: когда употреблять') },
    { table: { head: useHead, rows: useRows(T.slice(8)) } },
    {
      p: L(
        'Ще два способи говорити про майбутнє: be going to (план або очевидний прогноз: Look at the clouds, it is going to rain) і Present Continuous (домовленість: I am meeting Anna at six).',
        'Еще два способа говорить о будущем: be going to (план или очевидный прогноз: Look at the clouds, it is going to rain) и Present Continuous (договоренность: I am meeting Anna at six).',
      ),
    },
    { h: L('10 лайфхаків: як сказати правильно', '10 лайфхаков: как сказать правильно') },
    {
      table: {
        head: [L('Як правильно', 'Как правильно'), L('Чому так', 'Почему так')],
        rows: [
          ['I agree.', L('Agree це дієслово, am не потрібне', 'Agree это глагол, am не нужен')],
          ['She doesn’t like tea.', L('He / she / it: doesn’t', 'He / she / it: doesn’t')],
          ['I have lived here since 2020.', L('Since: дія триває досі, потрібен Perfect', 'Since: действие продолжается, нужен Perfect')],
          ['I saw him yesterday.', L('Yesterday: час відомий, потрібен Past Simple', 'Yesterday: время известно, нужен Past Simple')],
          ['When I finish, I will call.', L('Після when, if, after, as soon as про майбутнє: Present Simple', 'После when, if, after, as soon as о будущем: Present Simple')],
          ['Did you go there?', L('Після did дієслово в першій формі', 'После did глагол в первой форме')],
          ['I understand you.', L('Understand, know, want, like зазвичай не мають Continuous', 'Understand, know, want, like обычно не бывают в Continuous')],
          ['How long have you been learning English?', L('How long про дію, що триває: Present Perfect Continuous', 'How long о длящемся действии: Present Perfect Continuous')],
          ['If I had time, I would help.', L('У частині з if немає would', 'В части с if нет would')],
          ['Yesterday I went to the cinema.', L('Past Simple без was: went', 'Past Simple без was: went')],
        ],
      },
    },
    { h: L('Як обрати час за 3 питання', 'Как выбрать время за 3 вопроса') },
    {
      list: [
        L('1. Коли? Зараз, зазвичай, у минулому чи в майбутньому. Це дає Present, Past або Future.', '1. Когда? Сейчас, обычно, в прошлом или в будущем. Это дает Present, Past или Future.'),
        L('2. Факт чи процес? Факт або звичка: Simple. Дія в процесі: Continuous.', '2. Факт или процесс? Факт или привычка: Simple. Действие в процессе: Continuous.'),
        L('3. Чи важливий результат до певного моменту? Так: Perfect. Довго тривало до моменту: Perfect Continuous.', '3. Важен ли результат к определенному моменту? Да: Perfect. Долго длилось до момента: Perfect Continuous.'),
      ],
    },
    { pagebreak: true },
    {
      tasks: {
        title: L('Практика: постав дієслово в правильний час', 'Практика: поставь глагол в правильное время'),
        items: [
          '1. Water ___ (boil) at 100 degrees.',
          '2. Be quiet! I ___ (talk) on the phone.',
          '3. We ___ (move) to Odesa in 2019.',
          '4. While I ___ (cook), the lights went out.',
          '5. I ___ (lose) my keys. I can’t open the door.',
          '6. She ___ (work) here since March.',
          '7. How long ___ you ___ (wait)? Twenty minutes.',
          '8. When we arrived, the film ___ already ___ (start).',
          '9. They ___ (play) for two hours when it started to rain.',
          '10. I think he ___ (call) you later.',
          '11. This time tomorrow I ___ (fly) to Rome.',
          '12. By June I ___ (finish) school.',
          '13. Look at the sky! It ___ (rain).',
          '14. I ___ (meet) Anna at six tonight. We booked a table.',
          '15. ___ you ever ___ (try) sushi?',
          '16. He ___ (not see) her yesterday.',
          '17. When I was a child, I ___ (go) to bed at nine.',
          '18. If it ___ (rain) tomorrow, we will stay at home.',
          '19. My sister ___ (study) for exams these days.',
          '20. By next year they ___ (live) here for ten years.',
        ],
      },
    },
    { p: L('Мій результат: ___ / 20. Якщо помилився(лася), знайди цей час у таблиці «коли вживати» і перечитай рядок.', 'Мой результат: ___ / 20. Если ошибся(лась), найди это время в таблице «когда употреблять» и перечитай строку.') },
    {
      answers: {
        title: L('Ключі', 'Ключи'),
        items: ['1 boils', '2 am talking', '3 moved', '4 was cooking', '5 have lost', '6 has worked / has been working', '7 have you been waiting', '8 had already started', '9 had been playing', '10 will call', '11 will be flying', '12 will have finished', '13 is going to rain', '14 am meeting', '15 Have you ever tried', '16 didn’t see', '17 went', '18 rains', '19 is studying', '20 will have lived / will have been living'],
      },
    },
  ],
};

// ---------- 3. Шаблони для письма ----------

const WRITING: PrintDoc = {
  id: 'writing-templates',
  title: L('Шаблони для письма: лист другу і абзац-думка', 'Шаблоны для письма: письмо другу и абзац-мнение'),
  subtitle: L('Структура, слова-зв’язки, зразки, 8 лайфхаків для балів, 10 тем і чек-лист самоперевірки', 'Структура, слова-связки, образцы, 8 лайфхаков для баллов, 10 тем и чек-лист самопроверки'),
  level: 'B1-B2',
  blocks: [
    {
      tip: L(
        'У тесті НМТ зараз немає окремого завдання на письмо, але ці шаблони потрібні для шкільних контрольних, ДПА та міжнародних іспитів. А ще письмо добре тренує граматику і лексику, які перевіряє use of English.',
        'В тесте НМТ сейчас нет отдельного задания на письмо, но эти шаблоны нужны для школьных контрольных, ГИА и международных экзаменов. А еще письмо хорошо тренирует грамматику и лексику, которые проверяет use of English.',
      ),
    },
    { h: L('1. Лист (email) другу: структура', '1. Письмо (email) другу: структура') },
    {
      table: {
        head: [L('Частина', 'Часть'), L('Що писати', 'Что писать'), L('Фрази', 'Фразы')],
        rows: [
          [L('Привітання', 'Приветствие'), L('Звернення на ім’я', 'Обращение по имени'), 'Hi Sam, / Dear Sam,'],
          [L('Вступ', 'Вступление'), L('Подякуй за лист, відреагуй на його новини', 'Поблагодари за письмо, отреагируй на его новости'), 'Thanks for your email. It was great to hear from you! / Sorry I haven’t written for so long.'],
          [L('Основна частина', 'Основная часть'), L('Дай відповідь на кожне питання з завдання, окремий абзац на кожну тему', 'Ответь на каждый вопрос из задания, отдельный абзац на каждую тему'), 'You asked me about... / Anyway, the big news is that... / By the way,...'],
          [L('Завершення', 'Завершение'), L('Постав питання другові, попрощайся', 'Задай вопрос другу, попрощайся'), 'Write back soon! / Can’t wait to hear from you. / Say hi to your family.'],
          [L('Підпис', 'Подпись'), L('Неформальне прощання та ім’я', 'Неформальное прощание и имя'), 'Best wishes, / Take care, / Love,'],
        ],
      },
    },
    { h: L('Корисні фрази для листа', 'Полезные фразы для письма') },
    {
      list: [
        L('Порада: If I were you, I would... / Why don’t you...? / You should definitely...', 'Совет: If I were you, I would... / Why don’t you...? / You should definitely...'),
        L('Запрошення: Would you like to...? / How about coming to...?', 'Приглашение: Would you like to...? / How about coming to...?'),
        L('Реакція на новини: That’s great news! / I’m so sorry to hear that. / Good luck with...!', 'Реакция на новости: That’s great news! / I’m so sorry to hear that. / Good luck with...!'),
        L('Розповідь про себе: Guess what! / I’ve just... / Last weekend I...', 'Рассказ о себе: Guess what! / I’ve just... / Last weekend I...'),
        L('Подяка: Thanks a lot for... / It was really kind of you to...', 'Благодарность: Thanks a lot for... / It was really kind of you to...'),
      ],
    },
    { h: L('Зразок листа', 'Образец письма') },
    {
      p: L(
        'Завдання: твій друг Sam зі США запитує, як ти проводиш вихідні, і просить порадити, що подивитися у твоїй країні влітку. Ось зразок відповіді від Emily з Шотландії. Напиши відповідь (100-150 слів).',
        'Задание: твой друг Sam из США спрашивает, как ты проводишь выходные, и просит посоветовать, что посмотреть в твоей стране летом. Вот образец ответа от Emily из Шотландии. Напиши ответ (100-150 слов).',
      ),
    },
    {
      p: 'Hi Sam, Thanks for your email! It was great to hear that you are coming to Scotland in July. You asked me about my weekends. On Saturdays I usually have a long breakfast with my family and then meet my friends in the park. We play volleyball or just hang out and chat. On Sundays I try to read something in English and get ready for the new week. As for your trip, I would definitely recommend Edinburgh. The old town is beautiful, and there are lots of cosy cafés. If you like nature, why don’t you visit the Highlands? The mountain views are amazing and the air is so fresh. By the way, would you like to go hiking together? Write back soon and tell me your plans! Best wishes, Emily',
    },
    { pagebreak: true },
    { h: L('2. Абзац-думка (opinion paragraph): структура', '2. Абзац-мнение (opinion paragraph): структура') },
    {
      list: [
        L('Тема і твоя думка (1 речення): In my opinion, ... / I strongly believe that ...', 'Тема и твое мнение (1 предложение): In my opinion, ... / I strongly believe that ...'),
        L('Аргумент 1 з прикладом: Firstly, ... For example, ...', 'Аргумент 1 с примером: Firstly, ... For example, ...'),
        L('Аргумент 2 з прикладом: Secondly, ... For instance, ...', 'Аргумент 2 с примером: Secondly, ... For instance, ...'),
        L('Інша думка (за бажанням): Some people think that ... However, ...', 'Другое мнение (по желанию): Some people think that ... However, ...'),
        L('Висновок, повтор думки іншими словами: To sum up, ... / That is why I think ...', 'Вывод, повтор мнения другими словами: To sum up, ... / That is why I think ...'),
      ],
    },
    { h: L('Слова-зв’язки', 'Слова-связки') },
    {
      table: {
        head: [L('Навіщо', 'Зачем'), L('Слова', 'Слова')],
        rows: [
          [L('Почати думку', 'Начать мнение'), 'In my opinion, / I think that / Personally, / As far as I am concerned,'],
          [L('Перелічити', 'Перечислить'), 'Firstly, / Secondly, / Finally, / What is more, / Also,'],
          [L('Протиставити', 'Противопоставить'), 'However, / On the other hand, / Although / but'],
          [L('Навести приклад', 'Привести пример'), 'For example, / For instance, / such as'],
          [L('Пояснити причину', 'Объяснить причину'), 'because / as / because of / that is why'],
          [L('Показати наслідок', 'Показать следствие'), 'so / as a result, / therefore,'],
          [L('Підсумувати', 'Подвести итог'), 'To sum up, / In conclusion, / All in all,'],
        ],
      },
    },
    { h: L('Зразок абзацу-думки', 'Образец абзаца-мнения') },
    { p: L('Тема: Should students have less homework?', 'Тема: Should students have less homework?') },
    {
      p: 'In my opinion, students should have less homework, but it should not disappear completely. Firstly, many teenagers spend six or seven hours at school, and after that they also need time for sport, hobbies and rest. For example, my friend often finishes her homework after eleven at night, so she feels tired the next day. Secondly, when there is less homework, students can choose tasks that really help them, such as reading or practising a skill they find difficult. Some people think that more homework means better results. However, I believe that short, regular practice is more useful than long tasks that nobody enjoys. To sum up, a small amount of useful homework is better than a lot of homework that makes students stressed.',
    },
    { pagebreak: true },
    { h: L('Чек-лист самоперевірки', 'Чек-лист самопроверки') },
    {
      check: [
        L('Я відповів(ла) на всі пункти завдання', 'Я ответил(а) на все пункты задания'),
        L('Кількість слів відповідає вимогам', 'Количество слов соответствует требованиям'),
        L('Є привітання, вступ, основна частина, завершення і підпис (для листа)', 'Есть приветствие, вступление, основная часть, завершение и подпись (для письма)'),
        L('Моя думка чітко сказана на початку і в кінці (для абзацу-думки)', 'Мое мнение четко сказано в начале и в конце (для абзаца-мнения)'),
        L('Кожен аргумент має приклад', 'У каждого аргумента есть пример'),
        L('Я використав(ла) щонайменше 4 різні слова-зв’язки', 'Я использовал(а) минимум 4 разных слова-связки'),
        L('Стиль відповідає адресату: розмовний для друга, нейтральний для думки', 'Стиль соответствует адресату: разговорный для друга, нейтральный для мнения'),
        L('Перевірив(ла) часи дієслів і закінчення -s у he / she / it', 'Проверил(а) времена глаголов и окончание -s в he / she / it'),
        L('Перевірив(ла) артиклі, прийменники та великі літери (I, назви, дні тижня)', 'Проверил(а) артикли, предлоги и заглавные буквы (I, названия, дни недели)'),
        L('Немає повторів одного й того самого слова в сусідніх реченнях', 'Нет повторов одного и того же слова в соседних предложениях'),
      ],
    },
    { h: L('8 лайфхаків, за які додають бали', '8 лайфхаков, за которые добавляют баллы') },
    {
      table: {
        head: [L('Як правильно', 'Как правильно'), L('Чому так', 'Почему так')],
        rows: [
          ['Dear Sam, / Hi Sam,', L('Після звертання кома, а не знак оклику', 'После обращения запятая, а не восклицательный знак')],
          ['Guess what! / The big news is that...', L('Почни з живої новини, а не з оголошення теми', 'Начни с живой новости, а не с объявления темы')],
          ['In my opinion, school uniform is useful.', L('Думку вводимо однією фразою: In my opinion або I think', 'Мнение вводим одной фразой: In my opinion или I think')],
          ['Firstly, ... Secondly, ... Finally, ...', L('Кожна зв’язка один раз, так текст звучить зібрано', 'Каждая связка один раз, так текст звучит собранно')],
          ['I like it because it is fun.', L('because стоїть усередині речення, після головної думки', 'because стоит внутри предложения, после главной мысли')],
          ['I really like it.', L('Перед дієсловом: really, а very залишаємо для прикметників', 'Перед глаголом: really, а very оставляем для прилагательных')],
          ['It was fascinating.', L('Одне сильне слово краще за very very', 'Одно сильное слово лучше, чем very very')],
          ['Best wishes, Emily', L('Підпис: прощання, кома, нижче твоє ім’я', 'Подпись: прощание, запятая, ниже твое имя')],
        ],
      },
    },
    { h: L('Заміни просте слово сильнішим', 'Замени простое слово более сильным') },
    {
      table: {
        head: [L('Замість', 'Вместо'), L('Краще', 'Лучше')],
        rows: [
          ['good', 'great, excellent, useful, helpful'],
          ['bad', 'awful, terrible, disappointing'],
          ['very big', 'huge, enormous'],
          ['very tired', 'exhausted'],
          ['very interesting', 'fascinating, exciting'],
          ['a lot of', 'plenty of, lots of, a wide range of'],
          ['think', 'believe, feel, am sure'],
          ['also', 'what is more, moreover, besides'],
        ],
      },
    },
    {
      tasks: {
        title: L('Встав зв’язку: Firstly, However, For example, because, so, To sum up, What is more, Although', 'Вставь связку: Firstly, However, For example, because, so, To sum up, What is more, Although'),
        items: [
          '1. ___, sport keeps us healthy.',
          '2. I love summer ___ I can swim every day.',
          '3. Phones are useful. ___, they can be a distraction.',
          '4. Many teens have hobbies. ___, my friend builds robots.',
          '5. It was raining, ___ we stayed at home.',
          '6. ___ it was late, we finished the project.',
          '7. Reading is fun. ___, it improves your vocabulary.',
          '8. ___, I believe that homework should be shorter.',
        ],
      },
    },
    { h: L('10 тем для тренування', '10 тем для тренировки') },
    {
      list: [
        L('Лист: розкажи другові про свій день народження.', 'Письмо: расскажи другу о своем дне рождения.'),
        L('Лист: порадь другові, як підготуватися до іспиту.', 'Письмо: посоветуй другу, как подготовиться к экзамену.'),
        L('Лист: запроси друга на вихідні до себе.', 'Письмо: пригласи друга к себе на выходные.'),
        L('Лист: розкажи про свою школу і улюблений предмет.', 'Письмо: расскажи о своей школе и любимом предмете.'),
        L('Лист: опиши подорож, яка тобі запам’яталася.', 'Письмо: опиши поездку, которая тебе запомнилась.'),
        'Opinion: Should mobile phones be allowed at school?',
        'Opinion: Is it better to live in a city or in the countryside?',
        'Opinion: Are online lessons as good as lessons at school?',
        'Opinion: Should teenagers have a part-time job?',
        'Opinion: Do we need to learn foreign languages if we have translators?',
      ],
    },
    {
      answers: {
        title: L('Ключі: зв’язки', 'Ключи: связки'),
        items: ['1 Firstly', '2 because', '3 However', '4 For example', '5 so', '6 Although', '7 What is more', '8 To sum up'],
      },
    },
    { h: L('Спробуй сам(а)', 'Попробуй сам(а)') },
    {
      p: L(
        'Обери одну тему: 1) Лист другові про новий гурток або хобі, яке ти почав(ла). 2) Абзац-думка: Is it better to study alone or with friends?',
        'Выбери одну тему: 1) Письмо другу о новом кружке или хобби, которое ты начал(а). 2) Абзац-мнение: Is it better to study alone or with friends?',
      ),
    },
    { lines: 16 },
  ],
};

export const EXTRAS: PrintDoc[] = [TENSES, WRITING];

