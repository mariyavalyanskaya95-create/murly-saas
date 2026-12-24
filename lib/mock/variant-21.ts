import type { MockVariant } from './types';

// Пробний НМТ №21 (Murly). Рівень реального НМТ, частина оголошень із фото (photos.ts).
export const VARIANT_21: MockVariant = {
  "id": "21",
  "title": "Пробний НМТ №21",
  "level": "як НМТ",
  "tasks": [
    {
      "kind": "ads",
      "stem": "This advertisement is for people who want to ______.",
      "options": [
        "book a cheap flight abroad",
        "have an old item repaired",
        "find something they have lost",
        "see the countryside from above",
        "sell their flat",
        "find out how a natural product is made",
        "remember things more easily",
        "stay in someone else’s home on holiday"
      ],
      "items": [
        {
          "poster": {
            "theme": "event",
            "brand": "SKYLARK MORNINGS",
            "title": "Breakfast among the clouds",
            "body": "Meet us in the field at sunrise and float over forests, lakes and tiny villages for a whole hour. The basket holds eight guests, and hot tea is waiting for you after landing.",
            "footer": "April to October · children from 8",
            "icons": [
              "d-rocket",
              "d-spark",
              "d-heart",
              "d-clock"
            ],
            "bg": "#DDEBF7",
            "accent": "#8A3B12"
          },
          "answer": 3,
          "why": "Basket (кошик), float over forests, lakes and tiny villages (пливти над лісами, озерами й селами): це політ на повітряній кулі, з якої видно місцевість згори, D. Пастка A: квитків на літак за кордон тут не продають, гості повертаються через годину.",
          "hint": "Подивись на фото: на чому летять гості й що вони бачать під собою?"
        },
        {
          "poster": {
            "theme": "warm",
            "brand": "GOLDEN HILL",
            "title": "Meet forty thousand workers",
            "body": "Put on a white suit, open a wooden box and see what goes on inside. Our guide will show you every step, from the first spring flower to the jar on your breakfast table.",
            "footer": "Tours on Saturdays · tasting included",
            "icons": [
              "d-heart",
              "d-spark",
              "d-smile",
              "e-apple"
            ],
            "bg": "#FFF1CC",
            "accent": "#7A4B00"
          },
          "answer": 5,
          "why": "White suit (білий костюм), wooden box (вулик), from the first flower to the jar (від першої квітки до баночки): екскурсія показує, як роблять мед, тобто природний продукт, F. Workers тут бджоли, а не люди, і про роботу мови немає.",
          "hint": "Хто ці «сорок тисяч працівників» на фото і що потрапляє в баночку?"
        },
        {
          "poster": {
            "theme": "block",
            "brand": "TICK & SON",
            "title": "Silent since Grandad’s time?",
            "body": "Don’t leave it in a drawer. We clean tiny wheels, replace worn parts and bring family treasures back to life. If we can’t make it run again, you pay nothing.",
            "footer": "High Street 14 · free check in ten minutes",
            "icons": [
              "d-clock",
              "d-bulb",
              "d-spark",
              "e-trophy"
            ],
            "bg": "#E9E4DA",
            "accent": "#1F3A5F"
          },
          "answer": 1,
          "why": "Replace worn parts (замінюємо зношені деталі), bring back to life (повертаємо до життя), make it run again (щоб знову йшов): майстерня лагодить старі годинники, B. Пастка C: drawer (шухляда) згадана, бо годинник лежить без діла, а не загубився.",
          "hint": "Що тримає майстер на фото і чому ця річ «мовчить»?"
        },
        {
          "poster": {
            "theme": "notice",
            "brand": "BRIGHT MIND COURSE",
            "title": "Where did I put my keys?",
            "body": "Names, dates, shopping lists, PIN codes: why do they disappear from our heads? In five evenings you will master simple tricks that keep them there for good.",
            "footer": "Mondays 19:00 · no homework",
            "icons": [
              "d-bulb",
              "e-head",
              "d-home",
              "d-clock"
            ],
            "bg": "#F4EFE3",
            "accent": "#8E2F5C"
          },
          "answer": 6,
          "why": "Why do they disappear from our heads? (чому вони зникають з голови), tricks that keep them there (прийоми, щоб вони там лишалися): курс для пам’яті, G. Пастка C: заголовок про ключі лише приклад забудькуватості, речей тут не шукають.",
          "hint": "Що зникає «з наших голів» і чого навчать за п’ять вечорів?"
        },
        {
          "poster": {
            "theme": "fun",
            "brand": "SWAP & STAY",
            "title": "Your keys for theirs",
            "body": "A family from Lisbon would love to spend two weeks in your city. Meanwhile, their sunny place by the sea is empty. No hotel bills, just water each other’s plants!",
            "footer": "Over 900 households in 30 countries",
            "icons": [
              "st-cat-box",
              "d-heart",
              "d-smile",
              "d-spark"
            ],
            "bg": "#D9F0E6",
            "accent": "#14594A"
          },
          "answer": 7,
          "why": "Your keys for theirs (твої ключі за їхні), their place is empty (їхнє житло порожнє), no hotel bills (без рахунків за готель): люди міняються домівками на час відпустки, H. Пастка E: квартиру не продають, після двох тижнів усі повертаються додому.",
          "hint": "Де житиме родина з Лісабона, а де в цей час будеш ти?"
        }
      ]
    },
    {
      "kind": "reading",
      "title": "Ten Thousand Steps",
      "paragraphs": [
        "Millions of people check their phones every evening to see one number. If it says ten thousand or more, they go to bed satisfied. If it says nine thousand four hundred, some of them walk up and down the corridor in their pyjamas. Ten thousand steps a day feels like a rule written by doctors. In fact, it was not.",
        "The story began in Japan in the 1960s. A company was selling a small device that counted steps and gave it a catchy name, which means “ten-thousand-step meter”. The number was round, easy to remember and sounded like a serious goal. It was good marketing rather than good medicine, but it travelled around the world and, half a century later, settled comfortably in our watches and phones.",
        "When scientists finally tested the idea, the picture turned out to be more encouraging than many expected. In a large American study of older women, those who took about 4,400 steps a day lived longer than those who walked much less. The benefits grew with every extra thousand steps, but only up to about 7,500. After that, the line on the graph became almost flat.",
        "Walking also seems to be good for the mind. Researchers at Stanford University asked students to think of unusual uses for everyday objects, first sitting down and then walking. Most of them produced clearly more ideas on their feet. Surprisingly, it hardly mattered whether they walked outside in the fresh air or on a machine in front of a blank wall: it was the movement itself that helped.",
        "Does this mean that step counters are useless? Not at all. For many people, a number on the screen is the push they need to get off the bus one stop earlier. The trouble starts when the number becomes more important than the walk. A stroll with a friend, a hill that takes your breath away or a slow evening with a dog may be worth more than the same number of steps around the kitchen table.",
        "So what should you do with your ten thousand? Treat it as a friendly suggestion, not as a law. If you usually manage three thousand, try four. If you reach seven, be proud of yourself. And if one evening the counter stops at nine thousand four hundred, leave the corridor in peace and go to sleep. Your body will not notice the difference."
      ],
      "items": [
        {
          "q": "Why does the author mention people in pyjamas in PARAGRAPH 1?",
          "options": [
            "to show that walking helps people to sleep",
            "to describe a typical evening in Japan",
            "to show how seriously some people take the number",
            "to advise readers to exercise at home"
          ],
          "answer": 2,
          "why": "Люди ходять коридором у піжамі, аби лише дотягнути до десяти тисяч: автор показує, наскільки серйозно вони сприймають цифру, C. Про кращий сон (A) в абзаці нічого немає, а порад автор тут не дає.",
          "hint": "Чого не вистачає цим людям, щоб лягти спати задоволеними?"
        },
        {
          "q": "According to PARAGRAPH 2, the number ten thousand was chosen because it ______.",
          "options": [
            "was good for selling a product",
            "was recommended by Japanese doctors",
            "was the average number of steps in the 1960s",
            "was the maximum the device could count"
          ],
          "answer": 0,
          "why": "Good marketing rather than good medicine (гарний маркетинг, а не медицина): кругле число допомагало продавати крокомір, A. Лікарі (B) тут пастка: автор прямо каже, що медицина ні до чого.",
          "hint": "Знайди речення, де автор порівнює marketing і medicine."
        },
        {
          "q": "What did the study in PARAGRAPH 3 show?",
          "options": [
            "Walking less than 7,500 steps is useless.",
            "Older women should walk 10,000 steps a day.",
            "The more people walk, the longer they live, without any limit.",
            "After a certain number of steps, extra walking adds little."
          ],
          "answer": 3,
          "why": "Користь зростала only up to about 7,500 (лише приблизно до 7500), далі лінія became almost flat (стала майже рівною): після певної кількості додаткові кроки майже нічого не дають, D. A хибне: користь була вже від 4400 кроків.",
          "hint": "Що сталося з лінією на графіку після 7500 кроків?"
        },
        {
          "q": "What was surprising about the experiment in PARAGRAPH 4?",
          "options": [
            "Students preferred sitting to walking.",
            "The place where people walked made almost no difference.",
            "Fresh air was the most important factor.",
            "Walking helped only when students were alone."
          ],
          "answer": 1,
          "why": "It hardly mattered whether they walked outside or on a machine (майже не мало значення, надворі чи на доріжці): місце ролі не грало, допомагав сам рух, B. Варіант C прямо суперечить тексту.",
          "hint": "Прочитай речення, яке починається зі слова Surprisingly."
        },
        {
          "q": "Which statement would the author most probably agree with?",
          "options": [
            "Step counters do more harm than good.",
            "Ten thousand steps should be a law for everyone.",
            "A small improvement is better than worrying about the exact number.",
            "Walking around the kitchen is the best exercise."
          ],
          "answer": 2,
          "why": "A friendly suggestion, not a law (дружня порада, а не закон), if you usually manage three thousand, try four (якщо виходить три тисячі, спробуй чотири): краще трохи додати, ніж хвилюватися через точну цифру, C. A не підходить: про лічильники сказано Not at all useless.",
          "hint": "Що автор радить тому, хто зазвичай проходить три тисячі кроків?"
        }
      ]
    },
    {
      "kind": "people",
      "title": "A Month Without a Smartphone",
      "stem": "This person ______.",
      "options": [
        "slept better than before",
        "saved a lot of money",
        "got lost more than once",
        "decided never to use a smartphone again",
        "returned to an old hobby",
        "gave up before the month was over",
        "had problems at work",
        "became closer to a neighbour"
      ],
      "items": [
        {
          "name": "Rosa, 24",
          "text": "Rosa put her phone in a box on the first of March. The hardest thing, she says, was not the silence but the streets. In her own city she took the wrong tram twice, and on the way to a friend’s new flat she walked in circles for forty minutes. “I used to follow a blue dot,” she smiles. “Now I ask people, and I have started to notice the names of streets.” At the end of the month she took her phone back, but the paper map is still in her bag.",
          "answer": 2,
          "why": "Took the wrong tram twice (двічі сіла не в той трамвай), walked in circles for forty minutes (сорок хвилин ходила колами): вона не раз заблукала, C. Пастка D: наприкінці місяця вона took her phone back (забрала телефон).",
          "hint": "Що траплялося з Розою на вулицях рідного міста?"
        },
        {
          "name": "Daniel, 31",
          "text": "Daniel is a designer, and he warned his clients that he would answer emails only from his computer. Nobody complained. What surprised him were the evenings. With nothing to scroll, he opened a cupboard and found the paints he had last touched at university. By the end of the month there were eleven small pictures on his kitchen wall. He has his phone again, but on Wednesdays it stays switched off and the paints come out.",
          "answer": 4,
          "why": "Found the paints he had last touched at university (знайшов фарби, до яких не торкався з університету), eleven pictures (одинадцять картин): він повернувся до давнього захоплення, E. Пастка G: клієнти не скаржилися, nobody complained.",
          "hint": "Що Деніел знайшов у шафі й чим заповнив вечори?"
        },
        {
          "name": "Helen, 45",
          "text": "Helen manages a small delivery firm. She lent her phone to her sister and bought a simple one with buttons. By the second week two drivers had gone to the wrong address because she had not seen their messages, and an important customer was furious. Helen finished the experiment because she had promised to, but she calls it the most expensive month of her career.",
          "answer": 6,
          "why": "Two drivers had gone to the wrong address (двоє водіїв поїхали не туди), customer was furious (клієнт розлютився): місяць спричинив проблеми на роботі, G. Пастки: блукала не вона сама, а водії (не C), і експеримент вона finished, тобто завершила (не F).",
          "hint": "Кому нашкодило те, що Гелен не бачила повідомлень?"
        },
        {
          "name": "Marcus, 19",
          "text": "Marcus used to fall asleep with a video still playing and wake up more tired than he had been the night before. In the first week without a phone he lay in the dark and felt almost angry. In the second week he was gone within ten minutes, and he no longer needed three alarms in the morning. His phone is back now, but it spends the night in the kitchen.",
          "answer": 0,
          "why": "He was gone within ten minutes (засинав за десять хвилин), no longer needed three alarms (більше не потребував трьох будильників): він став краще спати, A. Be gone тут означає «заснути», а не «піти».",
          "hint": "Що змінилося в ночах і ранках Маркуса на другому тижні?"
        },
        {
          "name": "Yusuf, 37",
          "text": "Yusuf had lived opposite Mr Grant for six years and knew only his surname. On day three, unable to check the weather, he knocked on the old man’s door to ask. They ended up talking about football until midnight. Since then they have watched every match together, and Yusuf now has a spare key in case Mr Grant needs help. The phone, he admits, he missed far less than he had expected.",
          "answer": 7,
          "why": "Knew only his surname (знав лише прізвище), а тепер watched every match together (разом дивляться кожен матч) і має запасний ключ: він зблизився із сусідом, H. Футбол тут спільна тема, а не повернення до старого хобі (не E).",
          "hint": "Хто живе навпроти Юсуфа і що тепер їх об’єднує?"
        },
        {
          "name": "Olivia, 28",
          "text": "Olivia told all her friends about the challenge and even made a calendar with thirty empty boxes. She crossed out nineteen of them. Then her best friend had a baby, everyone was sending photos, and Olivia could not bear to be the last to see them. “I don’t regret it,” she says. “Nineteen days taught me that I can live without the news, but not without my friends.”",
          "answer": 5,
          "why": "Thirty empty boxes (тридцять клітинок), crossed out nineteen (закреслила дев’ятнадцять): вона здалася раніше, ніж минув місяць, F. Пастка D: вона, навпаки, зрозуміла, що телефон їй потрібен.",
          "hint": "Порівняй кількість клітинок у календарі й кількість закреслених."
        }
      ]
    },
    {
      "kind": "gapped",
      "title": "The London Underground",
      "text": "On 10 January 1863, thousands of Londoners queued to try something completely new: a railway {0}. The first line was less than seven kilometres long and connected Paddington with Farringdon.\n\nThe early trains were pulled by steam engines, {1}. Passengers often came out coughing, but the railway was so quick that people kept using it. Electric trains, which arrived at the end of the century, finally made the air cleaner.\n\nAs the network grew, its map became more and more confusing. In 1931 Harry Beck, a technical draughtsman, suggested a simple idea. Passengers, he believed, did not need to know the exact distance between stations; they only wanted to know {2}. His map had straight lines and bright colours, {3}.\n\nManagers were not sure about the design at first, {4}. When it was printed for the public in 1933, travellers loved it. Cities all over the world still copy the idea today.\n\nIn spite of its name, more than half of the Underground runs in the open air. The deep tunnels are mostly in the centre, {5}.",
      "options": [
        "how to get from one line to another",
        "that ran under the streets",
        "because it did not show real distances",
        "while trains in the suburbs travel on the surface",
        "so the tunnels quickly filled with smoke",
        "which made it look like an electrical diagram",
        "that was never finished",
        "so nobody wanted to travel by train"
      ],
      "items": [
        {
          "answer": 1,
          "why": "A railway that ran under the streets (залізниця, що йшла під вулицями): that пояснює, чим нова дорога була незвичайною, B. Варіант G суперечить тексту: лінію завершили й відкрили.",
          "hint": "Чим ця залізниця була «зовсім новою»?"
        },
        {
          "answer": 4,
          "why": "Парові двигуни дають дим, so the tunnels quickly filled with smoke (тож тунелі швидко наповнювалися димом), E. Далі пасажири кашляють. Варіант H неможливий: people kept using it (люди й далі їздили).",
          "hint": "Чому пасажири виходили з кашлем?"
        },
        {
          "answer": 0,
          "why": "They only wanted to know how to get from one line to another (хотіли знати лише, як перейти з лінії на лінію), A. Після know потрібне підрядне зі словом how, і за змістом це протиставлення точній відстані.",
          "hint": "Що пасажирові важливіше за відстань між станціями?"
        },
        {
          "answer": 5,
          "why": "Прямі лінії та яскраві кольори, which made it look like an electrical diagram (через що вона нагадувала електричну схему), F. Which стосується всього вигляду карти.",
          "hint": "На що схожа карта з прямих кольорових ліній?"
        },
        {
          "answer": 2,
          "why": "Керівники сумнівалися because it did not show real distances (бо вона не показувала справжніх відстаней), C. Це причина сумніву, про відстані йшлося в попередньому абзаці.",
          "hint": "Що в новій карті могло здатися керівникам неправильним?"
        },
        {
          "answer": 3,
          "why": "Тунелі в центрі, while trains in the suburbs travel on the surface (а в передмістях поїзди їдуть поверхнею), D. While протиставляє центр і передмістя.",
          "hint": "Якщо в центрі тунелі, то де поїзди їдуть просто неба?"
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "lexis",
      "title": "Learning to Say No",
      "text": "Do you often agree to help and then regret it five minutes later? You are not alone. Many of us find it hard to {0} a request, especially when it comes from a friend. We are afraid of hurting other people’s {1}, so we say yes and end up with no time for ourselves.\n\nPsychologists say that a polite refusal is a skill, and like any skill it can be learned. First, do not answer at once: say that you need to check your plans. This will {2} you time to think. Second, be honest but short. The more excuses you make, the easier it is for the other person to {3} you to change your mind.\n\nFinally, remember that every yes has a price. When you agree to something you do not want to do, you {4} an hour that you could have spent with your family or on your own dreams.",
      "items": [
        {
          "options": [
            "turn down",
            "turn up",
            "turn on",
            "turn into"
          ],
          "answer": 0,
          "why": "Turn down a request означає «відхилити прохання». Turn up: з’явитися або зробити гучніше, turn on: увімкнути, turn into: перетворитися.",
          "hint": "Потрібне фразове дієслово зі значенням «відмовити»."
        },
        {
          "options": [
            "feelings",
            "senses",
            "moods",
            "emotional"
          ],
          "answer": 0,
          "why": "Сталий вислів: hurt someone’s feelings (образити чиїсь почуття). Senses: органи чуття, moods: настрої, emotional: прикметник.",
          "hint": "Що ми боїмося «поранити» словом?"
        },
        {
          "options": [
            "give",
            "do",
            "make",
            "put"
          ],
          "answer": 0,
          "why": "Give someone time to think: дати комусь час подумати. Make time можливе, але без додатка you.",
          "hint": "Яке дієслово в англійській поєднується з you time?"
        },
        {
          "options": [
            "persuade",
            "suggest",
            "explain",
            "insist"
          ],
          "answer": 0,
          "why": "Persuade someone to do something: переконати когось щось зробити. Suggest, explain та insist не мають конструкції «someone to do».",
          "hint": "Після якого дієслова можна сказати you to change?"
        },
        {
          "options": [
            "lose",
            "miss",
            "fail",
            "drop"
          ],
          "answer": 0,
          "why": "Lose an hour: втратити годину. Miss кажуть про поїзд, урок або людину, fail про іспит, drop означає «впустити».",
          "hint": "Що відбувається з годиною, яку ти віддав дарма?"
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "grammar",
      "title": "Igor Sikorsky",
      "text": "Igor Sikorsky was born in Kyiv in 1889. His mother often told him about Leonardo da Vinci, {0} drawings of flying machines amazed the boy. By the age of twelve he {1} a small model helicopter that could rise into the air with the help of rubber bands.\n\nSikorsky studied at the Kyiv Polytechnic Institute and soon became known for his aeroplanes. In 1919 he moved to the United States, where he first earned money by {2} mathematics to other immigrants. Later, with the support of friends, he started his own company.\n\nHe never forgot his childhood dream. In 1939 his helicopter, the VS-300, {3} off the ground for the first time. If Sikorsky had given up after his first failures, modern rescue helicopters {4} so soon. Today an airport in Kyiv is named after him.",
      "items": [
        {
          "options": [
            "whose",
            "who",
            "which",
            "whom"
          ],
          "answer": 0,
          "why": "Після коми потрібне присвійне слово: whose drawings (чиї малюнки). Who і whom стосуються самої людини, а which речей.",
          "hint": "Чиї це були малюнки? Потрібне слово, що показує належність."
        },
        {
          "options": [
            "had built",
            "has built",
            "builds",
            "was built"
          ],
          "answer": 0,
          "why": "By the age of twelve (до дванадцяти років) у минулому: дія завершилася до певного моменту, тому Past Perfect, had built. Was built означало б, що збудували його самого.",
          "hint": "By + момент у минулому: який час потрібен?"
        },
        {
          "options": [
            "teaching",
            "teach",
            "to teach",
            "taught"
          ],
          "answer": 0,
          "why": "Після прийменника by дієслово має форму -ing: by teaching (викладаючи).",
          "hint": "Яка форма дієслова стоїть після прийменника?"
        },
        {
          "options": [
            "got",
            "has got",
            "was getting",
            "gets"
          ],
          "answer": 0,
          "why": "In 1939 і for the first time: одна завершена дія в минулому, Past Simple: got off the ground (піднявся в повітря).",
          "hint": "Подивись на рік на початку речення."
        },
        {
          "options": [
            "might not have appeared",
            "might not appear",
            "did not appear",
            "had not appeared"
          ],
          "answer": 0,
          "why": "If + had given up: третій умовний, уявне минуле. У головній частині might not have + V3: might not have appeared (могли б не з’явитися).",
          "hint": "Після if стоїть Past Perfect. Який це тип умовного речення?"
        }
      ]
    }
  ]
};
