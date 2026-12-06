// Додаткові пісні (частина J): хіти, які часто шукають з перекладом. Тексти пісень не публікуємо.
import type { Song } from './songs';
import type { SongLesson } from './songs-more';
import type { SongMeaning } from './songs-gaga';

type L = { uk: string; ru: string; en: string };
const l = (uk: string, ru: string, en: string): L => ({ uk, ru, en });
const c = (en: string, uk: string, ru: string, e: string) => ({ en, m: l(uk, ru, e) });

export const SONGS_EXTRA8: Song[] = [
  {
    id: 'thunder', artist: 'Imagine Dragons', title: 'Thunder', yt: 'fKopy74weus', year: 2017, level: 'A2-B1', age: 'all',
    about: l(
      'Пісня про хлопця з маленького міста, з мрій якого всі сміялися, а він став зіркою. Ден Рейнольдс розповідав, що в школі почувався дивакуватим і мріяв про музику. Грім тут символ гучного успіху: спершу ти тихий, як блискавка вдалині, а потім про тебе чують усі.',
      'Песня о парне из маленького города, над мечтами которого все смеялись, а он стал звездой. Дэн Рейнольдс рассказывал, что в школе чувствовал себя чудаком и мечтал о музыке. Гром здесь символ громкого успеха: сначала ты тихий, как молния вдалеке, а потом о тебе слышат все.',
      'A song about a small-town kid whose dreams people laughed at, until he became a star. Dan Reynolds said he felt like an outsider at school and dreamed of music. Thunder is a symbol of loud success: at first you are quiet like lightning far away, then everyone hears you.',
    ),
    grammar: l(
      'Past Simple і used to про дитинство: I was a dreamer, People used to laugh at me. І протиставлення then / now: Then I was nobody, now I am a star.',
      'Past Simple и used to о детстве: I was a dreamer, People used to laugh at me. И противопоставление then / now: Then I was nobody, now I am a star.',
      'Past Simple and used to for childhood: I was a dreamer, People used to laugh at me. And then / now: Then I was nobody, now I am a star.',
    ),
    phrases: [
      { en: 'a dreamer', m: l('мрійник', 'мечтатель', 'a person who has big dreams'), ex: 'My little brother is a real dreamer.' },
      { en: 'thunder and lightning', m: l('грім і блискавка', 'гром и молния', 'the noise and the flash in a storm'), ex: 'We heard thunder and saw lightning over the sea.' },
      { en: 'to laugh at someone', m: l('сміятися з когось', 'смеяться над кем-то', 'make fun of someone'), ex: 'Don’t laugh at him, he’s trying his best.' },
      { en: 'to be on the front row', m: l('бути в першому ряду', 'быть в первом ряду', 'sit or stand in the first row'), ex: 'We were on the front row at the concert!' },
      { en: 'to make it', m: l('досягти успіху', 'добиться успеха', 'become successful'), ex: 'She always believed she would make it.' },
    ],
    talk: ['What did you dream about when you were little?', 'Has anyone ever laughed at your idea? What happened?', 'Are you afraid of thunderstorms?'],
  },
  {
    id: 'see-you-again', artist: 'Wiz Khalifa', title: 'See You Again', yt: 'RgKAFK5djSk', year: 2015, level: 'A2-B1', age: 'all',
    about: l(
      'Пісня про прощання з другом, який пішов назавжди. Її записали для фільму «Форсаж 7» на пам’ять про актора Пола Вокера, який загинув в автокатастрофі. Сумна й тепла водночас: друзі згадують шлях, який пройшли разом, і вірять, що колись знову зустрінуться.',
      'Песня о прощании с другом, который ушёл навсегда. Её записали для фильма «Форсаж 7» в память об актёре Поле Уокере, который погиб в автокатастрофе. Грустная и тёплая одновременно: друзья вспоминают путь, который прошли вместе, и верят, что когда-нибудь снова встретятся.',
      'A song about saying goodbye to a friend who is gone forever. It was recorded for Furious 7 in memory of actor Paul Walker, who died in a car crash. It is sad and warm at the same time: friends remember the road they travelled together and believe they will meet again.',
    ),
    grammar: l(
      'Future з will для обіцянок і віри в майбутнє: I’ll see you again, I’ll tell you everything. І It’s been a long day: Present Perfect для того, що щойно скінчилося.',
      'Future с will для обещаний и веры в будущее: I’ll see you again, I’ll tell you everything. И It’s been a long day: Present Perfect для того, что только что закончилось.',
      'Will for promises and hope: I’ll see you again, I’ll tell you everything. And It’s been a long day: Present Perfect for something that has just ended.',
    ),
    phrases: [
      { en: 'to see someone again', m: l('побачити когось знову', 'увидеть кого-то снова', 'meet someone one more time'), ex: 'I hope I’ll see you again next summer.' },
      { en: 'a long way', m: l('довгий шлях', 'долгий путь', 'a long distance or a long time'), ex: 'We’ve come a long way since our first lesson.' },
      { en: 'to let go', m: l('відпустити', 'отпустить', 'stop holding on'), ex: 'It’s hard to let go of old friends.' },
      { en: 'family', m: l('сім’я; близькі люди', 'семья; близкие люди', 'your relatives or very close friends'), ex: 'My teammates are like family to me.' },
      { en: 'to miss someone', m: l('сумувати за кимось', 'скучать по кому-то', 'feel sad when someone is not with you'), ex: 'I miss you so much.' },
    ],
    talk: ['Who is like family to you, but is not a relative?', 'How do you say goodbye to friends when you move or change schools?', 'Which film soundtrack do you remember best?'],
  },
  {
    id: 'memories', artist: 'Maroon 5', title: 'Memories', yt: 'SlPhMPnQ58k', year: 2019, level: 'A2', age: 'all',
    about: l(
      'Спокійна пісня-тост за людей, яких уже немає поруч, і за спогади про них. Соліст Адам Левін присвятив її менеджеру гурту й близькому другу. Мелодія нагадує відомий «Канон» Пахельбеля, тому здається знайомою з першого разу.',
      'Спокойная песня-тост за людей, которых уже нет рядом, и за воспоминания о них. Солист Адам Левин посвятил её менеджеру группы и близкому другу. Мелодия напоминает известный «Канон» Пахельбеля, поэтому кажется знакомой с первого раза.',
      'A calm song that raises a toast to people who are no longer with us and to memories of them. Singer Adam Levine dedicated it to the band’s manager and close friend. The melody recalls Pachelbel’s famous Canon, so it feels familiar from the first listen.',
    ),
    grammar: l(
      'Here’s to... для тосту: Here’s to the ones we love. І Present Simple для того, що відбувається завжди: Memories bring back you.',
      'Here’s to... для тоста: Here’s to the ones we love. И Present Simple для того, что происходит всегда: Memories bring back you.',
      'Here’s to... for a toast: Here’s to the ones we love. And Present Simple for things that always happen: Memories bring you back.',
    ),
    phrases: [
      { en: 'Here’s to...', m: l('За...! (тост)', 'За...! (тост)', 'a way to start a toast'), ex: 'Here’s to our team and our first win!' },
      { en: 'a memory', m: l('спогад', 'воспоминание', 'something you remember'), ex: 'That trip is one of my best memories.' },
      { en: 'to bring back memories', m: l('навіювати спогади', 'навевать воспоминания', 'make you remember the past'), ex: 'This song brings back memories of summer camp.' },
      { en: 'to raise a glass', m: l('підняти келих', 'поднять бокал', 'lift your glass to celebrate someone'), ex: 'Let’s raise a glass to Grandma!' },
      { en: 'the ones we love', m: l('ті, кого ми любимо', 'те, кого мы любим', 'people who are dear to us'), ex: 'Spend time with the ones you love.' },
    ],
    talk: ['Which song brings back memories for you?', 'What is your happiest memory from childhood?', 'How does your family celebrate special days?'],
  },
];

const lesson = (o: { facts: L[]; warmup: string[]; vocab: SongLesson['vocab']; grammar: L; grammarEx: SongLesson['grammarEx']; gapfill: SongLesson['gapfill']; listen: L[]; speaking: string[]; roleplay: L; writing: L }): SongLesson => o;

export const MORE_J: Record<string, SongLesson> = {
  'thunder': lesson({
    facts: [
      l('Пісня вийшла 2017 року на альбомі «Evolve», як і «Believer».', 'Песня вышла в 2017 году на альбоме «Evolve», как и «Believer».', 'The song came out in 2017 on the album Evolve, like Believer.'),
      l('Високий «мультяшний» голос у приспіві це голос Дена Рейнольдса, змінений у студії.', 'Высокий «мультяшный» голос в припеве это голос Дэна Рейнольдса, изменённый в студии.', 'The high, cartoon-like voice in the chorus is Dan Reynolds’s own voice changed in the studio.'),
      l('У США пісня піднялася до четвертого місця чарту Billboard Hot 100.', 'В США песня поднялась до четвёртого места чарта Billboard Hot 100.', 'In the US it reached No. 4 on the Billboard Hot 100.'),
    ],
    warmup: ['What did you want to be when you were six?', 'What is louder: thunder or a rock concert?', 'Do you know any famous people from small towns?'],
    vocab: [
      { group: l('Погода', 'Погода', 'Weather'), items: [
        { en: 'thunder', uk: 'грім', ru: 'гром', ex: 'The thunder woke me up at night.' },
        { en: 'lightning', uk: 'блискавка', ru: 'молния', ex: 'Lightning hit the old tree.' },
        { en: 'a storm', uk: 'гроза, буря', ru: 'гроза, буря', ex: 'We stayed home because of the storm.' },
        { en: 'loud', uk: 'гучний', ru: 'громкий', ex: 'The music was too loud.' },
      ] },
      { group: l('Мрії та успіх', 'Мечты и успех', 'Dreams and success'), items: [
        { en: 'a dream', uk: 'мрія', ru: 'мечта', ex: 'Her dream came true.' },
        { en: 'a crowd', uk: 'натовп, глядачі', ru: 'толпа, зрители', ex: 'The crowd sang every word.' },
        { en: 'a stage', uk: 'сцена', ru: 'сцена', ex: 'He was nervous on stage.' },
        { en: 'to make it', uk: 'досягти успіху', ru: 'добиться успеха', ex: 'You can make it if you work hard.' },
      ] },
    ],
    grammar: l(
      'Then і now допомагають порівняти минуле й теперішнє: Then I was shy, now I am confident. У першій частині Past Simple (was, played, lived), у другій Present Simple (am, play, live).',
      'Then и now помогают сравнить прошлое и настоящее: Then I was shy, now I am confident. В первой части Past Simple (was, played, lived), во второй Present Simple (am, play, live).',
      'Then and now help you compare the past and the present: Then I was shy, now I am confident. Use Past Simple in the first part (was, played, lived) and Present Simple in the second (am, play, live).',
    ),
    grammarEx: [
      { q: 'Then I ___ afraid of dogs, now I love them.', opts: ['was', 'am', 'were'], a: 'was' },
      { q: 'Then we lived in a village, now we ___ in Kyiv.', opts: ['live', 'lived', 'living'], a: 'live' },
      { q: 'Then she ___ the piano, now she plays the guitar.', opts: ['played', 'plays', 'play'], a: 'played' },
      { q: 'Then they were kids, now they ___ students.', opts: ['are', 'were', 'is'], a: 'are' },
    ],
    gapfill: [
      { q: 'We heard loud ___ during the storm.', a: 'thunder' },
      { q: 'The ___ cheered when the band came out.', a: 'crowd' },
      { q: 'She was nervous on ___.', a: 'stage' },
      { q: 'Her ___ came true.', a: 'dream' },
    ],
    listen: [
      l('Порахуй, скільки разів звучить слово thunder.', 'Посчитай, сколько раз звучит слово thunder.', 'Count how many times you hear the word thunder.'),
      l('Чим голос у приспіві відрізняється від голосу в куплеті?', 'Чем голос в припеве отличается от голоса в куплете?', 'How is the voice in the chorus different from the verse?'),
    ],
    speaking: ['What would you like to be famous for?', 'Is it good to be different from others? Why?', 'Tell about something you can do now but couldn’t do before.'],
    roleplay: l('A: ти відома зірка, яка повернулася до рідного міста. B: твій шкільний учитель. Згадайте, яким ти був тоді і який ти тепер. Використовуйте then і now.', 'A: ты известная звезда, которая вернулась в родной город. B: твой школьный учитель. Вспомните, каким ты был тогда и какой ты теперь. Используйте then и now.', 'A: you are a famous star who has come back to your hometown. B: your old school teacher. Talk about who you were then and who you are now. Use then and now.'),
    writing: l('Напиши 50-80 слів: яким ти був п’ять років тому і яким став тепер. Використай then і now.', 'Напиши 50-80 слов: каким ты был пять лет назад и каким стал теперь. Используй then и now.', 'Write 50-80 words: who you were five years ago and who you are now. Use then and now.'),
  }),
  'see-you-again': lesson({
    facts: [
      l('Пісню записали 2015 року для фільму «Форсаж 7» на пам’ять про Пола Вокера.', 'Песню записали в 2015 году для фильма «Форсаж 7» в память о Поле Уокере.', 'The song was recorded in 2015 for Furious 7 in memory of Paul Walker.'),
      l('Приспів написав і заспівав Чарлі Пут, для нього це був перший великий хіт.', 'Припев написал и спел Чарли Пут, для него это был первый большой хит.', 'Charlie Puth wrote and sang the chorus. It was his first big hit.'),
      l('Пісня була першою в чарті Billboard Hot 100 дванадцять тижнів.', 'Песня была первой в чарте Billboard Hot 100 двенадцать недель.', 'The song spent twelve weeks at No. 1 on the Billboard Hot 100.'),
      l('Якийсь час цей кліп був найпопулярнішим відео на YouTube.', 'Какое-то время этот клип был самым популярным видео на YouTube.', 'For a while it was the most-watched video on YouTube.'),
    ],
    warmup: ['Have you ever moved to a new place and left friends behind?', 'Do you like films about cars?', 'Who would you like to see again?'],
    vocab: [
      { group: l('Дружба', 'Дружба', 'Friendship'), items: [
        { en: 'a best friend', uk: 'найкращий друг', ru: 'лучший друг', ex: 'Max has been my best friend since kindergarten.' },
        { en: 'to keep in touch', uk: 'підтримувати зв’язок', ru: 'поддерживать связь', ex: 'Let’s keep in touch after school.' },
        { en: 'loyal', uk: 'вірний', ru: 'верный', ex: 'Dogs are very loyal.' },
        { en: 'to trust', uk: 'довіряти', ru: 'доверять', ex: 'I trust you completely.' },
      ] },
      { group: l('Прощання', 'Прощание', 'Saying goodbye'), items: [
        { en: 'to say goodbye', uk: 'прощатися', ru: 'прощаться', ex: 'It was hard to say goodbye.' },
        { en: 'to remember', uk: 'пам’ятати', ru: 'помнить', ex: 'I will always remember this day.' },
        { en: 'forever', uk: 'назавжди', ru: 'навсегда', ex: 'Friends forever!' },
        { en: 'a journey', uk: 'подорож, шлях', ru: 'путешествие, путь', ex: 'Life is a long journey.' },
      ] },
    ],
    grammar: l(
      'Will вживаємо для обіцянок і рішень у момент розмови: I’ll call you tomorrow. I’ll help you. Заперечення: I won’t forget you. Питання: Will you come back?',
      'Will используем для обещаний и решений в момент разговора: I’ll call you tomorrow. I’ll help you. Отрицание: I won’t forget you. Вопрос: Will you come back?',
      'Use will for promises and decisions made while speaking: I’ll call you tomorrow. I’ll help you. Negative: I won’t forget you. Question: Will you come back?',
    ),
    grammarEx: [
      { q: 'Don’t worry, I ___ forget you.', opts: ['won’t', 'don’t', 'didn’t'], a: 'won’t' },
      { q: '___ you write to me?', opts: ['Will', 'Do', 'Are'], a: 'Will' },
      { q: 'I ___ see you again, I promise.', opts: ['will', 'am', 'did'], a: 'will' },
      { q: 'The phone is ringing. I ___ answer it.', opts: ['’ll', '’m', '’ve'], a: '’ll' },
    ],
    gapfill: [
      { q: 'Let’s keep in ___ after the holidays.', a: 'touch' },
      { q: 'It was hard to say ___.', a: 'goodbye' },
      { q: 'We will be friends ___.', a: 'forever' },
      { q: 'I ___ you, you never lie.', a: 'trust' },
    ],
    listen: [
      l('Хто співає приспів, а хто читає реп?', 'Кто поёт припев, а кто читает рэп?', 'Who sings the chorus and who raps?'),
      l('Подивись кінець кліпу. Що відбувається з двома машинами на дорозі?', 'Посмотри конец клипа. Что происходит с двумя машинами на дороге?', 'Watch the end of the video. What happens to the two cars on the road?'),
    ],
    speaking: ['Why do people write songs for friends who are gone?', 'What makes a true friend?', 'How can you keep in touch with a friend who lives far away?'],
    roleplay: l('A: ти переїжджаєш в інше місто. B: твій найкращий друг. Пообіцяйте одне одному, що будете робити. Використовуйте will і won’t.', 'A: ты переезжаешь в другой город. B: твой лучший друг. Пообещайте друг другу, что будете делать. Используйте will и won’t.', 'A: you are moving to another city. B: your best friend. Promise each other what you will do. Use will and won’t.'),
    writing: l('Напиши лист 50-80 слів другу, який переїхав. Пообіцяй три речі з will.', 'Напиши письмо 50-80 слов другу, который переехал. Пообещай три вещи с will.', 'Write a 50-80 word letter to a friend who has moved away. Make three promises with will.'),
  }),
  'memories': lesson({
    facts: [
      l('Пісня вийшла у вересні 2019 року. Адам Левін присвятив її менеджеру гурту Джордану Фельдштейну.', 'Песня вышла в сентябре 2019 года. Адам Левин посвятил её менеджеру группы Джордану Фельдштейну.', 'The song came out in September 2019. Adam Levine dedicated it to the band’s manager Jordan Feldstein.'),
      l('Мелодія побудована на «Каноні» німецького композитора Пахельбеля, написаному понад 300 років тому.', 'Мелодия построена на «Каноне» немецкого композитора Пахельбеля, написанном больше 300 лет назад.', 'The melody is based on the Canon by German composer Pachelbel, written more than 300 years ago.'),
      l('Пісня увійшла до альбому «Jordi» 2021 року, названого на честь того самого друга.', 'Песня вошла в альбом «Jordi» 2021 года, названный в честь того же друга.', 'It appeared on the 2021 album Jordi, named after the same friend.'),
    ],
    warmup: ['What is your earliest memory?', 'Do you keep photos or a diary?', 'Which old song does your family love?'],
    vocab: [
      { group: l('Пам’ять', 'Память', 'Memory'), items: [
        { en: 'to remember', uk: 'пам’ятати', ru: 'помнить', ex: 'Do you remember our first trip?' },
        { en: 'to forget', uk: 'забувати', ru: 'забывать', ex: 'I always forget his birthday.' },
        { en: 'a photo album', uk: 'фотоальбом', ru: 'фотоальбом', ex: 'Grandma showed us an old photo album.' },
        { en: 'to remind', uk: 'нагадувати', ru: 'напоминать', ex: 'This smell reminds me of home.' },
      ] },
      { group: l('Свято', 'Праздник', 'Celebration'), items: [
        { en: 'a toast', uk: 'тост', ru: 'тост', ex: 'Dad made a short toast.' },
        { en: 'to celebrate', uk: 'святкувати', ru: 'праздновать', ex: 'We celebrated her birthday at home.' },
        { en: 'cheers', uk: 'будьмо', ru: 'будем', ex: 'Cheers, everyone!' },
        { en: 'the ones we love', uk: 'ті, кого ми любимо', ru: 'те, кого мы любим', ex: 'Holidays are for the ones we love.' },
      ] },
    ],
    grammar: l(
      'Remember + -ing означає згадувати те, що вже було: I remember meeting you. Remember + to означає не забути щось зробити: Remember to call Grandma.',
      'Remember + -ing значит вспоминать то, что уже было: I remember meeting you. Remember + to значит не забыть что-то сделать: Remember to call Grandma.',
      'Remember + -ing means you recall something from the past: I remember meeting you. Remember + to means don’t forget to do something: Remember to call Grandma.',
    ),
    grammarEx: [
      { q: 'I remember ___ to the sea for the first time.', opts: ['going', 'to go', 'go'], a: 'going' },
      { q: 'Remember ___ your homework!', opts: ['to do', 'doing', 'do'], a: 'to do' },
      { q: 'Do you remember ___ this song at camp?', opts: ['singing', 'to sing', 'sing'], a: 'singing' },
      { q: 'Please remember ___ the door.', opts: ['to lock', 'locking', 'lock'], a: 'to lock' },
    ],
    gapfill: [
      { q: 'This song ___ me of my grandad.', a: 'reminds' },
      { q: 'Let’s make a ___ to the happy couple!', a: 'toast' },
      { q: 'Don’t ___ your keys!', a: 'forget' },
      { q: 'We always ___ New Year with the whole family.', a: 'celebrate' },
    ],
    listen: [
      l('Чи впізнаєш ти класичну мелодію в пісні?', 'Узнаёшь ли ты классическую мелодию в песне?', 'Can you recognise the classical melody in the song?'),
      l('Подивись кліп. Що відбувається з обличчям співака?', 'Посмотри клип. Что происходит с лицом певца?', 'Watch the video. What happens to the singer’s face?'),
    ],
    speaking: ['Why do people like songs about memories?', 'Which person would you raise a glass to?', 'Is it better to remember everything or to forget some things?'],
    roleplay: l('A і B: ви однокласники, які зустрілися через десять років. Згадайте смішні історії зі школи. Використовуйте Do you remember + -ing?', 'A и B: вы одноклассники, которые встретились через десять лет. Вспомните смешные истории из школы. Используйте Do you remember + -ing?', 'A and B: you are classmates meeting after ten years. Remember funny school stories. Use Do you remember + -ing?'),
    writing: l('Напиши 50-80 слів про свій найщасливіший спогад. Де ти був, з ким, що відчував?', 'Напиши 50-80 слов о своём самом счастливом воспоминании. Где ты был, с кем, что чувствовал?', 'Write 50-80 words about your happiest memory. Where were you, who with, how did you feel?'),
  }),
};

export const MEANING_E: Record<string, SongMeaning> = {
  'thunder': {
    story: [
      l('Герой згадує, як у дитинстві з його мрій сміялися.', 'Герой вспоминает, как в детстве над его мечтами смеялись.', 'The singer remembers how people laughed at his childhood dreams.'),
      l('Тепер він на сцені, а його успіх гримить, як грім після блискавки.', 'Теперь он на сцене, а его успех гремит, как гром после молнии.', 'Now he is on stage, and his success roars like thunder after lightning.'),
      l('Сенс: не соромся бути іншим, саме це може зробити тебе особливим.', 'Смысл: не стесняйся быть другим, именно это может сделать тебя особенным.', 'The message: don’t be ashamed of being different; it can make you special.'),
    ],
    codes: [c('lightning', 'перший тихий крок до мрії', 'первый тихий шаг к мечте', 'the first quiet step towards a dream'), c('thunder', 'гучний успіх', 'громкий успех', 'loud success'), c('the front row', 'місце, де тебе всі бачать', 'место, где тебя все видят', 'a place where everyone sees you')],
  },
  'see-you-again': {
    story: [
      l('Друзі прощаються з людиною, з якою пройшли довгий шлях.', 'Друзья прощаются с человеком, с которым прошли долгий путь.', 'Friends say goodbye to someone they travelled a long road with.'),
      l('Вони згадують, як починали разом і стали справжньою сім’єю.', 'Они вспоминают, как начинали вместе и стали настоящей семьёй.', 'They remember how they started together and became a real family.'),
      l('Сенс: дружба не закінчується, навіть коли людини вже немає поруч.', 'Смысл: дружба не заканчивается, даже когда человека уже нет рядом.', 'The message: friendship doesn’t end, even when a person is gone.'),
    ],
    codes: [c('the road', 'життя, пройдене разом', 'жизнь, пройденная вместе', 'a life shared together'), c('family', 'друзі, ближчі за родичів', 'друзья, ближе родственников', 'friends closer than relatives'), c('see you again', 'віра в нову зустріч', 'вера в новую встречу', 'hope to meet again')],
  },
  'memories': {
    story: [
      l('Співак піднімає келих за тих, кого любить і кого вже немає поруч.', 'Певец поднимает бокал за тех, кого любит и кого уже нет рядом.', 'The singer raises a glass to the people he loves who are no longer here.'),
      l('Спогади повертають цих людей, і від цього водночас сумно й тепло.', 'Воспоминания возвращают этих людей, и от этого одновременно грустно и тепло.', 'Memories bring them back, which feels sad and warm at the same time.'),
      l('Сенс: поки ми пам’ятаємо людей, вони з нами.', 'Смысл: пока мы помним людей, они с нами.', 'The message: as long as we remember people, they are with us.'),
    ],
    codes: [c('a toast', 'вдячність і пам’ять', 'благодарность и память', 'thanks and remembrance'), c('memories', 'місток до тих, кого немає', 'мостик к тем, кого нет', 'a bridge to those who are gone'), c('the old melody', 'щось вічне й знайоме', 'что-то вечное и знакомое', 'something timeless and familiar')],
  },
};
