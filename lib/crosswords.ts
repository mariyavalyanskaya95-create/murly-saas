// Тематичні кросворди Murly. Підказки власні: просте англійське означення + переклад (uk, ru).
// Рядок: слово | означення англійською | українською | російською
export type CwSet = { id: string; title: string; level: string; age: 'kids' | 'teens' | 'adults'; rows: { en: string; def: string; uk: string; ru: string }[] };

const parse = (s: string) => s.trim().split('\n').map((l) => { const [en, def, uk, ru] = l.split('|').map((x) => x.trim()); return { en, def, uk, ru }; });

export const CROSSWORDS: CwSet[] = [
  { id: 'animals', title: 'Animals', level: 'A1', age: 'kids', rows: parse(`
lion|a big yellow cat, the king of animals|лев|лев
monkey|it climbs trees and loves bananas|мавпа|обезьяна
elephant|a very big grey animal with a long nose|слон|слон
giraffe|an animal with a very long neck|жираф|жираф
penguin|a black and white bird that swims but can’t fly|пінгвін|пингвин
zebra|a horse with black and white stripes|зебра|зебра
snake|a long animal with no legs|змія|змея
rabbit|a small animal with long ears|кролик|кролик
frog|a small green animal that jumps and says “croak”|жаба|лягушка
parrot|a colourful bird that can talk|папуга|попугай
tiger|a big orange cat with black stripes|тигр|тигр
duck|a farm bird that says “quack”|качка|утка`) },
  { id: 'food', title: 'Food and drinks', level: 'A1', age: 'kids', rows: parse(`
apple|a red or green fruit|яблуко|яблоко
bread|you make sandwiches with it|хліб|хлеб
cheese|yellow food made from milk|сир|сыр
banana|a long yellow fruit|банан|банан
pizza|a round Italian food with cheese and tomatoes|піца|пицца
milk|a white drink from cows|молоко|молоко
egg|chickens give us this|яйце|яйцо
soup|you eat it with a spoon, it is often hot|суп|суп
carrot|an orange vegetable that rabbits love|морква|морковь
juice|a drink made from fruit|сік|сок
cake|sweet food for a birthday|торт|торт
water|the most important drink|вода|вода`) },
  { id: 'school', title: 'At school', level: 'A1', age: 'kids', rows: parse(`
pencil|you write and draw with it|олівець|карандаш
ruler|it helps you draw straight lines|лінійка|линейка
teacher|the person who teaches the class|вчитель|учитель
book|you read it|книжка|книга
desk|a table at school|парта|парта
rubber|it removes pencil mistakes|гумка|ластик
bag|you carry your books in it|рюкзак|рюкзак
classroom|the room where you have lessons|клас|класс
lesson|English, Maths or Art time|урок|урок
scissors|you cut paper with them|ножиці|ножницы
glue|it makes paper stick|клей|клей
board|the teacher writes on it|дошка|доска`) },
  { id: 'body', title: 'My body', level: 'A1', age: 'kids', rows: parse(`
head|the top part of your body|голова|голова
nose|you smell with it|ніс|нос
mouth|you eat and talk with it|рот|рот
eyes|you see with them|очі|глаза
ears|you hear with them|вуха|уши
hand|it has five fingers|рука|рука
foot|you stand on it|стопа|ступня
knee|the middle of your leg|коліно|колено
teeth|you brush them every morning|зуби|зубы
hair|it grows on your head|волосся|волосы
shoulder|you carry a bag on it|плече|плечо
tummy|food goes here|живіт|живот`) },
  { id: 'clothes', title: 'Clothes', level: 'A2', age: 'kids', rows: parse(`
jacket|you wear it over a T-shirt when it is cool|куртка|куртка
trousers|long clothes for your legs|штани|брюки
dress|clothes for a girl, from the top to the knees|сукня|платье
socks|you wear them in your shoes|шкарпетки|носки
scarf|you wear it around your neck in winter|шарф|шарф
gloves|they keep your hands warm|рукавички|перчатки
boots|big shoes for rain or snow|чоботи|сапоги
skirt|girls wear it, it has no legs|спідниця|юбка
shorts|short trousers for summer|шорти|шорты
hat|you wear it on your head|капелюх|шляпа
sweater|a warm top made of wool|светр|свитер
pyjamas|you sleep in them|піжама|пижама`) },
  { id: 'weather', title: 'Weather and seasons', level: 'A2', age: 'kids', rows: parse(`
sunny|the sky is blue and it is warm|сонячно|солнечно
rainy|you need an umbrella|дощово|дождливо
windy|the trees are moving a lot|вітряно|ветрено
snowy|everything is white|сніжно|снежно
cloudy|you can’t see the sun|хмарно|облачно
summer|the hottest season|літо|лето
winter|the coldest season|зима|зима
spring|flowers start to grow|весна|весна
autumn|leaves fall from the trees|осінь|осень
storm|very bad weather with thunder|гроза|гроза
rainbow|seven colours in the sky after rain|веселка|радуга
umbrella|it keeps you dry|парасолька|зонт`) },
  { id: 'family', title: 'My family', level: 'A1', age: 'kids', rows: parse(`
mother|another word for mum|мама|мама
father|another word for dad|тато|папа
sister|a girl who has the same parents as you|сестра|сестра
brother|a boy who has the same parents as you|брат|брат
grandma|your mum’s or dad’s mother|бабуся|бабушка
grandpa|your mum’s or dad’s father|дідусь|дедушка
aunt|your mum’s or dad’s sister|тітка|тётя
uncle|your mum’s or dad’s brother|дядько|дядя
cousin|the child of your aunt or uncle|двоюрідний брат або сестра|двоюродный брат или сестра
baby|a very young child|немовля|малыш
twins|two children born on the same day to the same mum|близнюки|близнецы
parents|your mum and dad together|батьки|родители`) },
  { id: 'home', title: 'My home', level: 'A1', age: 'kids', rows: parse(`
kitchen|the room where you cook|кухня|кухня
bedroom|the room where you sleep|спальня|спальня
bathroom|the room with a bath and a shower|ванна кімната|ванная
sofa|a long soft seat for two or three people|диван|диван
table|you eat your dinner at it|стіл|стол
chair|you sit on it|стілець|стул
window|you look outside through it|вікно|окно
door|you open it to go into a room|двері|дверь
lamp|it gives light in a room|лампа|лампа
fridge|it keeps food cold|холодильник|холодильник
garden|the place with grass and flowers near a house|сад|сад
stairs|you walk up them to the next floor|сходи|лестница`) },
  { id: 'winter', title: 'Winter', level: 'A1', age: 'kids', rows: parse(`
snow|white and cold, it falls from the sky in winter|сніг|снег
snowman|a man made of snow with a carrot nose|сніговик|снеговик
scarf|you wear it around your neck|шарф|шарф
gloves|you wear them on your hands|рукавички|перчатки
hat|you wear it on your head|шапка|шапка
boots|warm shoes for snow|чоботи|сапоги
ice|frozen water|лід|лёд
sledge|you sit on it and slide down a hill|санки|санки
cold|the opposite of hot|холодний|холодный
skates|special boots for ice|ковзани|коньки
cocoa|a hot chocolate drink|какао|какао
mittens|warm gloves without fingers|рукавиці|варежки`) },
  { id: 'christmas', title: 'Christmas and New Year', level: 'A2', age: 'kids', rows: parse(`
tree|people decorate it with lights and toys|ялинка|ёлка
present|something you give to a friend for a holiday|подарунок|подарок
star|it shines at the top of the tree|зірка|звезда
reindeer|Santa’s animal with big antlers|північний олень|северный олень
stocking|a big sock for small presents|святкова шкарпетка|носок для подарков
candle|it gives light and has a small fire|свічка|свеча
fireworks|colourful lights in the sky at midnight|феєрверк|фейерверк
midnight|twelve o’clock at night|опівніч|полночь
wish|you make it when you blow out candles|бажання|желание
holiday|a day when you don’t go to school|свято|праздник
card|you write wishes on it and send it|листівка|открытка
gingerbread|a sweet brown biscuit with spices|імбирне печиво|имбирное печенье`) },
  { id: 'city', title: 'In the city', level: 'A2', age: 'kids', rows: parse(`
library|you can borrow books there|бібліотека|библиотека
hospital|doctors work there|лікарня|больница
museum|you can see old and famous things there|музей|музей
bakery|a shop that sells bread|пекарня|пекарня
pharmacy|you buy medicine there|аптека|аптека
station|trains stop there|вокзал|вокзал
bridge|it goes over a river|міст|мост
park|a green place with trees where you can walk|парк|парк
cinema|you watch films there|кінотеатр|кинотеатр
crossing|the place where you walk across the road|пішохідний перехід|пешеходный переход
square|an open place in the city centre|площа|площадь
postoffice|you send letters there (two words)|пошта|почта`) },
  { id: 'jobs', title: 'Jobs', level: 'A2', age: 'teens', rows: parse(`
doctor|this person helps people who are ill|лікар|врач
teacher|this person works at a school|вчитель|учитель
pilot|this person flies a plane|пілот|пилот
chef|this person cooks in a restaurant|кухар|повар
farmer|this person works with animals and plants|фермер|фермер
dentist|this person looks after your teeth|стоматолог|стоматолог
firefighter|this person stops fires|пожежник|пожарный
vet|a doctor for animals|ветеринар|ветеринар
waiter|this person brings food in a café|офіціант|официант
builder|this person makes houses|будівельник|строитель
artist|this person paints pictures|художник|художник
journalist|this person writes news|журналіст|журналист`) },
  { id: 'health', title: 'Health', level: 'B1', age: 'teens', rows: parse(`
headache|a pain in your head|головний біль|головная боль
fever|when your body is too hot because you are ill|температура|температура
cough|you do it when your throat hurts|кашель|кашель
medicine|you take it to get better|ліки|лекарство
prescription|a paper from the doctor for the pharmacy|рецепт|рецепт
injury|damage to your body, for example a broken leg|травма|травма
allergy|when your body reacts badly to food or flowers|алергія|аллергия
appointment|a fixed time to see the doctor|запис до лікаря|запись к врачу
healthy|the opposite of ill|здоровий|здоровый
sleep|you need eight hours of it every night|сон|сон
exercise|running, swimming or going to the gym|фізичні вправи|физические упражнения
diet|the food you usually eat|раціон|рацион`) },
  { id: 'shopping', title: 'Shopping', level: 'B1', age: 'adults', rows: parse(`
receipt|the paper you get after you pay|чек|чек
discount|a lower price than usual|знижка|скидка
refund|money you get back when you return something|повернення грошей|возврат денег
cashier|the person who takes your money in a shop|касир|кассир
bargain|something you buy for a very good price|вигідна покупка|выгодная покупка
fittingroom|where you try on clothes (two words)|примірочна|примерочная
basket|you carry your shopping in it|кошик|корзина
queue|a line of people waiting|черга|очередь
sale|a time when shops sell things cheaper|розпродаж|распродажа
brand|the name of the company that makes a product|бренд|бренд
delivery|when a shop brings your order to your home|доставка|доставка
wallet|you keep your money and cards in it|гаманець|кошелёк`) },
  { id: 'feelings', title: 'Feelings', level: 'B1', age: 'teens', rows: parse(`
nervous|how you feel before an exam|знервований|нервный
proud|how you feel when you do something great|гордий|гордый
embarrassed|how you feel when everyone laughs at your mistake|збентежений|смущённый
jealous|you want what somebody else has|ревнивий|ревнивый
grateful|you want to say thank you|вдячний|благодарный
bored|nothing interesting is happening|нудно|скучно
confused|you don’t understand what is going on|розгублений|растерянный
excited|you can’t wait for something good|радісно схвильований|взволнованный
lonely|you are sad because you are alone|самотній|одинокий
relaxed|calm, with no stress|розслаблений|расслабленный
furious|very, very angry|розлючений|в ярости
scared|afraid|наляканий|испуганный`) },
  { id: 'tech', title: 'Technology', level: 'B1', age: 'teens', rows: parse(`
password|a secret word to open your account|пароль|пароль
download|to copy a file from the internet to your device|завантажити|скачать
charger|you use it when your battery is low|зарядка|зарядка
screenshot|a picture of your screen|скриншот|скриншот
keyboard|you type on it|клавіатура|клавиатура
update|a new version of an app|оновлення|обновление
followers|people who see your posts|підписники|подписчики
battery|it gives your phone power|батарея|батарея
headphones|you listen to music with them|навушники|наушники
selfie|a photo you take of yourself|селфі|селфи
browser|the app you use to open websites|браузер|браузер
offline|not connected to the internet|офлайн|офлайн`) },
  { id: 'sports', title: 'Sports and hobbies', level: 'B1', age: 'teens', rows: parse(`
skateboard|a board with four wheels|скейтборд|скейтборд
referee|the person who controls a football match|суддя|судья
champion|the winner of a competition|чемпіон|чемпион
team|a group of players|команда|команда
goal|a point in football|гол|гол
coach|the person who trains athletes|тренер|тренер
gym|a place where you do exercise|спортзал|спортзал
chess|a board game with a king and a queen|шахи|шахматы
skiing|a winter sport on snowy mountains|катання на лижах|катание на лыжах
medal|winners get a gold one|медаль|медаль
match|a game between two teams|матч|матч
practise|to do something again and again to get better|тренуватися|тренироваться`) },
  { id: 'travel', title: 'Travel', level: 'B1', age: 'teens', rows: parse(`
passport|a document you need to fly abroad|паспорт|паспорт
luggage|all your bags and suitcases|багаж|багаж
souvenir|something you buy to remember a trip|сувенір|сувенир
delay|when a train or plane is late|затримка|задержка
ticket|you need it to get on a bus or plane|квиток|билет
hostel|a cheap place to stay with other travellers|хостел|хостел
map|it shows you where to go|мапа|карта
sightseeing|visiting famous places|огляд пам’яток|осмотр достопримечательностей
guide|a person who shows tourists around|гід|гид
border|the line between two countries|кордон|граница
journey|a long trip|подорож|путешествие
backpack|a bag you carry on your back|рюкзак|рюкзак`) },
  { id: 'work', title: 'Work and career', level: 'B2', age: 'adults', rows: parse(`
deadline|the last day to finish something|дедлайн|дедлайн
salary|money you get for your work every month|зарплата|зарплата
colleague|a person you work with|колега|коллега
promotion|getting a better job in the same company|підвищення|повышение
interview|a meeting where they decide if they hire you|співбесіда|собеседование
resign|to leave your job by choice|звільнитися|уволиться
overtime|extra hours after the normal workday|понаднормові|сверхурочные
manager|the person in charge of a team|менеджер|менеджер
freelancer|a person who works for many clients, not one company|фрилансер|фрилансер
meeting|people get together to discuss work|нарада|совещание
skills|things you are good at|навички|навыки
burnout|when you are completely exhausted by work|вигорання|выгорание`) },
  { id: 'phrasal', title: 'Phrasal verbs', level: 'B2', age: 'adults', rows: parse(`
giveup|to stop trying (give ...)|здатися|сдаться
lookafter|to take care of (look ...)|доглядати|присматривать
runout|to have nothing left (run ...)|закінчитися|закончиться
putoff|to do it later (put ...)|відкладати|откладывать
findout|to discover information (find ...)|дізнатися|узнать
turndown|to say no to an offer (turn ...)|відхилити|отклонить
getover|to feel better after something bad (get ...)|пережити|пережить
setup|to start a company (set ...)|заснувати|основать
showoff|to try to impress people (show ...)|хизуватися|хвастаться
bringup|to raise a child (bring ...)|виховувати|воспитывать
carryon|to continue (carry ...)|продовжувати|продолжать
breakdown|to stop working, about a car (break ...)|зламатися|сломаться`) },
];

export const cwItems = (s: CwSet, mode: 'def' | 'uk' | 'ru') => s.rows.map((r) => ({ q: mode === 'def' ? r.def : mode === 'uk' ? r.uk : r.ru, a: r.en }));
