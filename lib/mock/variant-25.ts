import type { MockVariant } from './types';

// Пробний НМТ №25 (Murly). Рівень реального НМТ, частина оголошень із фото (photos.ts).
export const VARIANT_25: MockVariant = {
  "id": "25",
  "title": "Пробний НМТ №25",
  "level": "як НМТ",
  "tasks": [
    {
      "kind": "ads",
      "stem": "This advertisement is for people who want to ______.",
      "options": [
        "read a book without choosing it",
        "have a problem with a plant solved",
        "decorate their garden",
        "make an object from hot glass",
        "learn to swim faster",
        "get a haircut at home",
        "walk around the city with a guide",
        "move to another flat"
      ],
      "items": [
        {
          "poster": {
            "theme": "warm",
            "brand": "THE GREEN DOCTOR",
            "title": "Yellow leaves? Don’t panic!",
            "body": "Too much water, too little sun or a tiny hungry insect? Bring the patient in a box or send three photos. We will find the cause and write a list of things to do at home.",
            "footer": "Mon-Sat 9:00-18:00 · first visit £5",
            "icons": [
              "d-heart",
              "d-bulb",
              "d-smile",
              "d-spark"
            ],
            "bg": "#E8F3DC",
            "accent": "#2F5E1E"
          },
          "answer": 1,
          "why": "Yellow leaves (жовте листя), too much water, too little sun (забагато води, замало сонця): «пацієнт» тут кімнатна рослина, а «лікар» розв’язує її проблему, B. Пастка C: сад ніхто не прикрашає.",
          "hint": "Хто на фото «пацієнт» і що з ним не так?"
        },
        {
          "poster": {
            "theme": "notice",
            "brand": "CORNER BOOKSHOP",
            "title": "A blind date you won’t regret",
            "body": "We have wrapped forty novels in brown paper. No title, no author, only three words on the front, such as “snow, secret, laughter”. Pick one, take it home and trust us.",
            "footer": "£6 each · all February",
            "icons": [
              "e-book",
              "d-heart",
              "d-spark",
              "d-smile"
            ],
            "bg": "#F4EFE3",
            "accent": "#9C2B45"
          },
          "answer": 0,
          "why": "Wrapped in brown paper (загорнуті в папір), no title, no author (без назви й автора): читач бере книжку наосліп, не обираючи її, A. Date тут жарт: побачення з книжкою.",
          "hint": "З ким насправді це «побачення»?"
        },
        {
          "poster": {
            "theme": "block",
            "brand": "FURNACE LANE STUDIO",
            "title": "It starts at 1,100 degrees",
            "body": "Blow gently into a long pipe and watch a glowing drop turn into a bowl. A master stands next to you all the time. Your work cools overnight, so you can collect it the next day.",
            "footer": "From age 16 · no loose clothes",
            "icons": [
              "e-flame",
              "d-spark",
              "d-team",
              "d-bulb"
            ],
            "bg": "#FFE3CC",
            "accent": "#8C2F0B"
          },
          "answer": 3,
          "why": "Blow into a long pipe (дмухай у довгу трубку), a glowing drop turns into a bowl (розпечена крапля стає мискою): гості роблять річ із гарячого скла, D.",
          "hint": "Що це за розпечений матеріал на фото, у який дмухають через трубку?"
        },
        {
          "poster": {
            "theme": "event",
            "brand": "BOXES & CO.",
            "title": "Forty-two boxes and a cactus?",
            "body": "We wrap your plates, carry your sofa down five floors and put everything back where you point. You only need to say goodbye to the neighbours and hello to the new ones.",
            "footer": "Seven days a week · free price check",
            "icons": [
              "d-home",
              "d-team",
              "d-auto",
              "d-smile"
            ],
            "bg": "#DCE6F7",
            "accent": "#24406F"
          },
          "answer": 7,
          "why": "Carry your sofa down five floors (знесемо диван з п’ятого поверху), goodbye to the neighbours and hello to the new ones (попрощатися із сусідами й привітатися з новими): допомога з переїздом, H. Кактус лише одна з речей (не B).",
          "hint": "Чому сусіди будуть нові?"
        },
        {
          "poster": {
            "theme": "fun",
            "brand": "SHADOWS & LEGENDS",
            "title": "You pass this door every day...",
            "body": "...but do you know who hid behind it in 1902? Follow our lantern through twelve quiet streets and hear stories that are not in any schoolbook. Comfortable shoes, please.",
            "footer": "Starts at the old clock · 20:30",
            "icons": [
              "d-spark",
              "e-speak",
              "d-clock",
              "d-bulb"
            ],
            "bg": "#E6DCF5",
            "accent": "#40246B"
          },
          "answer": 6,
          "why": "Follow our lantern through twelve quiet streets (йди за нашим ліхтарем дванадцятьма вулицями), hear stories (слухай історії): прогулянка містом з екскурсоводом, G.",
          "hint": "Навіщо зручне взуття і за чиїм ліхтарем ідуть гості?"
        }
      ]
    },
    {
      "kind": "reading",
      "title": "Can You Learn to Be Lucky?",
      "paragraphs": [
        "We all know someone who finds money in the street, meets the right person on a train and gets the last ticket for the concert. And we know someone else whose toast always lands on the floor, butter side down. Are some people simply born lucky? The British psychologist Richard Wiseman spent years looking for an answer, and what he found was more useful than any magic charm.",
        "Wiseman placed advertisements in newspapers and invited people who considered themselves very lucky or very unlucky. Hundreds replied. First he checked whether the lucky ones could predict lottery numbers. They could not. In games of pure chance, both groups did equally badly. Whatever their secret was, it had nothing to do with special powers.",
        "Then he gave everyone a newspaper and asked them to count the photographs in it. The unlucky people needed about two minutes. Many of the lucky ones needed only a few seconds. The reason was on the second page, where a message in huge letters said: “Stop counting. There are 43 photographs in this newspaper.” The unlucky people had been too busy counting to notice it.",
        "This, Wiseman believes, is how most luck works. Anxious people look so hard for one thing that they do not see anything else. They go to a party to find the perfect partner and miss the chance to make good friends. Lucky people are more relaxed. They talk to strangers in queues, take a new way home and say yes to strange invitations, so more things simply happen to them.",
        "There was another difference. When something bad happened, lucky people did not see it as the end of the story. Imagine that you break your leg on the stairs. An unlucky person says, “Why does it always happen to me?” A lucky one says, “I could have broken my neck.” The accident is the same, but the second person will be back on his feet sooner.",
        "In the last part of his research Wiseman asked volunteers to behave like lucky people for a month: to change their routines, to listen to their feelings and to write down the good things that happened each day. At the end, most of them said they felt happier and, yes, luckier. The toast probably still fell. They had just stopped looking at the floor."
      ],
      "items": [
        {
          "q": "Why did Wiseman ask people about lottery numbers in PARAGRAPH 2?",
          "options": [
            "to help them to win money",
            "to choose people for his advertisements",
            "to see if lucky people had unusual abilities",
            "to show that unlucky people are better at maths"
          ],
          "answer": 2,
          "why": "Він перевіряв, чи вміють щасливчики вгадувати числа, і зробив висновок: nothing to do with special powers (особливі здібності ні до чого). Отже, метою було перевірити здібності, C.",
          "hint": "Прочитай висновок у кінці абзацу про special powers."
        },
        {
          "q": "Why were many lucky people faster in the experiment in PARAGRAPH 3?",
          "options": [
            "They noticed the message.",
            "They counted more quickly.",
            "They were given a shorter newspaper.",
            "They had seen the newspaper before."
          ],
          "answer": 0,
          "why": "На другій сторінці великими літерами було написано відповідь, і щасливчики її помітили, A. Невдахи were too busy counting to notice it (були надто зайняті лічбою). Швидкість лічби (B) ні до чого.",
          "hint": "Що було написано на другій сторінці й хто це побачив?"
        },
        {
          "q": "According to PARAGRAPH 4, lucky people ______.",
          "options": [
            "always know what they are looking for",
            "avoid talking to people they don’t know",
            "go to parties to find a partner",
            "are open to new experiences"
          ],
          "answer": 3,
          "why": "Talk to strangers, take a new way home, say yes to strange invitations (говорять з незнайомцями, ходять новою дорогою, погоджуються на дивні запрошення): вони відкриті до нового, D. C описує тривожних людей.",
          "hint": "Що спільного в новій дорозі додому й дивних запрошеннях?"
        },
        {
          "q": "The example of the broken leg in PARAGRAPH 5 shows that lucky people ______.",
          "options": [
            "have fewer accidents",
            "look at problems in a more positive way",
            "feel less pain",
            "blame other people"
          ],
          "answer": 1,
          "why": "I could have broken my neck (я міг зламати шию): щасливчик бачить, що могло бути гірше, тобто дивиться на проблему позитивніше, B. A хибне: the accident is the same (нещасний випадок той самий).",
          "hint": "Порівняй дві репліки після однакової пригоди."
        },
        {
          "q": "What does the last sentence of the text mean?",
          "options": [
            "The volunteers stopped eating toast.",
            "The volunteers learned to hold their toast.",
            "The volunteers paid less attention to small failures.",
            "The volunteers became more careful."
          ],
          "answer": 2,
          "why": "Тост, мабуть, і далі падав, але люди stopped looking at the floor (перестали дивитися на підлогу): вони менше зважали на дрібні невдачі, C. Це образ, а не розповідь про їжу.",
          "hint": "Тост і далі падає. Що ж тоді змінилося?"
        }
      ]
    },
    {
      "kind": "people",
      "title": "While the City Sleeps",
      "stem": "This person ______.",
      "options": [
        "is going to change their job soon",
        "studies during working hours",
        "works at night because of a health problem",
        "is afraid of being alone",
        "loves the silence at work",
        "started this work by chance",
        "works at night to be with their children during the day",
        "works together with an animal"
      ],
      "items": [
        {
          "name": "Gloria, 36",
          "text": "Gloria puts bread in the oven at two in the morning and is home by eight. She takes her twins to school, sleeps until they finish and is at the gate when the bell rings. “I see every drawing and every broken knee,” she says. The bakery has offered her the morning shift twice, with better pay. Both times she thanked the manager and said no: in five years, perhaps, when the boys no longer want to hold her hand.",
          "answer": 6,
          "why": "At the gate when the bell rings (біля воріт, коли дзвонить дзвоник), I see every drawing (бачу кожен малюнок): вона обрала ніч, щоб удень бути з дітьми, G. Пастка A: від іншої зміни вона відмовилася.",
          "hint": "Чому Глорія двічі відмовилася від ранкової зміни?"
        },
        {
          "name": "Bruno, 58",
          "text": "Bruno walks around an empty shopping centre eleven times a night. Escalators stand still, shop dolls stare into the dark, and somewhere a fridge hums. New guards often ask to be moved after a week. Bruno, who grew up with six brothers and drove a taxi for twenty years, cannot understand them. “All my life somebody was talking,” he says. “Here I can finally hear myself think.”",
          "answer": 4,
          "why": "All my life somebody was talking... here I can finally hear myself think (усе життя хтось говорив, а тут я нарешті чую власні думки): він любить тишу, E. Пастка D: самотності бояться новачки, а не він.",
          "hint": "Чого Бруно не мав ні вдома, ні в таксі?"
        },
        {
          "name": "Aisha, 23",
          "text": "The night desk of a small hotel is quiet after one o’clock. Aisha answers a call or two, finds a phone charger for a sleepy guest and then opens a thick book about bones. In June she has six medical exams. Her boss knows and has even put a better lamp on the desk. She is not planning to leave: the job will feed her for the next four years, until she can finally wear a white coat.",
          "answer": 1,
          "why": "Opens a thick book about bones (відкриває товсту книжку про кістки), six medical exams (шість медичних іспитів): вона навчається просто на роботі, B. Пастка A: she is not planning to leave (не планує йти).",
          "hint": "Що Аїша робить між дзвінками гостей?"
        },
        {
          "name": "Colin, 44",
          "text": "Colin’s partner has four legs, a better nose than any machine and a weakness for cheese. Every night the two of them check the railway station before the first train. Zara runs ahead, sniffs under the benches and sits down if something is wrong. In six years it has happened only twice, and both times it was a forgotten lunch. When Zara retires next spring, she will move to Colin’s sofa, and he will train a young colleague for her place.",
          "answer": 7,
          "why": "Partner has four legs (напарник має чотири лапи), sniffs (нюхає): він працює разом із собакою, H. Пастка A: іде на відпочинок собака, а Колін лишається й навчатиме нового.",
          "hint": "Хто така Зара і скільки в неї лап?"
        },
        {
          "name": "Marina, 31",
          "text": "One evening Marina went to a radio station to return an umbrella that a journalist had left in her café. The night presenter had lost his voice, the producer was in panic, and somebody pushed her in front of the microphone “just to read the weather”. She read it, laughed at her own mistake, and people began to call. That was six years ago. The café has a new waitress, and the umbrella is still in the studio.",
          "answer": 5,
          "why": "Прийшла повернути парасольку, а її посадили до мікрофона just to read the weather (лише прочитати погоду), і так шість років: вона почала цю роботу випадково, F. A не підходить: роботу вона змінила давно.",
          "hint": "Навіщо Марина того вечора прийшла на радіо?"
        },
        {
          "name": "Leo, 39",
          "text": "For twelve years Leo has cleaned the glass of the city’s tallest towers, always after midnight, when the offices are dark. He knows the skyline better than any pilot. But his knees have begun to complain, and his daughter has started to ask why he yawns at her concerts. In April he will hand in his ropes and open a small shop that sells kites. “I’ll still be looking up,” he smiles, “but from the ground.”",
          "answer": 0,
          "why": "In April he will hand in his ropes and open a small shop (у квітні здасть мотузки й відкриє крамничку): скоро змінить роботу, A. Пастка C: коліна болять через роботу, а не вночі він працює через хворобу.",
          "hint": "Що Лео планує зробити у квітні?"
        }
      ]
    },
    {
      "kind": "gapped",
      "title": "The Little Black Stamp",
      "text": "Before 1840, sending a letter in Britain was expensive and complicated. The price depended on the distance and the number of pages, and it was usually paid by the person {0}. Many people simply refused to take their letters. Some families even used secret signs on the envelope, {1}.\n\nA teacher named Rowland Hill suggested a simple solution. A letter should cost one penny, {2}, and the sender should pay in advance. To prove that the money had been paid, a small piece of paper with glue on the back would be put on the envelope.\n\nThe first stamp, the Penny Black, went on sale on 1 May 1840. It showed the young Queen Victoria, {3}. In the first year the number of letters more than doubled.\n\nThere was one small problem. The stamps were printed on large sheets without holes, {4}. The little holes that we know today appeared only in the 1850s.\n\nOther countries soon copied the idea and printed their names on their stamps. Britain never did, {5}. Even today, it is the only country whose stamps do not carry its name.",
      "options": [
        "so post offices had to cut them with scissors",
        "who received the letter",
        "because it had been the first",
        "no matter how far it travelled",
        "whose picture can still be seen on it",
        "which is why letters were longer",
        "so that nobody had to pay to understand the message",
        "although nobody bought it"
      ],
      "items": [
        {
          "answer": 1,
          "why": "Paid by the person who received the letter (платив той, хто отримував листа), B. Тому далі: люди відмовлялися забирати листи.",
          "hint": "Хто міг відмовитися забрати листа?"
        },
        {
          "answer": 6,
          "why": "Таємні знаки на конверті, so that nobody had to pay to understand the message (щоб зрозуміти повідомлення, не платячи), G. So that показує мету.",
          "hint": "Навіщо родини ставили знаки просто на конверті?"
        },
        {
          "answer": 3,
          "why": "One penny, no matter how far it travelled (один пенні, хоч би як далеко йшов лист), D. Раніше ціна залежала від відстані, це протиставлення.",
          "hint": "Від чого ціна залежала раніше, а тепер ні?"
        },
        {
          "answer": 4,
          "why": "Queen Victoria, whose picture can still be seen on it (королева Вікторія, чий портрет досі видно на ній), E. Варіант H хибний: листів стало вдвічі більше.",
          "hint": "Після імені людини. Яке слово означає «чий»?"
        },
        {
          "answer": 0,
          "why": "Аркуші без дірочок, so post offices had to cut them with scissors (тож на пошті різали їх ножицями), A. Це наслідок проблеми.",
          "hint": "Як відокремити марку, якщо немає дірочок?"
        },
        {
          "answer": 2,
          "why": "Британія не друкує назву, because it had been the first (бо була першою), C. Коли марка одна на світ, пояснювати, чия вона, не треба.",
          "hint": "Чому першій країні не треба було підписувати марку?"
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "lexis",
      "title": "A Summer as a Volunteer",
      "text": "More and more students decide to {0} their summer holidays as volunteers. They count turtles in Greece, paint schools in Portugal or teach English in small villages. You do not earn any money, but you usually get free meals and a place to stay, and you come home full of stories.\n\nBefore you fill in the application {1}, ask yourself why you want to go. If you only need photos for the internet, stay at home. Real volunteering is hard work, and you may feel tired and homesick. On the other {2}, you will meet people from all over the world and discover what you are good at.\n\nChoose the organisation carefully. Read what former volunteers say and find out what your money is spent {3}. A good project is one that local people really need. And do not forget: you are a guest, so try to {4} at least a few words of their language.",
      "items": [
        {
          "options": [
            "spend",
            "pass by",
            "waste",
            "cost"
          ],
          "answer": 0,
          "why": "Spend holidays: проводити канікули. Waste означає «марнувати», cost «коштувати».",
          "hint": "Яке дієслово означає «проводити» час?"
        },
        {
          "options": [
            "form",
            "formula",
            "blank space",
            "figure"
          ],
          "answer": 0,
          "why": "Application form: анкета, заява. Fill in a form: заповнити бланк. Blank в англійській означає «порожній».",
          "hint": "Fill in a ... : що заповнюють, коли подають заявку?"
        },
        {
          "options": [
            "hand",
            "side",
            "way",
            "part"
          ],
          "answer": 0,
          "why": "On the other hand: з іншого боку, сталий вислів для протиставлення. Дослівно «на іншій руці».",
          "hint": "Англійською «з іншого боку» буквально згадує частину тіла."
        },
        {
          "options": [
            "on",
            "for",
            "at",
            "with"
          ],
          "answer": 0,
          "why": "Spend money on something: витрачати гроші на щось. У питанні прийменник лишається в кінці: what your money is spent on.",
          "hint": "Spend money + який прийменник?"
        },
        {
          "options": [
            "learn",
            "study up",
            "teach",
            "know about"
          ],
          "answer": 0,
          "why": "Learn a few words: вивчити кілька слів. Teach означає «навчати когось», а гість сам учить мову.",
          "hint": "Гість навчає чи сам вивчає слова?"
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "grammar",
      "title": "The Sydney Opera House",
      "text": "The Sydney Opera House is one of the most famous buildings in the world. In 1957 a young Danish architect, Jørn Utzon, won the competition to design it. He {0} Australia before and had studied the place only on maps and photographs.\n\nThe building was supposed {1} in four years, but the roof turned out to be a real puzzle. Nobody knew how {2} such huge white shells. Utzon said later that the answer had come to him while he {3} an orange: all the parts could be cut from one ball.\n\nThe work took fourteen years and cost many times more than planned. After arguments with the government Utzon left the project in 1966. The building was opened in 1973, but the architect never returned to see it. {4} he did not finish it himself, the world remembers it as his masterpiece.",
      "items": [
        {
          "options": [
            "had never visited",
            "has never visited",
            "never visits",
            "was never visiting"
          ],
          "answer": 0,
          "why": "Before про час до 1957 року: дія до іншого моменту в минулому, тому Past Perfect: had never visited (доти ніколи не бував).",
          "hint": "Слово before у минулому і далі had studied. Який час?"
        },
        {
          "options": [
            "to be finished",
            "to finish",
            "finishing",
            "be finished"
          ],
          "answer": 0,
          "why": "Was supposed to + інфінітив, а будівлю завершують люди, тому пасив: to be finished (мала бути завершена).",
          "hint": "Будівля сама себе завершує чи її завершують?"
        },
        {
          "options": [
            "to build",
            "build",
            "building",
            "built"
          ],
          "answer": 0,
          "why": "Knew how + інфінітив із to: how to build (як збудувати).",
          "hint": "Know how ... : яка форма йде після питального слова?"
        },
        {
          "options": [
            "was peeling",
            "peels",
            "has peeled",
            "had been peeled"
          ],
          "answer": 0,
          "why": "While описує тривалу дію, під час якої щось сталося: Past Continuous, while he was peeling an orange (поки чистив апельсин).",
          "hint": "While + дія в процесі в минулому."
        },
        {
          "options": [
            "Although",
            "Because",
            "Despite",
            "However"
          ],
          "answer": 0,
          "why": "Протиставлення двох речень: Although he did not finish it (хоча він його не завершив). Після despite потрібен іменник або -ing, however відокремлюють комою.",
          "hint": "Дві частини суперечать одна одній, і далі йде повне речення."
        }
      ]
    }
  ]
};
