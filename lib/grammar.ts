// Теми граматики Murly. Один формат для всіх сторінок /grammar/*
export type GrammarQuiz = { q: string; a: string; options: string[]; why?: string };
export type GrammarTopic = {
  slug: string;
  title: string;
  uk: string; // назва українською
  level: 'A1' | 'A2' | 'B1' | 'B2';
  icon: string;
  color: 'lime' | 'mustard' | 'sky' | 'tomato';
  lead: string;
  formula: { sign: string; text: string; example: string }[];
  uses: { title: string; example: string; uk: string }[];
  markers?: string[];
  mistakes: { wrong: string; right: string; note: string }[];
  tip: string;
  quiz: GrammarQuiz[];
};

export const GRAMMAR: GrammarTopic[] = [
  {
    slug: 'present-simple', title: 'Present Simple', uk: 'Теперішній простий час', level: 'A1', icon: 'd-clock', color: 'lime',
    lead: 'Звички, факти і розклади. Те, що відбувається регулярно або завжди правда.',
    formula: [
      { sign: '+', text: 'I / you / we / they + V; he / she / it + V-s', example: 'She plays tennis.' },
      { sign: '−', text: 'don’t / doesn’t + V', example: 'He doesn’t eat meat.' },
      { sign: '?', text: 'Do / Does + підмет + V?', example: 'Do you like pizza?' },
    ],
    uses: [
      { title: 'Звички і регулярні дії', example: 'I get up at 7 every day.', uk: 'Я встаю о 7 щодня.' },
      { title: 'Факти і загальні істини', example: 'Water boils at 100 °C.', uk: 'Вода кипить при 100 °C.' },
      { title: 'Розклади', example: 'The train leaves at 9:15.', uk: 'Потяг відправляється о 9:15.' },
    ],
    markers: ['always', 'usually', 'often', 'sometimes', 'never', 'every day', 'on Mondays'],
    mistakes: [
      { wrong: 'He play football.', right: 'He plays football.', note: 'Для he / she / it додаємо -s.' },
      { wrong: 'She doesn’t likes it.', right: 'She doesn’t like it.', note: 'Після doesn’t дієслово без -s: закінчення вже «забрав» does.' },
    ],
    tip: 'He, she, it: в Present Simple «шипить». Запам’ятай: -s з’являється або в дієслові (plays), або в допоміжному (does), але ніколи в обох.',
    quiz: [
      { q: 'My sister ___ in London.', a: 'lives', options: ['live', 'lives', 'is living', 'living'] },
      { q: '___ your dad work on Saturdays?', a: 'Does', options: ['Do', 'Does', 'Is', 'Are'] },
      { q: 'We ___ watch TV in the morning.', a: 'don’t', options: ['doesn’t', 'don’t', 'aren’t', 'not'] },
      { q: 'The shop ___ at 8 a.m.', a: 'opens', options: ['open', 'opens', 'is open', 'opening'] },
      { q: 'He never ___ coffee.', a: 'drinks', options: ['drink', 'drinks', 'drinking', 'is drink'] },
    ],
  },
  {
    slug: 'present-continuous', title: 'Present Continuous', uk: 'Теперішній тривалий час', level: 'A1', icon: 'd-bolt', color: 'mustard',
    lead: 'Те, що відбувається прямо зараз або в цей період, а також плани на найближче майбутнє.',
    formula: [
      { sign: '+', text: 'am / is / are + V-ing', example: 'I am reading.' },
      { sign: '−', text: 'am not / isn’t / aren’t + V-ing', example: 'They aren’t listening.' },
      { sign: '?', text: 'Am / Is / Are + підмет + V-ing?', example: 'Is she sleeping?' },
    ],
    uses: [
      { title: 'Дія відбувається зараз', example: 'Look! It’s raining.', uk: 'Дивись! Іде дощ.' },
      { title: 'Тимчасова ситуація', example: 'I’m staying with my aunt this week.', uk: 'Цього тижня я живу в тітки.' },
      { title: 'Домовлені плани', example: 'We’re meeting Max tomorrow.', uk: 'Завтра ми зустрічаємося з Максом.' },
    ],
    markers: ['now', 'right now', 'at the moment', 'Look!', 'Listen!', 'this week', 'today'],
    mistakes: [
      { wrong: 'I reading now.', right: 'I am reading now.', note: 'Без am / is / are речення не працює.' },
      { wrong: 'I am knowing the answer.', right: 'I know the answer.', note: 'Дієслова стану (know, like, want, believe) зазвичай не вживаються з -ing.' },
    ],
    tip: 'Бачиш now, look або listen? Майже завжди потрібен Continuous. Але know, want, like і love «не люблять» -ing.',
    quiz: [
      { q: 'Be quiet! The baby ___.', a: 'is sleeping', options: ['sleeps', 'is sleeping', 'sleep', 'are sleeping'] },
      { q: 'They ___ football right now.', a: 'are playing', options: ['play', 'plays', 'are playing', 'is playing'] },
      { q: 'I ___ what you mean.', a: 'understand', options: ['am understanding', 'understand', 'understanding', 'is understand'] },
      { q: '___ you doing your homework?', a: 'Are', options: ['Do', 'Is', 'Are', 'Does'] },
      { q: 'She ___ to London tomorrow. Tickets are booked.', a: 'is flying', options: ['flies', 'is flying', 'fly', 'flying'] },
    ],
  },
  {
    slug: 'past-simple', title: 'Past Simple', uk: 'Минулий простий час', level: 'A2', icon: 'e-cal', color: 'sky',
    lead: 'Завершені дії в минулому, коли відомо, коли саме це було.',
    formula: [
      { sign: '+', text: 'V-ed або друга форма неправильного дієслова', example: 'I watched a film. She went home.' },
      { sign: '−', text: 'didn’t + V', example: 'We didn’t go out.' },
      { sign: '?', text: 'Did + підмет + V?', example: 'Did you see him?' },
    ],
    uses: [
      { title: 'Завершена дія в минулому', example: 'I visited Edinburgh last summer.', uk: 'Я їздив до Единбурга минулого літа.' },
      { title: 'Послідовність подій', example: 'He opened the door, looked around and left.', uk: 'Він відчинив двері, озирнувся і пішов.' },
    ],
    markers: ['yesterday', 'last week', 'ago', 'in 2020', 'when I was a child'],
    mistakes: [
      { wrong: 'Did you went there?', right: 'Did you go there?', note: 'Після did завжди перша форма дієслова.' },
      { wrong: 'I didn’t saw it.', right: 'I didn’t see it.', note: 'Минуле вже «сидить» у did. Друга форма не потрібна.' },
    ],
    tip: 'Did, як і does, забирає на себе час. Тому після did дієслово завжди у звичайній формі: Did you go? I didn’t go.',
    quiz: [
      { q: 'I ___ my grandma yesterday.', a: 'visited', options: ['visit', 'visited', 'have visited', 'visiting'] },
      { q: 'We ___ to the sea last year.', a: 'went', options: ['go', 'goed', 'went', 'gone'] },
      { q: 'Did she ___ the message?', a: 'read', options: ['reads', 'read', 'readed', 'reading'] },
      { q: 'They ___ come to the party.', a: 'didn’t', options: ['don’t', 'didn’t', 'weren’t', 'not'] },
      { q: 'He ___ his phone two days ago.', a: 'lost', options: ['lose', 'losed', 'lost', 'has lost'] },
    ],
  },
  {
    slug: 'past-continuous', title: 'Past Continuous', uk: 'Минулий тривалий час', level: 'A2', icon: 'd-camera', color: 'tomato',
    lead: 'Дія, яка тривала в певний момент у минулому. Часто це «фон» для іншої події.',
    formula: [
      { sign: '+', text: 'was / were + V-ing', example: 'I was walking home.' },
      { sign: '−', text: 'wasn’t / weren’t + V-ing', example: 'They weren’t listening.' },
      { sign: '?', text: 'Was / Were + підмет + V-ing?', example: 'Were you sleeping?' },
    ],
    uses: [
      { title: 'Дія в конкретний момент минулого', example: 'At 8 p.m. I was having dinner.', uk: 'О 8 вечора я вечеряв.' },
      { title: 'Тривала дія, яку перервали', example: 'I was taking a shower when the phone rang.', uk: 'Я приймав душ, коли задзвонив телефон.' },
      { title: 'Дві дії паралельно', example: 'She was cooking while he was cleaning.', uk: 'Вона готувала, поки він прибирав.' },
    ],
    markers: ['at 5 o’clock yesterday', 'while', 'when', 'all evening'],
    mistakes: [
      { wrong: 'When he called, I watched TV.', right: 'When he called, I was watching TV.', note: 'Довга дія, що вже тривала, ставиться в Continuous.' },
    ],
    tip: 'Уяви кадр з фільму: фон (was doing) і подія, що його перериває (did). While зазвичай з Continuous, when з Past Simple.',
    quiz: [
      { q: 'At 9 p.m. yesterday we ___ a film.', a: 'were watching', options: ['watched', 'were watching', 'was watching', 'watch'] },
      { q: 'I ___ home when I met Anna.', a: 'was walking', options: ['walked', 'was walking', 'were walking', 'walk'] },
      { q: 'While she was reading, he ___ dinner.', a: 'was cooking', options: ['cooked', 'cooks', 'was cooking', 'were cooking'] },
      { q: 'The lights went out while we ___.', a: 'were eating', options: ['ate', 'were eating', 'was eating', 'eat'] },
    ],
  },
  {
    slug: 'present-perfect', title: 'Present Perfect', uk: 'Теперішній доконаний час', level: 'B1', icon: 'd-spark', color: 'lime',
    lead: 'Минула дія, результат якої важливий зараз. Час не вказаний.',
    formula: [
      { sign: '+', text: 'have / has + V3 (третя форма)', example: 'I have finished.' },
      { sign: '−', text: 'haven’t / hasn’t + V3', example: 'She hasn’t called yet.' },
      { sign: '?', text: 'Have / Has + підмет + V3?', example: 'Have you ever been to Paris?' },
    ],
    uses: [
      { title: 'Досвід у житті', example: 'I have never tried sushi.', uk: 'Я ніколи не пробував суші.' },
      { title: 'Результат зараз', example: 'I’ve lost my keys.', uk: 'Я загубив ключі (і досі не маю їх).' },
      { title: 'Від минулого до тепер', example: 'We have lived here for five years.', uk: 'Ми живемо тут уже п’ять років.' },
    ],
    markers: ['ever', 'never', 'already', 'yet', 'just', 'for', 'since', 'so far'],
    mistakes: [
      { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', note: 'Є конкретний час у минулому, значить Past Simple.' },
      { wrong: 'I live here since 2020.', right: 'I have lived here since 2020.', note: 'Since і for з тривалістю до тепер вимагають Perfect.' },
    ],
    tip: 'Yesterday, last week, ago: це Past Simple. Ever, never, already, yet, just: це Present Perfect.',
    quiz: [
      { q: 'I ___ this film three times.', a: 'have seen', options: ['saw', 'have seen', 'has seen', 'see'] },
      { q: 'She ___ to London last year.', a: 'went', options: ['has gone', 'went', 'has been', 'goes'] },
      { q: 'Have you ___ been abroad?', a: 'ever', options: ['ever', 'yet', 'ago', 'last'] },
      { q: 'We have known each other ___ 2019.', a: 'since', options: ['for', 'since', 'from', 'ago'] },
      { q: 'He hasn’t finished his project ___.', a: 'yet', options: ['already', 'just', 'yet', 'ever'] },
    ],
  },
  {
    slug: 'future-forms', title: 'Will vs Going to', uk: 'Майбутній час', level: 'A2', icon: 'd-rocket', color: 'mustard',
    lead: 'Два головні способи говорити про майбутнє: спонтанне рішення чи план.',
    formula: [
      { sign: 'will', text: 'will + V', example: 'I’ll help you.' },
      { sign: 'going to', text: 'am / is / are going to + V', example: 'I’m going to study medicine.' },
      { sign: '−', text: 'won’t + V; am not / isn’t / aren’t going to + V', example: 'It won’t take long.' },
    ],
    uses: [
      { title: 'Рішення в момент мовлення (will)', example: 'It’s cold. I’ll close the window.', uk: 'Холодно. Я зачиню вікно.' },
      { title: 'Обіцянки і прогнози-думки (will)', example: 'I think you’ll pass the exam.', uk: 'Думаю, ти складеш іспит.' },
      { title: 'Заздалегідь вирішений план (going to)', example: 'We’re going to buy a dog.', uk: 'Ми збираємося купити собаку.' },
      { title: 'Прогноз за ознаками зараз (going to)', example: 'Look at those clouds! It’s going to rain.', uk: 'Глянь на хмари! Зараз піде дощ.' },
    ],
    markers: ['tomorrow', 'next week', 'soon', 'I think', 'probably', 'in 2030'],
    mistakes: [
      { wrong: 'I will to call you.', right: 'I will call you.', note: 'Після will частка to не потрібна.' },
    ],
    tip: 'Вирішив щойно: will. Вирішив раніше: going to. Бачиш доказ просто зараз (хмари, гол майже забитий): going to.',
    quiz: [
      { q: 'The phone is ringing. I ___ answer it.', a: 'will', options: ['will', 'am going to', 'am', 'will to'] },
      { q: 'We ___ visit Grandma this weekend. We bought tickets.', a: 'are going to', options: ['will', 'are going to', 'go', 'shall to'] },
      { q: 'Look out! You ___ fall!', a: 'are going to', options: ['will', 'are going to', 'fall', 'would'] },
      { q: 'I promise I ___ tell anyone.', a: 'won’t', options: ['won’t', 'am not going', 'don’t', 'not will'] },
    ],
  },
  {
    slug: 'articles', title: 'Articles: a, an, the', uk: 'Артиклі', level: 'A1', icon: 'e-abc', color: 'sky',
    lead: 'Маленькі слова, які показують, про що мова: про щось нове чи вже відоме.',
    formula: [
      { sign: 'a', text: 'перед приголосним звуком', example: 'a cat, a university' },
      { sign: 'an', text: 'перед голосним звуком', example: 'an apple, an hour' },
      { sign: 'the', text: 'конкретне, відоме або єдине', example: 'the sun, the book on the table' },
    ],
    uses: [
      { title: 'Згадуємо вперше: a / an', example: 'I saw a dog in the park.', uk: 'Я бачив (якогось) собаку в парку.' },
      { title: 'Вже відоме: the', example: 'The dog was very big.', uk: 'Той собака був дуже великий.' },
      { title: 'Єдине у своєму роді: the', example: 'the moon, the internet', uk: 'місяць, інтернет' },
      { title: 'Без артикля: загальне у множині', example: 'Cats like milk.', uk: 'Коти люблять молоко (усі коти).' },
    ],
    mistakes: [
      { wrong: 'a hour', right: 'an hour', note: 'Важить звук, а не буква: h не читається, слово починається з голосного звуку.' },
      { wrong: 'I am student.', right: 'I am a student.', note: 'Професія чи роль в однині потребує a / an.' },
    ],
    tip: 'Дивись на звук: a university (юніверсіті, приголосний «й»), але an umbrella. І an hour, бо h німа.',
    quiz: [
      { q: 'She is ___ engineer.', a: 'an', options: ['a', 'an', 'the', 'без артикля'] },
      { q: '___ sun rises in the east.', a: 'The', options: ['A', 'An', 'The', 'без артикля'] },
      { q: 'I need ___ new phone.', a: 'a', options: ['a', 'an', 'the', 'без артикля'] },
      { q: 'It took me ___ hour to get there.', a: 'an', options: ['a', 'an', 'the', 'без артикля'] },
      { q: 'He goes to ___ university in Edinburgh.', a: 'a', options: ['a', 'an', 'the', 'без артикля'] },
    ],
  },
  {
    slug: 'comparatives-superlatives', title: 'Comparatives & Superlatives', uk: 'Ступені порівняння', level: 'A2', icon: 'e-trophy', color: 'tomato',
    lead: 'Як сказати «більший», «найбільший» і порівняти будь-що.',
    formula: [
      { sign: 'коротке', text: 'adj + -er / the + adj + -est', example: 'tall → taller → the tallest' },
      { sign: 'довге', text: 'more + adj / the most + adj', example: 'interesting → more interesting → the most interesting' },
      { sign: 'винятки', text: 'good, bad, far', example: 'better / the best; worse / the worst; further / the furthest' },
    ],
    uses: [
      { title: 'Порівняння двох: than', example: 'My brother is older than me.', uk: 'Мій брат старший за мене.' },
      { title: 'Найкращий з групи: the', example: 'It’s the best day of my life.', uk: 'Це найкращий день мого життя.' },
      { title: 'Однакові: as … as', example: 'She is as tall as her mum.', uk: 'Вона така ж висока, як її мама.' },
    ],
    mistakes: [
      { wrong: 'more bigger', right: 'bigger', note: 'Або -er, або more. Ніколи разом.' },
      { wrong: 'He is taller then me.', right: 'He is taller than me.', note: 'Than (ніж) і then (потім) різні слова.' },
      { wrong: 'the most good', right: 'the best', note: 'good має свої форми: better, the best.' },
    ],
    tip: 'Короткі слова (1 склад) беруть -er / -est, довгі (3+ склади) беруть more / most. Закінчення на -y: happy → happier → the happiest.',
    quiz: [
      { q: 'This test is ___ than the last one.', a: 'easier', options: ['easyer', 'easier', 'more easy', 'easiest'] },
      { q: 'It’s the ___ film I’ve ever seen.', a: 'worst', options: ['baddest', 'worse', 'worst', 'most bad'] },
      { q: 'Maths is ___ than history for me.', a: 'more difficult', options: ['difficulter', 'more difficult', 'most difficult', 'difficultest'] },
      { q: 'London is ___ city in the UK.', a: 'the biggest', options: ['bigger', 'the bigest', 'the biggest', 'more big'] },
      { q: 'My bag is as heavy ___ yours.', a: 'as', options: ['than', 'as', 'like', 'then'] },
    ],
  },
  {
    slug: 'conditionals', title: 'Conditionals', uk: 'Умовні речення', level: 'B1', icon: 'd-bulb', color: 'lime',
    lead: 'Речення з if: від реальних фактів до уявних ситуацій.',
    formula: [
      { sign: '0', text: 'If + Present Simple, Present Simple', example: 'If you heat ice, it melts.' },
      { sign: '1', text: 'If + Present Simple, will + V', example: 'If it rains, we’ll stay home.' },
      { sign: '2', text: 'If + Past Simple, would + V', example: 'If I had money, I would travel.' },
      { sign: '3', text: 'If + Past Perfect, would have + V3', example: 'If I had studied, I would have passed.' },
    ],
    uses: [
      { title: 'Zero: завжди правда', example: 'If you mix red and blue, you get purple.', uk: 'Якщо змішати червоний і синій, вийде фіолетовий.' },
      { title: 'First: реальне майбутнє', example: 'If you hurry, you’ll catch the bus.', uk: 'Якщо поспішиш, встигнеш на автобус.' },
      { title: 'Second: уявне зараз', example: 'If I were you, I’d apologise.', uk: 'На твоєму місці я б вибачився.' },
      { title: 'Third: уявне минуле', example: 'If we had left earlier, we wouldn’t have missed the train.', uk: 'Якби ми вийшли раніше, ми б не запізнилися на потяг.' },
    ],
    mistakes: [
      { wrong: 'If it will rain, we will stay.', right: 'If it rains, we will stay.', note: 'Після if will не ставимо.' },
      { wrong: 'If I would have time, I would go.', right: 'If I had time, I would go.', note: 'Would тільки в головній частині, не після if.' },
    ],
    tip: 'Правило «без will і would після if» рятує половину балів у цій темі. If I were you: так правильно для всіх осіб.',
    quiz: [
      { q: 'If you ___ water to 100 °C, it boils.', a: 'heat', options: ['heat', 'will heat', 'heated', 'would heat'] },
      { q: 'If it ___ tomorrow, we’ll stay at home.', a: 'rains', options: ['will rain', 'rains', 'rained', 'would rain'] },
      { q: 'If I ___ a million dollars, I would buy an island.', a: 'had', options: ['have', 'had', 'will have', 'would have'] },
      { q: 'If I were you, I ___ talk to her.', a: 'would', options: ['will', 'would', 'am', 'did'] },
      { q: 'If he had studied, he ___ the exam.', a: 'would have passed', options: ['would pass', 'will pass', 'would have passed', 'passed'] },
    ],
  },
  {
    slug: 'passive-voice', title: 'Passive Voice', uk: 'Пасивний стан', level: 'B1', icon: 'd-robot', color: 'mustard',
    lead: 'Коли важливо, що сталося, а не хто це зробив.',
    formula: [
      { sign: 'формула', text: 'be (у потрібному часі) + V3', example: 'The cake was eaten.' },
      { sign: 'present', text: 'am / is / are + V3', example: 'English is spoken here.' },
      { sign: 'past', text: 'was / were + V3', example: 'The bridge was built in 1990.' },
      { sign: 'future', text: 'will be + V3', example: 'The results will be announced tomorrow.' },
    ],
    uses: [
      { title: 'Виконавець невідомий', example: 'My bike was stolen.', uk: 'Мій велосипед вкрали.' },
      { title: 'Виконавець неважливий', example: 'This phone is made in Korea.', uk: 'Цей телефон зроблено в Кореї.' },
      { title: 'Хочемо назвати виконавця: by', example: 'Harry Potter was written by J. K. Rowling.', uk: '«Гаррі Поттера» написала Дж. К. Роулінг.' },
    ],
    mistakes: [
      { wrong: 'The house was build in 1950.', right: 'The house was built in 1950.', note: 'Потрібна третя форма: build → built.' },
      { wrong: 'The letter sent yesterday.', right: 'The letter was sent yesterday.', note: 'Без be пасив не утворюється.' },
    ],
    tip: 'Знайди be і подивись на його час: is / are (зараз), was / were (минуле), will be (майбутнє). Друга частина завжди V3.',
    quiz: [
      { q: 'This song ___ by millions of people.', a: 'is loved', options: ['loves', 'is loved', 'is love', 'loved'] },
      { q: 'The Eiffel Tower ___ in 1889.', a: 'was built', options: ['built', 'was built', 'is built', 'was build'] },
      { q: 'The winners ___ next week.', a: 'will be announced', options: ['will announce', 'will be announced', 'are announce', 'announced'] },
      { q: 'These photos were taken ___ my brother.', a: 'by', options: ['from', 'by', 'with', 'of'] },
    ],
  },
  {
    slug: 'past-perfect', title: 'Past Perfect', uk: 'Минулий доконаний час', level: 'B1', icon: 'e-book', color: 'tomato',
    lead: 'Дія, яка сталася раніше за іншу дію в минулому. «Минуле минулого».',
    formula: [
      { sign: '+', text: 'had + V3', example: 'She had left before I came.' },
      { sign: '−', text: 'hadn’t + V3', example: 'We hadn’t seen the film before.' },
      { sign: '?', text: 'Had + підмет + V3?', example: 'Had you finished your homework?' },
    ],
    uses: [
      { title: 'Що сталося раніше', example: 'When we arrived, the film had started.', uk: 'Коли ми прийшли, фільм уже почався.' },
      { title: 'Після before, after, by the time', example: 'By the time she called, I had gone to bed.', uk: 'Коли вона подзвонила, я вже ліг спати.' },
      { title: 'Третій тип умовних речень', example: 'If I had known, I would have helped.', uk: 'Якби я знав, я б допоміг.' },
    ],
    markers: ['already', 'just', 'before', 'after', 'by the time', 'never ... before'],
    mistakes: [
      { wrong: 'When I came, she already left.', right: 'When I came, she had already left.', note: 'Для дії, що сталася раніше за іншу в минулому, беремо had + V3.' },
      { wrong: 'I had went there.', right: 'I had gone there.', note: 'Після had тільки третя форма: gone, seen, done.' },
    ],
    tip: 'Намалюй лінію часу з двома подіями в минулому. Та, що була першою, отримує had. Якщо порядок і так зрозумілий (I woke up and had breakfast), залишай Past Simple.',
    quiz: [
      { q: 'When we got to the station, the train ___.', a: 'had left', options: ['left', 'had left', 'has left', 'leaves'] },
      { q: 'He couldn’t pay because he ___ his wallet.', a: 'had lost', options: ['had lost', 'has lost', 'loses', 'is losing'] },
      { q: 'Had you ever ___ snow before you moved to Scotland?', a: 'seen', options: ['saw', 'seen', 'see', 'seeing'] },
      { q: 'By the time Mum came home, we ___ the whole cake.', a: 'had eaten', options: ['eat', 'had eaten', 'have eaten', 'are eating'] },
      { q: 'She was happy because she ___ the exam.', a: 'had passed', options: ['has passed', 'had passed', 'passes', 'will pass'] },
    ],
  },
  {
    slug: 'present-perfect-continuous', title: 'Present Perfect Continuous', uk: 'Теперішній доконано-тривалий час', level: 'B1', icon: 'e-flame', color: 'sky',
    lead: 'Дія почалася в минулому і триває досі або щойно закінчилась. Важливо, як довго.',
    formula: [
      { sign: '+', text: 'have / has been + V-ing', example: 'I have been waiting for an hour.' },
      { sign: '−', text: 'haven’t / hasn’t been + V-ing', example: 'She hasn’t been sleeping well.' },
      { sign: '?', text: 'Have / Has + підмет + been + V-ing?', example: 'How long have you been learning English?' },
    ],
    uses: [
      { title: 'Як довго триває дія', example: 'We have been living here for five years.', uk: 'Ми живемо тут уже п’ять років.' },
      { title: 'Видно результат щойно закінченої дії', example: 'Your eyes are red. Have you been crying?', uk: 'У тебе червоні очі. Ти плакав?' },
      { title: 'Останнім часом', example: 'I have been reading a lot lately.', uk: 'Останнім часом я багато читаю.' },
    ],
    markers: ['for', 'since', 'how long', 'all day', 'lately', 'recently'],
    mistakes: [
      { wrong: 'I am waiting for an hour.', right: 'I have been waiting for an hour.', note: 'Коли кажемо, скільки часу дія триває до цього моменту, беремо have been + V-ing.' },
      { wrong: 'I have been knowing him for years.', right: 'I have known him for years.', note: 'Дієслова стану (know, like, want) не вживаємо з -ing: тут Present Perfect.' },
    ],
    tip: 'Питання How long...? майже завжди веде до have been + V-ing. А для know, like, believe бери простий Present Perfect.',
    quiz: [
      { q: 'I ___ for you for twenty minutes!', a: 'have been waiting', options: ['am waiting', 'have been waiting', 'waited', 'wait'] },
      { q: 'How long ___ you been learning English?', a: 'have', options: ['have', 'are', 'did', 'has'] },
      { q: 'She is tired because she ___ all morning.', a: 'has been running', options: ['runs', 'has been running', 'is run', 'run'] },
      { q: 'We ___ here since 2020.', a: 'have been living', options: ['live', 'are living', 'have been living', 'lived'] },
      { q: 'I ___ him since we were kids.', a: 'have known', options: ['have been knowing', 'have known', 'know', 'am knowing'] },
    ],
  },
  {
    slug: 'reported-speech', title: 'Reported Speech', uk: 'Непряма мова', level: 'B1', icon: 'd-chat', color: 'lime',
    lead: 'Як переказати чужі слова: час робить крок назад у минуле.',
    formula: [
      { sign: '1', text: 'said (that) + речення', example: 'He said (that) he was tired.' },
      { sign: '2', text: 'told + кого + (that) + речення', example: 'She told me she liked the film.' },
      { sign: '?', text: 'asked + if / whether', example: 'He asked if I was ready.' },
    ],
    uses: [
      { title: 'Крок назад у часі', example: '“I am tired.” → He said he was tired.', uk: 'Він сказав, що втомився.' },
      { title: 'Питання без інверсії', example: '“Where do you live?” → She asked where I lived.', uk: 'Вона запитала, де я живу.' },
      { title: 'Прохання і накази', example: '“Close the door.” → He told me to close the door.', uk: 'Він попросив мене зачинити двері.' },
    ],
    markers: ['said', 'told', 'asked', 'now → then', 'today → that day', 'tomorrow → the next day', 'here → there'],
    mistakes: [
      { wrong: 'She said me that she was busy.', right: 'She told me that she was busy.', note: 'Said вживаємо без «кому», а told завжди з «кому»: told me, told him.' },
      { wrong: 'He asked where did I live.', right: 'He asked where I lived.', note: 'У непрямому питанні звичайний порядок слів, без do і did.' },
    ],
    tip: 'Крок назад: am → was, will → would, can → could, Past Simple → had + V3. Якщо факт правдивий досі, час можна не змінювати: She said she lives in London.',
    quiz: [
      { q: '“I am hungry,” said Tom. → Tom said he ___ hungry.', a: 'was', options: ['is', 'was', 'were', 'be'] },
      { q: '“I will call you.” → She said she ___ call me.', a: 'would', options: ['will', 'would', 'can', 'does'] },
      { q: 'He ___ me that he was busy.', a: 'told', options: ['said', 'told', 'spoke', 'asked'] },
      { q: '“Do you like jazz?” → She asked me ___ I liked jazz.', a: 'if', options: ['that', 'if', 'do', 'what'] },
      { q: '“Close the window, please.” → He asked me ___ the window.', a: 'to close', options: ['close', 'to close', 'closing', 'closed'] },
    ],
  },
  {
    slug: 'there-is-there-are', title: 'There is / There are', uk: 'Речення «щось є»', level: 'A1', icon: 'd-home', color: 'mustard',
    lead: 'Кажемо, що щось є або знаходиться десь.',
    formula: [
      { sign: '+', text: 'there is + однина; there are + множина', example: 'There is a cat on the sofa.' },
      { sign: '−', text: 'there isn’t / there aren’t', example: 'There aren’t any eggs.' },
      { sign: '?', text: 'Is there...? / Are there...?', example: 'Is there a bank near here?' },
    ],
    uses: [
      { title: 'Що є в місці', example: 'There is a park near my house.', uk: 'Біля мого будинку є парк.' },
      { title: 'Скільки чогось', example: 'There are thirty students in our class.', uk: 'У нашому класі тридцять учнів.' },
      { title: 'Минулий час: was і were', example: 'There was a big tree here.', uk: 'Тут було велике дерево.' },
    ],
    markers: ['a / an', 'some', 'any', 'many', 'a lot of'],
    mistakes: [
      { wrong: 'There is two books.', right: 'There are two books.', note: 'Для множини беремо there are.' },
      { wrong: 'In my room is a desk.', right: 'There is a desk in my room.', note: 'Речення про те, що десь щось є, починаємо з there is / there are.' },
    ],
    tip: 'Українською ми починаємо з місця: «На столі є книжка». Англійською спершу there is, а місце в кінці: There is a book on the table.',
    quiz: [
      { q: 'There ___ a dog in the garden.', a: 'is', options: ['is', 'are', 'be', 'am'] },
      { q: 'There ___ three apples in the bag.', a: 'are', options: ['is', 'are', 'be', 'has'] },
      { q: '___ there any milk in the fridge?', a: 'Is', options: ['Is', 'Are', 'Do', 'Has'] },
      { q: 'There ___ any chairs in the room.', a: 'aren’t', options: ['isn’t', 'aren’t', 'not', 'no'] },
      { q: 'There ___ a lot of people at the party yesterday.', a: 'were', options: ['was', 'were', 'are', 'is'] },
    ],
  },
  {
    slug: 'modal-verbs', title: 'Modal verbs', uk: 'Модальні дієслова', level: 'A2', icon: 'd-lock', color: 'tomato',
    lead: 'Can, must, should і компанія: вміння, обов’язок, порада і дозвіл.',
    formula: [
      { sign: '+', text: 'модальне дієслово + V (без to)', example: 'You should see a doctor.' },
      { sign: '−', text: 'can’t / mustn’t / shouldn’t + V', example: 'You mustn’t run here.' },
      { sign: '?', text: 'Can / Should + підмет + V?', example: 'Can I open the window?' },
    ],
    uses: [
      { title: 'can: вміння і дозвіл', example: 'I can swim. Can I come in?', uk: 'Я вмію плавати. Можна зайти?' },
      { title: 'must / have to: обов’язок', example: 'I have to get up early on Mondays.', uk: 'По понеділках мені треба рано вставати.' },
      { title: 'should: порада', example: 'You should drink more water.', uk: 'Тобі варто пити більше води.' },
      { title: 'might / may: можливо', example: 'It might rain later.', uk: 'Пізніше, можливо, буде дощ.' },
    ],
    markers: ['can', 'could', 'must', 'have to', 'should', 'may', 'might'],
    mistakes: [
      { wrong: 'She can to swim.', right: 'She can swim.', note: 'Після модального дієслова to не ставимо (крім have to і ought to).' },
      { wrong: 'He cans play chess.', right: 'He can play chess.', note: 'Модальні дієслова не змінюються: he can, she must, it should.' },
    ],
    tip: 'Mustn’t і don’t have to схожі, але різні: mustn’t означає «не можна», а don’t have to означає «не обов’язково».',
    quiz: [
      { q: 'You ___ see a doctor if you feel bad.', a: 'should', options: ['should', 'can to', 'musts', 'have'] },
      { q: 'I ___ swim when I was five.', a: 'could', options: ['can', 'could', 'must', 'should'] },
      { q: 'You ___ use your phone during the test. It’s not allowed.', a: 'mustn’t', options: ['don’t have to', 'mustn’t', 'can', 'should'] },
      { q: 'Tomorrow is Sunday, so I ___ get up early.', a: 'don’t have to', options: ['mustn’t', 'don’t have to', 'can’t', 'shouldn’t'] },
      { q: '___ I borrow your pen, please?', a: 'Can', options: ['Can', 'Must', 'Should', 'Have'] },
    ],
  },
  {
    slug: 'much-many', title: 'Much, many, a lot of', uk: 'Слова «багато» і «мало»', level: 'A2', icon: 'd-cup', color: 'sky',
    lead: 'Як сказати «багато» і «мало» з різними іменниками.',
    formula: [
      { sign: '1', text: 'many + злічувані: books, friends', example: 'How many friends do you have?' },
      { sign: '2', text: 'much + незлічувані: water, time', example: 'I don’t have much time.' },
      { sign: '3', text: 'a lot of + будь-які', example: 'She has a lot of books and a lot of free time.' },
    ],
    uses: [
      { title: 'Питання: how many і how much', example: 'How much milk do we need?', uk: 'Скільки молока нам треба?' },
      { title: 'Заперечення: not much і not many', example: 'There aren’t many people here.', uk: 'Тут небагато людей.' },
      { title: 'Мало: few і little', example: 'I have a few friends and a little money.', uk: 'У мене є кілька друзів і трохи грошей.' },
    ],
    markers: ['many', 'much', 'a lot of', 'a few', 'a little', 'how many', 'how much'],
    mistakes: [
      { wrong: 'How much apples do you want?', right: 'How many apples do you want?', note: 'Яблука можна порахувати, тому how many.' },
      { wrong: 'I have many homeworks.', right: 'I have a lot of homework.', note: 'Homework, information, advice незлічувані: без -s, з much або a lot of.' },
    ],
    tip: 'Не знаєш, much чи many? У стверджувальному реченні сміливо кажи a lot of: воно підходить до всього.',
    quiz: [
      { q: 'How ___ brothers have you got?', a: 'many', options: ['many', 'much', 'a lot', 'little'] },
      { q: 'We don’t have ___ time.', a: 'much', options: ['many', 'much', 'few', 'a few'] },
      { q: 'There are ___ cars in the street today.', a: 'a lot of', options: ['much', 'a lot of', 'little', 'a little'] },
      { q: 'How ___ is this T-shirt?', a: 'much', options: ['many', 'much', 'lot', 'few'] },
      { q: 'I need ___ advice.', a: 'some', options: ['some', 'many', 'a few', 'an'] },
    ],
  },
];

export const getTopic = (slug: string) => GRAMMAR.find((t) => t.slug === slug);
