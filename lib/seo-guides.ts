// Розширені пояснення під пошукові запити для сторінок, які вже на позиціях 8-20 у Google.
// Показуються під уроком або розділом граматики: правило, таблиці, багато прикладів, вправи з відповідями, FAQ і внутрішні посилання.
// Мови: uk і ru (англійською сторінки не дублюємо).

export type GBlock =
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'p'; text: string } // **жирний** і [посилання](/шлях)
  | { t: 'ul'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'ex'; items: [string, string][] } // англійський приклад + переклад
  | { t: 'quiz'; title: string; items: [string, string][] } // завдання + відповідь (розгортається)
  | { t: 'img'; src: string; w: number; h: number; alt: string; cap: string }; // картинка-шпаргалка (для Google Картинок)
export type Guide = { title: string; blocks: GBlock[]; faq: { q: string; a: string }[]; links: { href: string; label: string }[] };
type Both = { uk: Guide; ru: Guide };

// ---------- Have you ever ----------
const HYE_EX: [string, string, string][] = [
  ['Have you ever tried sushi?', 'Ти коли-небудь куштував суші?', 'Ты когда-нибудь пробовал суши?'],
  ['Have you ever been to London?', 'Ти коли-небудь був у Лондоні?', 'Ты когда-нибудь был в Лондоне?'],
  ['Have you ever seen snow in May?', 'Ти коли-небудь бачив сніг у травні?', 'Ты когда-нибудь видел снег в мае?'],
  ['Have you ever met a famous person?', 'Ти коли-небудь зустрічав відому людину?', 'Ты когда-нибудь встречал известного человека?'],
  ['Have you ever lost your phone?', 'Ти коли-небудь губив телефон?', 'Ты когда-нибудь терял телефон?'],
  ['Have you ever flown on a plane?', 'Ти коли-небудь літав літаком?', 'Ты когда-нибудь летал на самолёте?'],
  ['Have you ever broken a bone?', 'Ти коли-небудь ламав кістку?', 'Ты когда-нибудь ломал кость?'],
  ['Have you ever cooked dinner for your family?', 'Ти коли-небудь готував вечерю для сім’ї?', 'Ты когда-нибудь готовил ужин для семьи?'],
  ['Have you ever won a competition?', 'Ти коли-небудь вигравав змагання?', 'Ты когда-нибудь выигрывал соревнование?'],
  ['Have you ever forgotten someone’s birthday?', 'Ти коли-небудь забував про чийсь день народження?', 'Ты когда-нибудь забывал о чьём-то дне рождения?'],
  ['Have you ever ridden a horse?', 'Ти коли-небудь їздив верхи на коні?', 'Ты когда-нибудь ездил верхом на лошади?'],
  ['Have you ever slept in a tent?', 'Ти коли-небудь спав у наметі?', 'Ты когда-нибудь спал в палатке?'],
  ['Have you ever watched a film twice in one day?', 'Ти коли-небудь дивився фільм двічі за день?', 'Ты когда-нибудь смотрел фильм дважды за день?'],
  ['Have you ever spoken to a native speaker?', 'Ти коли-небудь розмовляв з носієм мови?', 'Ты когда-нибудь разговаривал с носителем языка?'],
  ['Have you ever been on TV?', 'Ти коли-небудь був на телебаченні?', 'Ты когда-нибудь был на телевидении?'],
  ['Has she ever visited Paris?', 'Вона коли-небудь була в Парижі?', 'Она когда-нибудь была в Париже?'],
  ['Has your dad ever cooked pancakes?', 'Твій тато коли-небудь пік млинці?', 'Твой папа когда-нибудь пёк блины?'],
  ['Have they ever played this game?', 'Вони коли-небудь грали в цю гру?', 'Они когда-нибудь играли в эту игру?'],
];
const HYE_ANS: [string, string, string][] = [
  ['Yes, I have. I tried it last summer.', 'Так. Я куштував минулого літа.', 'Да. Я пробовал прошлым летом.'],
  ['No, I haven’t. But I’d love to.', 'Ні. Але дуже хотів би.', 'Нет. Но очень хотел бы.'],
  ['No, never.', 'Ні, ніколи.', 'Нет, никогда.'],
  ['Yes, once. / Yes, twice. / Yes, many times.', 'Так, один раз. / Так, двічі. / Так, багато разів.', 'Да, один раз. / Да, дважды. / Да, много раз.'],
  ['I’ve never been to London.', 'Я ніколи не був у Лондоні.', 'Я никогда не был в Лондоне.'],
  ['Yes, she has. / No, she hasn’t.', 'Так, була. / Ні, не була.', 'Да, была. / Нет, не была.'],
];
const hye = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  const tr = (r: [string, string, string]) => [r[0], u ? r[1] : r[2]] as [string, string];
  return {
    title: u ? 'Have you ever: правило, приклади й вправи' : 'Have you ever: правило, примеры и упражнения',
    blocks: [
      { t: 'p', text: u ? '**Have you ever...?** перекладається як «Ти коли-небудь...?». Це питання в часі **Present Perfect** про життєвий досвід: чи траплялося це з людиною хоч раз у житті, без точної дати.' : '**Have you ever...?** переводится как «Ты когда-нибудь...?». Это вопрос во времени **Present Perfect** о жизненном опыте: случалось ли это с человеком хоть раз в жизни, без точной даты.' },
      { t: 'h2', text: u ? 'Як будується питання Have you ever' : 'Как строится вопрос Have you ever' },
      { t: 'table', head: u ? ['Хто', 'Питання', 'Приклад'] : ['Кто', 'Вопрос', 'Пример'], rows: [
        ['I / you / we / they', 'Have + … + ever + V3?', 'Have you ever tried sushi?'],
        ['he / she / it', 'Has + … + ever + V3?', 'Has she ever been to Paris?'],
      ] },
      { t: 'p', text: u ? 'V3 це третя форма дієслова: для правильних дієслів закінчення -ed (tried, visited, watched), неправильні треба знати: been, seen, eaten, flown. Усі форми є в [таблиці неправильних дієслів](/irregular-verbs).' : 'V3 это третья форма глагола: у правильных глаголов окончание -ed (tried, visited, watched), неправильные нужно знать: been, seen, eaten, flown. Все формы есть в [таблице неправильных глаголов](/irregular-verbs).' },
      { t: 'h2', text: u ? '18 прикладів питань Have you ever з перекладом' : '18 примеров вопросов Have you ever с переводом' },
      { t: 'ex', items: HYE_EX.map(tr) },
      { t: 'h2', text: u ? 'Як відповідати на Have you ever' : 'Как отвечать на Have you ever' },
      { t: 'ex', items: HYE_ANS.map(tr) },
      { t: 'p', text: u ? 'Якщо називаємо **коли саме** це сталося, переходимо в Past Simple: Have you ever been to Italy? Yes, I have. I **went** there in 2023. Present Perfect питає про досвід, Past Simple розповідає деталі.' : 'Если называем, **когда именно** это случилось, переходим в Past Simple: Have you ever been to Italy? Yes, I have. I **went** there in 2023. Present Perfect спрашивает об опыте, Past Simple рассказывает детали.' },
      { t: 'h2', text: u ? 'Ever, never, once, twice, many times' : 'Ever, never, once, twice, many times' },
      { t: 'table', head: u ? ['Слово', 'Значення', 'Приклад'] : ['Слово', 'Значение', 'Пример'], rows: [
        ['ever', u ? 'коли-небудь (у питанні)' : 'когда-нибудь (в вопросе)', 'Have you ever seen a whale?'],
        ['never', u ? 'ніколи (без not)' : 'никогда (без not)', 'I have never seen a whale.'],
        ['once / twice', u ? 'один раз / двічі' : 'один раз / дважды', 'I have been there twice.'],
        ['many times', u ? 'багато разів' : 'много раз', 'We have watched it many times.'],
        ['before', u ? 'раніше' : 'раньше', 'Have you done this before?'],
      ] },
      { t: 'h2', text: u ? 'Been чи gone: часта плутанина' : 'Been или gone: частая путаница' },
      { t: 'p', text: u ? '**Have you ever been to Spain?** означає «Ти коли-небудь був в Іспанії (і повернувся)?». **She has gone to Spain** означає «Вона поїхала в Іспанію (і зараз там)». У питаннях про досвід майже завжди потрібне **been**.' : '**Have you ever been to Spain?** значит «Ты когда-нибудь был в Испании (и вернулся)?». **She has gone to Spain** значит «Она уехала в Испанию (и сейчас там)». В вопросах об опыте почти всегда нужно **been**.' },
      { t: 'h2', text: u ? 'Як правильно' : 'Как правильно' },
      { t: 'table', head: u ? ['Як правильно', 'Чому'] : ['Как правильно', 'Почему'], rows: [
        ['Have you ever tried sushi?', u ? 'досвід без дати = Present Perfect' : 'опыт без даты = Present Perfect'],
        ['Have you ever seen it?', u ? 'після have потрібна V3' : 'после have нужна V3'],
        ['I have never been there.', u ? 'never вже заперечення' : 'never уже отрицание'],
        ['Did you go to London last year?', u ? 'last year = Past Simple' : 'last year = Past Simple'],
        ['Have you ever...?', u ? 'has тільки з he, she, it' : 'has только с he, she, it'],
      ] },
      { t: 'quiz', title: u ? 'Вправа 1. Постав дієслово в правильну форму' : 'Упражнение 1. Поставь глагол в правильную форму', items: [
        ['Have you ever ___ (eat) octopus?', 'eaten'], ['Has he ever ___ (be) to Canada?', 'been'], ['Have you ever ___ (see) a ghost?', 'seen'],
        ['Have they ever ___ (play) chess?', 'played'], ['Have you ever ___ (fly) in a helicopter?', 'flown'], ['Has she ever ___ (write) a song?', 'written'],
        ['Have you ever ___ (lose) your keys?', 'lost'], ['Have you ever ___ (swim) in the ocean?', 'swum'],
      ] },
      { t: 'quiz', title: u ? 'Вправа 2. Переклади англійською' : 'Упражнение 2. Переведи на английский', items: u ? [
        ['Ти коли-небудь бачив веселку двічі за день?', 'Have you ever seen a rainbow twice in one day?'], ['Я ніколи не був у горах.', 'I have never been to the mountains.'],
        ['Вона коли-небудь вигравала приз?', 'Has she ever won a prize?'], ['Ми бачили цей фільм багато разів.', 'We have seen this film many times.'],
        ['Ти коли-небудь готував піцу? Так, минулого тижня.', 'Have you ever made pizza? Yes, I have. I made it last week.'],
      ] : [
        ['Ты когда-нибудь видел радугу дважды за день?', 'Have you ever seen a rainbow twice in one day?'], ['Я никогда не был в горах.', 'I have never been to the mountains.'],
        ['Она когда-нибудь выигрывала приз?', 'Has she ever won a prize?'], ['Мы видели этот фильм много раз.', 'We have seen this film many times.'],
        ['Ты когда-нибудь готовил пиццу? Да, на прошлой неделе.', 'Have you ever made pizza? Yes, I have. I made it last week.'],
      ] },
      { t: 'h2', text: u ? '20 питань Have you ever для розмови' : '20 вопросов Have you ever для разговора' },
      { t: 'ul', items: ['Have you ever been on a plane?', 'Have you ever eaten something really strange?', 'Have you ever lost something important?', 'Have you ever met someone famous?', 'Have you ever stayed up all night?', 'Have you ever been really scared?', 'Have you ever laughed at the wrong moment?', 'Have you ever cooked a meal for friends?', 'Have you ever broken something expensive?', 'Have you ever been late for something important?', 'Have you ever sung karaoke?', 'Have you ever seen a shooting star?', 'Have you ever helped a stranger?', 'Have you ever forgotten your homework?', 'Have you ever won a prize?', 'Have you ever been to a concert?', 'Have you ever tried an extreme sport?', 'Have you ever had a pet?', 'Have you ever cried at a film?', 'Have you ever written a letter by hand?'] },
      { t: 'p', text: u ? 'Порада вчителю: після кожної відповіді Yes ставте follow-up у Past Simple: When was it? Where were you? How did you feel? Так учень тренує обидва часи в живій розмові. Більше ідей у статті [розмовні теми з англійської мови](/blog/temy-dlya-rozmovy-anglijskoyu).' : 'Совет учителю: после каждого ответа Yes задавайте follow-up в Past Simple: When was it? Where were you? How did you feel? Так ученик тренирует оба времени в живом разговоре. Больше идей в статье [темы для разговора на английском](/blog/temy-dlya-rozmovy-anglijskoyu).' },
    ],
    faq: u ? [
      { q: 'Як перекласти Have you ever?', a: 'Have you ever...? означає «Ти коли-небудь...?». Наприклад, Have you ever been to Italy? означає «Ти коли-небудь був в Італії?».' },
      { q: 'Який час у питанні Have you ever?', a: 'Present Perfect: have або has, потім ever і третя форма дієслова (V3): Have you ever tried it?' },
      { q: 'Як коротко відповісти на Have you ever?', a: 'Yes, I have або No, I haven’t. Можна додати never: No, I’ve never tried it. Якщо називаєте дату, далі говоріть у Past Simple.' },
      { q: 'Чому не можна сказати Did you ever...?', a: 'У британській англійській для досвіду без дати вживають Present Perfect: Have you ever...? Did you ever... зустрічається в американській розмовній мові, але в школі й на НМТ правильна форма Have you ever.' },
    ] : [
      { q: 'Как перевести Have you ever?', a: 'Have you ever...? значит «Ты когда-нибудь...?». Например, Have you ever been to Italy? значит «Ты когда-нибудь был в Италии?».' },
      { q: 'Какое время в вопросе Have you ever?', a: 'Present Perfect: have или has, потом ever и третья форма глагола (V3): Have you ever tried it?' },
      { q: 'Как коротко ответить на Have you ever?', a: 'Yes, I have или No, I haven’t. Можно добавить never: No, I’ve never tried it. Если называете дату, дальше говорите в Past Simple.' },
      { q: 'Почему нельзя сказать Did you ever...?', a: 'В британском английском для опыта без даты используют Present Perfect: Have you ever...? Did you ever... встречается в американской разговорной речи, но в школе и на НМТ правильная форма Have you ever.' },
    ],
    links: [
      { href: '/irregular-verbs', label: u ? 'Таблиця неправильних дієслів (V3)' : 'Таблица неправильных глаголов (V3)' },
      { href: '/grammar', label: u ? 'Вся граматика з вправами' : 'Вся грамматика с упражнениями' },
      { href: '/blog/temy-dlya-rozmovy-anglijskoyu', label: u ? 'Розмовні теми з англійської мови' : 'Темы для разговора на английском' },
      { href: '/grammar-book/beginner/am-is-are', label: u ? 'Am, is, are: правило для початківців' : 'Am, is, are: правило для начинающих' },
    ],
  };
};

// ---------- am / is / are ----------
const be = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  const x = (en: string, uk: string, ru: string): [string, string] => [en, u ? uk : ru];
  return {
    title: u ? 'Am, is, are: правило, таблиця і вправи з відповідями' : 'Am, is, are: правило, таблица и упражнения с ответами',
    blocks: [
      { t: 'p', text: u ? '**Am, is, are** це три форми дієслова **to be** («бути») в теперішньому часі. Українською ми часто пропускаємо «є»: «Я учень», «Вона вдома». В англійській дієслово потрібне завжди: I **am** a student. She **is** at home.' : '**Am, is, are** это три формы глагола **to be** («быть») в настоящем времени. По-русски мы пропускаем «есть»: «Я ученик», «Она дома». В английском глагол нужен всегда: I **am** a student. She **is** at home.' },
      { t: 'h2', text: u ? 'Правило: коли am, коли is, коли are' : 'Правило: когда am, когда is, когда are' },
      { t: 'table', head: u ? ['Займенник', 'Форма', 'Коротко', 'Приклад'] : ['Местоимение', 'Форма', 'Кратко', 'Пример'], rows: [
        ['I', 'am', 'I’m', 'I am ten. / I’m ten.'],
        ['he / she / it', 'is', 'he’s, she’s, it’s', 'She is my sister.'],
        ['you / we / they', 'are', 'you’re, we’re, they’re', 'They are friends.'],
      ] },
      { t: 'img', src: u ? '/img/grammar/am-is-are-tablytsia.webp' : '/img/grammar/am-is-are-tablitsa.webp', w: 1200, h: 1500, alt: u ? 'Таблиця am, is, are: дієслово to be в теперішньому часі, коротка форма, заперечення і питання з прикладами' : 'Таблица am, is, are: глагол to be в настоящем времени, краткая форма, отрицание и вопрос с примерами', cap: u ? 'Am, is, are: шпаргалка-таблиця' : 'Am, is, are: шпаргалка-таблица' },
      { t: 'p', text: u ? 'Просте правило для запам’ятовування: **I** завжди з **am**, **один** (he, she, it, my cat, Tom) з **is**, **багато** (we, they, my friends) і **you** з **are**. Навіть коли you це одна людина, все одно **you are**.' : 'Простое правило для запоминания: **I** всегда с **am**, **один** (he, she, it, my cat, Tom) с **is**, **много** (we, they, my friends) и **you** с **are**. Даже если you это один человек, всё равно **you are**.' },
      { t: 'h2', text: u ? 'Заперечення: am not, isn’t, aren’t' : 'Отрицание: am not, isn’t, aren’t' },
      { t: 'table', head: u ? ['Повна форма', 'Коротка форма', 'Приклад'] : ['Полная форма', 'Краткая форма', 'Пример'], rows: [
        ['I am not', 'I’m not', 'I’m not tired.'],
        ['he / she / it is not', 'isn’t', 'It isn’t cold.'],
        ['you / we / they are not', 'aren’t', 'We aren’t late.'],
      ] },
      { t: 'h2', text: u ? 'Питання й короткі відповіді' : 'Вопросы и краткие ответы' },
      { t: 'p', text: u ? 'Щоб запитати, ставимо am, is або are на початок: You are ready → **Are you** ready? Детально про питання в розділі [am, is, are у питаннях](/grammar-book/beginner/am-is-are-questions).' : 'Чтобы спросить, ставим am, is или are в начало: You are ready → **Are you** ready? Подробно о вопросах в разделе [am, is, are в вопросах](/grammar-book/beginner/am-is-are-questions).' },
      { t: 'ex', items: [x('Are you a student? Yes, I am. / No, I’m not.', 'Ти учень? Так. / Ні.', 'Ты ученик? Да. / Нет.'), x('Is she at home? Yes, she is. / No, she isn’t.', 'Вона вдома? Так. / Ні.', 'Она дома? Да. / Нет.'), x('Are they hungry? Yes, they are. / No, they aren’t.', 'Вони голодні? Так. / Ні.', 'Они голодные? Да. / Нет.'), x('Where is my phone? It’s on the table.', 'Де мій телефон? На столі.', 'Где мой телефон? На столе.'), x('How old are you? I’m twelve.', 'Скільки тобі років? Дванадцять.', 'Сколько тебе лет? Двенадцать.')] },
      { t: 'h2', text: u ? '20 речень з am, is, are з перекладом' : '20 предложений с am, is, are с переводом' },
      { t: 'ex', items: [
        x('I am happy today.', 'Я сьогодні щасливий.', 'Я сегодня счастлив.'), x('My name is Anna.', 'Мене звати Анна.', 'Меня зовут Анна.'), x('You are my best friend.', 'Ти мій найкращий друг.', 'Ты мой лучший друг.'),
        x('He is a doctor.', 'Він лікар.', 'Он врач.'), x('She is twelve years old.', 'Їй дванадцять років.', 'Ей двенадцать лет.'), x('It is very hot today.', 'Сьогодні дуже спекотно.', 'Сегодня очень жарко.'),
        x('We are in the park.', 'Ми в парку.', 'Мы в парке.'), x('They are from London.', 'Вони з Лондона.', 'Они из Лондона.'), x('My cat is black.', 'Мій кіт чорний.', 'Мой кот чёрный.'),
        x('My parents are at work.', 'Мої батьки на роботі.', 'Мои родители на работе.'), x('The book is on the table.', 'Книжка на столі.', 'Книга на столе.'), x('The shops are closed.', 'Магазини зачинені.', 'Магазины закрыты.'),
        x('I’m not hungry.', 'Я не голодний.', 'Я не голоден.'), x('She isn’t at school.', 'Її немає в школі.', 'Её нет в школе.'), x('We aren’t tired.', 'Ми не втомлені.', 'Мы не устали.'),
        x('This is my brother.', 'Це мій брат.', 'Это мой брат.'), x('These are my shoes.', 'Це мої черевики.', 'Это мои ботинки.'), x('English is easy!', 'Англійська легка!', 'Английский лёгкий!'),
        x('Tom and Lily are cousins.', 'Том і Лілі двоюрідні брат і сестра.', 'Том и Лили двоюродные брат и сестра.'), x('There is a cat in the garden.', 'У саду є кіт.', 'В саду есть кот.'),
      ] },
      { t: 'h2', text: u ? 'Як правильно: am, is, are' : 'Как правильно: am, is, are' },
      { t: 'table', head: u ? ['Як правильно', 'Чому'] : ['Как правильно', 'Почему'], rows: [
        ['I am a student.', u ? 'to be не пропускаємо' : 'to be не пропускаем'],
        ['She is happy.', u ? 'she = один, тому is' : 'she = один, поэтому is'],
        ['My friends are nice.', u ? 'friends = багато, тому are' : 'friends = много, поэтому are'],
        ['I’m not tired.', u ? 'amn’t не існує' : 'amn’t не существует'],
        ['I agree.', u ? 'agree вже дієслово' : 'agree уже глагол'],
        ['You are late.', u ? 'you завжди з are' : 'you всегда с are'],
      ] },
      { t: 'quiz', title: u ? 'Вправа 1. Встав am, is або are' : 'Упражнение 1. Вставь am, is или are', items: [
        ['I ___ at home.', 'am'], ['She ___ my teacher.', 'is'], ['We ___ in class 5.', 'are'], ['It ___ cold today.', 'is'], ['You ___ very kind.', 'are'],
        ['My dog ___ hungry.', 'is'], ['My grandparents ___ from Leeds.', 'are'], ['The milk ___ in the fridge.', 'is'], ['Tom and I ___ friends.', 'are'], ['I ___ not tired.', 'am'],
      ] },
      { t: 'quiz', title: u ? 'Вправа 2. Зроби речення заперечним' : 'Упражнение 2. Сделай предложение отрицательным', items: [
        ['He is at school.', 'He isn’t at school.'], ['I am hungry.', 'I’m not hungry.'], ['They are happy.', 'They aren’t happy.'], ['It is my bag.', 'It isn’t my bag.'], ['We are late.', 'We aren’t late.'],
      ] },
      { t: 'quiz', title: u ? 'Вправа 3. Переклади англійською' : 'Упражнение 3. Переведи на английский', items: u ? [
        ['Я учень.', 'I am a student. / I’m a student.'], ['Вона вдома?', 'Is she at home?'], ['Ми не втомлені.', 'We aren’t tired.'], ['Мої друзі в парку.', 'My friends are in the park.'], ['Скільки тобі років?', 'How old are you?'],
      ] : [
        ['Я ученик.', 'I am a student. / I’m a student.'], ['Она дома?', 'Is she at home?'], ['Мы не устали.', 'We aren’t tired.'], ['Мои друзья в парке.', 'My friends are in the park.'], ['Сколько тебе лет?', 'How old are you?'],
      ] },
    ],
    faq: u ? [
      { q: 'Коли вживати am, is, are?', a: 'Am тільки з I (I am). Is з he, she, it і з одним предметом чи людиною (my cat is). Are з you, we, they і з кількома (my friends are).' },
      { q: 'Чому you are, а не you is?', a: 'Так склалося історично: з you дієслово завжди у формі are, навіть коли ми говоримо до однієї людини.' },
      { q: 'Як сказати «я не» з am?', a: 'I am not або коротко I’m not. Форми amn’t немає. У питанні-хвостику кажуть aren’t I?: I’m late, aren’t I?' },
      { q: 'Чим відрізняється is і are у реченнях з there?', a: 'There is для одного предмета (There is a cat), there are для кількох (There are two cats).' },
      { q: 'Що таке дієслово to be?', a: 'To be означає «бути, знаходитися». У теперішньому часі воно має три форми: am, is, are. У минулому: was і were.' },
      { q: 'Як перекладаються am, is, are?', a: 'Зазвичай ніяк: «Я учень» це I am a student. Українською «є» пропускаємо, а англійською to be обов’язкове.' },
    ] : [
      { q: 'Когда употреблять am, is, are?', a: 'Am только с I (I am). Is с he, she, it и с одним предметом или человеком (my cat is). Are с you, we, they и с несколькими (my friends are).' },
      { q: 'Почему you are, а не you is?', a: 'Так сложилось исторически: с you глагол всегда в форме are, даже когда мы говорим с одним человеком.' },
      { q: 'Как сказать «я не» с am?', a: 'I am not или кратко I’m not. Формы amn’t нет. В вопросе-хвостике говорят aren’t I?: I’m late, aren’t I?' },
      { q: 'Чем отличается is и are в предложениях с there?', a: 'There is для одного предмета (There is a cat), there are для нескольких (There are two cats).' },
      { q: 'Что такое глагол to be?', a: 'To be значит «быть, находиться». В настоящем времени у него три формы: am, is, are. В прошедшем: was и were.' },
      { q: 'Как переводятся am, is, are?', a: 'Обычно никак: «Я ученик» это I am a student. По-русски «есть» пропускаем, а в английском to be обязателен.' },
    ],
    links: [
      { href: '/grammar-book/beginner/am-is-are-questions', label: u ? 'Am, is, are у питаннях' : 'Am, is, are в вопросах' },
      { href: '/grammar-book/beginner/was-were', label: 'Was / were' },
      { href: '/grammar-book/beginner/present-simple', label: 'Present Simple' },
      { href: '/lessons/gr-have-you-ever', label: u ? 'Have you ever: досвід англійською' : 'Have you ever: опыт на английском' },
      { href: '/blog/temy-dlya-rozmovy-anglijskoyu', label: u ? 'Розмовні теми з англійської мови' : 'Темы для разговора на английском' },
    ],
  };
};


// ---------- Listening A1 / A2 / B1 ----------
type LvInfo = { can: [string, string][]; tasks: [string, string][]; tips: [string, string][]; mins: string };
const LV: Record<'A1' | 'A2' | 'B1', LvInfo> = {
  A1: {
    mins: '1–2',
    can: [
      ['розуміти прості слова й фрази про себе, сім’ю, їжу, кольори і числа', 'понимать простые слова и фразы о себе, семье, еде, цветах и числах'],
      ['розібрати повільне знайомство: ім’я, вік, звідки людина', 'разобрать медленное знакомство: имя, возраст, откуда человек'],
      ['почути число, час і ціну в короткому діалозі', 'услышать число, время и цену в коротком диалоге'],
    ],
    tasks: [['вибрати картинку', 'выбрать картинку'], ['так / ні', 'да / нет'], ['вписати одне слово або число', 'вписать одно слово или число']],
    tips: [
      ['Слухайте одне аудіо 2–3 рази: спершу без тексту, потім зі скриптом.', 'Слушайте одно аудио 2–3 раза: сначала без текста, потом со скриптом.'],
      ['Повторюйте фрази вголос услід за диктором.', 'Повторяйте фразы вслух за диктором.'],
      ['Вчіть слова теми до прослуховування, а не після.', 'Учите слова темы до прослушивания, а не после.'],
    ],
  },
  A2: {
    mins: '2–3',
    can: [
      ['зрозуміти головне в короткому діалозі в магазині, кафе, на вокзалі', 'понять главное в коротком диалоге в магазине, кафе, на вокзале'],
      ['почути деталі в оголошенні: час, номер платформи, ціну', 'услышать детали в объявлении: время, номер платформы, цену'],
      ['стежити за простою розповіддю про вихідні, плани чи подорож', 'следить за простым рассказом о выходных, планах или поездке'],
    ],
    tasks: [['true / false', 'true / false'], ['вибір з трьох варіантів', 'выбор из трёх вариантов'], ['заповнити пропуски в нотатках', 'заполнить пропуски в заметках']],
    tips: [
      ['Перед прослуховуванням прочитайте питання: так ви знаєте, що шукати.', 'Перед прослушиванием прочитайте вопросы: так вы знаете, что искать.'],
      ['Не зупиняйтеся на незнайомому слові, слухайте далі.', 'Не останавливайтесь на незнакомом слове, слушайте дальше.'],
      ['Після відповіді відкрийте скрипт і знайдіть, де була підказка.', 'После ответа откройте скрипт и найдите, где была подсказка.'],
    ],
  },
  B1: {
    mins: '3–5',
    can: [
      ['зрозуміти основну думку розмови на знайомі теми: школа, робота, хобі', 'понять основную мысль разговора на знакомые темы: учёба, работа, хобби'],
      ['вловити думку й аргументи мовця в інтерв’ю чи подкасті', 'уловить мнение и аргументы говорящего в интервью или подкасте'],
      ['розуміти інструкції й новини, якщо говорять чітко', 'понимать инструкции и новости, если говорят чётко'],
    ],
    tasks: [['відповідність мовців і тверджень', 'соответствие говорящих и утверждений'], ['вибір з чотирьох варіантів', 'выбор из четырёх вариантов'], ['короткі відповіді на питання', 'короткие ответы на вопросы']],
    tips: [
      ['Слухайте без субтитрів, а скрипт відкривайте лише для перевірки.', 'Слушайте без субтитров, а скрипт открывайте только для проверки.'],
      ['Записуйте ключові слова, а не цілі речення.', 'Записывайте ключевые слова, а не целые предложения.'],
      ['Звертайте увагу на слова but, however, actually: після них часто правильна відповідь.', 'Обращайте внимание на слова but, however, actually: после них часто правильный ответ.'],
    ],
  },
};
// Теми й фрази для гайдів listening: [en, uk, ru]
const LX: Record<'A1' | 'A2' | 'B1', { topics: [string, string, string][]; phrases: [string, string, string][]; quiz: [string, string, string][] }> = {
  A1: {
    topics: [
      ['Знайомство', 'Знакомство', 'name, from, age, nice to meet you'],
      ['Сім’я', 'Семья', 'mum, dad, brother, sister, grandma'],
      ['Їжа', 'Еда', 'breakfast, pizza, apple, water, hungry'],
      ['Час і дні', 'Время и дни', 'Monday, o’clock, today, tomorrow'],
      ['Магазин', 'Магазин', 'how much, pounds, buy, cheap'],
    ],
    phrases: [
      ['What’s your name?', 'Як тебе звати?', 'Как тебя зовут?'],
      ['Where are you from?', 'Звідки ти?', 'Откуда ты?'],
      ['How much is it?', 'Скільки це коштує?', 'Сколько это стоит?'],
      ['What time is it?', 'Котра година?', 'Который час?'],
      ['Can you help me?', 'Можеш мені допомогти?', 'Можешь мне помочь?'],
      ['See you tomorrow!', 'Побачимось завтра!', 'Увидимся завтра!'],
    ],
    quiz: [
      ['Nice to meet you.', 'Приємно познайомитися.', 'Приятно познакомиться.'],
      ['I’m hungry.', 'Я голодний.', 'Я голоден.'],
      ['It’s ten o’clock.', 'Зараз десята година.', 'Сейчас десять часов.'],
      ['How old are you?', 'Скільки тобі років?', 'Сколько тебе лет?'],
    ],
  },
  A2: {
    topics: [
      ['Подорожі', 'Путешествия', 'ticket, platform, delayed, return, departure'],
      ['Покупки', 'Покупки', 'size, try on, receipt, discount, change'],
      ['Кафе і ресторан', 'Кафе и ресторан', 'menu, order, bill, still water, takeaway'],
      ['Погода', 'Погода', 'sunny, cloudy, windy, rain, degrees'],
      ['Плани на вихідні', 'Планы на выходные', 'going to, free, invite, meet, cinema'],
      ['Оголошення', 'Объявления', 'passengers, gate, closed, please note, cancelled'],
    ],
    phrases: [
      ['Could I have the bill, please?', 'Можна рахунок, будь ласка?', 'Можно счёт, пожалуйста?'],
      ['The train to London is delayed.', 'Потяг до Лондона затримується.', 'Поезд в Лондон задерживается.'],
      ['Can I try it on?', 'Можна приміряти?', 'Можно примерить?'],
      ['What are you doing this weekend?', 'Що ти робиш на вихідних?', 'Что ты делаешь на выходных?'],
      ['It’s going to rain later.', 'Пізніше буде дощ.', 'Позже будет дождь.'],
      ['Sorry, could you say that again?', 'Вибачте, можете повторити?', 'Извините, можете повторить?'],
      ['How do I get to the station?', 'Як дістатися до вокзалу?', 'Как добраться до вокзала?'],
      ['That sounds great!', 'Звучить чудово!', 'Звучит отлично!'],
    ],
    quiz: [
      ['The flight is cancelled.', 'Рейс скасовано.', 'Рейс отменён.'],
      ['Is this seat free?', 'Це місце вільне?', 'Это место свободно?'],
      ['Keep the change.', 'Решти не треба.', 'Сдачи не надо.'],
      ['I’m afraid we’re closed.', 'На жаль, ми зачинені.', 'К сожалению, мы закрыты.'],
      ['Turn left at the bank.', 'Біля банку поверніть ліворуч.', 'У банка поверните налево.'],
    ],
  },
  B1: {
    topics: [
      ['Робота й навчання', 'Работа и учёба', 'interview, deadline, course, apply, experience'],
      ['Здоров’я', 'Здоровье', 'appointment, symptoms, prescription, feel better'],
      ['Технології', 'Технологии', 'app, update, screen time, download, online'],
      ['Довкілля', 'Экология', 'recycle, plastic, climate, waste, energy'],
      ['Думки й поради', 'Мнения и советы', 'in my opinion, I’d suggest, on the other hand'],
    ],
    phrases: [
      ['As far as I know…', 'Наскільки я знаю…', 'Насколько я знаю…'],
      ['It depends on the situation.', 'Це залежить від ситуації.', 'Это зависит от ситуации.'],
      ['I’d rather stay at home.', 'Я б краще залишився вдома.', 'Я бы лучше остался дома.'],
      ['What I mean is…', 'Я маю на увазі…', 'Я имею в виду…'],
      ['That makes sense.', 'Це логічно.', 'Это логично.'],
      ['Let me think about it.', 'Дай мені подумати.', 'Дай мне подумать.'],
    ],
    quiz: [
      ['I’m running out of time.', 'У мене закінчується час.', 'У меня заканчивается время.'],
      ['It’s up to you.', 'Вирішувати тобі.', 'Решать тебе.'],
      ['I couldn’t agree more.', 'Повністю згоден.', 'Полностью согласен.'],
      ['Let’s put it off until Friday.', 'Давай відкладемо до п’ятниці.', 'Давай отложим до пятницы.'],
    ],
  },
};

const listening = (lv: 'A1' | 'A2' | 'B1', L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk'; const i = u ? 0 : 1; const x = LV[lv];
  const next = lv === 'A1' ? 'A2' : lv === 'A2' ? 'B1' : 'B2';
  return {
    title: u ? `Listening ${lv}: що вміти і як тренувати` : `Listening ${lv}: что уметь и как тренировать`,
    blocks: [
      { t: 'p', text: u ? `**Listening ${lv}** це аудіювання англійською рівня ${lv}. Кожне аудіо на сторінці триває ${x.mins} хвилини, має скрипт, переклад і завдання з автоперевіркою. Реєстрація не потрібна.` : `**Listening ${lv}** это аудирование на английском уровня ${lv}. Каждое аудио на странице длится ${x.mins} минуты, есть скрипт, перевод и задания с автопроверкой. Регистрация не нужна.` },
      { t: 'h2', text: u ? `Що вміє учень рівня ${lv} в аудіюванні` : `Что умеет ученик уровня ${lv} в аудировании` },
      { t: 'ul', items: x.can.map((c) => c[i]) },
      { t: 'h2', text: u ? `Які завдання є в listening ${lv}` : `Какие задания есть в listening ${lv}` },
      { t: 'ul', items: x.tasks.map((c) => c[i]) },
      { t: 'h2', text: u ? 'Як тренувати аудіювання' : 'Как тренировать аудирование' },
      { t: 'ul', items: x.tips.map((c) => c[i]) },
      { t: 'h2', text: u ? `Теми аудіо рівня ${lv} і слова, які варто знати` : `Темы аудио уровня ${lv} и слова, которые стоит знать` },
      { t: 'table', head: u ? ['Тема', 'Ключові слова'] : ['Тема', 'Ключевые слова'], rows: LX[lv].topics.map(([tu, tr, w]) => [u ? tu : tr, w]) },
      { t: 'h2', text: u ? `Фрази, які часто звучать у listening ${lv}` : `Фразы, которые часто звучат в listening ${lv}` },
      { t: 'ex', items: LX[lv].phrases.map(([en, tu, tr]) => [en, u ? tu : tr] as [string, string]) },
      { t: 'h2', text: u ? 'План на 2 тижні' : 'План на 2 недели' },
      { t: 'ul', items: u
        ? ['**Дні 1–3.** Одне аудіо на день: спершу слухайте без тексту, потім зі скриптом і ще раз без нього.', '**Дні 4–7.** Виписуйте 5 нових слів з кожного аудіо й повторюйте їх уголос.', '**Тиждень 2.** Слухайте кожне аудіо двічі: на першому колі головна думка, на другому деталі (числа, час, місця).', '**Наприкінці.** Повторіть аудіо, з якими було найважче, і перевірте, чи розумієте їх тепер без тексту.']
        : ['**Дни 1–3.** Одно аудио в день: сначала слушайте без текста, потом со скриптом и ещё раз без него.', '**Дни 4–7.** Выписывайте 5 новых слов из каждого аудио и повторяйте их вслух.', '**Неделя 2.** Слушайте каждое аудио дважды: на первом круге главная мысль, на втором детали (числа, время, места).', '**В конце.** Повторите аудио, с которыми было сложнее всего, и проверьте, понимаете ли их теперь без текста.'] },
      { t: 'quiz', title: u ? 'Міні-тест: що означає фраза?' : 'Мини-тест: что значит фраза?', items: LX[lv].quiz.map(([en, tu, tr]) => [en, u ? tu : tr] as [string, string]) },
    ],
    faq: [
      { q: u ? `Що таке listening ${lv}?` : `Что такое listening ${lv}?`, a: u ? `Це завдання на розуміння англійської на слух для рівня ${lv} за шкалою CEFR. Ви слухаєте діалог чи оголошення і відповідаєте на питання.` : `Это задания на понимание английского на слух для уровня ${lv} по шкале CEFR. Вы слушаете диалог или объявление и отвечаете на вопросы.` },
      { q: u ? 'Чи є відповіді й текст аудіо?' : 'Есть ли ответы и текст аудио?', a: u ? 'Так. Після перевірки видно правильні відповіді, а скрипт і переклад відкриваються під аудіо.' : 'Да. После проверки видны правильные ответы, а скрипт и перевод открываются под аудио.' },
      { q: u ? 'Чи потрібна реєстрація?' : 'Нужна ли регистрация?', a: u ? 'Ні. Слухати й виконувати завдання можна безкоштовно без реєстрації.' : 'Нет. Слушать и выполнять задания можно бесплатно без регистрации.' },
      { q: u ? 'Як зрозуміти, що мій рівень вже вищий?' : 'Как понять, что мой уровень уже выше?', a: u ? `Якщо в більшості аудіо ${lv} ви відповідаєте правильно з першого разу, переходьте на ${next} або пройдіть тест на рівень.` : `Если в большинстве аудио ${lv} вы отвечаете правильно с первого раза, переходите на ${next} или пройдите тест на уровень.` },
    ],
    links: [
      { href: `/learn/listening?level=${next}`, label: `Listening ${next}` },
      { href: '/level-test', label: u ? 'Тест на рівень англійської' : 'Тест на уровень английского' },
      { href: '/songs', label: u ? 'Англійська через пісні' : 'Английский через песни' },
    ],
  };
};

// ---------- Present Continuous ----------
const PC_EX: [string, string, string][] = [
  ['I am reading a book now.', 'Я зараз читаю книжку.', 'Я сейчас читаю книгу.'],
  ['She is cooking dinner.', 'Вона готує вечерю.', 'Она готовит ужин.'],
  ['They are playing football in the park.', 'Вони грають у футбол у парку.', 'Они играют в футбол в парке.'],
  ['It is raining.', 'Іде дощ.', 'Идёт дождь.'],
  ['We are not watching TV.', 'Ми не дивимося телевізор.', 'Мы не смотрим телевизор.'],
  ['He isn’t sleeping, he’s doing homework.', 'Він не спить, він робить домашку.', 'Он не спит, он делает домашку.'],
  ['Are you listening to me?', 'Ти мене слухаєш?', 'Ты меня слушаешь?'],
  ['What are you doing?', 'Що ти робиш?', 'Что ты делаешь?'],
  ['I’m meeting Anna tomorrow.', 'Завтра я зустрічаюся з Анною.', 'Завтра я встречаюсь с Анной.'],
  ['My brother is learning to drive this month.', 'Мій брат цього місяця вчиться водити.', 'Мой брат в этом месяце учится водить.'],
];
const pc = (L: 'uk' | 'ru'): Guide => {
  const u = L === 'uk';
  const tr = (r: [string, string, string]) => [r[0], u ? r[1] : r[2]] as [string, string];
  return {
    title: u ? 'Present Continuous: таблиця, приклади й вправи' : 'Present Continuous: таблица, примеры и упражнения',
    blocks: [
      { t: 'p', text: u ? '**Present Continuous** (теперішній тривалий час) описує дію, яка відбувається зараз або в цей період, а також заплановане на найближчий час. Формула: **am / is / are + дієслово з -ing**.' : '**Present Continuous** (настоящее длительное время) описывает действие, которое происходит сейчас или в этот период, а также запланированное на ближайшее время. Формула: **am / is / are + глагол с -ing**.' },
      { t: 'h2', text: u ? 'Таблиця Present Continuous' : 'Таблица Present Continuous' },
      { t: 'table', head: u ? ['', 'Ствердження', 'Заперечення', 'Питання'] : ['', 'Утверждение', 'Отрицание', 'Вопрос'], rows: [
        ['I', 'I am (I’m) working', 'I am not working', 'Am I working?'],
        ['he / she / it', 'She is (she’s) working', 'She isn’t working', 'Is she working?'],
        ['you / we / they', 'They are (they’re) working', 'They aren’t working', 'Are they working?'],
      ] },
      { t: 'h2', text: u ? 'Як додати -ing' : 'Как добавить -ing' },
      { t: 'ul', items: u ? ['Звичайно просто -ing: read → reading, play → playing.', 'Німа -e зникає: make → making, write → writing.', 'Коротке слово на приголосну після голосної: подвоюємо, run → running, sit → sitting.', '-ie → -y: lie → lying, die → dying.'] : ['Обычно просто -ing: read → reading, play → playing.', 'Немая -e исчезает: make → making, write → writing.', 'Короткое слово на согласную после гласной: удваиваем, run → running, sit → sitting.', '-ie → -y: lie → lying, die → dying.'] },
      { t: 'h2', text: u ? '10 прикладів з перекладом' : '10 примеров с переводом' },
      { t: 'ex', items: PC_EX.map(tr) },
      { t: 'h2', text: u ? 'Present Continuous чи Present Simple' : 'Present Continuous или Present Simple' },
      { t: 'p', text: u ? 'Present Simple про звички й факти: **I play tennis on Mondays.** Present Continuous про те, що відбувається зараз: **I am playing tennis now.** Дієслова стану (know, like, want, need) зазвичай не мають -ing: I know, а не I am knowing. Детальніше в [тренажері Simple чи Continuous](/grammar/trainer/simple-vs-continuous).' : 'Present Simple про привычки и факты: **I play tennis on Mondays.** Present Continuous про то, что происходит сейчас: **I am playing tennis now.** Глаголы состояния (know, like, want, need) обычно не имеют -ing: I know, а не I am knowing. Подробнее в [тренажёре Simple или Continuous](/grammar/trainer/simple-vs-continuous).' },
      { t: 'quiz', title: u ? 'Міні-тест' : 'Мини-тест', items: [
        ['Look! The baby ___ (sleep).', 'is sleeping'],
        ['They ___ (not / watch) TV now.', 'aren’t watching'],
        ['___ you ___ (listen) to music?', 'Are you listening'],
        ['I ___ (write) a letter at the moment.', 'am writing'],
        ['She ___ (run) in the park.', 'is running'],
      ] },
    ],
    faq: [
      { q: u ? 'Коли вживається Present Continuous?' : 'Когда употребляется Present Continuous?', a: u ? 'Коли дія відбувається зараз (I am reading), у цей період (I am learning Spanish this year) або запланована на найближчий час (I am meeting Tom tomorrow).' : 'Когда действие происходит сейчас (I am reading), в этот период (I am learning Spanish this year) или запланировано на ближайшее время (I am meeting Tom tomorrow).' },
      { q: u ? 'Яка формула Present Continuous?' : 'Какая формула Present Continuous?', a: u ? 'am / is / are + дієслово з закінченням -ing: I am working, she is working, they are working.' : 'am / is / are + глагол с окончанием -ing: I am working, she is working, they are working.' },
      { q: u ? 'Які слова-маркери Present Continuous?' : 'Какие слова-маркеры Present Continuous?', a: 'now, right now, at the moment, today, this week, Look!, Listen!' },
      { q: u ? 'Чому не можна сказати I am knowing?' : 'Почему нельзя сказать I am knowing?', a: u ? 'Know, like, love, want, need, understand описують стан, а не дію, тому в Present Continuous їх зазвичай не ставлять.' : 'Know, like, love, want, need, understand описывают состояние, а не действие, поэтому в Present Continuous их обычно не ставят.' },
    ],
    links: [
      { href: '/grammar-book/beginner/present-continuous', label: u ? 'Present Continuous для початківців' : 'Present Continuous для начинающих' },
      { href: '/grammar/present-simple', label: 'Present Simple' },
      { href: '/grammar/trainer/simple-vs-continuous', label: u ? 'Тренажер Simple чи Continuous' : 'Тренажёр Simple или Continuous' },
    ],
  };
};

import { GUIDES_2 } from './seo-guides-2';
import { GUIDES_3 } from './seo-guides-3';
import { GUIDES_4 } from './seo-guides-4';
import { GUIDES_5 } from './seo-guides-5';
import { GUIDES_6 } from './seo-guides-6';
import { GUIDES_7 } from './seo-guides-7';
import { GUIDES_8 } from './seo-guides-8';

export const GUIDES: Record<string, Both> = {
  ...GUIDES_2,
  ...GUIDES_3,
  ...GUIDES_4,
  'lesson:gr-have-you-ever': { uk: hye('uk'), ru: hye('ru') },
  'book:am-is-are': { uk: be('uk'), ru: be('ru') },
  'listening:A1': { uk: listening('A1', 'uk'), ru: listening('A1', 'ru') },
  'listening:A2': { uk: listening('A2', 'uk'), ru: listening('A2', 'ru') },
  'listening:B1': { uk: listening('B1', 'uk'), ru: listening('B1', 'ru') },
  'grammar:present-continuous': { uk: pc('uk'), ru: pc('ru') },
  ...GUIDES_5,
  ...GUIDES_6,
  ...GUIDES_7,
  ...GUIDES_8,
};
export function guideFor(key: string, lang: string): Guide | null {
  const g = GUIDES[key]; if (!g) return null;
  return lang === 'ru' ? g.ru : lang === 'uk' ? g.uk : null;
}
