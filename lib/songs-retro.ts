// Хіти 80-х і 90-х для дорослих (17.12). Тексти пісень НЕ публікуємо: тільки власний переказ змісту, вирази й приклади.
import type { Song } from './songs';
import type { SongDeep } from './songs-deep';
import type { SongMeaning } from './songs-gaga';

const d = (en: string, uk: string, ru: string, enm: string, story: [string, string, string], ex: string[], similar?: string[]) => ({ en, m: { uk, ru, en: enm }, story: { uk: story[0], ru: story[1], en: story[2] }, ex, similar });

export const SONGS_RETRO: Song[] = [
  {
    id: 'billie-jean', artist: 'Michael Jackson', title: 'Billie Jean', yt: 'Zi_XLOBDo_Y', year: 1983, level: 'B1', age: 'teens',
    about: { uk: 'Пісня-детектив: жінка стверджує, що герой батько її дитини, а він наполягає, що ні. Тривожний біт, плітки й страх перед чужими словами.', ru: 'Песня-детектив: женщина утверждает, что герой отец её ребёнка, а он настаивает, что нет. Тревожный бит, сплетни и страх перед чужими словами.', en: 'A detective-style song: a woman says the hero is the father of her child, and he insists he is not. A tense beat, gossip and fear of what people say.' },
    grammar: { uk: 'Непряма мова: she said that…, people told me…, he claimed that… Час «відступає» на крок назад: «I am» стає «he was».', ru: 'Косвенная речь: she said that…, people told me…, he claimed that… Время «отступает» на шаг назад: «I am» становится «he was».', en: 'Reported speech: she said that…, people told me…, he claimed that… The tense moves one step back: “I am” becomes “he was”.' },
    phrases: [
      { en: 'to claim', m: { uk: 'стверджувати (без доказів)', ru: 'утверждать (без доказательств)', en: 'say something is true without proof' }, ex: 'He claims he saw a UFO last night.' },
      { en: 'to deny', m: { uk: 'заперечувати', ru: 'отрицать', en: 'say something is not true' }, ex: 'She denied eating the last piece of cake.' },
      { en: 'a rumour', m: { uk: 'чутка, плітка', ru: 'слух, сплетня', en: 'a story people tell that may not be true' }, ex: 'There’s a rumour that our boss is leaving.' },
      { en: 'to be careful', m: { uk: 'бути обережним', ru: 'быть осторожным', en: 'pay attention to avoid problems' }, ex: 'Be careful what you post online.' },
      { en: 'the truth', m: { uk: 'правда', ru: 'правда', en: 'what really happened' }, ex: 'Sooner or later the truth comes out.' },
    ],
    talk: ['Why do people believe rumours so easily?', 'Have you ever been blamed for something you didn’t do?', 'Which singer changed music the most in your opinion?'],
  },
  {
    id: 'girls-just-want-to-have-fun', artist: 'Cyndi Lauper', title: 'Girls Just Want to Have Fun', yt: 'PIb6AZdTr-A', year: 1983, level: 'A2', age: 'teens',
    about: { uk: 'Весела пісня з серйозною думкою: дівчата хочуть жити своє життя, гуляти з друзями й радіти, а не лише слухатися батьків і чекати, коли їх «влаштують».', ru: 'Весёлая песня с серьёзной мыслью: девушки хотят жить своей жизнью, гулять с друзьями и радоваться, а не только слушаться родителей и ждать, когда их «устроят».', en: 'A happy song with a serious idea: girls want to live their own lives, go out with friends and have fun, not just obey their parents and wait to be told what to do.' },
    grammar: { uk: 'Want to + дієслово і just для підсилення: I just want to relax. They just want to have fun.', ru: 'Want to + глагол и just для усиления: I just want to relax. They just want to have fun.', en: 'Want to + verb, and just for emphasis: I just want to relax. They just want to have fun.' },
    phrases: [
      { en: 'to have fun', m: { uk: 'весело проводити час', ru: 'весело проводить время', en: 'enjoy yourself' }, ex: 'We had so much fun at the party.' },
      { en: 'to stay out late', m: { uk: 'гуляти допізна', ru: 'гулять допоздна', en: 'come home late at night' }, ex: 'My parents didn’t let me stay out late.' },
      { en: 'to be fortunate', m: { uk: 'бути щасливчиком, мати удачу', ru: 'быть везучим, иметь удачу', en: 'be lucky' }, ex: 'I was fortunate to have great teachers.' },
      { en: 'to want the best for someone', m: { uk: 'бажати комусь найкращого', ru: 'желать кому-то лучшего', en: 'hope someone has a good life' }, ex: 'Parents always want the best for their kids.' },
      { en: 'to let your hair down', m: { uk: 'розслабитися, відпустити себе', ru: 'расслабиться, отпустить себя', en: 'relax and enjoy yourself' }, ex: 'It’s Friday night, let your hair down!' },
    ],
    talk: ['What does “having fun” mean for you as an adult?', 'Were your parents strict when you were a teenager?', 'Is it different to be a girl or a boy in your country? How?'],
  },
  {
    id: 'livin-on-a-prayer', artist: 'Bon Jovi', title: 'Livin’ on a Prayer', yt: 'lDK9QqIzhwk', year: 1986, level: 'B1', age: 'teens',
    about: { uk: 'Історія молодої пари з робітничого міста: роботи немає, грошей бракує, але вони тримаються одне за одного й вірять, що впораються. Гімн тих, хто не здається.', ru: 'История молодой пары из рабочего города: работы нет, денег не хватает, но они держатся друг за друга и верят, что справятся. Гимн тех, кто не сдаётся.', en: 'The story of a young couple in a working-class town: no job, not enough money, but they hold on to each other and believe they will make it. An anthem for people who don’t give up.' },
    grammar: { uk: 'Ідіоми з on: on strike (страйкує), on a prayer (на одній надії), on the edge (на межі), on your own (сам).', ru: 'Идиомы с on: on strike (бастует), on a prayer (на одной надежде), on the edge (на грани), on your own (сам).', en: 'Idioms with on: on strike, on a prayer, on the edge, on your own.' },
    phrases: [
      { en: 'to be on strike', m: { uk: 'страйкувати', ru: 'бастовать', en: 'refuse to work as a protest' }, ex: 'The train drivers are on strike today.' },
      { en: 'to make ends meet', m: { uk: 'зводити кінці з кінцями', ru: 'сводить концы с концами', en: 'have just enough money to live' }, ex: 'They work two jobs to make ends meet.' },
      { en: 'to hold on', m: { uk: 'триматися, не здаватися', ru: 'держаться, не сдаваться', en: 'keep going in a hard time' }, ex: 'Hold on, things will get better.' },
      { en: 'to make it', m: { uk: 'досягти, впоратися', ru: 'добиться, справиться', en: 'succeed' }, ex: 'Don’t worry, we’re going to make it.' },
      { en: 'to keep going', m: { uk: 'не зупинятися', ru: 'не останавливаться', en: 'continue' }, ex: 'It’s hard, but we keep going.' },
    ],
    talk: ['What helps a couple get through hard times?', 'Have you ever worked two jobs or studied and worked at the same time?', 'Which song makes you feel stronger?'],
  },
  {
    id: 'never-gonna-give-you-up', artist: 'Rick Astley', title: 'Never Gonna Give You Up', yt: 'dQw4w9WgXcQ', year: 1987, level: 'A2', age: 'teens',
    about: { uk: 'Пісня-обіцянка в коханні: бути поруч і бути чесним. Через двадцять років пісня стала найвідомішим жартом інтернету.', ru: 'Песня-обещание в любви: быть рядом и быть честным. Через двадцать лет песня стала самой известной шуткой интернета.', en: 'A song of promises in love: to stay and to be honest. Twenty years later the song became the internet’s most famous joke.' },
    grammar: { uk: 'Gonna = going to у розмовній мові. Never gonna = I’m never going to: обіцянка, що чогось не буде.', ru: 'Gonna = going to в разговорной речи. Never gonna = I’m never going to: обещание, что чего-то не будет.', en: 'Gonna = going to in spoken English. Never gonna = I’m never going to: a promise that something won’t happen.' },
    phrases: [
      { en: 'to give up on someone', m: { uk: 'перестати вірити в когось', ru: 'перестать верить в кого-то', en: 'stop believing in someone' }, ex: 'My coach never gave up on me.' },
      { en: 'to let someone down', m: { uk: 'підвести когось', ru: 'подвести кого-то', en: 'disappoint someone' }, ex: 'I promised to help, and I won’t let you down.' },
      { en: 'to be honest with someone', m: { uk: 'бути чесним з кимось', ru: 'быть честным с кем-то', en: 'tell someone the truth' }, ex: 'Be honest with me, do you like my haircut?' },
      { en: 'to commit', m: { uk: 'взяти на себе зобов’язання, серйозно ставитися', ru: 'взять на себя обязательство, серьёзно относиться', en: 'promise to stay and work at something' }, ex: 'He isn’t ready to commit to a relationship.' },
      { en: 'to be rickrolled', m: { uk: 'попастися на жарт з цим кліпом', ru: 'попасться на шутку с этим клипом', en: 'click a link and get this video instead' }, ex: 'I thought it was the exam answers, but I got rickrolled.' },
    ],
    talk: ['What promises are the most important in a relationship?', 'Have you ever been rickrolled or played an internet prank?', 'Why do old songs suddenly become popular again?'],
  },
  {
    id: 'everybody-wants-to-rule-the-world', artist: 'Tears for Fears', title: 'Everybody Wants to Rule the World', yt: 'aGCdLKXNF3w', year: 1985, level: 'B2', age: 'teens',
    about: { uk: 'Спокійна, майже мрійлива мелодія, а всередині думка про владу: усі хочуть керувати світом, і через це ніхто не почувається вільним і в безпеці.', ru: 'Спокойная, почти мечтательная мелодия, а внутри мысль о власти: все хотят управлять миром, и поэтому никто не чувствует себя свободным и в безопасности.', en: 'A calm, almost dreamy tune with an idea about power inside: everyone wants to rule the world, so nobody feels free or safe.' },
    grammar: { uk: 'Everybody, nobody, somebody + дієслово з -s: Everybody wants… Nobody knows… Somebody calls…', ru: 'Everybody, nobody, somebody + глагол с -s: Everybody wants… Nobody knows… Somebody calls…', en: 'Everybody, nobody, somebody + verb with -s: Everybody wants… Nobody knows… Somebody calls…' },
    phrases: [
      { en: 'to rule', m: { uk: 'правити, керувати', ru: 'править, управлять', en: 'control a country or a group' }, ex: 'The queen ruled for seventy years.' },
      { en: 'power', m: { uk: 'влада, сила', ru: 'власть, сила', en: 'control over people and things' }, ex: 'Money gives some people a lot of power.' },
      { en: 'freedom', m: { uk: 'свобода', ru: 'свобода', en: 'being free to choose' }, ex: 'For me, freedom means working from anywhere.' },
      { en: 'to turn your back on', m: { uk: 'відвернутися від, кинути', ru: 'отвернуться от, бросить', en: 'refuse to help or stay with' }, ex: 'He turned his back on his old friends when he got rich.' },
      { en: 'to last', m: { uk: 'тривати, протриматися', ru: 'длиться, продержаться', en: 'continue for a time' }, ex: 'Nothing lasts forever.' },
    ],
    talk: ['Why do people want power?', 'Is it possible to be powerful and kind at the same time?', 'What does freedom mean to you?'],
  },
  {
    id: 'wonderwall', artist: 'Oasis', title: 'Wonderwall', yt: 'bx1Bh8ZvH84', year: 1995, level: 'B1', age: 'teens',
    about: { uk: 'Пісня про людину, яка може тебе врятувати, коли все йде не так. Кажуть, вона про кохану, але автор пояснював: це уявний друг, який рятує тебе від самого себе.', ru: 'Песня о человеке, который может тебя спасти, когда всё идёт не так. Говорят, она о любимой, но автор объяснял: это воображаемый друг, который спасает тебя от самого себя.', en: 'A song about a person who can save you when everything goes wrong. People think it’s about a girlfriend, but the writer said it’s an imaginary friend who saves you from yourself.' },
    grammar: { uk: 'Модальні дієслова для припущень: maybe, might, could. You might be the one. It could be today.', ru: 'Модальные глаголы для предположений: maybe, might, could. You might be the one. It could be today.', en: 'Modals for possibility: maybe, might, could. You might be the one. It could be today.' },
    phrases: [
      { en: 'to save someone', m: { uk: 'врятувати когось', ru: 'спасти кого-то', en: 'help someone out of danger' }, ex: 'You saved my day with that coffee.' },
      { en: 'to get through', m: { uk: 'пережити, пройти через', ru: 'пережить, пройти через', en: 'survive a difficult time' }, ex: 'We got through the winter together.' },
      { en: 'the word on the street', m: { uk: 'кажуть, ходять чутки', ru: 'говорят, ходят слухи', en: 'what people are saying' }, ex: 'The word on the street is that the café is closing.' },
      { en: 'to have faith in', m: { uk: 'вірити в когось', ru: 'верить в кого-то', en: 'believe in someone' }, ex: 'I have faith in you, you can do it.' },
      { en: 'a winding road', m: { uk: 'звивиста дорога', ru: 'извилистая дорога', en: 'a road with many turns' }, ex: 'Life is a winding road.' },
    ],
    talk: ['Who has “saved” you in a hard moment?', 'Why do some songs become campfire classics?', 'Do you prefer songs with a clear meaning or a mysterious one?'],
  },
  {
    id: 'wannabe', artist: 'Spice Girls', title: 'Wannabe', yt: 'gJLIiF15wjQ', year: 1996, level: 'A2', age: 'teens',
    about: { uk: 'Дуже енергійна пісня з простою думкою: якщо хочеш бути зі мною, подружися з моїми подругами. Дружба тут важливіша за роман.', ru: 'Очень энергичная песня с простой мыслью: если хочешь быть со мной, подружись с моими подругами. Дружба здесь важнее романа.', en: 'A very energetic song with a simple idea: if you want to be with me, make friends with my friends. Friendship comes before romance.' },
    grammar: { uk: 'Wanna = want to, gotta = got to у розмовній мові. Перший умовний: If you want…, you have to…', ru: 'Wanna = want to, gotta = got to в разговорной речи. Первый условный: If you want…, you have to…', en: 'Wanna = want to, gotta = got to in spoken English. First conditional: If you want…, you have to…' },
    phrases: [
      { en: 'a wannabe', m: { uk: 'той, хто хоче бути кимось (часто з іронією)', ru: 'тот, кто хочет быть кем-то (часто с иронией)', en: 'someone who wants to be like someone else' }, ex: 'He’s a rock star wannabe with one guitar lesson.' },
      { en: 'to get along with', m: { uk: 'ладнати з кимось', ru: 'ладить с кем-то', en: 'have a good relationship' }, ex: 'I get along with my flatmates.' },
      { en: 'friendship never ends', m: { uk: 'дружба не закінчується', ru: 'дружба не заканчивается', en: 'real friends stay friends' }, ex: 'We met at school, and twenty years later we’re still close.' },
      { en: 'to make friends with', m: { uk: 'подружитися з', ru: 'подружиться с', en: 'become friends with' }, ex: 'I made friends with my neighbour.' },
      { en: 'girl power', m: { uk: 'сила дівчат, жіноча впевненість', ru: 'сила девушек, женская уверенность', en: 'confidence and independence of women' }, ex: 'The film is all about girl power.' },
    ],
    talk: ['Is it important that your partner likes your friends?', 'Which band was popular when you were a teenager?', 'What does “girl power” mean today?'],
  },
  {
    id: 'ironic', artist: 'Alanis Morissette', title: 'Ironic', yt: 'Jne9t8sHpUc', year: 1996, level: 'B2', age: 'teens',
    about: { uk: 'Список дрібних і великих невдач, коли життя ніби кепкує з тебе. Найцікавіше: багато хто вважає, що більшість ситуацій у пісні не іронія, а просто невезіння.', ru: 'Список мелких и больших неудач, когда жизнь будто смеётся над тобой. Самое интересное: многие считают, что большинство ситуаций в песне не ирония, а просто невезение.', en: 'A list of small and big bad luck moments, when life seems to laugh at you. The fun part: many people say most of the situations in the song are not irony, just bad luck.' },
    grammar: { uk: 'Isn’t it…? Хвостові питання й риторичні питання: It’s cold, isn’t it? Isn’t it strange?', ru: 'Isn’t it…? Разделительные и риторические вопросы: It’s cold, isn’t it? Isn’t it strange?', en: 'Isn’t it…? Question tags and rhetorical questions: It’s cold, isn’t it? Isn’t it strange?' },
    phrases: [
      { en: 'ironic', m: { uk: 'іронічний: результат протилежний очікуваному', ru: 'ироничный: результат противоположен ожидаемому', en: 'the opposite of what you expect' }, ex: 'A fire station burning down would be ironic.' },
      { en: 'bad luck', m: { uk: 'невезіння', ru: 'невезение', en: 'when things go wrong by chance' }, ex: 'Rain on your wedding day is just bad luck.' },
      { en: 'to figure out', m: { uk: 'зрозуміти, розібратися', ru: 'понять, разобраться', en: 'understand after thinking' }, ex: 'I finally figured out how this app works.' },
      { en: 'when you least expect it', m: { uk: 'коли найменше чекаєш', ru: 'когда меньше всего ждёшь', en: 'at a surprising moment' }, ex: 'Good news often comes when you least expect it.' },
      { en: 'to work out', m: { uk: 'налагодитися; тренуватися', ru: 'наладиться; тренироваться', en: 'end well; do exercise' }, ex: 'Don’t worry, it will all work out.' },
    ],
    talk: ['Tell a story when everything went wrong at the same time.', 'What is the difference between irony and bad luck?', 'Do you laugh at your bad luck or get angry?'],
  },
];

export const DEEP_RETRO: Record<string, SongDeep> = {
  'billie-jean': {
    intro: { uk: 'Мова пліток і звинувачень: як сказати, що хтось щось стверджує, заперечує чи розпускає чутки.', ru: 'Язык сплетен и обвинений: как сказать, что кто-то что-то утверждает, отрицает или распускает слухи.', en: 'The language of gossip and accusations: how to say someone claims, denies or spreads rumours.' },
    phrases: [
      d('to spread a rumour', 'розпускати чутки', 'распускать слухи', 'tell a story to many people', ['Spread означає «розмазувати, поширювати», як масло по хлібу. Чутка так само розходиться все ширше.', 'Spread значит «размазывать, распространять», как масло по хлебу. Слух так же расходится всё шире.', 'Spread means to cover a surface, like butter on bread. A rumour spreads the same way.'], ['Someone spread a rumour that the school is closing.']),
      d('to take the blame', 'взяти провину на себе', 'взять вину на себя', 'accept that something is your fault', ['Blame це провина. Take the blame: «забрати» її собі, навіть якщо винен не ти.', 'Blame это вина. Take the blame: «забрать» её себе, даже если виноват не ты.', 'Blame is responsibility for something bad. Take the blame: accept it, even if it isn’t yours.'], ['My brother broke the vase, but I took the blame.']),
      d('to keep your eyes open', 'бути пильним', 'быть начеку', 'watch carefully', ['Буквально «тримати очі відкритими»: не довіряти всім підряд.', 'Буквально «держать глаза открытыми»: не доверять всем подряд.', 'Literally keep your eyes open: don’t trust everyone.'], ['Keep your eyes open in big crowds.']),
      d('to make up a story', 'вигадати історію', 'выдумать историю', 'invent something that isn’t true', ['Make up має багато значень: помиритися, нафарбуватися, а тут вигадати.', 'Make up имеет много значений: помириться, накраситься, а здесь выдумать.', 'Make up has many meanings: become friends again, put on make-up, and here invent.'], ['He made up a story about a lost dog to leave early.']),
      d('a lie', 'брехня', 'ложь', 'something that isn’t true', ['Tell a lie: збрехати. A white lie: «біла» брехня з добрих намірів.', 'Tell a lie: соврать. A white lie: «белая» ложь из добрых побуждений.', 'Tell a lie: say something false. A white lie: a small lie to be kind.'], ['I told a white lie and said I loved the gift.']),
    ],
    culture: [
      { uk: 'Пісня вийшла на альбомі «Thriller» (1982), найпродаванішому альбомі в історії. Як сингл вона очолила чарти США й Великої Британії.', ru: 'Песня вышла на альбоме «Thriller» (1982), самом продаваемом альбоме в истории. Как сингл она возглавила чарты США и Великобритании.', en: 'The song is from “Thriller” (1982), the best-selling album in history. As a single it went to number one in the US and the UK.' },
      { uk: 'Саме під «Billie Jean» Джексон уперше показав на телебаченні свою «місячну ходу» у 1983 році.', ru: 'Именно под «Billie Jean» Джексон впервые показал на телевидении свою «лунную походку» в 1983 году.', en: 'Jackson first showed his famous moonwalk on TV in 1983 while performing “Billie Jean”.' },
      { uk: 'У кліпі під кожним кроком Джексона загоряються плитки тротуару. Це один з найвідоміших кадрів 80-х.', ru: 'В клипе под каждым шагом Джексона загораются плитки тротуара. Это один из самых известных кадров 80-х.', en: 'In the video, the pavement lights up under each of Jackson’s steps. It’s one of the most famous images of the 80s.' },
    ],
  },
  'girls-just-want-to-have-fun': {
    intro: { uk: 'Розмовні вирази про вільний час, батьків і бажання жити по-своєму.', ru: 'Разговорные выражения о свободном времени, родителях и желании жить по-своему.', en: 'Everyday phrases about free time, parents and wanting to live your own way.' },
    phrases: [
      d('to go out', 'кудись піти, гуляти', 'выйти, погулять', 'leave home to have fun', ['Go out з друзями: кафе, кіно, вечірка. Go out with someone ще й «зустрічатися».', 'Go out с друзьями: кафе, кино, вечеринка. Go out with someone ещё и «встречаться».', 'Go out with friends: café, cinema, party. Go out with someone also means to date them.'], ['Are you going out tonight?']),
      d('to have a blast', 'чудово розважитися', 'отлично повеселиться', 'have a great time', ['Blast це вибух. Have a blast: так весело, що аж «вибухає».', 'Blast это взрыв. Have a blast: так весело, что прямо «взрывается».', 'A blast is an explosion. Have a blast: so much fun it explodes.'], ['We had a blast at the concert.']),
      d('to be strict', 'бути суворим', 'быть строгим', 'have many rules', ['Strict parents: суворі батьки з купою правил.', 'Strict parents: строгие родители с кучей правил.', 'Strict parents have lots of rules.'], ['My dad was strict about homework.']),
      d('to live your own life', 'жити своїм життям', 'жить своей жизнью', 'make your own choices', ['Головна ідея пісні: рішення ухвалюєш ти.', 'Главная идея песни: решения принимаешь ты.', 'The main idea of the song: you make the decisions.'], ['She moved out at eighteen to live her own life.']),
      d('an anthem', 'гімн', 'гимн', 'a song that represents a group or idea', ['Не лише державний гімн: пісня, яка стала символом цілого покоління.', 'Не только государственный гимн: песня, которая стала символом целого поколения.', 'Not just a national anthem: a song that became the symbol of a generation.'], ['This song became an anthem for a generation.']),
    ],
    culture: [
      { uk: 'Пісню написав Роберт Газард у 1979 році від імені чоловіка. Сінді Лопер переписала слова так, що вона стала піснею про свободу жінок.', ru: 'Песню написал Роберт Хазард в 1979 году от лица мужчины. Синди Лопер переписала слова так, что она стала песней о свободе женщин.', en: 'Robert Hazard wrote the song in 1979 from a man’s point of view. Cyndi Lauper changed the words and made it a song about women’s freedom.' },
      { uk: 'У кліпі маму героїні грає справжня мама Сінді Лопер.', ru: 'В клипе маму героини играет настоящая мама Синди Лопер.', en: 'In the video, the singer’s mum is played by Cyndi Lauper’s real mother.' },
      { uk: 'Завдяки цьому синглу Лопер у 1985 році отримала «Греммі» як найкраща нова виконавиця.', ru: 'Благодаря этому синглу Лопер в 1985 году получила «Грэмми» как лучшая новая исполнительница.', en: 'Thanks to this single, Lauper won the Grammy for Best New Artist in 1985.' },
    ],
  },
  'livin-on-a-prayer': {
    intro: { uk: 'Вирази про гроші, роботу й надію: їх часто чують у новинах і повсякденних розмовах дорослих.', ru: 'Выражения о деньгах, работе и надежде: их часто слышат в новостях и повседневных разговорах взрослых.', en: 'Phrases about money, work and hope that you often hear in the news and in adult conversations.' },
    phrases: [
      d('living on a prayer', 'жити на одній надії', 'жить на одной надежде', 'survive with only hope', ['Prayer це молитва. Коли грошей і планів немає, лишається тільки надія.', 'Prayer это молитва. Когда денег и планов нет, остаётся только надежда.', 'A prayer is what you say to God. When you have no money and no plan, you only have hope.'], ['With no savings, they were living on a prayer.']),
      d('to be tough', 'бути важким (про час); бути сильним', 'быть тяжёлым (о времени); быть сильным', 'difficult; strong', ['Tough times: важкі часи. A tough person: людина, яку не зламати.', 'Tough times: тяжёлые времена. A tough person: человек, которого не сломать.', 'Tough times are hard times. A tough person doesn’t break easily.'], ['It’s been a tough year.']),
      d('to work for a living', 'заробляти на життя', 'зарабатывать на жизнь', 'have a job to pay for your life', ['What do you do for a living? Так ввічливо питають про професію.', 'What do you do for a living? Так вежливо спрашивают о профессии.', 'What do you do for a living? A polite way to ask about someone’s job.'], ['She works for a living as a nurse.']),
      d('to give it a shot', 'спробувати', 'попробовать', 'try', ['Shot це постріл або спроба. Give it a shot: просто спробуй.', 'Shot это выстрел или попытка. Give it a shot: просто попробуй.', 'A shot is an attempt. Give it a shot: just try.'], ['I’ve never surfed, but I’ll give it a shot.']),
      d('to have each other', 'мати одне одного', 'иметь друг друга', 'be together and support each other', ['Коли нічого немає, у пари є головне: вони одне в одного.', 'Когда ничего нет, у пары есть главное: они друг у друга.', 'When they have nothing else, the couple has each other.'], ['We don’t have much money, but we have each other.']),
    ],
    culture: [
      { uk: 'Пісня з альбому «Slippery When Wet» (1986). На початку 1987 року вона чотири тижні була першою в американському чарті.', ru: 'Песня с альбома «Slippery When Wet» (1986). В начале 1987 года она четыре недели была первой в американском чарте.', en: 'The song is from “Slippery When Wet” (1986). In early 1987 it spent four weeks at number one in the US.' },
      { uk: 'Ефект «гітари, що говорить» зробив гітарист Річі Самбора за допомогою пристрою talk box.', ru: 'Эффект «говорящей гитары» сделал гитарист Ричи Самбора с помощью устройства talk box.', en: 'The “talking guitar” sound was made by guitarist Richie Sambora with a talk box.' },
      { uk: 'Герої пісні, Томмі й Джина, з’являються ще в одній пісні гурту, написаній через багато років.', ru: 'Герои песни, Томми и Джина, появляются ещё в одной песне группы, написанной через много лет.', en: 'The characters Tommy and Gina appear again in another Bon Jovi song written many years later.' },
    ],
  },
  'never-gonna-give-you-up': {
    intro: { uk: 'Фразові дієслова про стосунки та обіцянки, а ще трохи інтернет-культури.', ru: 'Фразовые глаголы об отношениях и обещаниях, а ещё немного интернет-культуры.', en: 'Phrasal verbs about relationships and promises, plus a bit of internet culture.' },
    phrases: [
      d('to give up', 'здатися, кинути', 'сдаться, бросить', 'stop trying', ['Give up smoking: кинути палити. Give up on someone: перестати в когось вірити.', 'Give up smoking: бросить курить. Give up on someone: перестать в кого-то верить.', 'Give up smoking: stop smoking. Give up on someone: stop believing in them.'], ['Never give up on your dreams.']),
      d('to let down', 'підвести', 'подвести', 'disappoint', ['Буквально «опустити вниз»: людина чекала, а ти її підвів.', 'Буквально «опустить вниз»: человек ждал, а ты его подвёл.', 'Literally put down: someone counted on you, and you disappointed them.'], ['The weather let us down, so we stayed inside.']),
      d('to make someone laugh', 'розсмішити когось', 'рассмешить кого-то', 'cause someone to laugh', ['Make + людина + дієслово без to: make me laugh, make her smile.', 'Make + человек + глагол без to: make me laugh, make her smile.', 'Make + person + verb without to: make me laugh, make her smile.'], ['My grandad always makes me laugh.']),
      d('to keep a promise', 'дотримати обіцянки', 'сдержать обещание', 'do what you promised', ['Протилежне: break a promise, порушити обіцянку.', 'Противоположное: break a promise, нарушить обещание.', 'The opposite is break a promise.'], ['She always keeps her promises.']),
      d('a meme', 'мем', 'мем', 'a funny idea that spreads online', ['Слово придумав учений Річард Докінз у 1976 році, задовго до інтернету.', 'Слово придумал учёный Ричард Докинз в 1976 году, задолго до интернета.', 'The scientist Richard Dawkins invented the word in 1976, long before the internet.'], ['That cat photo became a meme in one day.']),
    ],
    culture: [
      { uk: 'Пісню написало й спродюсувало тріо Сток, Ейткен і Вотерман. У 1987 році вона п’ять тижнів була першою у Великій Британії.', ru: 'Песню написало и спродюсировало трио Сток, Эйткен и Уотерман. В 1987 году она пять недель была первой в Великобритании.', en: 'The trio Stock Aitken Waterman wrote and produced the song. In 1987 it was number one in the UK for five weeks.' },
      { uk: 'З 2007 року люди надсилають посилання, ніби на щось важливе, а відкривається цей кліп. Жарт назвали «рікролінг».', ru: 'С 2007 года люди отправляют ссылку, будто на что-то важное, а открывается этот клип. Шутку назвали «рикроллинг».', en: 'Since 2007 people send a link that looks important but opens this video. The prank is called rickrolling.' },
      { uk: 'У 2021 році кліп перетнув позначку в мільярд переглядів на YouTube.', ru: 'В 2021 году клип перешёл отметку в миллиард просмотров на YouTube.', en: 'In 2021 the video passed one billion views on YouTube.' },
    ],
  },
  'everybody-wants-to-rule-the-world': {
    intro: { uk: 'Слова про владу, свободу й вибір: вони трапляються в новинах, книжках і серйозних розмовах.', ru: 'Слова о власти, свободе и выборе: они встречаются в новостях, книгах и серьёзных разговорах.', en: 'Words about power, freedom and choice that you meet in the news, books and serious conversations.' },
    phrases: [
      d('to be in control', 'контролювати ситуацію', 'контролировать ситуацию', 'have power over a situation', ['Протилежне: out of control, коли все виходить з-під контролю.', 'Противоположное: out of control, когда всё выходит из-под контроля.', 'The opposite is out of control, when things go wrong.'], ['Relax, I’m in control.']),
      d('greed', 'жадібність', 'жадность', 'wanting too much money or power', ['Greedy: жадібний. Greed is good: відома цитата з фільму про Волл-стріт.', 'Greedy: жадный. Greed is good: известная цитата из фильма про Уолл-стрит.', 'Greedy is the adjective. “Greed is good” is a famous line from a film about Wall Street.'], ['The company failed because of greed.']),
      d('to make a choice', 'зробити вибір', 'сделать выбор', 'decide', ['Кажемо make a choice і make a decision.', 'Говорим make a choice и make a decision.', 'We say make a choice and make a decision.'], ['You have to make a choice: the job or the trip.']),
      d('to welcome someone', 'вітати когось, приймати', 'приветствовать, принимать', 'greet someone kindly', ['Welcome to… вітають гостей. You’re welcome відповідають на thank you.', 'Welcome to… приветствуют гостей. You’re welcome отвечают на thank you.', 'Welcome to… greets guests. You’re welcome answers thank you.'], ['They welcomed us with tea and cake.']),
      d('to find out', 'дізнатися', 'узнать', 'discover information', ['Find означає знайти, а find out знайти інформацію.', 'Find значит найти, а find out найти информацию.', 'Find is to find a thing, find out is to discover information.'], ['I found out the truth yesterday.']),
    ],
    culture: [
      { uk: 'Пісня з альбому «Songs from the Big Chair» (1985). Вона стала першою в чарті США.', ru: 'Песня с альбома «Songs from the Big Chair» (1985). Она стала первой в чарте США.', en: 'The song is from “Songs from the Big Chair” (1985). It reached number one in the US.' },
      { uk: 'Назва гурту Tears for Fears («сльози замість страхів») пов’язана з психологічною теорією, якою захоплювалися музиканти.', ru: 'Название группы Tears for Fears («слёзы вместо страхов») связано с психологической теорией, которой увлекались музыканты.', en: 'The band’s name, Tears for Fears, comes from a psychology theory the musicians were interested in.' },
      { uk: 'Пісня досі звучить у фільмах і серіалах, коли треба показати амбіції й владу.', ru: 'Песня до сих пор звучит в фильмах и сериалах, когда нужно показать амбиции и власть.', en: 'The song is still used in films and series to show ambition and power.' },
    ],
  },
  'wonderwall': {
    intro: { uk: 'Вирази про підтримку, сумніви й дорогу життя. Зручні, коли розповідаєш про важкий період.', ru: 'Выражения о поддержке, сомнениях и дороге жизни. Удобны, когда рассказываешь о трудном периоде.', en: 'Phrases about support, doubt and life’s road. Useful when you talk about a hard time.' },
    phrases: [
      d('to back someone up', 'підтримати когось', 'поддержать кого-то', 'support someone', ['Back це спина. Back someone up: стати за спиною і підтримати.', 'Back это спина. Back someone up: встать за спиной и поддержать.', 'Back is the back of your body. Back someone up: stand behind them and support them.'], ['My sister always backs me up.']),
      d('to feel lost', 'почуватися розгубленим', 'чувствовать себя потерянным', 'not know what to do', ['Lost це загублений. Можна загубити не лише ключі, а й себе.', 'Lost это потерянный. Можно потерять не только ключи, но и себя.', 'Lost means you can’t find your way, in a city or in life.'], ['After the move I felt lost for a month.']),
      d('blinding', 'сліпучий', 'ослепительный', 'very bright', ['Blind це сліпий. Blinding light: таке яскраве світло, що нічого не видно.', 'Blind это слепой. Blinding light: такой яркий свет, что ничего не видно.', 'Blind means unable to see. Blinding light is so bright you can’t see.'], ['The sun on the snow was blinding.']),
      d('to lean on someone', 'спиратися на когось', 'опираться на кого-то', 'get support from someone', ['Lean це спертися, як на стіну. Так кажуть про людину, яка тебе підтримує.', 'Lean это опереться, как на стену. Так говорят о человеке, который тебя поддерживает.', 'Lean means rest your body on something, like a wall. We use it for people who support us.'], ['You can always lean on me.']),
      d('a wonderwall', 'вигадане слово: «стіна-диво», опора', 'выдуманное слово: «стена-чудо», опора', 'an invented word: something wonderful that protects you', ['Слова немає в словниках. Автор узяв назву старого альбому Джорджа Гаррісона.', 'Слова нет в словарях. Автор взял название старого альбома Джорджа Харрисона.', 'It isn’t a dictionary word. The writer took it from an old George Harrison album.'], ['Everyone needs a wonderwall in hard times.']),
    ],
    culture: [
      { uk: 'Пісня з альбому «(What’s the Story) Morning Glory?» (1995). Її написав гітарист Ноел Галлахер, а заспівав брат Ліам.', ru: 'Песня с альбома «(What’s the Story) Morning Glory?» (1995). Её написал гитарист Ноэл Галлахер, а спел брат Лиам.', en: 'The song is from “(What’s the Story) Morning Glory?” (1995). Guitarist Noel Gallagher wrote it and his brother Liam sang it.' },
      { uk: 'Назву взято з альбому Джорджа Гаррісона «Wonderwall Music» 1968 року.', ru: 'Название взято с альбома Джорджа Харрисона «Wonderwall Music» 1968 года.', en: 'The title comes from George Harrison’s 1968 album “Wonderwall Music”.' },
      { uk: 'Це одна з найпопулярніших пісень для гітари біля вогнища: її вчать одною з перших.', ru: 'Это одна из самых популярных песен для гитары у костра: её учат одной из первых.', en: 'It’s one of the most popular campfire guitar songs, one of the first that people learn.' },
    ],
  },
  'wannabe': {
    intro: { uk: 'Розмовна англійська: скорочення, дружба й прямота. Корисно, щоб розуміти серіали й соцмережі.', ru: 'Разговорный английский: сокращения, дружба и прямота. Полезно, чтобы понимать сериалы и соцсети.', en: 'Spoken English: short forms, friendship and being direct. Useful for series and social media.' },
    phrases: [
      d('wanna', 'want to (розмовне)', 'want to (разговорное)', 'spoken form of want to', ['Так кажуть у розмові й пишуть у піснях. У листі колезі краще want to.', 'Так говорят в разговоре и пишут в песнях. В письме коллеге лучше want to.', 'People say it in speech and write it in songs. In an email to a colleague, write want to.'], ['I wanna go home.']),
      d('gotta', 'got to, треба (розмовне)', 'got to, надо (разговорное)', 'spoken form of have got to', ['Gotta = have got to: I gotta go, мені треба йти.', 'Gotta = have got to: I gotta go, мне надо идти.', 'Gotta = have got to: I gotta go.'], ['Sorry, I gotta go, my bus is here.']),
      d('to hang out', 'тусуватися, проводити час разом', 'тусоваться, проводить время вместе', 'spend free time together', ['Hang це висіти. Hang out: «зависати» з друзями.', 'Hang это висеть. Hang out: «зависать» с друзьями.', 'Hang means to be held from above. Hang out: spend time with friends.'], ['We used to hang out at the shopping centre.']),
      d('a lover', 'коханий, кохана', 'любимый, любимая', 'a romantic partner', ['Слово досить інтимне. У звичайній розмові частіше boyfriend, girlfriend, partner.', 'Слово довольно интимное. В обычном разговоре чаще boyfriend, girlfriend, partner.', 'It’s quite an intimate word. In everyday talk people say boyfriend, girlfriend or partner.'], ['They were lovers in the film.']),
      d('to be direct', 'говорити прямо', 'говорить прямо', 'say what you think clearly', ['Direct це прямий. Прямі люди не ходять околяса.', 'Direct это прямой. Прямые люди не ходят вокруг да около.', 'Direct means straight. Direct people don’t hide what they think.'], ['I prefer people who are direct.']),
    ],
    culture: [
      { uk: '«Wannabe» став першим синглом Spice Girls у 1996 році й очолив чарти у Великій Британії та багатьох інших країнах.', ru: '«Wannabe» стал первым синглом Spice Girls в 1996 году и возглавил чарты в Великобритании и многих других странах.', en: '“Wannabe” was the Spice Girls’ first single in 1996 and went to number one in the UK and many other countries.' },
      { uk: 'Знамените «zigazig ah» не має значення: учасниці гурту пояснювали його по-різному й жартома.', ru: 'Знаменитое «zigazig ah» не имеет значения: участницы группы объясняли его по-разному и в шутку.', en: 'The famous “zigazig ah” has no meaning; the band members explained it differently and as a joke.' },
      { uk: 'Кожна учасниця мала прізвисько: Scary, Sporty, Baby, Ginger і Posh. Posh Spice це Вікторія Бекхем.', ru: 'Каждая участница имела прозвище: Scary, Sporty, Baby, Ginger и Posh. Posh Spice это Виктория Бекхэм.', en: 'Each member had a nickname: Scary, Sporty, Baby, Ginger and Posh. Posh Spice is Victoria Beckham.' },
    ],
  },
  'ironic': {
    intro: { uk: 'Слова про випадковість, невдачі й іронію. Пісня ідеальна, щоб посперечатися, що таке іронія.', ru: 'Слова о случайности, неудачах и иронии. Песня идеальна, чтобы поспорить, что такое ирония.', en: 'Words about chance, bad luck and irony. The song is perfect for arguing about what irony really is.' },
    phrases: [
      d('irony', 'іронія: результат протилежний очікуваному', 'ирония: результат противоположен ожидаемому', 'when the result is the opposite of what you expect', ['Іронія: пожежник, у якого згорів дім. Невезіння: дощ на весіллі.', 'Ирония: пожарный, у которого сгорел дом. Невезение: дождь на свадьбе.', 'Irony: a firefighter whose house burns down. Bad luck: rain on your wedding day.'], ['The irony is that the safety training was cancelled because of an accident.']),
      d('a coincidence', 'збіг', 'совпадение', 'two things happening by chance at the same time', ['What a coincidence! Так кажуть, коли зустріли знайомого в іншій країні.', 'What a coincidence! Так говорят, когда встретили знакомого в другой стране.', 'What a coincidence! You say it when you meet a friend abroad.'], ['What a coincidence, we have the same birthday!']),
      d('just my luck', 'ну звісно, як завжди мені щастить', 'ну конечно, как всегда мне везёт', 'typical bad luck for me', ['Говорять з сарказмом, коли щось пішло не так.', 'Говорят с сарказмом, когда что-то пошло не так.', 'Said sarcastically when something goes wrong.'], ['The bus left a minute ago. Just my luck!']),
      d('to take someone by surprise', 'заскочити зненацька', 'застать врасплох', 'surprise someone', ['Surprise тут ніби пастка, в яку тебе «взяли».', 'Surprise здесь как ловушка, в которую тебя «взяли».', 'Here surprise is like a trap that catches you.'], ['The news took us all by surprise.']),
      d('a twist of fate', 'поворот долі', 'поворот судьбы', 'an unexpected change in life', ['Twist це поворот, як у сюжеті фільму.', 'Twist это поворот, как в сюжете фильма.', 'A twist is a turn, like in a film plot.'], ['By a twist of fate, they met again in Paris.']),
    ],
    culture: [
      { uk: 'Пісня з альбому «Jagged Little Pill» (1995), одного з найпродаваніших альбомів 90-х.', ru: 'Песня с альбома «Jagged Little Pill» (1995), одного из самых продаваемых альбомов 90-х.', en: 'The song is from “Jagged Little Pill” (1995), one of the best-selling albums of the 90s.' },
      { uk: 'Багато критиків і вчителів англійської писали, що більшість ситуацій у пісні просто прикрі збіги, а не іронія. Деякі вважають, що в цьому і є головна іронія пісні.', ru: 'Многие критики и учителя английского писали, что большинство ситуаций в песне просто досадные совпадения, а не ирония. Некоторые считают, что в этом и есть главная ирония песни.', en: 'Many critics and English teachers pointed out that most situations in the song are just unlucky, not ironic. Some say that’s the real irony of the song.' },
      { uk: 'У кліпі Аланіс їде в машині, а на інших сидіннях сидять ще три її копії з різними характерами.', ru: 'В клипе Аланис едет в машине, а на других сиденьях сидят ещё три её копии с разными характерами.', en: 'In the video Alanis drives a car with three more versions of herself in the other seats.' },
    ],
  },
};

export const MEANING_RETRO: Record<string, SongMeaning> = {
  'billie-jean': {
    story: [
      { uk: 'Герой розповідає, як на вечірці до нього підійшла красива жінка. Згодом вона заявляє, що її син від нього, а він повторює: це не моя дитина.', ru: 'Герой рассказывает, как на вечеринке к нему подошла красивая женщина. Позже она заявляет, что её сын от него, а он повторяет: это не мой ребёнок.', en: 'The hero tells how a beautiful woman came up to him at a party. Later she says her son is his, and he keeps repeating that the child isn’t his.' },
      { uk: 'Пісня звучить як сцена з детективу: тривожний біт, відчуття, що за тобою стежать, і порада матері бути обережним з жінками, які розбивають серця.', ru: 'Песня звучит как сцена из детектива: тревожный бит, ощущение, что за тобой следят, и совет матери быть осторожным с женщинами, которые разбивают сердца.', en: 'The song feels like a scene from a detective film: a tense beat, the feeling of being watched, and a mother’s advice to be careful with heartbreakers.' },
      { uk: 'Джексон казав, що пісня не про реальну жінку: це збірний образ фанаток, які писали йому листи з подібними заявами.', ru: 'Джексон говорил, что песня не о реальной женщине: это собирательный образ фанаток, которые писали ему письма с подобными заявлениями.', en: 'Jackson said the song isn’t about a real woman: it’s based on letters from fans who made similar claims.' },
    ],
    codes: [
      { en: 'Billie Jean', m: { uk: 'не конкретна людина, а символ чуток і чужих заяв', ru: 'не конкретный человек, а символ слухов и чужих заявлений', en: 'not a real person, but a symbol of rumours and claims' } },
      { en: 'the lighting pavement', m: { uk: 'слава: кожен крок зірки помітний усім', ru: 'слава: каждый шаг звезды заметен всем', en: 'fame: every step of a star is seen by everyone' } },
      { en: 'the warning from his mother', m: { uk: 'життєвий урок: думай, кому довіряєш', ru: 'жизненный урок: думай, кому доверяешь', en: 'a life lesson: think about who you trust' } },
    ],
  },
  'girls-just-want-to-have-fun': {
    story: [
      { uk: 'Героїня повертається додому пізно, мама питає, коли вона вже візьметься за розум, а тато вимагає жити правильно. Вона відповідає: я просто хочу радіти життю.', ru: 'Героиня возвращается домой поздно, мама спрашивает, когда она возьмётся за ум, а папа требует жить правильно. Она отвечает: я просто хочу радоваться жизни.', en: 'The heroine comes home late, her mum asks when she will settle down, and her dad wants her to live “properly”. She answers: I just want to enjoy life.' },
      { uk: 'За легкою мелодією стоїть важлива для 80-х думка: жінка має право на свої бажання, а не лише на роль, яку для неї обрали інші.', ru: 'За лёгкой мелодией стоит важная для 80-х мысль: женщина имеет право на свои желания, а не только на роль, которую для неё выбрали другие.', en: 'Behind the light tune is an idea that mattered in the 80s: a woman has the right to her own wishes, not just the role others chose for her.' },
      { uk: '«Fun» тут не про вечірки щодня. Це свобода бути собою, сміятися з подругами й мати час для себе.', ru: '«Fun» здесь не про вечеринки каждый день. Это свобода быть собой, смеяться с подругами и иметь время для себя.', en: '“Fun” here isn’t about parties every day. It’s the freedom to be yourself, laugh with friends and have time for yourself.' },
    ],
    codes: [
      { en: 'the phone call at night', m: { uk: 'батьківський контроль, від якого хочеться втекти', ru: 'родительский контроль, от которого хочется сбежать', en: 'parental control she wants to escape' } },
      { en: 'fun', m: { uk: 'свобода й радість, а не легковажність', ru: 'свобода и радость, а не легкомыслие', en: 'freedom and joy, not being silly' } },
      { en: 'the crowd of girls in the video', m: { uk: 'підтримка подруг: разом не страшно', ru: 'поддержка подруг: вместе не страшно', en: 'support from friends: together you’re not afraid' } },
    ],
  },
  'livin-on-a-prayer': {
    story: [
      { uk: 'Томмі працював у порту, але там страйк і зарплати немає. Джина цілий день на роботі в кафе і віддає всі гроші, щоб вони трималися на плаву.', ru: 'Томми работал в порту, но там забастовка и зарплаты нет. Джина весь день на работе в кафе и отдаёт все деньги, чтобы они держались на плаву.', en: 'Tommy used to work at the docks, but there’s a strike and no pay. Gina works all day in a diner and gives everything to keep them going.' },
      { uk: 'Вони втомлені, але не здаються. Головне, що в них є одне одне. Приспів звучить як клятва: половину шляху пройдено, лишилося не здатися.', ru: 'Они устали, но не сдаются. Главное, что у них есть друг друг. Припев звучит как клятва: половина пути пройдена, осталось не сдаться.', en: 'They’re tired but they don’t give up. What matters is that they have each other. The chorus sounds like a promise: half the way is behind them, they just can’t give up now.' },
      { uk: 'Це пісня робітничої Америки 80-х: заводи закриваються, роботи меншає, але люди вірять, що разом прорвуться.', ru: 'Это песня рабочей Америки 80-х: заводы закрываются, работы меньше, но люди верят, что вместе прорвутся.', en: 'It’s a song of working-class America in the 80s: factories closing, fewer jobs, but people believing they’ll make it together.' },
    ],
    codes: [
      { en: 'Tommy and Gina', m: { uk: 'звичайна пара, в якій кожен може впізнати себе', ru: 'обычная пара, в которой каждый может узнать себя', en: 'an ordinary couple anyone can recognise' } },
      { en: 'the prayer', m: { uk: 'надія, коли більше нічого немає', ru: 'надежда, когда больше ничего нет', en: 'hope when nothing else is left' } },
      { en: 'the talking guitar', m: { uk: 'голос, який підхоплює ще й гітара: не здаються навіть інструменти', ru: 'голос, который подхватывает даже гитара: не сдаются даже инструменты', en: 'even the guitar “speaks”: everything in the song refuses to give up' } },
    ],
  },
  'never-gonna-give-you-up': {
    story: [
      { uk: 'Герой каже, що давно знає цю людину і знає правила. Тепер він хоче сказати прямо, що відчуває, і обіцяє бути вірним і чесним.', ru: 'Герой говорит, что давно знает этого человека и знает правила. Теперь он хочет сказать прямо, что чувствует, и обещает быть верным и честным.', en: 'The singer says he has known this person a long time and knows the rules. Now he wants to say clearly what he feels and promises to be loyal and honest.' },
      { uk: 'Це дуже щира й проста пісня. Саме ця простота через двадцять років зробила її ідеальним жартом: ніхто не чекає побачити таку серйозну обіцянку замість потрібного посилання.', ru: 'Это очень искренняя и простая песня. Именно эта простота через двадцать лет сделала её идеальной шуткой: никто не ждёт увидеть такое серьёзное обещание вместо нужной ссылки.', en: 'It’s a very sincere, simple song. Twenty years later that simplicity made it the perfect joke: nobody expects such a serious promise instead of the link they wanted.' },
    ],
    codes: [
      { en: 'never gonna', m: { uk: 'обіцянка, яку повторюють, щоб у неї повірили', ru: 'обещание, которое повторяют, чтобы в него поверили', en: 'a promise repeated so you believe it' } },
      { en: 'the rules', m: { uk: 'правила гри в стосунках, які обидва знають', ru: 'правила игры в отношениях, которые оба знают', en: 'the rules of a relationship that both people know' } },
      { en: 'rickroll', m: { uk: 'інтернет-жарт: обіцяли одне, а відкрився цей кліп', ru: 'интернет-шутка: обещали одно, а открылся этот клип', en: 'an internet joke: you expected one thing and got this video' } },
    ],
  },
  'everybody-wants-to-rule-the-world': {
    story: [
      { uk: 'Пісня запрошує подивитися на світ, де всі прагнуть влади й контролю. Звучить спокійно, але в словах є тривога: коли кожен хоче керувати, свободи не лишається.', ru: 'Песня приглашает взглянуть на мир, где все стремятся к власти и контролю. Звучит спокойно, но в словах есть тревога: когда каждый хочет управлять, свободы не остаётся.', en: 'The song invites you to look at a world where everyone wants power and control. It sounds calm, but the words are worried: when everyone wants to rule, there’s no freedom left.' },
      { uk: 'Автори казали, що писали про людську жагу влади і про те, як легко вона забирає в нас спокій. Тому світла мелодія і серйозний зміст створюють цікавий контраст.', ru: 'Авторы говорили, что писали о человеческой жажде власти и о том, как легко она отнимает у нас покой. Поэтому светлая мелодия и серьёзное содержание создают интересный контраст.', en: 'The writers said they wrote about people’s hunger for power and how easily it takes away our peace. So the bright tune and the serious meaning make an interesting contrast.' },
    ],
    codes: [
      { en: 'to rule the world', m: { uk: 'мрія про абсолютну владу', ru: 'мечта об абсолютной власти', en: 'the dream of total power' } },
      { en: 'freedom', m: { uk: 'те, що втрачаємо, коли женемося за владою', ru: 'то, что теряем, когда гонимся за властью', en: 'what we lose when we chase power' } },
      { en: 'the open road in the video', m: { uk: 'бажання втекти від усього цього', ru: 'желание сбежать от всего этого', en: 'the wish to escape it all' } },
    ],
  },
  'wonderwall': {
    story: [
      { uk: 'Герой звертається до людини, яка, можливо, його врятує. Усі довкола кажуть, що надія згасла, дороги звивисті, а він вірить, що ця людина особлива.', ru: 'Герой обращается к человеку, который, возможно, его спасёт. Все вокруг говорят, что надежда погасла, дороги извилисты, а он верит, что этот человек особенный.', en: 'The singer speaks to someone who might save him. Everyone says the hope is gone and the roads are winding, but he believes this person is special.' },
      { uk: 'Ноел Галлахер спершу казав, що пісня про його дівчину, а згодом пояснив: це про уявного друга, який приходить і рятує тебе від тебе самого.', ru: 'Ноэл Галлахер сначала говорил, что песня о его девушке, а потом объяснил: это о воображаемом друге, который приходит и спасает тебя от тебя самого.', en: 'Noel Gallagher first said the song was about his girlfriend, but later explained it’s about an imaginary friend who comes to save you from yourself.' },
      { uk: 'Слово «maybe» в приспіві дуже важливе: він не впевнений, лише сподівається. Тому пісня звучить і ніжно, і трохи сумно.', ru: 'Слово «maybe» в припеве очень важно: он не уверен, только надеется. Поэтому песня звучит и нежно, и немного грустно.', en: 'The word “maybe” in the chorus matters: he isn’t sure, he only hopes. That’s why the song sounds both tender and a bit sad.' },
    ],
    codes: [
      { en: 'wonderwall', m: { uk: 'людина-опора, «стіна», за якою безпечно', ru: 'человек-опора, «стена», за которой безопасно', en: 'a person who supports you, a wall that keeps you safe' } },
      { en: 'the winding roads', m: { uk: 'важкий і заплутаний життєвий шлях', ru: 'тяжёлый и запутанный жизненный путь', en: 'a hard and confusing life path' } },
      { en: 'maybe', m: { uk: 'надія без гарантій', ru: 'надежда без гарантий', en: 'hope with no guarantee' } },
    ],
  },
  'wannabe': {
    story: [
      { uk: 'Дівчата прямо кажуть хлопцеві: хочеш бути зі мною, спершу подружися з моїми подругами. Дружба назавжди, а романи приходять і минають.', ru: 'Девушки прямо говорят парню: хочешь быть со мной, сначала подружись с моими подругами. Дружба навсегда, а романы приходят и уходят.', en: 'The girls tell a guy directly: if you want to be with me, first get on with my friends. Friendship is forever, romances come and go.' },
      { uk: 'Пісня стала символом «girl power» 90-х: сміливі, гучні, різні дівчата, які не соромляться казати, чого хочуть.', ru: 'Песня стала символом «girl power» 90-х: смелые, громкие, разные девушки, которые не стесняются говорить, чего хотят.', en: 'The song became the symbol of 90s “girl power”: brave, loud, different girls who aren’t shy about saying what they want.' },
    ],
    codes: [
      { en: 'zigazig ah', m: { uk: 'безглуздий звук, який робить пісню незабутньою', ru: 'бессмысленный звук, который делает песню незабываемой', en: 'a meaningless sound that makes the song unforgettable' } },
      { en: 'my friends', m: { uk: 'подруги як головні люди в житті', ru: 'подруги как главные люди в жизни', en: 'friends as the most important people in life' } },
      { en: 'the posh hotel in the video', m: { uk: 'дівчата вриваються в «правильний» світ і роблять там що хочуть', ru: 'девушки врываются в «правильный» мир и делают там что хотят', en: 'the girls burst into a “proper” world and do what they like' } },
    ],
  },
  'ironic': {
    story: [
      { uk: 'Героїня перелічує ситуації, коли життя ніби жартує: чекав-чекав, а воно прийшло не тоді; приготувався до одного, а сталося зовсім інше.', ru: 'Героиня перечисляет ситуации, когда жизнь будто шутит: ждал-ждал, а оно пришло не тогда; приготовился к одному, а случилось совсем другое.', en: 'The singer lists moments when life seems to play a joke: you wait and wait, and it comes at the wrong time; you prepare for one thing and something else happens.' },
      { uk: 'Висновок пісні оптимістичний: життя повне несподіванок, і хоча зараз прикро, усе якось налагоджується.', ru: 'Вывод песни оптимистичный: жизнь полна неожиданностей, и хотя сейчас досадно, всё как-то налаживается.', en: 'The song ends on a hopeful note: life is full of surprises, and even when it hurts, things work out.' },
      { uk: 'Найвідоміша суперечка 90-х: чи це справді іронія? Строго кажучи, більшість прикладів просто невезіння. Ідеальна тема для розмови на уроці.', ru: 'Самый известный спор 90-х: действительно ли это ирония? Строго говоря, большинство примеров просто невезение. Идеальная тема для разговора на уроке.', en: 'The most famous debate of the 90s: is it really irony? Strictly speaking, most examples are just bad luck. A perfect topic for a class discussion.' },
    ],
    codes: [
      { en: 'ironic', m: { uk: 'протилежне очікуваному (і привід посперечатися)', ru: 'противоположное ожидаемому (и повод поспорить)', en: 'the opposite of what you expect (and a reason to argue)' } },
      { en: 'the four Alanises in the car', m: { uk: 'різні настрої однієї людини', ru: 'разные настроения одного человека', en: 'different moods of the same person' } },
    ],
  },
};
