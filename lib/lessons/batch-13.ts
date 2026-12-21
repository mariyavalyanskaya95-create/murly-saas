// Бібліотека, пакет 13 (21.12.2026): 3 уроки для дітей A1-A2, 4 для підлітків A2-B1 і 3 для дорослих A2-B2 (граматика в живих темах).
// Самі уроки: public/game-lessons/lib-*.html з пультом учителя.
import type { Plan } from '../lesson';
import { makeHelpers } from './helpers';

const { h, t } = makeHelpers('b13');

export const BATCH_13: Plan[] = [
  {
    id: "lib-kids-wheres-my-cat", title: "Where’s my cat? In, on, under", level: "A1", age: "kids", topic: "Кімнати вдома й прийменники місця", color: "mint", source: 'murly',
    focus: ["Vocabulary", "Grammar", "Speaking", "Reading"],
    aims: "Шукаємо кота по всьому будинку\nВчимо 14 слів: кімнати й меблі\nВживаємо in, on, under, next to, behind\nПитаємо Where is...? і відповідаємо It’s in...",
    duration: 60,
    blocks: [
      h("Where’s my cat? In, on, under"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-wheres-my-cat.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: my home\n2. 14 words: rooms and furniture\n3. Grammar: in, on, under, next to, behind\n4. Reading: Muffin is hiding\n5. Translate into English\n6. Speaking: hide and seek\n7. Game: find the cat\n8. Homework"),
    ],
  },
  {
    id: "lib-kids-funfair-weekend", title: "Funfair weekend: I’m going to...", level: "A2", age: "kids", topic: "Плани на вихідні й be going to", color: "pink", source: 'murly',
    focus: ["Grammar", "Vocabulary", "Speaking", "Reading"],
    aims: "Плануємо веселі вихідні\nВчимо 14 слів про парк розваг\nГоворимо про плани з be going to\nПитаємо What are you going to do?",
    duration: 60,
    blocks: [
      h("Funfair weekend: I’m going to..."),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-funfair-weekend.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: weekend fun\n2. 14 funfair words\n3. Grammar: be going to\n4. Reading: Max’s big plan\n5. Translate into English\n6. Speaking: my dream weekend\n7. Game: the funfair quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-kids-sports-day", title: "Sports day: what are they doing?", level: "A1", age: "kids", topic: "Спорт і Present Continuous", color: "blue", source: 'murly',
    focus: ["Vocabulary", "Grammar", "Speaking", "Reading"],
    aims: "Дивимося на шкільний день спорту\nВчимо 14 слів про спорт і рухи\nОписуємо, що відбувається зараз: Present Continuous\nПитаємо What is he doing?",
    duration: 60,
    blocks: [
      h("Sports day: what are they doing?"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-sports-day.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: let’s move!\n2. 14 sports words\n3. Grammar: Present Continuous\n4. Reading: sports day at Green Hill School\n5. Translate into English\n6. Speaking: what am I doing?\n7. Game: the sports quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-teens-school-rules", title: "School rules: must, mustn’t, have to", level: "A2-B1", age: "teens", topic: "Правила в школі: must і have to", color: "violet", source: 'murly',
    focus: ["Grammar", "Speaking", "Vocabulary", "Reading"],
    aims: "Обговорюємо шкільні правила: справедливі чи ні\nВчимо 14 слів про школу й правила\nРозрізняємо must, mustn’t, have to, don’t have to\nПридумуємо правила для своєї ідеальної школи",
    duration: 60,
    blocks: [
      h("School rules: must, mustn’t, have to"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-school-rules.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: your school\n2. 14 school words\n3. Grammar: must, mustn’t, have to, don’t have to\n4. Reading: the weirdest school rules\n5. Translate into English\n6. Speaking: my dream school\n7. Game: the rules quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-teens-world-records", title: "Bigger, faster, crazier: world records", level: "A2", age: "teens", topic: "Світові рекорди й ступені порівняння", color: "mustard", source: 'murly',
    focus: ["Grammar", "Vocabulary", "Reading", "Speaking"],
    aims: "Дивуємося дивним світовим рекордам\nВчимо 14 прикметників і слів про рекорди\nПорівнюємо: bigger, the biggest, more interesting, the most...\nСтавимо власний «рекорд класу»",
    duration: 60,
    blocks: [
      h("Bigger, faster, crazier: world records"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-world-records.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: the biggest, the fastest\n2. 14 record words\n3. Grammar: comparatives and superlatives\n4. Reading: the craziest records ever\n5. Translate into English\n6. Speaking: the class record\n7. Game: the record quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-teens-life-in-2050", title: "Life in 2050: will, won’t, might", level: "B1", age: "teens", topic: "Майбутнє: will, won’t, might", color: "blue", source: 'murly',
    focus: ["Grammar", "Speaking", "Vocabulary", "Reading"],
    aims: "Уявляємо життя у 2050 році\nВчимо 14 слів про технології й майбутнє\nРобимо прогнози з will, won’t, might, definitely, probably\nСперечаємося: утопія чи антиутопія?",
    duration: 60,
    blocks: [
      h("Life in 2050: will, won’t, might"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-life-in-2050.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: what will change?\n2. 14 future words\n3. Grammar: will, won’t, might\n4. Reading: a day in 2050\n5. Translate into English\n6. Speaking: predict the future\n7. Game: the future quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-teens-friendship-drama", title: "Friendship drama: if you..., I’ll...", level: "B1", age: "teens", topic: "Дружба, конфлікти й first conditional", color: "pink", source: 'murly',
    focus: ["Grammar", "Speaking", "Vocabulary", "Reading"],
    aims: "Розбираємо складні ситуації з друзями\nВчимо 14 слів і фраз про дружбу й сварки\nГоворимо про наслідки: If you..., I’ll...\nДаємо поради у ролі «психолога»",
    duration: 60,
    blocks: [
      h("Friendship drama: if you..., I’ll..."),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-friendship-drama.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: a good friend\n2. 14 friendship words\n3. Grammar: the first conditional\n4. Reading: Ask Holly\n5. Translate into English\n6. Speaking: what will you do if...?\n7. Game: the friendship quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-adults-table-for-two", title: "Table for two: some, any, much, many", level: "A2", age: "adults", topic: "Ресторан, some / any, much / many", color: "mustard", source: 'murly',
    focus: ["Speaking", "Grammar", "Vocabulary", "Listening"],
    aims: "Бронюємо столик і замовляємо в ресторані\nВчимо 14 слів і фраз з меню\nРозрізняємо злічувані й незлічувані, some / any, much / many\nРозігруємо вечерю, де все йде не так",
    duration: 60,
    blocks: [
      h("Table for two: some, any, much, many"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-table-for-two.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: eating out\n2. 14 restaurant words\n3. Grammar: some, any, much, many\n4. Reading: the worst first date dinner\n5. Translate into English\n6. Speaking: the restaurant role play\n7. Game: the menu quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-adults-holiday-plans", title: "Where are you going this summer? Going to and will", level: "A2-B1", age: "adults", topic: "Подорожі: be going to і will", color: "blue", source: 'murly',
    focus: ["Grammar", "Speaking", "Vocabulary", "Reading"],
    aims: "Плануємо відпустку й бронюємо житло\nВчимо 14 слів і фраз про подорожі\nРозрізняємо going to (план) і will (рішення зараз)\nРозігруємо дзвінок у готель",
    duration: 60,
    blocks: [
      h("Where are you going this summer? Going to and will"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-holiday-plans.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: your kind of holiday\n2. 14 travel words\n3. Grammar: going to vs will\n4. Reading: two friends, two holidays\n5. Translate into English\n6. Speaking: book a room\n7. Game: the travel quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-adults-swipe-right", title: "Swipe right: love in the age of apps", level: "B1-B2", age: "adults", topic: "Стосунки, знайомства онлайн, used to", color: "violet", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо, як люди знайомилися раніше й зараз\nВчимо 14 слів і 6 ідіом про стосунки\nПорівнюємо минуле й теперішнє: used to, would, be used to\nСперечаємося: додатки для знайомств допомагають чи заважають?",
    duration: 60,
    blocks: [
      h("Swipe right: love in the age of apps"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-swipe-right.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: how do people meet?\n2. 14 relationship words\n3. 6 love idioms\n4. Grammar: used to, would, be used to\n5. Reading: two love stories\n6. Translate into English\n7. Speaking: the great dating debate\n8. Game: the love quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-kids-christmas-with-muffin", title: "Christmas with Muffin: Present Simple", level: "A2", age: "kids", topic: "Різдво й Новий рік + Present Simple", color: "pink", source: 'murly',
    focus: ["Vocabulary", "Grammar", "Speaking", "Reading"],
    aims: "Вчимо 14 різдвяних слів і 6 святкових фраз\nГоворимо про традиції в Present Simple (he/she/it + s)\nЧитаємо історію про кота Маффіна\nОписуємо картинки, граємо й розгадуємо загадки",
    duration: 90,
    blocks: [
      h("Christmas with Muffin: Present Simple"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-christmas-with-muffin.html"),
      t("**Що в уроці (90 хв):**\n1. Warm-up: I love Christmas!\n2. 14 Christmas words\n3. 6 holiday phrases\n4. Look and describe: winter pictures\n5. Grammar: Present Simple for traditions\n6. Reading: Muffin’s Christmas\n7. Quiz: Christmas around the world\n8. Translate into English\n9. Speaking: my Christmas\n10. Would you rather: Christmas edition\n11. Game: the Christmas cat game\n12. Christmas riddles\n13. Homework"),
    ],
  },
  {
    id: "lib-adults-christmas-back-in-the-day", title: "Christmas back in the day: used to, would, get used to", level: "B1", age: "adults", topic: "Свята в дитинстві + used to / would / get used to", color: "mustard", source: 'murly',
    focus: ["Grammar", "Speaking", "Reading", "Vocabulary"],
    aims: "Згадуємо, як святкували Різдво й Новий рік у дитинстві\nРозрізняємо used to і would, вчимо be used to і get used to\n14 святкових слів і 8 фраз та ідіом про їжу й свята\nОпис картинок, дискусія, квіз і гра",
    duration: 90,
    blocks: [
      h("Christmas back in the day: used to, would, get used to"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-christmas-back-in-the-day.html"),
      t("**Що в уроці (90 хв):**\n1. Warm-up: holidays then and now\n2. Look and describe: holiday pictures\n3. 14 festive words\n4. 8 festive phrases and idioms\n5. Grammar: used to, would, be used to, get used to\n6. Reading: Christmas on the beach\n7. Quiz: Christmas around the world\n8. Translate into English\n9. Speaking: my holidays then and now\n10. Discussion: agree or disagree?\n11. Would you rather: festive edition\n12. Game: the cat’s Christmas quiz\n13. Two truths and a lie + story chain\n14. Homework"),
    ],
  },
];
