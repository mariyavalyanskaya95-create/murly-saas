// Бібліотека, пакет 10: веселі уроки, щоб обговорити й посміятися (діти A1-A2, підлітки B1, дорослі B2-C1).
// Самі уроки: інтерактивні сторінки public/game-lessons/lib-*.html з пультом учителя.
import type { Plan } from '../lesson';
import { makeHelpers } from './helpers';

const { h, t } = makeHelpers('b10');

export const BATCH_10: Plan[] = [
  {
    id: 'lib-kids-silly-monster', title: "My silly monster", level: 'A1', age: 'kids', topic: "Частини тіла", color: 'lime', source: 'murly',
    focus: ['Vocabulary', 'Grammar', 'Reading', 'Speaking'],
    aims: "Вивчимо частини тіла і повторимо кольори та числа\nНавчимося казати, що є у монстра: has got / hasn’t got\nПограємо в «Намалюй мого монстра» на слух\nПридумаємо й опишемо власного кумедного монстра",
    duration: 60,
    blocks: [
      h("My silly monster"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-silly-monster.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up і Look and talk: смішні обличчя та іграшкові монстри\n2. Vocabulary: 13 частин тіла, гра Simon says\n3. Grammar: has got / hasn’t got, have got\n4. Reading: смішна історія Bob goes to school\n5. Listening game: Draw my monster (диктант-малюнок)\n6. Speaking: суперечки про монстрів\n7. Game: Monster maker, малюємо монстра за картками\n8. Wrap-up: опис свого монстра\n9. Extra practice: вправи і загадки про тіло\n10. Homework plus"),
    ],
  },
  {
    id: 'lib-kids-pirate-treasure', title: "Pirate treasure hunt", level: 'A2', age: 'kids', topic: "Прийменники місця", color: 'mustard', source: 'murly',
    focus: ['Vocabulary', 'Grammar', 'Reading', 'Speaking'],
    aims: "Вивчимо слова про піратський корабель і прийменники місця\nНавчимося описувати, де що лежить: there is / there are + in, on, under, next to, between, behind, in front of\nПограємо в пошук скарбу за картою: go straight on, turn left, turn right\nПрочитаємо смішну історію про незграбного кота-пірата",
    duration: 60,
    blocks: [
      h("Pirate treasure hunt"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-pirate-treasure.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up і Look and talk: сховані скарби та юні пірати\n2. Vocabulary: 13 піратських слів, гра Pirate says\n3. Grammar: in, on, under, next to, between, behind, in front of\n4. Grammar: there is / there are, Is there...? Are there...?\n5. Reading: історія про незграбного кота-пірата\n6. Look and describe: безлад у каюті капітана\n7. Game: Treasure map, ходимо за вказівками\n8. Speaking: суперечки про піратів і безлад\n9. Wrap-up: опис своєї кімнати\n10. Extra practice: вправи і піратські загадки\n11. Homework plus"),
    ],
  },
  {
    id: 'lib-kids-funny-jobs', title: "Funny jobs", level: 'A2', age: 'kids', topic: "Професії", color: 'sky', source: 'murly',
    focus: ['Vocabulary', 'Grammar', 'Reading', 'Speaking'],
    aims: "Вивчимо назви професій, зокрема справжні дивні роботи\nНавчимося розповідати про чужу роботу: he works, she does, he doesn’t\nПрочитаємо смішну історію про день тестувальника водяних гірок\nПограємо в «Guess the job» і посперечаємося, чи взяли б ми таку роботу",
    duration: 60,
    blocks: [
      h("Funny jobs"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-funny-jobs.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Vocabulary\n3. Grammar: he works, she doesn’t\n4. Reading: a day of a water slide tester\n5. Look and talk\n6. Game: Guess the job\n7. Speaking: Would you do this job?\n8. Wrap-up\n9. Extra practice\n10. Homework plus"),
    ],
  },
  {
    id: 'lib-kids-party-disaster', title: "Birthday party disaster", level: 'A2', age: 'kids', topic: "День народження", color: 'tomato', source: 'murly',
    focus: ['Vocabulary', 'Grammar', 'Reading', 'Speaking'],
    aims: "Вивчимо слова про день народження і вечірку\nПрочитаємо смішну історію, де на святі все пішло не так\nНавчимося розповідати про минуле: was / were, played, ate, fell, broke, came\nПерекажемо історію за картинками і посперечаємося, якою буває найкраща і найгірша вечірка",
    duration: 60,
    blocks: [
      h("Birthday party disaster"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-party-disaster.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Vocabulary\n3. Reading: The best worst party\n4. Grammar: Past Simple\n5. Story in pictures\n6. Look and talk\n7. Game: Party disaster chain\n8. Speaking: the best and the worst party\n9. Wrap-up\n10. Extra practice\n11. Homework plus"),
    ],
  },
  {
    id: 'lib-teens-would-you-rather', title: "Would you rather...?", level: 'B1', age: 'teens', topic: "Уява і вибір · Speaking", color: 'pink', source: 'murly',
    focus: ['Speaking', 'Grammar', 'Vocabulary', 'Reading'],
    aims: "Обговоримо кумедні дилеми і навчимося захищати свій вибір\nВивчимо Second Conditional: If I could..., I would...\nНавчимося обирати з would rather: I’d rather... than...\nПрочитаємо історію про підлітка, який тиждень казав «так» усьому",
    duration: 60,
    blocks: [
      h("Would you rather...?"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-would-you-rather.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: this or that (5 хв)\n2. Vocabulary: дилеми і суперсили (8 хв)\n3. Grammar: Second Conditional (9 хв)\n4. Grammar: would rather (6 хв)\n5. Reading: Seven days of yes (10 хв)\n6. Look and talk: два місця (4 хв)\n7. Speaking: захисти свій вибір (7 хв)\n8. Game: турнір дилем (8 хв)\n9. Wrap-up: власна дилема (3 хв)\n10. Homework"),
    ],
  },
  {
    id: 'lib-teens-embarrassing-moments', title: "Embarrassing moments", level: 'B1', age: 'teens', topic: "Смішні історії · Speaking", color: 'sky', source: 'murly',
    focus: ['Speaking', 'Grammar', 'Vocabulary', 'Reading'],
    aims: "Розповімо кумедні незручні історії, але по-доброму\nПовторимо Past Simple і Past Continuous: I was walking when I fell...\nНавчимося реагувати на історії: No way! That’s so awkward! Poor you!\nПограємо в ланцюжок історій і оцінимо рівень «крінжу»",
    duration: 60,
    blocks: [
      h("Embarrassing moments"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-embarrassing-moments.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: смішні моменти (5 хв)\n2. Vocabulary: незручні ситуації (8 хв)\n3. Grammar: Past Simple vs Past Continuous (10 хв)\n4. Language: фрази-реакції (6 хв)\n5. Reading: The Cringe Files (10 хв)\n6. Look and talk: що сталося? (4 хв)\n7. Speaking: rate the cringe (7 хв)\n8. Game: ланцюжок історій (8 хв)\n9. Wrap-up: історія одним реченням (2 хв)\n10. Homework"),
    ],
  },
  {
    id: 'lib-teens-life-hacks', title: "Life hacks: genius or nonsense?", level: 'B1', age: 'teens', topic: "Лайфхаки і поради", color: 'mustard', source: 'murly',
    focus: ['Speaking', 'Grammar', 'Vocabulary', 'Reading'],
    aims: "Оцінимо справжні й фейкові лайфхаки і посперечаємося, які з них працюють\nВивчимо лексику про поради, хитрощі й експерименти\nПотренуємо наказовий спосіб, should / shouldn’t і you’d better, щоб давати поради\nПрочитаємо, як підліток тиждень перевіряв вірусні лайфхаки, і придумаємо власний",
    duration: 60,
    blocks: [
      h("Life hacks: genius or nonsense?"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-life-hacks.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: Look and talk, що таке лайфхак\n2. Vocabulary: поради й експерименти\n3. Game: genius or nonsense?\n4. Language focus: imperative, should, you’d better\n5. Reading: тиждень вірусних лайфхаків\n6. Speaking: Look and talk і суперечка\n7. Writing: придумай свій лайфхак\n8. Extra practice і гра Advice cards\n9. Homework plus"),
    ],
  },
  {
    id: 'lib-adults-pet-peeves', title: "Pet peeves: what drives you crazy?", level: 'B2', age: 'adults', topic: "Повсякдення і емоції", color: 'tomato', source: 'murly',
    focus: ['Speaking', 'Vocabulary', 'Grammar', 'Reading'],
    aims: "Вивчимо вирази, щоб говорити про те, що дратує: it gets on my nerves, I can’t stand it when\nПовторимо герундій після дієслів enjoy, don’t mind, can’t stand, be fed up with\nНавчимося пом’якшувати скарги і ввічливо просити щось змінити\nСкладемо рейтинг побутових дрібниць, що дратують, і розіграємо ввічливі скарги",
    duration: 60,
    blocks: [
      h("Pet peeves: what drives you crazy?"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-pet-peeves.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: Look and talk, що таке pet peeve\n2. Vocabulary: вирази роздратування\n3. Game: mild or strong і рейтинг pet peeves\n4. Language focus: герундій і пом’якшення скарг\n5. Reading: гумористична колонка\n6. Speaking: Look and talk і обговорення\n7. Role-play: ввічливі скарги\n8. Extra practice і гра Pet peeve roulette\n9. Wrap-up and homework"),
    ],
  },
  {
    id: 'lib-adults-guilty-pleasures', title: "Weird habits and guilty pleasures", level: 'B2', age: 'adults', topic: "Звички і маленькі слабкості", color: 'lime', source: 'murly',
    focus: ['Speaking', 'Vocabulary', 'Grammar', 'Reading'],
    aims: "Вивчимо слова про дивні звички і маленькі слабкості\nРозберемо різницю між used to, be used to і get used to\nПрочитаємо жартівливу статтю про звички вигаданих винахідників\nЗіграємо в «Зізнання» і проголосуємо: normal or weird?",
    duration: 60,
    blocks: [
      h("Weird habits and guilty pleasures"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-guilty-pleasures.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: Look and talk, guilty pleasures\n2. Vocabulary: habits and quirks\n3. Grammar: used to, be used to, get used to\n4. Reading: strange habits of imaginary inventors\n5. Language focus: rewrite and translate\n6. Speaking: Look and talk, discussion\n7. Game: Confessions, Normal or weird? vote\n8. Extra practice: used to or would\n9. Wrap-up: writing and homework"),
    ],
  },
  {
    id: 'lib-adults-unpopular-opinions', title: "Unpopular opinions", level: 'C1', age: 'adults', topic: "Дискусія і власна думка", color: 'sky', source: 'murly',
    focus: ['Speaking', 'Vocabulary', 'Grammar', 'Reading'],
    aims: "Вивчимо фрази, щоб ввічливо погоджуватися й не погоджуватися\nНавчимося пом’якшувати думку (hedging) і будувати cleft sentences\nРозберемо колонку-думку про те, чому сніданок переоцінений\nПроведемо структуровані дебати на безпечні суперечливі теми",
    duration: 60,
    blocks: [
      h("Unpopular opinions"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-unpopular-opinions.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: Look and talk, agreeing or disagreeing\n2. Vocabulary: opinions and debate phrases\n3. Grammar: hedging and cleft sentences\n4. Reading: an opinion piece about breakfast\n5. Language focus: polite hot takes\n6. Speaking: Look and talk, unpopular opinions\n7. Game: Structured debate\n8. Extra practice: clefts and hedges\n9. Wrap-up: writing and homework"),
    ],
  },
  {
    id: 'lib-teens-pony-christmas', title: "A very pony Christmas", level: 'B1', age: 'teens', topic: "Різдво і зимові свята", color: 'tomato', source: 'murly',
    focus: ['Grammar', 'Vocabulary', 'Speaking', 'Listening'],
    aims: "Поговоримо про Різдво й Новий рік і про те, як ми їх чекаємо\nПовторимо Past Simple і 20 складних неправильних дієслів у грах\nВивчимо 16 слів про свята й 16 фраз підліткового сленгу\nПодивимося святкову серію My Little Pony і розкажемо власні святкові історії",
    duration: 90,
    blocks: [
      h("A very pony Christmas"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-pony-christmas.html"),
      t("**Що в уроці (90 хв):**\n1. Warm-up: чи чекаєш ти Різдва\n2. Vocabulary: святкові й «поні» слова\n3. Teen slang: no cap, it’s giving, spill the tea\n4. Grammar: Past Simple, швидке повторення\n5. Practice: вправи на минулий час\n6. Games: 20 складних неправильних дієслів, картки, Rush, Memory, боулінг\n7. Video: святкова серія My Little Pony «A Hearth’s Warming Tail»\n8. Reading: невдалий Таємний Санта\n9. Speaking: святкові історії\n10. Homework"),
    ],
  },
  {
    id: 'lib-trial-kids-level', title: "Trial lesson: what is my level? (kids)", level: 'A1-A2', age: 'kids', topic: "Пробний урок: визначаємо рівень", color: 'lime', source: 'murly',
    focus: ["Vocabulary", "Grammar", "Listening", "Reading", "Speaking"],
    aims: "Знайомимося з дитиною і граємо, щоб було весело з першої хвилини\nПеревіряємо слова, to be, слухання й читання від A0 до A2\nГраємо в боулінг на рівень і описуємо картинки\nНаприкінці вчитель бачить рівень і план занять",
    duration: 60,
    blocks: [
      h("Trial lesson: what is my level? (kids)"),
      t("**Інтерактивний пробний урок на одній сторінці з пультом учителя** (відповіді, підказки й таблиця рівнів для вчителя): https://murly.com.ua/game-lessons/trial-kids-level.html\nІм'я дитини можна додати в посилання: ?name=Polina"),
      t("**Що в уроці (60 хв):**\n1. This or that з фото\n2. Тварини й слова: картки і з'єднувалка\n3. am / is / are з картинками\n4. Listening: слухаємо і обираємо\n5. Граматична драбина\n6. Читання: історії A і B\n7. Боулінг на рівень\n8. Spin and talk і опис картинки\n9. Що хочеш на уроках\n10. Рівень (лише для вчителя)\nПісля уроку: «Підсумок пробного уроку» в кабінеті вчителя, одним посиланням для батьків"),
    ],
  },
  {
    id: 'lib-trial-teens-level', title: "Trial lesson: what is my level? (teens)", level: 'A1-B2', age: 'teens', topic: "Пробний урок: визначаємо рівень", color: 'lilac', source: 'murly',
    focus: ["Vocabulary", "Grammar", "Listening", "Reading", "Speaking"],
    aims: "Знайомимося через теми, які цікаві підліткам\nПеревіряємо слова, граматику, слухання й читання від A1 до B2\nГраємо в боулінг на рівень і говоримо на різні теми\nНаприкінці вчитель бачить рівень і цілі учня",
    duration: 60,
    blocks: [
      h("Trial lesson: what is my level? (teens)"),
      t("**Інтерактивний пробний урок на одній сторінці з пультом учителя** (відповіді, підказки й таблиця рівнів для вчителя): https://murly.com.ua/game-lessons/trial-teens-level.html\nІм'я учня можна додати в посилання: ?name=Max"),
      t("**Що в уроці (60 хв):**\n1. This or that і Ask me\n2. Слова: картки й три рівні з'єднувалок\n3. To be і Present Simple з фото\n4. Listening від A1 до B2\n5. Граматична драбина\n6. Читання: тексти A і B\n7. Боулінг на рівень\n8. Speaking: теми, Would you rather, опис фото\n9. Що хочеш на уроках (зокрема НМТ)\n10. Рівень (лише для вчителя)\nПісля уроку: «Підсумок пробного уроку» в кабінеті вчителя, одним посиланням"),
    ],
  },
  {
    id: 'lib-trial-adults-level', title: "Trial lesson: what is my level? (adults)", level: 'A1-C1', age: 'adults', topic: "Пробний урок: визначаємо рівень", color: 'tomato', source: 'murly',
    focus: ["Vocabulary", "Grammar", "Listening", "Reading", "Speaking"],
    aims: "Знайомимося й з'ясовуємо, навіщо людині англійська\nПеревіряємо слова, граматику, слухання й читання від A1 до C1\nРольові ситуації: кафе, готель, співбесіда, скарга\nНаприкінці домовляємося про цілі й план занять",
    duration: 60,
    blocks: [
      h("Trial lesson: what is my level? (adults)"),
      t("**Інтерактивний пробний урок на одній сторінці з пультом учителя** (відповіді, підказки й таблиця рівнів для вчителя): https://murly.com.ua/game-lessons/trial-adults-level.html\nІм'я учня можна додати в посилання: ?name=Olena"),
      t("**Що в уроці (60 хв):**\n1. Nice to meet you і Ask me\n2. Слова: картки, колокації, фразові дієслова\n3. Listening від A2 до C1\n4. Граматична драбина від A1 до C1\n5. Читання: тексти A і B\n6. Role-play: кафе, готель, співбесіда, скарга\n7. Speaking: теми й опис фото\n8. Боулінг на говоріння\n9. Цілі й план\n10. Рівень і розмова про план (лише для вчителя)\nПісля уроку: «Підсумок пробного уроку» в кабінеті вчителя, одним посиланням"),
    ],
  },
];
