// Розширені пояснення, частина 8: Past Perfect (~8 100), Reported Speech (~6 900), Present Perfect Continuous (~6 600),
// There is / There are (~4 400), Modal verbs (~4 500), Much / many (~5 300).
import type { Guide } from './seo-guides';

type Ex = [string, string, string]; // англійська, uk, ru
const pick = (u: boolean) => ([en, uk, ru]: Ex) => [en, u ? uk : ru] as [string, string];
type L = 'uk' | 'ru';

// ---------- Past Perfect ----------
const PP_EX: Ex[] = [
  ['When we arrived, the film had already started.', 'Коли ми прийшли, фільм уже почався.', 'Когда мы пришли, фильм уже начался.'],
  ['She had never seen the sea before that trip.', 'До тієї поїздки вона ніколи не бачила моря.', 'До той поездки она никогда не видела моря.'],
  ['I had finished my homework before Mum came home.', 'Я зробив домашку до того, як мама прийшла додому.', 'Я сделал домашку до того, как мама пришла домой.'],
  ['By the time we got to the shop, it had closed.', 'Коли ми дійшли до магазину, він уже зачинився.', 'Когда мы дошли до магазина, он уже закрылся.'],
  ['He was hungry because he hadn’t eaten all day.', 'Він був голодний, бо нічого не їв цілий день.', 'Он был голоден, потому что ничего не ел весь день.'],
  ['Had you ever been to London before?', 'Ти колись бував у Лондоні до цього?', 'Ты когда-нибудь бывал в Лондоне до этого?'],
  ['After they had cleaned the house, they watched a film.', 'Після того як вони прибрали в домі, вони подивилися фільм.', 'После того как они убрали в доме, они посмотрели фильм.'],
  ['I realised I had left my keys at school.', 'Я зрозумів, що залишив ключі в школі.', 'Я понял, что оставил ключи в школе.'],
];
const pp = (l: L): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'Past Perfect: правило, таблиця і приклади з перекладом' : 'Past Perfect: правило, таблица и примеры с переводом',
    blocks: [
      { t: 'p', text: u
        ? '**Past Perfect** показує, що одна дія в минулому сталася **раніше** за іншу. Його ще називають «минуле минулого». Утворюємо так: **had + третя форма дієслова** (V3), для всіх осіб однаково.'
        : '**Past Perfect** показывает, что одно действие в прошлом случилось **раньше** другого. Его ещё называют «прошлое прошлого». Образуем так: **had + третья форма глагола** (V3), для всех лиц одинаково.' },
      { t: 'table', head: u ? ['Форма', 'Схема', 'Приклад'] : ['Форма', 'Схема', 'Пример'], rows: [
        ['+', 'had + V3', 'I had finished.'],
        ['−', 'had not (hadn’t) + V3', 'She hadn’t seen it.'],
        ['?', 'Had + I / you / he… + V3?', 'Had they left?'],
      ] },
      { t: 'h2', text: u ? 'Коли вживати Past Perfect' : 'Когда употреблять Past Perfect' },
      { t: 'ul', items: u ? [
        '**Дві події в минулому**, і треба показати, яка була першою: When I woke up, Dad had gone to work.',
        '**Після before, after, by the time, when**: By the time we came, the party had finished.',
        '**До певного моменту в минулому**: She had never flown before 2020.',
        '**У непрямій мові**: He said he had lost his phone.',
        '**У третьому типі умовних речень**: If I had known, I would have helped.',
      ] : [
        '**Два события в прошлом**, и нужно показать, какое было первым: When I woke up, Dad had gone to work.',
        '**После before, after, by the time, when**: By the time we came, the party had finished.',
        '**До определённого момента в прошлом**: She had never flown before 2020.',
        '**В косвенной речи**: He said he had lost his phone.',
        '**В третьем типе условных предложений**: If I had known, I would have helped.',
      ] },
      { t: 'h2', text: u ? 'Лайфхак: лінія часу' : 'Лайфхак: линия времени' },
      { t: 'p', text: u
        ? 'Намалюй стрілку часу і познач дві події. Та, що ліворуч, тобто раніша, отримує **had + V3**, а пізніша залишається в **Past Simple**. Якщо події йдуть по черзі, як у розповіді (I got up, had a shower and left), Past Perfect не потрібен.'
        : 'Нарисуй стрелку времени и отметь два события. То, что левее, то есть раньше, получает **had + V3**, а более позднее остаётся в **Past Simple**. Если события идут по очереди, как в рассказе (I got up, had a shower and left), Past Perfect не нужен.' },
      { t: 'p', text: u
        ? 'Третю форму неправильних дієслів зручно повторювати за [таблицею неправильних дієслів](/irregular-verbs).'
        : 'Третью форму неправильных глаголов удобно повторять по [таблице неправильных глаголов](/irregular-verbs).' },
      { t: 'h2', text: u ? '8 прикладів з перекладом' : '8 примеров с переводом' },
      { t: 'ex', items: PP_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['When I called, she ___ (already / go) to bed.', 'had already gone'],
        ['We ___ (never / see) such a big dog before.', 'had never seen'],
        ['After he ___ (finish) dinner, he washed the dishes.', 'had finished'],
        ['By the time the teacher came, we ___ (write) the test.', 'had written'],
        ['___ you ___ (try) sushi before that day?', 'Had you tried'],
        ['They were tired because they ___ (walk) ten miles.', 'had walked'],
      ] },
    ],
    faq: u ? [
      { q: 'Чим Past Perfect відрізняється від Past Simple?', a: 'Past Simple просто розповідає про подію в минулому. Past Perfect показує, що подія сталася раніше за іншу подію в минулому.' },
      { q: 'Чи можна замість Past Perfect сказати Past Simple?', a: 'Так, якщо порядок подій і так зрозумілий, особливо з after: After I finished dinner, I watched TV. Але після by the time і в непрямій мові краще Past Perfect.' },
      { q: 'Як утворити Past Perfect з неправильними дієсловами?', a: 'Беремо had і третю форму: go → had gone, see → had seen, write → had written.' },
    ] : [
      { q: 'Чем Past Perfect отличается от Past Simple?', a: 'Past Simple просто рассказывает о событии в прошлом. Past Perfect показывает, что событие случилось раньше другого события в прошлом.' },
      { q: 'Можно ли вместо Past Perfect сказать Past Simple?', a: 'Да, если порядок событий и так понятен, особенно с after: After I finished dinner, I watched TV. Но после by the time и в косвенной речи лучше Past Perfect.' },
      { q: 'Как образовать Past Perfect с неправильными глаголами?', a: 'Берём had и третью форму: go → had gone, see → had seen, write → had written.' },
    ],
    links: [
      { href: '/grammar/past-simple', label: 'Past Simple' },
      { href: '/irregular-verbs', label: u ? 'Таблиця неправильних дієслів' : 'Таблица неправильных глаголов' },
      { href: '/grammar/conditionals', label: 'Conditionals' },
    ],
  };
};

// ---------- Present Perfect Continuous ----------
const PPC_EX: Ex[] = [
  ['I have been waiting for you for an hour.', 'Я чекаю на тебе вже годину.', 'Я жду тебя уже час.'],
  ['How long have you been learning English?', 'Скільки ти вже вчиш англійську?', 'Сколько ты уже учишь английский?'],
  ['She has been working here since May.', 'Вона працює тут з травня.', 'Она работает здесь с мая.'],
  ['It has been raining all day.', 'Дощ іде весь день.', 'Дождь идёт весь день.'],
  ['Your hands are dirty. Have you been playing in the garden?', 'У тебе брудні руки. Ти грався в саду?', 'У тебя грязные руки. Ты играл в саду?'],
  ['We have been watching this series for two weeks.', 'Ми дивимося цей серіал уже два тижні.', 'Мы смотрим этот сериал уже две недели.'],
  ['He hasn’t been sleeping well lately.', 'Останнім часом він погано спить.', 'В последнее время он плохо спит.'],
  ['I’m tired because I have been running.', 'Я втомився, бо бігав.', 'Я устал, потому что бегал.'],
];
const ppc = (l: L): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'Present Perfect Continuous: правило, таблиця і приклади' : 'Present Perfect Continuous: правило, таблица и примеры',
    blocks: [
      { t: 'p', text: u
        ? '**Present Perfect Continuous** описує дію, яка почалася в минулому і **триває досі** або щойно закінчилась. Головне в цьому часі **тривалість**: скільки часу щось відбувається. Утворюємо так: **have / has been + V-ing**.'
        : '**Present Perfect Continuous** описывает действие, которое началось в прошлом и **длится до сих пор** или только что закончилось. Главное в этом времени **длительность**: сколько времени что-то происходит. Образуем так: **have / has been + V-ing**.' },
      { t: 'table', head: u ? ['Форма', 'Схема', 'Приклад'] : ['Форма', 'Схема', 'Пример'], rows: [
        ['+', 'have / has been + V-ing', 'I have been reading.'],
        ['−', 'haven’t / hasn’t been + V-ing', 'She hasn’t been working.'],
        ['?', 'Have / Has + … + been + V-ing?', 'Have you been waiting long?'],
      ] },
      { t: 'h2', text: u ? 'Коли вживати' : 'Когда употреблять' },
      { t: 'ul', items: u ? [
        '**Скільки часу триває дія** з for і since: I have been living here for three years.',
        '**Питання How long…?**: How long have you been waiting?',
        '**Видно результат щойно закінченої дії**: You’re out of breath. Have you been running?',
        '**Останнім часом** з lately і recently: I have been reading a lot lately.',
      ] : [
        '**Сколько времени длится действие** с for и since: I have been living here for three years.',
        '**Вопрос How long…?**: How long have you been waiting?',
        '**Виден результат только что закончившегося действия**: You’re out of breath. Have you been running?',
        '**В последнее время** с lately и recently: I have been reading a lot lately.',
      ] },
      { t: 'h2', text: 'for і since' },
      { t: 'p', text: u
        ? '**for** ставимо перед відрізком часу: for two hours, for a week, for years. **since** ставимо перед точкою, з якої все почалося: since Monday, since 2020, since I was a child.'
        : '**for** ставим перед отрезком времени: for two hours, for a week, for years. **since** ставим перед точкой, с которой всё началось: since Monday, since 2020, since I was a child.' },
      { t: 'h2', text: u ? 'Лайфхак' : 'Лайфхак' },
      { t: 'p', text: u
        ? 'Дієслова стану (know, like, love, want, believe, have у значенні «мати») не люблять -ing. З ними кажемо простий [Present Perfect](/grammar/present-perfect): I have known him for years.'
        : 'Глаголы состояния (know, like, love, want, believe, have в значении «иметь») не любят -ing. С ними говорим простой [Present Perfect](/grammar/present-perfect): I have known him for years.' },
      { t: 'h2', text: u ? '8 прикладів з перекладом' : '8 примеров с переводом' },
      { t: 'ex', items: PPC_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['I ___ (wait) for the bus for twenty minutes.', 'have been waiting'],
        ['How long ___ you ___ (play) the guitar?', 'have you been playing'],
        ['She ___ (work) at this school since 2019.', 'has been working'],
        ['It ___ (snow) all morning.', 'has been snowing'],
        ['They ___ (live) in Bristol for five years.', 'have been living'],
        ['I ___ (know) Emma since we were six.', 'have known'],
      ] },
    ],
    faq: u ? [
      { q: 'Чим Present Perfect Continuous відрізняється від Present Perfect?', a: 'Present Perfect Continuous підкреслює, як довго триває дія. Present Perfect підкреслює результат або кількість: I have read three books.' },
      { q: 'Коли for, а коли since?', a: 'for перед відрізком часу (for an hour), since перед моментом початку (since Monday).' },
      { q: 'Чи можна сказати I have been knowing?', a: 'З know, like, want та іншими дієсловами стану кажемо I have known, без -ing.' },
    ] : [
      { q: 'Чем Present Perfect Continuous отличается от Present Perfect?', a: 'Present Perfect Continuous подчёркивает, как долго длится действие. Present Perfect подчёркивает результат или количество: I have read three books.' },
      { q: 'Когда for, а когда since?', a: 'for перед отрезком времени (for an hour), since перед моментом начала (since Monday).' },
      { q: 'Можно ли сказать I have been knowing?', a: 'С know, like, want и другими глаголами состояния говорим I have known, без -ing.' },
    ],
    links: [
      { href: '/grammar/present-perfect', label: 'Present Perfect' },
      { href: '/grammar/present-continuous', label: 'Present Continuous' },
      { href: '/grammar/past-perfect', label: 'Past Perfect' },
    ],
  };
};

// ---------- Reported Speech ----------
const RS_EX: Ex[] = [
  ['“I’m tired.” → He said he was tired.', 'Він сказав, що втомився.', 'Он сказал, что устал.'],
  ['“I like pizza.” → She said she liked pizza.', 'Вона сказала, що любить піцу.', 'Она сказала, что любит пиццу.'],
  ['“We will help you.” → They said they would help me.', 'Вони сказали, що допоможуть мені.', 'Они сказали, что помогут мне.'],
  ['“I can swim.” → Tom said he could swim.', 'Том сказав, що вміє плавати.', 'Том сказал, что умеет плавать.'],
  ['“I lost my keys.” → She told me she had lost her keys.', 'Вона сказала мені, що загубила ключі.', 'Она сказала мне, что потеряла ключи.'],
  ['“Where do you live?” → He asked where I lived.', 'Він запитав, де я живу.', 'Он спросил, где я живу.'],
  ['“Are you hungry?” → Mum asked if I was hungry.', 'Мама запитала, чи я голодний.', 'Мама спросила, голоден ли я.'],
  ['“Sit down, please.” → The teacher told us to sit down.', 'Вчителька сказала нам сісти.', 'Учительница сказала нам сесть.'],
];
const rs = (l: L): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'Reported Speech: непряма мова в англійській, таблиця зсуву часів' : 'Reported Speech: косвенная речь в английском, таблица сдвига времён',
    blocks: [
      { t: 'p', text: u
        ? '**Reported Speech** (непряма мова) потрібна, щоб переказати чужі слова. Якщо слова для переказу вводимо через **said** або **told**, час у реченні зазвичай робить **один крок назад** у минуле.'
        : '**Reported Speech** (косвенная речь) нужна, чтобы пересказать чужие слова. Если слова для пересказа вводим через **said** или **told**, время в предложении обычно делает **один шаг назад** в прошлое.' },
      { t: 'table', head: u ? ['Пряма мова', 'Непряма мова'] : ['Прямая речь', 'Косвенная речь'], rows: [
        ['Present Simple: “I work.”', 'Past Simple: he worked'],
        ['Present Continuous: “I am working.”', 'Past Continuous: he was working'],
        ['Past Simple: “I worked.”', 'Past Perfect: he had worked'],
        ['Present Perfect: “I have worked.”', 'Past Perfect: he had worked'],
        ['will', 'would'],
        ['can', 'could'],
        ['must', 'had to'],
      ] },
      { t: 'h2', text: u ? 'Слова часу і місця теж змінюються' : 'Слова времени и места тоже меняются' },
      { t: 'table', head: u ? ['Було', 'Стало'] : ['Было', 'Стало'], rows: [
        ['now', 'then'], ['today', 'that day'], ['tomorrow', 'the next day'], ['yesterday', 'the day before'], ['here', 'there'], ['this', 'that'],
      ] },
      { t: 'h2', text: 'say і tell' },
      { t: 'p', text: u
        ? '**said** вживаємо без того, кому сказали: She said (that) she was busy. **told** завжди з людиною: She told **me** (that) she was busy. Слово that можна пропускати.'
        : '**said** употребляем без того, кому сказали: She said (that) she was busy. **told** всегда с человеком: She told **me** (that) she was busy. Слово that можно пропускать.' },
      { t: 'h2', text: u ? 'Питання і прохання' : 'Вопросы и просьбы' },
      { t: 'ul', items: u ? [
        '**Питання з питальним словом**: порядок слів як у звичайному реченні. He asked where I lived.',
        '**Питання так / ні**: додаємо if або whether. She asked if I was ready.',
        '**Прохання і накази**: told / asked + кого + to + V. He told me to wait.',
      ] : [
        '**Вопрос с вопросительным словом**: порядок слов как в обычном предложении. He asked where I lived.',
        '**Вопрос да / нет**: добавляем if или whether. She asked if I was ready.',
        '**Просьбы и приказы**: told / asked + кого + to + V. He told me to wait.',
      ] },
      { t: 'p', text: u
        ? '**Лайфхак:** якщо факт правдивий досі, час можна не зсувати: She said she lives in London. А якщо вводимо через says (теперішній час), зсуву немає взагалі: He says he is tired.'
        : '**Лайфхак:** если факт верен до сих пор, время можно не сдвигать: She said she lives in London. А если вводим через says (настоящее время), сдвига нет вообще: He says he is tired.' },
      { t: 'h2', text: u ? '8 прикладів з перекладом' : '8 примеров с переводом' },
      { t: 'ex', items: RS_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['“I am busy.” → She said she ___ busy.', 'was'],
        ['“I will come.” → He said he ___ come.', 'would'],
        ['“I saw the film.” → Kate said she ___ the film.', 'had seen'],
        ['“Can you help me?” → He asked if I ___ help him.', 'could'],
        ['“Where is the station?” → She asked where the station ___.', 'was'],
        ['“Don’t be late.” → Mum told me ___ be late.', 'not to'],
      ] },
    ],
    faq: u ? [
      { q: 'Чи завжди треба зсувати час у непрямій мові?', a: 'Ні. Якщо вводимо через says або факт правдивий досі, час можна залишити.' },
      { q: 'Яка різниця між said і told?', a: 'Said без адресата, told завжди з адресатом: told me, told my friend.' },
      { q: 'Як передати питання в непрямій мові?', a: 'Звичайний порядок слів без do і did. Для питань так / ні додаємо if або whether.' },
    ] : [
      { q: 'Всегда ли нужно сдвигать время в косвенной речи?', a: 'Нет. Если вводим через says или факт верен до сих пор, время можно оставить.' },
      { q: 'Какая разница между said и told?', a: 'Said без адресата, told всегда с адресатом: told me, told my friend.' },
      { q: 'Как передать вопрос в косвенной речи?', a: 'Обычный порядок слов без do и did. Для вопросов да / нет добавляем if или whether.' },
    ],
    links: [
      { href: '/grammar/past-perfect', label: 'Past Perfect' },
      { href: '/grammar/past-simple', label: 'Past Simple' },
      { href: '/grammar/modal-verbs', label: 'Modal verbs' },
    ],
  };
};

// ---------- There is / There are ----------
const TI_EX: Ex[] = [
  ['There is a cat on the sofa.', 'На дивані сидить кіт.', 'На диване сидит кот.'],
  ['There are two windows in my room.', 'У моїй кімнаті два вікна.', 'В моей комнате два окна.'],
  ['Is there a supermarket near here?', 'Тут поруч є супермаркет?', 'Здесь рядом есть супермаркет?'],
  ['There aren’t any eggs in the fridge.', 'У холодильнику немає яєць.', 'В холодильнике нет яиц.'],
  ['There is some milk in the jug.', 'У глечику є трохи молока.', 'В кувшине есть немного молока.'],
  ['How many students are there in your class?', 'Скільки учнів у твоєму класі?', 'Сколько учеников в твоём классе?'],
  ['There was a big tree in our garden.', 'У нашому саду було велике дерево.', 'В нашем саду было большое дерево.'],
  ['There were a lot of people at the concert.', 'На концерті було багато людей.', 'На концерте было много людей.'],
];
const ti = (l: L): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'There is і there are: правило, таблиця і вправи' : 'There is и there are: правило, таблица и упражнения',
    blocks: [
      { t: 'p', text: u
        ? '**There is / there are** кажемо, коли хочемо повідомити, що **щось є або знаходиться** десь. **There is** для одного предмета і незлічуваних слів (water, milk), **there are** для кількох предметів.'
        : '**There is / there are** говорим, когда хотим сообщить, что **что-то есть или находится** где-то. **There is** для одного предмета и неисчисляемых слов (water, milk), **there are** для нескольких предметов.' },
      { t: 'table', head: u ? ['', 'Однина', 'Множина'] : ['', 'Единственное', 'Множественное'], rows: [
        ['+', 'There is a book.', 'There are two books.'],
        ['−', 'There isn’t a book.', 'There aren’t any books.'],
        ['?', 'Is there a book?', 'Are there any books?'],
        [u ? 'Минулий' : 'Прошедшее', 'There was a book.', 'There were two books.'],
      ] },
      { t: 'h2', text: u ? 'Лайфхак: місце в кінці' : 'Лайфхак: место в конце' },
      { t: 'p', text: u
        ? 'Українською ми починаємо з місця: «На столі є яблуко». Англійською навпаки: спершу **there is**, потім що, а місце в кінці: **There is an apple on the table.** Перекладати речення зручно з кінця.'
        : 'По-русски мы начинаем с места: «На столе есть яблоко». По-английски наоборот: сначала **there is**, потом что, а место в конце: **There is an apple on the table.** Переводить предложение удобно с конца.' },
      { t: 'h2', text: 'some, any, a lot of' },
      { t: 'ul', items: u ? [
        '**some** у ствердженнях: There are some apples.',
        '**any** у запереченнях і питаннях: Are there any apples? There aren’t any apples.',
        '**a lot of** коли багато: There are a lot of trees in the park.',
      ] : [
        '**some** в утверждениях: There are some apples.',
        '**any** в отрицаниях и вопросах: Are there any apples? There aren’t any apples.',
        '**a lot of** когда много: There are a lot of trees in the park.',
      ] },
      { t: 'p', text: u
        ? 'Потренувати предмети в кімнаті зручно з [прийменниками місця](/grammar/trainer/prepositions-place): in, on, under, next to.'
        : 'Потренировать предметы в комнате удобно с [предлогами места](/grammar/trainer/prepositions-place): in, on, under, next to.' },
      { t: 'h2', text: u ? '8 прикладів з перекладом' : '8 примеров с переводом' },
      { t: 'ex', items: TI_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['There ___ a lamp on the desk.', 'is'],
        ['There ___ four chairs in the kitchen.', 'are'],
        ['___ there a park near your house?', 'Is'],
        ['There ___ any bread left.', 'isn’t'],
        ['___ there any good films on TV tonight?', 'Are'],
        ['There ___ a lot of snow last winter.', 'was'],
      ] },
    ],
    faq: u ? [
      { q: 'Коли there is, а коли there are?', a: 'There is для одного предмета і незлічуваних слів, there are для кількох предметів.' },
      { q: 'Що ставити, якщо перелічуємо кілька предметів?', a: 'Дивимося на перший: There is a pen and two pencils. There are two pencils and a pen.' },
      { q: 'Як буде там було?', a: 'There was для одного предмета, there were для кількох.' },
    ] : [
      { q: 'Когда there is, а когда there are?', a: 'There is для одного предмета и неисчисляемых слов, there are для нескольких предметов.' },
      { q: 'Что ставить, если перечисляем несколько предметов?', a: 'Смотрим на первый: There is a pen and two pencils. There are two pencils and a pen.' },
      { q: 'Как будет «там было»?', a: 'There was для одного предмета, there were для нескольких.' },
    ],
    links: [
      { href: '/grammar/much-many', label: 'Much, many, a lot of' },
      { href: '/grammar/articles', label: u ? 'Артиклі a, an, the' : 'Артикли a, an, the' },
      { href: '/grammar/trainer/prepositions-place', label: 'Prepositions of place' },
    ],
  };
};

// ---------- Modal verbs ----------
const MV_EX: Ex[] = [
  ['I can ride a bike.', 'Я вмію кататися на велосипеді.', 'Я умею кататься на велосипеде.'],
  ['Can I open the window?', 'Можна я відчиню вікно?', 'Можно я открою окно?'],
  ['You must wear a seatbelt.', 'Ти мусиш пристебнутися.', 'Ты должен пристегнуться.'],
  ['I have to get up at 7 on weekdays.', 'У будні мені треба вставати о 7.', 'В будни мне надо вставать в 7.'],
  ['You should go to bed earlier.', 'Тобі варто лягати спати раніше.', 'Тебе стоит ложиться спать раньше.'],
  ['You mustn’t touch the oven. It’s hot!', 'Не можна торкатися духовки. Вона гаряча!', 'Нельзя трогать духовку. Она горячая!'],
  ['You don’t have to bring anything.', 'Тобі не обов’язково щось приносити.', 'Тебе не обязательно что-то приносить.'],
  ['It might snow tomorrow.', 'Завтра, можливо, буде сніг.', 'Завтра, возможно, пойдёт снег.'],
];
const mv = (l: L): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'Модальні дієслова англійської: can, must, should, may з таблицею' : 'Модальные глаголы английского: can, must, should, may с таблицей',
    blocks: [
      { t: 'p', text: u
        ? '**Модальні дієслова** показують ставлення до дії: можу, мушу, варто, можливо. Після них дієслово **без to**, і вони **не змінюються**: I can, she can, they can.'
        : '**Модальные глаголы** показывают отношение к действию: могу, должен, стоит, возможно. После них глагол **без to**, и они **не меняются**: I can, she can, they can.' },
      { t: 'table', head: u ? ['Дієслово', 'Значення', 'Приклад'] : ['Глагол', 'Значение', 'Пример'], rows: [
        ['can', u ? 'вміти, можна' : 'уметь, можно', 'I can swim.'],
        ['could', u ? 'вмів у минулому, ввічливе прохання' : 'умел в прошлом, вежливая просьба', 'Could you help me?'],
        ['must', u ? 'обов’язок, сильна порада' : 'обязанность, сильный совет', 'You must stop here.'],
        ['have to', u ? 'треба через обставини' : 'надо из-за обстоятельств', 'I have to work today.'],
        ['should', u ? 'порада' : 'совет', 'You should rest.'],
        ['may / might', u ? 'можливо, дозвіл' : 'возможно, разрешение', 'It might rain.'],
      ] },
      { t: 'h2', text: 'mustn’t і don’t have to' },
      { t: 'p', text: u
        ? 'Це найпідступніша пара. **mustn’t** означає «не можна»: You mustn’t swim here. **don’t have to** означає «не обов’язково»: It’s Saturday, I don’t have to get up early.'
        : 'Это самая коварная пара. **mustn’t** значит «нельзя»: You mustn’t swim here. **don’t have to** значит «не обязательно»: It’s Saturday, I don’t have to get up early.' },
      { t: 'h2', text: u ? 'Лайфхак' : 'Лайфхак' },
      { t: 'p', text: u
        ? 'Питання з модальним дієсловом будуємо без do: просто ставимо його на початок. **Can you swim? Should I call her?** Виняток один: have to, з ним питаємо через do: Do you have to go?'
        : 'Вопрос с модальным глаголом строим без do: просто ставим его в начало. **Can you swim? Should I call her?** Исключение одно: have to, с ним спрашиваем через do: Do you have to go?' },
      { t: 'h2', text: u ? '8 прикладів з перекладом' : '8 примеров с переводом' },
      { t: 'ex', items: MV_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['___ you play the piano?', 'Can'],
        ['You look tired. You ___ go to bed.', 'should'],
        ['You ___ smoke here. It’s a hospital.', 'mustn’t'],
        ['When I was four, I ___ read.', 'could'],
        ['It’s a holiday tomorrow, so we ___ go to school.', 'don’t have to'],
        ['Take an umbrella. It ___ rain.', 'might'],
      ] },
    ],
    faq: u ? [
      { q: 'Чим must відрізняється від have to?', a: 'Must частіше про внутрішнє рішення або правило, have to про обставини: I have to work on Saturday.' },
      { q: 'Чи ставиться to після модальних дієслів?', a: 'Ні: can swim, should go. Виняток: have to і ought to.' },
      { q: 'Як сказати «вмів» у минулому?', a: 'Could або was able to: I could swim when I was five.' },
    ] : [
      { q: 'Чем must отличается от have to?', a: 'Must чаще о внутреннем решении или правиле, have to об обстоятельствах: I have to work on Saturday.' },
      { q: 'Ставится ли to после модальных глаголов?', a: 'Нет: can swim, should go. Исключение: have to и ought to.' },
      { q: 'Как сказать «умел» в прошлом?', a: 'Could или was able to: I could swim when I was five.' },
    ],
    links: [
      { href: '/grammar/present-simple', label: 'Present Simple' },
      { href: '/grammar/conditionals', label: 'Conditionals' },
      { href: '/grammar/reported-speech', label: 'Reported Speech' },
    ],
  };
};

// ---------- Much / many ----------
const MM_EX: Ex[] = [
  ['How many apples do you need?', 'Скільки яблук тобі треба?', 'Сколько яблок тебе нужно?'],
  ['How much water do you drink a day?', 'Скільки води ти п’єш на день?', 'Сколько воды ты пьёшь в день?'],
  ['I don’t have much free time.', 'У мене небагато вільного часу.', 'У меня немного свободного времени.'],
  ['There aren’t many shops in our village.', 'У нашому селі небагато магазинів.', 'В нашей деревне немного магазинов.'],
  ['She has a lot of friends.', 'У неї багато друзів.', 'У неё много друзей.'],
  ['We have a lot of homework today.', 'Сьогодні в нас багато домашки.', 'Сегодня у нас много домашки.'],
  ['I have a few questions.', 'У мене є кілька запитань.', 'У меня есть несколько вопросов.'],
  ['Can I have a little sugar, please?', 'Можна мені трохи цукру?', 'Можно мне немного сахара?'],
];
const mm = (l: L): Guide => {
  const u = l === 'uk';
  return {
    title: u ? 'Much, many, a lot of: різниця, таблиця і вправи' : 'Much, many, a lot of: разница, таблица и упражнения',
    blocks: [
      { t: 'p', text: u
        ? 'Усі три слова означають «багато». Вибір залежить від іменника: **many** для того, що можна порахувати (books, friends), **much** для того, що порахувати не можна (water, time, money), **a lot of** підходить до всього.'
        : 'Все три слова значат «много». Выбор зависит от существительного: **many** для того, что можно посчитать (books, friends), **much** для того, что посчитать нельзя (water, time, money), **a lot of** подходит ко всему.' },
      { t: 'table', head: u ? ['', 'Злічувані', 'Незлічувані'] : ['', 'Исчисляемые', 'Неисчисляемые'], rows: [
        [u ? 'багато' : 'много', 'many / a lot of', 'much / a lot of'],
        [u ? 'скільки?' : 'сколько?', 'How many…?', 'How much…?'],
        [u ? 'мало' : 'мало', 'few', 'little'],
        [u ? 'трохи, кілька' : 'немного, несколько', 'a few', 'a little'],
      ] },
      { t: 'h2', text: u ? 'Незлічувані слова, які варто запам’ятати' : 'Неисчисляемые слова, которые стоит запомнить' },
      { t: 'p', text: u
        ? 'water, milk, money, time, music, information, advice, homework, furniture, news. З ними **much**, **a little**, і без -s у кінці: a lot of homework, some advice.'
        : 'water, milk, money, time, music, information, advice, homework, furniture, news. С ними **much**, **a little**, и без -s на конце: a lot of homework, some advice.' },
      { t: 'h2', text: u ? 'Лайфхак' : 'Лайфхак' },
      { t: 'p', text: u
        ? 'У стверджувальних реченнях носії рідко кажуть much і many, частіше **a lot of**: I have a lot of friends. А much і many живуть у питаннях і запереченнях: Do you have many friends? I don’t have much money.'
        : 'В утвердительных предложениях носители редко говорят much и many, чаще **a lot of**: I have a lot of friends. А much и many живут в вопросах и отрицаниях: Do you have many friends? I don’t have much money.' },
      { t: 'h2', text: u ? '8 прикладів з перекладом' : '8 примеров с переводом' },
      { t: 'ex', items: MM_EX.map(pick(u)) },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['How ___ sisters have you got?', 'many'],
        ['How ___ money do you need?', 'much'],
        ['I don’t drink ___ coffee.', 'much'],
        ['There are ___ of flowers in the garden.', 'a lot'],
        ['I have ___ friends in this town, just two or three.', 'a few'],
        ['Add ___ salt to the soup.', 'a little'],
      ] },
    ],
    faq: u ? [
      { q: 'Коли much, а коли many?', a: 'Many з тим, що можна порахувати, much з тим, що порахувати не можна.' },
      { q: 'Чи можна завжди казати a lot of?', a: 'У стверджувальних реченнях так. У питаннях і запереченнях звичніше much і many.' },
      { q: 'Чим few відрізняється від a few?', a: 'A few означає «кілька, достатньо», few означає «мало, майже немає».' },
    ] : [
      { q: 'Когда much, а когда many?', a: 'Many с тем, что можно посчитать, much с тем, что посчитать нельзя.' },
      { q: 'Можно ли всегда говорить a lot of?', a: 'В утвердительных предложениях да. В вопросах и отрицаниях привычнее much и many.' },
      { q: 'Чем few отличается от a few?', a: 'A few значит «несколько, достаточно», few значит «мало, почти нет».' },
    ],
    links: [
      { href: '/grammar/there-is-there-are', label: 'There is / There are' },
      { href: '/grammar/articles', label: u ? 'Артиклі a, an, the' : 'Артикли a, an, the' },
      { href: '/grammar/present-simple', label: 'Present Simple' },
    ],
  };
};

export const GUIDES_8: Record<string, { uk: Guide; ru: Guide }> = {
  'grammar:past-perfect': { uk: pp('uk'), ru: pp('ru') },
  'grammar:present-perfect-continuous': { uk: ppc('uk'), ru: ppc('ru') },
  'grammar:reported-speech': { uk: rs('uk'), ru: rs('ru') },
  'grammar:there-is-there-are': { uk: ti('uk'), ru: ti('ru') },
  'grammar:modal-verbs': { uk: mv('uk'), ru: mv('ru') },
  'grammar:much-many': { uk: mm('uk'), ru: mm('ru') },
};
