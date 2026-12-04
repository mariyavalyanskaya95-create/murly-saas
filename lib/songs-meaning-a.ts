// «Повний сенс пісні»: наш переказ і пояснення образів. Тексти пісень не цитуємо.
import type { SongMeaning } from './songs-gaga';

type L = { uk: string; ru: string; en: string };
const l = (uk: string, ru: string, en: string): L => ({ uk, ru, en });
const c = (en: string, uk: string, ru: string, e: string) => ({ en, m: l(uk, ru, e) });

export const MEANING_A: Record<string, SongMeaning> = {
  'shake-it-off': {
    story: [
      l('Тейлор перелічує, що про неї кажуть: що вона легковажна, що в неї забагато побачень, що вона «не така». І замість виправдовуватися просто танцює далі.', 'Тейлор перечисляет, что о ней говорят: что она легкомысленная, что у неё слишком много свиданий, что она «не такая». И вместо того чтобы оправдываться, просто танцует дальше.', 'Taylor lists what people say about her: that she’s silly, that she goes on too many dates, that she’s “not right”. Instead of explaining herself, she keeps dancing.'),
      l('Головна думка: хейтери будуть завжди, це їхня робота. Твоя робота жити своє життя і не брати чуже до серця.', 'Главная мысль: хейтеры будут всегда, это их работа. Твоя работа жить свою жизнь и не принимать чужое близко к сердцу.', 'The main idea: haters will always hate, that’s their job. Your job is to live your life and not take it personally.'),
      l('У кліпі Тейлор пробує різні стилі танцю й ніде не виходить ідеально, і їй байдуже. Це жарт над собою: не обов’язково бути найкращою, щоб бути щасливою.', 'В клипе Тейлор пробует разные стили танца и нигде не получается идеально, и ей всё равно. Это шутка над собой: не обязательно быть лучшей, чтобы быть счастливой.', 'In the video Taylor tries many dance styles and isn’t perfect at any of them, and she doesn’t care. It’s self-irony: you don’t have to be the best to be happy.'),
    ],
    codes: [c('shake it off', 'струсити з себе, як пил', 'стряхнуть с себя, как пыль', 'brush it off like dust'), c('players and haters', 'ті, хто грають і хто заздрять: вони були й будуть', 'те, кто играют и кто завидуют: они были и будут', 'players play, haters hate: that never changes'), c('the clumsy dancing', 'свобода бути неідеальною', 'свобода быть неидеальной', 'the freedom to be imperfect')],
  },
  'roar': {
    story: [
      l('Героїня довго мовчала й підлаштовувалася під інших, щоб не було сварок. А потім зрозуміла, що загубила себе.', 'Героиня долго молчала и подстраивалась под других, чтобы не было ссор. А потом поняла, что потеряла себя.', 'For a long time she stayed quiet and pleased others to avoid fights. Then she realised she had lost herself.'),
      l('Тепер вона «гарчить», як левиця: говорить голосно, захищає себе й більше не боїться.', 'Теперь она «рычит», как львица: говорит громко, защищает себя и больше не боится.', 'Now she “roars” like a lioness: she speaks up, stands up for herself and isn’t scared any more.'),
      l('Це пісня для всіх, кому кажуть «будь тихіше». Твій голос важливий.', 'Это песня для всех, кому говорят «будь потише». Твой голос важен.', 'It’s a song for everyone who is told to “be quiet”. Your voice matters.'),
    ],
    codes: [c('the tiger / the lion', 'внутрішня сила, яку вона в собі знайшла', 'внутренняя сила, которую она в себе нашла', 'the inner strength she found'), c('the jungle in the video', 'життя, де треба вижити самостійно', 'жизнь, где нужно выжить самостоятельно', 'life where you must survive on your own'), c('roar', 'не крик, а впевнений голос', 'не крик, а уверенный голос', 'not a scream, a confident voice')],
  },
  'firework': {
    story: [
      l('Пісня звертається до людини, яка почувається непотрібною й загубленою. Кейті каже: у тобі є іскра, яку просто ще не запалили.', 'Песня обращается к человеку, который чувствует себя ненужным и потерянным. Кэти говорит: в тебе есть искра, которую просто ещё не зажгли.', 'The song speaks to someone who feels useless and lost. Katy says: you have a spark inside that just hasn’t been lit yet.'),
      l('Феєрверк тут образ того, як людина розкривається: раптово, яскраво, так що всі бачать.', 'Фейерверк здесь образ того, как человек раскрывается: внезапно, ярко, так что все видят.', 'The firework shows how a person opens up: suddenly and brightly, so everyone can see.'),
      l('У кліпі звичайні підлітки з різними проблемами знаходять сміливість бути собою, і з їхніх сердець вилітають іскри.', 'В клипе обычные подростки с разными проблемами находят смелость быть собой, и из их сердец вылетают искры.', 'In the video ordinary teens with different problems find the courage to be themselves, and sparks fly from their hearts.'),
    ],
    codes: [c('the night sky', 'темрява, у якій ще не видно твого світла', 'темнота, в которой ещё не видно твоего света', 'darkness where your light isn’t seen yet'), c('the spark', 'талант і сила, які вже є всередині', 'талант и сила, которые уже есть внутри', 'talent and strength already inside you'), c('the firework', 'мить, коли тебе нарешті бачать', 'момент, когда тебя наконец видят', 'the moment people finally see you')],
  },
  'perfect': {
    story: [
      l('Ед Ширан описує дівчину, з якою зустрічається з юності: вони разом танцюють босоніж, вона не ідеальна, але для нього ідеальна.', 'Эд Ширан описывает девушку, с которой встречается с юности: они вместе танцуют босиком, она не идеальна, но для него идеальна.', 'Ed Sheeran describes the girl he has loved since they were young: they dance barefoot, she isn’t perfect, but she’s perfect for him.'),
      l('Пісня про кохання, яке росте з дружби. Вони були дітьми, а тепер мріють про сім’ю.', 'Песня о любви, которая выросла из дружбы. Они были детьми, а теперь мечтают о семье.', 'It’s about love that grew out of friendship. They were kids, and now they dream of a family.'),
      l('Ширан писав її про свою кохану, з якою знайомий зі школи. Тому вона звучить так щиро й просто.', 'Ширан писал её о своей любимой, с которой знаком со школы. Поэтому она звучит так искренне и просто.', 'Sheeran wrote it about his partner, whom he has known since school. That’s why it sounds so honest and simple.'),
    ],
    codes: [c('dancing barefoot', 'щастя без пафосу, вдома', 'счастье без пафоса, дома', 'happiness without show, at home'), c('perfect', 'не без недоліків, а саме те, що треба', 'не без недостатков, а именно то, что нужно', 'not flawless, but exactly right'), c('the snow in the video', 'тепла зимова казка для двох', 'тёплая зимняя сказка для двоих', 'a warm winter fairy tale for two')],
  },
  'levitating': {
    story: [
      l('Героїня так закохана, що відчуває, ніби літає. Вона кличе хлопця з собою до зірок.', 'Героиня так влюблена, что чувствует, будто летает. Она зовёт парня с собой к звёздам.', 'She’s so in love that she feels like she’s flying. She invites the boy to come with her to the stars.'),
      l('Космос тут образ закоханості: усе легко, яскраво і ніби без гравітації.', 'Космос здесь образ влюблённости: всё легко, ярко и будто без гравитации.', 'Space is a picture of being in love: everything is light, bright and gravity-free.'),
      l('Стиль диско відсилає до 70-80-х, коли танцювали під дзеркальними кулями. Пісня просить одного: танцюй і радій.', 'Стиль диско отсылает к 70–80-м, когда танцевали под зеркальными шарами. Песня просит одного: танцуй и радуйся.', 'The disco style looks back to the 70s and 80s and mirror balls. The song asks just one thing: dance and enjoy.'),
    ],
    codes: [c('levitating', 'підніматися в повітря від щастя', 'подниматься в воздух от счастья', 'floating with happiness'), c('the moonlight', 'романтика й ніч', 'романтика и ночь', 'romance and night'), c('the starlight', 'мрія про щось більше', 'мечта о чём-то большем', 'a dream of something bigger')],
  },
  'thank-u-next': {
    story: [
      l('Аріана згадує колишніх хлопців по імені й дякує кожному: один навчив любові, інший терпіння, третій болю.', 'Ариана вспоминает бывших парней по имени и благодарит каждого: один научил любви, другой терпению, третий боли.', 'Ariana names her exes and thanks each one: one taught her love, one patience, one pain.'),
      l('Головна несподіванка: найголовніші стосунки виявляються з самою собою. Вона нарешті закохалася в себе.', 'Главный поворот: самые важные отношения оказываются с самой собой. Она наконец влюбилась в себя.', 'The twist: the most important relationship turns out to be with herself. She finally fell in love with herself.'),
      l('Пісня вчить без образ відпускати минуле: подякувати й піти далі. Кліп пародіює улюблені підліткові фільми 2000-х.', 'Песня учит без обид отпускать прошлое: поблагодарить и идти дальше. Клип пародирует любимые подростковые фильмы 2000-х.', 'The song teaches you to let go of the past without hate: say thank you and move on. The video parodies favourite teen films from the 2000s.'),
    ],
    codes: [c('next', 'наступний етап життя, а не наступний хлопець', 'следующий этап жизни, а не следующий парень', 'the next stage of life, not the next boyfriend'), c('the burn book in the video', 'відсилання до «Дрянних дівчат», але без злості', 'отсылка к «Дрянным девчонкам», но без злости', 'a nod to “Mean Girls”, but without hate'), c('thank you', 'вдячність навіть за болісний досвід', 'благодарность даже за болезненный опыт', 'gratitude even for painful lessons')],
  },
  'blinding-lights': {
    story: [
      l('Герой їде нічним містом і не може заснути: він сумує за людиною, без якої йому темно.', 'Герой едет ночным городом и не может уснуть: он скучает по человеку, без которого ему темно.', 'He drives through the city at night and can’t sleep: he misses the one person without whom everything is dark.'),
      l('Яскраві вогні сліплять, як спогади, і він мчить до неї, хоч і розуміє, що, можливо, запізно.', 'Яркие огни слепят, как воспоминания, и он мчится к ней, хотя и понимает, что, возможно, поздно.', 'The bright lights blind him like memories, and he rushes to her even though it may be too late.'),
      l('Звучання як у музиці 80-х, а настрій сучасний: самотність у великому місті.', 'Звучание как в музыке 80-х, а настроение современное: одиночество в большом городе.', 'It sounds like the 80s, but the mood is modern: loneliness in a big city.'),
    ],
    codes: [c('the lights', 'місто, яке не дає забути', 'город, который не даёт забыть', 'a city that won’t let you forget'), c('night driving', 'втеча від самотності', 'бегство от одиночества', 'running from loneliness'), c('the injured face in the video', 'ціна безрозсудного життя', 'цена безрассудной жизни', 'the price of a reckless life')],
  },
  'save-your-tears': {
    story: [
      l('Герой бачить колишню на вечірці й помічає, що вона плаче. Він зізнається: він сам усе зруйнував, коли пішов без пояснень.', 'Герой видит бывшую на вечеринке и замечает, что она плачет. Он признаётся: он сам всё разрушил, когда ушёл без объяснений.', 'He sees his ex at a party and notices she’s crying. He admits he ruined everything when he left without a word.'),
      l('Він просить: збережи сльози на інший раз. Тобто не плач через мене, я цього не вартий.', 'Он просит: сбереги слёзы на другой раз. То есть не плачь из-за меня, я этого не стою.', 'He asks her to save her tears for another day, meaning: don’t cry over me, I’m not worth it.'),
      l('Під веселою музикою ховається сум і провина. Це пісня про жаль за власними помилками.', 'Под весёлой музыкой прячется грусть и вина. Это песня о сожалении о собственных ошибках.', 'Behind the happy music there is sadness and guilt. It’s a song about regretting your own mistakes.'),
    ],
    codes: [c('tears', 'біль, якого він не вартий', 'боль, которой он не стоит', 'pain he doesn’t deserve'), c('the fake face in the video', 'маска, за якою він ховає себе справжнього', 'маска, за которой он прячет себя настоящего', 'a mask hiding the real him'), c('another day', 'надія на нову зустріч', 'надежда на новую встречу', 'hope to meet again')],
  },
  'what-was-i-made-for': {
    story: [
      l('Пісню написали для фільму «Барбі»: лялька, яка завжди знала свою роль, раптом питає себе, навіщо вона існує.', 'Песню написали для фильма «Барби»: кукла, которая всегда знала свою роль, вдруг спрашивает себя, зачем она существует.', 'It was written for “Barbie”: a doll who always knew her role suddenly asks herself why she exists.'),
      l('Це питання знайоме кожному: хто я, коли перестаю бути «зручною» й «правильною» для інших?', 'Этот вопрос знаком каждому: кто я, когда перестаю быть «удобной» и «правильной» для других?', 'Everyone knows this question: who am I when I stop being “easy” and “right” for others?'),
      l('Тиха мелодія звучить як розмова з собою вночі. Пісня отримала «Оскар» за найкращу пісню.', 'Тихая мелодия звучит как разговор с собой ночью. Песня получила «Оскар» за лучшую песню.', 'The quiet melody sounds like a late-night talk with yourself. The song won the Oscar for Best Original Song.'),
    ],
    codes: [c('made for', 'призначення, яке дали інші', 'предназначение, которое дали другие', 'a purpose others gave you'), c('the doll', 'людина, яка звикла бути ідеальною', 'человек, который привык быть идеальным', 'someone used to being perfect'), c('the tiny clothes in the video', 'спогади про те, ким вона була', 'воспоминания о том, кем она была', 'memories of who she used to be')],
  },
  'golden': {
    story: [
      l('Пісня з мультфільму «KPop Demon Hunters»: дівчата-співачки вдень виступають, а вночі захищають світ від демонів.', 'Песня из мультфильма «KPop Demon Hunters»: девушки-певицы днём выступают, а ночью защищают мир от демонов.', 'A song from “KPop Demon Hunters”: girls who sing on stage by day and protect the world from demons at night.'),
      l('Героїні співають про те, що більше не будуть ховатися: вони сяють і готові показати себе справжніх.', 'Героини поют о том, что больше не будут прятаться: они сияют и готовы показать себя настоящих.', 'They sing that they won’t hide any more: they shine and are ready to show who they really are.'),
      l('Золото тут символ внутрішнього світла. Пісня про те, що твої «дивні» сторони теж частина твоєї сили.', 'Золото здесь символ внутреннего света. Песня о том, что твои «странные» стороны тоже часть твоей силы.', 'Gold is a symbol of inner light. It’s about how your “strange” sides are part of your power too.'),
    ],
    codes: [c('golden', 'сяйво, яке неможливо сховати', 'сияние, которое невозможно спрятать', 'a shine you can’t hide'), c('the stage', 'місце сили героїнь', 'место силы героинь', 'where the heroines are strongest'), c('hiding', 'страх показати свої справжні сторони', 'страх показать свои настоящие стороны', 'fear of showing your true self')],
  },
  'soda-pop': {
    story: [
      l('Це пісня гурту-«суперників» із «KPop Demon Hunters». Вона солодка й прилипає, як газована вода, і саме в цьому її підступність.', 'Это песня группы-«соперников» из «KPop Demon Hunters». Она сладкая и прилипчивая, как газировка, и именно в этом её коварство.', 'It’s a song by the rival band in “KPop Demon Hunters”. It’s sweet and catchy like soda, and that is exactly the trick.'),
      l('Співаки обіцяють фанатам бути поруч і зробити їх щасливими, але за милою усмішкою ховаються демони.', 'Певцы обещают фанатам быть рядом и сделать их счастливыми, но за милой улыбкой прячутся демоны.', 'The singers promise fans to always be there and make them happy, but demons hide behind the sweet smiles.'),
      l('Пісня жартує над тим, як легко повірити яскравій обгортці. Солодке не завжди корисне.', 'Песня шутит над тем, как легко поверить яркой обёртке. Сладкое не всегда полезно.', 'The song jokes about how easily we trust bright packaging. Sweet isn’t always good for you.'),
    ],
    codes: [c('soda pop', 'солодке, але шкідливе', 'сладкое, но вредное', 'sweet but bad for you'), c('the boy band smile', 'маска, за якою ховається небезпека', 'маска, за которой прячется опасность', 'a mask hiding danger'), c('fans', 'ті, кого легко зачарувати', 'те, кого легко очаровать', 'people easy to charm')],
  },
  'ordinary': {
    story: [
      l('Герой каже коханій: поруч із тобою все звичайне стає дивом. Їхня любов здається йому чимось небесним.', 'Герой говорит любимой: рядом с тобой всё обычное становится чудом. Их любовь кажется ему чем-то небесным.', 'He tells the one he loves: next to you, everything ordinary becomes a miracle. Their love feels heavenly to him.'),
      l('Звучання нагадує церковний хор, тому пісня здається молитвою вдячності.', 'Звучание напоминает церковный хор, поэтому песня кажется молитвой благодарности.', 'The sound is like a church choir, so the song feels like a prayer of thanks.'),
      l('Головна думка: справжня любов не робить життя ідеальним, але робить його незвичайним.', 'Главная мысль: настоящая любовь не делает жизнь идеальной, но делает её необычной.', 'The main idea: real love doesn’t make life perfect, but it makes it extraordinary.'),
    ],
    codes: [c('ordinary', 'буденність, яка змінюється через любов', 'будни, которые меняются из-за любви', 'everyday life changed by love'), c('the choir', 'відчуття чогось святого', 'ощущение чего-то святого', 'the feeling of something sacred'), c('the sky', 'любов, вища за звичайне', 'любовь выше обычного', 'love above the ordinary')],
  },
  'beautiful-things': {
    story: [
      l('Герой нарешті щасливий: у нього є кохання, друзі, віра. І саме тому він боїться все це втратити.', 'Герой наконец счастлив: у него есть любовь, друзья, вера. И именно поэтому он боится всё это потерять.', 'He’s finally happy: he has love, friends, faith. And that’s exactly why he’s scared of losing it all.'),
      l('Тиха пісня раптом вибухає криком: так звучить тривога, яка накриває навіть у найкращі дні.', 'Тихая песня вдруг взрывается криком: так звучит тревога, которая накрывает даже в лучшие дни.', 'The quiet song suddenly explodes into a scream: that’s what anxiety sounds like, even on the best days.'),
      l('Пісня про те, як цінувати добре й не дати страху все зіпсувати.', 'Песня о том, как ценить хорошее и не дать страху всё испортить.', 'It’s about valuing good things and not letting fear ruin them.'),
    ],
    codes: [c('beautiful things', 'усе, що дороге серцю', 'всё, что дорого сердцу', 'everything dear to your heart'), c('the scream', 'тривога, яку важко стримати', 'тревога, которую трудно сдержать', 'anxiety that’s hard to hold in'), c('please stay', 'прохання до щастя не зникати', 'просьба к счастью не исчезать', 'asking happiness not to leave')],
  },
  'drivers-license': {
    story: [
      l('Героїня нарешті отримала водійські права, про які мріяли разом із хлопцем. Але він уже з іншою, і тепер вона їздить повз його будинок сама.', 'Героиня наконец получила водительские права, о которых мечтали вместе с парнем. Но он уже с другой, и теперь она ездит мимо его дома одна.', 'She finally got her driver’s license, something she dreamed about with her boyfriend. But he’s with someone else now, and she drives past his house alone.'),
      l('Машина й дорога тут символ дорослого життя, яке почалося зовсім не так, як вона уявляла.', 'Машина и дорога здесь символ взрослой жизни, которая началась совсем не так, как она представляла.', 'The car and the road stand for adult life, which started very differently from what she imagined.'),
      l('Пісня про першу розбиту любов, щиро й без прикрас. Тому вона так зачепила підлітків у всьому світі.', 'Песня о первой разбитой любви, честно и без прикрас. Поэтому она так зацепила подростков во всём мире.', 'It’s about first heartbreak, honest and raw. That’s why it touched teens all over the world.'),
    ],
    codes: [c('the license', 'дорослішання, яке не принесло щастя', 'взросление, которое не принесло счастья', 'growing up that didn’t bring happiness'), c('the suburbs', 'знайомі вулиці, де все нагадує про нього', 'знакомые улицы, где всё напоминает о нём', 'familiar streets full of memories'), c('the blonde girl', 'та, з ким себе порівнюєш', 'та, с кем себя сравниваешь', 'the one you compare yourself to')],
  },
  'as-it-was': {
    story: [
      l('Гаррі співає про зміни, яких неможливо уникнути: близька людина віддаляється, і він самотній навіть серед людей.', 'Гарри поёт о переменах, которых невозможно избежать: близкий человек отдаляется, и он одинок даже среди людей.', 'Harry sings about changes you can’t avoid: someone close drifts away, and he feels lonely even in a crowd.'),
      l('Головна думка: «як було» вже не буде. Можна сумувати, але треба приймати нове.', 'Главная мысль: «как было» уже не будет. Можно грустить, но надо принимать новое.', 'The main idea: things will never be “as they were”. You can be sad, but you have to accept the new.'),
      l('Весела музика і сумний зміст: так часто буває, коли намагаєшся триматися.', 'Весёлая музыка и грустный смысл: так часто бывает, когда стараешься держаться.', 'Happy music, sad meaning: that’s often how it is when you try to stay strong.'),
    ],
    codes: [c('as it was', 'минуле, якого не повернути', 'прошлое, которое не вернуть', 'a past that won’t come back'), c('the spinning stage', 'життя крутиться, а ти намагаєшся встояти', 'жизнь крутится, а ты стараешься устоять', 'life spins and you try to keep standing'), c('the child’s voice at the start', 'рідні, які чекають і хвилюються', 'близкие, которые ждут и волнуются', 'loved ones who wait and worry')],
  },
  'flowers': {
    story: [
      l('Після розставання героїня розуміє: їй не потрібна інша людина, щоб бути щасливою. Вона сама може купити собі квіти.', 'После расставания героиня понимает: ей не нужен другой человек, чтобы быть счастливой. Она сама может купить себе цветы.', 'After a breakup she realises she doesn’t need someone else to be happy. She can buy herself flowers.'),
      l('Усе, що раніше чекала від партнера, вона тепер дає собі: увагу, танці, турботу.', 'Всё, что раньше ждала от партнёра, она теперь даёт себе: внимание, танцы, заботу.', 'Everything she used to expect from a partner she now gives herself: attention, dancing, care.'),
      l('Це гімн самоцінності: любити себе не егоїзм, а основа.', 'Это гимн самоценности: любить себя не эгоизм, а основа.', 'It’s an anthem of self-worth: loving yourself isn’t selfish, it’s the foundation.'),
    ],
    codes: [c('flowers', 'турбота, яку можна подарувати собі', 'забота, которую можно подарить себе', 'care you can give yourself'), c('the empty house', 'свобода після розставання', 'свобода после расставания', 'freedom after a breakup'), c('dancing alone', 'радість без чужого дозволу', 'радость без чужого разрешения', 'joy without anyone’s permission')],
  },
  'zoo': {
    story: [
      l('Пісня Шакіри для мультфільму «Зоотрополіс 2». Вона кличе танцювати всіх: великих і маленьких, хижаків і травоїдних.', 'Песня Шакиры для мультфильма «Зверополис 2». Она зовёт танцевать всех: больших и маленьких, хищников и травоядных.', 'Shakira’s song for “Zootopia 2”. It invites everyone to dance: big and small, predators and plant-eaters.'),
      l('Як і в мультфільмі, головна ідея в тому, що різні можуть жити разом і веселитися разом.', 'Как и в мультфильме, главная идея в том, что разные могут жить вместе и веселиться вместе.', 'Like the film, the main idea is that different creatures can live and have fun together.'),
      l('Звучання поєднує поп і латиноамериканські ритми: під них неможливо стояти на місці.', 'Звучание сочетает поп и латиноамериканские ритмы: под них невозможно стоять на месте.', 'The sound mixes pop with Latin rhythms: you can’t stand still.'),
    ],
    codes: [c('the zoo', 'місто, де всі різні', 'город, где все разные', 'a city where everyone is different'), c('dancing together', 'дружба попри відмінності', 'дружба вопреки различиям', 'friendship despite differences'), c('Gazelle', 'зірка, яку в мультфільмі озвучує сама Шакіра', 'звезда, которую в мультфильме озвучивает сама Шакира', 'the pop star Shakira voices in the film')],
  },
  'azizam': {
    story: [
      l('«Азізам» перською означає «мій дорогий / моя люба». Ед Ширан співає легку пісню про бажання танцювати з коханою всю ніч.', '«Азизам» на персидском значит «мой дорогой / моя любимая». Эд Ширан поёт лёгкую песню о желании танцевать с любимой всю ночь.', '“Azizam” is Persian for “my dear”. Ed Sheeran sings a light song about wanting to dance with the one he loves all night.'),
      l('Пісня поєднує поп і перські мотиви: так Ширан захотів показати красу іншої культури.', 'Песня соединяет поп и персидские мотивы: так Ширан захотел показать красоту другой культуры.', 'It blends pop with Persian sounds: Sheeran wanted to show the beauty of another culture.'),
      l('Головна думка проста: любов і музика зрозумілі всім мовами.', 'Главная мысль простая: любовь и музыка понятны на всех языках.', 'The idea is simple: love and music speak every language.'),
    ],
    codes: [c('azizam', 'ніжне звертання до коханої людини', 'нежное обращение к любимому человеку', 'a tender word for a loved one'), c('the dance', 'святкування любові', 'празднование любви', 'celebrating love'), c('Persian sounds', 'місток між культурами', 'мостик между культурами', 'a bridge between cultures')],
  },
  'opalite': {
    story: [
      l('Опаліт це штучний камінь, який сяє, як справжній опал. Пісню можна прочитати як історію про щастя, яке створюєш сама після темних часів.', 'Опалит это искусственный камень, который сияет, как настоящий опал. Песню можно прочитать как историю о счастье, которое создаёшь сама после тёмных времён.', 'Opalite is a man-made stone that shines like a real opal. You can read the song as a story about happiness you build yourself after dark times.'),
      l('Думка пісні: не обов’язково чекати «природного» дива, світло можна зробити своїми руками.', 'Мысль песни: не обязательно ждать «природного» чуда, свет можно сделать своими руками.', 'The idea: you don’t have to wait for a “natural” miracle, you can make your own light.'),
      l('Пісня з альбому «The Life of a Showgirl» звучить легко, як ретро-поп, але говорить про дорослий досвід.', 'Песня с альбома «The Life of a Showgirl» звучит легко, как ретро-поп, но говорит о взрослом опыте.', 'This song from “The Life of a Showgirl” sounds light like retro pop, but talks about grown-up experience.'),
    ],
    codes: [c('opalite', 'щастя, яке ти створюєш сам', 'счастье, которое ты создаёшь сам', 'happiness you make yourself'), c('the dark times', 'минуле, яке вона пережила', 'прошлое, которое она пережила', 'the past she got through'), c('the showgirl', 'сценічний образ, за яким жива людина', 'сценический образ, за которым живой человек', 'a stage image with a real person behind it')],
  },
  'how-far-ill-go': {
    story: [
      l('Моана живе на острові, де всі щасливі, але її завжди кличе море. Вона любить дім, але відчуває, що її місце за горизонтом.', 'Моана живёт на острове, где все счастливы, но её всегда зовёт море. Она любит дом, но чувствует, что её место за горизонтом.', 'Moana lives on an island where everyone is happy, but the sea always calls her. She loves her home, but feels she belongs beyond the horizon.'),
      l('Це пісня про внутрішній голос, який підказує твій шлях, навіть якщо інші кажуть «залишайся».', 'Это песня о внутреннем голосе, который подсказывает твой путь, даже если другие говорят «оставайся».', 'It’s a song about the inner voice that shows your path, even when others say “stay”.'),
      l('Знайоме кожному підлітку: як поєднати любов до рідних і бажання відкрити світ.', 'Знакомо каждому подростку: как совместить любовь к родным и желание открыть мир.', 'Every teen knows this: how to love your family and still want to see the world.'),
    ],
    codes: [c('the ocean', 'покликання, мрія', 'призвание, мечта', 'your calling, your dream'), c('the horizon', 'межа, за якою невідоме', 'граница, за которой неизвестное', 'the line beyond which is the unknown'), c('the island', 'дім і безпека', 'дом и безопасность', 'home and safety')],
  },
};
