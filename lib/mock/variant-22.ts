import type { MockVariant } from './types';

// Пробний НМТ №22 (Murly). Рівень реального НМТ, частина оголошень із фото (photos.ts).
export const VARIANT_22: MockVariant = {
  "id": "22",
  "title": "Пробний НМТ №22",
  "level": "як НМТ",
  "tasks": [
    {
      "kind": "ads",
      "stem": "This advertisement is for people who want to ______.",
      "options": [
        "take part in a scientific study",
        "buy something without knowing exactly what it is",
        "learn to repair furniture",
        "travel with only hand luggage",
        "taste food from different countries",
        "stop being afraid of flying",
        "hear stories told aloud",
        "grow vegetables at home"
      ],
      "items": [
        {
          "poster": {
            "theme": "warm",
            "brand": "CLAIM HALL AUCTIONS",
            "title": "What’s inside? Nobody knows!",
            "body": "Every year hundreds of travellers never come back for their bags. We sell them locked, just as they were found. Yours may hold old postcards, a silver ring or twelve pairs of socks.",
            "footer": "First Sunday of the month · from £15",
            "icons": [
              "d-spark",
              "d-money",
              "d-smile",
              "d-heart"
            ],
            "bg": "#F1E3CC",
            "accent": "#6B2D1A"
          },
          "answer": 1,
          "why": "We sell them locked (продаємо їх замкненими), nobody knows (ніхто не знає): людина купує валізу, не знаючи, що всередині, B. Пастка D: валізи тут не поради для мандрівників, а товар.",
          "hint": "Що саме продають і чому в заголовку знак питання?"
        },
        {
          "poster": {
            "theme": "event",
            "brand": "FIRESIDE EVENINGS",
            "title": "No screens. Just a voice.",
            "body": "Find a cushion, close your eyes and let our narrators carry you to pirate islands and frozen kingdoms. No books in your hands, nothing to remember, only the crackle of the fire.",
            "footer": "Fridays 20:00 · Old Mill Hall",
            "icons": [
              "e-speak",
              "e-flame",
              "e-book",
              "d-heart"
            ],
            "bg": "#FFE3C7",
            "accent": "#7A2E0E"
          },
          "answer": 6,
          "why": "Just a voice (лише голос), our narrators (наші оповідачі), close your eyes (заплющ очі): тут слухають історії, які розповідають уголос, G. Пастка D: острови й королівства уявні, їхати нікуди не треба.",
          "hint": "Що роблять гості із заплющеними очима?"
        },
        {
          "poster": {
            "theme": "block",
            "brand": "UNIVERSITY SLEEP LAB",
            "title": "Get paid to dream",
            "body": "We are looking for healthy adults aged 18 to 40 to spend three nights in our quiet rooms. Small sensors will record your heartbeat while you rest. Your results stay confidential.",
            "footer": "£120 for three nights · ask for Dr Hale",
            "icons": [
              "c-cat-sleep",
              "d-clock",
              "e-cap",
              "d-heart"
            ],
            "bg": "#D9E2F3",
            "accent": "#26355D"
          },
          "answer": 0,
          "why": "Looking for healthy adults (шукаємо здорових дорослих), sensors will record your heartbeat (датчики записуватимуть серцебиття), your results (твої результати): університет проводить дослідження, A.",
          "hint": "Хто дав оголошення і навіщо їм датчики?"
        },
        {
          "poster": {
            "theme": "notice",
            "brand": "CLEAR SKIES COURSE",
            "title": "White knuckles at take-off?",
            "body": "You are not the only one. Spend a day with a pilot and a psychologist, find out what those strange noises mean and finish with a short trip above the coast, holding a hand if you need one.",
            "footer": "Next course: 12 May · airport hotel",
            "icons": [
              "d-rocket",
              "d-chat",
              "d-heart",
              "d-smile"
            ],
            "bg": "#E7F1F5",
            "accent": "#1D5C73"
          },
          "answer": 5,
          "why": "White knuckles (побілілі від напруги пальці), pilot and a psychologist (пілот і психолог): курс для тих, хто боїться літати, F. Пастка D: про багаж нічого не сказано.",
          "hint": "Чому на зльоті біліють пальці і навіщо на курсі психолог?"
        },
        {
          "poster": {
            "theme": "fun",
            "brand": "HARBOUR STREET SUNDAY",
            "title": "Around the world in twenty plates",
            "body": "Georgian dumplings, Mexican tacos, Korean pancakes: twenty kitchens, one street, tiny portions so that you can try them all. Come hungry and wear something stretchy!",
            "footer": "11:00-18:00 · free entry",
            "icons": [
              "d-smile",
              "e-globe",
              "d-heart",
              "d-spark"
            ],
            "bg": "#FFE9A8",
            "accent": "#A3271B"
          },
          "answer": 4,
          "why": "Dumplings, tacos, pancakes (вареники, тако, млинці), tiny portions so that you can try them all (маленькі порції, щоб скуштувати все): їжа різних країн, E. Around the world тут образ, подорожувати не треба (не D).",
          "hint": "Чому порції маленькі, а прийти радять голодними?"
        }
      ]
    },
    {
      "kind": "reading",
      "title": "The Song That Saved the Whales",
      "paragraphs": [
        "In the 1960s, few people thought of whales as singers. They were hunted in every ocean, and several species were close to disappearing. Then an American biologist, Roger Payne, listened to some unusual recordings. They had been made by a navy engineer who was working with underwater microphones near Bermuda. What Payne heard, he said later, changed his life.",
        "The sounds came from humpback whales, and they were not random noise. Payne and his colleague Scott McVay discovered that the animals repeated the same long patterns again and again, just as a musician repeats a melody. One song could last up to half an hour, and a whale might go on singing it for many hours with hardly a break.",
        "In 1970 the recordings were released as a record, and it became an unexpected hit. People who had never seen the ocean sat in their living rooms and listened to voices from the deep. Musicians used the sounds in their concerts, and a few years later a fragment was even sent into space on the Voyager probes. It is hard to stay indifferent to someone who sings to you.",
        "The timing could not have been better. The young environmental movement needed a symbol, and the whales had just found their voice. The slogan “Save the Whales” appeared on T-shirts and posters. In 1982 the International Whaling Commission agreed to stop commercial whaling, and the ban came into force a few years later. Since then, many humpback populations have recovered.",
        "Scientists have kept listening, and the more they learn, the stranger the story becomes. Only males sing. All the males in one area share the same song, but it slowly changes from year to year. Researchers in the South Pacific even noticed that new songs travel from the coast of Australia to the islands in the east, rather like a hit that conquers one country after another.",
        "And yet nobody knows for certain why whales sing. They may want to attract females, to warn their rivals or to find out who is nearby. Perhaps it is a little of everything. Payne himself was never disappointed by the mystery. We do not have to understand a song completely, he believed, to want the singer to stay alive."
      ],
      "items": [
        {
          "q": "According to PARAGRAPH 1, the first recordings were made ______.",
          "options": [
            "by Roger Payne during a trip to Bermuda",
            "by a person who was not studying whales",
            "in order to protect whales from hunters",
            "by musicians looking for new sounds"
          ],
          "answer": 1,
          "why": "Записи зробив a navy engineer who was working with underwater microphones (інженер флоту, який працював із підводними мікрофонами), тобто він не вивчав китів, B. Пейн лише послухав їх, тому A хибне.",
          "hint": "Ким був чоловік, що зробив записи, і над чим він працював?"
        },
        {
          "q": "What did the two scientists find out in PARAGRAPH 2?",
          "options": [
            "Whales can copy human music.",
            "Whales sing only for half an hour a day.",
            "The sounds of humpbacks follow a pattern.",
            "Each sound is made only once."
          ],
          "answer": 2,
          "why": "The animals repeated the same long patterns again and again (тварини знову й знову повторювали ті самі довгі візерунки звуків), C. Пастка B: півгодини триває одна пісня, а співати кит може багато годин.",
          "hint": "З чим автор порівнює повторення звуків?"
        },
        {
          "q": "The sentence “It is hard to stay indifferent to someone who sings to you” in PARAGRAPH 3 explains why ______.",
          "options": [
            "people began to care about whales",
            "musicians stopped giving concerts",
            "the record was difficult to listen to",
            "the probes were sent into space"
          ],
          "answer": 0,
          "why": "Stay indifferent означає «лишатися байдужим». Важко бути байдужим до того, хто тобі співає, тому люди почали перейматися долею китів, A. Далі в тексті саме про рух за їхній захист.",
          "hint": "Що означає indifferent? Що змінилося в ставленні людей?"
        },
        {
          "q": "Which of the following is NOT TRUE according to PARAGRAPH 5?",
          "options": [
            "Female humpbacks do not sing.",
            "Males in the same area sing the same song.",
            "A song stays the same for the whole life of a whale.",
            "New songs can spread from one group to another."
          ],
          "answer": 2,
          "why": "У тексті it slowly changes from year to year (пісня поволі змінюється з року в рік), тож C неправда. Решта є в абзаці: only males sing, share the same song, new songs travel.",
          "hint": "Питання з NOT TRUE: знайди, що відбувається з піснею щороку."
        },
        {
          "q": "What does PARAGRAPH 6 say about Roger Payne?",
          "options": [
            "He finally discovered why whales sing.",
            "He was sad that the question had no answer.",
            "He thought that only females could understand the songs.",
            "He believed whales deserve protection even if we don’t fully understand them."
          ],
          "answer": 3,
          "why": "We do not have to understand a song completely to want the singer to stay alive (не треба повністю розуміти пісню, щоб хотіти, аби співак жив), D. B хибне: he was never disappointed by the mystery (загадка його не засмучувала).",
          "hint": "Перечитай останнє речення: чого Пейн хотів для «співака»?"
        }
      ]
    },
    {
      "kind": "people",
      "title": "Unusual Homes",
      "stem": "This person ______.",
      "options": [
        "built their home with their own hands",
        "moves their home from place to place",
        "shares their home with strangers",
        "regrets their choice",
        "lives in a building that had another purpose",
        "moved because of an animal",
        "pays nothing for their home",
        "lives far from any other people"
      ],
      "items": [
        {
          "name": "Clara, 33",
          "text": "Clara’s bedroom used to be a control room, and her kitchen window looks out over rusty rails where goods trains once stopped. The railway closed the line in the eighties, and for thirty years only pigeons lived here. An architect turned the place into three flats, and Clara bought the smallest. Visitors always ask about the huge clock in her living room. It still works, she says, but it is never on time.",
          "answer": 4,
          "why": "Used to be a control room (колись була диспетчерська), goods trains once stopped (колись зупинялися товарні поїзди): вона живе в колишній залізничній станції, E. Пастка A: перебудував усе архітектор, а не вона.",
          "hint": "Чим було це місце, поки ходили поїзди?"
        },
        {
          "name": "Tom, 41",
          "text": "Tom’s address changes every two weeks. His narrow boat is seventeen metres long and has a stove, a bookshelf and a very proud cat on the roof. The rules of the canal do not let him stay anywhere for longer than fourteen days, so he starts the engine and looks for a new view. Friends joke that they need a detective to visit him. He bought the boat from an old sailor and has not changed a thing.",
          "answer": 1,
          "why": "Address changes every two weeks (адреса змінюється що два тижні), starts the engine (заводить двигун): він пересуває свій дім-човен з місця на місце, B. Пастка A: човен він купив, а не збудував.",
          "hint": "Чому друзям потрібен «детектив», щоб прийти в гості?"
        },
        {
          "name": "Mei, 26",
          "text": "When Mei got her first job in the capital, she could not afford a flat, so she took a room in a big old house with nine people she had never met. There is one kitchen, one garden and a long table where somebody is always cooking. On Sundays they decide together who cleans what. A year later she earns enough to live alone, but whenever she looks at quiet little flats, she closes the page.",
          "answer": 2,
          "why": "Nine people she had never met (дев’ятеро людей, яких вона ніколи не бачила), one kitchen (одна кухня): вона ділить дім із незнайомцями, C. Пастка D: вона не шкодує, бо не хоче переїжджати, хоч уже й може.",
          "hint": "З ким Мей живе під одним дахом і чи хоче вона з’їхати?"
        },
        {
          "name": "Henrik, 52",
          "text": "Henrik was a postman who had never held a hammer. After he retired early, he watched hundreds of videos, bought a piece of land behind the village and spent four summers there with wood, straw and clay. The walls are not perfectly straight, and he is proud of it. His neighbours, who had laughed at first, now bring him pies and ask for advice about their own roofs.",
          "answer": 0,
          "why": "Spent four summers there with wood, straw and clay (чотири літа працював там із деревом, соломою й глиною): він збудував дім власними руками, A. Пастка H: у нього є сусіди, neighbours bring him pies.",
          "hint": "Що Генрік робив чотири літа із соломою й глиною?"
        },
        {
          "name": "Ingrid, 38",
          "text": "On a clear day Ingrid can see three countries from her window, but not a single roof. She looks after a weather station on top of a mountain and lives on the ground floor. The nearest shop is a four-hour walk away, and in winter supplies arrive once a month. She rents the rooms from the institute, and visitors are rare. “People ask if I feel lonely,” she says. “I feel lonely in big cities.”",
          "answer": 7,
          "why": "Not a single roof (жодного даху навколо), the nearest shop is a four-hour walk away (до найближчої крамниці чотири години пішки): вона живе далеко від інших людей, H. Пастка G: вона rents the rooms, тобто платить.",
          "hint": "Скільки дахів Інгрід бачить з вікна і скільки йти до крамниці?"
        },
        {
          "name": "Paul, 29",
          "text": "Paul had a modern flat on the ninth floor with a view of the river. Then he found Bruno, a huge, clumsy and frightened dog, at a bus stop. Bruno was terrified of the lift and too old for the stairs. After two weeks of carrying forty kilos up and down, Paul started looking for something on the ground floor. Now they have a tiny house with a garden and a view of a fence, and both of them seem delighted.",
          "answer": 5,
          "why": "Bruno was terrified of the lift (Бруно панічно боявся ліфта) і був застарий для сходів, тож Пол переїхав на перший поверх: причина переїзду собака, F. Пастка D: both seem delighted (обидва задоволені), він не шкодує.",
          "hint": "Кому не підходив дев’ятий поверх?"
        }
      ]
    },
    {
      "kind": "gapped",
      "title": "The Story of the Umbrella",
      "text": "The word “umbrella” comes from the Latin for “shade”, {0}. In ancient Egypt and China, umbrellas protected important people from the sun, not from the rain. The bigger the umbrella, the more powerful its owner was.\n\nIt was probably the Chinese {1}. They covered the paper with wax and oil, and the water simply ran off.\n\nIn Europe, for a long time, umbrellas were considered an accessory for women. In the middle of the eighteenth century a traveller called Jonas Hanway began to carry one through the streets of London, {2}. Coach drivers were especially unfriendly, {3}. Hanway paid no attention, and by the time of his death many other gentlemen had followed his example.\n\nThe early umbrellas were heavy, {4}. In 1852 Samuel Fox replaced this material with light steel, and umbrellas became much easier to carry.\n\nToday millions of umbrellas are produced every year, and thousands of them are left behind on buses and trains. Perhaps this is the price of an object {5}.",
      "options": [
        "who first made them waterproof",
        "because their ribs were made of whalebone or wood",
        "and this tells us about its first job",
        "that we remember only when it rains",
        "although nobody had ever seen one before",
        "since people usually hired a coach when it was raining",
        "although people laughed at him",
        "so that it could be used at night"
      ],
      "items": [
        {
          "answer": 2,
          "why": "Слово походить від «тінь», and this tells us about its first job (і це розповідає про його перше призначення), C. Далі пояснення: захищали від сонця, а не від дощу.",
          "hint": "Що назва «тінь» розповідає про перші парасольки?"
        },
        {
          "answer": 0,
          "why": "It was the Chinese who first made them waterproof (саме китайці першими зробили їх непромокальними), A. Далі про віск та олію, по яких стікала вода. Після it was + люди потрібне who.",
          "hint": "Навіщо папір покривали воском та олією?"
        },
        {
          "answer": 6,
          "why": "Він ходив із парасолькою, although people laughed at him (хоча люди з нього сміялися), G. Парасолька вважалася жіночою річчю. Варіант E хибний: парасольки в Європі вже знали.",
          "hint": "Як перехожі реагували на чоловіка з «жіночою» річчю?"
        },
        {
          "answer": 5,
          "why": "Візники були неприязні, since people usually hired a coach when it was raining (бо в дощ люди зазвичай наймали карету), F. Парасолька забирала в них клієнтів.",
          "hint": "Що втрачали візники, якщо в людей з’являлися парасольки?"
        },
        {
          "answer": 1,
          "why": "Важкі, because their ribs were made of whalebone or wood (бо спиці робили з китового вуса або дерева), B. Далі this material (цей матеріал) замінили на сталь.",
          "hint": "Наступне речення каже this material. Про який матеріал мова?"
        },
        {
          "answer": 3,
          "why": "An object that we remember only when it rains (річ, про яку ми згадуємо лише в дощ), D. Тому парасольки й забувають в автобусах.",
          "hint": "Чому ми так часто забуваємо парасольку в автобусі?"
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "lexis",
      "title": "First Day at a New School",
      "text": "Starting at a new school can be scary, even if you are usually a confident person. Everyone seems to know each other, and you do not even know where the canteen is. The good news is that this feeling does not {0} for ever. Most students say that after a month they feel at home.\n\nHow can you make things easier? Do not wait for others to come up to you: {1} yourself first. A simple question about the timetable is enough to {2} a conversation. Joining a club or a team is another good idea, because it is easier to make friends when you have something in {3}.\n\nAnd do not try to be a different person just to impress people. Sooner or later they will {4} out who you really are, and that is the person they are going to like.",
      "items": [
        {
          "options": [
            "last",
            "keep",
            "stay",
            "continue on"
          ],
          "answer": 0,
          "why": "Last означає «тривати»: this feeling does not last for ever (це відчуття не триває вічно). Keep потребує додатка або -ing, stay означає «залишатися десь».",
          "hint": "Дієслово зі значенням «тривати певний час»."
        },
        {
          "options": [
            "introduce",
            "present",
            "represent",
            "recognise"
          ],
          "answer": 0,
          "why": "Introduce yourself: назвати своє ім’я, познайомитися. Present кажуть про подарунок чи проєкт, represent: представляти команду, recognise: упізнавати.",
          "hint": "Що роблять, коли вперше називають своє ім’я?"
        },
        {
          "options": [
            "start",
            "open up",
            "do",
            "tell"
          ],
          "answer": 0,
          "why": "Start a conversation: почати розмову. Do і tell із conversation не поєднуються, open up означає «відкритися, розповісти про почуття».",
          "hint": "Яке слово природно стоїть перед a conversation?"
        },
        {
          "options": [
            "common",
            "general",
            "usual",
            "ordinary"
          ],
          "answer": 0,
          "why": "Have something in common: мати щось спільне. Це сталий вислів, інші прикметники сюди не підходять.",
          "hint": "Що в друзів буває «спільного»?"
        },
        {
          "options": [
            "find",
            "look",
            "get",
            "go"
          ],
          "answer": 0,
          "why": "Find out: дізнатися. Look out: стерегтися, get out: вийти, go out: піти погуляти.",
          "hint": "Фразове дієслово зі значенням «дізнатися»."
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "grammar",
      "title": "Zaha Hadid",
      "text": "Zaha Hadid was one of {0} architects of our time. She was born in Baghdad in 1950 and studied mathematics in Beirut before moving to London to become an architect.\n\nFor many years her ideas {1} too strange to be built. Critics called her a “paper architect”, because most of her projects existed only as drawings. Hadid did not give up. She {2} for more than ten years when her first important building, a fire station in Germany, was completed in 1993.\n\nIn 2004 she became the first woman {3} the Pritzker Prize, the highest award in architecture. Her buildings look as if they were moving: there are hardly any straight lines in them. One of the best known is the Aquatics Centre in London, whose roof looks like a wave. If you {4} London, it is worth going there, even if you cannot swim.",
      "items": [
        {
          "options": [
            "the most original",
            "more original",
            "the more original",
            "most original of"
          ],
          "answer": 0,
          "why": "One of + найвищий ступінь з the: one of the most original architects (одна з найоригінальніших архітекторок). Original довге слово, тому the most.",
          "hint": "Після one of який ступінь порівняння потрібен?"
        },
        {
          "options": [
            "were considered",
            "considered",
            "have considered",
            "are considering"
          ],
          "answer": 0,
          "why": "Ідеї самі нічого не вважають, їх вважали дивними: пасив у минулому, were considered.",
          "hint": "Ідеї вважали чи ідеї вважали їх самі?"
        },
        {
          "options": [
            "had been working",
            "has been working",
            "is working",
            "works"
          ],
          "answer": 0,
          "why": "For more than ten years when... was completed: дія тривала до іншого моменту в минулому, тому Past Perfect Continuous, had been working.",
          "hint": "Що сталося раніше: вона працювала чи будівлю завершили?"
        },
        {
          "options": [
            "to win",
            "winning of",
            "won",
            "win"
          ],
          "answer": 0,
          "why": "Після the first + іменник ставимо інфінітив з to: the first woman to win (перша жінка, яка здобула).",
          "hint": "The first person ... : яка форма дієслова йде далі?"
        },
        {
          "options": [
            "visit",
            "will visit",
            "visited",
            "would visit"
          ],
          "answer": 0,
          "why": "Реальна умова: після if теперішній час, If you visit London. Will після if не вживаємо, а visited і would вказували б на уявну ситуацію.",
          "hint": "Друга частина it is worth going: реальна це порада чи уявна?"
        }
      ]
    }
  ]
};
