// Розширені пояснення, частина 4: великі запити з низькою конкуренцією (грудень 2026).
// past simple і present perfect ~18 100 пошуків на місяць, passive voice ~8 100, артиклі ~1 700.
import type { Guide } from './seo-guides';

type Row = [string, string, string];
const pick = (u: boolean) => (r: Row) => [r[0], u ? r[1] : r[2]] as [string, string];

// ---------- Past Simple ----------
const PS_EX: Row[] = [
  ['I watched a film yesterday.', 'Я вчора дивився фільм.', 'Я вчера смотрел фильм.'],
  ['She visited London last summer.', 'Минулого літа вона була в Лондоні.', 'Прошлым летом она была в Лондоне.'],
  ['We played football after school.', 'Ми грали у футбол після школи.', 'Мы играли в футбол после школы.'],
  ['He went to bed at ten.', 'Він ліг спати о десятій.', 'Он лёг спать в десять.'],
  ['They bought a new car two years ago.', 'Вони купили нову машину два роки тому.', 'Они купили новую машину два года назад.'],
  ['I didn’t see him at the party.', 'Я не бачив його на вечірці.', 'Я не видел его на вечеринке.'],
  ['She didn’t like the soup.', 'Їй не сподобався суп.', 'Ей не понравился суп.'],
  ['Did you finish your homework?', 'Ти закінчив домашнє завдання?', 'Ты закончил домашнее задание?'],
  ['Where did you go on holiday?', 'Куди ти їздив у відпустку?', 'Куда ты ездил в отпуск?'],
  ['When did the lesson start?', 'Коли почався урок?', 'Когда начался урок?'],
  ['I was tired, so I stayed at home.', 'Я втомився, тому залишився вдома.', 'Я устал, поэтому остался дома.'],
  ['The children were happy.', 'Діти були щасливі.', 'Дети были счастливы.'],
  ['He woke up, had breakfast and left.', 'Він прокинувся, поснідав і пішов.', 'Он проснулся, позавтракал и ушёл.'],
  ['My grandma lived in a small village.', 'Моя бабуся жила в маленькому селі.', 'Моя бабушка жила в маленькой деревне.'],
  ['We met in 2020.', 'Ми познайомилися у 2020 році.', 'Мы познакомились в 2020 году.'],
];
const ps = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  return {
    title: u ? 'Past Simple: таблиця, правильні й неправильні дієслова, приклади' : 'Past Simple: таблица, правильные и неправильные глаголы, примеры',
    blocks: [
      { t: 'p', text: u ? '**Past Simple** (минулий простий час) розповідає про дію, яка відбулася й закінчилася в минулому: вчора, минулого тижня, у 2020 році. Правильні дієслова отримують **-ed**, неправильні мають свою другу форму (go → went). У запереченні й питанні працює **did**, а дієслово повертається в першу форму.' : '**Past Simple** (прошедшее простое время) рассказывает о действии, которое произошло и закончилось в прошлом: вчера, на прошлой неделе, в 2020 году. Правильные глаголы получают **-ed**, неправильные имеют свою вторую форму (go → went). В отрицании и вопросе работает **did**, а глагол возвращается в первую форму.' },
      { t: 'h2', text: u ? 'Таблиця Past Simple' : 'Таблица Past Simple' },
      { t: 'table', head: u ? ['', 'Ствердження', 'Заперечення', 'Питання'] : ['', 'Утверждение', 'Отрицание', 'Вопрос'], rows: [
        [u ? 'Правильне дієслово' : 'Правильный глагол', 'I worked', 'I didn’t work', 'Did you work?'],
        [u ? 'Неправильне дієслово' : 'Неправильный глагол', 'She went', 'She didn’t go', 'Did she go?'],
        ['to be', 'I was / they were', 'I wasn’t / they weren’t', 'Was he? / Were you?'],
      ] },
      { t: 'p', text: u ? 'Форма однакова для всіх осіб: I worked, she worked, they worked. Виняток лише **to be**: was для I, he, she, it і were для you, we, they.' : 'Форма одинаковая для всех лиц: I worked, she worked, they worked. Исключение только **to be**: was для I, he, she, it и were для you, we, they.' },
      { t: 'h2', text: u ? 'Як додати -ed' : 'Как добавить -ed' },
      { t: 'ul', items: u ? ['Звичайно просто -ed: work → worked, play → played.', 'Дієслово на -e: лише -d, like → liked, live → lived.', 'Приголосна + y: y → ied, study → studied, try → tried.', 'Коротке дієслово на приголосну після однієї голосної: подвоюємо, stop → stopped, plan → planned.'] : ['Обычно просто -ed: work → worked, play → played.', 'Глагол на -e: только -d, like → liked, live → lived.', 'Согласная + y: y → ied, study → studied, try → tried.', 'Короткий глагол на согласную после одной гласной: удваиваем, stop → stopped, plan → planned.'] },
      { t: 'h2', text: u ? 'Неправильні дієслова' : 'Неправильные глаголы' },
      { t: 'p', text: u ? 'Близько 150 дієслів не отримують -ed, їхню другу форму треба запам’ятати: go → went, see → saw, buy → bought, have → had, make → made. Усі з перекладом і вимовою є в [таблиці неправильних дієслів](/irregular-verbs).' : 'Около 150 глаголов не получают -ed, их вторую форму нужно запомнить: go → went, see → saw, buy → bought, have → had, make → made. Все с переводом и произношением есть в [таблице неправильных глаголов](/irregular-verbs).' },
      { t: 'h2', text: u ? 'Слова-маркери' : 'Слова-маркеры' },
      { t: 'p', text: 'yesterday, last week, last year, two days ago, in 2019, when I was a child, then, after that' },
      { t: 'h2', text: u ? '15 прикладів з перекладом' : '15 примеров с переводом' },
      { t: 'ex', items: PS_EX.map(pick(u)) },
      { t: 'h2', text: u ? 'Типові помилки' : 'Типичные ошибки' },
      { t: 'table', head: u ? ['Так не кажуть', 'Правильно'] : ['Так не говорят', 'Правильно'], rows: [
        ['I didn’t went', 'I didn’t go'],
        ['Did you saw it?', 'Did you see it?'],
        ['She goed home', 'She went home'],
        ['I was go to school', 'I went to school'],
      ] },
      { t: 'h2', text: u ? 'Past Simple чи Present Perfect' : 'Past Simple или Present Perfect' },
      { t: 'p', text: u ? 'Past Simple для дії з конкретним часом у минулому: **I saw this film yesterday.** [Present Perfect](/grammar/present-perfect) для досвіду чи результату без точного часу: **I have seen this film.**' : 'Past Simple для действия с конкретным временем в прошлом: **I saw this film yesterday.** [Present Perfect](/grammar/present-perfect) для опыта или результата без точного времени: **I have seen this film.**' },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['I ___ (visit) my aunt last weekend.', 'visited'],
        ['She ___ (not / come) to the party.', 'didn’t come'],
        ['___ you ___ (see) the match yesterday?', 'Did you see'],
        ['We ___ (go) to the sea in July.', 'went'],
        ['He ___ (study) all night.', 'studied'],
        ['They ___ (be) at home on Sunday.', 'were'],
        ['What ___ you ___ (buy)?', 'did you buy'],
        ['The film ___ (stop) at nine.', 'stopped'],
      ] },
    ],
    faq: u ? [
      { q: 'Коли вживається Past Simple?', a: 'Коли дія відбулася й закінчилася в минулому і зрозуміло коли: yesterday, last year, in 2020. Також для послідовних дій у розповіді: I woke up, had breakfast and left.' },
      { q: 'Яка формула Past Simple?', a: 'Ствердження: дієслово з -ed або друга форма неправильного (worked, went). Заперечення: didn’t + перша форма (didn’t work). Питання: Did + підмет + перша форма (Did you work?).' },
      { q: 'Чому після did дієслово без -ed?', a: 'Минулий час уже показує did, тому дієслово стоїть у першій формі: Did you go?, а не Did you went?' },
      { q: 'Як запам’ятати неправильні дієслова?', a: 'Вчіть по 10 на день групами, які звучать схоже (buy, bought, bought; think, thought, thought), і повторюйте в іграх. Таблиця з вимовою і ігри є на сторінці неправильних дієслів.' },
      { q: 'Яка різниця між Past Simple і Past Continuous?', a: 'Past Simple для завершеної дії (I read a book), Past Continuous для дії, яка тривала в певний момент (I was reading at 8 pm).' },
    ] : [
      { q: 'Когда употребляется Past Simple?', a: 'Когда действие произошло и закончилось в прошлом и понятно когда: yesterday, last year, in 2020. Также для последовательных действий в рассказе: I woke up, had breakfast and left.' },
      { q: 'Какая формула Past Simple?', a: 'Утверждение: глагол с -ed или вторая форма неправильного (worked, went). Отрицание: didn’t + первая форма (didn’t work). Вопрос: Did + подлежащее + первая форма (Did you work?).' },
      { q: 'Почему после did глагол без -ed?', a: 'Прошедшее время уже показывает did, поэтому глагол стоит в первой форме: Did you go?, а не Did you went?' },
      { q: 'Как запомнить неправильные глаголы?', a: 'Учите по 10 в день группами, которые звучат похоже (buy, bought, bought; think, thought, thought), и повторяйте в играх. Таблица с произношением и игры есть на странице неправильных глаголов.' },
      { q: 'Какая разница между Past Simple и Past Continuous?', a: 'Past Simple для завершённого действия (I read a book), Past Continuous для действия, которое длилось в определённый момент (I was reading at 8 pm).' },
    ],
    links: [
      { href: '/irregular-verbs', label: u ? 'Таблиця неправильних дієслів' : 'Таблица неправильных глаголов' },
      { href: '/grammar/past-continuous', label: 'Past Continuous' },
      { href: '/grammar/present-perfect', label: 'Present Perfect' },
      { href: '/grammar-book/beginner/was-were', label: 'Was / were' },
    ],
  };
};

// ---------- Present Perfect ----------
const PP_EX: Row[] = [
  ['I have lost my keys.', 'Я загубив ключі (і досі не знайшов).', 'Я потерял ключи (и до сих пор не нашёл).'],
  ['She has already finished her homework.', 'Вона вже зробила домашнє завдання.', 'Она уже сделала домашнее задание.'],
  ['Have you ever been to Scotland?', 'Ти коли-небудь був у Шотландії?', 'Ты когда-нибудь был в Шотландии?'],
  ['I have never eaten sushi.', 'Я ніколи не їв суші.', 'Я никогда не ел суши.'],
  ['We have lived here for five years.', 'Ми живемо тут п’ять років.', 'Мы живём здесь пять лет.'],
  ['He has worked here since 2021.', 'Він працює тут з 2021 року.', 'Он работает здесь с 2021 года.'],
  ['They haven’t arrived yet.', 'Вони ще не приїхали.', 'Они ещё не приехали.'],
  ['Has the film started yet?', 'Фільм уже почався?', 'Фильм уже начался?'],
  ['I have just seen Tom.', 'Я щойно бачив Тома.', 'Я только что видел Тома.'],
  ['She has read this book three times.', 'Вона прочитала цю книжку тричі.', 'Она прочитала эту книгу три раза.'],
  ['How long have you known Emma?', 'Як давно ти знаєш Емму?', 'Как давно ты знаешь Эмму?'],
  ['It has been a long day.', 'Це був довгий день.', 'Это был длинный день.'],
  ['My dad has bought a new phone.', 'Тато купив новий телефон.', 'Папа купил новый телефон.'],
  ['I haven’t seen him for ages.', 'Я не бачив його цілу вічність.', 'Я не видел его целую вечность.'],
  ['Have you done your homework?', 'Ти зробив домашнє завдання?', 'Ты сделал домашнее задание?'],
];
const pp = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  return {
    title: u ? 'Present Perfect: таблиця, маркери, приклади й вправи' : 'Present Perfect: таблица, маркеры, примеры и упражнения',
    blocks: [
      { t: 'p', text: u ? '**Present Perfect** (теперішній доконаний час) пов’язує минуле з теперішнім. Дія вже сталася, але важливий результат зараз, досвід у житті або те, що триває досі. Формула: **have / has + третя форма дієслова** (worked, seen, done).' : '**Present Perfect** (настоящее совершённое время) связывает прошлое с настоящим. Действие уже произошло, но важен результат сейчас, опыт в жизни или то, что длится до сих пор. Формула: **have / has + третья форма глагола** (worked, seen, done).' },
      { t: 'h2', text: u ? 'Таблиця Present Perfect' : 'Таблица Present Perfect' },
      { t: 'table', head: u ? ['', 'Ствердження', 'Заперечення', 'Питання'] : ['', 'Утверждение', 'Отрицание', 'Вопрос'], rows: [
        ['I / you / we / they', 'I have (I’ve) seen', 'I haven’t seen', 'Have you seen?'],
        ['he / she / it', 'She has (she’s) seen', 'She hasn’t seen', 'Has she seen?'],
      ] },
      { t: 'p', text: u ? 'Третя форма правильних дієслів така сама, як у Past Simple: worked, played. У неправильних своя: go → gone, see → seen, do → done. Усі форми є в [таблиці неправильних дієслів](/irregular-verbs).' : 'Третья форма правильных глаголов такая же, как в Past Simple: worked, played. У неправильных своя: go → gone, see → seen, do → done. Все формы есть в [таблице неправильных глаголов](/irregular-verbs).' },
      { t: 'h2', text: u ? 'Коли вживається Present Perfect' : 'Когда употребляется Present Perfect' },
      { t: 'ul', items: u ? ['Результат зараз: **I have lost my keys.** (ключів немає)', 'Досвід у житті без точного часу: **Have you ever been to London?**', 'Дія почалася в минулому й триває: **We have lived here for five years.**', 'Щойно сталося: **I have just finished.**'] : ['Результат сейчас: **I have lost my keys.** (ключей нет)', 'Опыт в жизни без точного времени: **Have you ever been to London?**', 'Действие началось в прошлом и длится: **We have lived here for five years.**', 'Только что произошло: **I have just finished.**'] },
      { t: 'h2', text: u ? 'Слова-маркери' : 'Слова-маркеры' },
      { t: 'table', head: u ? ['Маркер', 'Де стоїть', 'Приклад'] : ['Маркер', 'Где стоит', 'Пример'], rows: [
        ['ever / never', u ? 'перед третьою формою' : 'перед третьей формой', 'I have never tried it.'],
        ['already / just', u ? 'перед третьою формою' : 'перед третьей формой', 'She has already left.'],
        ['yet', u ? 'у кінці, у запереченні й питанні' : 'в конце, в отрицании и вопросе', 'Have you finished yet?'],
        ['for', u ? 'скільки часу' : 'сколько времени', 'for two years'],
        ['since', u ? 'з якого моменту' : 'с какого момента', 'since Monday'],
      ] },
      { t: 'h2', text: u ? '15 прикладів з перекладом' : '15 примеров с переводом' },
      { t: 'ex', items: PP_EX.map(pick(u)) },
      { t: 'h2', text: u ? 'Present Perfect чи Past Simple' : 'Present Perfect или Past Simple' },
      { t: 'p', text: u ? 'Якщо в реченні є точний час у минулому (yesterday, last year, in 2020, ago), потрібен [Past Simple](/grammar/past-simple): **I saw him yesterday.** Без точного часу, коли важливий результат чи досвід, потрібен Present Perfect: **I have seen him.** Тому неправильно: I have seen him yesterday.' : 'Если в предложении есть точное время в прошлом (yesterday, last year, in 2020, ago), нужен [Past Simple](/grammar/past-simple): **I saw him yesterday.** Без точного времени, когда важен результат или опыт, нужен Present Perfect: **I have seen him.** Поэтому неправильно: I have seen him yesterday.' },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['I ___ (never / be) to Paris.', 'have never been'],
        ['She ___ (already / do) the shopping.', 'has already done'],
        ['___ you ___ (finish) yet?', 'Have you finished'],
        ['We ___ (know) each other for ten years.', 'have known'],
        ['He ___ (not / call) me yet.', 'hasn’t called'],
        ['They ___ (just / arrive).', 'have just arrived'],
        ['I ___ (lose) my phone. I can’t find it.', 'have lost'],
        ['She ___ (live) here since 2019.', 'has lived'],
      ] },
    ],
    faq: u ? [
      { q: 'Коли вживається Present Perfect?', a: 'Коли важливий результат зараз (I have lost my keys), досвід без точного часу (Have you ever been to London?), дія триває досі (I have lived here for 5 years) або щойно сталася (I have just finished).' },
      { q: 'Яка формула Present Perfect?', a: 'have / has + третя форма дієслова. Has для he, she, it: She has seen. Have для інших: They have seen.' },
      { q: 'Які слова-маркери Present Perfect?', a: 'ever, never, already, just, yet, for, since, so far, recently, this week.' },
      { q: 'Яка різниця між for і since?', a: 'For показує, скільки часу (for two hours, for a year). Since показує, з якого моменту (since 9 am, since 2020).' },
      { q: 'Чому не можна сказати I have seen him yesterday?', a: 'Yesterday називає точний час у минулому, а з точним часом потрібен Past Simple: I saw him yesterday.' },
    ] : [
      { q: 'Когда употребляется Present Perfect?', a: 'Когда важен результат сейчас (I have lost my keys), опыт без точного времени (Have you ever been to London?), действие длится до сих пор (I have lived here for 5 years) или только что произошло (I have just finished).' },
      { q: 'Какая формула Present Perfect?', a: 'have / has + третья форма глагола. Has для he, she, it: She has seen. Have для остальных: They have seen.' },
      { q: 'Какие слова-маркеры Present Perfect?', a: 'ever, never, already, just, yet, for, since, so far, recently, this week.' },
      { q: 'Какая разница между for и since?', a: 'For показывает, сколько времени (for two hours, for a year). Since показывает, с какого момента (since 9 am, since 2020).' },
      { q: 'Почему нельзя сказать I have seen him yesterday?', a: 'Yesterday называет точное время в прошлом, а с точным временем нужен Past Simple: I saw him yesterday.' },
    ],
    links: [
      { href: '/grammar/trainer/present-perfect', label: u ? 'Тренажер Present Perfect' : 'Тренажёр Present Perfect' },
      { href: '/lessons/gr-have-you-ever', label: 'Have you ever' },
      { href: '/grammar/past-simple', label: 'Past Simple' },
      { href: '/irregular-verbs', label: u ? 'Неправильні дієслова' : 'Неправильные глаголы' },
    ],
  };
};

// ---------- Passive Voice ----------
const PV_EX: Row[] = [
  ['English is spoken all over the world.', 'Англійською розмовляють у всьому світі.', 'На английском говорят во всём мире.'],
  ['This house was built in 1900.', 'Цей будинок побудували в 1900 році.', 'Этот дом построили в 1900 году.'],
  ['The letters are delivered every morning.', 'Листи доставляють щоранку.', 'Письма доставляют каждое утро.'],
  ['My bike was stolen yesterday.', 'Учора в мене вкрали велосипед.', 'Вчера у меня украли велосипед.'],
  ['The room is cleaned every day.', 'Кімнату прибирають щодня.', 'Комнату убирают каждый день.'],
  ['The film was directed by Steven Spielberg.', 'Фільм зняв Стівен Спілберг.', 'Фильм снял Стивен Спилберг.'],
  ['The results will be announced tomorrow.', 'Результати оголосять завтра.', 'Результаты объявят завтра.'],
  ['The window has been broken.', 'Вікно розбили.', 'Окно разбили.'],
  ['Cars are made in this factory.', 'На цьому заводі виробляють машини.', 'На этом заводе производят машины.'],
  ['The cake was eaten in five minutes.', 'Торт з’їли за п’ять хвилин.', 'Торт съели за пять минут.'],
  ['The bridge is being repaired.', 'Міст зараз ремонтують.', 'Мост сейчас ремонтируют.'],
  ['Was the email sent?', 'Лист надіслали?', 'Письмо отправили?'],
];
const pv = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  return {
    title: u ? 'Passive Voice: таблиця всіх часів, приклади й вправи' : 'Passive Voice: таблица всех времён, примеры и упражнения',
    blocks: [
      { t: 'p', text: u ? '**Passive Voice** (пасивний стан) вживаємо, коли важливо, що сталося, а не хто це зробив: **The house was built in 1900.** Формула: **to be у потрібному часі + третя форма дієслова**. Хто виконав дію, можна додати через **by**: The book was written by J. K. Rowling.' : '**Passive Voice** (страдательный залог) употребляем, когда важно, что произошло, а не кто это сделал: **The house was built in 1900.** Формула: **to be в нужном времени + третья форма глагола**. Кто выполнил действие, можно добавить через **by**: The book was written by J. K. Rowling.' },
      { t: 'h2', text: u ? 'Таблиця Passive Voice за часами' : 'Таблица Passive Voice по временам' },
      { t: 'table', head: u ? ['Час', 'Формула', 'Приклад'] : ['Время', 'Формула', 'Пример'], rows: [
        ['Present Simple', 'am / is / are + V3', 'The room is cleaned every day.'],
        ['Past Simple', 'was / were + V3', 'The room was cleaned yesterday.'],
        ['Future Simple', 'will be + V3', 'The room will be cleaned tomorrow.'],
        ['Present Continuous', 'am / is / are being + V3', 'The room is being cleaned now.'],
        ['Present Perfect', 'have / has been + V3', 'The room has been cleaned.'],
        [u ? 'З модальними' : 'С модальными', 'can / must / should be + V3', 'The room must be cleaned.'],
      ] },
      { t: 'h2', text: u ? 'Як перетворити активне речення на пасивне' : 'Как превратить активное предложение в пассивное' },
      { t: 'ul', items: u ? ['Беремо додаток і ставимо його на початок: Tom painted **the fence** → **The fence** ...', 'Додаємо to be в тому самому часі, що й в активному реченні: painted (Past Simple) → was', 'Ставимо третю форму дієслова: was painted', 'Якщо важливо, хто зробив, додаємо by: The fence was painted by Tom.'] : ['Берём дополнение и ставим его в начало: Tom painted **the fence** → **The fence** ...', 'Добавляем to be в том же времени, что и в активном предложении: painted (Past Simple) → was', 'Ставим третью форму глагола: was painted', 'Если важно, кто сделал, добавляем by: The fence was painted by Tom.'] },
      { t: 'h2', text: u ? '12 прикладів з перекладом' : '12 примеров с переводом' },
      { t: 'ex', items: PV_EX.map(pick(u)) },
      { t: 'p', text: u ? 'Зверніть увагу: українською пасив часто перекладаємо неозначено-особовим реченням: **English is spoken** → **розмовляють англійською**.' : 'Обратите внимание: на русский пассив часто переводим неопределённо-личным предложением: **English is spoken** → **говорят по-английски**.' },
      { t: 'h2', text: u ? 'Типові помилки' : 'Типичные ошибки' },
      { t: 'table', head: u ? ['Так не кажуть', 'Правильно'] : ['Так не говорят', 'Правильно'], rows: [
        ['The house built in 1900.', 'The house was built in 1900.'],
        ['The letter was wrote.', 'The letter was written.'],
        ['English is speaking here.', 'English is spoken here.'],
        ['The cake was made from my mum.', 'The cake was made by my mum.'],
      ] },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['Coffee ___ (grow) in Brazil.', 'is grown'],
        ['The window ___ (break) last night.', 'was broken'],
        ['The new school ___ (open) next year.', 'will be opened'],
        ['The car ___ (wash) right now.', 'is being washed'],
        ['My phone ___ (repair). It works again.', 'has been repaired'],
        ['This song ___ (write) by Freddie Mercury.', 'was written'],
        ['Homework must ___ (do) on time.', 'be done'],
        ['___ the tickets ___ (sell) yesterday?', 'Were the tickets sold'],
      ] },
    ],
    faq: u ? [
      { q: 'Що таке Passive Voice простими словами?', a: 'Це конструкція, де головне не хто діє, а що відбувається з предметом: The cake was eaten (торт з’їли).' },
      { q: 'Яка формула Passive Voice?', a: 'to be у потрібному часі + третя форма дієслова: is made, was made, will be made, has been made.' },
      { q: 'Коли вживати пасив?', a: 'Коли виконавець невідомий (My bike was stolen), неважливий (English is spoken here) або очевидний, а також у новинах, інструкціях і наукових текстах.' },
      { q: 'Коли додавати by?', a: 'Лише коли важливо назвати, хто виконав дію: The film was directed by Steven Spielberg. Якщо виконавець неважливий, by не потрібен.' },
      { q: 'Чи можна утворити пасив від будь-якого дієслова?', a: 'Ні, лише від перехідних, після яких стоїть додаток (make something, write something). Від happen, arrive, sleep пасив не утворюють.' },
    ] : [
      { q: 'Что такое Passive Voice простыми словами?', a: 'Это конструкция, где главное не кто действует, а что происходит с предметом: The cake was eaten (торт съели).' },
      { q: 'Какая формула Passive Voice?', a: 'to be в нужном времени + третья форма глагола: is made, was made, will be made, has been made.' },
      { q: 'Когда употреблять пассив?', a: 'Когда исполнитель неизвестен (My bike was stolen), неважен (English is spoken here) или очевиден, а также в новостях, инструкциях и научных текстах.' },
      { q: 'Когда добавлять by?', a: 'Только когда важно назвать, кто выполнил действие: The film was directed by Steven Spielberg. Если исполнитель неважен, by не нужен.' },
      { q: 'Можно ли образовать пассив от любого глагола?', a: 'Нет, только от переходных, после которых стоит дополнение (make something, write something). От happen, arrive, sleep пассив не образуют.' },
    ],
    links: [
      { href: '/irregular-verbs', label: u ? 'Третя форма дієслова: таблиця' : 'Третья форма глагола: таблица' },
      { href: '/grammar/present-perfect', label: 'Present Perfect' },
      { href: '/grammar/past-simple', label: 'Past Simple' },
      { href: '/grammar/conditionals', label: 'Conditionals' },
    ],
  };
};

// ---------- Articles ----------
const AR_EX: Row[] = [
  ['I have a dog. The dog is very friendly.', 'У мене є собака. Цей собака дуже дружній.', 'У меня есть собака. Эта собака очень дружелюбная.'],
  ['She is a teacher.', 'Вона вчителька.', 'Она учительница.'],
  ['I eat an apple every day.', 'Я щодня з’їдаю яблуко.', 'Я каждый день съедаю яблоко.'],
  ['He is an honest man.', 'Він чесна людина.', 'Он честный человек.'],
  ['Can you close the door, please?', 'Зачини, будь ласка, двері.', 'Закрой, пожалуйста, дверь.'],
  ['The sun is very bright today.', 'Сонце сьогодні дуже яскраве.', 'Солнце сегодня очень яркое.'],
  ['I like music.', 'Я люблю музику (загалом).', 'Я люблю музыку (вообще).'],
  ['The music in this café is too loud.', 'Музика в цьому кафе загучна.', 'Музыка в этом кафе слишком громкая.'],
  ['We go to school by bus.', 'Ми їздимо до школи автобусом.', 'Мы ездим в школу на автобусе.'],
  ['She plays the piano.', 'Вона грає на піаніно.', 'Она играет на пианино.'],
  ['It is the best day of my life.', 'Це найкращий день у моєму житті.', 'Это лучший день в моей жизни.'],
  ['I live in London, near the Thames.', 'Я живу в Лондоні, біля Темзи.', 'Я живу в Лондоне, возле Темзы.'],
];
const ar = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  return {
    title: u ? 'Артиклі a, an, the: таблиця правил і приклади' : 'Артикли a, an, the: таблица правил и примеры',
    blocks: [
      { t: 'p', text: u ? 'В англійській перед іменником зазвичай стоїть артикль. **A / an** означає «якийсь, один із багатьох», **the** означає «той самий, конкретний, про який ми обоє знаємо». Інколи артикль не потрібен зовсім, це називають **нульовим артиклем**.' : 'В английском перед существительным обычно стоит артикль. **A / an** значит «какой-то, один из многих», **the** значит «тот самый, конкретный, о котором мы оба знаем». Иногда артикль не нужен вовсе, это называют **нулевым артиклем**.' },
      { t: 'h2', text: u ? 'A чи an' : 'A или an' },
      { t: 'p', text: u ? 'Вирішує **звук**, а не буква. Перед приголосним звуком **a**: a cat, a university (звучить «ю»). Перед голосним звуком **an**: an apple, an hour (h не читається).' : 'Решает **звук**, а не буква. Перед согласным звуком **a**: a cat, a university (звучит «ю»). Перед гласным звуком **an**: an apple, an hour (h не читается).' },
      { t: 'h2', text: u ? 'Таблиця: коли a / an, the і без артикля' : 'Таблица: когда a / an, the и без артикля' },
      { t: 'table', head: u ? ['Артикль', 'Коли', 'Приклад'] : ['Артикль', 'Когда', 'Пример'], rows: u ? [
        ['a / an', 'вперше згадуємо щось одне', 'I saw a cat.'],
        ['a / an', 'професія, «один із»', 'She is a doctor.'],
        ['the', 'вже згадували або зрозуміло, про що мова', 'The cat was black.'],
        ['the', 'єдине у своєму роді', 'the sun, the moon, the internet'],
        ['the', 'найвищий ступінь, порядкові числа', 'the best, the first'],
        ['the', 'музичні інструменти, річки, моря', 'the guitar, the Thames'],
        ['без артикля', 'множина й незлічувані загалом', 'I like cats. Water is important.'],
        ['без артикля', 'імена, міста, країни, мови, їжа', 'London, Emma, English, breakfast'],
      ] : [
        ['a / an', 'впервые упоминаем что-то одно', 'I saw a cat.'],
        ['a / an', 'профессия, «один из»', 'She is a doctor.'],
        ['the', 'уже упоминали или понятно, о чём речь', 'The cat was black.'],
        ['the', 'единственное в своём роде', 'the sun, the moon, the internet'],
        ['the', 'превосходная степень, порядковые числа', 'the best, the first'],
        ['the', 'музыкальные инструменты, реки, моря', 'the guitar, the Thames'],
        ['без артикля', 'множественное и неисчисляемое вообще', 'I like cats. Water is important.'],
        ['без артикля', 'имена, города, страны, языки, еда', 'London, Emma, English, breakfast'],
      ] },
      { t: 'h2', text: u ? '12 прикладів з перекладом' : '12 примеров с переводом' },
      { t: 'ex', items: AR_EX.map(pick(u)) },
      { t: 'h2', text: u ? 'Стійкі вирази без артикля' : 'Устойчивые выражения без артикля' },
      { t: 'p', text: 'go to school, go to bed, at home, at work, by bus, by car, have breakfast, watch TV, in time, at night' },
      { t: 'h2', text: u ? 'Типові помилки' : 'Типичные ошибки' },
      { t: 'table', head: u ? ['Так не кажуть', 'Правильно'] : ['Так не говорят', 'Правильно'], rows: [
        ['She is teacher.', 'She is a teacher.'],
        [u ? 'I like the music. (загалом)' : 'I like the music. (вообще)', 'I like music.'],
        ['a apple', 'an apple'],
        ['Sun is hot.', 'The sun is hot.'],
      ] },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['I need ___ umbrella.', 'an'],
        ['Can you open ___ window, please?', 'the'],
        ['My mum is ___ nurse.', 'a'],
        ['___ moon is beautiful tonight.', 'The'],
        [u ? 'I love ___ chocolate. (загалом)' : 'I love ___ chocolate. (вообще)', 'без артикля'],
        ['It was ___ best film of the year.', 'the'],
        ['He waited for ___ hour.', 'an'],
        ['She plays ___ violin.', 'the'],
      ] },
    ],
    faq: u ? [
      { q: 'Яка різниця між a і the?', a: 'A означає «якийсь один», коли згадуємо вперше або неважливо який: I want a sandwich. The означає конкретний, відомий обом: The sandwich was tasty.' },
      { q: 'Коли a, а коли an?', a: 'Залежить від першого звуку наступного слова: a перед приголосним звуком (a book, a university), an перед голосним (an egg, an hour).' },
      { q: 'Коли артикль не потрібен?', a: 'Перед іменами, назвами міст і країн, мовами, прийомами їжі, а також перед множиною й незлічуваними іменниками, коли говоримо загалом: Dogs are clever.' },
      { q: 'Чому кажуть the piano, але play football?', a: 'Перед музичними інструментами ставимо the (play the guitar), а перед видами спорту артикль не потрібен (play tennis).' },
      { q: 'Чи ставиться a перед множиною?', a: 'Ні. A / an лише з одниною злічуваних іменників. Для множини: some books або просто books.' },
    ] : [
      { q: 'Какая разница между a и the?', a: 'A значит «какой-то один», когда упоминаем впервые или неважно какой: I want a sandwich. The значит конкретный, известный обоим: The sandwich was tasty.' },
      { q: 'Когда a, а когда an?', a: 'Зависит от первого звука следующего слова: a перед согласным звуком (a book, a university), an перед гласным (an egg, an hour).' },
      { q: 'Когда артикль не нужен?', a: 'Перед именами, названиями городов и стран, языками, приёмами пищи, а также перед множественным числом и неисчисляемыми, когда говорим вообще: Dogs are clever.' },
      { q: 'Почему говорят the piano, но play football?', a: 'Перед музыкальными инструментами ставим the (play the guitar), а перед видами спорта артикль не нужен (play tennis).' },
      { q: 'Ставится ли a перед множественным числом?', a: 'Нет. A / an только с единственным числом исчисляемых существительных. Для множественного: some books или просто books.' },
    ],
    links: [
      { href: '/grammar/comparatives-superlatives', label: u ? 'Ступені порівняння (the best)' : 'Степени сравнения (the best)' },
      { href: '/grammar/trainer/there-is-are', label: 'There is / there are' },
      { href: '/grammar-book/beginner/am-is-are', label: 'Am, is, are' },
    ],
  };
};

export const GUIDES_4: Record<string, { uk: Guide; ru: Guide }> = {
  'grammar:past-simple': { uk: ps('uk'), ru: ps('ru') },
  'grammar:present-perfect': { uk: pp('uk'), ru: pp('ru') },
  'grammar:passive-voice': { uk: pv('uk'), ru: pv('ru') },
  'grammar:articles': { uk: ar('uk'), ru: ar('ru') },
};
