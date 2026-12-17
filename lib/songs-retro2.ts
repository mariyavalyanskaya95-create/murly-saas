// Хіти 80-х і 90-х, частина 2 (17.12): Ace of Base та інші. Тексти пісень НЕ публікуємо: тільки власний переказ змісту, вирази й приклади.
import type { Song } from './songs';
import type { SongDeep } from './songs-deep';
import type { SongMeaning } from './songs-gaga';

const d = (en: string, uk: string, ru: string, enm: string, story: [string, string, string], ex: string[], similar?: string[]) => ({ en, m: { uk, ru, en: enm }, story: { uk: story[0], ru: story[1], en: story[2] }, ex, similar });
const L = (uk: string, ru: string, en: string) => ({ uk, ru, en });

export const SONGS_RETRO2: Song[] = [
  {
    id: 'the-sign', artist: 'Ace of Base', title: 'The Sign', yt: 'iqu132vTl5Y', year: 1993, level: 'A2', age: 'teens',
    about: L('Героїня нарешті прозріла: стосунки, які тримали її на місці, скінчилися, і вона бачить «знак», що час іти далі й жити по-новому.', 'Героиня наконец прозрела: отношения, которые держали её на месте, закончились, и она видит «знак», что пора идти дальше и жить по-новому.', 'The singer finally sees clearly: a relationship that held her back is over, and she sees a “sign” that it’s time to move on and start a new life.'),
    grammar: L('Present Perfect для змін, які видно зараз: I have changed. She has found a new job. I’ve never felt so free.', 'Present Perfect для перемен, которые видны сейчас: I have changed. She has found a new job. I’ve never felt so free.', 'Present Perfect for changes you can see now: I have changed. She has found a new job. I’ve never felt so free.'),
    phrases: [
      { en: 'a sign', m: L('знак', 'знак', 'something that shows you what will happen'), ex: 'A rainbow after the storm felt like a good sign.' },
      { en: 'to open your eyes', m: L('прозріти, зрозуміти правду', 'прозреть, понять правду', 'finally see the truth'), ex: 'That trip really opened my eyes.' },
      { en: 'to move on', m: L('йти далі, відпустити минуле', 'двигаться дальше, отпустить прошлое', 'stop thinking about the past'), ex: 'It was hard, but she moved on.' },
      { en: 'to be happy on your own', m: L('бути щасливим самому', 'быть счастливым одному', 'be happy without a partner'), ex: 'He learned to be happy on his own.' },
      { en: 'a new life', m: L('нове життя', 'новая жизнь', 'a fresh start'), ex: 'They moved to Lisbon to start a new life.' },
    ],
    talk: ['Do you believe in signs?', 'When did you last start something new?', 'Is it easy for you to move on after a break-up or a big change?'],
  },
  {
    id: 'all-that-she-wants', artist: 'Ace of Base', title: 'All That She Wants', yt: 'd73tiBBzvFM', year: 1992, level: 'B1', age: 'teens',
    about: L('Портрет жінки, яка вийшла з невдалих стосунків і тепер шукає нового кохання на своїх умовах. Слово «baby» тут грає двома значеннями: і дитина, і коханий.', 'Портрет женщины, которая вышла из неудачных отношений и теперь ищет новую любовь на своих условиях. Слово «baby» здесь играет двумя значениями: и ребёнок, и любимый.', 'A portrait of a woman who has left a bad relationship and is now looking for new love on her own terms. The word “baby” plays with two meanings here: a child and a lover.'),
    grammar: L('Want + людина + to + дієслово: She wants him to stay. I want you to listen. Не кажемо «I want that you…».', 'Want + человек + to + глагол: She wants him to stay. I want you to listen. Не говорим «I want that you…».', 'Want + person + to + verb: She wants him to stay. I want you to listen. We don’t say “I want that you…”.'),
    phrases: [
      { en: 'to be looking for', m: L('шукати', 'искать', 'try to find'), ex: 'I’m looking for a flat near the sea.' },
      { en: 'to be lonely', m: L('бути самотнім', 'быть одиноким', 'feel sad because you are alone'), ex: 'She felt lonely in the big city.' },
      { en: 'to get over someone', m: L('пережити розрив', 'пережить расставание', 'stop feeling sad after a relationship ends'), ex: 'It took me a year to get over him.' },
      { en: 'on her own terms', m: L('на своїх умовах', 'на своих условиях', 'in the way she decides'), ex: 'She wants to work on her own terms.' },
      { en: 'baby', m: L('малюк; коханий (розмовне)', 'малыш; любимый (разговорное)', 'a small child; a lover (informal)'), ex: 'Come on, baby, we’re late!' },
    ],
    talk: ['What do people look for in a new partner?', 'Is it better to be alone or in the wrong relationship?', 'Why do Swedish bands write so many hits?'],
  },
  {
    id: 'what-is-love', artist: 'Haddaway', title: 'What Is Love', yt: 'HEXWRTEbj1I', year: 1993, level: 'A2', age: 'teens',
    about: L('Найпростіше і найскладніше питання: що таке кохання? Герой хоче бути з людиною, але просить не ранити його й не грати з його почуттями.', 'Самый простой и самый сложный вопрос: что такое любовь? Герой хочет быть с человеком, но просит не ранить его и не играть с его чувствами.', 'The simplest and hardest question: what is love? The singer wants to be with someone, but asks them not to hurt him or play with his feelings.'),
    grammar: L('Заперечний наказовий спосіб: Don’t + дієслово. Don’t go. Don’t be late. Don’t worry about it.', 'Отрицательное повелительное наклонение: Don’t + глагол. Don’t go. Don’t be late. Don’t worry about it.', 'Negative imperatives: Don’t + verb. Don’t go. Don’t be late. Don’t worry about it.'),
    phrases: [
      { en: 'to hurt someone', m: L('ранити, робити боляче', 'ранить, делать больно', 'make someone feel pain'), ex: 'I didn’t want to hurt your feelings.' },
      { en: 'to play games', m: L('грати в ігри, хитрувати в стосунках', 'играть в игры, хитрить в отношениях', 'not be honest about your feelings'), ex: 'I’m too old to play games. Tell me what you want.' },
      { en: 'to give your heart', m: L('віддати серце', 'отдать сердце', 'love someone completely'), ex: 'She gave her heart to the wrong person.' },
      { en: 'to know what to do', m: L('знати, що робити', 'знать, что делать', 'have an idea how to act'), ex: 'I honestly don’t know what to do.' },
      { en: 'to be through', m: L('покінчити з чимось', 'покончить с чем-то', 'have finished something'), ex: 'We’re through. I don’t want to see you again.' },
    ],
    talk: ['How would you answer the question “What is love?”', 'Which 90s dance song always makes you move?', 'Why do people “play games” in relationships?'],
  },
  {
    id: 'it-must-have-been-love', artist: 'Roxette', title: 'It Must Have Been Love', yt: 'k2C5TjS2sh4', year: 1990, level: 'B1', age: 'teens',
    about: L('Сумна балада після розставання: героїня лежить у тиші й розуміє, що те, що між ними було, мабуть, і було коханням. Тепер його немає.', 'Грустная баллада после расставания: героиня лежит в тишине и понимает, что то, что между ними было, наверное, и было любовью. Теперь её нет.', 'A sad ballad after a break-up: the singer lies in the silence and realises that what they had must have been love. Now it’s gone.'),
    grammar: L('Must have + V3 для впевненого припущення про минуле: It must have been love. He must have forgotten. Протилежне: can’t have + V3.', 'Must have + V3 для уверенного предположения о прошлом: It must have been love. He must have forgotten. Противоположное: can’t have + V3.', 'Must have + past participle for a confident guess about the past: It must have been love. He must have forgotten. The opposite: can’t have + past participle.'),
    phrases: [
      { en: 'it must have been', m: L('мабуть, це було', 'наверное, это было', 'I’m almost sure it was'), ex: 'It must have been a mistake.' },
      { en: 'to be over', m: L('закінчитися', 'закончиться', 'be finished'), ex: 'The holiday is over, back to work.' },
      { en: 'to wake up', m: L('прокинутися', 'проснуться', 'stop sleeping'), ex: 'I woke up at five and couldn’t sleep.' },
      { en: 'a whisper', m: L('шепіт', 'шёпот', 'a very quiet voice'), ex: 'She said it in a whisper.' },
      { en: 'to miss someone', m: L('сумувати за кимось', 'скучать по кому-то', 'feel sad because someone is not with you'), ex: 'I miss my grandma’s cooking.' },
    ],
    talk: ['Which films have the best love songs?', 'How do you feel when a relationship or friendship ends?', 'Do you listen to sad songs when you are sad?'],
  },
  {
    id: 'sweet-dreams', artist: 'Eurythmics', title: 'Sweet Dreams (Are Made of This)', yt: 'qeMFqkcPYcg', year: 1983, level: 'B1', age: 'teens',
    about: L('Холодна, гіпнотична пісня про те, що всі шукають чогось свого: хтось хоче використати інших, а хтось хоче, щоб його використали. Мрії в ній зовсім не солодкі.', 'Холодная, гипнотическая песня о том, что все ищут чего-то своего: кто-то хочет использовать других, а кто-то хочет, чтобы его использовали. Мечты в ней совсем не сладкие.', 'A cold, hypnotic song about how everyone is looking for something: some people want to use others, and some want to be used. The dreams in it aren’t sweet at all.'),
    grammar: L('Неозначені займенники: everybody, somebody, nobody, anything. Everybody is looking for something. Has anybody seen my keys?', 'Неопределённые местоимения: everybody, somebody, nobody, anything. Everybody is looking for something. Has anybody seen my keys?', 'Indefinite pronouns: everybody, somebody, nobody, anything. Everybody is looking for something. Has anybody seen my keys?'),
    phrases: [
      { en: 'sweet dreams', m: L('солодких снів; мрії', 'сладких снов; мечты', 'a goodnight wish; dreams'), ex: 'Goodnight, sweet dreams!' },
      { en: 'to be made of', m: L('бути зробленим з', 'быть сделанным из', 'consist of a material'), ex: 'This table is made of old wood.' },
      { en: 'to travel the world', m: L('подорожувати світом', 'путешествовать по миру', 'visit many countries'), ex: 'After university he travelled the world.' },
      { en: 'to use someone', m: L('використовувати когось', 'использовать кого-то', 'be with someone only for your benefit'), ex: 'He only calls me when he needs something. He’s using me.' },
      { en: 'to keep your head up', m: L('не вішати носа', 'не вешать нос', 'stay positive'), ex: 'Keep your head up, tomorrow is a new day.' },
    ],
    talk: ['What is everybody looking for in life, in your opinion?', 'Have you ever felt that someone was using you?', 'Do you remember your dreams in the morning?'],
  },
  {
    id: 'torn', artist: 'Natalie Imbruglia', title: 'Torn', yt: 'VV1XWJN3nJo', year: 1997, level: 'B1', age: 'teens',
    about: L('Героїня розчарувалася: людина, в яку вона вірила, виявилася зовсім іншою. Вона почувається «розірваною» і не знає, що тепер робити.', 'Героиня разочаровалась: человек, в которого она верила, оказался совсем другим. Она чувствует себя «разорванной» и не знает, что теперь делать.', 'The singer is disappointed: the person she believed in turned out to be completely different. She feels “torn” and doesn’t know what to do now.'),
    grammar: L('Прикметники на -ed і -ing: I’m disappointed (я відчуваю). The news is disappointing (так діє на інших). Bored / boring, tired / tiring.', 'Прилагательные на -ed и -ing: I’m disappointed (я чувствую). The news is disappointing (так действует на других). Bored / boring, tired / tiring.', 'Adjectives with -ed and -ing: I’m disappointed (how I feel). The news is disappointing (how it makes others feel). Bored / boring, tired / tiring.'),
    phrases: [
      { en: 'torn', m: L('розірваний; той, хто не може вибрати', 'разорванный; тот, кто не может выбрать', 'broken; unable to choose'), ex: 'I’m torn between the two jobs.' },
      { en: 'disappointed', m: L('розчарований', 'разочарованный', 'sad because something wasn’t as good as you hoped'), ex: 'We were disappointed with the hotel.' },
      { en: 'to turn out', m: L('виявитися', 'оказаться', 'be different from what you expected'), ex: 'The quiet new guy turned out to be really funny.' },
      { en: 'to be out of options', m: L('не мати вибору', 'не иметь выбора', 'have no choices left'), ex: 'The shop is closed, we’re out of options.' },
      { en: 'to let it go', m: L('відпустити', 'отпустить', 'stop worrying about something'), ex: 'It’s in the past. Let it go.' },
    ],
    talk: ['Have you ever been disappointed in someone?', 'When did you last feel torn between two choices?', 'Do you know any songs that are covers but more famous than the original?'],
  },
  {
    id: 'losing-my-religion', artist: 'R.E.M.', title: 'Losing My Religion', yt: 'xwtdhWltSIg', year: 1991, level: 'B2', age: 'teens',
    about: L('Пісня не про віру. Назва це вираз з півдня США: «втрачати терпіння». Герой закоханий без взаємності, боїться, що сказав забагато, і не знає, чи його взагалі помітили.', 'Песня не о вере. Название это выражение с юга США: «терять терпение». Герой влюблён без взаимности, боится, что сказал слишком много, и не знает, заметили ли его вообще.', 'The song isn’t about faith. The title is a Southern US expression meaning “losing your temper”. The singer is in love without being loved back, fears he has said too much and doesn’t know if anyone noticed him.'),
    grammar: L('Too much / too many / enough: I said too much. There are too many people here. Did you sleep enough?', 'Too much / too many / enough: I said too much. There are too many people here. Did you sleep enough?', 'Too much / too many / enough: I said too much. There are too many people here. Did you sleep enough?'),
    phrases: [
      { en: 'to lose your temper', m: L('вийти з себе', 'выйти из себя', 'suddenly become very angry'), ex: 'Dad lost his temper when the car broke down again.' },
      { en: 'to say too much', m: L('сказати забагато', 'сказать слишком много', 'tell more than you should'), ex: 'I think I said too much at the party.' },
      { en: 'the spotlight', m: L('світло прожектора, центр уваги', 'свет прожектора, центр внимания', 'the centre of attention'), ex: 'He hates being in the spotlight.' },
      { en: 'to try to keep up', m: L('намагатися встигати', 'пытаться успевать', 'try to go as fast as others'), ex: 'I’m trying to keep up with the news.' },
      { en: 'a dream', m: L('сон, мрія', 'сон, мечта', 'pictures in your head when you sleep; a hope'), ex: 'It was all just a dream.' },
    ],
    talk: ['What makes you lose your temper?', 'Have you ever said too much and regretted it?', 'Do song titles sometimes mislead people? Give an example.'],
  },
  {
    id: 'careless-whisper', artist: 'George Michael', title: 'Careless Whisper', yt: 'izGwDsrQ1eQ', year: 1984, level: 'B2', age: 'teens',
    about: L('Пісня-каяття: герой зрадив і тепер не може дивитися коханій в очі. Він знає, що більше ніколи не танцюватиме так, як раніше, бо довіру не повернути.', 'Песня-раскаяние: герой изменил и теперь не может смотреть любимой в глаза. Он знает, что больше никогда не будет танцевать как раньше, потому что доверие не вернуть.', 'A song of regret: the singer has cheated and now can’t look his partner in the eye. He knows he’ll never dance the same way again, because trust can’t be brought back.'),
    grammar: L('Жаль про минуле: I should have told the truth. I wish I hadn’t done it. If I had known, I would have stayed.', 'Сожаление о прошлом: I should have told the truth. I wish I hadn’t done it. If I had known, I would have stayed.', 'Regret about the past: I should have told the truth. I wish I hadn’t done it. If I had known, I would have stayed.'),
    phrases: [
      { en: 'careless', m: L('необережний', 'неосторожный', 'not thinking about the results'), ex: 'One careless comment ruined the evening.' },
      { en: 'guilty', m: L('винний; з почуттям провини', 'виноватый; с чувством вины', 'feeling bad because you did something wrong'), ex: 'I feel guilty about eating all the cake.' },
      { en: 'to cheat on someone', m: L('зраджувати комусь', 'изменять кому-то', 'have a secret relationship with another person'), ex: 'She found out he was cheating on her.' },
      { en: 'to look someone in the eye', m: L('дивитися в очі', 'смотреть в глаза', 'face someone honestly'), ex: 'Look me in the eye and tell me the truth.' },
      { en: 'to waste a chance', m: L('змарнувати шанс', 'упустить шанс', 'lose an opportunity'), ex: 'Don’t waste this chance, it won’t come again.' },
    ],
    talk: ['Can you forgive someone who cheated?', 'Which saxophone or guitar intro do you recognise in one second?', 'What do you regret not doing?'],
  },
];

export const DEEP_RETRO2: Record<string, SongDeep> = {
  'the-sign': {
    intro: L('Вирази про зміни, нові початки й прозріння. Їх легко використати, коли розповідаєш про переїзд, нову роботу чи розставання.', 'Выражения о переменах, новых началах и прозрении. Их легко использовать, когда рассказываешь о переезде, новой работе или расставании.', 'Phrases about change, new starts and seeing clearly. Easy to use when you talk about a move, a new job or a break-up.'),
    phrases: [
      d('to see the light', 'прозріти, нарешті зрозуміти', 'прозреть, наконец понять', 'finally understand', ['Наче в темній кімнаті ввімкнули світло: раптом усе ясно.', 'Как будто в тёмной комнате включили свет: вдруг всё ясно.', 'Like switching on a light in a dark room: suddenly everything is clear.'], ['After years in the wrong job, she finally saw the light.']),
      d('a fresh start', 'новий початок', 'новый старт', 'a chance to begin again', ['Fresh це свіжий: як чистий аркуш.', 'Fresh это свежий: как чистый лист.', 'Fresh means new and clean, like a blank page.'], ['New Year always feels like a fresh start.']),
      d('to leave something behind', 'залишити в минулому', 'оставить в прошлом', 'go away from something and not take it with you', ['Behind це позаду. Те, що позаду, вже не тягне назад.', 'Behind это позади. То, что позади, уже не тянет назад.', 'Behind means at the back. What is behind you no longer holds you.'], ['She left her old life behind.']),
      d('to make a change', 'змінити щось', 'изменить что-то', 'do something differently', ['Часто кажуть: It’s time to make a change.', 'Часто говорят: It’s time to make a change.', 'People often say: It’s time to make a change.'], ['I want to make a change in my diet.']),
      d('to feel free', 'почуватися вільним', 'чувствовать себя свободным', 'have no limits', ['Feel free to… ще й ввічливе «не соромтеся»: Feel free to ask.', 'Feel free to… ещё и вежливое «не стесняйтесь»: Feel free to ask.', 'Feel free to… is also a polite “please do”: Feel free to ask.'], ['On holiday I feel completely free.']),
    ],
    culture: [
      L('Ace of Base це шведський гурт з Гетеборга. «The Sign» вийшла 1993 року.', 'Ace of Base это шведская группа из Гётеборга. «The Sign» вышла в 1993 году.', 'Ace of Base is a Swedish band from Gothenburg. “The Sign” came out in 1993.'),
      L('У США пісня шість тижнів була першою і стала найпопулярнішою піснею 1994 року за підсумками Billboard.', 'В США песня шесть недель была первой и стала самой популярной песней 1994 года по итогам Billboard.', 'In the US the song spent six weeks at number one and was Billboard’s top song of 1994.'),
      L('Гурт поєднував поп, реґі й денс: цей легкий «шведський» звук упізнають з перших секунд.', 'Группа соединяла поп, регги и дэнс: этот лёгкий «шведский» звук узнают с первых секунд.', 'The band mixed pop, reggae and dance; people recognise that light “Swedish” sound in seconds.'),
    ],
  },
  'all-that-she-wants': {
    intro: L('Розмовні вирази про пошук пари, самотність і нові стосунки. Корисно для серіалів і дружніх розмов.', 'Разговорные выражения о поиске пары, одиночестве и новых отношениях. Полезно для сериалов и дружеских разговоров.', 'Everyday phrases about looking for a partner, loneliness and new relationships. Useful for series and chats with friends.'),
    phrases: [
      d('to be single', 'бути без пари', 'быть без пары', 'not have a partner', ['Single це і «один», і «неодружений». Single room: одномісний номер.', 'Single это и «один», и «не в браке». Single room: одноместный номер.', 'Single means one, and also not married or in a relationship. A single room is for one person.'], ['She’s been single for two years and loves it.']),
      d('to go on a date', 'піти на побачення', 'пойти на свидание', 'meet someone romantically', ['Date це і дата, і побачення.', 'Date это и дата, и свидание.', 'Date means a day of the month and also a romantic meeting.'], ['They went on a date to a jazz bar.']),
      d('to fall for someone', 'закохатися', 'влюбиться', 'start to love someone', ['Fall це падати: закохатися наче «впасти».', 'Fall это падать: влюбиться как будто «упасть».', 'Fall means to drop down: falling in love feels like falling.'], ['I fell for him the moment he laughed.']),
      d('to break up', 'розійтися', 'расстаться', 'end a relationship', ['Break це ламати: стосунки «ламаються».', 'Break это ломать: отношения «ломаются».', 'Break means to damage: the relationship breaks.'], ['They broke up after five years.']),
      d('a heartbreaker', 'серцеїд, серцеїдка', 'сердцеед, сердцеедка', 'someone who makes others fall in love and then leaves', ['Break + heart: той, хто розбиває серця.', 'Break + heart: тот, кто разбивает сердца.', 'Break + heart: someone who breaks hearts.'], ['Be careful, he’s a real heartbreaker.']),
    ],
    culture: [
      L('«All That She Wants» вийшла 1992 року на дебютному альбомі Ace of Base і стала першою у Великій Британії та багатьох країнах Європи.', '«All That She Wants» вышла в 1992 году на дебютном альбоме Ace of Base и стала первой в Великобритании и многих странах Европы.', '“All That She Wants” came out in 1992 on Ace of Base’s first album and went to number one in the UK and many European countries.'),
      L('Повільний реґі-ритм тоді звучав незвично для поп-хіта, і саме він зробив пісню впізнаваною.', 'Медленный регги-ритм тогда звучал непривычно для поп-хита, и именно он сделал песню узнаваемой.', 'Its slow reggae beat was unusual for a pop hit at the time, and that made the song stand out.'),
      L('Через цю пісню гурт помітили в Америці, і вже наступного року вийшов «The Sign».', 'Благодаря этой песне группу заметили в Америке, и уже в следующем году вышел «The Sign».', 'This song got the band noticed in America, and the next year “The Sign” came out.'),
    ],
  },
  'what-is-love': {
    intro: L('Вирази про почуття, біль і чесність у стосунках. Плюс трохи історії денс-музики 90-х.', 'Выражения о чувствах, боли и честности в отношениях. Плюс немного истории дэнс-музыки 90-х.', 'Phrases about feelings, hurt and honesty in relationships, plus a bit of 90s dance history.'),
    phrases: [
      d('to fall in love', 'закохатися', 'влюбиться', 'start loving someone', ['In love: закоханий. Fall in love with someone: закохатися в когось (з with!).', 'In love: влюблённый. Fall in love with someone: влюбиться в кого-то (с with!).', 'In love is the state. Fall in love with someone (use with!).'], ['They fell in love on a train.']),
      d('to be hurt', 'бути ображеним, ображатися', 'быть обиженным, обижаться', 'feel emotional pain', ['Hurt може бути фізично (My leg hurts) і емоційно (I’m hurt).', 'Hurt бывает физически (My leg hurts) и эмоционально (I’m hurt).', 'Hurt can be physical (My leg hurts) or emotional (I’m hurt).'], ['I was hurt that you didn’t call.']),
      d('to be honest', 'бути чесним; чесно кажучи', 'быть честным; честно говоря', 'tell the truth', ['To be honest на початку речення означає «чесно кажучи».', 'To be honest в начале предложения значит «честно говоря».', 'At the start of a sentence, to be honest means “frankly”.'], ['To be honest, I didn’t like the film.']),
      d('to give it a try', 'спробувати', 'попробовать', 'try something', ['Try як іменник: give it a try, have a try.', 'Try как существительное: give it a try, have a try.', 'Try as a noun: give it a try, have a try.'], ['I’ve never danced salsa, but I’ll give it a try.']),
      d('a dance floor', 'танцпол', 'танцпол', 'the place in a club where people dance', ['На денс-хітах 90-х танцпол заповнювався за секунду.', 'На дэнс-хитах 90-х танцпол заполнялся за секунду.', 'With 90s dance hits the dance floor filled up in a second.'], ['Everyone ran to the dance floor when the song started.']),
    ],
    culture: [
      L('Хаддавей народився у Тринідаді й Тобаго, а прославився в Німеччині. «What Is Love» вийшла 1993 року.', 'Хаддауэй родился в Тринидаде и Тобаго, а прославился в Германии. «What Is Love» вышла в 1993 году.', 'Haddaway was born in Trinidad and Tobago and became famous in Germany. “What Is Love” came out in 1993.'),
      L('Пісня стала символом євроденсу і посіла перші місця в багатьох країнах Європи.', 'Песня стала символом евроденса и заняла первые места во многих странах Европы.', 'The song became a symbol of Eurodance and topped the charts in many European countries.'),
      L('Наприкінці 90-х вона знову стала популярною завдяки комедійним скетчам, де герої в клубі синхронно кивають головою під цей біт.', 'В конце 90-х она снова стала популярной благодаря комедийным скетчам, где герои в клубе синхронно кивают головой под этот бит.', 'In the late 90s it became popular again thanks to comedy sketches where two guys in a club nod their heads to the beat.'),
    ],
  },
  'it-must-have-been-love': {
    intro: L('Як говорити про минуле з упевненістю і без: must have, might have, can’t have. Ідеально для розмов про стосунки і загадки.', 'Как говорить о прошлом с уверенностью и без: must have, might have, can’t have. Идеально для разговоров об отношениях и загадках.', 'How to talk about the past with and without certainty: must have, might have, can’t have. Perfect for talking about relationships and mysteries.'),
    phrases: [
      d('must have done', 'мабуть, зробив (впевнено)', 'наверное, сделал (уверенно)', 'I’m almost sure someone did it', ['Must have: доказів немає, але ти майже впевнений.', 'Must have: доказательств нет, но ты почти уверен.', 'Must have: no proof, but you’re almost sure.'], ['The road is wet. It must have rained.']),
      d('might have done', 'можливо, зробив', 'возможно, сделал', 'maybe someone did it', ['Might have: шанс десь п’ятдесят на п’ятдесят.', 'Might have: шанс примерно пятьдесят на пятьдесят.', 'Might have: about a fifty-fifty chance.'], ['She might have missed the bus.']),
      d('can’t have done', 'не може бути, щоб зробив', 'не может быть, чтобы сделал', 'I’m sure someone didn’t do it', ['Can’t have: ти впевнений, що цього не було.', 'Can’t have: ты уверен, что этого не было.', 'Can’t have: you’re sure it didn’t happen.'], ['He can’t have finished already, he only started at ten.']),
      d('to fade away', 'згасати, зникати', 'угасать, исчезать', 'slowly disappear', ['Fade: колір на сонці так само тьмяніє.', 'Fade: цвет на солнце так же тускнеет.', 'Fade is what colours do in the sun.'], ['Our friendship slowly faded away.']),
      d('to let someone in', 'впустити когось (у серце)', 'впустить кого-то (в сердце)', 'trust someone with your feelings', ['Буквально «впустити всередину», як у дім.', 'Буквально «впустить внутрь», как в дом.', 'Literally let someone come inside, like into a house.'], ['It took her a long time to let anyone in.']),
    ],
    culture: [
      L('Roxette це шведський дует: Пер Гессле і Марі Фредрікссон.', 'Roxette это шведский дуэт: Пер Гессле и Мари Фредрикссон.', 'Roxette is a Swedish duo: Per Gessle and Marie Fredriksson.'),
      L('Спершу пісня вийшла як різдвяний сингл у Швеції 1987 року, а світову славу отримала, коли прозвучала у фільмі «Красуня» (1990).', 'Сначала песня вышла как рождественский сингл в Швеции в 1987 году, а мировую славу получила, когда прозвучала в фильме «Красотка» (1990).', 'The song first came out as a Christmas single in Sweden in 1987 and became a world hit after it was used in the film Pretty Woman (1990).'),
      L('1990 року вона стала першою в американському чарті Billboard Hot 100.', 'В 1990 году она стала первой в американском чарте Billboard Hot 100.', 'In 1990 it reached number one on the US Billboard Hot 100.'),
    ],
  },
  'sweet-dreams': {
    intro: L('Слова про бажання, амбіції й те, як люди поводяться одне з одним. Пісня коротка, але дуже глибока.', 'Слова о желаниях, амбициях и том, как люди ведут себя друг с другом. Песня короткая, но очень глубокая.', 'Words about wishes, ambition and how people treat each other. The song is short but deep.'),
    phrases: [
      d('to look for', 'шукати', 'искать', 'try to find', ['Look for: шукати. Look after: доглядати. Look forward to: чекати з нетерпінням.', 'Look for: искать. Look after: заботиться. Look forward to: ждать с нетерпением.', 'Look for: try to find. Look after: take care of. Look forward to: be excited about.'], ['I’m looking for my glasses. Have you seen them?']),
      d('to take advantage of', 'скористатися (часто нечесно)', 'воспользоваться (часто нечестно)', 'use a situation or person for yourself', ['Може бути нейтрально (take advantage of the sale) і негативно (of a person).', 'Может быть нейтрально (take advantage of the sale) и негативно (of a person).', 'Neutral with things (take advantage of the sale), negative with people.'], ['Don’t let them take advantage of your kindness.']),
      d('to agree with', 'погоджуватися з', 'соглашаться с', 'have the same opinion', ['I agree with you. Не кажемо «I am agree».', 'I agree with you. Не говорим «I am agree».', 'I agree with you. We don’t say “I am agree”.'], ['I don’t agree with everything he says.']),
      d('to hold your head up high', 'тримати голову високо', 'держать голову высоко', 'be proud and confident', ['Так підбадьорюють після невдачі.', 'Так подбадривают после неудачи.', 'People say this to encourage you after a failure.'], ['You did your best, hold your head up high.']),
      d('a nightmare', 'кошмар', 'кошмар', 'a very bad dream; a terrible situation', ['Протилежність sweet dreams. The traffic was a nightmare: жахливі затори.', 'Противоположность sweet dreams. The traffic was a nightmare: ужасные пробки.', 'The opposite of sweet dreams. The traffic was a nightmare.'], ['Moving house with three cats was a nightmare.']),
    ],
    culture: [
      L('Eurythmics це британський дует: співачка Енні Леннокс і музикант Дейв Стюарт. Пісня вийшла 1983 року.', 'Eurythmics это британский дуэт: певица Энни Леннокс и музыкант Дейв Стюарт. Песня вышла в 1983 году.', 'Eurythmics is a British duo: singer Annie Lennox and musician Dave Stewart. The song came out in 1983.'),
      L('У США «Sweet Dreams» стала першою в чарті Billboard Hot 100.', 'В США «Sweet Dreams» стала первой в чарте Billboard Hot 100.', '“Sweet Dreams” went to number one on the US Billboard Hot 100.'),
      L('У кліпі Енні Леннокс у діловому костюмі й з коротким помаранчевим волоссям, а в залі для нарад стоїть корова. Образ став іконою 80-х.', 'В клипе Энни Леннокс в деловом костюме и с короткими оранжевыми волосами, а в зале для совещаний стоит корова. Образ стал иконой 80-х.', 'In the video Annie Lennox wears a business suit and short orange hair, and there’s a cow in the meeting room. The look became an 80s icon.'),
    ],
  },
  'torn': {
    intro: L('Слова про розчарування, сумніви й складний вибір. Їх часто чують у фільмах і щоденних розмовах.', 'Слова о разочаровании, сомнениях и трудном выборе. Их часто слышат в фильмах и повседневных разговорах.', 'Words about disappointment, doubt and hard choices that you often hear in films and everyday talk.'),
    phrases: [
      d('to be torn between', 'вагатися між', 'разрываться между', 'not be able to choose between two things', ['Torn від tear, рвати: тебе «тягне» у два боки.', 'Torn от tear, рвать: тебя «тянет» в две стороны.', 'Torn comes from tear: you are pulled two ways.'], ['I’m torn between pizza and sushi.']),
      d('to let someone down', 'підвести когось', 'подвести кого-то', 'disappoint someone', ['Down це вниз: людина чекала, а її «опустили».', 'Down это вниз: человек ждал, а его «опустили».', 'Down means lower: someone was hoping, and you dropped them.'], ['I’m sorry I let you down.']),
      d('to have doubts', 'мати сумніви', 'сомневаться', 'not be sure', ['Doubt читається «даут», літера b німа.', 'Doubt читается «даут», буква b немая.', 'In doubt the letter b is silent.'], ['I have doubts about this plan.']),
      d('to be fed up', 'набриднути, втомитися від чогось', 'надоесть, устать от чего-то', 'be tired of something', ['Fed це «нагодований»: наче наївся донесхочу.', 'Fed это «накормленный»: будто наелся до отвала.', 'Fed means given food: like being so full you can’t eat more.'], ['I’m fed up with this rain.']),
      d('a cover version', 'кавер, нова версія чужої пісні', 'кавер, новая версия чужой песни', 'a new recording of someone else’s song', ['Torn теж кавер: пісню співали до Наталі.', 'Torn тоже кавер: песню пели до Натали.', 'Torn is a cover too: other artists sang it before Natalie.'], ['Their cover version is better than the original.']),
    ],
    culture: [
      L('Наталі Імбрулья австралійка. До музики вона грала в популярному телесеріалі «Сусіди».', 'Натали Имбрулья австралийка. До музыки она играла в популярном телесериале «Соседи».', 'Natalie Imbruglia is Australian. Before music she acted in the popular TV series Neighbours.'),
      L('«Torn» вийшла 1997 року і стала одним з найбільших хітів кінця 90-х, хоча це кавер-версія пісні, яку записували інші виконавці раніше.', '«Torn» вышла в 1997 году и стала одним из самых больших хитов конца 90-х, хотя это кавер-версия песни, которую записывали другие исполнители раньше.', '“Torn” came out in 1997 and was one of the biggest hits of the late 90s, though it is a cover of a song other artists recorded earlier.'),
      L('У кліпі декорації квартири поступово розбирають прямо в кадрі, наче розвалюються й самі стосунки.', 'В клипе декорации квартиры постепенно разбирают прямо в кадре, будто разваливаются и сами отношения.', 'In the video the apartment set is slowly taken apart on camera, just like the relationship falls apart.'),
    ],
  },
  'losing-my-religion': {
    intro: L('Ідіоми про емоції, сором і нерозділене кохання. І цікавий приклад, як назва може ввести в оману.', 'Идиомы об эмоциях, стыде и неразделённой любви. И интересный пример, как название может ввести в заблуждение.', 'Idioms about emotions, embarrassment and love that isn’t returned, plus an example of a misleading title.'),
    phrases: [
      d('losing my religion', 'втрачаю терпіння (діалектне)', 'теряю терпение (диалектное)', 'losing my temper (Southern US)', ['Вираз з півдня США: людина на межі. Про релігію тут нічого.', 'Выражение с юга США: человек на грани. О религии здесь ничего.', 'A Southern US expression: you’re at the end of your patience. Nothing to do with religion.'], ['When the printer jammed again, I was losing my religion.']),
      d('to be at the end of your rope', 'бути на межі', 'быть на пределе', 'have no patience or strength left', ['Rope це мотузка: ти вже на самому кінці.', 'Rope это верёвка: ты уже на самом конце.', 'A rope: you’re holding the very end of it.'], ['After a week without sleep, I was at the end of my rope.']),
      d('to make a fool of yourself', 'виставити себе дурнем', 'выставить себя дураком', 'do something embarrassing', ['Fool: дурень. Часто кажуть після невдалого виступу чи танцю.', 'Fool: дурак. Часто говорят после неудачного выступления или танца.', 'A fool is a silly person. People say it after an embarrassing moment.'], ['I made a fool of myself at karaoke.']),
      d('unrequited love', 'нерозділене кохання', 'неразделённая любовь', 'love that is not returned', ['Книжне слово, але його люблять у піснях і статтях.', 'Книжное слово, но его любят в песнях и статьях.', 'A literary word, popular in songs and articles.'], ['The novel is about unrequited love.']),
      d('to second-guess', 'сумніватися в собі, перебирати варіанти', 'сомневаться в себе, перебирать варианты', 'doubt a decision after you make it', ['Second це «вдруге»: ти ще раз «вгадуєш» уже ухвалене рішення.', 'Second это «второй раз»: ты ещё раз «угадываешь» уже принятое решение.', 'You guess a second time about something already decided.'], ['Stop second-guessing yourself, it was a good choice.']),
    ],
    culture: [
      L('Пісня з альбому R.E.M. «Out of Time» (1991). Головний мотив зіграно на мандоліні, яку гітарист Пітер Бак тоді лише вчився опановувати.', 'Песня с альбома R.E.M. «Out of Time» (1991). Главный мотив сыгран на мандолине, которую гитарист Питер Бак тогда только учился осваивать.', 'The song is from R.E.M.’s album Out of Time (1991). The main riff is played on a mandolin, which guitarist Peter Buck was just learning at the time.'),
      L('Це найбільший хіт гурту в США, а кліп отримав кілька нагород MTV.', 'Это самый большой хит группы в США, а клип получил несколько наград MTV.', 'It is the band’s biggest US hit, and the video won several MTV awards.'),
      L('Співак Майкл Стайп пояснював, що пісня про те, як хтось боїться показати свої почуття і переживає, що сказав зайве.', 'Певец Майкл Стайп объяснял, что песня о том, как кто-то боится показать свои чувства и переживает, что сказал лишнее.', 'Singer Michael Stipe explained that the song is about someone afraid to show their feelings and worried they’ve said too much.'),
    ],
  },
  'careless-whisper': {
    intro: L('Мова провини, жалю й вибачень. Головна граматика тут should have і I wish.', 'Язык вины, сожаления и извинений. Главная грамматика здесь should have и I wish.', 'The language of guilt, regret and apologies. The key grammar here is should have and I wish.'),
    phrases: [
      d('should have done', 'варто було зробити', 'стоило сделать', 'it was the right thing, but you didn’t do it', ['Should have + V3: жаль про те, чого не зробив.', 'Should have + V3: сожаление о том, чего не сделал.', 'Should have + past participle: regret about something you didn’t do.'], ['I should have called you yesterday.']),
      d('I wish I hadn’t', 'шкода, що я це зробив', 'жаль, что я это сделал', 'I regret doing it', ['Після I wish про минуле ставимо Past Perfect.', 'После I wish о прошлом ставим Past Perfect.', 'After I wish about the past, use the past perfect.'], ['I wish I hadn’t said that.']),
      d('to feel guilty', 'відчувати провину', 'чувствовать вину', 'feel bad about something you did', ['Guilty ще й «винний» у суді.', 'Guilty ещё и «виновен» в суде.', 'Guilty also means responsible for a crime in court.'], ['I feel guilty when I skip the gym.']),
      d('to break someone’s trust', 'підірвати довіру', 'подорвать доверие', 'make someone stop trusting you', ['Trust легко зламати й дуже важко полагодити.', 'Доверие легко сломать и очень трудно починить.', 'Trust is easy to break and hard to fix.'], ['He broke her trust and she never forgave him.']),
      d('to face the music', 'відповісти за свої дії', 'ответить за свои поступки', 'accept the results of what you did', ['Буквально «повернутися обличчям до музики». Пасує до пісні з відомим саксофоном.', 'Буквально «повернуться лицом к музыке». Подходит к песне с известным саксофоном.', 'Literally turn and face the music. Fitting for a song with a famous saxophone.'], ['You broke the window, now go and face the music.']),
    ],
    culture: [
      L('Джордж Майкл написав пісню ще підлітком, а вийшла вона 1984 року.', 'Джордж Майкл написал песню ещё подростком, а вышла она в 1984 году.', 'George Michael wrote the song as a teenager, and it came out in 1984.'),
      L('Вона стала першою і у Великій Британії, і в США. В Америці її випустили як пісню Wham! за участі Джорджа Майкла.', 'Она стала первой и в Великобритании, и в США. В Америке её выпустили как песню Wham! при участии Джорджа Майкла.', 'It went to number one in both the UK and the US. In America it was released as Wham! featuring George Michael.'),
      L('Саксофонне вступлення з цієї пісні одне з найвпізнаваніших у поп-музиці.', 'Саксофонное вступление из этой песни одно из самых узнаваемых в поп-музыке.', 'The saxophone intro is one of the most recognisable in pop music.'),
    ],
  },
};

export const MEANING_RETRO2: Record<string, SongMeaning> = {
  'the-sign': {
    story: [
      L('Героїня довго жила в стосунках, де їй було тісно. Тепер вона прокидається з відчуттям, що все змінилося: старе скінчилося, і це навіть добре.', 'Героиня долго жила в отношениях, где ей было тесно. Теперь она просыпается с ощущением, что всё изменилось: старое закончилось, и это даже хорошо.', 'The heroine lived for a long time in a relationship where she felt trapped. Now she wakes up feeling that everything has changed: the old life is over, and that’s actually good.'),
      L('«Знак» тут це момент, коли раптом бачиш правду. Вона не сумує, а радіє, що очі відкрилися і можна жити своїм життям.', '«Знак» здесь это момент, когда вдруг видишь правду. Она не грустит, а радуется, что глаза открылись и можно жить своей жизнью.', 'The “sign” is the moment you suddenly see the truth. She isn’t sad; she’s glad her eyes are open and she can live her own life.'),
      L('Весела мелодія і серйозний зміст: так звучить свобода після розставання.', 'Весёлая мелодия и серьёзное содержание: так звучит свобода после расставания.', 'A bright tune with a serious meaning: this is what freedom after a break-up sounds like.'),
    ],
    codes: [
      { en: 'the sign', m: L('момент прозріння, коли розумієш, що час іти', 'момент прозрения, когда понимаешь, что пора уходить', 'the moment you realise it’s time to go') },
      { en: 'opened eyes', m: L('нарешті бачиш стосунки такими, як вони є', 'наконец видишь отношения такими, какие они есть', 'finally seeing the relationship as it really is') },
      { en: 'the bright beat', m: L('радість від свободи, а не сум', 'радость от свободы, а не грусть', 'joy of freedom, not sadness') },
    ],
  },
  'all-that-she-wants': {
    story: [
      L('Пісня розповідає про жінку, яку колись сильно ранили. Тепер вона не вірить у вічне кохання, але й не хоче бути самотньою.', 'Песня рассказывает о женщине, которую когда-то сильно ранили. Теперь она не верит в вечную любовь, но и не хочет быть одинокой.', 'The song is about a woman who was badly hurt once. Now she doesn’t believe in forever, but she doesn’t want to be alone either.'),
      L('Вона сама обирає, з ким бути, і попереджає: не чекай від неї великих обіцянок. Слово «baby» звучить двозначно: можна почути і бажання мати дитину, і пошук нового коханого.', 'Она сама выбирает, с кем быть, и предупреждает: не жди от неё больших обещаний. Слово «baby» звучит двусмысленно: можно услышать и желание иметь ребёнка, и поиск нового любимого.', 'She chooses who to be with and warns: don’t expect big promises from her. The word “baby” is ambiguous: it can mean wanting a child or looking for a new lover.'),
      L('Повільний ритм і трохи загадковий голос роблять історію схожою на сцену з нічного міста.', 'Медленный ритм и немного загадочный голос делают историю похожей на сцену из ночного города.', 'The slow beat and slightly mysterious voice make the story feel like a night-time city scene.'),
    ],
    codes: [
      { en: 'baby', m: L('гра слів: дитина або новий коханий', 'игра слов: ребёнок или новый любимый', 'wordplay: a child or a new lover') },
      { en: 'she', m: L('жінка, яка сама керує своїм життям', 'женщина, которая сама управляет своей жизнью', 'a woman in control of her own life') },
      { en: 'the slow reggae beat', m: L('спокій і впевненість замість драми', 'спокойствие и уверенность вместо драмы', 'calm and confidence instead of drama') },
    ],
  },
  'what-is-love': {
    story: [
      L('Герой ставить питання, на яке ніхто не має точної відповіді: що таке кохання? Він не знає, і тому боїться.', 'Герой задаёт вопрос, на который ни у кого нет точного ответа: что такое любовь? Он не знает, и поэтому боится.', 'The singer asks a question nobody can answer exactly: what is love? He doesn’t know, and that scares him.'),
      L('Він готовий віддати своє серце, але просить чесності: не ранити, не грати з ним, сказати прямо, якщо щось не так.', 'Он готов отдать своё сердце, но просит честности: не ранить, не играть с ним, сказать прямо, если что-то не так.', 'He’s ready to give his heart, but he asks for honesty: don’t hurt him, don’t play games, say it straight if something is wrong.'),
      L('Цікаво, що такі вразливі слова звучать під дуже енергійний танцювальний біт. Так 90-ті поєднували сум і танцпол.', 'Интересно, что такие уязвимые слова звучат под очень энергичный танцевальный бит. Так 90-е соединяли грусть и танцпол.', 'Interestingly, such vulnerable words sit on a very energetic dance beat. That’s how the 90s mixed sadness and the dance floor.'),
    ],
    codes: [
      { en: 'the question in the title', m: L('вічне питання без однієї відповіді', 'вечный вопрос без одного ответа', 'an eternal question with no single answer') },
      { en: 'the dance beat', m: L('танцюєш, щоб не думати про біль', 'танцуешь, чтобы не думать о боли', 'you dance so you don’t think about the pain') },
      { en: 'the head nod', m: L('мем: двоє в клубі кивають у такт', 'мем: двое в клубе кивают в такт', 'a meme: two guys in a club nodding to the beat') },
    ],
  },
  'it-must-have-been-love': {
    story: [
      L('Героїня лежить у тиші після розставання і перебирає спогади. Вона розуміє: те, що вона тоді не цінувала, мабуть, і було справжнім коханням.', 'Героиня лежит в тишине после расставания и перебирает воспоминания. Она понимает: то, что она тогда не ценила, наверное, и было настоящей любовью.', 'The heroine lies in the silence after a break-up, going through her memories. She realises that what she didn’t value then must have been real love.'),
      L('Тепер усе скінчилося, і залишилися тільки сни та порожнеча там, де була людина. Пісня про те, що іноді ми розуміємо цінність лише після втрати.', 'Теперь всё закончилось, и остались только сны и пустота там, где был человек. Песня о том, что иногда мы понимаем ценность только после потери.', 'Now it’s over, and there are only dreams and an empty space where the person was. The song is about how we sometimes see the value of something only after we lose it.'),
    ],
    codes: [
      { en: 'must have been', m: L('здогадка заднім числом: тоді не знала, тепер розуміє', 'догадка задним числом: тогда не знала, теперь понимает', 'hindsight: she didn’t know then, she understands now') },
      { en: 'the silence', m: L('порожнеча після розставання', 'пустота после расставания', 'the emptiness after a break-up') },
      { en: 'the film connection', m: L('пісня, яку пам’ятають разом з історією кохання в кіно', 'песня, которую помнят вместе с историей любви в кино', 'a song remembered together with a film love story') },
    ],
  },
  'sweet-dreams': {
    story: [
      L('Пісня звучить як холодне спостереження за світом: усі чогось шукають, подорожують, ганяються за своїми мріями.', 'Песня звучит как холодное наблюдение за миром: все что-то ищут, путешествуют, гоняются за своими мечтами.', 'The song sounds like a cold observation of the world: everyone is searching for something, travelling, chasing their dreams.'),
      L('Але люди різні: одні хочуть керувати іншими й користуватися ними, інші погоджуються бути використаними. Енні Леннокс співала це в тяжкий період життя, тому «солодкі мрії» звучать іронічно.', 'Но люди разные: одни хотят управлять другими и пользоваться ими, другие соглашаются быть использованными. Энни Леннокс пела это в тяжёлый период жизни, поэтому «сладкие мечты» звучат иронично.', 'But people differ: some want to control and use others, some agree to be used. Annie Lennox sang it in a hard time of her life, so the “sweet dreams” sound ironic.'),
      L('Наприкінці з’являється підтримка: тримай голову високо й іди далі.', 'В конце появляется поддержка: держи голову высоко и иди дальше.', 'At the end there’s some support: keep your head up and keep going.'),
    ],
    codes: [
      { en: 'sweet dreams', m: L('іронія: мрії, які насправді зовсім не солодкі', 'ирония: мечты, которые на самом деле совсем не сладкие', 'irony: dreams that aren’t sweet at all') },
      { en: 'the cow in the boardroom', m: L('абсурд ділового світу', 'абсурд делового мира', 'the absurdity of the business world') },
      { en: 'the cold synthesizer', m: L('відчуженість великого міста', 'отчуждённость большого города', 'the coldness of a big city') },
    ],
  },
  'torn': {
    story: [
      L('Героїня думала, що знає свого коханого. Колись він здавався ідеальним, але тепер вона бачить зовсім іншу людину.', 'Героиня думала, что знает своего любимого. Когда-то он казался идеальным, но теперь она видит совсем другого человека.', 'The heroine thought she knew her partner. Once he seemed perfect, but now she sees a completely different person.'),
      L('Вона почувається «розірваною»: розчарованою, втомленою і без ідей, що робити далі. Але в цьому є й чесність: вона нарешті визнає, що ілюзія скінчилася.', 'Она чувствует себя «разорванной»: разочарованной, уставшей и без идей, что делать дальше. Но в этом есть и честность: она наконец признаёт, что иллюзия закончилась.', 'She feels “torn”: disappointed, tired and out of ideas. But there is honesty in it too: she finally admits the illusion is over.'),
    ],
    codes: [
      { en: 'torn', m: L('розірвана на частини: і серце, і рішення', 'разорвана на части: и сердце, и решение', 'torn apart: both her heart and her choice') },
      { en: 'the set falling apart', m: L('стосунки розвалюються, як декорації', 'отношения разваливаются, как декорации', 'the relationship falls apart like the set') },
      { en: 'the perfect picture', m: L('ілюзія, яку вона сама собі намалювала', 'иллюзия, которую она сама себе нарисовала', 'an illusion she painted for herself') },
    ],
  },
  'losing-my-religion': {
    story: [
      L('Герой закоханий, але не впевнений, що його бачать. Він боїться, що сказав забагато, що його почуття помітили й засудили, або навпаки не помітили зовсім.', 'Герой влюблён, но не уверен, что его видят. Он боится, что сказал слишком много, что его чувства заметили и осудили, или наоборот не заметили вовсе.', 'The singer is in love but unsure anyone sees him. He fears he has said too much, that his feelings were noticed and judged, or not noticed at all.'),
      L('Він постійно сумнівається, перебирає свої слова і почувається, ніби стоїть у світлі прожектора. Назва означає, що він на межі терпіння.', 'Он постоянно сомневается, перебирает свои слова и чувствует себя, будто стоит в свете прожектора. Название значит, что он на пределе терпения.', 'He keeps doubting himself, replaying his words, and feels like he is standing in a spotlight. The title means he is at the end of his patience.'),
    ],
    codes: [
      { en: 'religion', m: L('не віра, а терпіння: діалектна ідіома', 'не вера, а терпение: диалектная идиома', 'not faith but patience: a regional idiom') },
      { en: 'the spotlight', m: L('страх, що всі бачать твої почуття', 'страх, что все видят твои чувства', 'fear that everyone can see your feelings') },
      { en: 'the mandolin', m: L('простий, «народний» звук для дуже особистої історії', 'простой, «народный» звук для очень личной истории', 'a simple folk sound for a very personal story') },
    ],
  },
  'careless-whisper': {
    story: [
      L('Герой зрадив свою кохану, і тепер йому соромно. Він уявляє, як вони знову танцюють, і розуміє, що вже ніколи не зможе танцювати так, як раніше.', 'Герой изменил своей любимой, и теперь ему стыдно. Он представляет, как они снова танцуют, и понимает, что уже никогда не сможет танцевать как раньше.', 'The singer has cheated on his partner and now feels ashamed. He imagines them dancing again and knows he will never dance the same way.'),
      L('Він міг би вдати, що нічого не сталося, але провина сильніша. Пісня про те, що один необережний вчинок може зруйнувати довіру назавжди.', 'Он мог бы сделать вид, что ничего не случилось, но вина сильнее. Песня о том, что один неосторожный поступок может разрушить доверие навсегда.', 'He could pretend nothing happened, but the guilt is too strong. The song is about how one careless act can destroy trust forever.'),
    ],
    codes: [
      { en: 'the careless whisper', m: L('необережне слово чи вчинок, яке все зламало', 'неосторожное слово или поступок, который всё сломал', 'a careless word or act that broke everything') },
      { en: 'dancing', m: L('щасливі стосунки, які вже не повернути', 'счастливые отношения, которые уже не вернуть', 'a happy relationship that can’t come back') },
      { en: 'the saxophone', m: L('звук смутку й жалю без слів', 'звук грусти и сожаления без слов', 'the sound of sadness and regret without words') },
    ],
  },
};
