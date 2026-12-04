// «Повний сенс пісні», частина 2. Тексти пісень не цитуємо.
import type { SongMeaning } from './songs-gaga';

type L = { uk: string; ru: string; en: string };
const l = (uk: string, ru: string, en: string): L => ({ uk, ru, en });
const c = (en: string, uk: string, ru: string, e: string) => ({ en, m: l(uk, ru, e) });

export const MEANING_B: Record<string, SongMeaning> = {
  'let-it-go': {
    story: [
      l('Ельза роками ховала свою силу, бо її вчили: не відчувай, не показуй. Утікши в гори, вона вперше дозволяє собі бути собою.', 'Эльза годами прятала свою силу, потому что её учили: не чувствуй, не показывай. Убежав в горы, она впервые позволяет себе быть собой.', 'For years Elsa hid her powers because she was taught: don’t feel, don’t show it. After running to the mountains, she lets herself be herself for the first time.'),
      l('«Відпустити» тут означає перестати боятися чужої думки. Вона будує крижаний палац і змінює навіть свою сукню.', '«Отпустить» здесь значит перестать бояться чужого мнения. Она строит ледяной дворец и меняет даже своё платье.', '“Letting go” means no longer fearing what others think. She builds an ice palace and even changes her dress.'),
      l('Але пісня має і другий бік: свобода в самотності. Пізніше Ельза зрозуміє, що бути собою можна й поруч із рідними.', 'Но у песни есть и вторая сторона: свобода в одиночестве. Позже Эльза поймёт, что быть собой можно и рядом с близкими.', 'But there’s another side: freedom in isolation. Later Elsa learns she can be herself with the people she loves too.'),
    ],
    codes: [c('the gloves', 'заборона показувати справжню себе', 'запрет показывать настоящую себя', 'the rule to hide who she is'), c('the ice palace', 'світ, який вона створює за своїми правилами', 'мир, который она создаёт по своим правилам', 'a world built on her own rules'), c('the cold', 'їй більше не страшно бути іншою', 'ей больше не страшно быть другой', 'she’s not scared of being different any more')],
  },
  'we-dont-talk-about-bruno': {
    story: [
      l('Уся родина Мадрігаль розповідає про дядька Бруно, який бачив майбутнє. Його передбачення збувалися, але часто були неприємними, тож його почали боятися.', 'Вся семья Мадригаль рассказывает о дяде Бруно, который видел будущее. Его предсказания сбывались, но часто были неприятными, поэтому его стали бояться.', 'The whole Madrigal family talks about Uncle Bruno, who could see the future. His visions came true but were often bad news, so people became afraid of him.'),
      l('Жарт у тому, що всі кажуть «ми про Бруно не говоримо» і тут же говорять про нього цілу пісню.', 'Шутка в том, что все говорят «мы о Бруно не говорим» и тут же говорят о нём целую песню.', 'The joke is that everyone says “we don’t talk about Bruno” and then talks about him for a whole song.'),
      l('Глибше це пісня про те, як сім’я робить когось «винним» за погані новини, замість почути його.', 'Глубже это песня о том, как семья делает кого-то «виноватым» за плохие новости, вместо того чтобы его услышать.', 'Deeper, it’s about how a family blames someone for bad news instead of listening to them.'),
    ],
    codes: [c('Bruno', 'той, хто каже незручну правду', 'тот, кто говорит неудобную правду', 'the one who tells uncomfortable truths'), c('the rats', 'його самотність у стінах будинку', 'его одиночество в стенах дома', 'his loneliness inside the walls'), c('the many voices', 'плітки, які звучать з усіх боків', 'сплетни, звучащие со всех сторон', 'gossip coming from all sides')],
  },
  'cant-stop-the-feeling': {
    story: [
      l('Пісня з мультфільму «Тролі» про почуття, яке неможливо стримати: музика вмикається, і тіло саме починає танцювати.', 'Песня из мультфильма «Тролли» о чувстве, которое невозможно сдержать: музыка включается, и тело само начинает танцевать.', 'A song from “Trolls” about a feeling you can’t hold back: the music starts and your body dances on its own.'),
      l('Сенс простий і важливий: радість заразна, нею хочеться ділитися.', 'Смысл простой и важный: радость заразительна, ей хочется делиться.', 'The meaning is simple and important: joy is contagious, you want to share it.'),
      l('У кліпі звичайні люди в пральні, кафе, перукарні танцюють, хто як уміє. Ідеальність не потрібна.', 'В клипе обычные люди в прачечной, кафе, парикмахерской танцуют, кто как умеет. Идеальность не нужна.', 'In the video ordinary people in a laundromat, a café and a barbershop dance however they can. Perfection isn’t needed.'),
    ],
    codes: [c('the feeling', 'радість, яку неможливо сховати', 'радость, которую невозможно спрятать', 'joy you can’t hide'), c('the bright colours', 'хороший настрій, який носиш із собою', 'хорошее настроение, которое носишь с собой', 'good mood you carry with you'), c('everyday people dancing', 'танцювати може кожен', 'танцевать может каждый', 'anyone can dance')],
  },
  'happy': {
    story: [
      l('Пісня з мультфільму «Нікчемний я 2» про щастя, яке просто є, без особливої причини.', 'Песня из мультфильма «Гадкий я 2» о счастье, которое просто есть, без особой причины.', 'A song from “Despicable Me 2” about happiness that’s simply there, with no special reason.'),
      l('Фарелл порівнює щастя з відчуттям безмежної свободи й кличе всіх, хто його відчуває, плескати в долоні разом.', 'Фаррелл сравнивает счастье с ощущением безграничной свободы и зовёт всех, кто его чувствует, хлопать в ладоши вместе.', 'Pharrell compares happiness to a feeling of endless freedom and invites everyone who feels it to clap along.'),
      l('Перший кліп тривав 24 години: люди на вулицях Лос-Анджелеса танцювали по черзі.', 'Первый клип длился 24 часа: люди на улицах Лос-Анджелеса танцевали по очереди.', 'The first video lasted 24 hours: people in the streets of Los Angeles took turns dancing.'),
    ],
    codes: [c('the open sky', 'безмежне, вільне відчуття', 'безграничное, свободное чувство', 'a feeling with no limits'), c('clapping along', 'приєднуйся до радості', 'присоединяйся к радости', 'join the joy'), c('the 24-hour video', 'щастя доступне будь-коли', 'счастье доступно в любое время', 'happiness at any hour')],
  },
  'this-is-me': {
    story: [
      l('Пісня з фільму «Найвеличніший шоумен». Її співає жінка з бородою, яку все життя ховали від людей.', 'Песня из фильма «Величайший шоумен». Её поёт женщина с бородой, которую всю жизнь прятали от людей.', 'A song from “The Greatest Showman”, sung by a bearded woman who was hidden from people all her life.'),
      l('Вона та інші артисти цирку вирішують більше не соромитися себе: «ось яка я».', 'Она и другие артисты цирка решают больше не стыдиться себя: «вот такая я».', 'She and the other circus performers decide to stop being ashamed: “this is who I am”.'),
      l('Пісня стала гімном для всіх, кого цькували за відмінність.', 'Песня стала гимном для всех, кого травили за непохожесть.', 'It became an anthem for everyone bullied for being different.'),
    ],
    codes: [c('the beard', 'те, за що найбільше соромили', 'то, за что больше всего стыдили', 'what she was most shamed for'), c('the drums', 'крок вперед, марш упевненості', 'шаг вперёд, марш уверенности', 'a march of confidence'), c('the circus', 'місце, де різні знайшли родину', 'место, где разные нашли семью', 'where different people found a family')],
  },
  'on-top-of-the-world': {
    story: [
      l('Герой довго йшов до мрії, падав, чекав, і ось вона здійснилася. Він почувається на вершині світу.', 'Герой долго шёл к мечте, падал, ждал, и вот она сбылась. Он чувствует себя на вершине мира.', 'He worked for his dream for a long time, fell, waited, and now it’s come true. He feels on top of the world.'),
      l('Пісня нагадує: успіх приходить не одразу, але варто чекати.', 'Песня напоминает: успех приходит не сразу, но стоит ждать.', 'The song reminds you that success doesn’t come at once, but it’s worth the wait.'),
      l('Imagine Dragons писали її про свій шлях до слави, коли довго грали в маленьких клубах.', 'Imagine Dragons писали её о своём пути к славе, когда долго играли в маленьких клубах.', 'Imagine Dragons wrote it about their own road to fame after years in small clubs.'),
    ],
    codes: [c('the top of the world', 'відчуття перемоги', 'ощущение победы', 'the feeling of winning'), c('waiting', 'терпіння на шляху до мрії', 'терпение на пути к мечте', 'patience on the way to a dream'), c('the homemade video props', 'мрія, зібрана своїми руками', 'мечта, собранная своими руками', 'a dream built with your own hands')],
  },
  'try-everything': {
    story: [
      l('Пісню співає Газель у мультфільмі «Зоотрополіс». Героїня Джуді постійно помиляється, але не здається.', 'Песню поёт Газель в мультфильме «Зверополис». Героиня Джуди постоянно ошибается, но не сдаётся.', 'Gazelle sings it in “Zootopia”. The heroine Judy keeps making mistakes, but never gives up.'),
      l('Головна думка: помилки не провал, а частина навчання. Пробуй усе, навіть якщо впадеш.', 'Главная мысль: ошибки не провал, а часть обучения. Пробуй всё, даже если упадёшь.', 'The main idea: mistakes aren’t failure, they’re part of learning. Try everything, even if you fall.'),
      l('Птахи теж не літають з першого разу. Так і людина вчиться, падаючи й піднімаючись.', 'Птицы тоже не летают с первого раза. Так и человек учится, падая и поднимаясь.', 'Birds don’t fly the first time either. People learn by falling and getting up.'),
    ],
    codes: [c('falling down', 'нормальна частина шляху', 'нормальная часть пути', 'a normal part of the way'), c('the birds', 'усі вчаться, навіть природа', 'все учатся, даже природа', 'everyone learns, even nature'), c('Judy', 'маленька, але наполеглива', 'маленькая, но упорная', 'small but determined')],
  },
  'dynamite': {
    story: [
      l('Перша повністю англомовна пісня BTS. Вона вийшла в 2020 році, коли світ сидів удома, і мала просто підняти настрій.', 'Первая полностью англоязычная песня BTS. Она вышла в 2020 году, когда мир сидел дома, и должна была просто поднять настроение.', 'BTS’s first song fully in English. It came out in 2020, when the world was stuck at home, to simply lift people’s mood.'),
      l('Герої почуваються вибухово щасливими: вони запалюють ніч, як динаміт.', 'Герои чувствуют себя взрывно счастливыми: они зажигают ночь, как динамит.', 'They feel explosively happy: they light up the night like dynamite.'),
      l('Стиль диско й ретро-костюми нагадують 70-ті. Пісня стала першою для BTS на вершині американського чарту.', 'Стиль диско и ретро-костюмы напоминают 70-е. Песня стала первой для BTS на вершине американского чарта.', 'The disco style and retro outfits recall the 70s. It was BTS’s first number one in the USA.'),
    ],
    codes: [c('dynamite', 'вибух радості й енергії', 'взрыв радости и энергии', 'an explosion of joy and energy'), c('the lights', 'свято серед темряви', 'праздник среди темноты', 'a party in the darkness'), c('the 70s look', 'легкість і безтурботність', 'лёгкость и беззаботность', 'lightness and carefree fun')],
  },
  'a-sky-full-of-stars': {
    story: [
      l('Герой порівнює кохану людину з небом, повним зірок: вона така яскрава, що він готовий віддати їй усе.', 'Герой сравнивает любимого человека с небом, полным звёзд: он такой яркий, что герой готов отдать ему всё.', 'He compares the person he loves to a sky full of stars: so bright that he’s ready to give them everything.'),
      l('Він не боїться, що йому можуть зробити боляче. Любов важливіша за страх.', 'Он не боится, что ему могут сделать больно. Любовь важнее страха.', 'He isn’t afraid of getting hurt. Love matters more than fear.'),
      l('Тиха пісня Coldplay раптом стає танцювальною: так почуття переповнюють і вириваються назовні.', 'Тихая песня Coldplay вдруг становится танцевальной: так чувства переполняют и вырываются наружу.', 'The quiet Coldplay song suddenly turns into a dance track: like feelings overflowing.'),
    ],
    codes: [c('the stars', 'світло, яке людина приносить у життя', 'свет, который человек приносит в жизнь', 'the light a person brings into your life'), c('the street parade in the video', 'радість, якою діляться з усіма', 'радость, которой делятся со всеми', 'joy shared with everyone'), c('the heart', 'готовність віддати все', 'готовность отдать всё', 'being ready to give everything')],
  },
  'dont-start-now': {
    story: [
      l('Героїня вже пережила розставання і стала сильнішою. І саме тепер колишній хоче повернутися.', 'Героиня уже пережила расставание и стала сильнее. И именно теперь бывший хочет вернуться.', 'She’s over the breakup and stronger now. And that’s exactly when her ex wants to come back.'),
      l('Вона відповідає: не починай зараз. Ти пішов, а я навчилася жити без тебе.', 'Она отвечает: не начинай сейчас. Ты ушёл, а я научилась жить без тебя.', 'She says: don’t start now. You walked away, and I learned to live without you.'),
      l('Пісня про самоповагу: не повертатися туди, де тебе не цінували.', 'Песня о самоуважении: не возвращаться туда, где тебя не ценили.', 'It’s about self-respect: don’t go back where you weren’t valued.'),
    ],
    codes: [c('walking away', 'рішення жити далі', 'решение жить дальше', 'deciding to move on'), c('the disco ball', 'нове життя, повне світла', 'новая жизнь, полная света', 'a new life full of light'), c('now', 'запізно: двері вже зачинені', 'поздно: дверь уже закрыта', 'too late: the door is closed')],
  },
  'photograph': {
    story: [
      l('Ед Ширан співає про кохання на відстані: коли людини немає поруч, залишаються фото й спогади.', 'Эд Ширан поёт о любви на расстоянии: когда человека нет рядом, остаются фото и воспоминания.', 'Ed Sheeran sings about long-distance love: when the person isn’t there, photos and memories stay.'),
      l('Фото стає скарбом: його можна носити з собою, поки ви знову не будете разом.', 'Фото становится сокровищем: его можно носить с собой, пока вы снова не будете вместе.', 'A photo becomes treasure: you can carry it until you’re together again.'),
      l('Кліп складено з домашніх відео маленького Еда, тому пісня звучить і як подяка рідним.', 'Клип собран из домашних видео маленького Эда, поэтому песня звучит и как благодарность близким.', 'The video is made of home videos of little Ed, so it also sounds like a thank-you to his family.'),
    ],
    codes: [c('the photograph', 'спогад, який тримає разом', 'воспоминание, которое держит вместе', 'a memory that keeps you together'), c('the pocket', 'близькість, яку носиш із собою', 'близость, которую носишь с собой', 'closeness you carry'), c('the home videos', 'дитинство й родина', 'детство и семья', 'childhood and family')],
  },
  'you-belong-with-me': {
    story: [
      l('Героїня дружить з хлопцем, якому дівчина не підходить: вона його не розуміє. А головна героїня знає про нього все.', 'Героиня дружит с парнем, которому девушка не подходит: она его не понимает. А главная героиня знает о нём всё.', 'She’s friends with a boy whose girlfriend doesn’t get him. She, on the other hand, knows everything about him.'),
      l('Вона мовчки впевнена: він має бути з нею. Пісня про любов «сусідської дівчини», яку не помічають.', 'Она молча уверена: он должен быть с ней. Песня о любви «соседской девчонки», которую не замечают.', 'She quietly knows: he belongs with her. It’s about the unnoticed girl next door.'),
      l('Тейлор у кліпі грає обидві ролі, і популярну дівчину, і скромну. Наприкінці хлопець нарешті бачить ту, хто справді поруч.', 'Тейлор в клипе играет обе роли, и популярную девушку, и скромную. В конце парень наконец видит ту, кто правда рядом.', 'Taylor plays both roles in the video, the popular girl and the shy one. In the end, the boy finally sees who was really there.'),
    ],
    codes: [c('the window notes', 'розмова без слів між сусідами', 'разговор без слов между соседями', 'talking without words between neighbours'), c('sneakers vs high heels', 'проста щирість проти показухи', 'простая искренность против показухи', 'simple honesty vs showing off'), c('the bleachers', 'місце, звідки на нього дивляться непомітно', 'место, откуда на него смотрят незаметно', 'where she watches him unnoticed')],
  },
  'unstoppable': {
    story: [
      l('Сія каже: я одягаю впевненість як броню і роблю вигляд, що я сильна, навіть коли страшно.', 'Сия говорит: я надеваю уверенность как броню и делаю вид, что я сильная, даже когда страшно.', 'Sia says: I put on confidence like armour and act strong even when I’m scared.'),
      l('Іноді справжня сила в тому, щоб іти вперед, коли всередині не все гаразд.', 'Иногда настоящая сила в том, чтобы идти вперёд, когда внутри не всё в порядке.', 'Sometimes real strength is moving forward when you’re not okay inside.'),
      l('Пісня стала гімном для спорту й складних днів.', 'Песня стала гимном для спорта и трудных дней.', 'It became an anthem for sport and hard days.'),
    ],
    codes: [c('armour', 'захист від чужих оцінок', 'защита от чужих оценок', 'protection from judgement'), c('unstoppable', 'рух уперед попри страх', 'движение вперёд вопреки страху', 'moving forward despite fear'), c('the porsche', 'сила й швидкість, які вона в собі відчуває', 'сила и скорость, которые она в себе чувствует', 'the power and speed she feels inside')],
  },
  'lose-you-to-love-me': {
    story: [
      l('Селена співає про стосунки, у яких вона віддавала себе всю, а натомість отримувала біль.', 'Селена поёт об отношениях, в которых она отдавала себя всю, а в ответ получала боль.', 'Selena sings about a relationship where she gave everything and got pain in return.'),
      l('Щоб знову полюбити себе, їй довелося втратити цю людину. Розставання стало звільненням.', 'Чтобы снова полюбить себя, ей пришлось потерять этого человека. Расставание стало освобождением.', 'To love herself again, she had to lose that person. The breakup set her free.'),
      l('Простий чорно-білий кліп тільки з її обличчям: тут немає прикрас, лише чесність.', 'Простой чёрно-белый клип только с её лицом: здесь нет украшений, только честность.', 'The simple black and white video shows only her face: no decorations, just honesty.'),
    ],
    codes: [c('losing', 'втрата, яка повертає себе', 'потеря, которая возвращает себя', 'a loss that gives you back yourself'), c('black and white', 'правда без фільтрів', 'правда без фильтров', 'truth without filters'), c('the healing', 'дорога до любові до себе', 'дорога к любви к себе', 'the road to self-love')],
  },
  'someone-you-loved': {
    story: [
      l('Герой не може оговтатися після розставання: йому бракує людини, яка тримала його на ногах.', 'Герой не может прийти в себя после расставания: ему не хватает человека, который держал его на ногах.', 'He can’t get over the breakup: he misses the person who kept him going.'),
      l('Він зізнається, що звик бути коханим, і тепер не знає, як жити інакше.', 'Он признаётся, что привык быть любимым, и теперь не знает, как жить иначе.', 'He admits he got used to being loved and now doesn’t know how to live differently.'),
      l('Кліп розповідає історію про донорство органів: втрата може дати комусь нове життя.', 'Клип рассказывает историю о донорстве органов: потеря может дать кому-то новую жизнь.', 'The video tells a story about organ donation: a loss can give someone else a new life.'),
    ],
    codes: [c('the piano', 'самотність і тиша', 'одиночество и тишина', 'loneliness and silence'), c('someone you loved', 'людина, яка була опорою', 'человек, который был опорой', 'the person who held you up'), c('the heart in the video', 'життя, яке триває після втрати', 'жизнь, которая продолжается после потери', 'life that goes on after loss')],
  },
  'butter': {
    story: [
      l('BTS співають, що вони «гладкі, як масло»: впевнені, легкі, з ними все йде як по маслу.', 'BTS поют, что они «гладкие, как масло»: уверенные, лёгкие, у них всё идёт как по маслу.', 'BTS sing that they’re “smooth like butter”: confident, light, everything goes smoothly.'),
      l('Це пісня-гра: трохи хвастощів, трохи гумору, багато хорошого настрою.', 'Это песня-игра: немного хвастовства, немного юмора, много хорошего настроения.', 'It’s a playful song: a bit of bragging, some humour and a lot of good mood.'),
      l('Сенс у впевненості: коли віриш у себе, все виходить легше.', 'Смысл в уверенности: когда веришь в себя, всё получается легче.', 'The point is confidence: when you believe in yourself, things get easier.'),
    ],
    codes: [c('butter', 'легкість і впевненість', 'лёгкость и уверенность', 'smoothness and confidence'), c('the retro dance moves', 'відсилання до поп-зірок 80-х', 'отсылка к поп-звёздам 80-х', 'a nod to 80s pop stars'), c('the cool moves', 'харизма, яка підкоряє', 'харизма, которая покоряет', 'charisma that wins people over')],
  },
  'permission-to-dance': {
    story: [
      l('Пісня про те, що для радості не потрібен дозвіл. Танцюй, навіть якщо не вмієш.', 'Песня о том, что для радости не нужно разрешения. Танцуй, даже если не умеешь.', 'It’s about how you don’t need permission to be happy. Dance, even if you can’t.'),
      l('Її написали, коли світ втомився від пандемії: після важких часів знову можна радіти.', 'Её написали, когда мир устал от пандемии: после тяжёлых времён снова можно радоваться.', 'It was written when the world was tired of the pandemic: after hard times, you can be happy again.'),
      l('У кліпі люди показують жести мови жестів, що означають «танцювати», «весело», «мир».', 'В клипе люди показывают жесты языка жестов, которые значат «танцевать», «весело», «мир».', 'In the video people use sign language for “dance”, “fun” and “peace”.'),
    ],
    codes: [c('permission', 'дозвіл, який ти даєш собі сам', 'разрешение, которое ты даёшь себе сам', 'permission you give yourself'), c('sign language', 'радість, зрозуміла всім', 'радость, понятная всем', 'joy everyone understands'), c('the sun', 'світле майбутнє', 'светлое будущее', 'a bright future')],
  },
  'the-feels': {
    story: [
      l('Перша англомовна пісня гурту TWICE. Героїні вперше закохуються й не знають, що робити з цими «почуттями».', 'Первая англоязычная песня группы TWICE. Героини впервые влюбляются и не знают, что делать с этими «чувствами».', 'TWICE’s first English song. The girls fall in love for the first time and don’t know what to do with “the feels”.'),
      l('Сердце калатає, все блищить і хочеться танцювати. Пісня про миле хвилювання першої симпатії.', 'Сердце колотится, всё блестит и хочется танцевать. Песня о милом волнении первой симпатии.', 'Hearts race, everything sparkles and you want to dance. It’s about the sweet nerves of a first crush.'),
      l('Кліп у стилі шкільного випускного: блискітки, диско й трохи кумедних моментів.', 'Клип в стиле школьного выпускного: блёстки, диско и немного смешных моментов.', 'The video looks like a school prom: glitter, disco and some funny moments.'),
    ],
    codes: [c('the feels', 'сильні почуття, які важко назвати', 'сильные чувства, которые трудно назвать', 'strong emotions that are hard to name'), c('the prom', 'юність і перші побачення', 'юность и первые свидания', 'youth and first dates'), c('glitter', 'святкове хвилювання', 'праздничное волнение', 'excited, sparkly feelings')],
  },
  'standing-next-to-you': {
    story: [
      l('Чонгук співає про стосунки, які пройшли випробування: він обіцяє бути поруч, хоч би що сталося.', 'Чонгук поёт об отношениях, которые прошли испытания: он обещает быть рядом, что бы ни случилось.', 'Jung Kook sings about a relationship that survived hard times: he promises to stand by you whatever happens.'),
      l('Стиль нагадує Майкла Джексона: танці, світло, ретро-фанк.', 'Стиль напоминает Майкла Джексона: танцы, свет, ретро-фанк.', 'The style recalls Michael Jackson: dance moves, lights, retro funk.'),
      l('Головна думка: справжня близькість перевіряється не в хороші дні, а у складні.', 'Главная мысль: настоящая близость проверяется не в хорошие дни, а в трудные.', 'The main idea: real closeness is tested on the hard days, not the good ones.'),
    ],
    codes: [c('standing next to you', 'вірність і підтримка', 'верность и поддержка', 'loyalty and support'), c('the dance battle', 'боротьба за стосунки', 'борьба за отношения', 'fighting for the relationship'), c('the spotlight', 'любов на виду в усіх', 'любовь у всех на виду', 'love in front of everyone')],
  },
  'touch-katseye': {
    story: [
      l('Героїня не може перестати думати про людину: найменший дотик змушує серце битися швидше.', 'Героиня не может перестать думать о человеке: малейшее прикосновение заставляет сердце биться быстрее.', 'She can’t stop thinking about someone: the smallest touch makes her heart race.'),
      l('Це пісня про закоханість, коли хочеться бути ближче, але страшно це показати.', 'Это песня о влюблённости, когда хочется быть ближе, но страшно это показать.', 'It’s about a crush when you want to be closer but are scared to show it.'),
      l('KATSEYE це міжнародний гурт: дівчата з різних країн співають англійською.', 'KATSEYE это международная группа: девушки из разных стран поют на английском.', 'KATSEYE is an international group: girls from different countries sing in English.'),
    ],
    codes: [c('touch', 'бажання близькості', 'желание близости', 'wanting to be close'), c('the heartbeat', 'хвилювання закоханості', 'волнение влюблённости', 'the nerves of a crush'), c('the group', 'дружба й підтримка дівчат', 'дружба и поддержка девушек', 'girls supporting each other')],
  },
  'free-kpop-demon-hunters': {
    story: [
      l('Дует Румі та Джину з «KPop Demon Hunters». Обоє ховають від інших свою справжню природу й мріють бути вільними.', 'Дуэт Руми и Джину из «KPop Demon Hunters». Оба прячут от других свою настоящую природу и мечтают быть свободными.', 'A duet by Rumi and Jinu from “KPop Demon Hunters”. Both hide their true nature and dream of being free.'),
      l('Вони вперше відкриваються одне одному й розуміють, що не самотні у своїх таємницях.', 'Они впервые открываются друг другу и понимают, что не одиноки в своих тайнах.', 'They open up to each other for the first time and realise they’re not alone with their secrets.'),
      l('Пісня про те, як важливо знайти людину, з якою не треба вдавати.', 'Песня о том, как важно найти человека, с которым не нужно притворяться.', 'It’s about how important it is to find someone you don’t have to pretend with.'),
    ],
    codes: [c('free', 'свобода бути собою', 'свобода быть собой', 'freedom to be yourself'), c('the marks on her skin', 'таємниця, яку вона ховає', 'тайна, которую она прячет', 'the secret she hides'), c('the duet', 'двоє, які нарешті почули одне одного', 'двое, которые наконец услышали друг друга', 'two people finally hearing each other')],
  },
};
