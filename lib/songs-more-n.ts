// Уроки до хітів 80-х і 90-х, частина N (17.12). Тексти пісень не публікуємо: лише власні пояснення й вправи.
import type { SongLesson } from './songs-more';

type L = { uk: string; ru: string; en: string };
const l = (uk: string, ru: string, en: string): L => ({ uk, ru, en });
type V = { en: string; uk: string; ru: string; ex: string };
const v = (en: string, uk: string, ru: string, ex: string): V => ({ en, uk, ru, ex });
const g = (uk: string, ru: string, en: string, items: V[]) => ({ group: l(uk, ru, en), items });
const q = (qq: string, opts: string[], a: string) => ({ q: qq, opts, a });
const f = (qq: string, a: string) => ({ q: qq, a });

export const MORE_N: Record<string, SongLesson> = {
  'the-sign': {
    facts: [
      l('Пісня вийшла 1993 року. Ace of Base родом зі шведського Гетеборга.', 'Песня вышла в 1993 году. Ace of Base родом из шведского Гётеборга.', 'The song came out in 1993. Ace of Base come from Gothenburg, Sweden.'),
      l('У США вона шість тижнів була першою.', 'В США она шесть недель была первой.', 'In the US it spent six weeks at number one.'),
      l('За підсумками Billboard це пісня номер один 1994 року.', 'По итогам Billboard это песня номер один 1994 года.', 'Billboard named it the number one song of 1994.'),
      l('У гурті були двоє хлопців і дві сестри: Йонас і Ульф, Лінн і Єнні.', 'В группе были два участника и две сестры: Йонас и Ульф, Линн и Йенни.', 'The band had two men and two sisters: Jonas and Ulf, Linn and Jenny.'),
    ],
    warmup: ['Do you believe in signs?', 'What was the biggest change in your life?', 'Which Swedish bands do you know?'],
    vocab: [
      g('Зміни', 'Перемены', 'Change', [v('to move on', 'йти далі', 'двигаться дальше', 'After the divorce she moved on quickly.'), v('a fresh start', 'новий початок', 'новый старт', 'The new job is a fresh start.'), v('to leave behind', 'залишити позаду', 'оставить позади', 'He left his old habits behind.'), v('to see the light', 'прозріти', 'прозреть', 'One day I just saw the light.'), v('to start over', 'почати спочатку', 'начать заново', 'It’s never too late to start over.')]),
      g('Почуття', 'Чувства', 'Feelings', [v('free', 'вільний', 'свободный', 'I feel free when I travel.'), v('relieved', 'з полегшенням', 'с облегчением', 'I was relieved when the exam was over.'), v('stuck', 'застряглий', 'застрявший', 'I felt stuck in that town.'), v('confident', 'впевнений', 'уверенный', 'She is more confident now.'), v('hopeful', 'сповнений надії', 'полный надежды', 'We are hopeful about the future.')]),
    ],
    grammar: l(
      'Present Perfect для змін з результатом зараз: I have changed. She has moved to Kyiv. Have you ever started over? Утворення: have/has + V3. Конкретний час у минулому (yesterday, in 2020) з Present Perfect не вживаємо.',
      'Present Perfect для перемен с результатом сейчас: I have changed. She has moved to Kyiv. Have you ever started over? Образование: have/has + V3. Конкретное время в прошлом (yesterday, in 2020) с Present Perfect не употребляем.',
      'Present Perfect for changes with a result now: I have changed. She has moved to Kyiv. Have you ever started over? Form: have/has + past participle. Don’t use it with a finished time like yesterday or in 2020.'),
    grammarEx: [
      q('She ___ a new job. She starts on Monday.', ['has found', 'found yesterday', 'have found'], 'has found'),
      q('I ___ never felt so free.', ['have', 'has', 'am'], 'have'),
      q('We moved here ___.', ['in 2019', 'ever', 'yet'], 'in 2019'),
      q('___ you ever started over?', ['Have', 'Did', 'Are'], 'Have'),
      q('He ___ changed a lot since school.', ['has', 'have', 'is'], 'has'),
      q('They ___ the band in 1990.', ['started', 'have started', 'has started'], 'started'),
    ],
    gapfill: [f('After the break-up she decided to move ___.', 'on'), f('This new city is a fresh ___ for us.', 'start'), f('He felt ___ in his boring job for years.', 'stuck'), f('I was so ___ when the plane landed.', 'relieved'), f('It’s never too late to start ___.', 'over'), f('She left her old life ___.', 'behind')],
    listen: [
      l('Який ритм у пісні: реґі, рок чи балада?', 'Какой ритм в песне: регги, рок или баллада?', 'What is the rhythm: reggae, rock or ballad?'),
      l('Скільки голосів ти чуєш: один чи два?', 'Сколько голосов ты слышишь: один или два?', 'How many voices do you hear: one or two?'),
      l('Настрій пісні сумний чи радісний? Чому, на твою думку?', 'Настроение песни грустное или радостное? Почему, по-твоему?', 'Is the mood sad or happy? Why do you think so?'),
    ],
    speaking: ['What has changed in your life in the last five years?', 'What sign would make you change your job?', 'Is it easier to start over at 20 or at 40?', 'What have you left behind that you don’t miss?', 'Which 90s song reminds you of a happy time?'],
    roleplay: l('A: подруга, яка щойно розійшлася з хлопцем і засмучена. B: підтримуєш і показуєш, що це новий початок. Використовуйте Present Perfect.', 'A: подруга, которая только что рассталась с парнем и расстроена. B: поддерживаешь и показываешь, что это новый старт. Используйте Present Perfect.', 'A: a friend who has just broken up and is upset. B: support her and show it’s a fresh start. Use the present perfect.'),
    writing: l('Напиши (80-100 слів) про зміну у твоєму житті, яка спершу здавалася поганою, а виявилася хорошою.', 'Напиши (80-100 слов) о перемене в твоей жизни, которая сначала казалась плохой, а оказалась хорошей.', 'Write (80-100 words) about a change in your life that seemed bad at first but turned out well.'),
  },
  'all-that-she-wants': {
    facts: [
      l('Пісня вийшла 1992 року на дебютному альбомі Ace of Base.', 'Песня вышла в 1992 году на дебютном альбоме Ace of Base.', 'The song came out in 1992 on Ace of Base’s first album.'),
      l('Вона стала першою у Великій Британії та в багатьох країнах Європи.', 'Она стала первой в Великобритании и во многих странах Европы.', 'It went to number one in the UK and many European countries.'),
      l('Повільний реґі-ритм тоді був незвичним для поп-хітів.', 'Медленный регги-ритм тогда был необычным для поп-хитов.', 'Its slow reggae rhythm was unusual for pop hits then.'),
      l('Після цього успіху гурт підкорив і США.', 'После этого успеха группа покорила и США.', 'After this success the band conquered the US too.'),
    ],
    warmup: ['Where do people meet partners today?', 'Is it OK to be single at 35?', 'What did people dance to in the 90s?'],
    vocab: [
      g('Стосунки', 'Отношения', 'Relationships', [v('single', 'без пари', 'без пары', 'He’s single and happy.'), v('to go on a date', 'піти на побачення', 'пойти на свидание', 'We went on a date last Friday.'), v('to break up', 'розійтися', 'расстаться', 'They broke up in May.'), v('to get over', 'пережити', 'пережить', 'She got over him quickly.'), v('to fall for', 'закохатися', 'влюбиться', 'I fell for her smile.')]),
      g('Самотність', 'Одиночество', 'Being alone', [v('lonely', 'самотній', 'одинокий', 'Big cities can be lonely.'), v('alone', 'на самоті', 'один', 'I like eating alone sometimes.'), v('independent', 'незалежний', 'независимый', 'She is very independent.'), v('to miss', 'сумувати', 'скучать', 'I miss my friends.'), v('company', 'компанія', 'компания', 'Thanks for the company!')]),
    ],
    grammar: l(
      'Want / would like + людина + to + дієслово: I want you to stay. She’d like him to call. Не кажемо «I want that you stay». Так само: ask someone to, tell someone to.',
      'Want / would like + человек + to + глагол: I want you to stay. She’d like him to call. Не говорим «I want that you stay». Так же: ask someone to, tell someone to.',
      'Want / would like + person + to + verb: I want you to stay. She’d like him to call. We don’t say “I want that you stay”. The same with ask someone to, tell someone to.'),
    grammarEx: [
      q('I want you ___ me the truth.', ['to tell', 'tell', 'that you tell'], 'to tell'),
      q('She’d like him ___ her more often.', ['to call', 'calls', 'calling'], 'to call'),
      q('My boss asked me ___ late.', ['to stay', 'stay', 'staying'], 'to stay'),
      q('Do you want ___ to cook tonight?', ['me', 'I', 'my'], 'me'),
      q('They told us ___ the door.', ['to close', 'close', 'closing'], 'to close'),
      q('She is lonely, but she doesn’t want ___ alone.', ['to be', 'be', 'being'], 'to be'),
    ],
    gapfill: [f('He’s been ___ since his divorce.', 'single'), f('It took her months to get ___ him.', 'over'), f('Living in a new city can feel ___.', 'lonely'), f('They went on a ___ to the cinema.', 'date'), f('I want you ___ be honest with me.', 'to'), f('She’s very ___ and pays for everything herself.', 'independent')],
    listen: [
      l('Пісня швидка чи повільна? Під неї можна танцювати?', 'Песня быстрая или медленная? Под неё можно танцевать?', 'Is the song fast or slow? Can you dance to it?'),
      l('Яке слово найчастіше повторюється в приспіві?', 'Какое слово чаще всего повторяется в припеве?', 'Which word is repeated most in the chorus?'),
      l('Як ти думаєш, хто «вона» з назви? Опиши її.', 'Как думаешь, кто «она» из названия? Опиши её.', 'Who do you think “she” is? Describe her.'),
    ],
    speaking: ['What do you want your partner or friends to do for you?', 'How do people meet today compared to the 90s?', 'Is it better to be alone than with the wrong person?', 'What helps people get over a break-up?', 'Which songs remind you of your first love?'],
    roleplay: l('A: друг, який хоче, щоб ти познайомив(ла) його з кимось. B: питаєш, якої людини він шукає. Використовуйте want someone to, would like someone to.', 'A: друг, который хочет, чтобы ты познакомил(а) его с кем-то. B: спрашиваешь, какого человека он ищет. Используйте want someone to, would like someone to.', 'A: a friend who wants you to introduce him to someone. B: ask what kind of person he is looking for. Use want someone to, would like someone to.'),
    writing: l('Напиши профіль для сайту знайомств (60-80 слів): хто ти і якої людини шукаєш. Можна вигаданий.', 'Напиши профиль для сайта знакомств (60-80 слов): кто ты и какого человека ищешь. Можно выдуманный.', 'Write a dating profile (60-80 words): who you are and who you are looking for. It can be invented.'),
  },
  'what-is-love': {
    facts: [
      l('Пісня вийшла 1993 року і стала головним хітом Хаддавея.', 'Песня вышла в 1993 году и стала главным хитом Хаддауэя.', 'The song came out in 1993 and became Haddaway’s biggest hit.'),
      l('Співак народився у Тринидаді й Тобаго, а записав пісню в Німеччині.', 'Певец родился в Тринидаде и Тобаго, а записал песню в Германии.', 'The singer was born in Trinidad and Tobago and recorded the song in Germany.'),
      l('Це один із символів євроденсу 90-х.', 'Это один из символов евроденса 90-х.', 'It is one of the symbols of 90s Eurodance.'),
      l('Наприкінці 90-х пісня отримала друге життя завдяки комедійним скетчам про двох друзів у клубі.', 'В конце 90-х песня получила вторую жизнь благодаря комедийным скетчам о двух друзьях в клубе.', 'In the late 90s it got a second life thanks to comedy sketches about two friends in a club.'),
    ],
    warmup: ['How would you explain love to a child?', 'Do you like dancing at parties?', 'What 90s dance songs do you know?'],
    vocab: [
      g('Почуття', 'Чувства', 'Feelings', [v('to hurt', 'ранити', 'ранить', 'His words really hurt me.'), v('to trust', 'довіряти', 'доверять', 'I trust my best friend.'), v('to be scared', 'боятися', 'бояться', 'I’m scared of losing you.'), v('to care about', 'піклуватися', 'заботиться', 'I really care about you.'), v('to be honest', 'бути чесним', 'быть честным', 'Please be honest with me.')]),
      g('Вечірка', 'Вечеринка', 'Party', [v('a dance floor', 'танцпол', 'танцпол', 'The dance floor was full.'), v('a DJ', 'діджей', 'диджей', 'The DJ played 90s hits all night.'), v('to dance all night', 'танцювати всю ніч', 'танцевать всю ночь', 'We danced all night.'), v('a beat', 'ритм, біт', 'ритм, бит', 'I love this beat.'), v('to nod', 'кивати', 'кивать', 'He nodded to the music.')]),
    ],
    grammar: l(
      'Наказовий спосіб: Come here! Be careful! Заперечення: Don’t + дієслово: Don’t go. Don’t be sad. Ввічливіше: Please don’t… або Could you not…?',
      'Повелительное наклонение: Come here! Be careful! Отрицание: Don’t + глагол: Don’t go. Don’t be sad. Вежливее: Please don’t… или Could you not…?',
      'Imperatives: Come here! Be careful! Negative: Don’t + verb: Don’t go. Don’t be sad. More polite: Please don’t… or Could you not…?'),
    grammarEx: [
      q('___ worry, everything will be fine.', ['Don’t', 'Not', 'No'], 'Don’t'),
      q('___ careful, the floor is wet.', ['Be', 'Are', 'Being'], 'Be'),
      q('Please don’t ___ late tomorrow.', ['be', 'are', 'being'], 'be'),
      q('___ me the truth!', ['Tell', 'To tell', 'Telling'], 'Tell'),
      q('Don’t ___ games with me.', ['play', 'plays', 'playing'], 'play'),
      q('What ___ love? Nobody knows for sure.', ['is', 'are', 'be'], 'is'),
    ],
    gapfill: [f('Please be ___ with me. Do you like her?', 'honest'), f('Don’t ___ my feelings, please.', 'hurt'), f('The DJ played the song and the dance ___ filled up.', 'floor'), f('I ___ you completely.', 'trust'), f('He ___ his head to the music.', 'nodded'), f('I really care ___ you.', 'about')],
    listen: [
      l('Порахуй, скільки разів звучить питання з назви.', 'Посчитай, сколько раз звучит вопрос из названия.', 'Count how many times you hear the question from the title.'),
      l('Голос співака високий чи низький, сильний чи тихий?', 'Голос певца высокий или низкий, сильный или тихий?', 'Is the singer’s voice high or low, strong or soft?'),
      l('Біт швидкий чи повільний? Спробуй постукати в такт.', 'Бит быстрый или медленный? Попробуй постучать в такт.', 'Is the beat fast or slow? Try tapping along.'),
    ],
    speaking: ['What is love for you? Give three ideas.', 'What should people never do in a relationship? Use Don’t…', 'Why were 90s dance hits so popular?', 'Do you dance at weddings and parties?', 'Which song always makes you dance?'],
    roleplay: l('A: молодий хлопець перед першим побаченням нервує. B: досвідчений друг дає поради: Do… / Don’t…', 'A: молодой парень перед первым свиданием нервничает. B: опытный друг даёт советы: Do… / Don’t…', 'A: a young man nervous before a first date. B: an experienced friend gives advice: Do… / Don’t…'),
    writing: l('Напиши 10 правил для щасливих стосунків у формі Do… і Don’t…', 'Напиши 10 правил для счастливых отношений в форме Do… и Don’t…', 'Write ten rules for a happy relationship using Do… and Don’t…'),
  },
  'it-must-have-been-love': {
    facts: [
      l('Roxette це шведський дует: Пер Гессле і Марі Фредрікссон.', 'Roxette это шведский дуэт: Пер Гессле и Мари Фредрикссон.', 'Roxette is a Swedish duo: Per Gessle and Marie Fredriksson.'),
      l('Перша версія вийшла 1987 року як різдвяна пісня у Швеції.', 'Первая версия вышла в 1987 году как рождественская песня в Швеции.', 'The first version came out in 1987 as a Christmas song in Sweden.'),
      l('Світову славу пісня здобула у фільмі «Красуня» 1990 року.', 'Мировую славу песня получила в фильме «Красотка» 1990 года.', 'It became a world hit in the 1990 film Pretty Woman.'),
      l('1990 року вона очолила американський чарт Billboard Hot 100.', 'В 1990 году она возглавила американский чарт Billboard Hot 100.', 'In 1990 it topped the US Billboard Hot 100.'),
    ],
    warmup: ['Which films have great love songs?', 'Do you listen to sad songs when you are sad?', 'Is it easy to know you are in love?'],
    vocab: [
      g('Розставання', 'Расставание', 'Break-up', [v('to be over', 'скінчитися', 'закончиться', 'It’s over between us.'), v('to miss', 'сумувати', 'скучать', 'I miss you every day.'), v('heartbroken', 'з розбитим серцем', 'с разбитым сердцем', 'She was heartbroken after he left.'), v('to fade', 'згасати', 'угасать', 'The memories slowly faded.'), v('to regret', 'шкодувати', 'сожалеть', 'Do you regret leaving?')]),
      g('Загадки минулого', 'Загадки прошлого', 'Past mysteries', [v('a clue', 'підказка, доказ', 'подсказка, улика', 'The detective found a clue.'), v('to guess', 'здогадуватися', 'догадываться', 'Can you guess what happened?'), v('obviously', 'очевидно', 'очевидно', 'He obviously forgot.'), v('probably', 'мабуть', 'наверное', 'She probably missed the bus.'), v('impossible', 'неможливо', 'невозможно', 'That’s impossible, I saw him today.')]),
    ],
    grammar: l(
      'Модальні дієслова для припущень про минуле + have + V3: must have (майже впевнений, що так), might / may / could have (можливо), can’t have (впевнений, що ні). The street is wet. It must have rained. She can’t have seen me, she was in Paris.',
      'Модальные глаголы для предположений о прошлом + have + V3: must have (почти уверен, что да), might / may / could have (возможно), can’t have (уверен, что нет). The street is wet. It must have rained. She can’t have seen me, she was in Paris.',
      'Modals for guessing about the past + have + past participle: must have (almost sure), might / may / could have (possible), can’t have (sure it didn’t happen). The street is wet. It must have rained. She can’t have seen me, she was in Paris.'),
    grammarEx: [
      q('The street is wet. It ___ rained.', ['must have', 'can’t have', 'must'], 'must have'),
      q('She’s not answering. She ___ fallen asleep.', ['might have', 'can’t have', 'must'], 'might have'),
      q('He ___ stolen it, he was with me all day.', ['can’t have', 'must have', 'might'], 'can’t have'),
      q('You look tired. You must have ___ late.', ['worked', 'work', 'working'], 'worked'),
      q('It must have ___ love.', ['been', 'be', 'was'], 'been'),
      q('They ___ have forgotten, I reminded them twice.', ['can’t', 'must', 'should'], 'can’t'),
    ],
    gapfill: [f('She was ___ when he left without a word.', 'heartbroken'), f('The detective found an important ___.', 'clue'), f('He’s not here. He must ___ gone home.', 'have'), f('Our love slowly ___ away.', 'faded'), f('I ___ my old friends from school.', 'miss'), f('That’s ___! I locked the door myself.', 'impossible')],
    listen: [
      l('Пісня починається тихо чи одразу голосно? Коли вона стає сильнішою?', 'Песня начинается тихо или сразу громко? Когда она становится сильнее?', 'Does the song start quietly or loudly? When does it get stronger?'),
      l('Порахуй, скільки разів ти чуєш must have.', 'Посчитай, сколько раз ты слышишь must have.', 'Count how many times you hear must have.'),
      l('Які інструменти ти чуєш?', 'Какие инструменты ты слышишь?', 'Which instruments can you hear?'),
    ],
    speaking: ['Your colleague came to work with a big smile. What must have happened?', 'Tell about a mystery from your life. What might have happened?', 'Which film soundtrack do you love?', 'How do you know a relationship is over?', 'Do you regret anything from your twenties?'],
    roleplay: l('Двоє сусідів бачать, що біля сусіднього будинку стоять пожежна машина, квіти й торт. Здогадуйтеся, що сталося: must have, might have, can’t have.', 'Двое соседей видят, что у соседнего дома стоят пожарная машина, цветы и торт. Догадывайтесь, что случилось: must have, might have, can’t have.', 'Two neighbours see a fire engine, flowers and a cake outside the house next door. Guess what happened: must have, might have, can’t have.'),
    writing: l('Напиши коротку детективну історію (80-100 слів), де герой здогадується, що сталося. Використай must have, might have і can’t have.', 'Напиши короткую детективную историю (80-100 слов), где герой догадывается, что случилось. Используй must have, might have и can’t have.', 'Write a short detective story (80-100 words) where the hero works out what happened. Use must have, might have and can’t have.'),
  },
  'sweet-dreams': {
    facts: [
      l('Eurythmics це Енні Леннокс і Дейв Стюарт. Пісня вийшла 1983 року.', 'Eurythmics это Энни Леннокс и Дейв Стюарт. Песня вышла в 1983 году.', 'Eurythmics are Annie Lennox and Dave Stewart. The song came out in 1983.'),
      l('У США вона стала першою в чарті Billboard Hot 100.', 'В США она стала первой в чарте Billboard Hot 100.', 'It reached number one on the US Billboard Hot 100.'),
      l('Головна мелодія зіграна на синтезаторі, що було дуже модно в 80-х.', 'Главная мелодия сыграна на синтезаторе, что было очень модно в 80-х.', 'The main melody is played on a synthesizer, very fashionable in the 80s.'),
      l('Образ Енні Леннокс з кліпу (костюм і коротке помаранчеве волосся) досі копіюють на вечірках у стилі 80-х.', 'Образ Энни Леннокс из клипа (костюм и короткие оранжевые волосы) до сих пор копируют на вечеринках в стиле 80-х.', 'Annie Lennox’s look in the video (suit and short orange hair) is still copied at 80s parties.'),
    ],
    warmup: ['What are you looking for in life right now?', 'Do you remember your dreams?', 'What do you know about 80s fashion?'],
    vocab: [
      g('Люди й стосунки', 'Люди и отношения', 'People', [v('to use someone', 'використовувати когось', 'использовать кого-то', 'I think he’s using you.'), v('to take advantage of', 'скористатися', 'воспользоваться', 'They took advantage of her kindness.'), v('to abuse', 'зловживати', 'злоупотреблять', 'He abused his power.'), v('to agree', 'погоджуватися', 'соглашаться', 'Who am I to disagree?'), v('selfish', 'егоїстичний', 'эгоистичный', 'It was a selfish decision.')]),
      g('Мрії', 'Мечты', 'Dreams', [v('a dream', 'мрія, сон', 'мечта, сон', 'My dream is to live by the sea.'), v('a nightmare', 'кошмар', 'кошмар', 'I had a nightmare last night.'), v('to come true', 'збутися', 'сбыться', 'Her dream came true.'), v('to chase', 'гнатися за', 'гнаться за', 'Chase your dreams!'), v('ambitious', 'амбітний', 'амбициозный', 'He is very ambitious.')]),
    ],
    grammar: l(
      'Неозначені займенники: some- (у ствердженнях), any- (у питаннях і запереченнях), every- (усі), no- (ніхто, ніщо). Everybody wants something. Is anybody home? Nobody knows. Після everybody, nobody дієслово в однині: Everybody is…',
      'Неопределённые местоимения: some- (в утверждениях), any- (в вопросах и отрицаниях), every- (все), no- (никто, ничто). Everybody wants something. Is anybody home? Nobody knows. После everybody, nobody глагол в единственном числе: Everybody is…',
      'Indefinite pronouns: some- (positive), any- (questions and negatives), every- (all), no- (none). Everybody wants something. Is anybody home? Nobody knows. After everybody and nobody, use a singular verb: Everybody is…'),
    grammarEx: [
      q('Everybody ___ looking for something.', ['is', 'are', 'be'], 'is'),
      q('Is ___ at home? I can’t hear anything.', ['anybody', 'somebody', 'nobody'], 'anybody'),
      q('I didn’t buy ___ at the market.', ['anything', 'something', 'nothing'], 'anything'),
      q('___ knows the answer. It’s a mystery.', ['Nobody', 'Anybody', 'Everybody'], 'Nobody'),
      q('I want to go ___ warm this winter.', ['somewhere', 'anywhere', 'nowhere'], 'somewhere'),
      q('Don’t worry, ___ makes mistakes.', ['everyone', 'anyone', 'no one'], 'everyone'),
    ],
    gapfill: [f('He only calls when he needs money. He’s ___ you.', 'using'), f('I had a terrible ___ about exams.', 'nightmare'), f('Her dream of living in Italy came ___.', 'true'), f('Don’t let people take ___ of you.', 'advantage'), f('He is very ___ and wants to be a director.', 'ambitious'), f('Nobody ___ what will happen tomorrow.', 'knows')],
    listen: [
      l('Який інструмент грає головну мелодію?', 'Какой инструмент играет главную мелодию?', 'Which instrument plays the main melody?'),
      l('Голос співачки теплий чи холодний? Як він пасує до змісту?', 'Голос певицы тёплый или холодный? Как он подходит к содержанию?', 'Is the singer’s voice warm or cold? How does it fit the meaning?'),
      l('Що незвичного ти помітив(ла) в кліпі?', 'Что необычного ты заметил(а) в клипе?', 'What unusual things did you notice in the video?'),
    ],
    speaking: ['Is everybody looking for the same thing in life?', 'Have you met people who use others?', 'What dream of yours has come true?', 'Which 80s looks would you wear today?', 'Do dreams at night mean anything?'],
    roleplay: l('A: журналіст на вулиці. B: перехожий. Журналіст питає: What is everybody looking for today? Використовуйте some-, any-, every-, no-.', 'A: журналист на улице. B: прохожий. Журналист спрашивает: What is everybody looking for today? Используйте some-, any-, every-, no-.', 'A: a street reporter. B: a passer-by. The reporter asks: What is everybody looking for today? Use some-, any-, every-, no-.'),
    writing: l('Напиши (80-100 слів), чого, на твою думку, шукають люди у твоєму місті. Використай щонайменше п’ять неозначених займенників.', 'Напиши (80-100 слов), что, по-твоему, ищут люди в твоём городе. Используй минимум пять неопределённых местоимений.', 'Write (80-100 words) about what people in your town are looking for. Use at least five indefinite pronouns.'),
  },
  'torn': {
    facts: [
      l('Пісня вийшла 1997 року на дебютному альбомі Наталі Імбрульї.', 'Песня вышла в 1997 году на дебютном альбоме Натали Имбрульи.', 'The song came out in 1997 on Natalie Imbruglia’s first album.'),
      l('До музики Наталі знімалася в австралійському серіалі «Сусіди».', 'До музыки Натали снималась в австралийском сериале «Соседи».', 'Before music, Natalie acted in the Australian series Neighbours.'),
      l('«Torn» це кавер: пісню записували інші виконавці ще до неї.', '«Torn» это кавер: песню записывали другие исполнители ещё до неё.', '“Torn” is a cover: other artists recorded it before her.'),
      l('У кліпі декорації квартири поступово розбирають просто під час зйомки.', 'В клипе декорации квартиры постепенно разбирают прямо во время съёмки.', 'In the video the apartment set is taken apart during filming.'),
    ],
    warmup: ['Have you ever been disappointed in a person?', 'What is a cover version? Name one you like.', 'Which actors also became singers?'],
    vocab: [
      g('Розчарування', 'Разочарование', 'Disappointment', [v('disappointed', 'розчарований', 'разочарованный', 'I’m disappointed with the result.'), v('to let down', 'підвести', 'подвести', 'You really let me down.'), v('fed up', 'якому набридло', 'уставший от чего-то', 'I’m fed up with excuses.'), v('to turn out', 'виявитися', 'оказаться', 'He turned out to be a liar.'), v('torn', 'розірваний, у сумнівах', 'разрывающийся, в сомнениях', 'I’m torn between two offers.')]),
      g('-ed / -ing', '-ed / -ing', '-ed / -ing', [v('bored / boring', 'знуджений / нудний', 'скучающий / скучный', 'The lecture was boring, so I was bored.'), v('tired / tiring', 'втомлений / виснажливий', 'уставший / утомительный', 'The trip was tiring.'), v('surprised / surprising', 'здивований / дивовижний', 'удивлённый / удивительный', 'I was surprised by the news.'), v('confused / confusing', 'розгублений / заплутаний', 'запутавшийся / запутанный', 'The instructions are confusing.'), v('excited / exciting', 'схвильований / захопливий', 'взволнованный / захватывающий', 'What an exciting match!')]),
    ],
    grammar: l(
      'Прикметники -ed описують, що відчуває людина: I’m bored. -ing описують, яке щось (або хтось) для інших: The film is boring. Порівняй: I’m interested in jazz. Jazz is interesting.',
      'Прилагательные на -ed описывают, что чувствует человек: I’m bored. На -ing описывают, каким что-то (или кто-то) является для других: The film is boring. Сравни: I’m interested in jazz. Jazz is interesting.',
      '-ed adjectives describe how a person feels: I’m bored. -ing adjectives describe what something (or someone) is like: The film is boring. Compare: I’m interested in jazz. Jazz is interesting.'),
    grammarEx: [
      q('The news was very ___.', ['disappointing', 'disappointed', 'disappoint'], 'disappointing'),
      q('I was ___ when I saw the price.', ['shocked', 'shocking', 'shock'], 'shocked'),
      q('This exercise is really ___.', ['confusing', 'confused', 'confuse'], 'confusing'),
      q('Are you ___ in history?', ['interested', 'interesting', 'interest'], 'interested'),
      q('After the long walk we were ___.', ['tired', 'tiring', 'tire'], 'tired'),
      q('He’s so ___, he talks only about his car.', ['boring', 'bored', 'bore'], 'boring'),
    ],
    gapfill: [f('I’m ___ between going home and staying here.', 'torn'), f('Sorry I let you ___.', 'down'), f('The new manager turned ___ to be very kind.', 'out'), f('I’m ___ up with this noise!', 'fed'), f('The match was so ___ that I couldn’t sit still.', 'exciting'), f('We were ___ with the cold, small room.', 'disappointed')],
    listen: [
      l('Пісня починається з гітари чи з голосу?', 'Песня начинается с гитары или с голоса?', 'Does the song begin with guitar or voice?'),
      l('Як змінюється голос співачки в приспіві?', 'Как меняется голос певицы в припеве?', 'How does the singer’s voice change in the chorus?'),
      l('Що відбувається з декораціями в кліпі? Як це пов’язано зі змістом?', 'Что происходит с декорациями в клипе? Как это связано с содержанием?', 'What happens to the set in the video? How is it connected to the meaning?'),
    ],
    speaking: ['What is the most disappointing thing that happened to you this year?', 'What makes you fed up?', 'Have you ever been torn between two choices? What did you choose?', 'Are covers better than originals sometimes?', 'What was the most exciting moment of your week?'],
    roleplay: l('A: клієнт, якого розчарував готель. B: менеджер готелю. Використовуйте -ed і -ing прикметники: disappointed, disappointing, shocked, annoying.', 'A: клиент, которого разочаровал отель. B: менеджер отеля. Используйте прилагательные на -ed и -ing: disappointed, disappointing, shocked, annoying.', 'A: a guest disappointed with a hotel. B: the hotel manager. Use -ed and -ing adjectives: disappointed, disappointing, shocked, annoying.'),
    writing: l('Напиши відгук (80-100 слів) про ресторан, кіно чи поїздку, що тебе розчарували. Використай щонайменше шість прикметників -ed / -ing.', 'Напиши отзыв (80-100 слов) о ресторане, фильме или поездке, которые тебя разочаровали. Используй минимум шесть прилагательных на -ed / -ing.', 'Write a review (80-100 words) of a restaurant, film or trip that disappointed you. Use at least six -ed / -ing adjectives.'),
  },
  'losing-my-religion': {
    facts: [
      l('Пісня вийшла 1991 року на альбомі R.E.M. «Out of Time».', 'Песня вышла в 1991 году на альбоме R.E.M. «Out of Time».', 'The song came out in 1991 on R.E.M.’s album Out of Time.'),
      l('Головна партія зіграна на мандоліні, а не на гітарі.', 'Главная партия сыграна на мандолине, а не на гитаре.', 'The main part is played on a mandolin, not a guitar.'),
      l('Назва це вираз з півдня США, що означає «втрачати терпіння».', 'Название это выражение с юга США, означающее «терять терпение».', 'The title is a Southern US expression meaning “losing your temper”.'),
      l('Кліп отримав кілька нагород MTV Video Music Awards.', 'Клип получил несколько наград MTV Video Music Awards.', 'The video won several MTV Video Music Awards.'),
    ],
    warmup: ['What makes you lose your patience?', 'Have you ever said something and immediately regretted it?', 'Do you know any songs with misleading titles?'],
    vocab: [
      g('Емоції', 'Эмоции', 'Emotions', [v('to lose your temper', 'вийти з себе', 'выйти из себя', 'Don’t lose your temper with the kids.'), v('embarrassed', 'зніяковілий', 'смущённый', 'I was so embarrassed!'), v('to regret', 'шкодувати', 'сожалеть', 'I regret saying that.'), v('patient', 'терплячий', 'терпеливый', 'Teachers need to be patient.'), v('to overthink', 'надто багато думати', 'слишком много думать', 'Stop overthinking, just call her.')]),
      g('Кількість', 'Количество', 'Quantity', [v('too much', 'забагато (незлічуване)', 'слишком много (неисчисляемое)', 'I drank too much coffee.'), v('too many', 'забагато (злічуване)', 'слишком много (исчисляемое)', 'There are too many cars.'), v('enough', 'достатньо', 'достаточно', 'Do we have enough chairs?'), v('not enough', 'недостатньо', 'недостаточно', 'I didn’t sleep enough.'), v('a little', 'трохи', 'немного', 'Just a little sugar, please.')]),
    ],
    grammar: l(
      'Too much + незлічуване (too much time, too much noise), too many + злічуване (too many people). Too + прикметник: too hot. Enough після прикметника, але перед іменником: old enough, enough money.',
      'Too much + неисчисляемое (too much time, too much noise), too many + исчисляемое (too many people). Too + прилагательное: too hot. Enough после прилагательного, но перед существительным: old enough, enough money.',
      'Too much + uncountable (too much time), too many + countable (too many people). Too + adjective: too hot. Enough goes after an adjective but before a noun: old enough, enough money.'),
    grammarEx: [
      q('I think I said ___ much.', ['too', 'enough', 'many'], 'too'),
      q('There are too ___ people in this room.', ['many', 'much', 'enough'], 'many'),
      q('She isn’t old ___ to drive.', ['enough', 'too', 'much'], 'enough'),
      q('We don’t have ___ time.', ['enough', 'too', 'many'], 'enough'),
      q('This coffee is ___ hot to drink.', ['too', 'enough', 'much'], 'too'),
      q('He spends too ___ money on clothes.', ['much', 'many', 'enough'], 'much'),
    ],
    gapfill: [f('I was so ___ when I called my teacher “Mum”.', 'embarrassed'), f('Dad lost his ___ when the TV broke.', 'temper'), f('Stop ___, it’s just a message.', 'overthinking'), f('There were too ___ questions in the test.', 'many'), f('Is the room big ___ for ten people?', 'enough'), f('I ___ not telling her the truth.', 'regret')],
    listen: [
      l('Який інструмент ти чуєш на самому початку?', 'Какой инструмент ты слышишь в самом начале?', 'Which instrument do you hear at the very beginning?'),
      l('Співак звучить спокійно чи схвильовано?', 'Певец звучит спокойно или взволнованно?', 'Does the singer sound calm or nervous?'),
      l('Як ти тепер розумієш назву після пояснення?', 'Как ты теперь понимаешь название после объяснения?', 'How do you understand the title now?'),
    ],
    speaking: ['What do you have too much of and not enough of in your life?', 'What makes you lose your temper?', 'Tell about an embarrassing moment.', 'Do you overthink messages before sending?', 'Do you know other idioms that mislead learners?'],
    roleplay: l('A: ти написав(ла) емоційне повідомлення колезі і шкодуєш. B: друг допомагає. Використовуйте too much, too many, enough, regret.', 'A: ты написал(а) эмоциональное сообщение коллеге и жалеешь. B: друг помогает. Используйте too much, too many, enough, regret.', 'A: you sent an emotional message to a colleague and regret it. B: a friend helps. Use too much, too many, enough, regret.'),
    writing: l('Напиши (80-100 слів) про своє місто: чого там забагато, а чого не вистачає. Використай too much, too many і enough.', 'Напиши (80-100 слов) о своём городе: чего там слишком много, а чего не хватает. Используй too much, too many и enough.', 'Write (80-100 words) about your town: what it has too much of and not enough of. Use too much, too many and enough.'),
  },
  'careless-whisper': {
    facts: [
      l('Джордж Майкл написав пісню ще підлітком. Вийшла вона 1984 року.', 'Джордж Майкл написал песню ещё подростком. Вышла она в 1984 году.', 'George Michael wrote the song as a teenager. It came out in 1984.'),
      l('Пісня очолила чарти і у Великій Британії, і в США.', 'Песня возглавила чарты и в Великобритании, и в США.', 'The song topped the charts in the UK and the US.'),
      l('У США її випустили як пісню Wham! за участі Джорджа Майкла.', 'В США её выпустили как песню Wham! при участии Джорджа Майкла.', 'In the US it was released as Wham! featuring George Michael.'),
      l('Саксофонне вступлення стало одним з найвідоміших у поп-музиці.', 'Саксофонное вступление стало одним из самых известных в поп-музыке.', 'The saxophone intro became one of the most famous in pop music.'),
    ],
    warmup: ['What is the hardest thing to forgive?', 'Can you recognise a song from its intro?', 'What do you know about George Michael?'],
    vocab: [
      g('Провина', 'Вина', 'Guilt', [v('guilty', 'винний', 'виноватый', 'I feel guilty about it.'), v('to cheat on', 'зрадити', 'изменить', 'He cheated on his wife.'), v('to apologise', 'вибачатися', 'извиняться', 'You should apologise to her.'), v('to forgive', 'пробачити', 'простить', 'Can you forgive me?'), v('trust', 'довіра', 'доверие', 'Trust takes years to build.')]),
      g('Жаль', 'Сожаление', 'Regret', [v('to regret', 'шкодувати', 'сожалеть', 'I regret not studying harder.'), v('careless', 'необережний', 'неосторожный', 'It was a careless mistake.'), v('a second chance', 'другий шанс', 'второй шанс', 'Everyone deserves a second chance.'), v('to make up for', 'загладити провину', 'загладить вину', 'How can I make up for it?'), v('to face the music', 'відповісти за наслідки', 'ответить за последствия', 'It’s time to face the music.')]),
    ],
    grammar: l(
      'Жаль про минуле: should have + V3 (I should have called). I wish + Past Perfect (I wish I had listened). Third Conditional: If + Past Perfect, would have + V3 (If I had known, I would have come).',
      'Сожаление о прошлом: should have + V3 (I should have called). I wish + Past Perfect (I wish I had listened). Third Conditional: If + Past Perfect, would have + V3 (If I had known, I would have come).',
      'Regret about the past: should have + past participle (I should have called). I wish + past perfect (I wish I had listened). Third conditional: If + past perfect, would have + past participle (If I had known, I would have come).'),
    grammarEx: [
      q('I ___ have told her the truth.', ['should', 'must', 'will'], 'should'),
      q('I wish I ___ said that.', ['hadn’t', 'didn’t', 'haven’t'], 'hadn’t'),
      q('If I had known, I ___ have come.', ['would', 'will', 'did'], 'would'),
      q('She should have ___ more careful.', ['been', 'be', 'was'], 'been'),
      q('If he ___ apologised, she would have forgiven him.', ['had', 'has', 'would'], 'had'),
      q('I wish I ___ more time with my grandparents.', ['had spent', 'spent', 'have spent'], 'had spent'),
    ],
    gapfill: [f('It was a ___ mistake, he didn’t check the numbers.', 'careless'), f('She found out he was cheating ___ her.', 'on'), f('I feel ___ about forgetting your birthday.', 'guilty'), f('Please ___ me, I didn’t mean it.', 'forgive'), f('Everyone deserves a second ___.', 'chance'), f('I should ___ listened to my mum.', 'have')],
    listen: [
      l('Яким інструментом починається пісня? Наспівай мелодію.', 'Каким инструментом начинается песня? Напой мелодию.', 'Which instrument starts the song? Hum the melody.'),
      l('Співак звучить щасливо чи винувато?', 'Певец звучит счастливо или виновато?', 'Does the singer sound happy or guilty?'),
      l('Де відбуваються події кліпу?', 'Где происходят события клипа?', 'Where does the video take place?'),
    ],
    speaking: ['What do you wish you had done differently at school?', 'Is it possible to rebuild trust?', 'What would you have done if you had been born in the 60s?', 'Which song intro do you know by heart?', 'Should people always confess their mistakes?'],
    roleplay: l('A: друг, який забув про важливу подію і почувається винним. B: ображений друг. Використовуйте should have, I wish, If I had…', 'A: друг, который забыл о важном событии и чувствует вину. B: обиженный друг. Используйте should have, I wish, If I had…', 'A: a friend who forgot an important event and feels guilty. B: the hurt friend. Use should have, I wish, If I had…'),
    writing: l('Напиши листа-вибачення (80-100 слів) за вигадану помилку. Використай should have, I wish і Third Conditional.', 'Напиши письмо-извинение (80-100 слов) за выдуманную ошибку. Используй should have, I wish и Third Conditional.', 'Write an apology letter (80-100 words) for an invented mistake. Use should have, I wish and the third conditional.'),
  },
};
