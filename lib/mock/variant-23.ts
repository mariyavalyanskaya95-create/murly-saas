import type { MockVariant } from './types';

// Пробний НМТ №23 (Murly). Рівень реального НМТ, частина оголошень із фото (photos.ts).
export const VARIANT_23: MockVariant = {
  "id": "23",
  "title": "Пробний НМТ №23",
  "level": "як НМТ",
  "tasks": [
    {
      "kind": "ads",
      "stem": "This advertisement is for people who want to ______.",
      "options": [
        "create their own fragrance",
        "learn to sail a boat",
        "spend a night in an unusual place",
        "sell handmade cosmetics",
        "find a new owner for their pet",
        "become better at public debates",
        "share a car with other travellers",
        "learn to understand their pet better"
      ],
      "items": [
        {
          "poster": {
            "theme": "block",
            "brand": "ROCKY POINT STAYS",
            "title": "No neighbours. Only waves.",
            "body": "The lamp has been automatic since 1987, so the keeper’s bedroom is free. A boat brings you at sunset with dinner in a basket and comes back for you after breakfast.",
            "footer": "For two · May to September",
            "icons": [
              "d-home",
              "d-spark",
              "d-heart",
              "d-clock"
            ],
            "bg": "#D5E6EE",
            "accent": "#1C4E66"
          },
          "answer": 2,
          "why": "Keeper’s bedroom (спальня доглядача), at sunset... after breakfast (від заходу сонця до сніданку): це ночівля на маяку, тобто в незвичайному місці, C. Пастка B: човен лише привозить гостей, керувати ним не вчать.",
          "hint": "Що за будівля на фото і скільки часу гості там проводять?"
        },
        {
          "poster": {
            "theme": "notice",
            "brand": "WAG & WONDER",
            "title": "Why does he bark at the hoover?",
            "body": "A yawn, a raised paw, a tail held low: your four-legged friend is talking all day long. Our behaviour expert will help you read the signs and answer them properly.",
            "footer": "Bring him along · Sundays 11:00",
            "icons": [
              "c-paw",
              "d-chat",
              "d-bulb",
              "d-heart"
            ],
            "bg": "#F4EFE3",
            "accent": "#7B3F00"
          },
          "answer": 7,
          "why": "Your four-legged friend is talking (твій чотирилапий друг говорить), read the signs (читати сигнали): заняття допомагає краще розуміти улюбленця, H. Пастка E: віддавати собаку нікому не збираються.",
          "hint": "Які «сигнали» навчать читати на занятті?"
        },
        {
          "poster": {
            "theme": "warm",
            "brand": "NOTE NO. 7",
            "title": "Rain, vanilla or old books?",
            "body": "Tell our master which memories you would like to carry with you. Then mix, sniff and mix again. In two hours you leave with a small bottle that exists nowhere else in the world.",
            "footer": "Groups of six · book online",
            "icons": [
              "d-spark",
              "d-heart",
              "d-smile",
              "d-bulb"
            ],
            "bg": "#FBEBD3",
            "accent": "#8A4B14"
          },
          "answer": 0,
          "why": "Mix, sniff and mix again (змішуй, нюхай і знову змішуй), a bottle that exists nowhere else (пляшечка, якої більше ніде немає): гості створюють власний аромат, A. Пастка D: нічого не продають, пляшечку забирають собі.",
          "hint": "Що наливають у пляшечку на фото і хто це змішує?"
        },
        {
          "poster": {
            "theme": "event",
            "brand": "EMPTY SEAT",
            "title": "Going to Leeds on Friday?",
            "body": "So are three hundred other drivers, most of them alone. Choose one, split the petrol and arrive with a new friend instead of a sore back from the coach.",
            "footer": "Every driver checked · free app",
            "icons": [
              "d-auto",
              "d-team",
              "d-money",
              "d-smile"
            ],
            "bg": "#E4F0D8",
            "accent": "#2F5D23"
          },
          "answer": 6,
          "why": "Three hundred drivers, most of them alone (триста водіїв, більшість самі), split the petrol (поділити витрати на пальне): люди їдуть разом однією машиною, G.",
          "hint": "Що означає split the petrol і чому сервіс зветься «порожнє місце»?"
        },
        {
          "poster": {
            "theme": "fun",
            "brand": "THE OTHER SIDE CLUB",
            "title": "Defend the idea you hate!",
            "body": "Homework should be banned. Cats are better than people. You get a topic, a side you did not choose and three minutes to win the room. Losing is allowed, shouting is not.",
            "footer": "Tuesdays 18:00 · ages 14+",
            "icons": [
              "e-speak",
              "e-mic",
              "d-bolt",
              "e-trophy"
            ],
            "bg": "#FFD9D2",
            "accent": "#9A2A1B"
          },
          "answer": 5,
          "why": "A topic, a side you did not choose (тема і сторона, яку ти не обирав), win the room (переконати зал): у клубі тренують дебати, F. Коти в тексті лише приклад теми, тому варіанти про улюбленців не підходять.",
          "hint": "Що учасник робить три хвилини перед залом?"
        }
      ]
    },
    {
      "kind": "reading",
      "title": "Who Switched Off the Stars?",
      "paragraphs": [
        "Ask your grandparents what the night sky looked like when they were children, and they will probably describe something you have never seen: a wide silver river of stars from one side of the sky to the other. The Milky Way has not gone anywhere. We have simply hidden it. According to scientists, more than a third of the people on Earth cannot see it from the place where they live.",
        "The reason is not smoke or clouds but light. Street lamps, shop windows and advertising screens shine not only down, where we need them, but also up and sideways. The light spreads in the air and turns the sky above a city from black to dull orange. Astronomers noticed the problem first, and many observatories had to be built on distant mountains and in deserts.",
        "But stargazers are not the only ones who suffer. Young sea turtles, which find the sea by following the bright horizon, crawl towards hotels instead. Birds that travel at night lose their way among shining towers. Even trees are confused: those growing next to street lamps have been found to keep their leaves longer in autumn than their neighbours in the dark.",
        "Some places have decided to act. Flagstaff, a town in Arizona with a famous observatory, limited bright advertising lights as early as 1958, and in 2001 it became the first International Dark Sky City. Visitors are often surprised that the streets there are not gloomy at all. The lamps are simply covered from above, point downwards and use a warmer colour.",
        "This is perhaps the best news about light pollution. Plastic will stay in the ocean for centuries, and cleaning a river takes decades. Light disappears at the very moment somebody presses a switch. No other kind of pollution is so easy to stop, and stopping it even saves money.",
        "So why do we do so little about it? Partly because we connect light with safety, although a badly designed lamp that blinds a driver makes a road more dangerous, not less. And partly because it is difficult to miss something you have never seen. A child who has grown up under an orange sky does not know that anything has been taken away."
      ],
      "items": [
        {
          "q": "The “silver river” in PARAGRAPH 1 is ______.",
          "options": [
            "a river near the grandparents’ home",
            "a cloud of smoke",
            "a childhood dream",
            "the Milky Way"
          ],
          "answer": 3,
          "why": "Одразу після опису автор каже: The Milky Way has not gone anywhere (Чумацький Шлях нікуди не подівся). Отже, срібна ріка зірок це він, D. Варіант A сприймає образ буквально.",
          "hint": "Про що йдеться в наступному реченні після слова river?"
        },
        {
          "q": "According to PARAGRAPH 2, why were observatories built far from cities?",
          "options": [
            "Land is cheaper in deserts.",
            "City skies are too bright.",
            "Mountains are closer to the stars.",
            "There is too much smoke in cities."
          ],
          "answer": 1,
          "why": "Міське світло робить небо dull orange (тьмяно-помаранчевим), тому зірок не видно й обсерваторії будували далеко, B. Пастка D: автор прямо каже not smoke or clouds but light (не дим чи хмари, а світло).",
          "hint": "Що, а не дим, названо причиною на початку абзацу?"
        },
        {
          "q": "What do turtles, birds and trees in PARAGRAPH 3 have in common?",
          "options": [
            "They are all affected by artificial light.",
            "They all move towards the sea.",
            "They all live near hotels.",
            "They all disappear in autumn."
          ],
          "answer": 0,
          "why": "Черепахи повзуть до готелів, птахи губляться, дерева довше тримають листя: на всіх впливає штучне світло, A. Решта варіантів стосується лише когось одного або вигадана.",
          "hint": "Через що збиваються з пантелику всі троє?"
        },
        {
          "q": "What do we learn about Flagstaff in PARAGRAPH 4?",
          "options": [
            "It has no street lamps.",
            "Its streets are dark and unpleasant.",
            "It changed the way its lamps shine.",
            "It closed its observatory in 2001."
          ],
          "answer": 2,
          "why": "The lamps are covered from above, point downwards (лампи закриті зверху й світять униз): місто змінило не кількість світла, а його напрям, C. Пастка B: вулиці not gloomy at all (зовсім не похмурі).",
          "hint": "Чим незвичайні ліхтарі в цьому місті?"
        },
        {
          "q": "What is the main idea of PARAGRAPH 6?",
          "options": [
            "Lamps always make roads safer.",
            "People ignore the problem because they do not realise what they have lost.",
            "Children are afraid of the dark.",
            "Orange light is better than white light."
          ],
          "answer": 1,
          "why": "It is difficult to miss something you have never seen (важко сумувати за тим, чого ніколи не бачив): люди не помічають втрати, тому мало що роблять, B. A суперечить тексту: погана лампа робить дорогу небезпечнішою.",
          "hint": "Прочитай два останні речення: чого не знає дитина?"
        }
      ]
    },
    {
      "kind": "people",
      "title": "When Travel Goes Wrong",
      "stem": "This person ______.",
      "options": [
        "learned to travel without a plan",
        "missed an important event",
        "got ill on the journey",
        "went to the wrong place",
        "lost their luggage for ever",
        "was saved by a child",
        "made a friend for life",
        "ended up spending more money than planned"
      ],
      "items": [
        {
          "name": "Lena, 29",
          "text": "Lena booked her flight on her phone late at night and was proud of the price. She noticed that something was strange only when the pilot welcomed everyone on board and mentioned the weather in Sydney, Canada. She had wanted beaches; she got forests, rain and very kind people. “It has the same name,” she sighs. The airline helped her to change the return ticket, and she saw the real Australia two years later.",
          "answer": 3,
          "why": "Вона хотіла до Австралії, а прилетіла в Sydney, Canada: потрапила не туди, D. Пастка H: квиток був дешевим, а про зайві витрати не сказано, авіакомпанія допомогла.",
          "hint": "У якій країні опинилася Лена, а куди вона хотіла?"
        },
        {
          "name": "Omar, 34",
          "text": "The train stopped in the middle of nowhere, and the snow kept falling. Omar shared his last sandwich with an elderly man in the next seat, and they talked for eleven hours about chess, wives and bad cooking. By the time the line was cleared, Omar had missed nothing more than a boring meeting. That was nine years ago. Last summer the same man danced at Omar’s wedding.",
          "answer": 6,
          "why": "That was nine years ago... the same man danced at Omar’s wedding (дев’ять років тому... той самий чоловік танцював на його весіллі): вони стали друзями на все життя, G. Пастка B: він пропустив лише a boring meeting (нудну зустріч).",
          "hint": "Хто танцював на весіллі Омара через дев’ять років?"
        },
        {
          "name": "Sylvia, 42",
          "text": "Sylvia’s brother was getting married on an island at four o’clock on Saturday. At three she was still on the shore, watching the last ferry disappear. The wind was too strong for small boats, and nobody would take her across. She raised a glass to the couple on a video call from the harbour café, and the dress she had bought for the day is still in her wardrobe with the label on.",
          "answer": 1,
          "why": "Last ferry disappear (останній пором зник), привітала пару через video call: вона не потрапила на весілля брата, B. Сукня з ціною показує, що її так і не вдягли, а не зайву витрату.",
          "hint": "Звідки Сильвія вітала молодят?"
        },
        {
          "name": "Viktor, 51",
          "text": "In a crowded market in Marrakesh Viktor turned left, then right, then left again, and an hour later he was standing next to the same orange seller. His phone was dead, and he did not speak a word of the language. A girl of about eight looked at the key in his hand, recognised the hotel sign, took his sleeve and led him home through seven narrow streets. She refused the coins but accepted the orange.",
          "answer": 5,
          "why": "A girl of about eight... led him home (дівчинка років восьми довела його додому): його виручила дитина, F. Він заблукав, але D не підходить: приїхав він саме туди, куди планував.",
          "hint": "Хто впізнав знак готелю на ключі?"
        },
        {
          "name": "Hannah, 24",
          "text": "Hannah found a room for nine pounds a night and could not believe her luck. The room was real, but the last bus from the centre left at seven, so every evening she needed a taxi. Then came the fee for towels, the fee for the key and the fee for arriving after ten. At the end of the week she sat down with a calculator and discovered that a good hotel by the river would have been cheaper.",
          "answer": 7,
          "why": "Таксі щовечора, fee for towels, fee for the key (плата за рушники, за ключ), a good hotel would have been cheaper (хороший готель був би дешевшим): витратила більше, ніж планувала, H.",
          "hint": "Що показав калькулятор наприкінці тижня?"
        },
        {
          "name": "Rafael, 38",
          "text": "Rafael used to travel with a table: 9:00 museum, 11:15 coffee, 11:40 bridge. Then a strike closed every museum in the city for three days. On the first morning he almost cried. On the second he followed the smell of bread, found a street concert and forgot to look at his watch. Since that week he has booked only the ticket there and the ticket back, and the table has been deleted.",
          "answer": 0,
          "why": "The table has been deleted (таблицю видалено), booked only the ticket there and back (бронює лише квитки туди й назад): він навчився подорожувати без плану, A.",
          "hint": "Порівняй, як Рафаель подорожував до страйку й після нього."
        }
      ]
    },
    {
      "kind": "gapped",
      "title": "The Story of the Pencil",
      "text": "There is no lead in a “lead” pencil, and there never has been. The mistake is more than four hundred years old. In the sixteenth century people in the north of England discovered a soft black material {0}. They thought it was a kind of lead. In fact it was graphite, a form of carbon.\n\nLocal farmers first used it to mark their sheep. Soon artists noticed how well it wrote, {1}. Pure graphite was so soft and dirty that it had to be wrapped in string or put between two pieces of wood.\n\nIn 1795 France could no longer buy English graphite, {2}. He mixed graphite powder with clay and baked it in an oven. The more clay he added, {3}. The letters H and B on modern pencils still tell us about this mixture.\n\nThe eraser arrived surprisingly late. For centuries writers had removed mistakes with pieces of bread, {4}. In 1858 an American, Hymen Lipman, had the idea of attaching a small piece of rubber to the end of a pencil.\n\nAn ordinary pencil can draw a line several dozen kilometres long, and it works under water and even in space. Not bad for an object {5}.",
      "options": [
        "the harder the pencil became",
        "which cannot be used in cold weather",
        "that costs less than a cup of coffee",
        "that left a dark line on everything it touched",
        "but it was not easy to hold in the hand",
        "so the inventor Nicolas-Jacques Conté looked for another solution",
        "the more expensive the sheep were",
        "which worked quite well if the bread was fresh"
      ],
      "items": [
        {
          "answer": 3,
          "why": "A material that left a dark line on everything it touched (матеріал, що лишав темну лінію на всьому), D. Далі пояснення, чому ним позначали овець.",
          "hint": "Що робив цей м’який чорний матеріал?"
        },
        {
          "answer": 4,
          "why": "Писав добре, but it was not easy to hold in the hand (але тримати його в руці було незручно), E. Далі: його обмотували мотузкою або клали між дощечками.",
          "hint": "Навіщо графіт обмотували мотузкою?"
        },
        {
          "answer": 5,
          "why": "Англійського графіту не було, so the inventor looked for another solution (тож винахідник шукав інший вихід), F. Наступне речення починається з He, тому в пропуску має з’явитися людина.",
          "hint": "Хто такий He в наступному реченні?"
        },
        {
          "answer": 0,
          "why": "The more clay he added, the harder the pencil became (що більше глини, то твердіший олівець), A. Парна конструкція the more..., the harder. Варіант G такої ж форми, але про овець за змістом не підходить.",
          "hint": "Конструкція «що більше..., то...». Що змінювалося від глини?"
        },
        {
          "answer": 7,
          "why": "Помилки стирали хлібом, which worked quite well if the bread was fresh (що непогано працювало, якщо хліб був свіжий), H.",
          "hint": "Чим стирали помилки до появи гумки?"
        },
        {
          "answer": 2,
          "why": "Not bad for an object that costs less than a cup of coffee (непогано для речі, дешевшої за чашку кави), C. Варіант B суперечить тексту: олівець працює майже всюди.",
          "hint": "Автор хвалить олівець. Яка його риса робить це ще дивовижнішим?"
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "lexis",
      "title": "Sharing a Flat",
      "text": "When you move out of your parents’ home, sharing a flat with friends seems the perfect solution. The rent is lower, there is always someone to talk to, and nobody tells you to go to bed. However, living together can put even a strong friendship to the {0}.\n\nMost arguments are about small things: dirty plates, loud music or a yoghurt that has mysteriously disappeared. The best way to {1} such problems is to agree on a few simple rules from the very beginning. Decide who does the shopping and who {2} the rubbish out. If something annoys you, talk about it calmly instead of writing angry notes.\n\nIt is also important to respect each other’s {3}: knock before you enter, and do not borrow things without asking. Treat your flatmate the way you would like to be {4}, and you may keep both the flat and the friend.",
      "items": [
        {
          "options": [
            "test",
            "exam",
            "proof",
            "check"
          ],
          "answer": 0,
          "why": "Сталий вислів put something to the test (випробувати щось на міцність). Exam складають у школі, proof означає «доказ».",
          "hint": "Вислів «випробувати на міцність»: put to the ..."
        },
        {
          "options": [
            "avoid",
            "refuse",
            "prevent from",
            "escape from"
          ],
          "answer": 0,
          "why": "Avoid problems: уникати проблем. Refuse означає «відмовлятися», escape from «втекти від», а prevent from потребує дієслова.",
          "hint": "Що роблять із проблемами, коли домовляються наперед?"
        },
        {
          "options": [
            "takes",
            "gets",
            "carries on",
            "puts on"
          ],
          "answer": 0,
          "why": "Take the rubbish out: виносити сміття, усталене сполучення. Put on означає «одягати», carry on «продовжувати».",
          "hint": "Яке дієслово в англійській «виносить» сміття разом з out?"
        },
        {
          "options": [
            "privacy",
            "secret",
            "loneliness",
            "private"
          ],
          "answer": 0,
          "why": "Respect someone’s privacy: поважати особистий простір. Loneliness це самотність, private прикметник, а після присвійного потрібен іменник.",
          "hint": "Після коми пояснення: стукай, перш ніж увійти. Що так поважають?"
        },
        {
          "options": [
            "treated",
            "cured",
            "behaved",
            "acted"
          ],
          "answer": 0,
          "why": "The way you would like to be treated: так, як хочеш, щоб ставилися до тебе. Behave й act не вживаються в пасиві з цим значенням, cure означає «вилікувати».",
          "hint": "Поглянь на початок речення: яке дієслово там уже є?"
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "grammar",
      "title": "Jane Goodall",
      "text": "Jane Goodall was born in London in 1934. As a little girl she dreamed of {0} with wild animals in Africa, although nobody in her family had ever been there. She did not have enough money to go to university, so she worked as a secretary and a waitress until she {1} enough for a ticket to Kenya.\n\nIn 1960 she arrived in Gombe, in present-day Tanzania, to study chimpanzees. At first the animals ran away as soon as they saw her, but she was {2} patient that after some months they stopped being afraid. One day she noticed a chimpanzee {3} a stem of grass to get insects out of the ground. Until then scientists had believed that only humans could use tools.\n\nHer discovery changed the way we see animals. For the rest of her life she travelled around the world, asking people {4} care of nature.",
      "items": [
        {
          "options": [
            "living",
            "live",
            "to live",
            "lived"
          ],
          "answer": 0,
          "why": "Після прийменника of дієслово має форму -ing: dreamed of living (мріяла жити).",
          "hint": "Dream of + ... : яка форма йде після прийменника?"
        },
        {
          "options": [
            "had saved",
            "has saved",
            "would save",
            "was saving"
          ],
          "answer": 0,
          "why": "Вона працювала, доки не назбирала грошей: збирання завершилося раніше від іншої дії в минулому, тому Past Perfect, had saved.",
          "hint": "Until + завершена дія в минулому: результат уже є."
        },
        {
          "options": [
            "so",
            "such",
            "too",
            "enough"
          ],
          "answer": 0,
          "why": "So + прикметник + that: so patient that (така терпляча, що). Such потребує іменника, too не поєднується з that.",
          "hint": "Подивись: після прикметника стоїть that."
        },
        {
          "options": [
            "using",
            "to use",
            "used",
            "uses"
          ],
          "answer": 0,
          "why": "Notice somebody doing something: помітити, як хтось щось робить. Тому noticed a chimpanzee using.",
          "hint": "Notice + хтось + яка форма дієслова?"
        },
        {
          "options": [
            "to take",
            "take",
            "taking",
            "took"
          ],
          "answer": 0,
          "why": "Ask somebody to do something: просити когось щось зробити, після ask + особа інфінітив із to: asking people to take care.",
          "hint": "Ask + people + ... : що далі?"
        }
      ]
    }
  ]
};
