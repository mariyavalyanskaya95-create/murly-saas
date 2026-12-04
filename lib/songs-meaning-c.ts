// «Повний сенс пісні», частина 3. Тексти пісень не цитуємо.
import type { SongMeaning } from './songs-gaga';

type L = { uk: string; ru: string; en: string };
const l = (uk: string, ru: string, en: string): L => ({ uk, ru, en });
const c = (en: string, uk: string, ru: string, e: string) => ({ en, m: l(uk, ru, e) });

export const MEANING_C: Record<string, SongMeaning> = {
  'mystical-magical': {
    story: [
      l('Бенсон Бун співає про закоханість, від якої світ здається чарівним, як у дитинстві.', 'Бенсон Бун поёт о влюблённости, от которой мир кажется волшебным, как в детстве.', 'Benson Boone sings about a crush that makes the world feel magical, like in childhood.'),
      l('Мелодія відсилає до хіта 80-х «Physical», тому пісня звучить грайливо й ретро.', 'Мелодия отсылает к хиту 80-х «Physical», поэтому песня звучит игриво и ретро.', 'The melody nods to the 80s hit “Physical”, so the song feels playful and retro.'),
      l('Сенс простий: кохання повертає відчуття дива, яке дорослі часто втрачають.', 'Смысл простой: любовь возвращает ощущение чуда, которое взрослые часто теряют.', 'The message is simple: love brings back the sense of wonder that adults often lose.'),
    ],
    codes: [c('magical', 'світ, який став казкою', 'мир, который стал сказкой', 'a world turned into a fairy tale'), c('the retro style', 'безтурботність 80-х', 'беззаботность 80-х', '80s carefree fun'), c('the backflips', 'енергія, яку дає закоханість', 'энергия, которую даёт влюблённость', 'the energy love gives you')],
  },
  'here-comes-the-sun': {
    story: [
      l('Джордж Гаррісон написав пісню в саду в друга, коли втік від нескінченних ділових зустрічей The Beatles. Після довгої англійської зими нарешті виглянуло сонце.', 'Джордж Харрисон написал песню в саду у друга, когда сбежал от бесконечных деловых встреч The Beatles. После долгой английской зимы наконец выглянуло солнце.', 'George Harrison wrote it in a friend’s garden after escaping endless Beatles business meetings. After a long English winter, the sun finally came out.'),
      l('Сонце тут символ полегшення: найважче позаду, усе буде добре.', 'Солнце здесь символ облегчения: самое тяжёлое позади, всё будет хорошо.', 'The sun is a symbol of relief: the worst is over, it’s going to be alright.'),
      l('Тому цю пісню ставлять, коли хочуть підбадьорити людину після складного періоду.', 'Поэтому эту песню ставят, когда хотят подбодрить человека после трудного периода.', 'That’s why people play it to cheer someone up after a hard time.'),
    ],
    codes: [c('the sun', 'надія після важких часів', 'надежда после тяжёлых времён', 'hope after hard times'), c('the long winter', 'складний період у житті', 'трудный период в жизни', 'a difficult time in life'), c('the smiles', 'люди знову оживають', 'люди снова оживают', 'people coming back to life')],
  },
  'dancing-queen': {
    story: [
      l('Пісня про дівчину сімнадцяти років, яка приходить на дискотеку й стає королевою танцполу.', 'Песня о семнадцатилетней девушке, которая приходит на дискотеку и становится королевой танцпола.', 'It’s about a seventeen-year-old girl who goes to a disco and becomes the queen of the dance floor.'),
      l('Це гімн юності: у цей вечір ти молодий, вільний і можеш бути ким завгодно.', 'Это гимн юности: в этот вечер ты молод, свободен и можешь быть кем угодно.', 'It’s an anthem of youth: tonight you’re young, free and can be anyone.'),
      l('ABBA вперше виконали її на телебаченні на честь весілля шведського короля, і відтоді вона звучить на всіх святах.', 'ABBA впервые исполнили её на телевидении в честь свадьбы шведского короля, и с тех пор она звучит на всех праздниках.', 'ABBA first performed it on TV for the Swedish king’s wedding celebrations, and it’s been played at every party since.'),
    ],
    codes: [c('the queen', 'впевненість у своїй красі', 'уверенность в своей красоте', 'confidence in yourself'), c('seventeen', 'вік, коли все попереду', 'возраст, когда всё впереди', 'the age when everything is ahead'), c('the music', 'чарівність, яка робить тебе зіркою', 'волшебство, которое делает тебя звездой', 'the magic that makes you a star')],
  },
  'what-a-wonderful-world': {
    story: [
      l('Луї Армстронг описує прості речі: дерева, троянди, небо, дітей, друзів, які тиснуть руки. І щоразу дивується: який прекрасний світ.', 'Луи Армстронг описывает простые вещи: деревья, розы, небо, детей, друзей, которые жмут руки. И каждый раз удивляется: какой прекрасный мир.', 'Louis Armstrong describes simple things: trees, roses, the sky, children, friends shaking hands. Each time he marvels at how wonderful the world is.'),
      l('Пісню записали в 1967 році, у час війни й протестів. Тим сильніше звучить її надія.', 'Песню записали в 1967 году, во времена войн и протестов. Тем сильнее звучит её надежда.', 'It was recorded in 1967, a time of conflict and protests. That makes its hope feel even stronger.'),
      l('Головна думка: красу треба вміти помічати щодня.', 'Главная мысль: красоту нужно уметь замечать каждый день.', 'The main idea: learn to notice beauty every day.'),
    ],
    codes: [c('the rainbow', 'різні люди під одним небом', 'разные люди под одним небом', 'different people under one sky'), c('the babies', 'майбутнє, яке знатиме більше', 'будущее, которое узнает больше', 'a future that will know more'), c('the raspy voice', 'мудрість людини, яка багато бачила', 'мудрость человека, который много видел', 'the wisdom of someone who has seen a lot')],
  },
  'three-little-birds': {
    story: [
      l('Боб Марлі каже: не хвилюйся, усе буде добре. Три пташки біля порога щоранку нагадують йому про це.', 'Боб Марли говорит: не волнуйся, всё будет хорошо. Три птички у порога каждое утро напоминают ему об этом.', 'Bob Marley says: don’t worry, everything will be alright. Three little birds by the door remind him every morning.'),
      l('Це пісня-заспокійливе: простий ритм регі й прості слова, які знімають тривогу.', 'Это песня-успокоительное: простой ритм регги и простые слова, которые снимают тревогу.', 'It’s a song to calm you down: a simple reggae beat and simple words that ease worry.'),
      l('Її співають дітям, на стадіонах і в складні моменти, як маленький оберіг.', 'Её поют детям, на стадионах и в трудные моменты, как маленький оберег.', 'People sing it to kids, at stadiums and in hard moments, like a small lucky charm.'),
    ],
    codes: [c('the three birds', 'маленькі знаки, що все гаразд', 'маленькие знаки, что всё в порядке', 'small signs that all is well'), c('the morning sun', 'новий день, новий шанс', 'новый день, новый шанс', 'a new day, a new chance'), c('the doorstep', 'дім як безпечне місце', 'дом как безопасное место', 'home as a safe place')],
  },
  'im-still-standing': {
    story: [
      l('Елтон Джон співає колишньому коханому: ти думав, я без тебе зламаюся, а я все ще на ногах і почуваюся краще, ніж будь-коли.', 'Элтон Джон поёт бывшему: ты думал, я без тебя сломаюсь, а я всё ещё на ногах и чувствую себя лучше, чем когда-либо.', 'Elton John sings to an ex: you thought I’d fall apart without you, but I’m still standing and better than ever.'),
      l('Пісня про стійкість і відродження після болю.', 'Песня о стойкости и возрождении после боли.', 'It’s about resilience and coming back after pain.'),
      l('Яскравий кліп на пляжах Франції став легендою 80-х, а пісня знову стала популярною після мультфільму «Співай».', 'Яркий клип на пляжах Франции стал легендой 80-х, а песня снова стала популярной после мультфильма «Зверопой».', 'The bright video on French beaches became an 80s classic, and the song became popular again after the film “Sing”.'),
    ],
    codes: [c('still standing', 'перемога після падіння', 'победа после падения', 'winning after falling'), c('the beach party', 'життя, повне радості', 'жизнь, полная радости', 'a life full of joy'), c('the ex', 'той, хто в тебе не вірив', 'тот, кто в тебя не верил', 'the one who didn’t believe in you')],
  },
  'i-wanna-dance-with-somebody': {
    story: [
      l('Під веселою музикою ховається самотність: героїня вдень щаслива, але вночі їй бракує людини, яка її кохатиме.', 'Под весёлой музыкой прячется одиночество: днём героиня счастлива, но ночью ей не хватает человека, который будет её любить.', 'Behind the happy music is loneliness: by day she’s fine, but at night she misses someone to love her.'),
      l('Вона хоче не просто танцювати, а відчути тепло й близькість.', 'Она хочет не просто танцевать, а почувствовать тепло и близость.', 'She doesn’t just want to dance, she wants to feel warmth and closeness.'),
      l('Голос Вітні Г’юстон перетворює цю тугу на свято. Тому пісня і досі звучить на кожній вечірці.', 'Голос Уитни Хьюстон превращает эту тоску в праздник. Поэтому песня до сих пор звучит на каждой вечеринке.', 'Whitney Houston’s voice turns that longing into a celebration. That’s why it still plays at every party.'),
    ],
    codes: [c('somebody', 'людина, яка тебе по-справжньому кохає', 'человек, который тебя по-настоящему любит', 'someone who really loves you'), c('the night', 'час, коли самотність сильніша', 'время, когда одиночество сильнее', 'when loneliness is strongest'), c('the dance', 'спосіб забути смуток', 'способ забыть грусть', 'a way to forget sadness')],
  },
  'take-on-me': {
    story: [
      l('Герой несміливо просить дівчину: дай мені шанс, я зникну за день-два, але ризикни.', 'Герой несмело просит девушку: дай мне шанс, я исчезну через день-два, но рискни.', 'He shyly asks a girl to give him a chance, even though he might be gone in a day or two.'),
      l('У знаменитому кліпі дівчина потрапляє в мальований комікс і закохується в героя, а він виривається в реальний світ.', 'В знаменитом клипе девушка попадает в рисованный комикс и влюбляется в героя, а он вырывается в реальный мир.', 'In the famous video a girl gets pulled into a drawn comic and falls for the hero, who then breaks out into the real world.'),
      l('Пісня про ризик закохатися: страшно, але вартує того.', 'Песня о риске влюбиться: страшно, но стоит того.', 'It’s about the risk of falling in love: scary, but worth it.'),
    ],
    codes: [c('the comic', 'світ мрії, який стає реальністю', 'мир мечты, который становится реальностью', 'a dream world that becomes real'), c('the high note', 'емоція, яка зривається на крик', 'эмоция, срывающаяся на крик', 'emotion breaking out'), c('taking a chance', 'сміливість почати', 'смелость начать', 'the courage to start')],
  },
  'africa': {
    story: [
      l('Герой летить до Африки, щоб зустрітися з людиною, яка на нього чекає. Він мріє про далеку землю й боїться її втратити.', 'Герой летит в Африку, чтобы встретиться с человеком, который его ждёт. Он мечтает о далёкой земле и боится её потерять.', 'He flies to Africa to meet someone waiting for him. He dreams of a faraway land and fears losing it.'),
      l('Автори ніколи не були в Африці: пісня про романтичну мрію, яку людина малює собі з фільмів і книжок.', 'Авторы никогда не были в Африке: песня о романтической мечте, которую человек рисует себе по фильмам и книгам.', 'The writers had never been to Africa: the song is about a romantic dream built from films and books.'),
      l('Сьогодні пісня стала мемом і знову популярна серед молоді.', 'Сегодня песня стала мемом и снова популярна у молодёжи.', 'Today the song is a meme and popular again with young people.'),
    ],
    codes: [c('the rains', 'віддане почуття, якого він боїться втратити', 'преданное чувство, которое он боится потерять', 'a loving bond he fears losing'), c('Kilimanjaro', 'велична мрія', 'величественная мечта', 'a grand dream'), c('the plane', 'подорож до мрії', 'путешествие к мечте', 'a journey to a dream')],
  },
  'birds-of-a-feather': {
    story: [
      l('Біллі співає про таку сильну прив’язаність, що хоче бути з людиною до кінця життя й навіть довше.', 'Билли поёт о такой сильной привязанности, что хочет быть с человеком до конца жизни и даже дольше.', 'Billie sings about such a strong bond that she wants to be with someone for the rest of her life and beyond.'),
      l('Назва від прислів’я «птахи одного пір’я літають разом»: схожі люди тягнуться одне до одного.', 'Название от пословицы «птицы одного пера летают вместе»: похожие люди тянутся друг к другу.', 'The title comes from the saying “birds of a feather flock together”: similar people stick together.'),
      l('Легка мелодія і серйозні слова: так звучить кохання, в якому трохи страшно себе загубити.', 'Лёгкая мелодия и серьёзные слова: так звучит любовь, в которой немного страшно потерять себя.', 'A light melody with serious words: that’s how love sounds when you’re a little scared to lose yourself in it.'),
    ],
    codes: [c('birds of a feather', 'споріднені душі', 'родственные души', 'kindred spirits'), c('the floating', 'відчуття легкості поруч із коханою людиною', 'ощущение лёгкости рядом с любимым человеком', 'feeling light next to the one you love'), c('forever', 'любов без кінця', 'любовь без конца', 'love without end')],
  },
  'ocean-eyes': {
    story: [
      l('Біллі записала цю пісню в 13 років разом із братом Фіннеасом. Вона співає про очі, такі глибокі, що в них можна потонути.', 'Билли записала эту песню в 13 лет вместе с братом Финнеасом. Она поёт о глазах, таких глубоких, что в них можно утонуть.', 'Billie recorded this song at 13 with her brother Finneas. She sings about eyes so deep you could drown in them.'),
      l('Це пісня про першу закоханість: ніжну, трохи тривожну й беззахисну.', 'Это песня о первой влюблённости: нежной, немного тревожной и беззащитной.', 'It’s about a first crush: tender, a little anxious and vulnerable.'),
      l('Вони виклали її в інтернет просто так, а вона зробила Біллі відомою.', 'Они выложили её в интернет просто так, а она сделала Билли известной.', 'They posted it online just for fun, and it made Billie famous.'),
    ],
    codes: [c('the ocean', 'глибина почуттів', 'глубина чувств', 'deep feelings'), c('falling', 'закохатися без контролю', 'влюбиться без контроля', 'falling in love without control'), c('the soft voice', 'беззахисність першого кохання', 'беззащитность первой любви', 'the vulnerability of first love')],
  },
  'my-future': {
    story: [
      l('Героїня каже: я закохана, але не в людину, а у своє майбутнє. Вона вибирає себе й свій розвиток.', 'Героиня говорит: я влюблена, но не в человека, а в своё будущее. Она выбирает себя и своё развитие.', 'She says: I’m in love, not with a person, but with my future. She chooses herself and her growth.'),
      l('Пісню написали під час пандемії, коли багато хто думав про те, ким вони хочуть стати.', 'Песню написали во время пандемии, когда многие думали о том, кем они хотят стать.', 'It was written during the pandemic, when many people were thinking about who they want to become.'),
      l('Сенс: бути наодинці не страшно, це час, щоб вирости.', 'Смысл: быть одной не страшно, это время, чтобы вырасти.', 'The message: being alone isn’t scary, it’s time to grow.'),
    ],
    codes: [c('the future', 'людина, якою ти станеш', 'человек, которым ты станешь', 'the person you will become'), c('the animated forest', 'природа, що відновлюється', 'природа, которая восстанавливается', 'nature healing'), c('the rain', 'очищення і новий початок', 'очищение и новое начало', 'cleansing and a new start')],
  },
  'count-on-me': {
    story: [
      l('Бруно Марс співає другові: якщо ти загубишся на морі, я буду поруч; якщо не зможеш заснути, я теж не спатиму.', 'Бруно Марс поёт другу: если ты потеряешься в море, я буду рядом; если не сможешь уснуть, я тоже не буду спать.', 'Bruno Mars sings to a friend: if you get lost at sea, I’ll be there; if you can’t sleep, I won’t sleep either.'),
      l('Це пісня про справжню дружбу: на друга можна розраховувати завжди, як на цифри «один, два, три».', 'Это песня о настоящей дружбе: на друга можно рассчитывать всегда, как на цифры «раз, два, три».', 'It’s about true friendship: you can always count on a friend, as easily as one, two, three.'),
      l('Тому її часто співають у школах і на днях народження друзів.', 'Поэтому её часто поют в школах и на днях рождения друзей.', 'That’s why it’s often sung at schools and friends’ birthdays.'),
    ],
    codes: [c('count on', 'довіра й підтримка', 'доверие и поддержка', 'trust and support'), c('the sea', 'складні моменти, коли ти загубився', 'трудные моменты, когда ты потерялся', 'hard moments when you feel lost'), c('the ukulele', 'простота і тепло дружби', 'простота и тепло дружбы', 'the simple warmth of friendship')],
  },
};
