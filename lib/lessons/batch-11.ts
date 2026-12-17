// Бібліотека, пакет 11: розмовні уроки (переважно для дорослих) на теми для обговорення, частина з відео TED-Ed / TEDx / AsapSCIENCE / LearnFree, плюс новорічні уроки.
// Самі уроки: інтерактивні сторінки public/game-lessons/lib-*.html з пультом учителя.
import type { Plan } from '../lesson';
import { makeHelpers } from './helpers';

const { h, t } = makeHelpers('b11');

export const BATCH_11: Plan[] = [
  {
    id: "lib-adults-money-friends", title: "Who's paying? The friendship test", level: "B1-B2", age: "adults", topic: "Гроші і дружба", color: "mustard", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Вивчимо 14 слів і 10 ідіом про гроші: lend, borrow, owe, split the bill, cost an arm and a leg\nРозберемо second conditional: What would you do if...?\nПрочитаємо лист у колонку порад і дамо свою пораду\nЗіграємо «Позичиш чи ні?» і обговоримо гроші між друзями",
    duration: 60,
    blocks: [
      h("Who's paying? The friendship test"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-money-friends.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: фото і питання про гроші\n2. Vocabulary: 14 слів і фраз\n3. Idioms: 10 ідіом про гроші\n4. Grammar: second conditional, I'd rather\n5. Reading: «Подруга винна мені £500»\n6. Translation\n7. Speaking: Look and talk і обговорення\n8. Game: позичиш чи ні?\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-white-lies", title: "I love it! (I don't): white lies", level: "B2", age: "adults", topic: "Правда і неправда", color: "pink", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговоримо, чи можна іноді казати неправду на благо\nВивчимо 14 слів і 8 ідіом: come clean, pull someone's leg, beat around the bush\nРозберемо reported speech: say, tell, asked if\nПрочитаємо щоденник «Тиждень без неправди» і зіграємо «Дві правди й одна неправда»",
    duration: 60,
    blocks: [
      h("I love it! (I don't): white lies"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-white-lies.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: подарунок, який не сподобався\n2. Vocabulary: 14 слів про правду\n3. Idioms: 8 ідіом\n4. Grammar: reported speech, say чи tell\n5. Reading: тиждень без неправди\n6. Translation\n7. Speaking: Look and talk, правда чи біла брехня\n8. Game: Two truths and a lie\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-overthinking", title: "My brain won't shut up: overthinking", level: "B2", age: "adults", topic: "Overthinking і рішення", color: "lilac", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Подивимося TEDx-виступ про те, як перестати все надто обдумувати\nВивчимо 12 слів і 8 ідіом: second-guess yourself, sleep on it, make a mountain out of a molehill\nРозберемо I wish, if only і should have\nПрочитаємо смішну історію про лист «ok.» і зіграємо «Найгірший і найкращий сценарій»",
    duration: 60,
    blocks: [
      h("My brain won't shut up: overthinking"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-overthinking.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: думки о третій ночі\n2. Video: TEDx про overthinking\n3. Vocabulary: 12 слів\n4. Idioms: 8 ідіом\n5. Grammar: I wish, should have\n6. Reading: лист «ok.»\n7. Translation\n8. Speaking: Look and talk і поради\n9. Game: worst case, best case\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-ai-job", title: "Will AI steal my job? (And my homework)", level: "B2", age: "adults", topic: "Штучний інтелект і майбутнє", color: "sky", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Подивимося відео TED-Ed про те, як ШІ змінить світ, і історію царя Мідаса\nВивчимо 14 слів і 8 ідіом: rely on, take over, a double-edged sword, too good to be true\nПовторимо майбутнє: will, might, be likely to, will be + -ing\nПрочитаємо, як чат-бот тиждень керував чиїмсь життям, і влаштуємо дебати",
    duration: 60,
    blocks: [
      h("Will AI steal my job? (And my homework)"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-ai-job.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: ти і ШІ\n2. Video: TED-Ed, як ШІ змінить світ\n3. Vocabulary: 14 слів\n4. Idioms: 8 ідіом\n5. Grammar: майбутнє\n6. Reading: тиждень із чат-ботом\n7. Translation\n8. Speaking: Look and talk і дебати\n9. Game: людина чи робот?\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-netflix-snacks", title: "Netflix, snacks and zero plans", level: "B1-B2", age: "adults", topic: "Дім і вільний час", color: "lime", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Поговоримо про те, як ми проводимо час удома\nПодивимося відео AsapSCIENCE: чи шкідливо дивитися серіали підряд\nВивчимо 14 слів і 8 ідіом: homebody, lie-in, couch potato, call it a night\nРозберемо дієслова + -ing чи to, prefer і I'd rather",
    duration: 60,
    blocks: [
      h("Netflix, snacks and zero plans"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-netflix-snacks.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: ідеальний вечір\n2. Video: чи шкідливо дивитися серіали підряд\n3. Vocabulary: 14 слів\n4. Idioms: 8 ідіом\n5. Grammar: -ing чи to, I'd rather\n6. Reading: зізнання домосідки\n7. Translation\n8. Speaking: Look and talk і обговорення\n9. Game: this or that\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-rude-or-british", title: "Rude or just British? Manners around the world", level: "B1-B2", age: "adults", topic: "Етикет і культура", color: "tomato", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Поговоримо про манери, черги, чайові й незручні ситуації в різних країнах\nВивчимо 14 слів і 8 ідіом: break the ice, put your foot in it, when in Rome\nРозберемо must, mustn't, don't have to, should, be supposed to\nПрочитаємо історію мандрівника, який образив п'ять країн, і складемо гайд по своїй країні",
    duration: 60,
    blocks: [
      h("Rude or just British? Manners around the world"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-rude-or-british.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: ввічливо чи грубо?\n2. Vocabulary: 14 слів про манери\n3. Idioms: 8 ідіом\n4. Grammar: must, don't have to, should, be supposed to\n5. Reading: п'ять країн, п'ять незручних моментів\n6. Translation\n7. Speaking: Look and talk і гайд по країні\n8. Game: polite, rude or it depends?\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-phones-had-cords", title: "Back when phones had cords", level: "B1", age: "adults", topic: "Ностальгія, 80-ті й 90-ті", color: "mustard", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Згадаємо касети, телефони-автомати й відеопрокати\nПодивимося відео TED-Ed: чому ми відчуваємо ностальгію\nВивчимо 14 слів і 8 ідіом: bring back memories, back in the day, those were the days\nРозберемо used to, didn't use to і would",
    duration: 60,
    blocks: [
      h("Back when phones had cords"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-phones-had-cords.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: що це за річ?\n2. Video: TED-Ed про ностальгію\n3. Vocabulary: 14 слів\n4. Idioms: 8 ідіом\n5. Grammar: used to, would\n6. Reading: що мої діти ніколи не зрозуміють\n7. Translation\n8. Speaking: тоді й тепер\n9. Game: поясни 12-річному\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-iceberg-thinking", title: "What is Iceberg Thinking?", level: "B1-B2", age: "adults", topic: "Iceberg thinking: що під поверхнею", color: "sky", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Подивимося відео LearnFree про iceberg thinking: ми бачимо лише верхівку айсберга\nВивчимо 12 слів і 8 ідіом: on the surface, deep down, don't judge a book by its cover\nРозберемо seem, look, look like, as if\nПрочитаємо історію про «ідеальну» колегу й зіграємо «Над водою чи під водою»",
    duration: 60,
    blocks: [
      h("What is Iceberg Thinking?"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-iceberg-thinking.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Video: What is Iceberg Thinking?\n3. Vocabulary: 12 слів\n4. Idioms: 8 ідіом\n5. Grammar: seem, look, look like, as if\n6. Reading: «ідеальна» колега\n7. Translation\n8. Speaking: Look and talk і обговорення\n9. Game: above or below the water?\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-making-assumptions", title: "Making Assumptions", level: "B2", age: "adults", topic: "Припущення і судження про людей", color: "lilac", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Подивимося відео LearnFree про те, чому ми робимо стільки припущень і коли вони помилкові\nВивчимо 12 слів і 8 ідіом: jump to conclusions, give someone the benefit of the doubt\nРозберемо must be, might be, can't be, must have been\nПрочитаємо історію про співбесіду й зіграємо в детектива",
    duration: 60,
    blocks: [
      h("Making Assumptions"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-making-assumptions.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Video: Making Assumptions\n3. Vocabulary: 12 слів\n4. Idioms: 8 ідіом\n5. Grammar: must, might, can't (be / have been)\n6. Reading: чоловік у худі\n7. Translation\n8. Speaking: Look and talk і обговорення\n9. Game: detective\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-fake-it", title: "\"Fake It Till You Make It\"", level: "B2", age: "adults", topic: "Впевненість і синдром самозванця", color: "pink", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Подивимося відео LearnFree: чи варто вдавати впевненість, доки не вийде по-справжньому\nВивчимо 12 слів і 8 ідіом: imposter syndrome, out of your comfort zone, step up\nРозберемо can, could, be able to, manage to\nПрочитаємо історію про перший день на новій роботі й зіграємо Confidence challenge",
    duration: 60,
    blocks: [
      h("\"Fake It Till You Make It\""),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-fake-it.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Video: \"Fake It Till You Make It\"\n3. Vocabulary: 12 слів\n4. Idioms: 8 ідіом\n5. Grammar: can, could, be able to, manage to\n6. Reading: мій перший день менеджеркою\n7. Translation\n8. Speaking: Look and talk і обговорення\n9. Game: confidence challenge\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-hard-decisions", title: "Why is it so hard to make decisions?", level: "B1-B2", age: "adults", topic: "Рішення і вибір", color: "mustard", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Подивимося відео LearnFree: чому так важко ухвалювати рішення і як на нас впливають стрес і упередження\nВивчимо 12 слів і 8 ідіом: weigh up the pros and cons, spoilt for choice, sit on the fence\nПорівнюватимемо варіанти: much better, not as... as, the best option\nПрочитаємо історію про пару, яка 4 місяці обирала диван, і зіграємо Would you rather",
    duration: 60,
    blocks: [
      h("Why is it so hard to make decisions?"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-hard-decisions.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Video: Why is it so hard to make decisions?\n3. Vocabulary: 12 слів\n4. Idioms: 8 ідіом\n5. Grammar: comparing options\n6. Reading: диван, який обирали 4 місяці\n7. Translation\n8. Speaking: Look and talk і обговорення\n9. Game: would you rather?\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-fomo", title: "FOMO: Our Relationship with Social Media", level: "B1-B2", age: "adults", topic: "FOMO і соцмережі", color: "tomato", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Подивимося відео LearnFree про FOMO: страх щось пропустити і порівняння себе з іншими\nВивчимо 12 слів і 8 ідіом: highlight reel, the grass is always greener, keep up with the Joneses\nРозберемо Present Perfect з just, already, yet, ever, never\nПрочитаємо про тиждень без соцмереж і зіграємо «Реальне життя чи Instagram?»",
    duration: 60,
    blocks: [
      h("FOMO: Our Relationship with Social Media"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-fomo.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Video: FOMO: Our Relationship with Social Media\n3. Vocabulary: 12 слів\n4. Idioms: 8 ідіом\n5. Grammar: Present Perfect: just, already, yet, ever\n6. Reading: сім днів без лайків\n7. Translation\n8. Speaking: Look and talk і обговорення\n9. Game: real life or Instagram?\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-why-troll", title: "Why Do People Troll?", level: "B2", age: "adults", topic: "Тролі й поведінка в інтернеті", color: "lime", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Подивимося відео LearnFree: звідки слово troll і чому люди тролять в інтернеті\nВивчимо 12 слів і 8 ідіом: take the bait, don't feed the trolls, keyboard warrior\nРозберемо relative clauses: who, which, that, where, whose\nПрочитаємо, як маленьке кафе впоралося з тролем, і зіграємо «Троль чи ні?»",
    duration: 60,
    blocks: [
      h("Why Do People Troll?"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-why-troll.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Video: Why Do People Troll?\n3. Vocabulary: 12 слів\n4. Idioms: 8 ідіом\n5. Grammar: relative clauses: who, which, where, whose\n6. Reading: кафе і троль\n7. Translation\n8. Speaking: Look and talk і обговорення\n9. Game: troll or not?\n10. Homework"),
    ],
  },
  {
    id: "lib-adults-eye-for-an-eye", title: "\"An Eye for an Eye\"", level: "B2-C1", age: "adults", topic: "Помста, справедливість і прощення", color: "tomato", source: 'murly',
    focus: ["Speaking", "Listening", "Vocabulary", "Grammar"],
    aims: "Подивимося відео LearnFree про ідею «око за око», якій понад 4000 років\nВивчимо 12 слів і 8 ідіом: get even, bury the hatchet, turn the other cheek\nРозберемо третій і змішаний умовні способи: If I had known..., I would have...\nПрочитаємо смішну історію про війну сусідів і проведемо дебати",
    duration: 60,
    blocks: [
      h("\"An Eye for an Eye\""),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-eye-for-an-eye.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Video: \"An Eye for an Eye\"\n3. Vocabulary: 12 слів\n4. Idioms: 8 ідіом\n5. Grammar: third and mixed conditionals\n6. Reading: війна через живопліт\n7. Translation\n8. Speaking: Look and talk і обговорення\n9. Game: revenge or forgive?\n10. Homework"),
    ],
  },
  {
    id: "lib-kids-dear-santa", title: "Dear Santa, I want a dinosaur!", level: "A1", age: "kids", topic: "Різдво, іграшки, лист Санті", color: "tomato", source: 'murly',
    focus: ["Vocabulary", "Grammar", "Reading", "Writing"],
    aims: "Вивчимо 12 іграшок англійською\nНавчимося казати, що хочемо: I want..., I'd like...\nПовторимо have got: I've got..., Have you got...?\nПрочитаємо лист Лео до Санти, пограємо «Вгадай подарунок» і напишемо свій лист",
    duration: 60,
    blocks: [
      h("Dear Santa, I want a dinosaur!"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-dear-santa.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Vocabulary: 12 слів\n3. Grammar: I want, I'd like, I've got\n4. Reading: лист Лео\n5. Translation\n6. Speaking: Look and talk і обговорення\n7. Game: guess the present\n8. Homework"),
    ],
  },
  {
    id: "lib-kids-snowman-sea", title: "The snowman who wanted to see the sea", level: "A2", age: "kids", topic: "Зима, сніговик, Past Simple", color: "sky", source: 'murly',
    focus: ["Reading", "Grammar", "Vocabulary", "Speaking"],
    aims: "Вивчимо 12 зимових слів\nПрочитаємо смішну історію про сніговика, який мріяв побачити море\nРозповідатимемо історії в Past Simple: went, saw, was, didn't\nЗіграємо «Ланцюжок історії» і напишемо нову пригоду сніговика",
    duration: 60,
    blocks: [
      h("The snowman who wanted to see the sea"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-snowman-sea.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Vocabulary: 12 слів\n3. Grammar: Past Simple\n4. Reading: велика подорож Фрості\n5. Translation\n6. Speaking: Look and talk і обговорення\n7. Game: story chain\n8. Homework"),
    ],
  },
  {
    id: "lib-teens-worst-present", title: "The worst present ever", level: "B1", age: "teens", topic: "Подарунки на свята · Past Continuous", color: "pink", source: 'murly',
    focus: ["Speaking", "Grammar", "Vocabulary", "Reading"],
    aims: "Поговоримо про найкращі й найгірші подарунки\nВивчимо 12 слів і 6 ідіом: it's the thought that counts, over the moon, regift\nРозберемо Past Simple і Past Continuous для смішних історій: I was opening... when...\nПрочитаємо про найнезручніший різдвяний ранок і зіграємо Present roulette",
    duration: 60,
    blocks: [
      h("The worst present ever"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-worst-present.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Vocabulary: 12 слів\n3. Idioms: 6 ідіом\n4. Grammar: Past Simple and Past Continuous\n5. Reading: катастрофа різдвяного ранку\n6. Translation\n7. Speaking: Look and talk і обговорення\n8. Game: present roulette\n9. Homework"),
    ],
  },
  {
    id: "lib-teens-snowed-in", title: "Snowed in with no Wi-Fi", level: "B1-B2", age: "teens", topic: "Зимові канікули · I wish", color: "sky", source: 'murly',
    focus: ["Speaking", "Grammar", "Vocabulary", "Reading"],
    aims: "Уявимо зимові канікули в будиночку без Wi-Fi\nВивчимо 12 слів і 6 ідіом: snowed in, cabin fever, bored to death\nРозберемо I wish, If only і другий умовний спосіб\nПрочитаємо щоденник підлітки, яка застрягла зі сім'єю в снігу, і зіграємо Winter survival",
    duration: 60,
    blocks: [
      h("Snowed in with no Wi-Fi"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-snowed-in.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Vocabulary: 12 слів\n3. Idioms: 6 ідіом\n4. Grammar: I wish, If only, would\n5. Reading: щоденник: з 1-го по 5-й день\n6. Translation\n7. Speaking: Look and talk і обговорення\n8. Game: winter survival\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-new-year-new-me", title: "New year, new me? (Again)", level: "B1-B2", age: "adults", topic: "Новий рік і обіцянки собі", color: "mustard", source: 'murly',
    focus: ["Speaking", "Grammar", "Vocabulary", "Reading"],
    aims: "Поговоримо про новорічні обіцянки собі: які виконуємо, а які ні\nВивчимо 12 слів і 8 ідіом: give up, take up, stick to, turn over a new leaf, easier said than done\nРозберемо going to, be planning to, hope to, be determined to\nПрочитаємо чесний щоденник січня й зіграємо Resolution roulette",
    duration: 60,
    blocks: [
      h("New year, new me? (Again)"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-new-year-new-me.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Vocabulary: 12 слів\n3. Idioms: 8 ідіом\n4. Grammar: going to, planning to, hope to, determined to\n5. Reading: мій щоденник січня\n6. Translation\n7. Speaking: Look and talk і обговорення\n8. Game: resolution roulette\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-secret-santa", title: "Secret Santa and other office party disasters", level: "B2", age: "adults", topic: "Корпоративи і Secret Santa", color: "lime", source: 'murly',
    focus: ["Speaking", "Grammar", "Vocabulary", "Reading"],
    aims: "Поговоримо про корпоративи, Secret Santa і святкові small talk\nВивчимо 12 слів і 8 ідіом: the life and soul of the party, put your foot in it, steal the show\nРозберемо should have, could have, needn't have для помилок у минулому\nПрочитаємо історію про найнезручніший Secret Santa і зіграємо Party rescue",
    duration: 60,
    blocks: [
      h("Secret Santa and other office party disasters"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-secret-santa.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up\n2. Vocabulary: 12 слів\n3. Idioms: 8 ідіом\n4. Grammar: should have, could have, needn't have\n5. Reading: найгірший Secret Santa\n6. Translation\n7. Speaking: Look and talk і обговорення\n8. Game: party rescue\n9. Homework"),
    ],
  },
];
