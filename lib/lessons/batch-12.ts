// Бібліотека, пакет 12 (19.12.2026): 10 уроків з нуля і базових (дорослі A1-A2, діти A1, підлітки A2-B1, співбесіда B1)
// і 10 розмовних уроків для дорослих B1-B2 на теми для обговорення. Самі уроки: public/game-lessons/lib-*.html з пультом учителя.
import type { Plan } from '../lesson';
import { makeHelpers } from './helpers';

const { h, t } = makeHelpers('b12');

export const BATCH_12: Plan[] = [
  {
    id: "lib-adults-nice-to-meet-you", title: "Nice to meet you! First words in English", level: "A1", age: "adults", topic: "Знайомство й дієслово to be", color: "mint", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Вчимося знайомитися: ім’я, місто, робота, вік\nВивчаємо 14 слів і фраз для першої розмови\nРозбираємо am, is, are у ствердженні, запереченні й питаннях\nЧитаємо анкету з сайту курсів і розповідаємо про себе",
    duration: 60,
    blocks: [
      h("Nice to meet you! First words in English"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-nice-to-meet-you.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: who are they?\n2. 14 words for a first conversation\n3. Grammar: am, is, are\n4. Reading: meet your classmates\n5. Translate into English\n6. Speaking: a party with new people\n7. Game: the hello quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-adults-coffee-to-go", title: "Coffee to go: ordering in a café", level: "A1", age: "adults", topic: "Кафе, числа й ціни", color: "mustard", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Listening"],
    aims: "Замовляємо каву й їжу в кафе англійською\nВивчаємо 14 слів меню і фрази баристи\nВчимося питати Can I have...? і How much is it?\nТренуємо числа й ціни від 1 до 100",
    duration: 60,
    blocks: [
      h("Coffee to go: ordering in a café"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-coffee-to-go.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: coffee or tea?\n2. 14 words from a café menu\n3. Grammar: Can I have...? How much is it?\n4. Reading: at the counter\n5. Translate into English\n6. Speaking: your café, your order\n7. Game: the café quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-adults-my-new-flat", title: "My new flat: there is, there are", level: "A2", age: "adults", topic: "Квартира, кімнати й меблі + there is / there are", color: "blue", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Описуємо квартиру: кімнати, меблі, що де стоїть\nВивчаємо 14 слів про дім і прийменники місця\nРозбираємо there is / there are, some і any\nЧитаємо оголошення про оренду й обираємо квартиру",
    duration: 60,
    blocks: [
      h("My new flat: there is, there are"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-my-new-flat.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: which flat is yours?\n2. 14 words about home\n3. Grammar: there is, there are\n4. Reading: three flats to rent\n5. Translate into English\n6. Speaking: call the landlord\n7. Game: home sweet home\n8. Homework"),
    ],
  },
  {
    id: "lib-adults-at-the-doctor", title: "At the doctor’s: what’s the matter?", level: "A2", age: "adults", topic: "Здоров’я, лікар і поради + should", color: "mint", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Пояснюємо лікарю, що болить, і розуміємо поради\nВивчаємо 14 слів про самопочуття й симптоми\nДаємо поради з should і shouldn’t\nЧитаємо діалог у лікаря й граємо прийом",
    duration: 60,
    blocks: [
      h("At the doctor’s: what’s the matter?"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-at-the-doctor.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: how do they feel?\n2. 14 health words\n3. Grammar: should and shouldn’t\n4. Reading: Mark at the doctor’s\n5. Translate into English\n6. Speaking: doctor and patient\n7. Game: the health quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-adults-lost-at-the-airport", title: "Lost at the airport: a travel story", level: "A2", age: "adults", topic: "Аеропорт і подорожі + Past Simple", color: "blue", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Вчимося говорити в аеропорту: реєстрація, багаж, посадка\nВивчаємо 14 слів про подорожі літаком\nРозповідаємо історії в Past Simple: правильні й неправильні дієслова\nЧитаємо смішну історію про загублену валізу",
    duration: 60,
    blocks: [
      h("Lost at the airport: a travel story"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-lost-at-the-airport.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: your last trip\n2. 14 airport words\n3. Grammar: the Past Simple\n4. Reading: the suitcase that went to Spain\n5. Translate into English\n6. Speaking: at the lost luggage desk\n7. Game: the travel quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-kids-my-crazy-pet", title: "My crazy pet: can and can’t", level: "A1", age: "kids", topic: "Тварини вдома + can / can’t", color: "pink", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Називаємо домашніх тварин і що вони вміють\nВивчаємо 12 тварин і 6 дієслів дії\nКажемо can і can’t: My cat can jump\nЧитаємо смішну історію про папугу",
    duration: 60,
    blocks: [
      h("My crazy pet: can and can’t"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-my-crazy-pet.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: who is it?\n2. 12 animals and 6 action words\n3. Grammar: can and can’t\n4. Reading: Captain the parrot\n5. Translate into English\n6. Speaking: invent a crazy pet\n7. Game: the pet quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-kids-lunchbox-swap", title: "Lunchbox swap: I like, I don’t like", level: "A1", age: "kids", topic: "Їжа + like / don’t like", color: "mustard", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Говоримо, що любимо й не любимо їсти\nВивчаємо 14 слів про їжу й напої\nКажемо I like / I don’t like і питаємо Do you like...?\nЧитаємо історію про обмін ланчбоксами",
    duration: 60,
    blocks: [
      h("Lunchbox swap: I like, I don’t like"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-kids-lunchbox-swap.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: yummy or yucky?\n2. 14 food words\n3. Grammar: I like, I don’t like\n4. Reading: the lunchbox swap\n5. Translate into English\n6. Speaking: my dream lunchbox\n7. Game: the food quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-teens-gamer-talk", title: "Gamer talk: what are you playing?", level: "A2", age: "teens", topic: "Відеоігри + Present Continuous", color: "violet", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Говоримо про відеоігри англійською, як справжні гравці\nВивчаємо 14 ігрових слів і фраз\nРозповідаємо, що відбувається зараз: Present Continuous\nЧитаємо чат стрімера й коментуємо гру",
    duration: 60,
    blocks: [
      h("Gamer talk: what are you playing?"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-gamer-talk.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: player one, ready?\n2. 14 gaming words\n3. Grammar: the Present Continuous\n4. Reading: live from the stream\n5. Translate into English\n6. Speaking: be a streamer\n7. Game: the gamer quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-teens-is-it-a-scam", title: "Is it a scam? Staying safe online", level: "B1", age: "teens", topic: "Безпека в інтернеті + must, should, might", color: "blue", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Вчимося розпізнавати шахрайство в інтернеті й говорити про це англійською\nВивчаємо 14 слів про онлайн-безпеку\nДаємо поради й робимо припущення: must, mustn’t, should, might\nЧитаємо історію про «безкоштовний» скін і шукаємо підказки",
    duration: 60,
    blocks: [
      h("Is it a scam? Staying safe online"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-teens-is-it-a-scam.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: you have a new message\n2. 14 words about online safety\n3. Grammar: must, mustn’t, should, might\n4. Reading: the free skin\n5. Translate into English\n6. Speaking: scam or not?\n7. Game: the safety quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-adults-job-interview", title: "The job interview: tell me about yourself", level: "B1", age: "adults", topic: "Співбесіда + Present Perfect", color: "mint", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Готуємося до співбесіди англійською: розповідь про себе й досвід\nВивчаємо 14 слів і фраз для резюме та співбесіди\nГоворимо про досвід з Present Perfect: I have worked, I have managed\nЧитаємо поради рекрутера й проходимо пробну співбесіду",
    duration: 60,
    blocks: [
      h("The job interview: tell me about yourself"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-job-interview.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: your dream job\n2. 14 words for a CV and an interview\n3. Grammar: the Present Perfect for experience\n4. Reading: a recruiter’s 5 tips\n5. Translate into English\n6. Speaking: mock interview\n7. Game: the interview quiz\n8. Homework"),
    ],
  },
  {
    id: "lib-adults-morning-person", title: "Are you a morning person? Sleep, routines and getting used to it", level: "B1", age: "adults", topic: "Сон і ранкові звички + be used to / get used to", color: "mustard", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо сон, ранки й «жайворонків» проти «сов»\nВивчаємо 14 слів і 6 ідіом про сон і звички\nРозбираємо be used to / get used to і порівнюємо з used to\nЧитаємо експеримент: тиждень підйому о 5 ранку",
    duration: 60,
    blocks: [
      h("Are you a morning person? Sleep, routines and getting used to it"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-morning-person.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: early bird or night owl?\n2. 14 words about sleep and mornings\n3. 6 idioms about sleep\n4. Grammar: be used to, get used to, used to\n5. Reading: the 5 am challenge\n6. Translate into English\n7. Speaking: should work start at 11?\n8. Game: the sleep quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-left-on-read", title: "Left on read: texting, ghosting and digital manners", level: "B2", age: "adults", topic: "Листування й цифровий етикет + must have, might have, can’t have", color: "violet", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо правила листування: чому не відповідають, ghosting, голосові\nВивчаємо 14 слів і 6 ідіом про спілкування онлайн\nРобимо припущення про минуле: must have, might have, can’t have\nЧитаємо лист у колонку порад і даємо свою пораду",
    duration: 60,
    blocks: [
      h("Left on read: texting, ghosting and digital manners"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-left-on-read.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: seen 2 hours ago\n2. 14 words about texting\n3. 6 idioms about communication\n4. Grammar: must have, might have, can’t have\n5. Reading: Dear Ask Holly\n6. Translate into English\n7. Speaking: the rules of texting\n8. Game: the texting quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-do-i-need-this", title: "Do I really need this? Shopping, stuff and minimalism", level: "B1", age: "adults", topic: "Покупки й мінімалізм + too / enough, much / many / a lot of", color: "pink", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо імпульсивні покупки, розпродажі й мінімалізм\nВивчаємо 14 слів і 6 ідіом про гроші й покупки\nТренуємо too / enough і much / many / a lot of / a few / a little\nЧитаємо історію про рік без покупок одягу",
    duration: 60,
    blocks: [
      h("Do I really need this? Shopping, stuff and minimalism"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-do-i-need-this.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: add to cart?\n2. 14 words about shopping\n3. 6 idioms about money\n4. Grammar: too, enough, much, many, a lot of\n5. Reading: a year without new clothes\n6. Translate into English\n7. Speaking: the 30-day rule\n8. Game: the shopping quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-introvert-or-extrovert", title: "Introvert or extrovert? Party survival guide", level: "B1", age: "adults", topic: "Інтроверти й екстраверти + герундій та інфінітив", color: "violet", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо характер, вечірки й «соціальну батарейку»\nВивчаємо 14 слів і 6 ідіом про характер і спілкування\nРозбираємо дієслова з -ing і to: enjoy doing, want to do\nЧитаємо гід виживання на вечірці для інтровертів",
    duration: 60,
    blocks: [
      h("Introvert or extrovert? Party survival guide"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-introvert-or-extrovert.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: Friday night\n2. 14 words about personality\n3. 6 idioms about people\n4. Grammar: verb + -ing or verb + to\n5. Reading: the introvert’s party survival guide\n6. Translate into English\n7. Speaking: the party personality quiz\n8. Game: the people quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-luck-or-hard-work", title: "Lucky or hard-working? What really makes success", level: "B2", age: "adults", topic: "Удача й успіх + третій умовний спосіб", color: "blue", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо, що важливіше для успіху: удача, талант чи праця\nВивчаємо 14 слів і 6 ідіом про успіх і шанс\nГоворимо про минуле, яке могло скластися інакше: third conditional\nЧитаємо історії відомих «щасливих випадків»",
    duration: 60,
    blocks: [
      h("Lucky or hard-working? What really makes success"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-luck-or-hard-work.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: are you lucky?\n2. 14 words about success\n3. 6 idioms about luck\n4. Grammar: the third conditional\n5. Reading: lucky accidents\n6. Translate into English\n7. Speaking: is success 90% luck?\n8. Game: the luck quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-generation-gap", title: "OK boomer: the generation gap", level: "B2", age: "adults", topic: "Покоління + used to і would для звичок у минулому", color: "mustard", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо різницю поколінь: бумери, міленіали, зумери\nВивчаємо 14 слів і 6 ідіом про покоління й зміни\nРозповідаємо про звички минулого з used to і would\nЧитаємо листи бабусі й онуки одна одній",
    duration: 60,
    blocks: [
      h("OK boomer: the generation gap"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-generation-gap.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: then and now\n2. 14 words about generations\n3. 6 idioms about time and age\n4. Grammar: used to and would\n5. Reading: letters across 60 years\n6. Translate into English\n7. Speaking: was life better before?\n8. Game: the generations quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-worst-jobs-ever", title: "The worst job I’ve ever had", level: "B1", age: "adults", topic: "Робота й смішні історії + Past Simple і Past Continuous", color: "pink", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Розповідаємо смішні й жахливі історії про роботу\nВивчаємо 14 слів і 6 ідіом про роботу\nРозповідаємо історії з Past Simple і Past Continuous: while, when\nЧитаємо три історії про найгіршу роботу в житті",
    duration: 60,
    blocks: [
      h("The worst job I’ve ever had"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-worst-jobs-ever.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: would you do this job?\n2. 14 words about jobs\n3. 6 idioms about work\n4. Grammar: the Past Simple and Past Continuous\n5. Reading: three worst jobs\n6. Translate into English\n7. Speaking: tell a work story\n8. Game: the job quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-comfort-zone", title: "Say yes to everything? Leaving your comfort zone", level: "B1", age: "adults", topic: "Зона комфорту + другий умовний спосіб", color: "mint", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо страхи, ризики й вихід із зони комфорту\nВивчаємо 14 слів і 6 ідіом про сміливість і зміни\nГоворимо про уявні ситуації: If I had..., I would...\nЧитаємо історію про місяць, коли автор казав «так» на все",
    duration: 60,
    blocks: [
      h("Say yes to everything? Leaving your comfort zone"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-comfort-zone.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: would you do it?\n2. 14 words about courage\n3. 6 idioms about taking chances\n4. Grammar: the second conditional\n5. Reading: my yes month\n6. Translate into English\n7. Speaking: would you ever...?\n8. Game: the brave quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-tiny-homes", title: "Would you live in 20 m²? Tiny homes and big cities", level: "B1", age: "adults", topic: "Житло й міста + порівняння прикметників", color: "blue", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо маленькі будинки, міста й село, що для нас дім\nВивчаємо 14 слів і 6 ідіом про житло\nПорівнюємо: bigger, the most expensive, as... as, not as... as\nЧитаємо історію пари, яка переїхала в будиночок на 20 м²",
    duration: 60,
    blocks: [
      h("Would you live in 20 m²? Tiny homes and big cities"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-tiny-homes.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: big or small?\n2. 14 words about homes\n3. 6 idioms about home\n4. Grammar: comparatives and superlatives\n5. Reading: 20 square metres of happiness?\n6. Translate into English\n7. Speaking: choose your home\n8. Game: the home quiz\n9. Homework"),
    ],
  },
  {
    id: "lib-adults-knock-on-wood", title: "Knock on wood: superstitions around the world", level: "B1", age: "adults", topic: "Забобони + нульовий і перший умовний спосіб", color: "violet", source: 'murly',
    focus: ["Speaking", "Vocabulary", "Grammar", "Reading"],
    aims: "Обговорюємо прикмети й забобони в різних країнах\nВивчаємо 14 слів і 6 ідіом про удачу й віру\nРозбираємо нульовий і перший умовний спосіб: If you..., you will...\nЧитаємо, звідки взялися найвідоміші прикмети",
    duration: 60,
    blocks: [
      h("Knock on wood: superstitions around the world"),
      t("**Інтерактивний урок на одній сторінці з пультом учителя** (переклади, зразки відповідей і навідні питання до кожного блоку): https://murly.com.ua/game-lessons/lib-adults-knock-on-wood.html"),
      t("**Що в уроці (60 хв):**\n1. Warm-up: do you believe it?\n2. 14 words about superstitions\n3. 6 idioms about luck\n4. Grammar: the zero and first conditional\n5. Reading: where superstitions come from\n6. Translate into English\n7. Speaking: true or invented?\n8. Game: the luck quiz\n9. Homework"),
    ],
  },
];
