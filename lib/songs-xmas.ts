// Новорічні й різдвяні пісні: офіційні кліпи, вирази, повний сенс. Тексти пісень НЕ публікуємо.
import type { Song } from './songs';
import type { SongDeep } from './songs-deep';
import type { SongMeaning } from './songs-gaga';

export { XMAS_IDS } from './songs-xmas-ids';

export const SONGS_XMAS: Song[] = [
  {
    id: 'all-i-want-for-christmas', artist: 'Mariah Carey', title: 'All I Want for Christmas Is You', yt: 'aAkMkVFwAoo', year: 1994, level: 'A2', age: 'all',
    about: { uk: 'Головна різдвяна пісня світу. Героїня каже: мені не потрібні подарунки, ялинка й сніг, мені потрібна лише одна людина поруч.', ru: 'Главная рождественская песня мира. Героиня говорит: мне не нужны подарки, ёлка и снег, мне нужен только один человек рядом.', en: 'The world’s number one Christmas song. The singer says: I don’t need presents, a tree or snow, I only need one person next to me.' },
    grammar: { uk: 'All I want is…: «усе, чого я хочу, це…». All I need is sleep. All I want for my birthday is a puppy.', ru: 'All I want is…: «всё, чего я хочу, это…». All I need is sleep. All I want for my birthday is a puppy.', en: 'All I want is…: the only thing I want. All I need is sleep. All I want for my birthday is a puppy.' },
    phrases: [
      { en: 'all I want is…', m: { uk: 'усе, чого я хочу, це…', ru: 'всё, чего я хочу, это…', en: 'the only thing I want is…' }, ex: 'All I want is a long, quiet weekend.' },
      { en: 'to make a wish', m: { uk: 'загадати бажання', ru: 'загадать желание', en: 'secretly ask for something to happen' }, ex: 'Close your eyes and make a wish!' },
      { en: 'a stocking', m: { uk: 'різдвяна панчоха для подарунків', ru: 'рождественский носок для подарков', en: 'a big Christmas sock for small presents' }, ex: 'Santa put chocolates in my stocking.' },
      { en: 'to come true', m: { uk: 'збутися', ru: 'сбыться', en: 'happen in real life (about a dream)' }, ex: 'I hope your dream comes true.' },
      { en: 'under the tree', m: { uk: 'під ялинкою', ru: 'под ёлкой', en: 'where people put Christmas presents' }, ex: 'There were five boxes under the tree.' },
    ],
    talk: ['What is the best present you have ever got?', 'Would you prefer a big present or a day with your family? Why?', 'When do you start listening to Christmas songs?'],
  },
  {
    id: 'last-christmas', artist: 'Wham!', title: 'Last Christmas', yt: 'E8gmARGvPlI', year: 1984, level: 'A2', age: 'all',
    about: { uk: 'Сумна пісня під веселий ритм. Минулого Різдва герой віддав комусь серце, а наступного дня його покинули. Цього року він обіцяє бути розумнішим.', ru: 'Грустная песня под весёлый ритм. Прошлым Рождеством герой отдал кому-то сердце, а на следующий день его бросили. В этом году он обещает быть умнее.', en: 'A sad song with a happy beat. Last Christmas he gave his heart to someone, and the next day they left him. This year he promises to be wiser.' },
    grammar: { uk: 'Past Simple для події в минулому: I gave, you gave away, it happened last year. Слова-маркери: last Christmas, yesterday, the next day.', ru: 'Past Simple для события в прошлом: I gave, you gave away, it happened last year. Слова-маркеры: last Christmas, yesterday, the next day.', en: 'Past Simple for finished events: I gave, you gave away, it happened last year. Time words: last Christmas, yesterday, the next day.' },
    phrases: [
      { en: 'last Christmas', m: { uk: 'минулого Різдва', ru: 'прошлым Рождеством', en: 'at Christmas last year' }, ex: 'Last Christmas we went skiing.' },
      { en: 'to give away', m: { uk: 'віддати', ru: 'отдать', en: 'give something to someone, often for free' }, ex: 'She gave away all her old toys.' },
      { en: 'to save tears', m: { uk: 'не плакати даремно (зберегти сльози)', ru: 'не плакать зря (сберечь слёзы)', en: 'avoid crying over someone again' }, ex: 'Don’t cry for him, save your tears.' },
      { en: 'once bitten, twice shy', m: { uk: 'обпікшись на молоці, дмуть на воду', ru: 'обжёгшись на молоке, дуют на воду', en: 'after one bad experience you are careful' }, ex: 'I won’t lend him money again. Once bitten, twice shy.' },
      { en: 'to fool someone', m: { uk: 'обдурити когось', ru: 'обмануть кого-то', en: 'trick someone' }, ex: 'You can’t fool me, I know the truth.' },
    ],
    talk: ['What did you do last Christmas or New Year?', 'Do you like sad songs with happy music?', 'Is it easy to trust someone again after they hurt you?'],
  },
  {
    id: 'santa-tell-me', artist: 'Ariana Grande', title: 'Santa Tell Me', yt: 'nlR0MkrRklg', year: 2014, level: 'A2', age: 'all',
    about: { uk: 'Героїня питає Санту: скажи чесно, ця людина справді буде зі мною наступного Різдва чи знову розіб’є серце? Вона не хоче марно закохуватися.', ru: 'Героиня спрашивает Санту: скажи честно, этот человек правда будет со мной следующим Рождеством или снова разобьёт сердце? Она не хочет зря влюбляться.', en: 'She asks Santa: tell me honestly, will this person really be with me next Christmas, or break my heart again? She doesn’t want to fall in love for nothing.' },
    grammar: { uk: 'Непряме питання: Tell me if he really cares. Tell me where you are. Після tell me порядок слів як у звичайному реченні.', ru: 'Косвенный вопрос: Tell me if he really cares. Tell me where you are. После tell me порядок слов как в обычном предложении.', en: 'Indirect questions: Tell me if he really cares. Tell me where you are. After tell me the word order is like in a normal sentence.' },
    phrases: [
      { en: 'tell me if…', m: { uk: 'скажи мені, чи…', ru: 'скажи мне, …ли', en: 'let me know whether…' }, ex: 'Tell me if you need help.' },
      { en: 'to fall for someone', m: { uk: 'закохатися в когось', ru: 'влюбиться в кого-то', en: 'start loving someone' }, ex: 'She fell for him at the Christmas party.' },
      { en: 'to be around', m: { uk: 'бути поруч', ru: 'быть рядом', en: 'be with someone, not leave' }, ex: 'Will you be around tomorrow?' },
      { en: 'to break someone’s heart', m: { uk: 'розбити комусь серце', ru: 'разбить кому-то сердце', en: 'make someone very sad in love' }, ex: 'He broke her heart when he moved away.' },
      { en: 'to spend Christmas with', m: { uk: 'провести Різдво з', ru: 'провести Рождество с', en: 'be together at Christmas' }, ex: 'I want to spend Christmas with my grandparents.' },
    ],
    talk: ['If you could ask Santa one honest question, what would it be?', 'Who do you want to spend the holidays with?', 'Do you believe in “love at first sight”?'],
  },
  {
    id: 'rockin-around-the-christmas-tree', artist: 'Brenda Lee', title: 'Rockin’ Around the Christmas Tree', yt: 'TFsZy9t-qDc', year: 1958, level: 'A2', age: 'all',
    about: { uk: 'Весела пісня про різдвяну вечірку: усі танцюють навколо ялинки, співають, їдять пиріг і радіють святу по-новому, у ритмі рок-н-ролу.', ru: 'Весёлая песня про рождественскую вечеринку: все танцуют вокруг ёлки, поют, едят пирог и радуются празднику по-новому, в ритме рок-н-ролла.', en: 'A happy song about a Christmas party: everyone dances around the tree, sings, eats pie and celebrates in a new rock and roll way.' },
    grammar: { uk: 'Let’s + дієслово, щоб запропонувати: Let’s dance! Let’s have a party! Let’s go outside.', ru: 'Let’s + глагол, чтобы предложить: Let’s dance! Let’s have a party! Let’s go outside.', en: 'Let’s + verb to suggest something: Let’s dance! Let’s have a party! Let’s go outside.' },
    phrases: [
      { en: 'to rock around', m: { uk: 'танцювати рок-н-рол навколо чогось', ru: 'танцевать рок-н-ролл вокруг чего-то', en: 'dance to rock music around something' }, ex: 'The kids were rocking around the room.' },
      { en: 'a holiday party', m: { uk: 'святкова вечірка', ru: 'праздничная вечеринка', en: 'a party for Christmas or New Year' }, ex: 'Our class has a holiday party on Friday.' },
      { en: 'in the spirit', m: { uk: 'у святковому настрої', ru: 'в праздничном настроении', en: 'feeling happy about the holiday' }, ex: 'The lights put everyone in the spirit.' },
      { en: 'pumpkin pie', m: { uk: 'гарбузовий пиріг', ru: 'тыквенный пирог', en: 'a sweet pie popular in the USA' }, ex: 'Grandma always makes pumpkin pie.' },
      { en: 'old-fashioned', m: { uk: 'старомодний, як раніше', ru: 'старомодный, как раньше', en: 'in the style of the past' }, ex: 'We had an old-fashioned Christmas with candles.' },
    ],
    talk: ['How do you decorate your Christmas tree?', 'Do you prefer old Christmas songs or new ones?', 'What food do you always have at the holidays?'],
  },
  {
    id: 'mistletoe', artist: 'Justin Bieber', title: 'Mistletoe', yt: 'LUjn3RpkcKY', year: 2011, level: 'A2', age: 'all',
    about: { uk: 'Ніжна різдвяна пісня: поки інші святкують і ліплять сніговиків, хлопець хоче одного: стояти з дівчиною під омелою.', ru: 'Нежная рождественская песня: пока другие празднуют и лепят снеговиков, парень хочет одного: стоять с девушкой под омелой.', en: 'A sweet Christmas song: while others celebrate and build snowmen, the boy wants just one thing: to stand with the girl under the mistletoe.' },
    grammar: { uk: 'Should для поради: You should come with me. Everyone should see the lights.', ru: 'Should для совета: You should come with me. Everyone should see the lights.', en: 'Should for advice: You should come with me. Everyone should see the lights.' },
    phrases: [
      { en: 'mistletoe', m: { uk: 'омела', ru: 'омела', en: 'a Christmas plant hung above doors' }, ex: 'They kissed under the mistletoe.' },
      { en: 'to be in the holiday mood', m: { uk: 'бути у святковому настрої', ru: 'быть в праздничном настроении', en: 'feel happy and festive' }, ex: 'Hot cocoa puts me in the holiday mood.' },
      { en: 'to build a snowman', m: { uk: 'зліпити сніговика', ru: 'слепить снеговика', en: 'make a figure out of snow' }, ex: 'We built a snowman in the yard.' },
      { en: 'by the fire', m: { uk: 'біля каміна', ru: 'у камина', en: 'next to a fireplace' }, ex: 'Let’s sit by the fire and read.' },
      { en: 'a crush', m: { uk: 'симпатія, закоханість', ru: 'симпатия, влюблённость', en: 'someone you secretly like' }, ex: 'She has a crush on a boy from her class.' },
    ],
    talk: ['Are there any Christmas traditions in your family?', 'Would you like to try kissing under the mistletoe tradition? Why or why not?', 'What puts you in the holiday mood?'],
  },
  {
    id: 'snowman-sia', artist: 'Sia', title: 'Snowman', yt: 'gset79KMmt0', year: 2017, level: 'A2', age: 'all',
    about: { uk: 'Ніжна пісня, яку співають сніговику: не плач, бо розтанеш, я тебе обійму й збережу. За казковим образом ховається пісня про турботу й любов, яка триває вічно.', ru: 'Нежная песня, которую поют снеговику: не плачь, а то растаешь, я тебя обниму и сохраню. За сказочным образом прячется песня о заботе и любви, которая длится вечно.', en: 'A gentle song sung to a snowman: don’t cry or you’ll melt, I’ll hug you and keep you safe. Behind the fairy tale picture is a song about care and love that lasts forever.' },
    grammar: { uk: 'Don’t + дієслово + or…: Don’t cry or you’ll melt. Don’t run or you’ll fall.', ru: 'Don’t + глагол + or…: Don’t cry or you’ll melt. Don’t run or you’ll fall.', en: 'Don’t + verb + or…: Don’t cry or you’ll melt. Don’t run or you’ll fall.' },
    phrases: [
      { en: 'to melt', m: { uk: 'танути', ru: 'таять', en: 'turn from ice into water' }, ex: 'The ice cream melted in the sun.' },
      { en: 'to keep someone warm', m: { uk: 'зігрівати когось', ru: 'согревать кого-то', en: 'help someone not be cold' }, ex: 'This blanket will keep you warm.' },
      { en: 'forever and ever', m: { uk: 'назавжди-назавжди', ru: 'навсегда-навсегда', en: 'for all time' }, ex: 'Best friends forever and ever!' },
      { en: 'to freeze', m: { uk: 'замерзати', ru: 'замерзать', en: 'become ice; feel very cold' }, ex: 'I’m freezing, close the window!' },
      { en: 'a snowflake', m: { uk: 'сніжинка', ru: 'снежинка', en: 'one small piece of snow' }, ex: 'Every snowflake is different.' },
    ],
    talk: ['What do you love about winter?', 'If you built a snowman, what would you call it?', 'Who keeps you “warm” when you feel sad?'],
  },
  {
    id: 'its-beginning-to-look-a-lot-like-christmas', artist: 'Michael Bublé', title: 'It’s Beginning to Look a Lot Like Christmas', yt: '0bhsXykXxfg', year: 2011, level: 'A2', age: 'all',
    about: { uk: 'Пісня-передчуття свята: місто прикрашають, у вітринах іграшки, діти чекають подарунків. Свято ще не прийшло, але його вже видно всюди.', ru: 'Песня-предвкушение праздника: город украшают, в витринах игрушки, дети ждут подарков. Праздник ещё не пришёл, но его уже видно повсюду.', en: 'A song about waiting for the holiday: the city is decorated, toys are in shop windows, kids wait for presents. Christmas isn’t here yet, but you can see it everywhere.' },
    grammar: { uk: 'It’s beginning to + дієслово: процес уже почався. It’s beginning to snow. It’s getting dark.', ru: 'It’s beginning to + глагол: процесс уже начался. It’s beginning to snow. It’s getting dark.', en: 'It’s beginning to + verb: something has already started. It’s beginning to snow. It’s getting dark.' },
    phrases: [
      { en: 'it looks like…', m: { uk: 'схоже на…', ru: 'похоже на…', en: 'it seems like…' }, ex: 'It looks like rain.' },
      { en: 'a shop window', m: { uk: 'вітрина', ru: 'витрина', en: 'the glass front of a shop' }, ex: 'The shop windows are full of lights.' },
      { en: 'to decorate', m: { uk: 'прикрашати', ru: 'украшать', en: 'make something beautiful for a holiday' }, ex: 'We decorated the tree together.' },
      { en: 'candy cane', m: { uk: 'льодяник-палиця', ru: 'леденец-тросточка', en: 'a red and white Christmas sweet' }, ex: 'Kids love candy canes.' },
      { en: 'I can hardly wait', m: { uk: 'не можу дочекатися', ru: 'не могу дождаться', en: 'be very excited about something' }, ex: 'I can hardly wait for the holidays!' },
    ],
    talk: ['How does your city look before New Year?', 'What do you see in shop windows in December?', 'What can you hardly wait for this winter?'],
  },
  {
    id: 'underneath-the-tree', artist: 'Kelly Clarkson', title: 'Underneath the Tree', yt: 'EM2Fnp_qnE8', year: 2013, level: 'A2', age: 'all',
    about: { uk: 'Героїня довго зустрічала Різдво сама і вже не чекала дива. А цього року все інакше: найкращий подарунок це людина, яка тепер поруч під ялинкою.', ru: 'Героиня долго встречала Рождество одна и уже не ждала чуда. А в этом году всё иначе: лучший подарок это человек, который теперь рядом под ёлкой.', en: 'For years she spent Christmas alone and stopped waiting for a miracle. This year is different: the best present is the person now with her under the tree.' },
    grammar: { uk: 'Used to для того, що було раніше й більше не так: I used to be alone at Christmas. She used to hate winter.', ru: 'Used to для того, что было раньше и больше не так: I used to be alone at Christmas. She used to hate winter.', en: 'Used to for things that were true before but not now: I used to be alone at Christmas. She used to hate winter.' },
    phrases: [
      { en: 'underneath', m: { uk: 'під, знизу', ru: 'под, снизу', en: 'under' }, ex: 'I found my keys underneath the sofa.' },
      { en: 'to be on my own', m: { uk: 'бути самій / самому', ru: 'быть одной / одному', en: 'be alone' }, ex: 'I’ve lived on my own since I was twenty.' },
      { en: 'the best gift', m: { uk: 'найкращий подарунок', ru: 'лучший подарок', en: 'the nicest present' }, ex: 'Time with you is the best gift.' },
      { en: 'to light up', m: { uk: 'засвітитися, освітити', ru: 'засветиться, осветить', en: 'become bright' }, ex: 'Her face lit up when she saw the puppy.' },
      { en: 'a miracle', m: { uk: 'диво', ru: 'чудо', en: 'something amazing and unexpected' }, ex: 'It was a Christmas miracle!' },
    ],
    talk: ['What is the best gift that isn’t a thing?', 'What did you use to do at New Year when you were little?', 'Do you believe in holiday miracles?'],
  },
  {
    id: 'do-you-want-to-build-a-snowman', artist: 'Kristen Bell (Frozen)', title: 'Do You Want to Build a Snowman?', yt: 'TeQ_TTyLGMs', year: 2013, level: 'A1', age: 'all',
    about: { uk: 'Пісня з мультфільму «Крижане серце». Маленька Анна знову й знову стукає у двері сестри Ельзи й кличе її гратися, а та не виходить. Роки минають, а двері зачинені.', ru: 'Песня из мультфильма «Холодное сердце». Маленькая Анна снова и снова стучит в дверь сестры Эльзы и зовёт её играть, а та не выходит. Годы идут, а дверь закрыта.', en: 'A song from “Frozen”. Little Anna knocks on her sister Elsa’s door again and again and asks her to play, but Elsa never comes out. Years pass and the door stays closed.' },
    grammar: { uk: 'Do you want to + дієслово, щоб запросити: Do you want to play? Do you want to come to my party?', ru: 'Do you want to + глагол, чтобы пригласить: Do you want to play? Do you want to come to my party?', en: 'Do you want to + verb to invite someone: Do you want to play? Do you want to come to my party?' },
    phrases: [
      { en: 'Do you want to…?', m: { uk: 'Хочеш…?', ru: 'Хочешь…?', en: 'a friendly way to invite' }, ex: 'Do you want to watch a cartoon?' },
      { en: 'to knock on the door', m: { uk: 'стукати у двері', ru: 'стучать в дверь', en: 'hit a door lightly to ask to come in' }, ex: 'Someone is knocking on the door!' },
      { en: 'to go away', m: { uk: 'піти геть', ru: 'уйти', en: 'leave' }, ex: 'Go away, I’m busy!' },
      { en: 'to play outside', m: { uk: 'гратися на вулиці', ru: 'играть на улице', en: 'play out of the house' }, ex: 'Can I play outside after lunch?' },
      { en: 'to miss someone', m: { uk: 'сумувати за кимось', ru: 'скучать по кому-то', en: 'feel sad because someone is not with you' }, ex: 'I miss my grandma.' },
    ],
    talk: ['What do you like to do with your brother, sister or friends in winter?', 'What would you say to Elsa?', 'Who do you miss when they are away?'],
  },
];

const d = (en: string, uk: string, ru: string, enm: string, story: [string, string, string], ex: string[], similar?: string[]) => ({ en, m: { uk, ru, en: enm }, story: { uk: story[0], ru: story[1], en: story[2] }, ex, similar });
const intro = { uk: 'Святкова лексика: про подарунки, прикраси, зиму й тепло вдома. Знадобиться в грудні щороку.', ru: 'Праздничная лексика: о подарках, украшениях, зиме и тепле дома. Пригодится в декабре каждый год.', en: 'Holiday words: presents, decorations, winter and feeling cosy at home. Useful every December.' };

export const DEEP_XMAS: Record<string, SongDeep> = {
  'all-i-want-for-christmas': {
    intro,
    phrases: [
      d('to unwrap', 'розгортати (подарунок)', 'разворачивать (подарок)', 'take the paper off a present', ['Wrap: загортати, un-: навпаки.', 'Wrap: заворачивать, un-: наоборот.', 'Wrap means put paper around; un- means the opposite.'], ['The kids unwrapped their presents at 7 a.m.'], ['to open']),
      d('a wish list', 'список бажань', 'список желаний', 'a list of things you want', ['Діти пишуть такий список Санті.', 'Дети пишут такой список Санте.', 'Kids write this list for Santa.'], ['A new phone is at the top of my wish list.'], []),
      d('Christmas Eve', 'Святвечір, 24 грудня', 'Сочельник, 24 декабря', 'the evening before Christmas Day', ['Eve: вечір перед чимось.', 'Eve: вечер перед чем-то.', 'Eve: the evening before something.'], ['We open one present on Christmas Eve.'], ['New Year’s Eve']),
      d('to deck the halls', 'прикрашати дім до свята', 'украшать дом к празднику', 'decorate your home for Christmas', ['Зі старої різдвяної пісні, тепер просто вираз.', 'Из старой рождественской песни, теперь просто выражение.', 'From an old carol, now a common phrase.'], ['It’s December 1st, time to deck the halls!'], []),
      d('to be all I need', 'бути всім, що мені потрібно', 'быть всем, что мне нужно', 'be the only important thing', ['Так кажуть про найважливішу людину.', 'Так говорят о самом важном человеке.', 'People say it about the most important person.'], ['A cup of tea and a good book are all I need.'], []),
    ],
    culture: [
      { uk: 'Пісню 1994 року написали Мерая Кері та Волтер Афанасьєфф. Уперше на перше місце американського чарту вона потрапила аж у грудні 2019-го, через 25 років.', ru: 'Песню 1994 года написали Мэрайя Кэри и Уолтер Афанасьефф. Впервые на первое место американского чарта она попала только в декабре 2019-го, через 25 лет.', en: 'Mariah Carey and Walter Afanasieff wrote the song in 1994. It first reached number one in the USA only in December 2019, 25 years later.' },
      { uk: 'Щороку 1 листопада в мережі з’являється жарт «It’s time!»: Мерая «розморожується» і повертається разом із піснею.', ru: 'Каждый год 1 ноября в сети появляется шутка «It’s time!»: Мэрайя «размораживается» и возвращается вместе с песней.', en: 'Every year on November 1 the internet jokes “It’s time!”: Mariah “defrosts” and comes back with the song.' },
    ],
  },
  'last-christmas': {
    intro,
    phrases: [
      d('to give your heart to someone', 'віддати комусь серце', 'отдать кому-то сердце', 'fall in love with someone', ['Серце в англійській теж символ кохання.', 'Сердце в английском тоже символ любви.', 'The heart is a symbol of love in English too.'], ['She gave her heart to a boy from the ski club.'], []),
      d('to move on', 'жити далі, відпустити', 'жить дальше, отпустить', 'stop being sad about the past', ['Move: рухатися. Move on: іти далі.', 'Move: двигаться. Move on: идти дальше.', 'Move: go. Move on: go forward.'], ['It’s time to move on and forget him.'], ['to get over']),
      d('to get over someone', 'забути когось, оговтатися', 'забыть кого-то, прийти в себя', 'stop loving or missing someone', ['Over: через. Ти «переступаєш» через почуття.', 'Over: через. Ты «перешагиваешь» через чувства.', 'Over: across. You step over the feelings.'], ['It took me months to get over her.'], ['to move on']),
      d('a lover', 'кохана людина', 'возлюбленный, любимый человек', 'a person you love romantically', ['Звучить поетично, у розмові частіше кажуть partner.', 'Звучит поэтично, в разговоре чаще говорят partner.', 'Sounds poetic; in conversation people often say partner.'], ['The film is about two lovers in Paris.'], []),
      d('to be wiser', 'бути розумнішим, мудрішим', 'быть умнее, мудрее', 'learn from mistakes', ['Wise: мудрий; wiser: мудріший.', 'Wise: мудрый; wiser: мудрее.', 'Wise; wiser means more wise.'], ['I made a mistake, but now I’m wiser.'], []),
    ],
    culture: [
      { uk: 'Джордж Майкл сам написав, спродюсував пісню і зіграв на всіх інструментах. Кліп знімали в Швейцарських Альпах, у Саас-Фе.', ru: 'Джордж Майкл сам написал, спродюсировал песню и сыграл на всех инструментах. Клип снимали в Швейцарских Альпах, в Саас-Фе.', en: 'George Michael wrote and produced the song himself and played every instrument. The video was filmed in the Swiss Alps, in Saas-Fee.' },
      { uk: 'Гроші від першого видання синглу пішли на допомогу голодуючим в Ефіопії. Перше місце у Британії пісня вперше взяла 1 січня 2021 року, через 36 років.', ru: 'Деньги от первого издания сингла пошли на помощь голодающим в Эфиопии. Первое место в Британии песня впервые заняла 1 января 2021 года, через 36 лет.', en: 'Money from the first release went to help people in Ethiopia. The song first reached number one in the UK on 1 January 2021, 36 years later.' },
    ],
  },
  'santa-tell-me': {
    intro,
    phrases: [
      d('to be honest', 'чесно кажучи', 'честно говоря', 'to say the truth', ['Часто на початку речення.', 'Часто в начале предложения.', 'Often at the start of a sentence.'], ['To be honest, I don’t like snow.'], ['honestly']),
      d('to play games with someone', 'грати з кимось (у стосунках)', 'играть с кем-то (в отношениях)', 'not be serious with someone’s feelings', ['Не про настільні ігри, а про нечесну поведінку.', 'Не про настольные игры, а про нечестное поведение.', 'Not about board games but about unfair behaviour.'], ['Stop playing games and tell me the truth.'], []),
      d('to waste time', 'гаяти час', 'тратить время зря', 'use time badly', ['Waste: марнувати.', 'Waste: тратить впустую.', 'Waste: use badly.'], ['Don’t waste time on people who don’t care.'], []),
      d('Santa Claus', 'Санта-Клаус', 'Санта-Клаус', 'Father Christmas', ['У Британії його часто звуть Father Christmas.', 'В Британии его часто зовут Father Christmas.', 'In the UK he is often called Father Christmas.'], ['Santa Claus brings presents on Christmas night.'], []),
      d('to be for real', 'бути справжнім, серйозним', 'быть настоящим, всерьёз', 'be genuine, not pretending', ['Розмовний вираз: Are you for real? означає «Ти серйозно?»', 'Разговорное выражение: Are you for real? значит «Ты серьёзно?»', 'Informal: Are you for real? means Are you serious?'], ['Is his love for real?'], []),
    ],
    culture: [
      { uk: 'Пісня вийшла у 2014 році. Кліп знято як домашнє відео з різдвяної вечірки з друзями.', ru: 'Песня вышла в 2014 году. Клип снят как домашнее видео с рождественской вечеринки с друзьями.', en: 'The song came out in 2014. The video looks like a home video from a Christmas party with friends.' },
      { uk: 'Тепер вона щороку повертається в чарти разом з іншими новорічними хітами.', ru: 'Теперь она каждый год возвращается в чарты вместе с другими новогодними хитами.', en: 'Now it comes back to the charts every year with other holiday hits.' },
    ],
  },
  'rockin-around-the-christmas-tree': {
    intro,
    phrases: [
      d('to have a ball', 'чудово провести час', 'отлично провести время', 'have a lot of fun', ['Ball тут не м’яч, а бал. Розважатися, як на балу.', 'Ball здесь не мяч, а бал. Веселиться, как на балу.', 'Ball here is a dance party, not a toy.'], ['We had a ball at the school disco!'], ['to have a blast']),
      d('festive', 'святковий', 'праздничный', 'happy and holiday-like', ['Від fest, свято.', 'От fest, праздник.', 'From fest, a celebration.'], ['The house looks very festive.'], []),
      d('a carol', 'колядка, різдвяна пісня', 'колядка, рождественская песня', 'a traditional Christmas song', ['Carolers ходять від дому до дому й співають.', 'Carolers ходят от дома к дому и поют.', 'Carolers go from house to house singing.'], ['We sang carols for our neighbours.'], []),
      d('a mannequin', 'манекен', 'манекен', 'a model of a person in a shop', ['Згадка про сцену з «Сам удома».', 'Отсылка к сцене из «Один дома».', 'A nod to the Home Alone scene.'], ['The shop changed clothes on the mannequins.'], []),
      d('to make merry', 'веселитися, святкувати', 'веселиться, праздновать', 'celebrate with joy', ['Від Merry Christmas.', 'От Merry Christmas.', 'From Merry Christmas.'], ['Let’s eat, drink and make merry!'], []),
    ],
    culture: [
      { uk: 'Бренда Лі записала пісню в 1958 році, коли їй було 13. У грудні 2023-го пісня вперше стала першою в американському чарті, а Бренда Лі в 78 років стала найстаршою виконавицею на вершині.', ru: 'Бренда Ли записала песню в 1958 году, когда ей было 13. В декабре 2023-го песня впервые стала первой в американском чарте, а Бренда Ли в 78 лет стала самой старшей исполнительницей на вершине.', en: 'Brenda Lee recorded the song in 1958 at the age of 13. In December 2023 it reached number one in the USA for the first time, making Brenda Lee, aged 78, the oldest artist at the top.' },
      { uk: 'Пісню написав Джонні Маркс, автор і «Rudolph the Red-Nosed Reindeer». Вона звучить у фільмі «Сам удома», коли Кевін влаштовує «вечірку» з манекенами.', ru: 'Песню написал Джонни Маркс, автор и «Rudolph the Red-Nosed Reindeer». Она звучит в фильме «Один дома», когда Кевин устраивает «вечеринку» с манекенами.', en: 'It was written by Johnny Marks, who also wrote “Rudolph the Red-Nosed Reindeer”. It plays in “Home Alone” when Kevin throws a “party” with mannequins.' },
    ],
  },
  'mistletoe': {
    intro,
    phrases: [
      d('to hang', 'вішати', 'вешать', 'put something up so it doesn’t touch the floor', ['Hang, hung, hung.', 'Hang, hung, hung.', 'Hang, hung, hung.'], ['We hang lights on the balcony.'], []),
      d('to steal a kiss', 'потайки поцілувати', 'украдкой поцеловать', 'kiss someone quickly and unexpectedly', ['Буквально «вкрасти поцілунок».', 'Буквально «украсть поцелуй».', 'Literally “steal” a kiss.'], ['He stole a kiss at midnight.'], []),
      d('cosy', 'затишний', 'уютный', 'warm and comfortable', ['У США пишуть cozy.', 'В США пишут cozy.', 'American spelling: cozy.'], ['Our kitchen is so cosy in winter.'], ['snug']),
      d('a fireplace', 'камін', 'камин', 'a place in a wall for a fire', ['Туди Санта спускається через димар.', 'Туда Санта спускается через дымоход.', 'Santa comes down the chimney into it.'], ['Stockings hang above the fireplace.'], []),
      d('just you and me', 'тільки ти і я', 'только ты и я', 'the two of us alone', ['Романтичний вираз з пісень.', 'Романтичное выражение из песен.', 'A romantic phrase from songs.'], ['No phones tonight, just you and me.'], []),
    ],
    culture: [
      { uk: 'Пісня вийшла у 2011 році на альбомі «Under the Mistletoe».', ru: 'Песня вышла в 2011 году на альбоме «Under the Mistletoe».', en: 'The song came out in 2011 on the album “Under the Mistletoe”.' },
      { uk: 'Традиція: якщо двоє опинилися під гілкою омели, вони мають поцілуватися. Вона прийшла з Британії.', ru: 'Традиция: если двое оказались под веткой омелы, они должны поцеловаться. Она пришла из Британии.', en: 'The tradition: if two people stand under mistletoe, they should kiss. It comes from Britain.' },
    ],
  },
  'snowman-sia': {
    intro,
    phrases: [
      d('to hold someone tight', 'міцно обійняти', 'крепко обнять', 'hug someone strongly', ['Tight: щільно, міцно.', 'Tight: плотно, крепко.', 'Tight: close and strong.'], ['Hold my hand tight, it’s slippery.'], []),
      d('a snow globe', 'снігова куля (сувенір)', 'снежный шар (сувенир)', 'a glass ball with a tiny winter scene inside', ['Трусиш, і всередині йде «сніг».', 'Трясёшь, и внутри идёт «снег».', 'You shake it and it “snows” inside.'], ['I got a snow globe from London.'], []),
      d('to stay together', 'залишатися разом', 'оставаться вместе', 'not separate', ['Stay: лишатися.', 'Stay: оставаться.', 'Stay: not leave.'], ['Let’s stay together in the crowd.'], []),
      d('frosty', 'морозний', 'морозный', 'very cold with ice on things', ['Frost: іній, мороз.', 'Frost: иней, мороз.', 'Frost: thin ice on things.'], ['It was a frosty morning.'], []),
      d('to be there for someone', 'бути поруч і підтримувати', 'быть рядом и поддерживать', 'support someone', ['Не про місце, а про підтримку.', 'Не про место, а про поддержку.', 'Not a place, it’s about support.'], ['My sister is always there for me.'], []),
    ],
    culture: [
      { uk: 'Пісня вийшла у 2017 році на святковому альбомі Сії «Everyday Is Christmas».', ru: 'Песня вышла в 2017 году на праздничном альбоме Сии «Everyday Is Christmas».', en: 'The song came out in 2017 on Sia’s holiday album “Everyday Is Christmas”.' },
      { uk: 'Через кілька років після виходу вона стала вірусною в TikTok, особливо в прискореній версії.', ru: 'Через несколько лет после выхода она стала вирусной в TikTok, особенно в ускоренной версии.', en: 'A few years later it went viral on TikTok, especially the sped-up version.' },
    ],
  },
  'its-beginning-to-look-a-lot-like-christmas': {
    intro,
    phrases: [
      d('the holiday season', 'святковий сезон', 'праздничный сезон', 'the time from late November to New Year', ['В Америці охоплює й День подяки.', 'В Америке включает и День благодарения.', 'In the USA it includes Thanksgiving.'], ['Shops are busy during the holiday season.'], []),
      d('to glisten', 'виблискувати', 'блестеть, сверкать', 'shine, like wet or icy things', ['Поетичне слово про сніг і вогні.', 'Поэтичное слово о снеге и огнях.', 'A poetic word for snow and lights.'], ['The snow glistened in the sun.'], ['to sparkle']),
      d('five-and-ten', 'дешевий магазин (у старій Америці)', 'дешёвый магазин (в старой Америке)', 'an old American store with cheap things', ['Колись усе там коштувало 5 або 10 центів.', 'Когда-то всё там стоило 5 или 10 центов.', 'Once everything there cost 5 or 10 cents.'], ['Grandpa bought toys at the five-and-ten.'], []),
      d('everywhere you go', 'куди не підеш', 'куда ни пойдёшь', 'in every place', ['Підсилює думку «скрізь».', 'Усиливает мысль «везде».', 'Makes “everywhere” stronger.'], ['Everywhere you go there are lights.'], []),
      d('a holly wreath', 'вінок з гостролисту', 'венок из остролиста', 'a round Christmas decoration for a door', ['Holly: рослина з червоними ягодами.', 'Holly: растение с красными ягодами.', 'Holly: a plant with red berries.'], ['We hung a holly wreath on the door.'], []),
    ],
    culture: [
      { uk: 'Пісню написав Мередіт Вілсон у 1951 році. Версія Майкла Бубле вийшла в 2011-му на альбомі «Christmas».', ru: 'Песню написал Мередит Уилсон в 1951 году. Версия Майкла Бублé вышла в 2011-м на альбоме «Christmas».', en: 'Meredith Willson wrote the song in 1951. Michael Bublé’s version came out in 2011 on the album “Christmas”.' },
      { uk: 'У мережі жартують, що в грудні Майкл Бубле «розморожується» разом з Мераєю Кері.', ru: 'В сети шутят, что в декабре Майкл Бублé «размораживается» вместе с Мэрайей Кэри.', en: 'People joke online that in December Michael Bublé “defrosts” together with Mariah Carey.' },
    ],
  },
  'underneath-the-tree': {
    intro,
    phrases: [
      d('to be alone', 'бути на самоті', 'быть в одиночестве', 'without other people', ['Alone: сам; lonely: самотній і сумний.', 'Alone: один; lonely: одинокий и грустный.', 'Alone: without people; lonely: sad about it.'], ['I like being alone sometimes.'], ['lonely']),
      d('to look forward to', 'чекати з нетерпінням', 'ждать с нетерпением', 'be happy about something in the future', ['Після to дієслово з -ing: looking forward to seeing you.', 'После to глагол с -ing: looking forward to seeing you.', 'After to use -ing: looking forward to seeing you.'], ['I’m looking forward to the holidays.'], []),
      d('a present', 'подарунок', 'подарок', 'a gift', ['Present: і «подарунок», і «теперішній час».', 'Present: и «подарок», и «настоящее время».', 'Present means a gift and also “now”.'], ['I wrapped all the presents last night.'], ['a gift']),
      d('to wrap', 'загортати', 'заворачивать', 'cover a present with paper', ['Wrapping paper: подарунковий папір.', 'Wrapping paper: подарочная бумага.', 'Wrapping paper: paper for presents.'], ['Can you help me wrap this box?'], []),
      d('a wall of sound', 'стіна звуку', 'стена звука', 'a big, rich music style from the 1960s', ['Так називають густе звучання з багатьма інструментами.', 'Так называют плотное звучание со множеством инструментов.', 'A rich sound with many instruments.'], ['The song has a real wall of sound.'], []),
    ],
    culture: [
      { uk: 'Пісня вийшла у 2013 році на святковому альбомі Келлі Кларксон «Wrapped in Red». Вона написала її разом із продюсером Грегом Керстіном.', ru: 'Песня вышла в 2013 году на праздничном альбоме Келли Кларксон «Wrapped in Red». Она написала её вместе с продюсером Грегом Керстином.', en: 'The song came out in 2013 on Kelly Clarkson’s holiday album “Wrapped in Red”. She wrote it with producer Greg Kurstin.' },
      { uk: 'Звучання спеціально зробили як у різдвяних хітів 1960-х: дзвіночки, скрипки, саксофон.', ru: 'Звучание специально сделали как у рождественских хитов 1960-х: колокольчики, скрипки, саксофон.', en: 'The sound copies 1960s Christmas hits on purpose: bells, strings, saxophone.' },
    ],
  },
  'do-you-want-to-build-a-snowman': {
    intro,
    phrases: [
      d('to come out', 'вийти (з кімнати)', 'выйти (из комнаты)', 'leave a room or house', ['Come: іти сюди, out: назовні.', 'Come: идти сюда, out: наружу.', 'Come here + out.'], ['Come out and play with us!'], []),
      d('to shut someone out', 'зачинитися від когось', 'закрыться от кого-то', 'not let someone in', ['Shut: зачинити.', 'Shut: закрыть.', 'Shut: close.'], ['Don’t shut me out, talk to me.'], []),
      d('to ride a bike', 'кататися на велосипеді', 'кататься на велосипеде', 'move on a bicycle', ['Ride: їхати верхи чи на велосипеді.', 'Ride: ехать верхом или на велосипеде.', 'Ride: travel on a bike or a horse.'], ['I learned to ride a bike at five.'], []),
      d('lonely', 'самотній', 'одинокий', 'sad because you are alone', ['Не плутай з alone (просто сам).', 'Не путай с alone (просто один).', 'Not the same as alone.'], ['The old dog looked lonely.'], []),
      d('a sister', 'сестра', 'сестра', 'a girl with the same parents', ['Big sister: старша, little sister: молодша.', 'Big sister: старшая, little sister: младшая.', 'Big sister is older, little sister is younger.'], ['My big sister helps me with English.'], []),
    ],
    culture: [
      { uk: 'Пісню для «Крижаного серця» (2013) написали Крістен Андерсон-Лопес і Роберт Лопес. Дорослу Анну озвучує Крістен Белл.', ru: 'Песню для «Холодного сердца» (2013) написали Кристен Андерсон-Лопес и Роберт Лопес. Взрослую Анну озвучивает Кристен Белл.', en: 'Kristen Anderson-Lopez and Robert Lopez wrote the song for “Frozen” (2013). Adult Anna is voiced by Kristen Bell.' },
      { uk: 'Маленьку Анну в пісні співає донька авторів Кеті Лопес.', ru: 'Маленькую Анну в песне поёт дочь авторов Кэти Лопес.', en: 'Little Anna is sung by the writers’ daughter, Katie Lopez.' },
    ],
  },
};

export const MEANING_XMAS: Record<string, SongMeaning> = {
  'all-i-want-for-christmas': {
    story: [
      { uk: 'Героїня перелічує все, без чого зазвичай немає Різдва: сніг, ялинку, подарунки, панчохи над каміном. І щоразу відмахується: це мені не потрібно.', ru: 'Героиня перечисляет всё, без чего обычно нет Рождества: снег, ёлку, подарки, носки над камином. И каждый раз отмахивается: это мне не нужно.', en: 'She lists everything Christmas usually needs: snow, a tree, presents, stockings by the fire. Each time she waves it away: I don’t need that.' },
      { uk: 'Головна думка: свято робить не обстановка, а людина поруч. Без неї найкрасивіше Різдво порожнє.', ru: 'Главная мысль: праздник делает не обстановка, а человек рядом. Без него самое красивое Рождество пустое.', en: 'The main idea: it’s not the decorations that make the holiday, it’s the person next to you. Without them, the prettiest Christmas feels empty.' },
      { uk: 'Ритм прискорюється, ніби серце б’ється швидше від радості. Тому пісня звучить як щастя, навіть якщо слухаєш її в листопаді.', ru: 'Ритм ускоряется, будто сердце бьётся быстрее от радости. Поэтому песня звучит как счастье, даже если слушаешь её в ноябре.', en: 'The tempo speeds up, like a heart beating faster with joy. That’s why the song sounds like happiness even in November.' },
    ],
    codes: [
      { en: 'the stockings and the tree', m: { uk: 'усі звичні символи свята, які важать менше за людину', ru: 'все привычные символы праздника, которые значат меньше человека', en: 'all the usual symbols, which matter less than a person' } },
      { en: 'Santa Claus', m: { uk: 'їй навіть не потрібен Санта: бажання вона загадує не йому', ru: 'ей даже не нужен Санта: желание она загадывает не ему', en: 'she doesn’t even need Santa: her wish isn’t for him' } },
      { en: 'the bells', m: { uk: 'дзвіночки на початку: сигнал, що свято почалося', ru: 'колокольчики в начале: сигнал, что праздник начался', en: 'the bells at the start: a signal that the holiday has begun' } },
    ],
  },
  'last-christmas': {
    story: [
      { uk: 'Рік тому герой закохався саме на Різдво, а вже наступного дня його покинули. Тепер, коли знову грудень, він бачить цю людину і згадує, як було боляче.', ru: 'Год назад герой влюбился как раз на Рождество, а уже на следующий день его бросили. Теперь, когда снова декабрь, он видит этого человека и вспоминает, как было больно.', en: 'A year ago he fell in love at Christmas, and the very next day he was left. Now it’s December again, he sees that person and remembers the pain.' },
      { uk: 'Він обіцяє собі: цього року віддам серце тому, хто справді цінуватиме. Це пісня про вміння вчитися на помилках.', ru: 'Он обещает себе: в этом году отдам сердце тому, кто правда будет ценить. Это песня об умении учиться на ошибках.', en: 'He promises himself: this year I’ll give my heart to someone who really cares. It’s a song about learning from mistakes.' },
      { uk: 'Контраст робить пісню вічною: музика святкова й легка, а слова сумні. Так буває і в житті: навколо свято, а всередині ще болить.', ru: 'Контраст делает песню вечной: музыка праздничная и лёгкая, а слова грустные. Так бывает и в жизни: вокруг праздник, а внутри ещё болит.', en: 'The contrast makes it timeless: the music is light and festive, the words are sad. Life is like that too: a party all around, and it still hurts inside.' },
    ],
    codes: [
      { en: 'the heart', m: { uk: 'кохання, яке віддали не тій людині', ru: 'любовь, отданная не тому человеку', en: 'love given to the wrong person' } },
      { en: 'the snowy mountains in the video', m: { uk: 'красива обгортка для сумної історії', ru: 'красивая обёртка для грустной истории', en: 'a pretty wrapping for a sad story' } },
      { en: 'this year', m: { uk: 'надія почати заново', ru: 'надежда начать заново', en: 'hope to start again' } },
    ],
  },
  'santa-tell-me': {
    story: [
      { uk: 'Героїня закохується, але боїться: торік її вже обдурили. Тож вона просить у Санти не подарунок, а правду: ця людина справжня чи знову піде?', ru: 'Героиня влюбляется, но боится: в прошлом году её уже обманули. Поэтому она просит у Санты не подарок, а правду: этот человек настоящий или снова уйдёт?', en: 'She is falling in love but she is scared: last year someone fooled her. So she asks Santa for the truth, not a present: is this person real, or will they leave again?' },
      { uk: 'Це пісня про обережність у коханні. Хочеться вірити, але серце пам’ятає біль.', ru: 'Это песня об осторожности в любви. Хочется верить, но сердце помнит боль.', en: 'It’s a song about being careful in love. You want to believe, but your heart remembers the pain.' },
      { uk: 'Цікаво, що відповідає на «Last Christmas»: там герой після болю обіцяє бути розумнішим, а тут героїня заздалегідь питає, щоб не помилитися.', ru: 'Интересно, что она будто отвечает на «Last Christmas»: там герой после боли обещает быть умнее, а здесь героиня заранее спрашивает, чтобы не ошибиться.', en: 'It almost answers “Last Christmas”: there he promises to be wiser after the pain; here she asks in advance so she doesn’t make a mistake.' },
    ],
    codes: [
      { en: 'Santa', m: { uk: 'той, хто знає, хто чемний, а хто ні; тож знає і правду про кохання', ru: 'тот, кто знает, кто хороший, а кто нет; значит, знает и правду о любви', en: 'he knows who’s nice and who’s naughty, so he knows the truth about love too' } },
      { en: 'next year', m: { uk: 'перевірка: справжнє кохання залишиться і через рік', ru: 'проверка: настоящая любовь останется и через год', en: 'the test: real love will still be there in a year' } },
      { en: 'the home video', m: { uk: 'щире, звичайне свято без глянцю', ru: 'искренний, обычный праздник без глянца', en: 'a real, simple holiday with no gloss' } },
    ],
  },
  'rockin-around-the-christmas-tree': {
    story: [
      { uk: 'Пісня запрошує на вечірку біля ялинки. Але свято тут не урочисте, а живе: люди танцюють, жартують, співають «по-новому».', ru: 'Песня приглашает на вечеринку у ёлки. Но праздник здесь не торжественный, а живой: люди танцуют, шутят, поют «по-новому».', en: 'The song invites you to a party by the tree. The holiday here isn’t formal, it’s alive: people dance, joke and sing “in a new old-fashioned way”.' },
      { uk: 'У 1958 році рок-н-рол був новою, «бунтарською» музикою. Різдвяна пісня в такому ритмі звучала як свято для молоді.', ru: 'В 1958 году рок-н-ролл был новой, «бунтарской» музыкой. Рождественская песня в таком ритме звучала как праздник для молодёжи.', en: 'In 1958 rock and roll was new, “rebel” music. A Christmas song with that beat felt like a holiday for young people.' },
      { uk: 'Головна думка: традиції можна святкувати весело й по-своєму, головне разом.', ru: 'Главная мысль: традиции можно праздновать весело и по-своему, главное вместе.', en: 'The main idea: you can celebrate traditions in your own fun way, as long as you’re together.' },
    ],
    codes: [
      { en: 'rockin’', m: { uk: 'нова музика в старому святі', ru: 'новая музыка в старом празднике', en: 'new music in an old holiday' } },
      { en: 'the Christmas tree', m: { uk: 'центр вечірки, навколо якого збираються всі', ru: 'центр вечеринки, вокруг которого собираются все', en: 'the centre of the party where everyone gathers' } },
      { en: 'Home Alone', m: { uk: 'завдяки фільму пісню знають нові покоління', ru: 'благодаря фильму песню знают новые поколения', en: 'thanks to the film, new generations know the song' } },
    ],
  },
  'mistletoe': {
    story: [
      { uk: 'Довкола свято: друзі, вогні, сніг. Але герой хоче не галасливої вечірки, а тихої миті з дівчиною, яка йому подобається.', ru: 'Вокруг праздник: друзья, огни, снег. Но герой хочет не шумной вечеринки, а тихого момента с девушкой, которая ему нравится.', en: 'There’s a party all around: friends, lights, snow. But he doesn’t want the noise, he wants a quiet moment with the girl he likes.' },
      { uk: 'Омела тут як привід: традиція дозволяє зробити крок, на який інакше важко наважитися.', ru: 'Омела здесь как повод: традиция позволяет сделать шаг, на который иначе трудно решиться.', en: 'The mistletoe is an excuse: the tradition lets him take a step that is otherwise hard to take.' },
      { uk: 'Пісня про першу закоханість: трохи сором’язливу, теплу й просту.', ru: 'Песня о первой влюблённости: немного стеснительной, тёплой и простой.', en: 'It’s a song about a first crush: a little shy, warm and simple.' },
    ],
    codes: [
      { en: 'mistletoe', m: { uk: 'чарівний дозвіл на поцілунок', ru: 'волшебное разрешение на поцелуй', en: 'a magic permission to kiss' } },
      { en: 'the snow outside', m: { uk: 'холод надворі, тепло всередині', ru: 'холод снаружи, тепло внутри', en: 'cold outside, warmth inside' } },
      { en: 'the crowd', m: { uk: 'усі святкують, а йому потрібна лише одна людина', ru: 'все празднуют, а ему нужен только один человек', en: 'everyone is celebrating, but he needs just one person' } },
    ],
  },
  'snowman-sia': {
    story: [
      { uk: 'Героїня розмовляє зі сніговиком, як з коханим: не плач, бо розтанеш; ходімо туди, де холодно, щоб ти залишився зі мною.', ru: 'Героиня говорит со снеговиком, как с любимым: не плачь, а то растаешь; пойдём туда, где холодно, чтобы ты остался со мной.', en: 'She talks to a snowman like to a loved one: don’t cry or you’ll melt; let’s go somewhere cold so you can stay with me.' },
      { uk: 'Сніговик тут символ чогось крихкого: почуттів, людини, яку легко втратити. Вона готова змінити все, аби його зберегти.', ru: 'Снеговик здесь символ чего-то хрупкого: чувств, человека, которого легко потерять. Она готова изменить всё, чтобы его сохранить.', en: 'The snowman is a symbol of something fragile: feelings, a person you could easily lose. She’s ready to change everything to keep him.' },
      { uk: 'Пісня звучить як колискова. Тому її люблять і діти, і дорослі, а в TikTok її співали тисячі людей.', ru: 'Песня звучит как колыбельная. Поэтому её любят и дети, и взрослые, а в TikTok её пели тысячи людей.', en: 'It sounds like a lullaby. That’s why both kids and adults love it, and thousands sang it on TikTok.' },
    ],
    codes: [
      { en: 'the snowman', m: { uk: 'крихке кохання, яке треба берегти', ru: 'хрупкая любовь, которую надо беречь', en: 'fragile love that needs care' } },
      { en: 'melting', m: { uk: 'страх втратити', ru: 'страх потерять', en: 'the fear of losing someone' } },
      { en: 'the cold', m: { uk: 'тут холод не страшний, а рятівний', ru: 'здесь холод не страшный, а спасительный', en: 'here the cold isn’t scary, it keeps him safe' } },
    ],
  },
  'its-beginning-to-look-a-lot-like-christmas': {
    story: [
      { uk: 'Це пісня-прогулянка містом за кілька тижнів до свята: прикрашені вулиці, ялинки в готелях, іграшки у вітринах.', ru: 'Это песня-прогулка по городу за несколько недель до праздника: украшенные улицы, ёлки в отелях, игрушки в витринах.', en: 'It’s a walk around town a few weeks before the holiday: decorated streets, trees in hotels, toys in shop windows.' },
      { uk: 'Свята ще немає, але передчуття вже всюди. Пісня нагадує: очікування теж частина радості.', ru: 'Праздника ещё нет, но предвкушение уже везде. Песня напоминает: ожидание тоже часть радости.', en: 'The holiday isn’t here yet, but you can feel it everywhere. The song reminds you that waiting is part of the joy.' },
      { uk: 'Є куплет про дітей, які мріють про подарунки, а мама й тато чекають, коли знову почнеться школа: жарт, який розуміє кожна сім’я.', ru: 'Есть куплет о детях, которые мечтают о подарках, а мама и папа ждут, когда снова начнётся школа: шутка, которую понимает каждая семья.', en: 'One verse is about kids dreaming of presents while Mum and Dad wait for school to start again: a joke every family gets.' },
    ],
    codes: [
      { en: 'the shop windows', m: { uk: 'місто саме розповідає, що скоро свято', ru: 'город сам рассказывает, что скоро праздник', en: 'the city itself says the holiday is coming' } },
      { en: 'beginning', m: { uk: 'процес: свято не настає раптом, воно росте', ru: 'процесс: праздник не наступает вдруг, он растёт', en: 'a process: the holiday grows, it doesn’t arrive suddenly' } },
      { en: 'the candy canes', m: { uk: 'маленькі солодкі ознаки зими', ru: 'маленькие сладкие приметы зимы', en: 'small sweet signs of winter' } },
    ],
  },
  'underneath-the-tree': {
    story: [
      { uk: 'Героїня розповідає: кілька років Різдво було сумним, вона святкувала сама й перестала вірити в диво.', ru: 'Героиня рассказывает: несколько лет Рождество было грустным, она праздновала одна и перестала верить в чудо.', en: 'She says that for a few years Christmas was sad: she celebrated alone and stopped believing in miracles.' },
      { uk: 'Цього року з’явилася людина, і все змінилося. Найкращий подарунок під ялинкою не в коробці, це сама ця людина.', ru: 'В этом году появился человек, и всё изменилось. Лучший подарок под ёлкой не в коробке, это сам этот человек.', en: 'This year someone came along and everything changed. The best present under the tree isn’t in a box, it’s that person.' },
      { uk: 'Пісня про надію: навіть після самотніх свят щастя може повернутися.', ru: 'Песня о надежде: даже после одиноких праздников счастье может вернуться.', en: 'It’s a song about hope: even after lonely holidays, happiness can come back.' },
    ],
    codes: [
      { en: 'underneath the tree', m: { uk: 'місце для найдорожчого подарунка', ru: 'место для самого дорогого подарка', en: 'the place for the most precious gift' } },
      { en: 'the lonely years', m: { uk: 'минуле, яке робить теперішнє щастя ціннішим', ru: 'прошлое, которое делает нынешнее счастье ценнее', en: 'the past that makes today’s happiness worth more' } },
      { en: 'the 1960s sound', m: { uk: 'відчуття класичного, «справжнього» Різдва', ru: 'ощущение классического, «настоящего» Рождества', en: 'the feeling of a classic, “real” Christmas' } },
    ],
  },
  'do-you-want-to-build-a-snowman': {
    story: [
      { uk: 'Маленька Анна не розуміє, чому сестра раптом зачинилася в кімнаті. Вона кличе її ліпити сніговика, кататися, гратися, але двері мовчать.', ru: 'Маленькая Анна не понимает, почему сестра вдруг закрылась в комнате. Она зовёт её лепить снеговика, кататься, играть, но дверь молчит.', en: 'Little Anna doesn’t understand why her sister suddenly locked herself in her room. She asks her to build a snowman, ride bikes, play, but the door stays silent.' },
      { uk: 'Ельза ховається, бо боїться своєї сили й того, що може зашкодити сестрі. Обидві сумують, але не можуть про це сказати.', ru: 'Эльза прячется, потому что боится своей силы и того, что может навредить сестре. Обе скучают, но не могут об этом сказать.', en: 'Elsa hides because she’s scared of her powers and of hurting her sister. Both are sad, but they can’t talk about it.' },
      { uk: 'За кілька хвилин пісні минають роки: Анна росте, а питання те саме. Це пісня про те, як важливо говорити й не зачинятися від близьких.', ru: 'За несколько минут песни проходят годы: Анна растёт, а вопрос тот же. Это песня о том, как важно говорить и не закрываться от близких.', en: 'In a few minutes years go by: Anna grows up, but her question stays the same. It’s a song about how important it is to talk and not shut out the people you love.' },
    ],
    codes: [
      { en: 'the door', m: { uk: 'стіна між сестрами', ru: 'стена между сёстрами', en: 'the wall between the sisters' } },
      { en: 'the snowman', m: { uk: 'спогад про щасливе дитинство разом', ru: 'воспоминание о счастливом детстве вместе', en: 'a memory of a happy childhood together' } },
      { en: 'knock knock', m: { uk: 'спроба знову достукатися до людини', ru: 'попытка снова достучаться до человека', en: 'trying to reach someone again' } },
    ],
  },
};
