// Додаткові пісні (частина I): популярні рок- і поп-хіти, які шукають з перекладом. Тексти пісень не публікуємо.
import type { Song } from './songs';
import type { SongLesson } from './songs-more';
import type { SongDeep } from './songs-deep';
import type { SongMeaning } from './songs-gaga';

type L = { uk: string; ru: string; en: string };
const l = (uk: string, ru: string, en: string): L => ({ uk, ru, en });
const c = (en: string, uk: string, ru: string, e: string) => ({ en, m: l(uk, ru, e) });

export const SONGS_EXTRA7: Song[] = [
  {
    id: 'believer', artist: 'Imagine Dragons', title: 'Believer', yt: '7wtfhZwyrcc', year: 2017, level: 'B1', age: 'teens',
    about: l(
      'Пісня про біль, який робить людину сильнішою. Соліст Ден Рейнольдс роками жив із хворобою та сумнівами, і саме це навчило його вірити в себе. Головна думка: важкі часи не ламають, а гартують. У кліпі Ден б’ється на рингу з актором Дольфом Лундгреном, і цей бій символізує боротьбу з самим собою.',
      'Песня о боли, которая делает человека сильнее. Солист Дэн Рейнольдс годами жил с болезнью и сомнениями, и именно это научило его верить в себя. Главная мысль: трудные времена не ломают, а закаляют. В клипе Дэн дерётся на ринге с актёром Дольфом Лундгреном, и этот бой символизирует борьбу с самим собой.',
      'A song about pain that makes you stronger. Singer Dan Reynolds lived with illness and self-doubt for years, and that is what taught him to believe in himself. The main idea: hard times don’t break you, they make you tougher. In the video Dan fights actor Dolph Lundgren in a boxing ring, a symbol of fighting with yourself.',
    ),
    grammar: l(
      'Present Perfect з досвідом і змінами: I have learned..., Pain has made me stronger. І конструкція make + людина + прикметник: It made me strong.',
      'Present Perfect для опыта и изменений: I have learned..., Pain has made me stronger. И конструкция make + человек + прилагательное: It made me strong.',
      'Present Perfect for experience and change: I have learned..., Pain has made me stronger. And make + person + adjective: It made me strong.',
    ),
    phrases: [
      { en: 'a believer', m: l('людина, яка вірить', 'человек, который верит', 'a person who believes in something'), ex: 'After the match, even the coach became a believer.' },
      { en: 'to make someone stronger', m: l('робити когось сильнішим', 'делать кого-то сильнее', 'help someone become tougher'), ex: 'Every mistake makes you stronger.' },
      { en: 'to break down', m: l('зламатися, не витримати', 'сломаться, не выдержать', 'lose control because of stress'), ex: 'She was so tired that she broke down and cried.' },
      { en: 'to let go', m: l('відпустити', 'отпустить', 'stop holding on to something'), ex: 'It’s time to let go of the past.' },
      { en: 'pain', m: l('біль', 'боль', 'the feeling when something hurts'), ex: 'I felt a sharp pain in my knee.' },
    ],
    talk: ['Can a difficult experience make a person stronger? Give an example.', 'What helps you when you feel down?', 'What do you believe in?'],
  },
  {
    id: 'counting-stars', artist: 'OneRepublic', title: 'Counting Stars', yt: 'hT_nvWreIhg', year: 2013, level: 'A2-B1', age: 'all',
    about: l(
      'Пісня про людину, яка ночами не спить і думає, як жити: гнатися за грошима чи робити те, що любиш. Замість рахувати гроші герой хоче «рахувати зірки», тобто мріяти і жити по-справжньому. Енергійний ритм і запальний приспів зробили пісню однією з найпопулярніших у світі.',
      'Песня о человеке, который ночами не спит и думает, как жить: гнаться за деньгами или делать то, что любишь. Вместо того чтобы считать деньги, герой хочет «считать звёзды», то есть мечтать и жить по-настоящему. Энергичный ритм и зажигательный припев сделали песню одной из самых популярных в мире.',
      'A song about someone who can’t sleep at night and wonders how to live: chase money or do what you love. Instead of counting dollars, he wants to count stars, to dream and really live. The energetic rhythm and catchy chorus made it one of the most popular songs in the world.',
    ),
    grammar: l(
      'Present Perfect Continuous для дії, що триває досі: I have been losing sleep lately, She has been working all day. Слово-маркер lately означає «останнім часом».',
      'Present Perfect Continuous для действия, которое длится до сих пор: I have been losing sleep lately, She has been working all day. Слово-маркер lately значит «в последнее время».',
      'Present Perfect Continuous for an action that is still going on: I have been losing sleep lately, She has been working all day. The time word lately means recently.',
    ),
    phrases: [
      { en: 'to lose sleep over something', m: l('не спати через хвилювання', 'не спать из-за волнения', 'worry so much you can’t sleep'), ex: 'Don’t lose sleep over one bad mark.' },
      { en: 'to count stars', m: l('рахувати зірки; мріяти', 'считать звёзды; мечтать', 'look at the stars; dream'), ex: 'We lay on the grass, counting stars.' },
      { en: 'to take a risk', m: l('ризикнути', 'рискнуть', 'do something that might go wrong'), ex: 'He took a risk and started his own business.' },
      { en: 'lately', m: l('останнім часом', 'в последнее время', 'recently'), ex: 'I’ve been really busy lately.' },
      { en: 'to feel alive', m: l('відчувати себе живим', 'чувствовать себя живым', 'feel full of energy and happiness'), ex: 'When I dance, I feel alive.' },
    ],
    talk: ['What makes you lose sleep?', 'Is it more important to earn a lot of money or to love your job?', 'What do you dream about when you look at the stars?'],
  },
  {
    id: 'viva-la-vida', artist: 'Coldplay', title: 'Viva La Vida', yt: 'dvgZkm1xWPE', year: 2008, level: 'B1', age: 'all',
    about: l(
      'Пісня від імені короля, який колись правив світом, а тепер утратив усе і згадує минуле. Це історія про владу, яка не вічна, і про те, як легко втратити те, що здавалося твоїм назавжди. Назва іспанською означає «Хай живе життя», її взяли з картини мексиканської художниці Фріди Кало.',
      'Песня от имени короля, который когда-то правил миром, а теперь потерял всё и вспоминает прошлое. Это история о власти, которая не вечна, и о том, как легко потерять то, что казалось твоим навсегда. Название по-испански значит «Да здравствует жизнь», его взяли с картины мексиканской художницы Фриды Кало.',
      'The song is told by a king who once ruled the world and has now lost everything, remembering the past. It’s a story about power that doesn’t last and how easily you can lose what seemed yours forever. The Spanish title means Long live life and comes from a painting by Mexican artist Frida Kahlo.',
    ),
    grammar: l(
      'Used to для того, що було раніше і вже змінилося: I used to rule the world, He used to be rich. Заперечення: didn’t use to, питання: Did you use to...?',
      'Used to для того, что было раньше и уже изменилось: I used to rule the world, He used to be rich. Отрицание: didn’t use to, вопрос: Did you use to...?',
      'Used to for things that were true in the past but have changed: I used to rule the world, He used to be rich. Negative: didn’t use to, question: Did you use to...?',
    ),
    phrases: [
      { en: 'to rule the world', m: l('правити світом', 'править миром', 'control everything'), ex: 'In the game, you can rule the world for an hour.' },
      { en: 'used to', m: l('колись, раніше (а тепер ні)', 'раньше, когда-то (а теперь нет)', 'in the past, but not now'), ex: 'I used to be afraid of dogs.' },
      { en: 'a kingdom', m: l('королівство', 'королевство', 'a country ruled by a king or queen'), ex: 'The kingdom was very rich.' },
      { en: 'to sweep the streets', m: l('підмітати вулиці', 'подметать улицы', 'clean the streets with a brush'), ex: 'Early in the morning, workers sweep the streets.' },
      { en: 'Long live...!', m: l('Хай живе...!', 'Да здравствует...!', 'a wish that someone or something lasts'), ex: 'Long live the king!' },
    ],
    talk: ['What did you use to do when you were little that you don’t do now?', 'Is it easier to get power or to keep it?', 'Which historical ruler would you like to meet? Why?'],
  },
  {
    id: 'heat-waves', artist: 'Glass Animals', title: 'Heat Waves', yt: 'mRD0-GxqHVo', year: 2020, level: 'B1', age: 'teens',
    about: l(
      'Спокійна, трохи сумна пісня про сумування за людиною, яка вже не поруч. Літня спека, довгі вечори, спогади, які не відпускають. Соліст Дейв Бейлі пояснював, що пісня про те, як важко визнати, що ти не можеш допомогти людині, яку любиш. Пісня ставала популярною поступово і зрештою стала світовим хітом.',
      'Спокойная, немного грустная песня о том, как скучаешь по человеку, которого уже нет рядом. Летняя жара, долгие вечера, воспоминания, которые не отпускают. Солист Дейв Бейли объяснял, что песня о том, как трудно признать, что ты не можешь помочь человеку, которого любишь. Песня становилась популярной постепенно и в итоге стала мировым хитом.',
      'A calm, slightly sad song about missing someone who is no longer around. Summer heat, long evenings and memories that won’t go away. Singer Dave Bayley explained that it’s about how hard it is to accept that you can’t help someone you love. It grew slowly and finally became a worldwide hit.',
    ),
    grammar: l(
      'Can’t stop + -ing і miss + -ing: I can’t stop thinking about you, I miss talking to you. Після stop, miss, enjoy, keep дієслово має закінчення -ing.',
      'Can’t stop + -ing и miss + -ing: I can’t stop thinking about you, I miss talking to you. После stop, miss, enjoy, keep глагол получает окончание -ing.',
      'Can’t stop + -ing and miss + -ing: I can’t stop thinking about you, I miss talking to you. After stop, miss, enjoy and keep, the verb takes -ing.',
    ),
    phrases: [
      { en: 'a heat wave', m: l('хвиля спеки, аномальна спека', 'волна жары, аномальная жара', 'a period of very hot weather'), ex: 'During the heat wave, we stayed inside all day.' },
      { en: 'to miss someone', m: l('сумувати за кимось', 'скучать по кому-то', 'feel sad because someone is not with you'), ex: 'I miss my grandma a lot.' },
      { en: 'to think about someone', m: l('думати про когось', 'думать о ком-то', 'have someone in your mind'), ex: 'I was thinking about you yesterday.' },
      { en: 'late at night', m: l('пізно вночі', 'поздно ночью', 'very late in the evening or at night'), ex: 'He often texts me late at night.' },
      { en: 'to be in your head', m: l('не виходити з голови', 'не выходить из головы', 'be in your thoughts all the time'), ex: 'That song has been in my head all day.' },
    ],
    talk: ['What do you miss most about summer?', 'Which song always reminds you of someone?', 'What do you do when you can’t stop thinking about something?'],
  },
];

export const MORE_I: Record<string, SongLesson> = {
  'believer': {
    facts: [
      l('Пісня вийшла 1 лютого 2017 року і стала першим синглом з альбому «Evolve».', 'Песня вышла 1 февраля 2017 года и стала первым синглом с альбома «Evolve».', 'The song came out on 1 February 2017 as the first single from the album Evolve.'),
      l('Ден Рейнольдс розповідав, що пісня про роки, коли він боровся з хворобою спини й депресією, і про те, як біль змінив його.', 'Дэн Рейнольдс рассказывал, что песня о годах, когда он боролся с болезнью спины и депрессией, и о том, как боль изменила его.', 'Dan Reynolds said the song is about years of fighting a back illness and depression, and how pain changed him.'),
      l('У кліпі знявся шведський актор Дольф Лундгрен, відомий за фільмом «Рокі 4».', 'В клипе снялся шведский актёр Дольф Лундгрен, известный по фильму «Рокки 4».', 'Swedish actor Dolph Lundgren, known from Rocky IV, appears in the video.'),
      l('Кліп на YouTube подивилися понад 2 мільярди разів.', 'Клип на YouTube посмотрели больше 2 миллиардов раз.', 'The video has more than 2 billion views on YouTube.'),
    ],
    warmup: ['What is the hardest thing you have ever done?', 'Do you think pain can teach us something?', 'What sport would you like to try: boxing, karate or something else?'],
    vocab: [
      {
        group: l('Сила й боротьба', 'Сила и борьба', 'Strength and struggle'),
        items: [
          { en: 'to struggle', uk: 'боротися, мучитися', ru: 'бороться, мучиться', ex: 'He struggled with maths for years.' },
          { en: 'to overcome', uk: 'подолати', ru: 'преодолеть', ex: 'She overcame her fear of water.' },
          { en: 'strong', uk: 'сильний', ru: 'сильный', ex: 'You are stronger than you think.' },
          { en: 'to give up', uk: 'здаватися', ru: 'сдаваться', ex: 'Never give up on your dreams.' },
          { en: 'a fighter', uk: 'боєць', ru: 'боец', ex: 'My grandad is a real fighter.' },
        ],
      },
      {
        group: l('Почуття', 'Чувства', 'Feelings'),
        items: [
          { en: 'pain', uk: 'біль', ru: 'боль', ex: 'The pain went away after an hour.' },
          { en: 'anger', uk: 'гнів', ru: 'гнев', ex: 'He couldn’t hide his anger.' },
          { en: 'doubt', uk: 'сумнів', ru: 'сомнение', ex: 'I have no doubt you will win.' },
          { en: 'to believe in yourself', uk: 'вірити в себе', ru: 'верить в себя', ex: 'Believe in yourself and try again.' },
          { en: 'proud', uk: 'гордий', ru: 'гордый', ex: 'I’m proud of you!' },
        ],
      },
    ],
    grammar: l(
      'Make + людина + прикметник показує, як щось змінює людину: The pain made me strong. Music makes me happy. This film made her sad. Після make не ставимо to: Неправильно: It made me to cry. Правильно: It made me cry.',
      'Make + человек + прилагательное показывает, как что-то меняет человека: The pain made me strong. Music makes me happy. This film made her sad. После make не ставим to: Неправильно: It made me to cry. Правильно: It made me cry.',
      'Make + person + adjective shows how something changes a person: The pain made me strong. Music makes me happy. This film made her sad. Don’t use to after make: Wrong: It made me to cry. Right: It made me cry.',
    ),
    grammarEx: [
      { q: 'Sport makes me ___.', opts: ['happy', 'to happy', 'happily'], a: 'happy' },
      { q: 'The sad ending made her ___.', opts: ['cry', 'to cry', 'crying'], a: 'cry' },
      { q: 'Hard work ___ you stronger.', opts: ['makes', 'does', 'gets'], a: 'makes' },
      { q: 'That joke made us ___.', opts: ['laugh', 'to laugh', 'laughed'], a: 'laugh' },
      { q: 'Loud music makes my dad ___.', opts: ['angry', 'anger', 'angrily'], a: 'angry' },
      { q: 'What makes you ___?', opts: ['nervous', 'nervously', 'to nervous'], a: 'nervous' },
    ],
    gapfill: [
      { q: 'Don’t give ___! You can do it.', a: 'up' },
      { q: 'She ___ her fear and jumped into the pool.', a: 'overcame' },
      { q: 'I have no ___ that you’ll pass the test.', a: 'doubt' },
      { q: 'My parents were very ___ of me.', a: 'proud' },
      { q: 'He felt a lot of ___ after he hurt his leg.', a: 'pain' },
      { q: 'You have to believe in ___.', a: 'yourself' },
    ],
    listen: [
      l('Послухай перші секунди. Які звуки створюють ритм: барабани, оплески чи удари?', 'Послушай первые секунды. Какие звуки создают ритм: барабаны, хлопки или удары?', 'Listen to the first seconds. What makes the rhythm: drums, claps or punches?'),
      l('Подивись кліп. Хто перемагає в бою і чому це несподівано?', 'Посмотри клип. Кто побеждает в бою и почему это неожиданно?', 'Watch the video. Who wins the fight and why is it surprising?'),
      l('Опиши голос соліста трьома прикметниками.', 'Опиши голос солиста тремя прилагательными.', 'Describe the singer’s voice with three adjectives.'),
    ],
    speaking: [
      'Why do you think the singer fights an older man in the video?',
      'Tell about a time you didn’t give up.',
      'Which is harder: fighting other people or fighting your own fears?',
      'What songs give you energy before a test or a match?',
    ],
    roleplay: l(
      'A: ти хочеш кинути спортивну секцію, бо в тебе не виходить. B: тренер переконує тебе не здаватися. Використовуйте give up, overcome, make you stronger.',
      'A: ты хочешь бросить спортивную секцию, потому что у тебя не получается. B: тренер убеждает тебя не сдаваться. Используйте give up, overcome, make you stronger.',
      'A: you want to quit your sports club because it’s too hard. B: the coach persuades you not to give up. Use give up, overcome, make you stronger.',
    ),
    writing: l(
      'Напиши 60-90 слів про складну ситуацію, яка зробила тебе сильнішим. Що сталося, що ти відчував і чого навчився? Використай make + прикметник хоча б двічі.',
      'Напиши 60-90 слов о трудной ситуации, которая сделала тебя сильнее. Что случилось, что ты чувствовал и чему научился? Используй make + прилагательное хотя бы дважды.',
      'Write 60-90 words about a difficult situation that made you stronger. What happened, how did you feel and what did you learn? Use make + adjective at least twice.',
    ),
  },
  'counting-stars': {
    facts: [
      l('Пісня вийшла 2013 року на альбомі «Native». Її написав соліст гурту Раян Теддер.', 'Песня вышла в 2013 году на альбоме «Native». Её написал солист группы Райан Теддер.', 'The song came out in 2013 on the album Native. It was written by lead singer Ryan Tedder.'),
      l('Раян Теддер пише пісні й для інших зірок, наприклад для Адель і Бейонсе.', 'Райан Теддер пишет песни и для других звёзд, например для Адель и Бейонсе.', 'Ryan Tedder also writes songs for other stars, such as Adele and Beyoncé.'),
      l('У США пісня піднялася до другого місця чарту Billboard Hot 100.', 'В США песня поднялась до второго места чарта Billboard Hot 100.', 'In the US the song reached No. 2 on the Billboard Hot 100.'),
      l('Кліп на YouTube подивилися понад 3 мільярди разів, це один з найпопулярніших відеокліпів в історії.', 'Клип на YouTube посмотрели больше 3 миллиардов раз, это один из самых популярных клипов в истории.', 'The video has more than 3 billion views on YouTube, one of the most-watched music videos ever.'),
    ],
    warmup: ['What do you do when you can’t fall asleep?', 'Would you choose a job you love or a job that pays a lot?', 'Can you name any constellations?'],
    vocab: [
      {
        group: l('Гроші й мрії', 'Деньги и мечты', 'Money and dreams'),
        items: [
          { en: 'to earn money', uk: 'заробляти гроші', ru: 'зарабатывать деньги', ex: 'She earns money by walking dogs.' },
          { en: 'to save up', uk: 'відкладати гроші', ru: 'копить деньги', ex: 'I’m saving up for a new bike.' },
          { en: 'a dream', uk: 'мрія', ru: 'мечта', ex: 'His dream is to become a pilot.' },
          { en: 'to chase', uk: 'гнатися за', ru: 'гнаться за', ex: 'Chase your dreams, not money.' },
          { en: 'rich', uk: 'багатий', ru: 'богатый', ex: 'You don’t need to be rich to be happy.' },
        ],
      },
      {
        group: l('Ніч і сон', 'Ночь и сон', 'Night and sleep'),
        items: [
          { en: 'to fall asleep', uk: 'заснути', ru: 'заснуть', ex: 'I fell asleep on the sofa.' },
          { en: 'to stay up', uk: 'не лягати спати', ru: 'не ложиться спать', ex: 'We stayed up until midnight.' },
          { en: 'sleepless', uk: 'безсонний', ru: 'бессонный', ex: 'I had a sleepless night before the exam.' },
          { en: 'a star', uk: 'зірка', ru: 'звезда', ex: 'You can see thousands of stars in the mountains.' },
          { en: 'the sky', uk: 'небо', ru: 'небо', ex: 'The sky was clear and dark.' },
        ],
      },
    ],
    grammar: l(
      'Present Perfect Continuous (have / has been + -ing) показує дію, яка почалася раніше і триває досі: I have been waiting for an hour. She has been studying all evening. Часто з lately, recently, for, since. Питання: How long have you been learning English?',
      'Present Perfect Continuous (have / has been + -ing) показывает действие, которое началось раньше и продолжается до сих пор: I have been waiting for an hour. She has been studying all evening. Часто с lately, recently, for, since. Вопрос: How long have you been learning English?',
      'Present Perfect Continuous (have / has been + -ing) shows an action that started earlier and is still going on: I have been waiting for an hour. She has been studying all evening. Often with lately, recently, for and since. Question: How long have you been learning English?',
    ),
    grammarEx: [
      { q: 'I ___ been working on this project all week.', opts: ['have', 'has', 'am'], a: 'have' },
      { q: 'She has been ___ since 8 o’clock.', opts: ['studying', 'study', 'studied'], a: 'studying' },
      { q: 'How long ___ you been waiting?', opts: ['have', 'did', 'are'], a: 'have' },
      { q: 'It ___ been raining all day.', opts: ['has', 'have', 'is'], a: 'has' },
      { q: 'We have been friends ___ 2020.', opts: ['since', 'for', 'from'], a: 'since' },
      { q: 'They have been playing ___ two hours.', opts: ['for', 'since', 'ago'], a: 'for' },
    ],
    gapfill: [
      { q: 'I’m saving ___ for a new phone.', a: 'up' },
      { q: 'I couldn’t fall ___ because of the noise.', a: 'asleep' },
      { q: 'We stayed ___ late to watch the match.', a: 'up' },
      { q: 'Don’t lose ___ over small problems.', a: 'sleep' },
      { q: 'I’ve been feeling tired ___.', a: 'lately' },
      { q: 'Follow your ___ and don’t give up.', a: 'dreams' },
    ],
    listen: [
      l('Порахуй, скільки разів звучить назва пісні.', 'Посчитай, сколько раз звучит название песни.', 'Count how many times you hear the title of the song.'),
      l('Подивись кліп. Де грає гурт і що відбувається поверх них?', 'Посмотри клип. Где играет группа и что происходит над ними?', 'Watch the video. Where is the band playing and what is happening above them?'),
      l('Який інструмент ти чуєш на самому початку?', 'Какой инструмент ты слышишь в самом начале?', 'Which instrument do you hear at the very beginning?'),
    ],
    speaking: [
      'Is money important for happiness? Why or why not?',
      'What would you do if you didn’t need to earn money?',
      'What have you been doing lately in your free time?',
      'Why do you think so many people like this song?',
    ],
    roleplay: l(
      'A: ти хочеш вступати на творчу спеціальність. B: батьки радять обрати професію, де більше платять. Використовуйте dream, earn money, take a risk.',
      'A: ты хочешь поступать на творческую специальность. B: родители советуют выбрать профессию, где больше платят. Используйте dream, earn money, take a risk.',
      'A: you want to study something creative. B: your parent advises you to choose a job that pays more. Use dream, earn money, take a risk.',
    ),
    writing: l(
      'Напиши 60-90 слів: що ти робив останнім часом і що хочеш змінити у своєму житті? Використай Present Perfect Continuous хоча б тричі.',
      'Напиши 60-90 слов: что ты делал в последнее время и что хочешь изменить в своей жизни? Используй Present Perfect Continuous хотя бы трижды.',
      'Write 60-90 words: what have you been doing lately and what do you want to change in your life? Use Present Perfect Continuous at least three times.',
    ),
  },
  'viva-la-vida': {
    facts: [
      l('Пісня вийшла 2008 року на альбомі «Viva la Vida or Death and All His Friends».', 'Песня вышла в 2008 году на альбоме «Viva la Vida or Death and All His Friends».', 'The song came out in 2008 on the album Viva la Vida or Death and All His Friends.'),
      l('Це перша пісня Coldplay, яка посіла перше місце і у Великій Британії, і в США.', 'Это первая песня Coldplay, которая заняла первое место и в Великобритании, и в США.', 'It was Coldplay’s first song to reach No. 1 in both the UK and the US.'),
      l('У 2009 році пісня отримала «Греммі» як пісня року.', 'В 2009 году песня получила «Грэмми» как песня года.', 'In 2009 it won the Grammy Award for Song of the Year.'),
      l('Назву взяли з картини Фріди Кало, на якій намальовані кавуни з написом «Viva la Vida».', 'Название взяли с картины Фриды Кало, на которой нарисованы арбузы с надписью «Viva la Vida».', 'The title comes from a Frida Kahlo painting of watermelons with the words Viva la Vida.'),
    ],
    warmup: ['If you were a king or queen for a day, what would you do?', 'What did people in the past believe that we don’t believe now?', 'Do you prefer songs with a story or songs for dancing?'],
    vocab: [
      {
        group: l('Королівство', 'Королевство', 'The kingdom'),
        items: [
          { en: 'a king', uk: 'король', ru: 'король', ex: 'The king lived in a huge castle.' },
          { en: 'a crown', uk: 'корона', ru: 'корона', ex: 'The queen wore a golden crown.' },
          { en: 'a castle', uk: 'замок', ru: 'замок', ex: 'We visited an old castle in Lviv region.' },
          { en: 'to rule', uk: 'правити', ru: 'править', ex: 'He ruled the country for 30 years.' },
          { en: 'a crowd', uk: 'натовп', ru: 'толпа', ex: 'A huge crowd waited outside.' },
        ],
      },
      {
        group: l('Втрата', 'Потеря', 'Losing everything'),
        items: [
          { en: 'to lose', uk: 'втратити', ru: 'потерять', ex: 'He lost all his money.' },
          { en: 'alone', uk: 'на самоті', ru: 'в одиночестве', ex: 'She was alone in the empty house.' },
          { en: 'to fall', uk: 'падати, впасти', ru: 'падать, упасть', ex: 'Empires rise and fall.' },
          { en: 'an enemy', uk: 'ворог', ru: 'враг', ex: 'The castle was safe from enemies.' },
          { en: 'to remember', uk: 'згадувати, пам’ятати', ru: 'вспоминать, помнить', ex: 'I remember my first day at school.' },
        ],
      },
    ],
    grammar: l(
      'Used to + дієслово описує звички й стани в минулому, яких уже немає: I used to live in Odesa. We used to play outside every day. Заперечення: I didn’t use to like coffee. Питання: Did you use to have a pet? Не плутайте з be used to (бути звиклим до чогось).',
      'Used to + глагол описывает привычки и состояния в прошлом, которых уже нет: I used to live in Odesa. We used to play outside every day. Отрицание: I didn’t use to like coffee. Вопрос: Did you use to have a pet? Не путайте с be used to (привыкнуть к чему-то).',
      'Used to + verb describes past habits and states that are no longer true: I used to live in Odesa. We used to play outside every day. Negative: I didn’t use to like coffee. Question: Did you use to have a pet? Don’t confuse it with be used to (be accustomed to something).',
    ),
    grammarEx: [
      { q: 'I ___ to be scared of the dark.', opts: ['used', 'use', 'was used'], a: 'used' },
      { q: 'Did you ___ to play the piano?', opts: ['use', 'used', 'using'], a: 'use' },
      { q: 'She didn’t use to ___ vegetables.', opts: ['like', 'liked', 'likes'], a: 'like' },
      { q: 'There ___ to be a cinema here.', opts: ['used', 'use', 'is used'], a: 'used' },
      { q: 'My grandad used to ___ a farmer.', opts: ['be', 'being', 'was'], a: 'be' },
      { q: 'We ___ use to have a car.', opts: ['didn’t', 'don’t', 'weren’t'], a: 'didn’t' },
    ],
    gapfill: [
      { q: 'The queen wore a golden ___.', a: 'crown' },
      { q: 'A huge ___ came to see the concert.', a: 'crowd' },
      { q: 'The old king ___ the country for many years.', a: 'ruled' },
      { q: 'Empires rise and ___.', a: 'fall' },
      { q: 'I used ___ live in a small town.', a: 'to' },
      { q: 'Long ___ the king!', a: 'live' },
    ],
    listen: [
      l('Які інструменти звучать у пісні? Чи чуєш ти скрипки й дзвони?', 'Какие инструменты звучат в песне? Слышишь ли ты скрипки и колокола?', 'Which instruments can you hear? Can you hear violins and bells?'),
      l('Подивись кліп. Як виглядають музиканти і що за картина в них за спиною?', 'Посмотри клип. Как выглядят музыканты и что за картина у них за спиной?', 'Watch the video. What do the musicians look like and what painting is behind them?'),
      l('Знайди в пісні слова, пов’язані з королівством.', 'Найди в песне слова, связанные с королевством.', 'Find words in the song connected with a kingdom.'),
    ],
    speaking: [
      'Why do people who have power often lose it?',
      'What did you use to do as a child that you miss now?',
      'Why do you think the song has a Spanish title?',
      'Is it better to be famous or to be happy?',
    ],
    roleplay: l(
      'A: ти колишній король, який утратив трон. B: журналіст бере в тебе інтерв’ю. Розкажіть, як ви жили раніше і як живете тепер. Використовуйте used to.',
      'A: ты бывший король, который потерял трон. B: журналист берёт у тебя интервью. Расскажите, как вы жили раньше и как живёте теперь. Используйте used to.',
      'A: you are a former king who lost the throne. B: a journalist interviews you. Talk about how you used to live and how you live now. Use used to.',
    ),
    writing: l(
      'Напиши 60-90 слів про те, як змінилося твоє життя за останні п’ять років. Використай used to і didn’t use to.',
      'Напиши 60-90 слов о том, как изменилась твоя жизнь за последние пять лет. Используй used to и didn’t use to.',
      'Write 60-90 words about how your life has changed in the last five years. Use used to and didn’t use to.',
    ),
  },
  'heat-waves': {
    facts: [
      l('Пісня вийшла 2020 року на альбомі «Dreamland» британського гурту Glass Animals.', 'Песня вышла в 2020 году на альбоме «Dreamland» британской группы Glass Animals.', 'The song came out in 2020 on the album Dreamland by the British band Glass Animals.'),
      l('Шлях пісні до першого місця в США тривав 59 тижнів, це був рекорд чарту Billboard Hot 100.', 'Путь песни к первому месту в США занял 59 недель, это был рекорд чарта Billboard Hot 100.', 'It took the song 59 weeks to reach No. 1 in the US, a record for the Billboard Hot 100.'),
      l('Пісню підхопили в TikTok, і саме так вона стала світовим хітом.', 'Песню подхватили в TikTok, и именно так она стала мировым хитом.', 'The song took off on TikTok, and that is how it became a worldwide hit.'),
      l('Кліп знімали під час локдауну 2020 року.', 'Клип снимали во время локдауна 2020 года.', 'The video was filmed during the 2020 lockdown.'),
    ],
    warmup: ['What is your favourite summer memory?', 'Which song always makes you think of a person?', 'How hot was the hottest day you remember?'],
    vocab: [
      {
        group: l('Погода і літо', 'Погода и лето', 'Weather and summer'),
        items: [
          { en: 'a heat wave', uk: 'хвиля спеки', ru: 'волна жары', ex: 'There was a heat wave in July.' },
          { en: 'sweaty', uk: 'спітнілий', ru: 'потный', ex: 'After the run, I was really sweaty.' },
          { en: 'to melt', uk: 'танути', ru: 'таять', ex: 'My ice cream melted in a minute.' },
          { en: 'humid', uk: 'вологий, задушливий', ru: 'влажный, душный', ex: 'The air was hot and humid.' },
          { en: 'a sunset', uk: 'захід сонця', ru: 'закат', ex: 'We watched the sunset on the beach.' },
        ],
      },
      {
        group: l('Почуття', 'Чувства', 'Feelings'),
        items: [
          { en: 'to miss', uk: 'сумувати за', ru: 'скучать по', ex: 'I miss my old school.' },
          { en: 'lonely', uk: 'самотній', ru: 'одинокий', ex: 'He felt lonely in the new city.' },
          { en: 'a memory', uk: 'спогад', ru: 'воспоминание', ex: 'That trip is my best memory.' },
          { en: 'to let someone go', uk: 'відпустити когось', ru: 'отпустить кого-то', ex: 'Sometimes you have to let people go.' },
          { en: 'to wonder', uk: 'цікавитися, думати', ru: 'задаваться вопросом', ex: 'I wonder where she is now.' },
        ],
      },
    ],
    grammar: l(
      'Після деяких дієслів інше дієслово отримує -ing: stop, miss, enjoy, keep, can’t stand. I miss seeing you. She keeps calling me. I can’t stop laughing. Неправильно: I miss to see you. Правильно: I miss seeing you.',
      'После некоторых глаголов другой глагол получает -ing: stop, miss, enjoy, keep, can’t stand. I miss seeing you. She keeps calling me. I can’t stop laughing. Неправильно: I miss to see you. Правильно: I miss seeing you.',
      'After some verbs, the next verb takes -ing: stop, miss, enjoy, keep, can’t stand. I miss seeing you. She keeps calling me. I can’t stop laughing. Wrong: I miss to see you. Right: I miss seeing you.',
    ),
    grammarEx: [
      { q: 'I miss ___ to the beach every day.', opts: ['going', 'to go', 'go'], a: 'going' },
      { q: 'She can’t stop ___ about the trip.', opts: ['talking', 'to talk', 'talk'], a: 'talking' },
      { q: 'We enjoy ___ in the sun.', opts: ['lying', 'to lie', 'lie'], a: 'lying' },
      { q: 'He keeps ___ the same song.', opts: ['playing', 'to play', 'played'], a: 'playing' },
      { q: 'I can’t stand ___ in hot weather.', opts: ['waiting', 'to wait', 'wait'], a: 'waiting' },
      { q: 'Do you miss ___ in the countryside?', opts: ['living', 'to live', 'lived'], a: 'living' },
    ],
    gapfill: [
      { q: 'During the heat ___, we stayed at home.', a: 'wave' },
      { q: 'He felt ___ after his friends moved away.', a: 'lonely' },
      { q: 'I really ___ my grandma’s pancakes.', a: 'miss' },
      { q: 'The chocolate ___ in my pocket.', a: 'melted' },
      { q: 'We watched the ___ over the sea.', a: 'sunset' },
      { q: 'That summer is my favourite ___.', a: 'memory' },
    ],
    listen: [
      l('Опиши настрій пісні: веселий, сумний чи і те, і те?', 'Опиши настроение песни: весёлое, грустное или и то, и другое?', 'Describe the mood: happy, sad or both?'),
      l('Які слова про погоду ти чуєш?', 'Какие слова о погоде ты слышишь?', 'Which weather words can you hear?'),
      l('Подивись кліп. Як видно, що його знімали під час локдауну?', 'Посмотри клип. Как видно, что его снимали во время локдауна?', 'Watch the video. How can you tell it was filmed during lockdown?'),
    ],
    speaking: [
      'Why can summer songs feel sad?',
      'What do you miss doing that you can’t do now?',
      'How did TikTok change the music industry?',
      'Is it better to keep in touch with old friends or make new ones?',
    ],
    roleplay: l(
      'A: твій друг переїхав в іншу країну, і ти дзвониш йому. B: друг розповідає про нове життя. Скажіть, за чим ви сумуєте. Використовуйте miss + -ing.',
      'A: твой друг переехал в другую страну, и ты звонишь ему. B: друг рассказывает о новой жизни. Скажите, по чему вы скучаете. Используйте miss + -ing.',
      'A: your friend has moved to another country and you call them. B: your friend talks about their new life. Say what you both miss. Use miss + -ing.',
    ),
    writing: l(
      'Напиши 60-90 слів про своє найкраще літо. Що ти робив і за чим сумуєш зараз? Використай miss, enjoy і can’t stop з -ing.',
      'Напиши 60-90 слов о своём лучшем лете. Что ты делал и по чему скучаешь сейчас? Используй miss, enjoy и can’t stop с -ing.',
      'Write 60-90 words about your best summer. What did you do and what do you miss now? Use miss, enjoy and can’t stop with -ing.',
    ),
  },
};

export const DEEP_I: Record<string, SongDeep> = {
  'believer': {
    intro: l(
      'Пісня про те, як біль перетворюється на силу, тож тут зібрано вирази про боротьбу, характер і віру в себе. Усі приклади наші власні.',
      'Песня о том, как боль превращается в силу, поэтому здесь собраны выражения о борьбе, характере и вере в себя. Все примеры наши собственные.',
      'The song is about pain turning into strength, so here are expressions about struggle, character and self-belief. All the examples are our own.',
    ),
    phrases: [
      {
        en: 'what doesn’t kill you makes you stronger',
        m: l('що не вбиває, робить сильнішим', 'что не убивает, делает сильнее', 'hard experiences make you tougher'),
        story: l('Цю думку приписують німецькому філософу Ніцше. Сьогодні її кажуть, коли хочуть підтримати людину після складного періоду.', 'Эту мысль приписывают немецкому философу Ницше. Сегодня её говорят, когда хотят поддержать человека после трудного периода.', 'The idea comes from the German philosopher Nietzsche. Today people say it to support someone after a hard time.'),
        ex: ['I failed my first exam, but what doesn’t kill you makes you stronger.'],
        similar: ['no pain, no gain'],
      },
      {
        en: 'to hit rock bottom',
        m: l('опинитися на самому дні', 'оказаться на самом дне', 'reach the worst point in your life'),
        story: l('Rock bottom це кам’яне дно, нижче якого вже нікуди. Вираз означає, що гірше вже не буде, тож далі можна тільки підніматися.', 'Rock bottom это каменное дно, ниже которого уже некуда. Выражение значит, что хуже уже не будет, и дальше можно только подниматься.', 'Rock bottom is the stone floor you can’t go below. The phrase means things can’t get worse, so the only way is up.'),
        ex: ['After he lost his job, he hit rock bottom.', 'She hit rock bottom, but then she started again.'],
        similar: ['to be at your lowest'],
      },
      {
        en: 'to bounce back',
        m: l('швидко відновитися', 'быстро восстановиться', 'recover quickly after a problem'),
        story: l('Як м’ячик, який відскакує від підлоги, людина повертається до нормального життя після невдачі.', 'Как мячик, который отскакивает от пола, человек возвращается к нормальной жизни после неудачи.', 'Like a ball bouncing off the floor, a person comes back to normal life after a failure.'),
        ex: ['Our team lost the first match but bounced back in the second.'],
        tip: l('Часто кажуть bounce back from something: bounce back from an injury.', 'Часто говорят bounce back from something: bounce back from an injury.', 'People often say bounce back from something: bounce back from an injury.'),
      },
    ],
    culture: [
      l('Imagine Dragons родом з Лас-Вегаса. Їхні пісні часто звучать у трейлерах фільмів, рекламі та відеоіграх.', 'Imagine Dragons родом из Лас-Вегаса. Их песни часто звучат в трейлерах фильмов, рекламе и видеоиграх.', 'Imagine Dragons come from Las Vegas. Their songs are often used in film trailers, adverts and video games.'),
    ],
  },
  'counting-stars': {
    intro: l(
      'Пісня про вибір між грошима й мрією. Ось розмовні вирази про гроші, ризик і безсонні ночі. Усі приклади наші власні.',
      'Песня о выборе между деньгами и мечтой. Вот разговорные выражения о деньгах, риске и бессонных ночах. Все примеры наши собственные.',
      'A song about choosing between money and dreams. Here are everyday expressions about money, risk and sleepless nights. All the examples are our own.',
    ),
    phrases: [
      {
        en: 'money can’t buy happiness',
        m: l('щастя за гроші не купиш', 'счастье за деньги не купишь', 'being rich doesn’t make you happy'),
        story: l('Відоме прислів’я, яке є в багатьох мовах. Його згадують, коли хтось думає лише про гроші.', 'Известная пословица, которая есть во многих языках. Её вспоминают, когда кто-то думает только о деньгах.', 'A well-known saying found in many languages. People use it when someone thinks only about money.'),
        ex: ['He has a big house, but money can’t buy happiness.'],
      },
      {
        en: 'to play it safe',
        m: l('не ризикувати', 'не рисковать', 'avoid risks'),
        story: l('Протилежність до take a risk. Людина обирає безпечний шлях, навіть якщо він нудний.', 'Противоположность take a risk. Человек выбирает безопасный путь, даже если он скучный.', 'The opposite of take a risk. You choose the safe way, even if it’s boring.'),
        ex: ['I played it safe and chose the easy question.'],
        similar: ['to be on the safe side'],
      },
      {
        en: 'to toss and turn',
        m: l('крутитися в ліжку, не могти заснути', 'ворочаться в кровати, не мочь уснуть', 'move around in bed because you can’t sleep'),
        story: l('Toss означає підкидати, turn повертати. Саме так ми рухаємося в ліжку, коли щось не дає спати.', 'Toss значит подбрасывать, turn поворачивать. Именно так мы двигаемся в кровати, когда что-то не даёт спать.', 'Toss means throw and turn means rotate. That’s how we move in bed when something keeps us awake.'),
        ex: ['I was tossing and turning all night before the exam.'],
      },
    ],
    culture: [
      l('OneRepublic це американський поп-рок гурт з Колорадо. Їхні пісні часто використовують у фільмах і серіалах.', 'OneRepublic это американская поп-рок группа из Колорадо. Их песни часто используют в фильмах и сериалах.', 'OneRepublic is an American pop-rock band from Colorado. Their songs are often used in films and TV series.'),
    ],
  },
  'viva-la-vida': {
    intro: l(
      'Пісня про короля, який утратив владу, тож ось вирази про успіх, падіння й історію. Усі приклади наші власні.',
      'Песня о короле, который потерял власть, поэтому вот выражения об успехе, падении и истории. Все примеры наши собственные.',
      'The song is about a king who lost his power, so here are expressions about success, failure and history. All the examples are our own.',
    ),
    phrases: [
      {
        en: 'to rise and fall',
        m: l('злет і падіння', 'взлёт и падение', 'become powerful and then lose power'),
        story: l('Так часто кажуть про імперії, компанії й зірок: спочатку вони на вершині, потім втрачають усе.', 'Так часто говорят об империях, компаниях и звёздах: сначала они на вершине, потом теряют всё.', 'People often say this about empires, companies and stars: first they are at the top, then they lose everything.'),
        ex: ['The film tells about the rise and fall of a famous band.'],
      },
      {
        en: 'to be on top of the world',
        m: l('бути на вершині щастя', 'быть на седьмом небе', 'feel extremely happy and successful'),
        story: l('Людина відчуває себе так, ніби стоїть на найвищій точці світу.', 'Человек чувствует себя так, будто стоит на самой высокой точке мира.', 'You feel as if you’re standing on the highest point of the world.'),
        ex: ['When we won the cup, I was on top of the world.'],
      },
      {
        en: 'history repeats itself',
        m: l('історія повторюється', 'история повторяется', 'the same things happen again'),
        story: l('Цей вираз кажуть, коли бачать, що люди роблять ті самі помилки, що й колись.', 'Это выражение говорят, когда видят, что люди совершают те же ошибки, что и раньше.', 'People say this when others make the same mistakes as in the past.'),
        ex: ['They lost the final again. History repeats itself!'],
      },
    ],
    culture: [
      l('Фріда Кало це мексиканська художниця, відома автопортретами. Свою останню картину з кавунами вона підписала словами «Viva la Vida».', 'Фрида Кало это мексиканская художница, известная автопортретами. Свою последнюю картину с арбузами она подписала словами «Viva la Vida».', 'Frida Kahlo was a Mexican artist famous for her self-portraits. She signed her last painting of watermelons with the words Viva la Vida.'),
    ],
  },
  'heat-waves': {
    intro: l(
      'Пісня про спеку і сум за людиною. Ось вирази про погоду, які англійці вживають і про почуття. Усі приклади наші власні.',
      'Песня о жаре и грусти по человеку. Вот выражения о погоде, которые англичане используют и для чувств. Все примеры наши собственные.',
      'A song about heat and missing someone. Here are weather expressions that English speakers also use for feelings. All the examples are our own.',
    ),
    phrases: [
      {
        en: 'to feel under the weather',
        m: l('погано почуватися', 'плохо себя чувствовать', 'feel a little ill'),
        story: l('Колись моряки, яким ставало погано під час шторму, спускалися під палубу, тобто «під погоду».', 'Когда-то моряки, которым становилось плохо во время шторма, спускались под палубу, то есть «под погоду».', 'Sailors who felt sick during a storm went below deck, under the weather.'),
        ex: ['I’m feeling a bit under the weather today.'],
      },
      {
        en: 'it’s boiling',
        m: l('страшенна спека', 'ужасная жара', 'it’s extremely hot'),
        story: l('Boil означає кипіти. Так кажуть, коли дуже спекотно.', 'Boil значит кипеть. Так говорят, когда очень жарко.', 'Boil means to reach 100 degrees. People say it when it’s very hot.'),
        ex: ['Open the window, it’s boiling in here!'],
        similar: ['it’s roasting', 'it’s scorching'],
      },
      {
        en: 'to miss someone like crazy',
        m: l('шалено сумувати за кимось', 'безумно скучать по кому-то', 'miss someone very much'),
        story: l('Like crazy в розмовній мові підсилює будь-яке дієслово: дуже сильно.', 'Like crazy в разговорной речи усиливает любой глагол: очень сильно.', 'In informal English, like crazy makes any verb stronger: very much.'),
        ex: ['I miss my cousins like crazy.'],
      },
    ],
    culture: [
      l('Glass Animals це гурт з Оксфорда. Вони відомі незвичним звуком і дивними, яскравими кліпами.', 'Glass Animals это группа из Оксфорда. Они известны необычным звуком и странными, яркими клипами.', 'Glass Animals are a band from Oxford. They are known for their unusual sound and colourful, strange videos.'),
    ],
  },
};

export const MEANING_D: Record<string, SongMeaning> = {
  'believer': {
    story: [
      l('Герой розповідає, що колись біль ламав його, а тепер навчив вірити.', 'Герой рассказывает, что когда-то боль ломала его, а теперь научила верить.', 'The singer says pain used to break him, but now it has taught him to believe.'),
      l('Він не просить, щоб труднощі зникли, а дякує їм за те, що став сильнішим.', 'Он не просит, чтобы трудности исчезли, а благодарит их за то, что стал сильнее.', 'He doesn’t ask for problems to go away; he thanks them for making him stronger.'),
      l('Сенс: справжня віра в себе з’являється тоді, коли проходиш через важке.', 'Смысл: настоящая вера в себя появляется тогда, когда проходишь через трудное.', 'The message: real self-belief comes when you go through something hard.'),
    ],
    codes: [c('pain', 'вчитель, а не ворог', 'учитель, а не враг', 'a teacher, not an enemy'), c('the boxing ring', 'боротьба з самим собою', 'борьба с самим собой', 'fighting yourself'), c('a believer', 'людина, яка знову вірить у себе', 'человек, который снова верит в себя', 'someone who believes in himself again')],
  },
  'counting-stars': {
    story: [
      l('Герой не спить ночами, бо думає про гроші й про те, чи правильно він живе.', 'Герой не спит ночами, потому что думает о деньгах и о том, правильно ли он живёт.', 'The singer can’t sleep because he worries about money and whether he’s living the right way.'),
      l('Він вирішує, що мріяти важливіше, ніж рахувати гроші.', 'Он решает, что мечтать важнее, чем считать деньги.', 'He decides that dreaming is more important than counting money.'),
      l('Сенс: життя варто вимірювати враженнями, а не сумою на рахунку.', 'Смысл: жизнь стоит измерять впечатлениями, а не суммой на счёте.', 'The message: measure life by experiences, not by the money in your account.'),
    ],
    codes: [c('counting stars', 'мріяти й жити повністю', 'мечтать и жить полностью', 'dreaming and living fully'), c('counting dollars', 'гонитва за грошима', 'погоня за деньгами', 'chasing money'), c('losing sleep', 'тривога про майбутнє', 'тревога о будущем', 'worry about the future')],
  },
  'viva-la-vida': {
    story: [
      l('Король, який колись правив світом, тепер сам підмітає вулиці свого колишнього королівства.', 'Король, который когда-то правил миром, теперь сам подметает улицы своего бывшего королевства.', 'A king who once ruled the world now sweeps the streets of his former kingdom.'),
      l('Він згадує, як люди його слухалися, і розуміє, що влада була нетривкою.', 'Он вспоминает, как люди его слушались, и понимает, что власть была непрочной.', 'He remembers how people obeyed him and understands that his power was fragile.'),
      l('Сенс: успіх і влада минають, а важливо, яким ти був як людина.', 'Смысл: успех и власть проходят, а важно, каким ты был как человек.', 'The message: success and power fade; what matters is the kind of person you were.'),
    ],
    codes: [c('the king', 'будь-яка людина на вершині', 'любой человек на вершине', 'anyone at the top'), c('sweeping the streets', 'падіння й простота', 'падение и простота', 'a fall and a simple life'), c('the bells', 'пам’ять про велич', 'память о величии', 'a memory of greatness')],
  },
  'heat-waves': {
    story: [
      l('Літо, спека, а герой не може перестати думати про людину, якої вже немає поруч.', 'Лето, жара, а герой не может перестать думать о человеке, которого уже нет рядом.', 'It’s summer and hot, but the singer can’t stop thinking about someone who is gone.'),
      l('Він розуміє, що не може допомогти цій людині, і це найважче.', 'Он понимает, что не может помочь этому человеку, и это самое тяжёлое.', 'He realises he can’t help that person, and that is the hardest part.'),
      l('Сенс: іноді любити означає відпустити.', 'Смысл: иногда любить значит отпустить.', 'The message: sometimes loving someone means letting them go.'),
    ],
    codes: [c('the heat waves', 'спогади, що накривають хвилею', 'воспоминания, накрывающие волной', 'memories that come in waves'), c('late nights', 'час, коли сумуєш найбільше', 'время, когда скучаешь больше всего', 'the time you miss someone most'), c('summer', 'щасливе минуле', 'счастливое прошлое', 'a happy past')],
  },
};
