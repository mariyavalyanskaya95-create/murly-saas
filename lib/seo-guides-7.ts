// Розширені пояснення, частина 7: Conditionals (~21 000 пошуків разом), Past Continuous (~8 100), Future Simple і going to (~6 800).
import type { Guide } from './seo-guides';

type Ex = [string, string, string]; // англійська, uk, ru
const pick = (u: boolean) => ([en, uk, ru]: Ex) => [en, u ? uk : ru] as [string, string];

// ---------- Conditionals ----------
const COND_EX: Ex[] = [
  ['If you heat ice, it melts.', 'Якщо нагріти лід, він тане.', 'Если нагреть лёд, он тает.'],
  ['If I’m tired, I go to bed early.', 'Якщо я втомлююся, я рано лягаю спати.', 'Если я устаю, я рано ложусь спать.'],
  ['If it rains tomorrow, we will stay at home.', 'Якщо завтра буде дощ, ми залишимося вдома.', 'Если завтра будет дождь, мы останемся дома.'],
  ['If you study hard, you will pass the exam.', 'Якщо ти будеш старанно вчитися, ти складеш іспит.', 'Если ты будешь старательно учиться, ты сдашь экзамен.'],
  ['I’ll call you if I have time.', 'Я подзвоню тобі, якщо матиму час.', 'Я позвоню тебе, если у меня будет время.'],
  ['If I had a million dollars, I would travel the world.', 'Якби в мене був мільйон доларів, я б подорожував світом.', 'Если бы у меня был миллион долларов, я бы путешествовал по миру.'],
  ['If I were you, I would take the job.', 'На твоєму місці я б погодився на цю роботу.', 'На твоём месте я бы согласился на эту работу.'],
  ['If she lived in London, she would visit museums every week.', 'Якби вона жила в Лондоні, вона б щотижня ходила в музеї.', 'Если бы она жила в Лондоне, она бы каждую неделю ходила в музеи.'],
  ['What would you do if you saw a ghost?', 'Що б ти зробив, якби побачив привида?', 'Что бы ты сделал, если бы увидел привидение?'],
  ['If we had left earlier, we would have caught the train.', 'Якби ми вийшли раніше, ми б встигли на потяг.', 'Если бы мы вышли раньше, мы бы успели на поезд.'],
  ['If he had studied, he would have passed.', 'Якби він вчився, він би склав іспит.', 'Если бы он учился, он бы сдал экзамен.'],
  ['Unless you hurry, you will be late.', 'Якщо не поспішиш, запізнишся.', 'Если не поторопишься, опоздаешь.'],
];

const cond = (l: 'uk' | 'ru'): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'Conditionals: умовні речення в англійській з таблицею' : 'Conditionals: условные предложения в английском с таблицей',
    blocks: [
      { t: 'p', text: u
        ? '**Conditionals** це речення з **if** («якщо», «якби»). Їх чотири основні типи: від реальних фактів до уявних ситуацій у минулому. Тип визначає, який час стоїть у частині з if і в головній частині.'
        : '**Conditionals** это предложения с **if** («если», «если бы»). Их четыре основных типа: от реальных фактов до воображаемых ситуаций в прошлом. Тип определяет, какое время стоит в части с if и в главной части.' },
      { t: 'table', head: u ? ['Тип', 'Частина з if', 'Головна частина', 'Коли'] : ['Тип', 'Часть с if', 'Главная часть', 'Когда'], rows: [
        ['Zero', 'Present Simple', 'Present Simple', u ? 'факти, закони природи, звички' : 'факты, законы природы, привычки'],
        ['First', 'Present Simple', 'will + V1', u ? 'реальна ситуація в майбутньому' : 'реальная ситуация в будущем'],
        ['Second', 'Past Simple', 'would + V1', u ? 'уявна ситуація зараз або в майбутньому' : 'воображаемая ситуация сейчас или в будущем'],
        ['Third', 'Past Perfect', 'would have + V3', u ? 'уявна ситуація в минулому, жаль' : 'воображаемая ситуация в прошлом, сожаление'],
      ] },
      { t: 'h2', text: 'Zero conditional' },
      { t: 'p', text: u
        ? 'Для того, що відбувається завжди: **If you heat water to 100 degrees, it boils.** Тут if можна замінити на when, зміст не зміниться.'
        : 'Для того, что происходит всегда: **If you heat water to 100 degrees, it boils.** Здесь if можно заменить на when, смысл не изменится.' },
      { t: 'h2', text: 'First conditional' },
      { t: 'p', text: u
        ? 'Для реальних планів і наслідків: **If it rains, we will stay at home.** **Лайфхак:** після if майбутнє вже «сховане» в will у другій частині, тому в частині з if звичайний Present Simple: If it rains.'
        : 'Для реальных планов и последствий: **If it rains, we will stay at home.** **Лайфхак:** после if будущее уже «спрятано» в will во второй части, поэтому в части с if обычный Present Simple: If it rains.' },
      { t: 'h2', text: 'Second conditional' },
      { t: 'p', text: u
        ? 'Для мрій і порад: **If I had more time, I would learn Spanish.** Минулий час тут не про минуле, а про те, що ситуація нереальна. Поради зручно давати так: **If I were you, I would…** З I, he, she, it у таких реченнях кажуть were.'
        : 'Для мечтаний и советов: **If I had more time, I would learn Spanish.** Прошедшее время здесь не про прошлое, а про то, что ситуация нереальна. Советы удобно давать так: **If I were you, I would…** С I, he, she, it в таких предложениях говорят were.' },
      { t: 'h2', text: 'Third conditional' },
      { t: 'p', text: u
        ? 'Для минулого, яке вже не змінити: **If I had known, I would have helped.** Часто звучить як жаль: «якби я знав…».'
        : 'Для прошлого, которое уже не изменить: **If I had known, I would have helped.** Часто звучит как сожаление: «если бы я знал…».' },
      { t: 'p', text: u
        ? '**Порядок частин** можна міняти. Якщо if на початку, ставимо кому: If it rains, we’ll stay home. Якщо в кінці, кома не потрібна: We’ll stay home if it rains.'
        : '**Порядок частей** можно менять. Если if в начале, ставим запятую: If it rains, we’ll stay home. Если в конце, запятая не нужна: We’ll stay home if it rains.' },
      { t: 'h2', text: u ? '12 прикладів з перекладом' : '12 примеров с переводом' },
      { t: 'ex', items: COND_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['If you mix red and white, you ___ (get) pink.', 'get'],
        ['If it ___ (be) sunny tomorrow, we’ll go to the beach.', 'is'],
        ['I ___ (call) you if I finish early.', 'will call'],
        ['If I ___ (have) a dog, I would walk it every day.', 'had'],
        ['If I were you, I ___ (buy) this jacket.', 'would buy'],
        ['If we ___ (know) about the party, we would have come.', 'had known'],
        ['She would have won if she ___ (practise) more.', 'had practised'],
        ['What ___ you ___ (do) if you won the lottery?', 'would you do'],
      ] },
    ],
    faq: u ? [
      { q: 'Скільки типів conditionals в англійській?', a: 'Чотири основні: zero, first, second і third. Є ще змішаний тип (mixed), коли умова в минулому, а наслідок зараз: If I had slept, I wouldn’t be tired now.' },
      { q: 'Чим відрізняється first conditional від second?', a: 'First про реальне: If I have time, I will help. Second про уявне або малоймовірне: If I had time, I would help (але часу немає).' },
      { q: 'Чому після if не ставимо will?', a: 'Бо майбутнє вже показує головна частина з will. У частині з if досить Present Simple: If she comes, we will start.' },
      { q: 'Що таке unless?', a: 'Unless означає «якщо не»: Unless you hurry, you will be late = If you don’t hurry, you will be late.' },
    ] : [
      { q: 'Сколько типов conditionals в английском?', a: 'Четыре основных: zero, first, second и third. Есть ещё смешанный тип (mixed), когда условие в прошлом, а последствие сейчас: If I had slept, I wouldn’t be tired now.' },
      { q: 'Чем отличается first conditional от second?', a: 'First про реальное: If I have time, I will help. Second про воображаемое или маловероятное: If I had time, I would help (но времени нет).' },
      { q: 'Почему после if не ставим will?', a: 'Потому что будущее уже показывает главная часть с will. В части с if достаточно Present Simple: If she comes, we will start.' },
      { q: 'Что такое unless?', a: 'Unless означает «если не»: Unless you hurry, you will be late = If you don’t hurry, you will be late.' },
    ],
    links: [
      { href: '/grammar/present-simple', label: 'Present Simple' },
      { href: '/grammar/past-simple', label: 'Past Simple' },
      { href: '/grammar/future-forms', label: u ? 'Майбутній час: will і going to' : 'Будущее время: will и going to' },
      { href: '/irregular-verbs', label: u ? 'Таблиця неправильних дієслів' : 'Таблица неправильных глаголов' },
    ],
  };
};

// ---------- Past Continuous ----------
const PCN_EX: Ex[] = [
  ['I was reading when the phone rang.', 'Я читав, коли задзвонив телефон.', 'Я читал, когда зазвонил телефон.'],
  ['At 8 o’clock yesterday we were having dinner.', 'Учора о восьмій ми вечеряли.', 'Вчера в восемь мы ужинали.'],
  ['She was sleeping while I was cooking.', 'Вона спала, поки я готував.', 'Она спала, пока я готовил.'],
  ['What were you doing at midnight?', 'Що ти робив опівночі?', 'Что ты делал в полночь?'],
  ['It was raining all morning.', 'Увесь ранок йшов дощ.', 'Всё утро шёл дождь.'],
  ['They weren’t listening to the teacher.', 'Вони не слухали вчителя.', 'Они не слушали учителя.'],
  ['While Tom was walking home, he found a wallet.', 'Поки Том ішов додому, він знайшов гаманець.', 'Пока Том шёл домой, он нашёл кошелёк.'],
  ['The sun was shining and the birds were singing.', 'Світило сонце, і співали птахи.', 'Светило солнце, и пели птицы.'],
  ['Was he working when you called?', 'Він працював, коли ти подзвонив?', 'Он работал, когда ты позвонил?'],
  ['I was waiting for the bus when I saw Emma.', 'Я чекав на автобус, коли побачив Емму.', 'Я ждал автобус, когда увидел Эмму.'],
];

const pcn = (l: 'uk' | 'ru'): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'Past Continuous: правило, таблиця і приклади' : 'Past Continuous: правило, таблица и примеры',
    blocks: [
      { t: 'p', text: u
        ? '**Past Continuous** показує дію, яка тривала в певний момент у минулому: «я саме читав», «ми якраз вечеряли». Формула: **was / were + дієслово з -ing**.'
        : '**Past Continuous** показывает действие, которое длилось в определённый момент в прошлом: «я как раз читал», «мы как раз ужинали». Формула: **was / were + глагол с -ing**.' },
      { t: 'table', head: u ? ['', 'Ствердження', 'Заперечення', 'Питання'] : ['', 'Утверждение', 'Отрицание', 'Вопрос'], rows: [
        ['I / he / she / it', 'I was playing', 'I wasn’t playing', 'Was I playing?'],
        ['you / we / they', 'You were playing', 'You weren’t playing', 'Were you playing?'],
      ] },
      { t: 'h2', text: u ? 'Коли вживаємо Past Continuous' : 'Когда употребляем Past Continuous' },
      { t: 'ul', items: u
        ? ['**Дія в конкретний момент минулого:** At 7 pm I was doing my homework.', '**Тривала дія, яку перервала коротка:** I was having a shower when the doorbell rang.', '**Дві дії одночасно:** While Mum was cooking, Dad was watching TV.', '**Фон в історії:** It was snowing and everyone was hurrying home.']
        : ['**Действие в конкретный момент прошлого:** At 7 pm I was doing my homework.', '**Длительное действие, которое прервало короткое:** I was having a shower when the doorbell rang.', '**Два действия одновременно:** While Mum was cooking, Dad was watching TV.', '**Фон в истории:** It was snowing and everyone was hurrying home.'] },
      { t: 'h2', text: 'Past Continuous vs Past Simple' },
      { t: 'p', text: u
        ? 'Past Continuous для довгої дії («тло»), [Past Simple](/grammar/past-simple) для короткої події, яка сталася на цьому тлі. **Лайфхак:** після **while** зазвичай Past Continuous, після **when** часто Past Simple: I was reading **when** the lights went out. **While** I was reading, the lights went out.'
        : 'Past Continuous для длинного действия («фон»), [Past Simple](/grammar/past-simple) для короткого события, которое произошло на этом фоне. **Лайфхак:** после **while** обычно Past Continuous, после **when** часто Past Simple: I was reading **when** the lights went out. **While** I was reading, the lights went out.' },
      { t: 'p', text: u
        ? 'Дієслова стану (know, like, want, believe) в Continuous зазвичай не вживаються: кажуть I knew the answer.'
        : 'Глаголы состояния (know, like, want, believe) в Continuous обычно не употребляются: говорят I knew the answer.' },
      { t: 'h2', text: u ? 'Маркери Past Continuous' : 'Маркеры Past Continuous' },
      { t: 'p', text: 'at 5 o’clock yesterday, at that moment, all day yesterday, from 2 to 4, while, when, all evening' },
      { t: 'h2', text: u ? '10 прикладів з перекладом' : '10 примеров с переводом' },
      { t: 'ex', items: PCN_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['At 9 pm yesterday I ___ (watch) a film.', 'was watching'],
        ['They ___ (play) football when it started to rain.', 'were playing'],
        ['___ she ___ (sleep) when you came home?', 'Was she sleeping'],
        ['While I ___ (cook), the cat stole a sausage.', 'was cooking'],
        ['We ___ (not / listen) to the radio.', 'weren’t listening'],
        ['I was walking to school when I ___ (see) a fox.', 'saw'],
      ] },
    ],
    faq: u ? [
      { q: 'Як утворюється Past Continuous?', a: 'was або were + дієслово з -ing. Was з I, he, she, it; were з you, we, they: I was reading, they were reading.' },
      { q: 'Чим Past Continuous відрізняється від Past Simple?', a: 'Past Continuous показує процес у минулому (I was cooking), Past Simple показує завершену подію (I cooked dinner).' },
      { q: 'Коли while, а коли when?', a: 'While частіше з довгою дією в Past Continuous: while I was reading. When частіше з короткою подією в Past Simple: when the phone rang.' },
      { q: 'Як перекладати Past Continuous українською?', a: 'Дієсловом недоконаного виду в минулому: was reading = читав, were playing = грали. Часто додають «саме», «якраз».' },
    ] : [
      { q: 'Как образуется Past Continuous?', a: 'was или were + глагол с -ing. Was с I, he, she, it; were с you, we, they: I was reading, they were reading.' },
      { q: 'Чем Past Continuous отличается от Past Simple?', a: 'Past Continuous показывает процесс в прошлом (I was cooking), Past Simple показывает завершённое событие (I cooked dinner).' },
      { q: 'Когда while, а когда when?', a: 'While чаще с длинным действием в Past Continuous: while I was reading. When чаще с коротким событием в Past Simple: when the phone rang.' },
      { q: 'Как переводить Past Continuous на русский?', a: 'Глаголом несовершенного вида в прошедшем: was reading = читал, were playing = играли. Часто добавляют «как раз», «в тот момент».' },
    ],
    links: [
      { href: '/grammar/past-simple', label: 'Past Simple' },
      { href: '/grammar/present-continuous', label: 'Present Continuous' },
      { href: '/irregular-verbs', label: u ? 'Таблиця неправильних дієслів' : 'Таблица неправильных глаголов' },
      { href: '/grammar/conditionals', label: 'Conditionals' },
    ],
  };
};

// ---------- Future: will, going to ----------
const FUT_EX: Ex[] = [
  ['I think it will rain tomorrow.', 'Думаю, завтра буде дощ.', 'Думаю, завтра будет дождь.'],
  ['I’ll help you with your bag.', 'Я допоможу тобі з сумкою.', 'Я помогу тебе с сумкой.'],
  ['She will be twelve next month.', 'Наступного місяця їй виповниться дванадцять.', 'В следующем месяце ей исполнится двенадцать.'],
  ['We’re going to visit Grandma on Sunday.', 'У неділю ми збираємося до бабусі.', 'В воскресенье мы собираемся к бабушке.'],
  ['Look at those clouds! It’s going to rain.', 'Подивись на ці хмари! Зараз піде дощ.', 'Посмотри на эти тучи! Сейчас пойдёт дождь.'],
  ['I’m going to learn to swim this summer.', 'Цього літа я збираюся навчитися плавати.', 'Этим летом я собираюсь научиться плавать.'],
  ['Will you come to my party?', 'Ти прийдеш на мою вечірку?', 'Ты придёшь на мою вечеринку?'],
  ['I won’t tell anyone. I promise.', 'Я нікому не скажу. Обіцяю.', 'Я никому не скажу. Обещаю.'],
  ['What are you going to do after school?', 'Що ти збираєшся робити після школи?', 'Что ты собираешься делать после школы?'],
  ['I’m meeting Tom at six.', 'Я зустрічаюся з Томом о шостій.', 'Я встречаюсь с Томом в шесть.'],
];

const fut = (l: 'uk' | 'ru'): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'Future Simple, will і going to: як говорити про майбутнє' : 'Future Simple, will и going to: как говорить о будущем',
    blocks: [
      { t: 'p', text: u
        ? 'Про майбутнє в англійській говорять кількома способами. Найчастіші: **will** (Future Simple), **be going to** і **Present Continuous** для домовленостей. Вибір залежить від того, коли ви вирішили і наскільки впевнені.'
        : 'О будущем в английском говорят несколькими способами. Самые частые: **will** (Future Simple), **be going to** и **Present Continuous** для договорённостей. Выбор зависит от того, когда вы решили и насколько уверены.' },
      { t: 'table', head: u ? ['Форма', 'Коли', 'Приклад'] : ['Форма', 'Когда', 'Пример'], rows: [
        ['will + V1', u ? 'рішення в момент розмови, обіцянка, прогноз-думка' : 'решение в момент разговора, обещание, прогноз-мнение', 'I’ll take the blue one. I think he’ll win.'],
        ['be going to + V1', u ? 'план, вирішений заздалегідь; прогноз за ознаками' : 'план, решённый заранее; прогноз по признакам', 'I’m going to study medicine. Look, it’s going to fall!'],
        ['Present Continuous', u ? 'домовленість на конкретний час' : 'договорённость на конкретное время', 'I’m seeing the dentist on Friday.'],
      ] },
      { t: 'h2', text: u ? 'Future Simple: формула' : 'Future Simple: формула' },
      { t: 'table', head: u ? ['Ствердження', 'Заперечення', 'Питання'] : ['Утверждение', 'Отрицание', 'Вопрос'], rows: [
        ['I will go / I’ll go', 'I will not go / I won’t go', 'Will you go?'],
        ['She will call', 'She won’t call', 'Will she call?'],
      ] },
      { t: 'p', text: u
        ? 'Will однаковий для всіх осіб, а після нього завжди перша форма дієслова: he will **go**, they will **be**.'
        : 'Will одинаковый для всех лиц, а после него всегда первая форма глагола: he will **go**, they will **be**.' },
      { t: 'h2', text: u ? 'Will чи going to: лайфхак' : 'Will или going to: лайфхак' },
      { t: 'p', text: u
        ? 'Запитайте себе: «Я вирішив це **щойно** чи **раніше**?» Щойно, прямо в розмові: **will** (The phone’s ringing. I’ll get it!). Раніше, вже є план: **going to** (I’m going to paint my room this weekend, I bought the paint).'
        : 'Спросите себя: «Я решил это **только что** или **раньше**?» Только что, прямо в разговоре: **will** (The phone’s ringing. I’ll get it!). Раньше, уже есть план: **going to** (I’m going to paint my room this weekend, I bought the paint).' },
      { t: 'p', text: u
        ? 'У реченнях з **if, when, as soon as** про майбутнє ставимо Present Simple, а will тільки в іншій частині: When I **get** home, I’ll call you. Детальніше в темі [Conditionals](/grammar/conditionals).'
        : 'В предложениях с **if, when, as soon as** о будущем ставим Present Simple, а will только в другой части: When I **get** home, I’ll call you. Подробнее в теме [Conditionals](/grammar/conditionals).' },
      { t: 'h2', text: u ? 'Маркери майбутнього часу' : 'Маркеры будущего времени' },
      { t: 'p', text: 'tomorrow, next week, next year, soon, in two days, tonight, one day, in the future, I think, probably, I’m sure' },
      { t: 'h2', text: u ? '10 прикладів з перекладом' : '10 примеров с переводом' },
      { t: 'ex', items: FUT_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['A: It’s cold in here. B: I ___ (close) the window.', 'will close / ’ll close'],
        ['We ___ (visit) Edinburgh in May. We’ve already booked the hotel.', 'are going to visit'],
        ['I think people ___ (live) on Mars one day.', 'will live'],
        ['Look at the sky! It ___ (snow).', 'is going to snow'],
        ['When I ___ (finish) school, I’ll travel.', 'finish'],
        ['I promise I ___ (not / be) late again.', 'won’t be'],
      ] },
    ],
    faq: u ? [
      { q: 'Що таке Future Simple?', a: 'Це майбутній час з will: I will help, she will come. Його вживають для рішень у момент розмови, обіцянок і прогнозів-думок.' },
      { q: 'Яка різниця між will і going to?', a: 'Will для рішень, прийнятих зараз, і думок про майбутнє. Going to для планів, вирішених заздалегідь, і прогнозів, коли вже видно ознаки.' },
      { q: 'Чи вживають shall?', a: 'Shall здебільшого залишився в пропозиціях з I і we: Shall I open the window? Shall we go? В інших випадках кажуть will.' },
      { q: 'Як скоротити will not?', a: 'Won’t: I won’t forget. A will скорочується до ’ll: I’ll, you’ll, she’ll.' },
    ] : [
      { q: 'Что такое Future Simple?', a: 'Это будущее время с will: I will help, she will come. Его употребляют для решений в момент разговора, обещаний и прогнозов-мнений.' },
      { q: 'Какая разница между will и going to?', a: 'Will для решений, принятых сейчас, и мнений о будущем. Going to для планов, решённых заранее, и прогнозов, когда уже видны признаки.' },
      { q: 'Употребляют ли shall?', a: 'Shall в основном остался в предложениях с I и we: Shall I open the window? Shall we go? В остальных случаях говорят will.' },
      { q: 'Как сократить will not?', a: 'Won’t: I won’t forget. А will сокращается до ’ll: I’ll, you’ll, she’ll.' },
    ],
    links: [
      { href: '/grammar/present-continuous', label: 'Present Continuous' },
      { href: '/grammar/conditionals', label: 'Conditionals' },
      { href: '/grammar/present-simple', label: 'Present Simple' },
      { href: '/level-test', label: u ? 'Тест на рівень англійської' : 'Тест на уровень английского' },
    ],
  };
};

export const GUIDES_7: Record<string, { uk: Guide; ru: Guide }> = {
  'grammar:conditionals': { uk: cond('uk'), ru: cond('ru') },
  'grammar:past-continuous': { uk: pcn('uk'), ru: pcn('ru') },
  'grammar:future-forms': { uk: fut('uk'), ru: fut('ru') },
};
