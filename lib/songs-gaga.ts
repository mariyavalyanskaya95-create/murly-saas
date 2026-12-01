// Lady Gaga: 8 нових пісень + «Повний сенс пісні» для всіх її пісень на сайті.
// Тексти пісень НЕ публікуємо: тільки власний переказ змісту, образи, вирази і приклади.
import type { Song } from './songs';
import type { SongDeep } from './songs-deep';

type L = { uk: string; ru: string; en: string };
export type SongMeaning = { story: L[]; codes: { en: string; m: L }[] };

export const SONGS_GAGA: Song[] = [
  {
    id: 'bad-romance', artist: 'Lady Gaga', title: 'Bad Romance', yt: 'qrO4YZeyl0I', year: 2009, level: 'B1', age: 'teens',
    about: { uk: 'Пісня про любов, яка тобі шкодить, але від якої неможливо відмовитися. Героїня свідомо обирає «погану» історію кохання, бо хоче всього: і світлого, і темного в людині. Кліп дуже театральний і дорослий, радимо 14+.', ru: 'Песня о любви, которая тебе вредит, но от которой невозможно отказаться. Героиня сознательно выбирает «плохую» историю любви, потому что хочет всего: и светлого, и тёмного в человеке. Клип очень театральный и взрослый, советуем 14+.', en: 'A song about a love that is bad for you, but you cannot give it up. The singer chooses a “bad” romance on purpose because she wants everything: the light side and the dark side of a person. The video is very theatrical and adult, we recommend 14+.' },
    grammar: { uk: 'Want + об’єкт + to do: I want you to stay. She wants him to call. Не кажемо I want that you stay.', ru: 'Want + объект + to do: I want you to stay. She wants him to call. Не говорим I want that you stay.', en: 'Want + object + to do: I want you to stay. She wants him to call. We don’t say I want that you stay.' },
    phrases: [
      { en: 'a bad romance', m: { uk: 'стосунки, які шкодять, але затягують', ru: 'отношения, которые вредят, но затягивают', en: 'a relationship that is bad for you but hard to leave' }, ex: 'Everyone told her it was a bad romance, but she didn’t listen.' },
      { en: 'to be caught in', m: { uk: 'застрягнути, потрапити в пастку', ru: 'застрять, попасть в ловушку', en: 'be trapped in a situation' }, ex: 'We were caught in the rain without umbrellas.' },
      { en: 'the dark side', m: { uk: 'темний бік (людини, характеру)', ru: 'тёмная сторона (человека, характера)', en: 'the bad or hidden part of someone' }, ex: 'Everybody has a dark side, even nice people.' },
      { en: 'to be obsessed with', m: { uk: 'бути одержимим, думати тільки про це', ru: 'быть одержимым, думать только об этом', en: 'think about something all the time' }, ex: 'My brother is obsessed with football cards.' },
      { en: 'revenge', m: { uk: 'помста', ru: 'месть', en: 'hurting someone because they hurt you' }, ex: 'The film is a story of love and revenge.' },
    ],
    talk: ['Why do people sometimes stay in relationships that are bad for them?', 'Do you like theatrical music videos or simple ones?', 'Which film or song is your guilty pleasure?'],
  },
  {
    id: 'poker-face', artist: 'Lady Gaga', title: 'Poker Face', yt: 'bESGLojNYSo', year: 2008, level: 'B1', age: 'teens',
    about: { uk: 'Пісня побудована на образі покеру: героїня грає в стосунках, як за картковим столом, і ніхто не може прочитати по її обличчю, що вона насправді відчуває. Головна ідея: вміння приховувати емоції як зброя.', ru: 'Песня построена на образе покера: героиня играет в отношениях, как за карточным столом, и никто не может прочитать по её лицу, что она на самом деле чувствует. Главная идея: умение скрывать эмоции как оружие.', en: 'The song is built on the image of poker: the singer plays in a relationship like at a card table, and nobody can read on her face what she really feels. The main idea: hiding your emotions as a weapon.' },
    grammar: { uk: 'Can’t + дієслово для неможливості: You can’t read my face. They can’t tell if I’m lying.', ru: 'Can’t + глагол для невозможности: You can’t read my face. They can’t tell if I’m lying.', en: 'Can’t + verb for things that are impossible: You can’t read my face. They can’t tell if I’m lying.' },
    phrases: [
      { en: 'a poker face', m: { uk: 'кам’яне обличчя, без емоцій', ru: 'каменное лицо, без эмоций', en: 'a face that shows no feelings' }, ex: 'He kept a poker face, so we didn’t know if he liked the gift.' },
      { en: 'to bluff', m: { uk: 'блефувати, вдавати', ru: 'блефовать, притворяться', en: 'pretend you have more than you really have' }, ex: 'I think she’s bluffing, she hasn’t finished her project.' },
      { en: 'to read someone', m: { uk: '«читати» людину, розуміти без слів', ru: '«читать» человека, понимать без слов', en: 'understand what someone feels' }, ex: 'My mum can read me like a book.' },
      { en: 'to take a risk', m: { uk: 'ризикнути', ru: 'рискнуть', en: 'do something that may go wrong' }, ex: 'I took a risk and sang on stage.' },
      { en: 'to play your cards right', m: { uk: 'грамотно діяти, правильно розіграти карти', ru: 'грамотно действовать, правильно разыграть карты', en: 'act cleverly to get what you want' }, ex: 'If you play your cards right, you’ll get the job.' },
    ],
    talk: ['Do you have a good poker face? When do you need it?', 'Is it always good to hide your feelings?', 'Which games do you like to play with friends?'],
  },
  {
    id: 'just-dance', artist: 'Lady Gaga', title: 'Just Dance', yt: '2Abk1jAONjw', year: 2008, level: 'A2', age: 'teens',
    about: { uk: 'Перший великий хіт Леді Гаги. Вечірка в розпалі, все пливе перед очима, героїня загубила речі й не розуміє, де вона, але музика каже просте: просто танцюй, і все буде добре.', ru: 'Первый большой хит Леди Гаги. Вечеринка в разгаре, всё плывёт перед глазами, героиня потеряла вещи и не понимает, где она, но музыка говорит простое: просто танцуй, и всё будет хорошо.', en: 'Lady Gaga’s first big hit. The party is wild, everything is spinning, the singer has lost her things and doesn’t know where she is, but the music says something simple: just dance and it will be OK.' },
    grammar: { uk: 'Наказовий спосіб: Just dance! Don’t worry! Слово just робить пораду м’якшою: просто зроби це.', ru: 'Повелительное наклонение: Just dance! Don’t worry! Слово just делает совет мягче: просто сделай это.', en: 'The imperative: Just dance! Don’t worry! The word just makes the advice softer: simply do it.' },
    phrases: [
      { en: 'just dance', m: { uk: 'просто танцюй', ru: 'просто танцуй', en: 'don’t think, only dance' }, ex: 'Forget the exam for tonight and just dance.' },
      { en: 'it’s gonna be okay', m: { uk: 'усе буде добре', ru: 'всё будет хорошо', en: 'everything will be fine' }, ex: 'Don’t cry, it’s gonna be okay.' },
      { en: 'dizzy', m: { uk: 'запаморочення; в голові паморочиться', ru: 'головокружение; голова кружится', en: 'feeling that everything is spinning' }, ex: 'I spun round and round and felt dizzy.' },
      { en: 'to lose track of time', m: { uk: 'втратити лік часу', ru: 'потерять счёт времени', en: 'not notice how much time has passed' }, ex: 'We were playing and lost track of time.' },
      { en: 'a dance floor', m: { uk: 'танцпол', ru: 'танцпол', en: 'the place where people dance' }, ex: 'Everybody ran to the dance floor when this song started.' },
    ],
    talk: ['What song always makes you dance?', 'Have you ever lost track of time? When?', 'What do you do when you feel stressed?'],
  },
  {
    id: 'paparazzi', artist: 'Lady Gaga', title: 'Paparazzi', yt: 'd2smz_1L2_0', year: 2009, level: 'B1', age: 'teens',
    about: { uk: 'Пісня з подвійним дном. На поверхні це історія фанатки, яка переслідує зірку, як фотограф-папараці. Глибше це пісня про саму славу: героїня закохана в неї і готова на все, щоб її помітили. Кліп схожий на короткий трилер, 14+.', ru: 'Песня с двойным дном. На поверхности это история фанатки, которая преследует звезду, как фотограф-папарацци. Глубже это песня о самой славе: героиня влюблена в неё и готова на всё, чтобы её заметили. Клип похож на короткий триллер, 14+.', en: 'A song with two meanings. On the surface it is about a fan who follows a star like a paparazzi photographer. Deeper, it is a song about fame itself: the singer is in love with it and will do anything to be noticed. The video is like a short thriller, 14+.' },
    grammar: { uk: 'Till / until: I won’t stop until you notice me. Після until вживаємо теперішній час, навіть коли йдеться про майбутнє.', ru: 'Till / until: I won’t stop until you notice me. После until используем настоящее время, даже когда речь о будущем.', en: 'Till / until: I won’t stop until you notice me. After until we use the present tense even about the future.' },
    phrases: [
      { en: 'paparazzi', m: { uk: 'папараці, фотографи, що полюють на зірок', ru: 'папарацци, фотографы, охотящиеся за звёздами', en: 'photographers who follow famous people' }, ex: 'The paparazzi waited outside the hotel all night.' },
      { en: 'a fan', m: { uk: 'фанат, шанувальник', ru: 'фанат, поклонник', en: 'a person who loves a star or a team' }, ex: 'I’m a big fan of this band.' },
      { en: 'to follow someone around', m: { uk: 'ходити слідом за кимось усюди', ru: 'ходить за кем-то повсюду', en: 'go everywhere someone goes' }, ex: 'My little brother follows me around all day.' },
      { en: 'the spotlight', m: { uk: 'світло прожектора; центр уваги', ru: 'свет прожектора; центр внимания', en: 'public attention' }, ex: 'She loves being in the spotlight.' },
      { en: 'fame', m: { uk: 'слава, популярність', ru: 'слава, известность', en: 'being known by many people' }, ex: 'Fame can change people.' },
    ],
    talk: ['Would you like to be famous? Why or why not?', 'Is it OK for photographers to follow stars everywhere?', 'Who are you a big fan of?'],
  },
  {
    id: 'applause', artist: 'Lady Gaga', title: 'Applause', yt: 'pco91kroVgQ', year: 2013, level: 'B1', age: 'teens',
    about: { uk: 'Пісня про артиста, який живе заради оплесків. Сцена, образи й костюми для нього не маска, а спосіб жити. Гага говорила, що це пісня про її фанів: їхні оплески дають їй сили.', ru: 'Песня об артисте, который живёт ради аплодисментов. Сцена, образы и костюмы для него не маска, а способ жить. Гага говорила, что это песня о её фанатах: их аплодисменты дают ей силы.', en: 'A song about an artist who lives for applause. The stage, the looks and the costumes are not a mask for her, they are a way of living. Gaga said the song is about her fans: their applause gives her strength.' },
    grammar: { uk: 'Live for: жити заради чогось. I live for music. She lives for the weekend.', ru: 'Live for: жить ради чего-то. I live for music. She lives for the weekend.', en: 'Live for: to live for something. I live for music. She lives for the weekend.' },
    phrases: [
      { en: 'applause', m: { uk: 'оплески', ru: 'аплодисменты', en: 'clapping to show you liked something' }, ex: 'The actors bowed and the applause was loud.' },
      { en: 'to live for', m: { uk: 'жити заради', ru: 'жить ради', en: 'love something more than anything' }, ex: 'My dad lives for fishing.' },
      { en: 'to cheer', m: { uk: 'підбадьорювати криками, вітати', ru: 'подбадривать криками, приветствовать', en: 'shout to support someone' }, ex: 'We cheered when our team scored.' },
      { en: 'an audience', m: { uk: 'глядачі, публіка', ru: 'зрители, публика', en: 'people who watch a show' }, ex: 'The audience stood up at the end.' },
      { en: 'to make an entrance', m: { uk: 'ефектно з’явитися', ru: 'эффектно появиться', en: 'come in so that everyone notices you' }, ex: 'She always makes an entrance at parties.' },
    ],
    talk: ['What do you live for?', 'Do you like being on stage? Why or why not?', 'Is it important to get praise for your work?'],
  },
  {
    id: 'rain-on-me', artist: 'Lady Gaga, Ariana Grande', title: 'Rain On Me', yt: 'AoAm4om0wTs', year: 2020, level: 'B1', age: 'teens',
    about: { uk: 'Танцювальна пісня з дуже серйозним змістом. Дощ тут означає сльози і біль. Дві співачки, у яких були важкі роки, кажуть: нехай болить, але я жива і продовжую танцювати.', ru: 'Танцевальная песня с очень серьёзным смыслом. Дождь здесь означает слёзы и боль. Две певицы, у которых были тяжёлые годы, говорят: пусть больно, но я жива и продолжаю танцевать.', en: 'A dance song with a very serious meaning. Rain here means tears and pain. Two singers who had hard years say: let it hurt, but I’m alive and I keep dancing.' },
    grammar: { uk: 'Would rather: I’d rather stay home. I’d rather be wet than sad. Після would rather дієслово без to.', ru: 'Would rather: I’d rather stay home. I’d rather be wet than sad. После would rather глагол без to.', en: 'Would rather: I’d rather stay home. I’d rather be wet than sad. After would rather the verb has no to.' },
    phrases: [
      { en: 'to rain on someone', m: { uk: 'лити на когось (дощ, біда)', ru: 'лить на кого-то (дождь, беда)', en: 'fall on someone, about rain or problems' }, ex: 'It rained on us all the way home.' },
      { en: 'I’d rather', m: { uk: 'я б краще', ru: 'я бы лучше', en: 'I prefer' }, ex: 'I’d rather walk than take the bus.' },
      { en: 'to get through', m: { uk: 'пережити, витримати', ru: 'пережить, выдержать', en: 'survive a difficult time' }, ex: 'We’ll get through this together.' },
      { en: 'soaked', m: { uk: 'мокрий до нитки', ru: 'промокший до нитки', en: 'very, very wet' }, ex: 'I forgot my umbrella and got soaked.' },
      { en: 'to let it out', m: { uk: 'дати волю почуттям, виплакатися', ru: 'дать волю чувствам, выплакаться', en: 'show your feelings, cry' }, ex: 'Don’t keep it inside, let it out.' },
    ],
    talk: ['What helps you get through a bad day?', 'Is it OK to cry? Why?', 'Do you prefer sad songs or happy songs when you feel down?'],
  },
  {
    id: 'hold-my-hand', artist: 'Lady Gaga', title: 'Hold My Hand', yt: 'O2CIAKVTOrc', year: 2022, level: 'A2', age: 'all',
    about: { uk: 'Пісня до фільму «Топ Ган: Меверік». Гага назвала її любовним листом до світу після дуже важкого часу. Це обіцянка людині, якій страшно і боляче: я поруч, тримай мене за руку і не здавайся.', ru: 'Песня к фильму «Топ Ган: Мэверик». Гага назвала её любовным письмом миру после очень тяжёлого времени. Это обещание человеку, которому страшно и больно: я рядом, держи меня за руку и не сдавайся.', en: 'A song for the film “Top Gun: Maverick”. Gaga called it a love letter to the world after a very hard time. It is a promise to someone who is scared and hurting: I’m here, hold my hand and don’t give up.' },
    grammar: { uk: 'Don’t + дієслово для заборони і підтримки: Don’t give up. Don’t let go. Don’t be scared.', ru: 'Don’t + глагол для запрета и поддержки: Don’t give up. Don’t let go. Don’t be scared.', en: 'Don’t + verb to stop someone or support them: Don’t give up. Don’t let go. Don’t be scared.' },
    phrases: [
      { en: 'hold my hand', m: { uk: 'тримай мене за руку (я поруч)', ru: 'держи меня за руку (я рядом)', en: 'stay with me, I’m here for you' }, ex: 'Hold my hand when we cross the road.' },
      { en: 'to give up on yourself', m: { uk: 'зневіритися в собі', ru: 'разувериться в себе', en: 'stop believing in yourself' }, ex: 'Don’t give up on yourself after one bad mark.' },
      { en: 'to let go', m: { uk: 'відпустити', ru: 'отпустить', en: 'stop holding something' }, ex: 'Don’t let go of the rope!' },
      { en: 'I’ll be right here', m: { uk: 'я буду тут, поруч', ru: 'я буду здесь, рядом', en: 'I won’t go away' }, ex: 'Go and try, I’ll be right here.' },
      { en: 'a wingman', m: { uk: 'ведений у парі льотчиків; друг, що прикриває', ru: 'ведомый в паре лётчиков; друг, который прикрывает', en: 'a pilot who flies next to you; a friend who helps you' }, ex: 'Tom was my wingman at the school party.' },
    ],
    talk: ['Who holds your hand when things are hard?', 'How can you help a friend who feels alone?', 'Have you seen the Top Gun films? Would you like to fly a plane?'],
  },
  {
    id: 'abracadabra', artist: 'Lady Gaga', title: 'Abracadabra', yt: 'vBynw9Isr28', year: 2025, level: 'B1', age: 'teens',
    about: { uk: 'Танцювальна пісня-заклинання з альбому «Mayhem». У кліпі справжня танцювальна битва між світлою і темною стороною героїні. Гага пояснювала: це про те, як не просто виживати, а жити на повну і бути готовою до випробувань.', ru: 'Танцевальная песня-заклинание с альбома «Mayhem». В клипе настоящая танцевальная битва между светлой и тёмной стороной героини. Гага объясняла: это о том, как не просто выживать, а жить на полную и быть готовой к испытаниям.', en: 'A dance song like a magic spell from the album “Mayhem”. The video is a real dance battle between the light and the dark side of the singer. Gaga explained it is about not just surviving but really living and being ready for challenges.' },
    grammar: { uk: 'Or для вибору без компромісу: Dance or go home. Now or never. Fight or fly.', ru: 'Or для выбора без компромисса: Dance or go home. Now or never. Fight or fly.', en: 'Or for a choice with no middle: Dance or go home. Now or never. Fight or fly.' },
    phrases: [
      { en: 'abracadabra', m: { uk: 'абракадабра, чарівне слово фокусника', ru: 'абракадабра, волшебное слово фокусника', en: 'a magic word that magicians say' }, ex: 'The magician said abracadabra and the rabbit disappeared.' },
      { en: 'a spell', m: { uk: 'закляття, чари', ru: 'заклинание, чары', en: 'magic words that make something happen' }, ex: 'The witch cast a spell on the prince.' },
      { en: 'a dance battle', m: { uk: 'танцювальна битва, батл', ru: 'танцевальная битва, баттл', en: 'a dance competition between people or teams' }, ex: 'Our class won the dance battle!' },
      { en: 'to face a challenge', m: { uk: 'прийняти виклик, зіткнутися з випробуванням', ru: 'принять вызов, столкнуться с испытанием', en: 'deal with something difficult' }, ex: 'Moving to a new school was a big challenge, but I faced it.' },
      { en: 'to thrive', m: { uk: 'процвітати, жити на повну', ru: 'процветать, жить на полную', en: 'be happy, strong and doing well' }, ex: 'Plants thrive in the sun.' },
    ],
    talk: ['If you knew a real magic word, what would you change?', 'What challenge did you face this year?', 'Do you like dance battles? Could you win one?'],
  },
];

const d = (en: string, uk: string, ru: string, enm: string, story: [string, string, string], ex: string[], similar?: string[]) => ({ en, m: { uk, ru, en: enm }, story: { uk: story[0], ru: story[1], en: story[2] }, ex, similar });

export const DEEP_GAGA: Record<string, SongDeep> = {
  'bad-romance': {
    intro: { uk: 'Тут багато слів про почуття, небезпеку й сильні емоції. Вони часто трапляються у фільмах, серіалах і новинах шоу-бізнесу.', ru: 'Здесь много слов о чувствах, опасности и сильных эмоциях. Они часто встречаются в фильмах, сериалах и новостях шоу-бизнеса.', en: 'Lots of words about feelings, danger and strong emotions. You will meet them in films, series and celebrity news.' },
    phrases: [
      d('toxic', 'токсичний (про стосунки, людину)', 'токсичный (об отношениях, человеке)', 'harmful, bad for you', ['Спершу хімічне слово «отруйний», тепер так кажуть про людей і стосунки, які шкодять.', 'Сначала химическое слово «ядовитый», теперь так говорят о людях и отношениях, которые вредят.', 'First a chemistry word meaning poisonous, now we use it for people and relationships that hurt us.'], ['They broke up because it was a toxic relationship.', 'Stay away from toxic people online.'], ['harmful', 'unhealthy']),
      d('to fall for someone', 'закохатися в когось', 'влюбиться в кого-то', 'start to love someone', ['Буквально «впасти»: ніби ти не втримався й полетів униз. Так носії кажуть про раптове кохання.', 'Буквально «упасть»: будто ты не удержался и полетел вниз. Так носители говорят о внезапной любви.', 'Literally “fall”: like you couldn’t stop yourself. Native speakers use it for sudden love.'], ['She fell for him on the first day of school.', 'I always fall for the wrong people.'], ['to fall in love with']),
      d('a red flag', 'тривожний знак, «червоний прапорець»', 'тревожный знак, «красный флажок»', 'a sign that something is wrong', ['На пляжі червоний прапор означає: купатися небезпечно. У стосунках так називають ознаку, що людина може зробити боляче.', 'На пляже красный флаг означает: купаться опасно. В отношениях так называют признак, что человек может сделать больно.', 'On a beach a red flag means swimming is dangerous. In relationships it is a sign that someone may hurt you.'], ['He never says sorry. That’s a red flag.', 'Ignoring your messages for days is a red flag.'], ['a warning sign']),
      d('to be drawn to', 'тягнутися до, відчувати потяг', 'тянуться к, чувствовать влечение', 'feel attracted to something', ['Draw означає «тягнути». Коли тебе «тягне» до людини чи місця, кажуть I’m drawn to…', 'Draw значит «тянуть». Когда тебя «тянет» к человеку или месту, говорят I’m drawn to…', 'Draw means “pull”. When something pulls you towards it, you say I’m drawn to…'], ['I’m drawn to old houses and dark stories.', 'Why are we drawn to sad songs?'], ['to be attracted to']),
      d('a nightmare', 'кошмар', 'кошмар', 'a very bad dream or situation', ['І поганий сон, і жахлива ситуація в житті.', 'И плохой сон, и ужасная ситуация в жизни.', 'Both a bad dream and a terrible situation in real life.'], ['The trip was a nightmare, the train was five hours late.', 'I had a nightmare about spiders.'], ['a disaster']),
    ],
    culture: [
      { uk: 'Пісня вийшла у 2009 році на альбомі «The Fame Monster». Гага написала її під час гастролей, у туровому автобусі в Норвегії.', ru: 'Песня вышла в 2009 году на альбоме «The Fame Monster». Гага написала её во время гастролей, в туровом автобусе в Норвегии.', en: 'The song came out in 2009 on the album “The Fame Monster”. Gaga wrote it on tour, on the tour bus in Norway.' },
      { uk: 'Кліп зняв Френсіс Лоуренс, режисер фільмів «Голодні ігри». Відео отримало «Відео року» на MTV VMA 2010 і премію «Греммі».', ru: 'Клип снял Фрэнсис Лоуренс, режиссёр фильмов «Голодные игры». Видео получило «Видео года» на MTV VMA 2010 и премию «Грэмми».', en: 'The video was directed by Francis Lawrence, who later made “The Hunger Games” films. It won Video of the Year at the 2010 MTV VMAs and a Grammy.' },
      { uk: 'У пісні є рядок французькою мовою і відсилання до фільмів-трилерів Альфреда Гічкока.', ru: 'В песне есть строчка на французском и отсылки к фильмам-триллерам Альфреда Хичкока.', en: 'The song has a line in French and references to Alfred Hitchcock’s thriller films.' },
    ],
  },
  'poker-face': {
    intro: { uk: 'Мова карт і азартних ігор дуже жива в англійській: її використовують про роботу, стосунки й переговори.', ru: 'Язык карт и азартных игр очень живой в английском: его используют о работе, отношениях и переговорах.', en: 'The language of cards and gambling is very alive in English: people use it about work, relationships and deals.' },
    phrases: [
      d('to keep your cards close to your chest', 'не розкривати планів', 'не раскрывать планов', 'keep your plans secret', ['Гравець притискає карти до грудей, щоб ніхто не підгледів.', 'Игрок прижимает карты к груди, чтобы никто не подсмотрел.', 'A player holds the cards near the chest so nobody can see them.'], ['She keeps her cards close to her chest, nobody knows her plans.'], ['to keep it secret']),
      d('to have an ace up your sleeve', 'мати козир у рукаві', 'иметь козырь в рукаве', 'have a secret advantage', ['Шулер ховав туз у рукаві, щоб дістати його в потрібний момент.', 'Шулер прятал туз в рукаве, чтобы достать его в нужный момент.', 'A cheat hid an ace in his sleeve to use at the right moment.'], ['Don’t worry, I still have an ace up my sleeve.'], []),
      d('to call someone’s bluff', 'вивести на чисту воду', 'вывести на чистую воду', 'show that someone is only pretending', ['У покері «call» означає прийняти ставку й побачити карти суперника.', 'В покере «call» значит принять ставку и увидеть карты соперника.', 'In poker “call” means you accept the bet and see the other player’s cards.'], ['He said he would leave, so she called his bluff.'], []),
      d('to show your hand', 'розкрити карти, показати наміри', 'раскрыть карты, показать намерения', 'let people know your plans', ['Hand тут не «рука», а карти, які в тебе на руках.', 'Hand здесь не «рука», а карты, которые у тебя на руках.', 'Here hand means the cards you are holding.'], ['Don’t show your hand too early in the negotiation.'], []),
      d('a gamble', 'ризик, авантюра', 'риск, авантюра', 'something risky', ['Від gamble, «грати на гроші». Будь-яке ризиковане рішення.', 'От gamble, «играть на деньги». Любое рискованное решение.', 'From gamble, “to play for money”. Any risky decision.'], ['Moving to another city was a gamble, but it worked.'], ['a risk']),
    ],
    culture: [
      { uk: 'Пісня вийшла у 2008 році на дебютному альбомі «The Fame» і стала першою в чартах багатьох країн, зокрема США і Великої Британії.', ru: 'Песня вышла в 2008 году на дебютном альбоме «The Fame» и стала первой в чартах многих стран, в том числе США и Великобритании.', en: 'The song came out in 2008 on the debut album “The Fame” and was number one in many countries, including the USA and the UK.' },
      { uk: 'У 2010 році пісня отримала «Греммі» як найкращий танцювальний запис.', ru: 'В 2010 году песня получила «Грэмми» как лучшая танцевальная запись.', en: 'In 2010 it won the Grammy for Best Dance Recording.' },
      { uk: 'Вираз poker face існував задовго до пісні, але після неї став відомим у всьому світі.', ru: 'Выражение poker face существовало задолго до песни, но после неё стало известным во всём мире.', en: 'The phrase poker face existed long before the song, but the song made it famous all over the world.' },
    ],
  },
  'just-dance': {
    intro: { uk: 'Вирази про вечірки, музику й настрій. Їх постійно чути в розмовах підлітків і в соцмережах.', ru: 'Выражения о вечеринках, музыке и настроении. Их постоянно слышно в разговорах подростков и в соцсетях.', en: 'Phrases about parties, music and mood. Teens use them all the time and you see them on social media.' },
    phrases: [
      d('to hit the dance floor', 'вийти на танцпол', 'выйти на танцпол', 'start dancing at a party', ['Hit тут не «вдарити», а «рішуче піти кудись».', 'Hit здесь не «ударить», а «решительно пойти куда-то».', 'Hit here doesn’t mean “strike”, it means “go somewhere with energy”.'], ['When our song started, we hit the dance floor.'], ['to hit the road', 'to hit the books']),
      d('a banger', 'хіт, пісня-бомба', 'хит, песня-бомба', 'a very good, loud song', ['Сленг: пісня, від якої все «вибухає».', 'Сленг: песня, от которой всё «взрывается».', 'Slang: a song that makes everything “explode”.'], ['This new track is a total banger!'], ['a hit']),
      d('to let loose', 'розслабитися, відірватися', 'расслабиться, оторваться', 'relax and have fun without worrying', ['Loose означає «вільний, не затягнутий».', 'Loose значит «свободный, не затянутый».', 'Loose means “free, not tight”.'], ['After exams we finally let loose.'], ['to chill', 'to unwind']),
      d('to feel the beat', 'відчувати ритм', 'чувствовать ритм', 'feel the rhythm of the music', ['Beat: удар, ритм барабанів.', 'Beat: удар, ритм барабанов.', 'Beat: a hit, the rhythm of the drums.'], ['Close your eyes and feel the beat.'], []),
      d('the life of the party', 'душа компанії', 'душа компании', 'the most fun person at a party', ['Буквально «життя вечірки»: без цієї людини нудно.', 'Буквально «жизнь вечеринки»: без этого человека скучно.', 'Literally the “life” of the party: without this person it is boring.'], ['My aunt is always the life of the party.'], []),
    ],
    culture: [
      { uk: 'Це дебютний сингл Леді Гаги (2008). Вона розповідала, що написала пісню разом із продюсером RedOne приблизно за десять хвилин.', ru: 'Это дебютный сингл Леди Гаги (2008). Она рассказывала, что написала песню вместе с продюсером RedOne примерно за десять минут.', en: 'This is Lady Gaga’s debut single (2008). She said she wrote it with producer RedOne in about ten minutes.' },
      { uk: 'Пісні знадобилося майже пів року, щоб піднятися на перше місце американського чарту, і це сталося в січні 2009 року.', ru: 'Песне понадобилось почти полгода, чтобы подняться на первое место американского чарта, и это случилось в январе 2009 года.', en: 'It took the song almost half a year to reach number one in the USA, in January 2009.' },
      { uk: 'У пісні співає також Колбі О’Доніс.', ru: 'В песне поёт также Колби О’Донис.', en: 'Colby O’Donis also sings on the song.' },
    ],
  },
  'paparazzi': {
    intro: { uk: 'Вирази про славу, знаменитостей і медіа. Знадобляться, щоб читати новини і обговорювати блогерів.', ru: 'Выражения о славе, знаменитостях и медиа. Пригодятся, чтобы читать новости и обсуждать блогеров.', en: 'Phrases about fame, celebrities and media. Useful for reading the news and talking about bloggers.' },
    phrases: [
      d('a celebrity', 'знаменитість', 'знаменитость', 'a famous person', ['Скорочено celeb. Від слова celebrate, «святкувати».', 'Сокращённо celeb. От слова celebrate, «праздновать».', 'Short form: celeb. From celebrate.'], ['We saw a celebrity at the airport!'], ['a star']),
      d('to go viral', 'стати вірусним, розлетітися мережею', 'стать вирусным, разлететься по сети', 'spread very fast online', ['Відео поширюється, як вірус: від людини до людини.', 'Видео распространяется, как вирус: от человека к человеку.', 'The video spreads like a virus, from person to person.'], ['Her dance video went viral overnight.'], []),
      d('to be in the public eye', 'бути на виду в публіки', 'быть на виду у публики', 'be watched by many people', ['Public eye: «очі публіки», за тобою стежать усі.', 'Public eye: «глаза публики», за тобой следят все.', 'Public eye: everybody is watching you.'], ['Politicians are always in the public eye.'], []),
      d('a stalker', 'переслідувач', 'преследователь', 'someone who follows a person and won’t leave them alone', ['Дуже серйозне слово: це небезпечна поведінка, а не сильна любов.', 'Очень серьёзное слово: это опасное поведение, а не сильная любовь.', 'A very serious word: it is dangerous behaviour, not big love.'], ['The singer had to call the police because of a stalker.'], []),
      d('the price of fame', 'ціна слави', 'цена славы', 'the bad side of being famous', ['Те, що зірки втрачають: спокій, приватне життя.', 'То, что звёзды теряют: покой, личную жизнь.', 'What stars lose: peace and a private life.'], ['No private life is the price of fame.'], []),
    ],
    culture: [
      { uk: 'Пісня вийшла на альбомі «The Fame» (2008), синглом стала у 2009 році.', ru: 'Песня вышла на альбоме «The Fame» (2008), синглом стала в 2009 году.', en: 'The song is on the album “The Fame” (2008) and became a single in 2009.' },
      { uk: 'Кліп триває майже вісім хвилин і схожий на короткий фільм. Його зняв шведський режисер Юнас Окерлунд.', ru: 'Клип длится почти восемь минут и похож на короткий фильм. Его снял шведский режиссёр Юнас Окерлунд.', en: 'The video is almost eight minutes long and feels like a short film. It was directed by the Swedish director Jonas Åkerlund.' },
      { uk: 'Слово paparazzi прийшло з італійського фільму Федеріко Фелліні «Солодке життя» (1960), де фотографа звали Папараццо.', ru: 'Слово paparazzi пришло из итальянского фильма Федерико Феллини «Сладкая жизнь» (1960), где фотографа звали Папараццо.', en: 'The word paparazzi comes from Federico Fellini’s film “La Dolce Vita” (1960), where a photographer was called Paparazzo.' },
    ],
  },
  'applause': {
    intro: { uk: 'Слова про сцену, мистецтво і виступи. Корисні для розмов про концерти, театр і хобі.', ru: 'Слова о сцене, искусстве и выступлениях. Полезны для разговоров о концертах, театре и хобби.', en: 'Words about the stage, art and performing. Useful when you talk about concerts, theatre and hobbies.' },
    phrases: [
      d('a standing ovation', 'овації стоячи', 'овации стоя', 'when the audience stands up and claps', ['Найвища похвала в залі: усі встають.', 'Высшая похвала в зале: все встают.', 'The highest praise in a theatre: everybody stands up.'], ['The orchestra got a standing ovation.'], []),
      d('to steal the show', 'бути найкращим на виступі, затьмарити всіх', 'быть лучшим на выступлении, затмить всех', 'be the best part of a show', ['Буквально «вкрасти шоу»: увага дісталася тобі.', 'Буквально «украсть шоу»: внимание досталось тебе.', 'Literally “steal” the show: all the attention goes to you.'], ['The little dog stole the show!'], []),
      d('stage fright', 'страх сцени', 'страх сцены', 'fear of performing in front of people', ['Fright означає раптовий сильний страх.', 'Fright значит внезапный сильный страх.', 'Fright means sudden strong fear.'], ['I get stage fright before every concert.'], ['nerves']),
      d('pop culture', 'поп-культура', 'поп-культура', 'popular films, music, memes and trends', ['Те, що знає і обговорює більшість людей.', 'То, что знает и обсуждает большинство людей.', 'What most people know and talk about.'], ['Memes are a big part of pop culture.'], []),
      d('to bow', 'вклонитися (після виступу)', 'поклониться (после выступления)', 'bend forward to thank the audience', ['Читається як «бау». Bow як «боу» означає лук або бантик.', 'Читается как «бау». Bow как «боу» значит лук или бантик.', 'Say it like “cow”. Said like “go”, bow means a ribbon or a weapon for arrows.'], ['The actors bowed three times.'], []),
    ],
    culture: [
      { uk: 'Пісня вийшла у 2013 році як перший сингл альбому «ARTPOP». Назва альбому означає зустріч мистецтва (art) і поп-музики.', ru: 'Песня вышла в 2013 году как первый сингл альбома «ARTPOP». Название альбома означает встречу искусства (art) и поп-музыки.', en: 'The song came out in 2013 as the first single from “ARTPOP”. The album name means art meeting pop music.' },
      { uk: 'Обкладинку альбому зробив художник Джефф Кунс, на ній є фрагменти відомої картини Боттічеллі «Народження Венери».', ru: 'Обложку альбома сделал художник Джефф Кунс, на ней есть фрагменты известной картины Боттичелли «Рождение Венеры».', en: 'The album cover was made by the artist Jeff Koons and uses parts of Botticelli’s famous painting “The Birth of Venus”.' },
      { uk: 'Кліп зняв дует фотографів Інез і Вінуд. Гага в ньому змінює десятки образів.', ru: 'Клип снял дуэт фотографов Инез и Винуд. Гага в нём меняет десятки образов.', en: 'The video was made by the photographers Inez and Vinoodh. Gaga changes dozens of looks in it.' },
    ],
  },
  'rain-on-me': {
    intro: { uk: 'Вирази про погоду, які англійці використовують і про почуття. Дощ і буря в англійській часто означають проблеми.', ru: 'Выражения о погоде, которые англичане используют и о чувствах. Дождь и буря в английском часто означают проблемы.', en: 'Weather phrases that English speakers also use about feelings. Rain and storms often mean problems.' },
    phrases: [
      d('to be under the weather', 'нездужати, бути не в формі', 'неважно себя чувствовать', 'feel a bit ill or sad', ['Моряки на кораблі, коли штормило, ховалися під палубою, «під погодою».', 'Моряки на корабле во время шторма прятались под палубой, «под погодой».', 'Sailors in a storm went below deck, “under” the weather.'], ['I’m a bit under the weather today.'], []),
      d('every cloud has a silver lining', 'немає лиха без добра', 'нет худа без добра', 'something good comes from every bad thing', ['За кожною хмарою світить сонце, і краї хмари сріблясті.', 'За каждой тучей светит солнце, и края тучи серебристые.', 'The sun shines behind every cloud, so its edges look silver.'], ['I missed the bus, but met an old friend. Every cloud has a silver lining.'], []),
      d('to weather the storm', 'перечекати бурю, вистояти', 'переждать бурю, выстоять', 'survive a difficult time', ['Тут weather дієслово: «витримати негоду».', 'Здесь weather глагол: «выдержать непогоду».', 'Here weather is a verb: “get through bad weather”.'], ['Our team weathered the storm and won.'], ['to get through']),
      d('it never rains but it pours', 'біда не приходить одна', 'беда не приходит одна', 'bad things often happen together', ['Якщо дощ, то одразу злива.', 'Если дождь, то сразу ливень.', 'When it rains, it rains very hard.'], ['First my phone broke, then I lost my keys. It never rains but it pours!'], []),
      d('to dance in the rain', 'радіти життю попри труднощі', 'радоваться жизни несмотря на трудности', 'enjoy life even when it is hard', ['Популярна думка: не чекай, поки буря мине, вчися танцювати під дощем.', 'Популярная мысль: не жди, пока буря пройдёт, учись танцевать под дождём.', 'A popular idea: don’t wait for the storm to end, learn to dance in the rain.'], ['Life isn’t perfect, so let’s dance in the rain.'], []),
    ],
    culture: [
      { uk: 'Пісня вийшла у 2020 році на альбомі «Chromatica» і одразу дебютувала на першому місці американського чарту.', ru: 'Песня вышла в 2020 году на альбоме «Chromatica» и сразу дебютировала на первом месте американского чарта.', en: 'The song came out in 2020 on “Chromatica” and debuted at number one in the USA.' },
      { uk: 'Дует отримав «Греммі» за найкраще поп-виконання дуетом або групою, а на MTV VMA пісню назвали піснею року.', ru: 'Дуэт получил «Грэмми» за лучшее поп-исполнение дуэтом или группой, а на MTV VMA песню назвали песней года.', en: 'The duet won a Grammy for Best Pop Duo/Group Performance, and it was Song of the Year at the MTV VMAs.' },
      { uk: 'Chromatica у задумі Гаги це вигадана планета, де музика лікує. Кліп зняв режисер Роберт Родрігес.', ru: 'Chromatica в задумке Гаги это выдуманная планета, где музыка лечит. Клип снял режиссёр Роберт Родригес.', en: 'In Gaga’s idea Chromatica is an imaginary planet where music heals. The video was directed by Robert Rodriguez.' },
    ],
  },
  'hold-my-hand': {
    intro: { uk: 'Слова підтримки: як сказати людині, що ти поруч. І трохи авіаційної лексики з «Топ Гану».', ru: 'Слова поддержки: как сказать человеку, что ты рядом. И немного авиационной лексики из «Топ Гана».', en: 'Words of support: how to tell someone you are there for them. And some flying words from “Top Gun”.' },
    phrases: [
      d('to be there for someone', 'бути поруч, підтримувати', 'быть рядом, поддерживать', 'support someone when they need it', ['Не про місце, а про підтримку.', 'Не о месте, а о поддержке.', 'Not about a place, about support.'], ['My best friend is always there for me.'], []),
      d('to have someone’s back', 'прикривати когось, бути на чиємусь боці', 'прикрывать кого-то, быть на чьей-то стороне', 'protect and support someone', ['Як у бою: ти стежиш, щоб на друга не напали ззаду.', 'Как в бою: ты следишь, чтобы на друга не напали сзади.', 'Like in a fight: you watch so nobody attacks your friend from behind.'], ['Don’t worry, I’ve got your back.'], []),
      d('to take off', 'злітати (про літак); раптово стати успішним', 'взлетать (о самолёте); внезапно стать успешным', 'leave the ground; become successful fast', ['Два значення: літак злітає, і кар’єра «злітає».', 'Два значения: самолёт взлетает, и карьера «взлетает».', 'Two meanings: a plane takes off, and a career takes off.'], ['The plane took off at six.', 'Her blog really took off last year.'], []),
      d('to be on the same wavelength', 'бути на одній хвилі', 'быть на одной волне', 'think and feel the same way', ['Як радіо, налаштоване на ту саму частоту.', 'Как радио, настроенное на ту же частоту.', 'Like radios set to the same frequency.'], ['We’re on the same wavelength, we laugh at the same jokes.'], []),
      d('to pull through', 'видужати, вибратися', 'выкарабкаться, справиться', 'get better after a very hard time', ['Pull: тягнути. Ти «протягуєш» себе крізь важкий час.', 'Pull: тянуть. Ты «протаскиваешь» себя через трудное время.', 'Pull: you pull yourself through a hard time.'], ['The doctors say he will pull through.'], ['to get through']),
    ],
    culture: [
      { uk: 'Пісня вийшла у 2022 році як головна пісня фільму «Топ Ган: Меверік». Кліп зняв режисер фільму Джозеф Косінскі.', ru: 'Песня вышла в 2022 году как главная песня фильма «Топ Ган: Мэверик». Клип снял режиссёр фильма Джозеф Косински.', en: 'The song came out in 2022 as the main song of “Top Gun: Maverick”. The video was directed by the film’s director, Joseph Kosinski.' },
      { uk: 'Пісня була номінована на «Оскар», «Золотий глобус» і «Греммі».', ru: 'Песня была номинирована на «Оскар», «Золотой глобус» и «Грэмми».', en: 'The song was nominated for an Oscar, a Golden Globe and a Grammy.' },
      { uk: 'Гага жартувала, що перший «Топ Ган» вийшов у 1986 році, коли вона народилася.', ru: 'Гага шутила, что первый «Топ Ган» вышел в 1986 году, когда она родилась.', en: 'Gaga joked that the first “Top Gun” came out in 1986, the year she was born.' },
    ],
  },
  'abracadabra': {
    intro: { uk: 'Магія, чари і сміливість: слова, які трапляються в казках, іграх і фентезі.', ru: 'Магия, чары и смелость: слова, которые встречаются в сказках, играх и фэнтези.', en: 'Magic, spells and courage: words from fairy tales, games and fantasy.' },
    phrases: [
      d('to cast a spell', 'накласти закляття', 'наложить заклинание', 'use magic words on someone', ['Cast тут: «кинути» чари на когось.', 'Cast здесь: «бросить» чары на кого-то.', 'Cast here means “throw” magic at someone.'], ['The witch cast a spell on the whole town.'], []),
      d('to be under a spell', 'бути зачарованим', 'быть очарованным', 'be controlled by magic; be fascinated', ['Також про людину, яка не може відірватися від когось чи чогось.', 'Также о человеке, который не может оторваться от кого-то или чего-то.', 'Also about a person who can’t stop looking at someone or something.'], ['The audience was under her spell.'], []),
      d('it’s now or never', 'зараз або ніколи', 'сейчас или никогда', 'this is the only chance', ['Класичний вираз перед важливим кроком.', 'Классическое выражение перед важным шагом.', 'A classic phrase before an important step.'], ['Ask her to dance, it’s now or never!'], []),
      d('to rise to the challenge', 'впоратися з викликом', 'справиться с вызовом', 'do well in a difficult situation', ['Rise: піднятися. Ти «піднімаєшся» до рівня завдання.', 'Rise: подняться. Ты «поднимаешься» до уровня задачи.', 'Rise: go up. You rise to the level of the task.'], ['The new goalkeeper rose to the challenge.'], []),
      d('in the blink of an eye', 'в одну мить', 'в мгновение ока', 'very quickly', ['Blink: кліпнути оком.', 'Blink: моргнуть.', 'Blink: close and open your eye.'], ['The magician changed the card in the blink of an eye.'], []),
    ],
    culture: [
      { uk: 'Пісня вийшла в лютому 2025 року на альбомі «Mayhem». Прем’єра кліпу відбулася просто під час церемонії «Греммі».', ru: 'Песня вышла в феврале 2025 года на альбоме «Mayhem». Премьера клипа прошла прямо во время церемонии «Грэмми».', en: 'The song came out in February 2025 on “Mayhem”. The video premiered during the Grammy Awards show.' },
      { uk: 'Кліп поставили Гага, Перріс Гебел і Бетані Варгас, у ньому танцюють 40 танцюристів. Він отримав нагороди MTV VMA за режисуру й художнє оформлення.', ru: 'Клип поставили Гага, Перрис Гебел и Бетани Варгас, в нём танцуют 40 танцоров. Он получил награды MTV VMA за режиссуру и художественное оформление.', en: 'The video was directed by Gaga, Parris Goebel and Bethany Vargas, with 40 dancers. It won MTV VMAs for Best Direction and Best Art Direction.' },
      { uk: 'Слово abracadabra дуже давнє: його писали на амулетах ще в Стародавньому Римі.', ru: 'Слово abracadabra очень древнее: его писали на амулетах ещё в Древнем Риме.', en: 'The word abracadabra is very old: people wrote it on amulets in ancient Rome.' },
    ],
  },
};

// Повний сенс пісні: переказ своїми словами + «що зашифровано»
export const MEANING: Record<string, SongMeaning> = {
  'bad-romance': {
    story: [
      { uk: 'На перший погляд це танцювальний хіт, але насправді пісня про залежність від стосунків, які тебе руйнують. Героїня знає, що ця любов погана, і все одно хоче її, бо поряд із нею відчуває себе живою.', ru: 'На первый взгляд это танцевальный хит, но на самом деле песня о зависимости от отношений, которые тебя разрушают. Героиня знает, что эта любовь плохая, и всё равно хочет её, потому что рядом с ней чувствует себя живой.', en: 'At first it sounds like a dance hit, but the song is really about being hooked on a relationship that destroys you. She knows this love is bad and still wants it, because it makes her feel alive.' },
      { uk: 'Вона не хоче «ідеальної» людини. Вона хоче всього: і ніжності, і ревнощів, і темних сторін. Гага пояснювала, що писала про свою звичку закохуватися в «неправильних» людей.', ru: 'Она не хочет «идеального» человека. Она хочет всего: и нежности, и ревности, и тёмных сторон. Гага объясняла, что писала о своей привычке влюбляться в «неправильных» людей.', en: 'She doesn’t want a “perfect” person. She wants it all: the tenderness, the jealousy and the dark sides. Gaga said she wrote about her habit of falling for the wrong people.' },
      { uk: 'У бриджі вона згадує трилери Гічкока («Психо», «Запаморочення», «Вікно у двір»). Це натяк: кохання для неї схоже на фільм жахів, від якого страшно, але неможливо відвести очей.', ru: 'В бридже она вспоминает триллеры Хичкока («Психо», «Головокружение», «Окно во двор»). Это намёк: любовь для неё похожа на фильм ужасов, от которого страшно, но невозможно отвести глаз.', en: 'In the bridge she mentions Hitchcock thrillers (“Psycho”, “Vertigo”, “Rear Window”). The hint: love for her is like a horror film, scary but impossible to stop watching.' },
      { uk: 'Кліп показує, як героїню «продають» багатому чоловікові. Наприкінці вона перемагає: ліжко горить, а вона спокійно сидить поруч. Це образ жінки, яка забирає владу над своєю історією назад.', ru: 'Клип показывает, как героиню «продают» богатому мужчине. В конце она побеждает: кровать горит, а она спокойно сидит рядом. Это образ женщины, которая забирает власть над своей историей обратно.', en: 'In the video the heroine is “sold” to a rich man. At the end she wins: the bed is on fire and she sits calmly next to it. It shows a woman taking back control of her story.' },
    ],
    codes: [
      { en: 'romance', m: { uk: 'не лише «роман», а романтична історія кохання', ru: 'не только «роман», а романтическая история любви', en: 'not a book here, but a love story' } },
      { en: 'the famous chant at the start', m: { uk: 'набір складів без значення, який легко співати хором. Такий «гачок» робить пісню впізнаваною з першої секунди', ru: 'набор слогов без смысла, который легко петь хором. Такой «крючок» делает песню узнаваемой с первой секунды', en: 'syllables with no meaning that are easy to sing together. This “hook” makes the song famous from the first second' } },
      { en: 'Hitchcock', m: { uk: 'майстер трилерів: кохання як напружений фільм із небезпекою', ru: 'мастер триллеров: любовь как напряжённый фильм с опасностью', en: 'the master of thrillers: love as a tense, dangerous film' } },
      { en: 'the burning bed', m: { uk: 'кінець цих стосунків і перемога героїні', ru: 'конец этих отношений и победа героини', en: 'the end of the relationship and her victory' } },
    ],
  },
  'poker-face': {
    story: [
      { uk: 'Уся пісня побудована на покері. Героїня поводиться в стосунках як гравець: блефує, ризикує, тримає карти при собі й ніколи не показує, що в неї на руках.', ru: 'Вся песня построена на покере. Героиня ведёт себя в отношениях как игрок: блефует, рискует, держит карты при себе и никогда не показывает, что у неё на руках.', en: 'The whole song is built on poker. She acts in a relationship like a player: she bluffs, takes risks, keeps her cards close and never shows what she has.' },
      { uk: 'Головна думка: її обличчя не видає почуттів. Партнер не може «прочитати» її, а отже, вона контролює гру.', ru: 'Главная мысль: её лицо не выдаёт чувств. Партнёр не может «прочитать» её, а значит, она контролирует игру.', en: 'The main idea: her face shows nothing. Her partner can’t “read” her, so she controls the game.' },
      { uk: 'Гага визнавала, що в пісні є дорослий підтекст: людина в стосунках приховує, про що і про кого вона думає насправді. Тому poker face тут не просто «спокійне обличчя», а маска.', ru: 'Гага признавалась, что в песне есть взрослый подтекст: человек в отношениях скрывает, о чём и о ком он думает на самом деле. Поэтому poker face здесь не просто «спокойное лицо», а маска.', en: 'Gaga said the song has an adult subtext: a person in a relationship hides what, and who, they are really thinking about. So poker face here is not just a calm face, it is a mask.' },
      { uk: 'Пісня вийшла, коли Гага тільки ставала зіркою, і вона сама грала роль: нові образи, перуки, маски. Poker face став і про її сценічну персону.', ru: 'Песня вышла, когда Гага только становилась звездой, и она сама играла роль: новые образы, парики, маски. Poker face стал и про её сценический образ.', en: 'The song came out when Gaga was just becoming a star, and she was playing a role too: new looks, wigs, masks. Poker face also became about her stage persona.' },
    ],
    codes: [
      { en: 'poker', m: { uk: 'гра, де перемагає той, хто краще блефує', ru: 'игра, где побеждает тот, кто лучше блефует', en: 'a game where the best bluffer wins' } },
      { en: 'casino and chips', m: { uk: 'стосунки як азартна гра з високими ставками', ru: 'отношения как азартная игра с высокими ставками', en: 'love as gambling with high stakes' } },
      { en: 'the stutter on “p-p-poker”', m: { uk: 'імітація заїкання від хвилювання, яке героїня приховує', ru: 'имитация заикания от волнения, которое героиня скрывает', en: 'a stutter that shows the nerves she is hiding' } },
      { en: 'the mask', m: { uk: 'контроль над тим, що бачать інші', ru: 'контроль над тем, что видят другие', en: 'control over what others see' } },
    ],
  },
  'just-dance': {
    story: [
      { uk: 'Пісня описує вечірку з погляду людини, якій вже трохи забагато: все кружляє, вона не може знайти свої речі й не розуміє, що відбувається.', ru: 'Песня описывает вечеринку глазами человека, которому уже немного слишком: всё кружится, она не может найти свои вещи и не понимает, что происходит.', en: 'The song describes a party through the eyes of someone who has had a bit too much: everything spins, she can’t find her things and doesn’t understand what’s happening.' },
      { uk: 'Але замість паніки приходить проста порада: не думай, просто танцюй. Музика тут як рятувальне коло, яке тримає тебе на поверхні.', ru: 'Но вместо паники приходит простой совет: не думай, просто танцуй. Музыка здесь как спасательный круг, который держит тебя на поверхности.', en: 'But instead of panic there is simple advice: don’t think, just dance. Music is like a life ring that keeps you up.' },
      { uk: 'Можна почути тут і інше: новачок у великому місті, якому все незнайоме, ховає розгубленість у танці. Тому пісня так подобається тим, хто почувається не в своїй тарілці.', ru: 'Здесь можно услышать и другое: новичок в большом городе, которому всё незнакомо, прячет растерянность в танце. Поэтому песня так нравится тем, кто чувствует себя не в своей тарелке.', en: 'You can also hear something else: a newcomer in a big city, where everything is new, hides feeling lost in dancing. That is why people who feel out of place love this song.' },
    ],
    codes: [
      { en: 'the spinning room', m: { uk: 'втрата контролю', ru: 'потеря контроля', en: 'losing control' } },
      { en: 'just', m: { uk: 'маленьке слово, яке все спрощує: «просто»', ru: 'маленькое слово, которое всё упрощает: «просто»', en: 'a small word that makes everything simple' } },
      { en: 'the dance floor', m: { uk: 'безпечне місце, де можна забути про проблеми', ru: 'безопасное место, где можно забыть о проблемах', en: 'a safe place to forget your problems' } },
    ],
  },
  'paparazzi': {
    story: [
      { uk: 'Героїня поводиться як фанатка, яка йде за зіркою скрізь і обіцяє не зупинитися, поки її не помітять. Звучить мило, але трохи моторошно.', ru: 'Героиня ведёт себя как фанатка, которая идёт за звездой повсюду и обещает не остановиться, пока её не заметят. Звучит мило, но немного жутко.', en: 'The singer acts like a fan who follows a star everywhere and promises not to stop until she is noticed. It sounds sweet but a bit creepy.' },
      { uk: 'Гага пояснювала, що це пісня про її стосунки зі славою: вона хоче, щоб слава її любила, і водночас бачить, як слава змінює людей.', ru: 'Гага объясняла, что это песня о её отношениях со славой: она хочет, чтобы слава её любила, и одновременно видит, как слава меняет людей.', en: 'Gaga said it is about her relationship with fame: she wants fame to love her, and at the same time she sees how fame changes people.' },
      { uk: 'Кліп розвертає історію: хлопець скидає героїню з балкона заради фото, вона повертається і мститься. Це сатира на те, як медіа роблять видовище навіть із болю.', ru: 'Клип разворачивает историю: парень сталкивает героиню с балкона ради фото, она возвращается и мстит. Это сатира на то, как медиа делают зрелище даже из боли.', en: 'The video turns the story around: her boyfriend pushes her off a balcony for photos, she comes back and takes revenge. It is satire about how media make a show even out of pain.' },
    ],
    codes: [
      { en: 'paparazzi', m: { uk: 'символ слави, яка переслідує', ru: 'символ славы, которая преследует', en: 'a symbol of fame that follows you' } },
      { en: 'the camera flash', m: { uk: 'миттєва увага, яка швидко зникає', ru: 'мгновенное внимание, которое быстро исчезает', en: 'quick attention that disappears fast' } },
      { en: 'the wheelchair and crutches', m: { uk: 'героїня повертається «зламаною», але сильнішою', ru: 'героиня возвращается «сломанной», но сильнее', en: 'she comes back “broken” but stronger' } },
    ],
  },
  'applause': {
    story: [
      { uk: 'Це зізнання артистки: вона живе заради моменту, коли зал аплодує. Оплески для неї як повітря.', ru: 'Это признание артистки: она живёт ради момента, когда зал аплодирует. Аплодисменты для неё как воздух.', en: 'It is an artist’s confession: she lives for the moment when the audience claps. Applause is like air to her.' },
      { uk: 'Пісня відповідає критикам, які казали, що її образи це «тільки маска». Гага каже: мої костюми й шоу і є я, це моє мистецтво.', ru: 'Песня отвечает критикам, которые говорили, что её образы это «только маска». Гага говорит: мои костюмы и шоу и есть я, это моё искусство.', en: 'The song answers critics who said her looks were “only a mask”. Gaga says: my costumes and shows are me, they are my art.' },
      { uk: 'Ідея альбому ARTPOP: межі між високим мистецтвом і поп-культурою зникли. Тому в кліпі вона то лебідь, то героїня німого кіно, то картина.', ru: 'Идея альбома ARTPOP: границы между высоким искусством и поп-культурой исчезли. Поэтому в клипе она то лебедь, то героиня немого кино, то картина.', en: 'The idea of ARTPOP: there are no borders between high art and pop culture. So in the video she is a swan, a silent-film star, a painting.' },
    ],
    codes: [
      { en: 'applause', m: { uk: 'любов і підтримка фанів', ru: 'любовь и поддержка фанатов', en: 'the fans’ love and support' } },
      { en: 'the stage', m: { uk: 'місце, де вона справжня', ru: 'место, где она настоящая', en: 'the place where she is real' } },
      { en: 'the swan', m: { uk: 'перетворення, як у казці про гидке каченя', ru: 'превращение, как в сказке о гадком утёнке', en: 'transformation, like in the ugly duckling story' } },
    ],
  },
  'rain-on-me': {
    story: [
      { uk: 'Під веселим танцювальним ритмом сховані сльози. Дощ у пісні означає біль, і героїні звертаються до нього: давай, лий.', ru: 'Под весёлым танцевальным ритмом спрятаны слёзы. Дождь в песне означает боль, и героини обращаются к нему: давай, лей.', en: 'Tears are hidden under the happy dance beat. Rain in the song means pain, and the singers speak to it: come on, pour.' },
      { uk: 'Головна думка: так, мені боляче, але я жива, і це вже перемога. Краще відчувати все, ніж нічого.', ru: 'Главная мысль: да, мне больно, но я жива, и это уже победа. Лучше чувствовать всё, чем ничего.', en: 'The main idea: yes, it hurts, but I’m alive, and that is already a win. Better to feel everything than nothing.' },
      { uk: 'Гага говорила, що пісня про сльози, а також про те, як люди «топлять» біль. Обидві співачки пережили важкі роки, тому дует звучить як підтримка двох подруг.', ru: 'Гага говорила, что песня о слезах, а также о том, как люди «топят» боль. Обе певицы пережили тяжёлые годы, поэтому дуэт звучит как поддержка двух подруг.', en: 'Gaga said the song is about tears and about how people try to drown their pain. Both singers had very hard years, so the duet sounds like two friends supporting each other.' },
    ],
    codes: [
      { en: 'rain', m: { uk: 'сльози, біль', ru: 'слёзы, боль', en: 'tears, pain' } },
      { en: 'dancing', m: { uk: 'життя продовжується попри все', ru: 'жизнь продолжается вопреки всему', en: 'life goes on no matter what' } },
      { en: 'Chromatica', m: { uk: 'вигадана планета, де музика лікує', ru: 'выдуманная планета, где музыка лечит', en: 'an imaginary planet where music heals' } },
    ],
  },
  'hold-my-hand': {
    story: [
      { uk: 'Пісня звучить як обіцянка: я не піду, поки не зрозумію, що з тобою. Плач скільки треба, тільки не відпускай мою руку.', ru: 'Песня звучит как обещание: я не уйду, пока не пойму, что с тобой. Плачь сколько нужно, только не отпускай мою руку.', en: 'The song is a promise: I won’t leave until I understand what is wrong. Cry as much as you need, just don’t let go of my hand.' },
      { uk: 'Гага працювала над нею кілька років і назвала її «любовним листом до світу» після дуже важкого часу. Вона думала про людей, які почуваються самотніми і вірять, що вже не буде добре.', ru: 'Гага работала над ней несколько лет и назвала её «любовным письмом миру» после очень тяжёлого времени. Она думала о людях, которые чувствуют себя одинокими и верят, что уже не будет хорошо.', en: 'Gaga worked on it for several years and called it a love letter to the world after a very hard time. She was thinking about people who feel alone and think things won’t be OK again.' },
      { uk: 'У фільмі пісня звучить як тема дружби й втрати: льотчики літають парами і прикривають один одного. Тримати за руку означає бути чиїмось напарником.', ru: 'В фильме песня звучит как тема дружбы и потери: лётчики летают парами и прикрывают друг друга. Держать за руку значит быть чьим-то напарником.', en: 'In the film the song is about friendship and loss: pilots fly in pairs and protect each other. Holding a hand means being someone’s wingman.' },
    ],
    codes: [
      { en: 'a hand', m: { uk: 'підтримка, присутність поруч', ru: 'поддержка, присутствие рядом', en: 'support, being there' } },
      { en: 'the sky and planes', m: { uk: 'свобода і ризик', ru: 'свобода и риск', en: 'freedom and risk' } },
      { en: 'the sunset at the end of the video', m: { uk: 'прощання і надія водночас', ru: 'прощание и надежда одновременно', en: 'a goodbye and hope at the same time' } },
    ],
  },
  'abracadabra': {
    story: [
      { uk: 'Пісня як заклинання: магічні слова повторюються, а ритм затягує, ніби тебе зачарували.', ru: 'Песня как заклинание: магические слова повторяются, а ритм затягивает, будто тебя заколдовали.', en: 'The song is like a spell: the magic words repeat and the beat pulls you in as if you were bewitched.' },
      { uk: 'У кліпі танцювальна битва між героїнею в білому і загадковою жінкою в червоному. Гага пояснювала: жінка в червоному це твій внутрішній голос, який тебе випробовує.', ru: 'В клипе танцевальная битва между героиней в белом и загадочной женщиной в красном. Гага объясняла: женщина в красном это твой внутренний голос, который тебя испытывает.', en: 'The video is a dance battle between Gaga in white and a mysterious woman in red. Gaga said the woman in red is your inner voice that tests you.' },
      { uk: 'Головна ідея: не просто виживати, а жити на повну. Треба танцювати, тобто діяти, навіть коли страшно.', ru: 'Главная идея: не просто выживать, а жить на полную. Нужно танцевать, то есть действовать, даже когда страшно.', en: 'The main idea: not just survive, but really live. You have to dance, which means act, even when you are scared.' },
      { uk: 'Фанати помітили відсилання до її старих кліпів 2010 року: схожі костюми, хрести, хореографія. Це ніби повернення «тієї самої» Гаги.', ru: 'Фанаты заметили отсылки к её старым клипам 2010 года: похожие костюмы, кресты, хореография. Это будто возвращение «той самой» Гаги.', en: 'Fans noticed references to her 2010 videos: similar costumes, crosses, choreography. It feels like the return of the “classic” Gaga.' },
    ],
    codes: [
      { en: 'abracadabra', m: { uk: 'магія, яка змінює твою реальність', ru: 'магия, которая меняет твою реальность', en: 'magic that changes your reality' } },
      { en: 'the lady in red', m: { uk: 'внутрішній голос, сумніви, випробування', ru: 'внутренний голос, сомнения, испытание', en: 'your inner voice, doubts, a test' } },
      { en: 'the dance battle', m: { uk: 'боротьба світлої і темної сторони', ru: 'борьба светлой и тёмной стороны', en: 'the fight between the light and dark side' } },
      { en: 'white and red', m: { uk: 'чистота і пристрасть, спокій і небезпека', ru: 'чистота и страсть, покой и опасность', en: 'purity and passion, calm and danger' } },
    ],
  },
  'shallow': {
    story: [
      { uk: 'Пісня побудована на образі води. Мілина (shallow) це безпечне, але порожнє життя. Глибина це справжні почуття, ризик і мистецтво.', ru: 'Песня построена на образе воды. Мелководье (shallow) это безопасная, но пустая жизнь. Глубина это настоящие чувства, риск и искусство.', en: 'The song is built on the image of water. The shallow is a safe but empty life. The deep is real feelings, risk and art.' },
      { uk: 'Спершу співає Джек: він питає, чи щаслива вона в такому світі, і зізнається, що сам почувається порожнім. Потім Еллі відповідає: вона готова пірнути глибоко і більше не боятися.', ru: 'Сначала поёт Джек: он спрашивает, счастлива ли она в таком мире, и признаётся, что сам чувствует себя пустым. Потом Элли отвечает: она готова нырнуть глубоко и больше не бояться.', en: 'First Jack sings: he asks if she is happy in this world and admits he feels empty. Then Ally answers: she is ready to dive deep and not be afraid any more.' },
      { uk: 'У фільмі «Народження зірки» це момент, коли Еллі вперше виходить на велику сцену. Пісня про сміливість показати себе світу.', ru: 'В фильме «Звезда родилась» это момент, когда Элли впервые выходит на большую сцену. Песня о смелости показать себя миру.', en: 'In “A Star Is Born” it is the moment when Ally first goes on a big stage. The song is about the courage to show yourself to the world.' },
    ],
    codes: [
      { en: 'shallow', m: { uk: 'мілкий; поверхневий (про людину чи життя)', ru: 'мелкий; поверхностный (о человеке или жизни)', en: 'not deep; superficial' } },
      { en: 'the deep end', m: { uk: 'глибока частина басейну; складне, ризиковане', ru: 'глубокая часть бассейна; сложное, рискованное', en: 'the deep part of a pool; something hard and risky' } },
      { en: 'the stage', m: { uk: 'той самий «стрибок у глибину»', ru: 'тот самый «прыжок в глубину»', en: 'the real “jump into the deep”' } },
    ],
  },
  'born-this-way': {
    story: [
      { uk: 'Гімн прийняття себе: ти не помилка, ти народився саме таким, і це нормально.', ru: 'Гимн принятия себя: ты не ошибка, ты родился именно таким, и это нормально.', en: 'An anthem of self-acceptance: you are not a mistake, you were born this way and that is OK.' },
      { uk: 'Пісня перелічує різні відмінності між людьми: зовнішність, походження, орієнтацію, обставини життя. Висновок один: усі вони заслуговують на повагу.', ru: 'Песня перечисляет разные различия между людьми: внешность, происхождение, ориентацию, обстоятельства жизни. Вывод один: все они заслуживают уважения.', en: 'The song lists many differences between people: looks, background, orientation, life situations. The conclusion is the same: everyone deserves respect.' },
      { uk: 'Кліп починається з фантастичного «маніфесту» про народження нової раси без упереджень. Гага хотіла, щоб пісня стала гімном для всіх, кого цькують за відмінність.', ru: 'Клип начинается с фантастического «манифеста» о рождении новой расы без предрассудков. Гага хотела, чтобы песня стала гимном для всех, кого травят за непохожесть.', en: 'The video starts with a fantasy “manifesto” about the birth of a new race without prejudice. Gaga wanted the song to be an anthem for everyone who is bullied for being different.' },
    ],
    codes: [
      { en: 'born this way', m: { uk: 'це частина мене, а не вибір чи помилка', ru: 'это часть меня, а не выбор и не ошибка', en: 'it is part of me, not a choice or a mistake' } },
      { en: 'the egg', m: { uk: 'народження нової себе (Гага приїхала на «Греммі» в яйці)', ru: 'рождение новой себя (Гага приехала на «Грэмми» в яйце)', en: 'the birth of a new self (Gaga arrived at the Grammys in an egg)' } },
      { en: 'the make-up and prosthetics', m: { uk: 'дивність як сила', ru: 'странность как сила', en: 'being strange as a strength' } },
    ],
  },
  'million-reasons': {
    story: [
      { uk: 'Тиха балада про стосунки, які тріщать. У героїні багато причин піти, і вона просить лише одну причину, щоб залишитися.', ru: 'Тихая баллада об отношениях, которые трещат. У героини много причин уйти, и она просит лишь одну причину, чтобы остаться.', en: 'A quiet ballad about a relationship that is breaking. She has lots of reasons to leave and asks for just one reason to stay.' },
      { uk: 'Вона не кричить і не звинувачує. Вона втомилася і молиться, щоб знайти сили. Це пісня про вразливість і чесність із собою.', ru: 'Она не кричит и не обвиняет. Она устала и молится, чтобы найти силы. Это песня об уязвимости и честности с собой.', en: 'She doesn’t shout or blame. She is tired and prays for strength. It is a song about being vulnerable and honest with yourself.' },
      { uk: 'Альбом «Joanne» названо на честь тітки Гаги, яка рано померла. Тому вся платівка більш особиста й проста, ніж її танцювальні хіти.', ru: 'Альбом «Joanne» назван в честь тёти Гаги, которая рано умерла. Поэтому вся пластинка более личная и простая, чем её танцевальные хиты.', en: 'The album “Joanne” is named after Gaga’s aunt who died young. That is why the album is more personal and simple than her dance hits.' },
    ],
    codes: [
      { en: 'a million reasons', m: { uk: 'дуже багато причин піти', ru: 'очень много причин уйти', en: 'so many reasons to leave' } },
      { en: 'one good reason', m: { uk: 'надія, яка ще жива', ru: 'надежда, которая ещё жива', en: 'hope that is still alive' } },
      { en: 'praying', m: { uk: 'пошук сили, коли власна вже закінчилася', ru: 'поиск силы, когда своя уже закончилась', en: 'looking for strength when you have none left' } },
    ],
  },
  'always-remember-us-this-way': {
    story: [
      { uk: 'Пісня Еллі з фільму «Народження зірки» про момент щастя, який хочеться зберегти назавжди: запам’ятай нас саме такими.', ru: 'Песня Элли из фильма «Звезда родилась» о моменте счастья, который хочется сохранить навсегда: запомни нас именно такими.', en: 'Ally’s song from “A Star Is Born” about a happy moment she wants to keep forever: remember us just like this.' },
      { uk: 'Вона ніби вже передчуває, що щастя не триватиме довго. Тому пісня солодка і сумна водночас.', ru: 'Она будто уже предчувствует, что счастье не продлится долго. Поэтому песня сладкая и грустная одновременно.', en: 'She seems to feel that the happiness won’t last. That is why the song is sweet and sad at the same time.' },
      { uk: 'Після фіналу фільму пісня звучить як прощання. Глядачі розуміють, чому вона просила пам’ятати саме цей момент.', ru: 'После финала фильма песня звучит как прощание. Зрители понимают, почему она просила помнить именно этот момент.', en: 'After the end of the film the song sounds like a goodbye. The audience understands why she wanted to remember that moment.' },
    ],
    codes: [
      { en: 'this way', m: { uk: 'саме такими, як зараз', ru: 'именно такими, как сейчас', en: 'exactly as we are now' } },
      { en: 'the sunset and the sky', m: { uk: 'красивий момент, що минає', ru: 'красивый момент, который уходит', en: 'a beautiful moment that is passing' } },
      { en: 'memory', m: { uk: 'єдиний спосіб зберегти щастя', ru: 'единственный способ сохранить счастье', en: 'the only way to keep happiness' } },
    ],
  },
  'die-with-a-smile': {
    story: [
      { uk: 'Пісня про кохання, сильніше за страх. Якщо завтра кінець світу, двоє хочуть провести останні хвилини разом і піти з посмішкою.', ru: 'Песня о любви, которая сильнее страха. Если завтра конец света, двое хотят провести последние минуты вместе и уйти с улыбкой.', en: 'A song about love that is stronger than fear. If the world ends tomorrow, two people want to spend the last minutes together and go with a smile.' },
      { uk: 'Це не про смерть, а про те, що головне в житті. Коли все інше зникає, залишається людина поруч.', ru: 'Это не о смерти, а о том, что главное в жизни. Когда всё остальное исчезает, остаётся человек рядом.', en: 'It is not about death but about what really matters. When everything else is gone, the person next to you is still there.' },
      { uk: 'Стиль ретро, як у балад 70-х: гітара, фортепіано, два голоси. У кліпі Гага і Бруно Марс виступають, як на старому телешоу.', ru: 'Стиль ретро, как у баллад 70-х: гитара, фортепиано, два голоса. В клипе Гага и Бруно Марс выступают, как на старом телешоу.', en: 'Retro style like 1970s ballads: guitar, piano, two voices. In the video Gaga and Bruno Mars perform like on an old TV show.' },
    ],
    codes: [
      { en: 'the end of the world', m: { uk: 'крайня ситуація, яка показує, що для тебе важливо', ru: 'крайняя ситуация, которая показывает, что для тебя важно', en: 'an extreme situation that shows what matters to you' } },
      { en: 'a smile', m: { uk: 'спокій і щастя поруч із коханою людиною', ru: 'покой и счастье рядом с любимым человеком', en: 'peace and happiness next to the one you love' } },
      { en: 'the old TV show style', m: { uk: 'вічне кохання, як у старих фільмах', ru: 'вечная любовь, как в старых фильмах', en: 'timeless love, like in old films' } },
    ],
  },
};
