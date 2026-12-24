import type { MockVariant } from './types';

// Пробний НМТ №24 (Murly). Рівень реального НМТ, частина оголошень із фото (photos.ts).
export const VARIANT_24: MockVariant = {
  "id": "24",
  "title": "Пробний НМТ №24",
  "level": "як НМТ",
  "tasks": [
    {
      "kind": "ads",
      "stem": "This advertisement is for people who want to ______.",
      "options": [
        "try a water sport for the first time",
        "stop drinking so much coffee",
        "get advice before a big purchase",
        "learn how to calm a baby",
        "find out more about a popular drink",
        "rent a holiday home by the sea",
        "give a performance with dolls",
        "improve their sense of direction"
      ],
      "items": [
        {
          "poster": {
            "theme": "notice",
            "brand": "STRINGS ATTACHED",
            "title": "A wolf made of an old sock",
            "body": "In the morning you sew, glue and paint. In the afternoon you hide behind a tiny curtain and give your wolf a voice. At six o’clock our youngest visitors arrive to watch.",
            "footer": "Saturday 10:00-19:00 · materials free",
            "icons": [
              "d-smile",
              "d-spark",
              "e-speak",
              "d-heart"
            ],
            "bg": "#F4EFE3",
            "accent": "#5B2A86"
          },
          "answer": 6,
          "why": "Hide behind a tiny curtain (сховаєшся за крихітною завісою), give your wolf a voice (даси вовкові голос), visitors arrive to watch (глядачі приходять дивитися): учасники показують виставу з ляльками, G.",
          "hint": "Що відбувається о шостій годині і хто говорить за вовка?"
        },
        {
          "poster": {
            "theme": "block",
            "brand": "FIRST FOAM SCHOOL",
            "title": "You will fall. That’s the plan.",
            "body": "Nobody stands up on the first try, and nobody laughs. Our instructor stays in the sea beside you and pushes at the right moment. Boards and wetsuits are waiting on the beach.",
            "footer": "Two-hour sessions · swimmers only",
            "icons": [
              "d-bolt",
              "d-smile",
              "d-team",
              "d-spark"
            ],
            "bg": "#CFE8EF",
            "accent": "#0F5C78"
          },
          "answer": 0,
          "why": "Nobody stands up on the first try (ніхто не встає з першої спроби), boards and wetsuits (дошки й гідрокостюми): перше заняття із серфінгу, водний спорт для новачків, A. Пастка F: море є, але житло тут не здають.",
          "hint": "На чому намагається встати людина на фото і чи робила вона це раніше?"
        },
        {
          "poster": {
            "theme": "event",
            "brand": "WISE WHEELS",
            "title": "Love at first sight?",
            "body": "Before you sign anything, let us look under the bonnet. Our mechanics have no cars to sell, so they will tell you honestly whether that shiny bargain is worth your savings.",
            "footer": "We come to the seller with you",
            "icons": [
              "d-auto",
              "d-money",
              "d-bulb",
              "d-team"
            ],
            "bg": "#FFE6C9",
            "accent": "#7A3B00"
          },
          "answer": 2,
          "why": "Before you sign anything (перш ніж щось підписати), worth your savings (чи варто твоїх заощаджень): механіки допомагають вирішити, чи купувати авто, C. Самі вони нічого не продають.",
          "hint": "Що означає «перш ніж підписати» і на що підуть заощадження?"
        },
        {
          "poster": {
            "theme": "warm",
            "brand": "LEAF & KETTLE",
            "title": "One plant, a hundred cups",
            "body": "Green, white, black and smoky: they all come from the same bush. Sip twelve kinds, learn why water should not always boil and discover how a simple leaf once started a rebellion.",
            "footer": "Fridays 17:00 · biscuits included",
            "icons": [
              "d-cup",
              "d-spark",
              "d-heart",
              "e-globe"
            ],
            "bg": "#F2E8CF",
            "accent": "#6B2B12"
          },
          "answer": 4,
          "why": "Come from the same bush (з одного куща), sip twelve kinds (скуштуй дванадцять видів), learn why (дізнайся, чому): зустріч про чай, популярний напій, E. Пастка B: про каву мови немає.",
          "hint": "Що налито в чайники на фото і про що розповідають гостям?"
        },
        {
          "poster": {
            "theme": "fun",
            "brand": "NORTH IS THAT WAY",
            "title": "Phone in the bag!",
            "body": "Lost in your own neighbourhood without a blue dot? Spend a day in the forest with a paper map, a compass and the sun. By evening you will always know where home is.",
            "footer": "Sunday · wear old boots",
            "icons": [
              "e-globe",
              "d-spark",
              "d-bulb",
              "d-smile"
            ],
            "bg": "#DDEFC9",
            "accent": "#335C1A"
          },
          "answer": 7,
          "why": "Lost in your own neighbourhood (губишся у власному районі), map, compass (карта, компас), always know where home is (завжди знатимеш, де дім): тренують уміння орієнтуватися, H.",
          "hint": "Яку проблему без телефона описує перше запитання?"
        }
      ]
    },
    {
      "kind": "reading",
      "title": "Towns in No Hurry",
      "paragraphs": [
        "In 1986 a fast-food restaurant opened near the Spanish Steps in the heart of Rome. Most people joined the queue. A group of angry Italians, led by the journalist Carlo Petrini, came with bowls of home-made pasta and handed it out to passers-by. The restaurant stayed, but the protest gave birth to Slow Food, a movement which defends local dishes and the pleasure of eating without looking at the clock.",
        "Thirteen years later the mayor of a small Tuscan town asked himself a simple question: if food can be slow, why not a whole town? In 1999 Paolo Saturnini and several other mayors founded Cittaslow, which means “slow city”. The network chose a snail carrying buildings on its back as its symbol.",
        "It is not easy to join. A town must have fewer than fifty thousand inhabitants and fulfil dozens of requirements. Is the air clean? Are there benches where people can sit and talk? Do schools serve local food? Are old buildings repaired rather than knocked down? Noise, flashing signs and streets full of cars are all bad news for a candidate.",
        "Slow does not mean old-fashioned, the founders insist. Fast internet is welcome, and so are electric buses. Nobody is asked to give up the washing machine and go back to the river with a basket. The idea is to use technology in order to gain time, and then not to waste this time on hurrying somewhere else.",
        "Critics have their doubts. Some say that a slow town is a nice place for tourists and pensioners, but that young people need jobs, not benches. Others point out a paradox: the more famous a quiet town becomes, the more visitors arrive, and the less quiet it is. A few towns have already had to limit the number of tourist coaches.",
        "Still, the snail keeps moving. Today there are about three hundred slow towns in more than thirty countries, from Poland to South Korea. Perhaps not everyone can live in one of them. But a long dinner without a phone, a walk to work or a chat with a neighbour does not require a certificate from Italy. Slowness, it seems, begins not with a mayor but with a chair in front of your own door."
      ],
      "items": [
        {
          "q": "How did Petrini’s group protest in PARAGRAPH 1?",
          "options": [
            "They closed the restaurant.",
            "They stood in a long queue.",
            "They wrote about it in newspapers.",
            "They offered people traditional food."
          ],
          "answer": 3,
          "why": "Came with bowls of home-made pasta and handed it out (прийшли з мисками домашньої пасти й роздавали її): пригощали традиційною їжею, D. Пастка A: the restaurant stayed (ресторан залишився).",
          "hint": "Що протестувальники принесли в мисках?"
        },
        {
          "q": "What do we learn about Cittaslow from PARAGRAPH 2?",
          "options": [
            "It was inspired by the food movement.",
            "It was started by a journalist.",
            "It was founded in 1986.",
            "It was named after an animal."
          ],
          "answer": 0,
          "why": "If food can be slow, why not a whole town? (якщо їжа може бути повільною, чому не ціле місто?): ідею підказав рух Slow Food, A. Пастка D: равлик це символ, а назва означає «повільне місто».",
          "hint": "Яке запитання поставив собі мер?"
        },
        {
          "q": "Which town could join the network, according to PARAGRAPH 3?",
          "options": [
            "a city with a million inhabitants and clean air",
            "a small town where historic houses are looked after",
            "a small town with bright advertising everywhere",
            "a town of 30,000 people with heavy traffic"
          ],
          "answer": 1,
          "why": "Менш як п’ятдесят тисяч жителів і old buildings repaired rather than knocked down (старі будинки ремонтують, а не зносять): підходить B. A завелике, у C миготливі вивіски, у D забагато машин.",
          "hint": "Перевір кожен варіант: розмір, вивіски, машини, старі будинки."
        },
        {
          "q": "The author mentions the washing machine in PARAGRAPH 4 to show that ______.",
          "options": [
            "rivers in slow towns are clean",
            "people in slow towns wash clothes by hand",
            "modern technology is not a problem for slow towns",
            "electric buses are too expensive"
          ],
          "answer": 2,
          "why": "Nobody is asked to give up the washing machine (ніхто не просить відмовитися від пральної машини): сучасна техніка не заважає повільному життю, C. B прямо заперечено.",
          "hint": "Slow does not mean old-fashioned. Прикладом чого є пральна машина?"
        },
        {
          "q": "What is the “paradox” in PARAGRAPH 5?",
          "options": [
            "Popularity destroys the peace that made the town popular.",
            "Young people do not like sitting on benches.",
            "Pensioners travel more than young people.",
            "Tourist coaches are slower than cars."
          ],
          "answer": 0,
          "why": "The more famous a quiet town becomes... the less quiet it is (що відоміше тихе місто, то менш тихим воно стає): слава руйнує спокій, A. B це інший закид критиків, а не парадокс.",
          "hint": "Прочитай те, що стоїть після двокрапки."
        }
      ]
    },
    {
      "kind": "people",
      "title": "Lessons from Grandparents",
      "stem": "This person ______.",
      "options": [
        "learned to manage money",
        "inherited a business",
        "discovered a family secret",
        "learned a skill that became a profession",
        "learned not to give up",
        "teaches their grandparent something new",
        "cooks from an old family recipe",
        "was taught to be honest"
      ],
      "items": [
        {
          "name": "Irene, 45",
          "text": "Every Friday Irene’s grandfather gave her ten coins and three jars with labels: today, soon and one day. She could eat the first jar, but the third had to stay closed. When the old bicycle she wanted finally cost less than the third jar, she understood the game. Now an adult with a flat of her own, she still has three accounts at the bank, and they have the same names.",
          "answer": 0,
          "why": "Ten coins and three jars (десять монет і три банки) з написами «сьогодні», «скоро», «колись», а тепер three accounts at the bank (три рахунки): вона навчилася розпоряджатися грошима, A.",
          "hint": "Що дівчинка клала в банки і що тепер має з такими самими назвами?"
        },
        {
          "name": "Samuel, 32",
          "text": "Samuel spent his summers in his grandmother’s garden shed, where she repaired violins for half the county. He was allowed to sweep the floor, then to hold the glue, and at twelve to choose the wood. She closed the shed when her eyes became weak, and the tools went to a museum. Samuel studied law for a year, left it, and today musicians from three countries send him their broken instruments.",
          "answer": 3,
          "why": "Бабуся ремонтувала скрипки, а тепер musicians send him their broken instruments (музиканти надсилають йому зламані інструменти): уміння стало професією, D. Пастка B: майстерню закрито, а інструменти пішли в музей, успадковувати було нічого.",
          "hint": "Чим Семюел заробляє і де він цього навчився?"
        },
        {
          "name": "Nadia, 19",
          "text": "Nadia’s grandmother is seventy-eight and has decided that she is not going to be left behind. On Sundays the two of them sit on the sofa with a tablet. Last month it was video calls, this month it is online maps, and the old lady has already “walked” around the village where she was born. “She asks a hundred questions and writes everything in a notebook,” Nadia laughs. “I have never had such a serious student.”",
          "answer": 5,
          "why": "I have never had such a serious student (у мене ще не було такого серйозного учня): це онука вчить бабусю користуватися планшетом, F. Тут ролі навпаки, ніж в інших текстах.",
          "hint": "Хто в цій парі ставить запитання й пише в зошит?"
        },
        {
          "name": "Peter, 27",
          "text": "When Peter was nine, he lost a race and announced that he would never run again. His grandfather did not argue. He just took him to the same field every evening and walked slowly beside him, saying, “One more tree.” One tree became ten, and ten became a kilometre. Peter has never won a medal and does not expect to. But last spring, when his first company failed, he heard the same quiet voice and opened a second one.",
          "answer": 4,
          "why": "One more tree (ще одне дерево), а коли компанія прогоріла, opened a second one (відкрив другу): дідусь навчив не здаватися, E. Пастка B: компанії він створив сам, а не успадкував.",
          "hint": "Що зробив Пітер, коли його перша компанія закрилася?"
        },
        {
          "name": "Teresa, 36",
          "text": "The notebook is brown, the pages are stained with oil, and half of the words are impossible to read. “A little flour,” it says, “and bake until it smells right.” It took Teresa two years and many black cakes to understand what her great-grandmother had meant. Now the whole street knows when it is Saturday at Teresa’s. Restaurants have asked her for the instructions, but she only smiles and points at the notebook.",
          "answer": 6,
          "why": "Flour, bake (борошно, пекти), notebook of her great-grandmother (зошит прабабусі): вона пече за старим родинним рецептом, G. Пастка C: рецепт вона тримає при собі, але жодної родинної таємниці не відкривала.",
          "hint": "Що записано в коричневому зошиті з плямами олії?"
        },
        {
          "name": "Felix, 41",
          "text": "After the funeral Felix was asked to empty his grandfather’s desk. Under the last drawer there was a second one, and in it a bundle of letters from Argentina. The man who had told everyone that he had never left his village had, in fact, spent four years as a sailor and had almost married a dancer in Buenos Aires. Felix read until morning. He is now writing to a woman who has the same unusual surname.",
          "answer": 2,
          "why": "Під шухлядою була друга, в ній листи: дідусь had, in fact, spent four years as a sailor (насправді чотири роки був моряком): Фелікс відкрив родинну таємницю, C. Пастка H: дідусь якраз не був відвертим.",
          "hint": "Що було під останньою шухлядою і чого родина не знала?"
        }
      ]
    },
    {
      "kind": "gapped",
      "title": "Stop, Wait, Go",
      "text": "The first traffic light in the world appeared in London in December 1868, {0}. The streets near the Houses of Parliament were so full of horses and carriages that crossing them was dangerous. An engineer called John Peake Knight decided to use a system {1}.\n\nHis signal was a tall post with arms that moved up and down. At night, when the arms could not be seen, {2}. A policeman stood next to it and turned it by hand. The invention did not live long: a few weeks later the gas exploded, {3}. London returned to the idea only in the 1920s.\n\nElectric traffic lights were born in the United States, {4}. In 1914 one of them was installed in Cleveland. It had only two colours and a bell that warned drivers before the light changed. The yellow light was added a little later.\n\nAnd why red for “stop”? Railways had used it long before cars, {5}. Red light is also scattered by the air less than other colours, which means that it can be noticed from a long distance.",
      "options": [
        "where the number of cars was growing quickly",
        "that already worked on the railways",
        "long before the first cars were seen in the city",
        "because people have always connected it with danger",
        "so nobody had to stop any more",
        "and the policeman was badly hurt",
        "red and green gas lamps were used",
        "which was painted in seven colours"
      ],
      "items": [
        {
          "answer": 2,
          "why": "1868 рік, на вулицях коні й карети: long before the first cars were seen (задовго до появи перших машин), C.",
          "hint": "Хто їздив вулицями в 1868 році?"
        },
        {
          "answer": 1,
          "why": "A system that already worked on the railways (система, яка вже працювала на залізниці), B. В останньому абзаці теж є залізниця: вона використовувала червоний задовго до машин.",
          "hint": "Звідки інженер міг узяти готову систему сигналів? Зазирни в останній абзац."
        },
        {
          "answer": 6,
          "why": "Уночі руки не видно, тому red and green gas lamps were used (використовували червоні й зелені газові лампи), G. Далі йдеться про вибух газу. Після коми потрібне головне речення.",
          "hint": "Чому потім вибухнув саме газ?"
        },
        {
          "answer": 5,
          "why": "The gas exploded, and the policeman was badly hurt (газ вибухнув, і поліціянта сильно поранило), F. Поліціянт стояв поруч, тому про винахід забули на десятиліття.",
          "hint": "Хто стояв поруч зі світлофором, коли стався вибух?"
        },
        {
          "answer": 0,
          "why": "The United States, where the number of cars was growing quickly (США, де кількість машин швидко зростала), A. Where стосується місця.",
          "hint": "Чому електричні світлофори були потрібні саме в США?"
        },
        {
          "answer": 3,
          "why": "Червоний обрали because people have always connected it with danger (бо люди завжди пов’язували його з небезпекою), D. Це відповідь на питання Why red?",
          "hint": "Абзац починається з «чому». Де серед варіантів причина?"
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "lexis",
      "title": "Travelling Light",
      "text": "Have you ever carried a heavy suitcase up the stairs of an old hotel and promised yourself that next time everything would be different? The secret of travelling light is to pack only what you will really {0}, not what you might want one day.\n\nStart with a list and be strict. Choose clothes that go well {1} each other, so that three T-shirts and two pairs of trousers can turn into many different outfits. Roll them instead of folding: this way they {2} up less space. Wear your heaviest shoes on the plane, and leave some room for souvenirs.\n\nPeople who travel with one small bag say it {3} them time and nerves: they do not wait for their luggage, and the airline cannot {4} it. Most importantly, they learn how little a person needs to be happy.",
      "items": [
        {
          "options": [
            "need",
            "must",
            "require of",
            "owe"
          ],
          "answer": 0,
          "why": "Need: потребувати. Pack only what you will really need (бери лише те, що справді знадобиться). Must не вживається з will, owe означає «бути винним».",
          "hint": "Протиставлення: не те, що захочеться, а те, що справді..."
        },
        {
          "options": [
            "with",
            "to",
            "for",
            "by"
          ],
          "answer": 0,
          "why": "Go well with something: пасувати до чогось. Сталий прийменник with.",
          "hint": "Який прийменник стоїть після go well?"
        },
        {
          "options": [
            "take",
            "bring",
            "make",
            "hold"
          ],
          "answer": 0,
          "why": "Take up space: займати місце. Make up: вигадувати або миритися, bring up: виховувати, hold up: затримувати.",
          "hint": "Фразове дієслово з up про місце у валізі."
        },
        {
          "options": [
            "saves",
            "wins",
            "keeps",
            "rescues"
          ],
          "answer": 0,
          "why": "Save somebody time: заощаджувати комусь час. Win time так не кажуть, rescue рятує людей.",
          "hint": "Час в англійській не виграють, а..."
        },
        {
          "options": [
            "lose",
            "miss",
            "loose",
            "fail"
          ],
          "answer": 0,
          "why": "Lose luggage: загубити багаж. Loose прикметник «вільний, нещільний», miss означає «пропустити».",
          "hint": "Чого найбільше боїмося, коли здаємо валізу?"
        }
      ]
    },
    {
      "kind": "cloze",
      "focus": "grammar",
      "title": "Kvitka Cisyk",
      "text": "Kvitka Cisyk was born in New York in 1953 into a family of Ukrainian emigrants. Her father, a violinist, began {0} her to play when she was five, but later she chose singing.\n\nMillions of Americans knew her voice, although {1} of them knew her name. She sang in advertisements for some of {2} companies in the country. If you turned on the radio in the 1980s, you could hardly avoid hearing her.\n\nBut her dream was different. She wanted {3} Ukrainian songs in a modern way, and her family paid for the recordings themselves. Two albums {4} in 1980 and 1989. Kvitka died in 1998, a few days before her forty-fifth birthday, and visited Ukraine only once. Today her “Two Colours” is loved by people who were not even born when it was recorded.",
      "items": [
        {
          "options": [
            "teaching",
            "teach",
            "taught",
            "to teaching"
          ],
          "answer": 0,
          "why": "Після began вживаємо -ing або інфінітив із to. З варіантів правильна форма teaching.",
          "hint": "Began + яка форма дієслова?"
        },
        {
          "options": [
            "few",
            "little",
            "a little",
            "much"
          ],
          "answer": 0,
          "why": "Them це люди, злічуване: few of them (мало хто з них). Little і much вживаємо з незлічуваним.",
          "hint": "Людей можна порахувати. Яке слово означає «мало хто»?"
        },
        {
          "options": [
            "the largest",
            "larger",
            "the larger",
            "most large"
          ],
          "answer": 0,
          "why": "Some of + найвищий ступінь: some of the largest companies (одні з найбільших компаній). Large коротке слово, тому -est.",
          "hint": "У країні: порівнюємо з усіма. Який ступінь?"
        },
        {
          "options": [
            "to sing",
            "sing",
            "singing",
            "to singing"
          ],
          "answer": 0,
          "why": "Want to do something: після want інфінітив із to, wanted to sing.",
          "hint": "Want + ... : згадай найпростіше правило."
        },
        {
          "options": [
            "were released",
            "released",
            "have been released",
            "are released"
          ],
          "answer": 0,
          "why": "Альбоми самі себе не випускають: пасив. Є роки 1980 і 1989, тому Past Simple: were released.",
          "hint": "Подивись на роки і подумай, хто виконує дію."
        }
      ]
    }
  ]
};
