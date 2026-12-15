// Розбір виразів до пісень (частина C2): Thunder, See You Again, Memories. Без цитат із текстів пісень.
import type { SongDeep } from './songs-deep';

export const DEEP_X: Record<string, SongDeep> = {
  'thunder': {
    intro: {
      uk: 'Ця пісня для всіх, кому колись казали, що їхні мрії смішні. Вона про хлопця, якого в школі не сприймали всерйоз, а він виріс і став гучним, як грім. Навколо цієї теми в англійській живе багато корисних виразів: про великі мрії, про те, як довести, що інші помилялися, і про успіх. А ще тут кілька «погодних» ідіом, бо англійці дуже люблять говорити про погоду навіть тоді, коли мова зовсім не про неї. Усі приклади наші власні.',
      ru: 'Эта песня для всех, кому когда-то говорили, что их мечты смешные. Она о парне, которого в школе не воспринимали всерьёз, а он вырос и стал громким, как гром. Вокруг этой темы в английском живёт много полезных выражений: о больших мечтах, о том, как доказать, что другие ошибались, и об успехе. А ещё здесь несколько «погодных» идиом, потому что англичане очень любят говорить о погоде даже тогда, когда речь совсем не о ней. Все примеры наши собственные.',
      en: 'This song is for everyone who was once told their dreams were silly. It is about a boy nobody took seriously at school, who grew up to be as loud as thunder. English has lots of useful expressions around this topic: about big dreams, proving people wrong and success. There are also a few weather idioms, because English speakers love talking about the weather even when the topic is something else. All the examples are our own.',
    },
    phrases: [
      {
        en: 'to steal someone’s thunder',
        m: { uk: 'перехопити чужу увагу чи славу', ru: 'перехватить чужое внимание или славу', en: 'take attention or praise that should go to someone else' },
        story: {
          uk: 'У вислову цікава історія з XVIII століття. Англійський драматург Джон Денніс придумав новий спосіб робити звук грому на сцені. Його п’єсу швидко зняли, а інший театр почав використовувати його «грім», і Денніс обурився, що в нього вкрали грім. Сьогодні так кажуть, коли хтось забирає собі увагу, яка мала дістатися тобі, і для пісні з назвою Thunder цей вираз просто ідеальний.',
          ru: 'У выражения интересная история из XVIII века. Английский драматург Джон Деннис придумал новый способ делать звук грома на сцене. Его пьесу быстро сняли, а другой театр начал использовать его «гром», и Деннис возмутился, что у него украли гром. Сегодня так говорят, когда кто-то забирает себе внимание, которое должно было достаться тебе, и для песни с названием Thunder это выражение просто идеально.',
          en: 'The phrase has a fun story from the 1700s. The English playwright John Dennis invented a new way to make the sound of thunder on stage. His play closed quickly, but another theatre started using his thunder, and Dennis complained that they had stolen it. Today we say it when someone takes the attention that should be yours, and it is a perfect phrase for a song called Thunder.',
        },
        ex: ['I wanted to tell everyone my good news, but my brother stole my thunder.', 'Don’t steal her thunder, let her tell the story herself.'],
        similar: ['to upstage someone', 'to take the credit'],
        tip: {
          uk: 'Обов’язково вживайте присвійне слово: steal my thunder, steal her thunder. Без нього фраза звучить дивно.',
          ru: 'Обязательно используйте притяжательное слово: steal my thunder, steal her thunder. Без него фраза звучит странно.',
          en: 'Always use a possessive: steal my thunder, steal her thunder.',
        },
      },
      {
        en: 'a bolt from the blue',
        m: { uk: 'як грім серед ясного неба', ru: 'как гром среди ясного неба', en: 'a complete surprise' },
        story: {
          uk: 'Bolt тут означає удар блискавки, а the blue це чисте блакитне небо. Блискавка з ясного неба буває рідко, тому вираз означає повну несподіванку, добру чи погану. Він трохи книжний, але його часто чують у новинах і фільмах. Успіх, який раптом приходить до людини з маленького містечка, для всіх навколо справжній bolt from the blue.',
          ru: 'Bolt здесь значит удар молнии, а the blue это чистое голубое небо. Молния с ясного неба бывает редко, поэтому выражение значит полную неожиданность, хорошую или плохую. Оно немного книжное, но его часто слышно в новостях и фильмах. Успех, который вдруг приходит к человеку из маленького городка, для всех вокруг настоящий bolt from the blue.',
          en: 'Bolt here means a flash of lightning, and the blue is a clear blue sky. Lightning from a clear sky is rare, so the phrase means a total surprise, good or bad. It is a little bookish, but you often hear it in the news and in films. Sudden success for someone from a small town is a real bolt from the blue for everyone around them.',
        },
        ex: ['The news about the new school was a bolt from the blue.', 'Her call came like a bolt from the blue after ten years.'],
        similar: ['out of the blue', 'out of nowhere'],
        tip: {
          uk: 'В українській «грім серед ясного неба», а в англійській це блискавка (bolt). Також дуже поширене коротке out of the blue: She called me out of the blue.',
          ru: 'В русском «гром среди ясного неба», а в английском это молния (bolt). Также очень распространено короткое out of the blue: She called me out of the blue.',
          en: 'The short form out of the blue is even more common: She called me out of the blue.',
        },
      },
      {
        en: 'to dream big',
        m: { uk: 'мріяти масштабно', ru: 'мечтать по-крупному', en: 'have big, ambitious dreams' },
        story: {
          uk: 'Тут big стоїть після дієслова й працює як прислівник, хоча зазвичай це прикметник. Так англійська часто робить у коротких гаслах: think big, dream big. Вираз звучить надихаюче, його люблять учителі, тренери й мотиваційні постери. Уся пісня про хлопця, який мріяв про сцену, коли інші думали, що це смішно.',
          ru: 'Здесь big стоит после глагола и работает как наречие, хотя обычно это прилагательное. Так английский часто делает в коротких лозунгах: think big, dream big. Выражение звучит вдохновляюще, его любят учителя, тренеры и мотивационные постеры. Вся песня о парне, который мечтал о сцене, когда другие считали это смешным.',
          en: 'Here big comes after the verb and works like an adverb, although it is usually an adjective. English often does this in short slogans: think big, dream big. The phrase sounds inspiring, and teachers, coaches and motivational posters love it. The whole song is about a boy who dreamed of the stage while others thought it was funny.',
        },
        ex: ['My grandma always told me to dream big.', 'Dream big, but start with small steps.'],
        similar: ['to think big', 'to aim high', 'to reach for the stars'],
        tip: {
          uk: 'Не кажіть dream bigly або dream a big. Правильно просто dream big. Про конкретну мрію кажемо dream of / about: I dream of becoming a pilot.',
          ru: 'Не говорите dream bigly или dream a big. Правильно просто dream big. О конкретной мечте говорим dream of / about: I dream of becoming a pilot.',
          en: 'Don’t say dream bigly. Just dream big. For a specific dream, use dream of / about: I dream of becoming a pilot.',
        },
      },
      {
        en: 'to have your head in the clouds',
        m: { uk: 'витати в хмарах', ru: 'витать в облаках', en: 'be a dreamer, not think about real life' },
        story: {
          uk: 'Цей вираз майже однаковий в українській, російській та англійській, тож запам’ятати його легко. Так кажуть про мрійника, який думає про своє й не помічає, що відбувається навколо. Часто це легка критика, але іноді звучить і з теплотою. Героєві пісні, мабуть, не раз казали, що в нього голова в хмарах, а він перетворив мрії на успіх.',
          ru: 'Это выражение почти одинаковое в украинском, русском и английском, так что запомнить его легко. Так говорят о мечтателе, который думает о своём и не замечает, что происходит вокруг. Часто это лёгкая критика, но иногда звучит и с теплотой. Герою песни, наверное, не раз говорили, что он витает в облаках, а он превратил мечты в успех.',
          en: 'This expression is almost the same in Ukrainian, Russian and English, so it is easy to remember. People say it about a dreamer who thinks about their own ideas and doesn’t notice what is happening around them. It is often gentle criticism, but it can sound warm too. The boy in the song probably heard many times that his head was in the clouds, and he turned his dreams into success.',
        },
        ex: ['Stop having your head in the clouds and finish your homework!', 'He always has his head in the clouds, but his stories are amazing.'],
        similar: ['to daydream', 'to be miles away'],
        tip: {
          uk: 'Протилежний вираз: to have your feet on the ground, тобто бути практичною людиною. Ще кажуть to be down to earth.',
          ru: 'Противоположное выражение: to have your feet on the ground, то есть быть практичным человеком. Ещё говорят to be down to earth.',
          en: 'The opposite is to have your feet on the ground or to be down to earth.',
        },
      },
      {
        en: 'to prove someone wrong',
        m: { uk: 'довести, що хтось помилявся', ru: 'доказать, что кто-то ошибался', en: 'show that someone’s opinion about you was not true' },
        story: {
          uk: 'Prove означає «доводити». Коли хтось каже, що ти не впораєшся, а ти береш і робиш це, ти prove them wrong. Вираз нейтральний і дуже емоційний, його часто чують в інтерв’ю спортсменів і музикантів. Це головна ідея пісні: ті, хто колись сміявся, тепер бачать, що помилялися.',
          ru: 'Prove значит «доказывать». Когда кто-то говорит, что ты не справишься, а ты берёшь и делаешь это, ты prove them wrong. Выражение нейтральное и очень эмоциональное, его часто слышно в интервью спортсменов и музыкантов. Это главная идея песни: те, кто когда-то смеялся, теперь видят, что ошибались.',
          en: 'Prove means to show that something is true. When someone says you can’t do it and then you do it, you prove them wrong. The phrase is neutral and full of emotion, and you often hear it in interviews with athletes and musicians. It is the main idea of the song: the people who laughed now see that they were wrong.',
        },
        ex: ['Everyone said I couldn’t swim across the lake, but I proved them wrong.', 'She wants to prove her coach wrong and make the team.'],
        similar: ['to show them', 'opposite: to prove someone right'],
        tip: {
          uk: 'Порядок слів: prove + людина + wrong. Не кажіть prove wrong them.',
          ru: 'Порядок слов: prove + человек + wrong. Не говорите prove wrong them.',
          en: 'Word order: prove + person + wrong. Not prove wrong them.',
        },
      },
      {
        en: 'to have the last laugh',
        m: { uk: 'сміється той, хто сміється останнім', ru: 'смеётся тот, кто смеётся последним', en: 'win in the end after people laughed at you' },
        story: {
          uk: 'Вираз означає, що спершу з тебе сміялися, а зрештою переміг саме ти. В українській і російській є прислів’я з тією самою ідеєю, тож вираз зрозумілий одразу. Звучить трохи переможно, але не грубо. Хлопець, з якого сміялися в класі, а тепер виступає на великій сцені, точно has the last laugh.',
          ru: 'Выражение значит, что сначала над тобой смеялись, а в итоге победил именно ты. В украинском и русском есть пословица с той же идеей, поэтому выражение понятно сразу. Звучит немного победно, но не грубо. Парень, над которым смеялись в классе, а теперь выступает на большой сцене, точно has the last laugh.',
          en: 'The phrase means that people laughed at you at first, but in the end you were the winner. Ukrainian and Russian have a proverb with the same idea, so it is easy to understand. It sounds a little proud, but not rude. A boy people laughed at in class who now performs on a big stage definitely has the last laugh.',
        },
        ex: ['They laughed at my old bike, but I had the last laugh when I won the race.', 'Wait and see, we’ll have the last laugh.'],
        similar: ['he who laughs last laughs longest', 'to win in the end'],
        tip: {
          uk: 'Не плутайте з to laugh at someone (сміятися з когось). The last laugh завжди з артиклем the.',
          ru: 'Не путайте с to laugh at someone (смеяться над кем-то). The last laugh всегда с артиклем the.',
          en: 'Don’t mix it up with laugh at someone. The last laugh always has the.',
        },
      },
      {
        en: 'to stand out from the crowd',
        m: { uk: 'вирізнятися з натовпу', ru: 'выделяться из толпы', en: 'be different and easy to notice' },
        story: {
          uk: 'Буквально «стояти окремо від натовпу», тобто бути помітним серед багатьох. Вираз зазвичай позитивний: так хвалять яскраві ідеї, сильні резюме чи незвичний стиль. Але в школі бути не таким, як усі, буває важко, і саме про це трохи розповідає пісня. Згодом те, що робило героя «дивним», допомогло йому вирізнятися.',
          ru: 'Буквально «стоять отдельно от толпы», то есть быть заметным среди многих. Выражение обычно положительное: так хвалят яркие идеи, сильные резюме или необычный стиль. Но в школе быть не таким, как все, бывает трудно, и именно об этом немного рассказывает песня. Со временем то, что делало героя «странным», помогло ему выделяться.',
          en: 'Literally it means to stand outside the crowd, so people notice you among many others. It is usually positive: people say it about bright ideas, strong CVs or an unusual style. But at school it can be hard to be different, and the song is partly about that. Later, the things that made the boy seem strange helped him stand out.',
        },
        ex: ['Her bright drawings really stand out from the crowd.', 'If you want your video to stand out, make it short and funny.'],
        similar: ['to stand out', 'to be one of a kind'],
        tip: {
          uk: 'Часто кажуть просто stand out: Your idea really stands out. Протилежне: to blend in (зливатися з оточенням).',
          ru: 'Часто говорят просто stand out: Your idea really stands out. Противоположное: to blend in (сливаться с окружением).',
          en: 'Often people just say stand out. The opposite is to blend in.',
        },
      },
      {
        en: 'to make it big',
        m: { uk: 'досягти великого успіху, прославитися', ru: 'добиться большого успеха, прославиться', en: 'become very successful or famous' },
        story: {
          uk: 'Make it саме по собі означає «досягти успіху», а big додає масштабу: стати по-справжньому відомим. Вираз розмовний і дуже американський, його часто чують у фільмах про акторів і музикантів. Imagine Dragons починали з виступів у маленьких клубах Лас-Вегаса, а потім made it big у всьому світі. Пісня якраз про цей шлях від нуля до великої сцени.',
          ru: 'Make it само по себе значит «добиться успеха», а big добавляет масштаба: стать по-настоящему известным. Выражение разговорное и очень американское, его часто слышно в фильмах об актёрах и музыкантах. Imagine Dragons начинали с выступлений в маленьких клубах Лас-Вегаса, а потом made it big во всём мире. Песня как раз об этом пути от нуля до большой сцены.',
          en: 'Make it on its own means to succeed, and big makes it larger: to become really famous. The phrase is informal and very American, and you often hear it in films about actors and musicians. Imagine Dragons started by playing small clubs in Las Vegas and then made it big all over the world. The song is about exactly that road from nothing to a big stage.',
        },
        ex: ['He moved to the capital to make it big as a chef.', 'Only a few bands make it big, but many have fun trying.'],
        similar: ['to make it', 'to hit the big time', 'to become a star'],
        tip: {
          uk: 'Не перекладайте дослівно «зробити це великим». Make it тут означає «досягти мети», як у I made it! (Я встиг! / У мене вийшло!).',
          ru: 'Не переводите дословно «сделать это большим». Make it здесь значит «достичь цели», как в I made it! (Я успел! / У меня получилось!).',
          en: 'Make it here means to succeed, like in I made it!',
        },
      },
      {
        en: 'small-town',
        m: { uk: 'провінційний, з маленького містечка', ru: 'провинциальный, из маленького городка', en: 'from or typical of a small town' },
        story: {
          uk: 'Small-town пишуть через дефіс, коли це прикметник перед іменником: a small-town boy, small-town life. В американській культурі це важливий образ: тихе містечко, де всі знають одне одного, а молодь мріє поїхати у велике місто. Вираз може звучати тепло або трохи зверхньо, залежно від контексту. Герой пісні якраз такий small-town kid з великою мрією.',
          ru: 'Small-town пишут через дефис, когда это прилагательное перед существительным: a small-town boy, small-town life. В американской культуре это важный образ: тихий городок, где все знают друг друга, а молодёжь мечтает уехать в большой город. Выражение может звучать тепло или немного свысока, в зависимости от контекста. Герой песни как раз такой small-town kid с большой мечтой.',
          en: 'Small-town has a hyphen when it is an adjective before a noun: a small-town boy, small-town life. In American culture it is an important image: a quiet town where everyone knows each other and young people dream of moving to a big city. It can sound warm or a little snobby, depending on the context. The boy in the song is exactly that kind of small-town kid with a big dream.',
        },
        ex: ['She is a small-town girl who became a famous scientist.', 'I love small-town life: no traffic and friendly neighbours.'],
        similar: ['opposite: big-city', 'a country boy / girl'],
        tip: {
          uk: 'Дефіс лише перед іменником: a small-town boy. Але He lives in a small town без дефіса.',
          ru: 'Дефис только перед существительным: a small-town boy. Но He lives in a small town без дефиса.',
          en: 'Use the hyphen only before a noun: a small-town boy, but he lives in a small town.',
        },
      },
      {
        en: 'to take the world by storm',
        m: { uk: 'підкорити світ, миттєво здобути популярність', ru: 'покорить мир, мгновенно стать популярным', en: 'become very popular very quickly' },
        story: {
          uk: 'Буря приходить раптово і змінює все навколо, тому by storm означає швидко й потужно. Вираз позитивний, його люблять журналісти, коли пишуть про нові пісні, фільми чи гаджети. Можна замінити the world на будь-яке місце: take London by storm, take the internet by storm. Ще одна «погодна» ідіома, яка чудово пасує до пісні про грім.',
          ru: 'Буря приходит внезапно и меняет всё вокруг, поэтому by storm значит быстро и мощно. Выражение положительное, его любят журналисты, когда пишут о новых песнях, фильмах или гаджетах. Можно заменить the world на любое место: take London by storm, take the internet by storm. Ещё одна «погодная» идиома, которая отлично подходит к песне о громе.',
          en: 'A storm comes suddenly and changes everything, so by storm means quickly and powerfully. The phrase is positive, and journalists love it when they write about new songs, films or gadgets. You can replace the world with any place: take London by storm, take the internet by storm. It is one more weather idiom that fits a song about thunder perfectly.',
        },
        ex: ['The new game took the world by storm last summer.', 'A young pianist from our city took the competition by storm.'],
        similar: ['to become an overnight success', 'to go viral'],
        tip: {
          uk: 'Говорять by storm без артикля: не by a storm і не with storm.',
          ru: 'Говорят by storm без артикля: не by a storm и не with storm.',
          en: 'Say by storm with no article, not by a storm.',
        },
      },
    ],
    culture: [
      {
        uk: 'Гурт Imagine Dragons з Лас-Вегаса (штат Невада). Це місто відоме казино й великими шоу, але гурт починав із невеликих виступів у місцевих клубах і кафе.',
        ru: 'Группа Imagine Dragons из Лас-Вегаса (штат Невада). Этот город известен казино и большими шоу, но группа начинала с небольших выступлений в местных клубах и кафе.',
        en: 'Imagine Dragons come from Las Vegas, Nevada. The city is famous for casinos and big shows, but the band started by playing small local clubs and cafés.',
      },
      {
        uk: 'Thunder вийшла у 2017 році на альбомі «Evolve». Раніше гурт отримав премію «Греммі» за пісню Radioactive.',
        ru: 'Thunder вышла в 2017 году на альбоме «Evolve». Раньше группа получила премию «Грэмми» за песню Radioactive.',
        en: 'Thunder came out in 2017 on the album Evolve. Earlier, the band won a Grammy Award for their song Radioactive.',
      },
      {
        uk: 'В англійській дуже багато ідіом про погоду: under the weather (нездужати), a storm in a teacup (буря в склянці води), to break the ice (розтопити кригу). Це пов’язано з тим, що у Великій Британії погода змінюється часто й про неї говорять постійно.',
        ru: 'В английском очень много идиом о погоде: under the weather (неважно себя чувствовать), a storm in a teacup (буря в стакане воды), to break the ice (растопить лёд). Это связано с тем, что в Великобритании погода меняется часто и о ней говорят постоянно.',
        en: 'English has lots of weather idioms: under the weather (feeling ill), a storm in a teacup (a lot of fuss about nothing), to break the ice (start a friendly conversation). In Britain the weather changes often, so people talk about it all the time.',
      },
    ],
  },

  'see-you-again': {
    intro: {
      uk: 'Це одна з найвідоміших пісень про дружбу і прощання. Вона тиха, тепла і водночас дуже сумна, бо її записали на пам’ять про друга, якого більше немає. Англійська навколо цієї теми потрібна кожному: як підтримувати зв’язок, як говорити про старих друзів, як попрощатися й подякувати. Ці вирази пригодяться і в листі другові, який переїхав, і в розмові про важливих людей у вашому житті. Усі приклади наші власні.',
      ru: 'Это одна из самых известных песен о дружбе и прощании. Она тихая, тёплая и одновременно очень грустная, потому что её записали в память о друге, которого больше нет. Английский вокруг этой темы нужен каждому: как поддерживать связь, как говорить о старых друзьях, как попрощаться и поблагодарить. Эти выражения пригодятся и в письме другу, который переехал, и в разговоре о важных людях в вашей жизни. Все примеры наши собственные.',
      en: 'This is one of the best-known songs about friendship and saying goodbye. It is quiet, warm and very sad at the same time, because it was recorded in memory of a friend who is gone. The English around this topic is useful for everyone: how to keep in touch, how to talk about old friends, how to say goodbye and thank you. You will need these phrases in a letter to a friend who has moved away and when you talk about the important people in your life. All the examples are our own.',
    },
    phrases: [
      {
        en: 'to pay tribute to',
        m: { uk: 'вшанувати, віддати належне', ru: 'почтить, отдать дань', en: 'show respect and thanks to someone, often after they have died' },
        story: {
          uk: 'Tribute колись означало дар, який платили правителю, а тепер це знак поваги й вдячності. Pay tribute to кажуть, коли публічно вшановують людину: піснею, промовою, концертом. Вираз досить офіційний, його часто чують у новинах. Сама пісня See You Again і є tribute актору Полу Вокеру від його колег і друзів.',
          ru: 'Tribute когда-то значило дань, которую платили правителю, а теперь это знак уважения и благодарности. Pay tribute to говорят, когда публично чтят человека: песней, речью, концертом. Выражение довольно официальное, его часто слышно в новостях. Сама песня See You Again и есть tribute актёру Полу Уокеру от его коллег и друзей.',
          en: 'Tribute once meant a payment to a ruler, and now it means a sign of respect and thanks. We say pay tribute to when people honour someone in public: with a song, a speech or a concert. The phrase is quite formal, and you often hear it in the news. See You Again is itself a tribute to the actor Paul Walker from his colleagues and friends.',
        },
        ex: ['The school paid tribute to the old teacher with a special concert.', 'Fans paid tribute to the singer by lighting candles.'],
        similar: ['to honour someone', 'a tribute song', 'in memory of'],
        tip: {
          uk: 'Pay tribute не означає «платити податок». Тут pay просто частина стійкого виразу, як у pay attention (звертати увагу).',
          ru: 'Pay tribute не значит «платить налог». Здесь pay просто часть устойчивого выражения, как в pay attention (обращать внимание).',
          en: 'Pay here is part of a fixed phrase, like pay attention. No money is involved.',
        },
      },
      {
        en: 'to keep in touch',
        m: { uk: 'підтримувати зв’язок', ru: 'поддерживать связь', en: 'continue to talk or write to someone' },
        story: {
          uk: 'Touch означає «дотик», а keep in touch означає ніби «залишатися на дотик», тобто не зникати з життя одне одного. Так прощаються після табору, переїзду чи останнього дня в школі. Вираз нейтральний, підходить і для друзів, і для колег. Пісня про те, як важливо цінувати друзів, поки вони поруч.',
          ru: 'Touch значит «прикосновение», а keep in touch значит будто «оставаться на расстоянии прикосновения», то есть не исчезать из жизни друг друга. Так прощаются после лагеря, переезда или последнего дня в школе. Выражение нейтральное, подходит и для друзей, и для коллег. Песня о том, как важно ценить друзей, пока они рядом.',
          en: 'Touch is contact, so keep in touch means stay in contact and don’t disappear from each other’s lives. People say it after summer camp, a move or the last day of school. The phrase is neutral and works for friends and colleagues. The song reminds us how important it is to value our friends while they are with us.',
        },
        ex: ['Let’s keep in touch after the summer camp!', 'We moved to different cities, but we still keep in touch online.'],
        similar: ['to stay in touch', 'to stay in contact', 'drop me a line'],
        tip: {
          uk: 'Наприкінці листа часто пишуть просто Keep in touch! З кимось: keep in touch with someone, не keep in touch to.',
          ru: 'В конце письма часто пишут просто Keep in touch! С кем-то: keep in touch with someone, не keep in touch to.',
          en: 'At the end of a letter you can just write Keep in touch! With a person: keep in touch with someone.',
        },
      },
      {
        en: 'to lose touch',
        m: { uk: 'втратити зв’язок', ru: 'потерять связь', en: 'stop being in contact with someone' },
        story: {
          uk: 'Це протилежність keep in touch: люди не сварилися, просто поступово перестали спілкуватися. Так буває після переїзду, нової школи чи роботи. Вираз нейтральний і трохи сумний. Пісня нагадує, що іноді людина йде назавжди, і тому так важливо не lose touch з тими, хто нам дорогий.',
          ru: 'Это противоположность keep in touch: люди не ссорились, просто постепенно перестали общаться. Так бывает после переезда, новой школы или работы. Выражение нейтральное и немного грустное. Песня напоминает, что иногда человек уходит навсегда, и поэтому так важно не lose touch с теми, кто нам дорог.',
          en: 'This is the opposite of keep in touch: people didn’t argue, they just slowly stopped talking. It often happens after a move, a new school or a new job. The phrase is neutral and a little sad. The song reminds us that sometimes a person is gone forever, so it is important not to lose touch with the people we love.',
        },
        ex: ['We lost touch after primary school, but I found her online last week.', 'I don’t want to lose touch with my old classmates.'],
        similar: ['to drift apart', 'to lose contact'],
        tip: {
          uk: 'Lose touch без артикля: не lose the touch. А lose touch with reality означає «відірватися від реальності», не плутайте.',
          ru: 'Lose touch без артикля: не lose the touch. А lose touch with reality значит «оторваться от реальности», не путайте.',
          en: 'No article: lose touch, not lose the touch. Lose touch with reality has a different meaning: stop understanding what is real.',
        },
      },
      {
        en: 'to go way back',
        m: { uk: 'давно знати одне одного', ru: 'давно знать друг друга', en: 'have known each other for a very long time' },
        story: {
          uk: 'Way тут підсилює слово back: «дуже далеко назад». We go way back означає, що дружба почалася дуже давно, можливо, ще в дитинстві. Вираз розмовний і теплий, часто з усмішкою. Пісня якраз про таку дружбу, де за плечима багато спільних пригод.',
          ru: 'Way здесь усиливает слово back: «очень далеко назад». We go way back значит, что дружба началась очень давно, может быть, ещё в детстве. Выражение разговорное и тёплое, часто с улыбкой. Песня как раз о такой дружбе, где за плечами много общих приключений.',
          en: 'Way here makes back stronger: very far back. We go way back means a friendship started a long time ago, maybe in childhood. The phrase is informal and warm, often said with a smile. The song is about exactly that kind of friendship, with lots of shared adventures behind it.',
        },
        ex: ['Max and I go way back, we met in kindergarten.', 'Our families go way back, our grandparents were neighbours.'],
        similar: ['to be old friends', 'to have known each other for ages'],
        tip: {
          uk: 'Підметом завжди є обидві людини: We go way back або Tom and I go way back. Не кажіть I go way back to Tom.',
          ru: 'Подлежащее всегда оба человека: We go way back или Tom and I go way back. Не говорите I go way back to Tom.',
          en: 'Both people are the subject: We go way back, Tom and I go way back.',
        },
      },
      {
        en: 'through thick and thin',
        m: { uk: 'і в горі, і в радості; попри все', ru: 'и в горе, и в радости; несмотря ни на что', en: 'in good times and bad times' },
        story: {
          uk: 'Вираз дуже старий: колись ішлося про густий (thick) ліс і рідкі (thin) зарості, крізь які треба пройти. Тепер він означає, що людина поруч у будь-яких ситуаціях. Так кажуть про найвідданіших друзів і родину. Справжня дружба з пісні якраз така: друзі пройшли разом і легкі, і важкі часи.',
          ru: 'Выражение очень старое: когда-то речь шла о густом (thick) лесе и редких (thin) зарослях, через которые нужно пройти. Теперь оно значит, что человек рядом в любых ситуациях. Так говорят о самых преданных друзьях и семье. Настоящая дружба из песни как раз такая: друзья прошли вместе и лёгкие, и тяжёлые времена.',
          en: 'The phrase is very old: it once meant going through thick forest and thin bushes. Now it means being there for someone in any situation. People say it about their most loyal friends and family. The friendship in the song is like that: the friends went through easy and hard times together.',
        },
        ex: ['My sister has been with me through thick and thin.', 'A real team sticks together through thick and thin.'],
        similar: ['no matter what', 'in good times and bad'],
        tip: {
          uk: 'Порядок слів фіксований: thick and thin, не thin and thick.',
          ru: 'Порядок слов фиксированный: thick and thin, не thin and thick.',
          en: 'The order is fixed: thick and thin, never thin and thick.',
        },
      },
      {
        en: 'to have someone’s back',
        m: { uk: 'прикривати когось, бути на чиємусь боці', ru: 'прикрывать кого-то, быть на чьей-то стороне', en: 'be ready to help and protect someone' },
        story: {
          uk: 'Уявіть, що ви стоїте спиною до спини з другом і він стежить за тим, що позаду вас. I’ve got your back означає «я тебе підтримаю, можеш на мене покластися». Вираз розмовний і дуже дружній, його часто чують у фільмах про команди й друзів. Серія фільмів, для якої записали пісню, якраз про друзів, які завжди мають одне одного за спиною.',
          ru: 'Представьте, что вы стоите спиной к спине с другом и он следит за тем, что позади вас. I’ve got your back значит «я тебя поддержу, можешь на меня положиться». Выражение разговорное и очень дружеское, его часто слышно в фильмах о командах и друзьях. Серия фильмов, для которой записали песню, как раз о друзьях, которые всегда прикрывают друг друга.',
          en: 'Imagine standing back to back with a friend who watches what is behind you. I’ve got your back means I will support you, you can count on me. The phrase is informal and very friendly, and you often hear it in films about teams and friends. The film series the song was written for is all about friends who always have each other’s back.',
        },
        ex: ['Don’t be nervous about the presentation, I’ve got your back.', 'Good teammates always have each other’s back.'],
        similar: ['to stand by someone', 'to be there for someone', 'to count on someone'],
        tip: {
          uk: 'Найчастіша форма: I’ve got your back. Не плутайте з behind your back, яке означає «за спиною, потай» і має негативний зміст.',
          ru: 'Самая частая форма: I’ve got your back. Не путайте с behind your back, что значит «за спиной, тайком» и имеет негативный смысл.',
          en: 'The most common form is I’ve got your back. Don’t confuse it with behind your back, which is negative.',
        },
      },
      {
        en: 'to pick up where you left off',
        m: { uk: 'продовжити з того місця, де зупинилися', ru: 'продолжить с того места, где остановились', en: 'continue as if no time has passed' },
        story: {
          uk: 'Буквально це про книжку чи гру: ти підхоплюєш її там, де залишив. Про людей так кажуть, коли друзі довго не бачилися, а при зустрічі одразу почуваються так, ніби розлучилися вчора. Вираз нейтральний і дуже теплий. Пісня закінчується надією на нову зустріч, і цей вираз добре передає саме таку віру.',
          ru: 'Буквально это о книге или игре: ты подхватываешь её там, где оставил. О людях так говорят, когда друзья долго не виделись, а при встрече сразу чувствуют себя так, будто расстались вчера. Выражение нейтральное и очень тёплое. Песня заканчивается надеждой на новую встречу, и это выражение хорошо передаёт именно такую веру.',
          en: 'Literally it is about a book or a game: you start again at the place where you stopped. About people, we say it when friends haven’t seen each other for a long time but feel as if they met yesterday. The phrase is neutral and very warm. The song ends with hope of meeting again, and this phrase captures that hope well.',
        },
        ex: ['We hadn’t met for two years, but we picked up right where we left off.', 'Let’s pick up where we left off yesterday: page 24.'],
        similar: ['to carry on', 'as if no time had passed'],
        tip: {
          uk: 'Left тут форма дієслова leave (залишати), а не слово «лівий». Left off означає «зупинилися».',
          ru: 'Left здесь форма глагола leave (оставлять), а не слово «левый». Left off значит «остановились».',
          en: 'Left here is the past of leave, not the opposite of right.',
        },
      },
      {
        en: 'to look back on',
        m: { uk: 'озиратися на минуле, згадувати', ru: 'оглядываться на прошлое, вспоминать', en: 'think about something in the past' },
        story: {
          uk: 'Look back буквально «подивитися назад», а з on це означає згадувати якийсь період життя. Часто так кажуть із теплотою: I look back on those years with a smile. Вираз нейтральний, підходить і для розмови, і для твору. Уся пісня побудована на тому, що друзі озираються на пройдений разом шлях.',
          ru: 'Look back буквально «посмотреть назад», а с on это значит вспоминать какой-то период жизни. Часто так говорят с теплотой: I look back on those years with a smile. Выражение нейтральное, подходит и для разговора, и для сочинения. Вся песня построена на том, что друзья оглядываются на пройденный вместе путь.',
          en: 'Look back literally means to turn your head and look behind you, and with on it means to remember a period of your life. People often say it warmly: I look back on those years with a smile. The phrase is neutral and works in conversation and in essays. The whole song is built on friends looking back on the road they travelled together.',
        },
        ex: ['I look back on my first year at school with a smile.', 'When you look back on this summer, what will you remember?'],
        similar: ['to remember', 'to think back to'],
        tip: {
          uk: 'Не плутайте look back on (згадувати) і look after (доглядати). Прийменник змінює все значення.',
          ru: 'Не путайте look back on (вспоминать) и look after (присматривать). Предлог меняет всё значение.',
          en: 'Don’t mix up look back on (remember) and look after (take care of).',
        },
      },
      {
        en: 'to say goodbye',
        m: { uk: 'прощатися', ru: 'прощаться', en: 'say words when someone leaves' },
        story: {
          uk: 'Goodbye походить від старої фрази God be with you, «нехай Бог буде з тобою», яка з часом скоротилася. Say goodbye to someone використовують і про звичайне прощання, і про прощання назавжди. Вираз нейтральний. Пісня і є прощанням, але дуже світлим: замість «прощавай» вона каже «до зустрічі».',
          ru: 'Goodbye происходит от старой фразы God be with you, «пусть Бог будет с тобой», которая со временем сократилась. Say goodbye to someone используют и об обычном прощании, и о прощании навсегда. Выражение нейтральное. Песня и есть прощание, но очень светлое: вместо «прощай» она говорит «до встречи».',
          en: 'Goodbye comes from the old phrase God be with you, which got shorter over time. Say goodbye to someone is used for an everyday goodbye and for a goodbye forever. The phrase is neutral. The song is itself a goodbye, but a hopeful one: instead of farewell, it says see you later.',
        },
        ex: ['We said goodbye to our teacher on the last day of school.', 'It’s hard to say goodbye to a city you love.'],
        similar: ['to bid farewell (formal)', 'bye', 'see you', 'take care'],
        tip: {
          uk: 'Say goodbye TO someone: обов’язково з to. У розмові частіше чують коротке Bye! або See you!, а Farewell звучить урочисто й книжно.',
          ru: 'Say goodbye TO someone: обязательно с to. В разговоре чаще слышно короткое Bye! или See you!, а Farewell звучит торжественно и книжно.',
          en: 'Use to: say goodbye to someone. In everyday talk Bye! and See you! are more common; Farewell sounds formal.',
        },
      },
      {
        en: 'to cherish',
        m: { uk: 'дорожити, берегти', ru: 'дорожить, беречь', en: 'love and protect something because it is special' },
        story: {
          uk: 'Cherish означає дуже дбайливо ставитися до людини, спогаду чи речі. Слово трохи урочисте, його часто чують у весільних обітницях і промовах. У розмові частіше кажуть value або treasure. Пісня закликає дорожити кожним моментом із друзями, поки вони поруч.',
          ru: 'Cherish значит очень бережно относиться к человеку, воспоминанию или вещи. Слово немного торжественное, его часто слышно в свадебных клятвах и речах. В разговоре чаще говорят value или treasure. Песня призывает дорожить каждым моментом с друзьями, пока они рядом.',
          en: 'Cherish means to care for a person, a memory or a thing very lovingly. The word is a little formal, and you often hear it in wedding vows and speeches. In everyday talk people more often say value or treasure. The song invites us to cherish every moment with friends while they are with us.',
        },
        ex: ['I cherish the letters my grandma sent me.', 'Cherish your friends, they are a real gift.'],
        similar: ['to treasure', 'to value', 'to hold dear'],
        tip: {
          uk: 'Cherish зазвичай про людей, спогади й почуття, а не про дрібні речі. Про улюблену чашку краще сказати I love this mug.',
          ru: 'Cherish обычно о людях, воспоминаниях и чувствах, а не о мелких вещах. О любимой чашке лучше сказать I love this mug.',
          en: 'Cherish is usually about people, memories and feelings, not everyday objects.',
        },
      },
    ],
    culture: [
      {
        uk: 'Пісню записали для фільму «Форсаж 7» (2015) на пам’ять про актора Пола Вокера, який загинув у 2013 році. Вона звучить у фіналі фільму.',
        ru: 'Песню записали для фильма «Форсаж 7» (2015) в память об актёре Поле Уокере, который погиб в 2013 году. Она звучит в финале фильма.',
        en: 'The song was recorded for Furious 7 (2015) in memory of the actor Paul Walker, who died in 2013. It plays at the end of the film.',
      },
      {
        uk: 'Приспів написав і заспівав Чарлі Пут. До цієї пісні його мало хто знав, а після неї він став відомим у всьому світі. See You Again 12 тижнів була першою в американському чарті Billboard Hot 100.',
        ru: 'Припев написал и спел Чарли Пут. До этой песни его мало кто знал, а после неё он стал известен во всём мире. See You Again 12 недель была первой в американском чарте Billboard Hot 100.',
        en: 'The chorus was written and sung by Charlie Puth. Few people knew him before this song, and after it he became famous worldwide. See You Again spent 12 weeks at number one on the US Billboard Hot 100.',
      },
      {
        uk: 'Головна ідея всієї серії «Форсаж» це «сім’я»: друзі, які стали рідними. В англійській слово family теж часто вживають про близьких друзів і команду: My teammates are my family.',
        ru: 'Главная идея всей серии «Форсаж» это «семья»: друзья, которые стали родными. В английском слово family тоже часто используют о близких друзьях и команде: My teammates are my family.',
        en: 'The main idea of the whole Fast & Furious series is family: friends who have become like relatives. In English, family is often used for close friends and teams too: My teammates are my family.',
      },
    ],
  },

  'memories': {
    intro: {
      uk: 'Спокійна пісня про те, як ми згадуємо людей, яких уже немає поруч. Вона не про сльози, а про вдячність: за спільні моменти, сміх і тепло. В англійській є багато гарних виразів про пам’ять і спогади, і їх приємно знати: щоб розповісти про дитинство, про бабусю чи про улюблене літо. Тут ви знайдете вирази і серйозні, і легкі, на кожен день. Усі приклади наші власні.',
      ru: 'Спокойная песня о том, как мы вспоминаем людей, которых уже нет рядом. Она не о слезах, а о благодарности: за общие моменты, смех и тепло. В английском много красивых выражений о памяти и воспоминаниях, и их приятно знать: чтобы рассказать о детстве, о бабушке или о любимом лете. Здесь вы найдёте выражения и серьёзные, и лёгкие, на каждый день. Все примеры наши собственные.',
      en: 'A calm song about how we remember people who are no longer with us. It is not about tears but about gratitude: for shared moments, laughter and warmth. English has many lovely expressions about memory and remembering, and they are nice to know when you talk about your childhood, your grandma or your favourite summer. Here you will find serious and light expressions for every day. All the examples are our own.',
    },
    phrases: [
      {
        en: 'a trip down memory lane',
        m: { uk: 'подорож у спогади, ностальгія', ru: 'путешествие в воспоминания, ностальгия', en: 'a time when you remember pleasant things from the past' },
        story: {
          uk: 'Memory Lane це уявна «вулиця спогадів», якою можна прогулятися. Так кажуть, коли переглядають старі фото, відвідують рідну школу чи слухають пісні дитинства. Вираз теплий і розмовний. Пісня Memories сама по собі як маленька прогулянка цією вулицею.',
          ru: 'Memory Lane это воображаемая «улица воспоминаний», по которой можно прогуляться. Так говорят, когда пересматривают старые фото, посещают родную школу или слушают песни детства. Выражение тёплое и разговорное. Песня Memories сама по себе как маленькая прогулка по этой улице.',
          en: 'Memory Lane is an imaginary street of memories that you can walk down. People say it when they look at old photos, visit their old school or listen to songs from their childhood. The phrase is warm and informal. The song Memories is itself like a short walk down that street.',
        },
        ex: ['Looking at our baby photos was a real trip down memory lane.', 'Grandpa took us on a trip down memory lane with stories about his village.'],
        similar: ['to walk down memory lane', 'nostalgia'],
        tip: {
          uk: 'Можна сказати і to go / take a trip down memory lane, і to walk down memory lane. Memory lane пишуть з малої літери.',
          ru: 'Можно сказать и to go / take a trip down memory lane, и to walk down memory lane. Memory lane пишут со строчной буквы.',
          en: 'You can take a trip down or walk down memory lane. It is written in lower case.',
        },
      },
      {
        en: 'the good old days',
        m: { uk: 'старі добрі часи', ru: 'старые добрые времена', en: 'a time in the past that seems better than now' },
        story: {
          uk: 'Вираз майже однаковий в українській, російській та англійській. Так кажуть про минуле, яке згадується з любов’ю, навіть якщо насправді все було не так ідеально. Іноді його вживають з легкою іронією. Пісня Memories теж оглядається на минуле з теплом і вдячністю.',
          ru: 'Выражение почти одинаковое в украинском, русском и английском. Так говорят о прошлом, которое вспоминается с любовью, даже если на самом деле всё было не так идеально. Иногда его используют с лёгкой иронией. Песня Memories тоже оглядывается на прошлое с теплом и благодарностью.',
          en: 'This phrase is almost the same in Ukrainian, Russian and English. People use it about a past they remember with love, even if it wasn’t really perfect. Sometimes it is said with a little irony. The song Memories also looks back at the past with warmth and gratitude.',
        },
        ex: ['Dad loves talking about the good old days when he played football every evening.', 'Remember the good old days when homework took ten minutes?'],
        similar: ['back in the day', 'once upon a time'],
        tip: {
          uk: 'Завжди з артиклем the: the good old days. Дуже схожий розмовний вираз: back in the day (колись давно).',
          ru: 'Всегда с артиклем the: the good old days. Очень похожее разговорное выражение: back in the day (когда-то давно).',
          en: 'Always with the: the good old days. A similar informal phrase is back in the day.',
        },
      },
      {
        en: 'to ring a bell',
        m: { uk: 'звучить знайомо, щось нагадує', ru: 'звучит знакомо, что-то напоминает', en: 'seem familiar' },
        story: {
          uk: 'Уявіть, що в голові тихо дзвонить дзвіночок: ти щось пригадуєш, але не до кінця. Так кажуть про ім’я, назву чи мелодію, які здаються знайомими. Вираз розмовний і дуже частий. До речі, мелодія пісні Memories багатьом «дзвонить у дзвіночок», бо вона нагадує відомий класичний твір.',
          ru: 'Представьте, что в голове тихо звенит колокольчик: ты что-то вспоминаешь, но не до конца. Так говорят об имени, названии или мелодии, которые кажутся знакомыми. Выражение разговорное и очень частое. Кстати, мелодия песни Memories многим «звонит в колокольчик», потому что она напоминает известное классическое произведение.',
          en: 'Imagine a little bell ringing in your head: you almost remember something, but not completely. People say it about a name, a title or a tune that seems familiar. The phrase is informal and very common. By the way, the melody of Memories rings a bell for many people, because it sounds like a famous piece of classical music.',
        },
        ex: ['Her name rings a bell. Was she in our class?', 'Does this song ring a bell? We heard it on holiday.'],
        similar: ['to sound familiar', 'to remind someone of something'],
        tip: {
          uk: 'Часто вживають у запереченні: It doesn’t ring a bell (не пригадую). Підмет тут річ, а не людина: The name rings a bell, не I ring a bell.',
          ru: 'Часто используют в отрицании: It doesn’t ring a bell (не припоминаю). Подлежащее здесь вещь, а не человек: The name rings a bell, не I ring a bell.',
          en: 'Often used in the negative: It doesn’t ring a bell. The subject is the thing, not the person: The name rings a bell.',
        },
      },
      {
        en: 'to come to mind',
        m: { uk: 'спадати на думку', ru: 'приходить в голову', en: 'appear in your thoughts' },
        story: {
          uk: 'Буквально «прийти в розум»: думка чи спогад з’являється сам собою. Вираз нейтральний, його вживають і в розмові, і в есе. Дуже корисний, коли треба навести приклад: The first thing that comes to mind is… Пісня якраз про те, як образи дорогих людей приходять на думку в найнесподіваніші моменти.',
          ru: 'Буквально «прийти в разум»: мысль или воспоминание появляется само. Выражение нейтральное, его используют и в разговоре, и в эссе. Очень полезно, когда нужно привести пример: The first thing that comes to mind is… Песня как раз о том, как образы дорогих людей приходят на ум в самые неожиданные моменты.',
          en: 'Literally a thought or memory comes into your mind by itself. The phrase is neutral and works in conversation and in essays. It is very useful when you need an example: The first thing that comes to mind is… The song is about how dear people come to mind at the most unexpected moments.',
        },
        ex: ['When I think of summer, the sea comes to mind.', 'What comes to mind when you hear the word home?'],
        similar: ['to spring to mind', 'to think of'],
        tip: {
          uk: 'Підмет тут думка або образ, а не людина: The answer came to mind. Не кажіть I came to mind.',
          ru: 'Подлежащее здесь мысль или образ, а не человек: The answer came to mind. Не говорите I came to mind.',
          en: 'The subject is the idea, not the person: The answer came to mind.',
        },
      },
      {
        en: 'to keep someone’s memory alive',
        m: { uk: 'зберігати пам’ять про когось', ru: 'хранить память о ком-то', en: 'make sure people continue to remember someone' },
        story: {
          uk: 'Вираз означає робити щось, щоб людину пам’ятали: розповідати про неї, зберігати її речі, продовжувати її справу. Він серйозний і теплий, часто звучить у промовах і статтях. Пісня Memories сама стала способом зберегти пам’ять про близького друга гурту. Ось чому вона звучить так ніжно.',
          ru: 'Выражение значит делать что-то, чтобы человека помнили: рассказывать о нём, хранить его вещи, продолжать его дело. Оно серьёзное и тёплое, часто звучит в речах и статьях. Песня Memories сама стала способом сохранить память о близком друге группы. Вот почему она звучит так нежно.',
          en: 'The phrase means doing something so that a person is remembered: telling stories about them, keeping their things, continuing their work. It is serious and warm, and often heard in speeches and articles. The song Memories itself became a way to keep the memory of the band’s close friend alive. That is why it sounds so gentle.',
        },
        ex: ['We keep Grandpa’s memory alive by cooking his favourite soup every Sunday.', 'The town keeps the writer’s memory alive with a small museum.'],
        similar: ['to honour someone’s memory', 'in memory of'],
        tip: {
          uk: 'Alive стоїть після іменника: keep his memory alive, не keep alive his memory.',
          ru: 'Alive стоит после существительного: keep his memory alive, не keep alive his memory.',
          en: 'Alive goes after the noun: keep his memory alive.',
        },
      },
      {
        en: 'to remember someone fondly',
        m: { uk: 'згадувати когось з теплотою', ru: 'вспоминать кого-то с теплотой', en: 'remember someone with love' },
        story: {
          uk: 'Fondly походить від fond, тобто «люблячий, ніжний». Remember fondly означає згадувати людину чи час із любов’ю й усмішкою. Вираз трохи формальний, його часто пишуть у листах і промовах. Саме так пісня говорить про тих, кого вже немає: не з гіркотою, а з теплом.',
          ru: 'Fondly происходит от fond, то есть «любящий, нежный». Remember fondly значит вспоминать человека или время с любовью и улыбкой. Выражение немного формальное, его часто пишут в письмах и речах. Именно так песня говорит о тех, кого уже нет: не с горечью, а с теплом.',
          en: 'Fondly comes from fond, which means loving or tender. Remember fondly means to remember a person or a time with love and a smile. It is a little formal, and you often see it in letters and speeches. This is how the song talks about people who are gone: not bitterly, but warmly.',
        },
        ex: ['I remember my first teacher fondly.', 'Everyone in the village remembers her fondly.'],
        similar: ['to have fond memories of', 'to think warmly of'],
        tip: {
          uk: 'Корисна пара: to be fond of something означає «любити щось»: I’m fond of old films.',
          ru: 'Полезная пара: to be fond of something значит «любить что-то»: I’m fond of old films.',
          en: 'A useful partner phrase: to be fond of something means to like it a lot: I’m fond of old films.',
        },
      },
      {
        en: 'it feels like only yesterday',
        m: { uk: 'ніби це було тільки вчора', ru: 'будто это было только вчера', en: 'it happened long ago, but it seems very recent' },
        story: {
          uk: 'Цю фразу кажуть, коли дивуються, як швидко минув час. Наприклад, батьки на випускному дитини або друзі на зустрічі через десять років. Вона емоційна і трохи ностальгічна. Пісня Memories передає саме це відчуття: спогади такі живі, ніби все було вчора.',
          ru: 'Эту фразу говорят, когда удивляются, как быстро прошло время. Например, родители на выпускном ребёнка или друзья на встрече через десять лет. Она эмоциональная и немного ностальгическая. Песня Memories передаёт именно это чувство: воспоминания такие живые, будто всё было вчера.',
          en: 'People say this when they are surprised how fast time has passed. For example, parents at their child’s graduation or friends meeting after ten years. It is emotional and a little nostalgic. The song Memories gives exactly this feeling: the memories are so alive that it all seems like yesterday.',
        },
        ex: ['You’re starting university? It feels like only yesterday you learned to walk!', 'Our trip to the mountains feels like only yesterday.'],
        similar: ['time flies', 'where did the time go?'],
        tip: {
          uk: 'Можна сказати It seems like only yesterday або коротше It feels like yesterday. Після like тут ціле речення: It feels like yesterday that we met.',
          ru: 'Можно сказать It seems like only yesterday или короче It feels like yesterday. После like здесь целое предложение: It feels like yesterday that we met.',
          en: 'You can also say It seems like only yesterday or simply It feels like yesterday.',
        },
      },
      {
        en: 'a keepsake',
        m: { uk: 'річ на згадку, сувенір', ru: 'вещь на память, сувенир', en: 'a small thing you keep to remember someone or something' },
        story: {
          uk: 'Keepsake складається з keep (зберігати) і sake (заради): річ, яку зберігають заради пам’яті. Це може бути листівка, фото, квиток з концерту чи бабусина брошка. Слово нейтральне і тепле. Пісні теж можуть бути keepsakes: вони зберігають пам’ять про людей і моменти.',
          ru: 'Keepsake состоит из keep (хранить) и sake (ради): вещь, которую хранят ради памяти. Это может быть открытка, фото, билет с концерта или бабушкина брошь. Слово нейтральное и тёплое. Песни тоже могут быть keepsakes: они хранят память о людях и моментах.',
          en: 'Keepsake comes from keep and sake: a thing you keep for the sake of a memory. It can be a postcard, a photo, a concert ticket or your grandma’s brooch. The word is neutral and warm. Songs can be keepsakes too: they keep the memory of people and moments.',
        },
        ex: ['I kept the ticket from my first concert as a keepsake.', 'Grandma gave me her old ring as a keepsake.'],
        similar: ['a souvenir', 'a memento'],
        tip: {
          uk: 'Souvenir частіше про речі з подорожей, а keepsake про речі, пов’язані з людьми й особливими подіями.',
          ru: 'Souvenir чаще о вещах из путешествий, а keepsake о вещах, связанных с людьми и особыми событиями.',
          en: 'A souvenir is usually from a trip; a keepsake is linked to a person or a special moment.',
        },
      },
      {
        en: 'to treasure',
        m: { uk: 'дорожити, берегти як скарб', ru: 'дорожить, беречь как сокровище', en: 'value something very much' },
        story: {
          uk: 'Treasure як іменник означає «скарб», а як дієслово «берегти щось, як скарб». Так кажуть про спогади, подарунки й час із близькими. Слово тепле і трохи поетичне, але звичайне в розмові. Пісня нагадує: найбільший скарб це спогади про людей, яких ми любимо.',
          ru: 'Treasure как существительное значит «сокровище», а как глагол «беречь что-то, как сокровище». Так говорят о воспоминаниях, подарках и времени с близкими. Слово тёплое и немного поэтичное, но обычное в разговоре. Песня напоминает: самое большое сокровище это воспоминания о людях, которых мы любим.',
          en: 'As a noun, treasure means gold and jewels, and as a verb it means to keep something like a treasure. People say it about memories, gifts and time with loved ones. The word is warm and a little poetic, but common in conversation. The song reminds us that our greatest treasure is our memories of the people we love.',
        },
        ex: ['I treasure every summer I spent at my grandparents’ house.', 'She treasures the drawing her son made for her.'],
        similar: ['to cherish', 'to value', 'to hold dear'],
        tip: {
          uk: 'Одне слово, дві частини мови: a treasure (скарб) і to treasure (дорожити). Так в англійській буває дуже часто: a dream / to dream, a hope / to hope.',
          ru: 'Одно слово, две части речи: a treasure (сокровище) и to treasure (дорожить). Так в английском бывает очень часто: a dream / to dream, a hope / to hope.',
          en: 'One word, two parts of speech: a treasure and to treasure. English does this a lot: a dream / to dream, a hope / to hope.',
        },
      },
      {
        en: 'to be on someone’s mind',
        m: { uk: 'не йти з думки', ru: 'не выходить из головы', en: 'be in someone’s thoughts a lot' },
        story: {
          uk: 'Коли хтось або щось on your mind, ти постійно про це думаєш. Так кажуть і про людей, і про турботи: What’s on your mind? означає «Про що ти думаєш? Що тебе турбує?». Вираз нейтральний і дуже частий. Люди, яким присвячена пісня, явно не йдуть з думки її авторам.',
          ru: 'Когда кто-то или что-то on your mind, ты постоянно об этом думаешь. Так говорят и о людях, и о заботах: What’s on your mind? значит «О чём ты думаешь? Что тебя беспокоит?». Выражение нейтральное и очень частое. Люди, которым посвящена песня, явно не выходят из головы её авторов.',
          en: 'When someone or something is on your mind, you think about it all the time. People say it about people and about worries: What’s on your mind? means What are you thinking about? What is worrying you? The phrase is neutral and very common. The people the song is about are clearly always on the songwriters’ minds.',
        },
        ex: ['You’ve been on my mind all day. How are you?', 'You look quiet. What’s on your mind?'],
        similar: ['to think about someone', 'to be in someone’s thoughts'],
        tip: {
          uk: 'Не плутайте on my mind (думаю про це) і in my mind (в уяві, подумки): In my mind, I was already on holiday.',
          ru: 'Не путайте on my mind (думаю об этом) и in my mind (в воображении, мысленно): In my mind, I was already on holiday.',
          en: 'Don’t mix up on my mind (thinking about it) and in my mind (in my imagination).',
        },
      },
    ],
    culture: [
      {
        uk: 'Мелодія пісні побудована на «Каноні ре мажор» німецького композитора Йоганна Пахельбеля, який жив приблизно 300 років тому. Цей твір дуже часто грають на весіллях.',
        ru: 'Мелодия песни построена на «Каноне ре мажор» немецкого композитора Иоганна Пахельбеля, который жил примерно 300 лет назад. Это произведение очень часто играют на свадьбах.',
        en: 'The melody is based on the Canon in D by the German composer Johann Pachelbel, who lived about 300 years ago. This piece is very often played at weddings.',
      },
      {
        uk: 'Адам Левін присвятив пісню менеджеру гурту й другові Джордану Фельдштейну, який помер у 2017 році. Пізніше Maroon 5 назвали на його честь альбом «Jordi».',
        ru: 'Адам Левин посвятил песню менеджеру группы и другу Джордану Фельдштейну, который умер в 2017 году. Позже Maroon 5 назвали в его честь альбом «Jordi».',
        en: 'Adam Levine dedicated the song to the band’s manager and friend Jordan Feldstein, who died in 2017. Later Maroon 5 named the album Jordi after him.',
      },
      {
        uk: 'Maroon 5 з Лос-Анджелеса (штат Каліфорнія). Соліст Адам Левін багато сезонів був наставником у телешоу The Voice в США, американській версії шоу «Голос».',
        ru: 'Maroon 5 из Лос-Анджелеса (штат Калифорния). Солист Адам Левин много сезонов был наставником в телешоу The Voice в США, американской версии шоу «Голос».',
        en: 'Maroon 5 are from Los Angeles, California. Singer Adam Levine was a coach on the US TV show The Voice for many seasons.',
      },
    ],
  },
};
