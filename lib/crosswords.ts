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
  { id: 'colours', title: 'Colours', level: 'A1', age: 'kids', rows: parse(`
red|the colour of a strawberry|червоний|красный
blue|the colour of the sky on a sunny day|синій|синий
green|the colour of grass|зелений|зелёный
yellow|the colour of the sun and bananas|жовтий|жёлтый
orange|the colour of a carrot|помаранчевий|оранжевый
pink|the colour of a flamingo|рожевий|розовый
purple|red and blue together make this colour|фіолетовий|фиолетовый
brown|the colour of chocolate|коричневий|коричневый
black|the colour of the night sky|чорний|чёрный
white|the colour of snow|білий|белый
grey|the colour of an elephant|сірий|серый
gold|the colour of a winner’s medal|золотий|золотой`) },
  { id: 'toys', title: 'Toys and games', level: 'A1', age: 'kids', rows: parse(`
doll|a toy that looks like a small person|лялька|кукла
ball|you kick it or throw it in games|м’яч|мяч
teddy|a soft toy bear|плюшевий ведмедик|плюшевый мишка
kite|it flies in the wind on a long string|повітряний змій|воздушный змей
puzzle|you put small pieces together to make a picture|пазл|пазл
robot|a toy machine that can move and talk|робот|робот
balloon|you blow air into it at a party|повітряна кулька|воздушный шарик
drum|you hit it to make music|барабан|барабан
blocks|you build towers with them|кубики|кубики
skateboard|a board with four wheels that you ride|скейтборд|скейтборд
game|you play it with friends, sometimes on a board|гра|игра
yoyo|a round toy that goes up and down on a string|йо-йо|йо-йо`) },
  { id: 'sea', title: 'Sea animals', level: 'A1', age: 'kids', rows: parse(`
fish|it lives in water and swims|риба|рыба
shark|a big fish with sharp teeth|акула|акула
whale|the biggest animal in the sea|кит|кит
dolphin|a clever sea animal that loves to jump|дельфін|дельфин
octopus|a sea animal with eight arms|восьминіг|осьминог
crab|it walks sideways on the beach|краб|краб
starfish|a sea animal shaped like a star|морська зірка|морская звезда
jellyfish|a soft sea animal, don’t touch it!|медуза|медуза
turtle|a sea animal with a hard shell|черепаха|черепаха
seal|it lies on rocks and eats fish|тюлень|тюлень
seahorse|a small fish that looks like a horse|морський коник|морской конёк
shrimp|a small pink sea animal|креветка|креветка`) },
  { id: 'farm', title: 'On the farm', level: 'A1', age: 'kids', rows: parse(`
cow|it gives us milk|корова|корова
pig|a pink farm animal that says “oink”|свиня|свинья
horse|you can ride it|кінь|лошадь
sheep|it gives us wool|вівця|овца
goat|it has horns and a beard|коза|коза
chicken|a farm bird that lays eggs|курка|курица
donkey|it looks like a small horse with long ears|віслюк|осёл
farmer|the person who works on a farm|фермер|фермер
tractor|a big farm machine|трактор|трактор
barn|a big building for animals and hay|хлів|сарай
goose|a big white bird that says “honk”|гуска|гусь
lamb|a baby sheep|ягня|ягнёнок`) },
  { id: 'transport', title: 'Transport', level: 'A1', age: 'kids', rows: parse(`
bus|a big car for a lot of people|автобус|автобус
taxi|a car you pay to ride in|таксі|такси
bike|it has two wheels and pedals|велосипед|велосипед
plane|it flies in the sky|літак|самолёт
boat|a small one floats on a lake|човен|лодка
ship|a very big boat|корабель|корабль
train|it goes on rails|потяг|поезд
helicopter|it flies and has blades on top|гелікоптер|вертолёт
tram|a city train that goes along the street|трамвай|трамвай
scooter|you stand on it and push with one foot|самокат|самокат
rocket|it flies into space|ракета|ракета
truck|a big car that carries heavy things|вантажівка|грузовик`) },
  { id: 'bugs', title: 'Bugs and insects', level: 'A2', age: 'kids', rows: parse(`
bee|it makes honey|бджола|пчела
ant|a tiny insect that works very hard|мураха|муравей
butterfly|an insect with beautiful wings|метелик|бабочка
spider|it has eight legs and makes webs|павук|паук
ladybird|a small red insect with black spots|сонечко|божья коровка
fly|a small insect that buzzes around food|муха|муха
mosquito|it bites you on summer evenings|комар|комар
caterpillar|it becomes a butterfly|гусениця|гусеница
beetle|an insect with a hard shiny back|жук|жук
grasshopper|a green insect that jumps very high|коник|кузнечик
dragonfly|an insect with four long wings that lives near rivers|бабка|стрекоза
worm|a long thin animal that lives in the soil|черв’як|червяк`) },
  { id: 'space', title: 'Space', level: 'A2', age: 'kids', rows: parse(`
sun|the star that gives us light and heat|Сонце|Солнце
moon|you see it in the sky at night|Місяць|Луна
star|a small bright light in the night sky|зірка|звезда
planet|Earth and Mars are these|планета|планета
earth|the planet where we live|Земля|Земля
astronaut|a person who travels into space|астронавт|астронавт
alien|a creature from another planet|інопланетянин|инопланетянин
comet|a ball of ice and dust with a long tail|комета|комета
mars|the red planet|Марс|Марс
telescope|you look at the stars through it|телескоп|телескоп
spaceship|astronauts fly in it|космічний корабель|космический корабль
galaxy|a huge group of stars|галактика|галактика`) },
  { id: 'birthday', title: 'Birthday party', level: 'A1', age: 'kids', rows: parse(`
party|friends come together to have fun|вечірка|вечеринка
cake|you eat it on your birthday|торт|торт
candle|you blow it out on a cake|свічка|свеча
present|a gift in a box|подарунок|подарок
balloon|a colourful rubber ball full of air|повітряна кулька|воздушный шарик
card|you write “Happy birthday” in it|листівка|открытка
guest|a person who comes to your party|гість|гость
wish|you make it when you blow out the candles|бажання|желание
music|you dance to it|музика|музыка
dance|to move to music|танцювати|танцевать
sweets|small sugary treats for children|цукерки|конфеты
games|things you play at a party|ігри|игры`) },
  { id: 'irregular', title: 'Irregular verbs: Past Simple', level: 'A2', age: 'teens', rows: parse(`
went|past of “go”|пішов, поїхав|пошёл, поехал
saw|past of “see”|побачив|увидел
ate|past of “eat”|з’їв|съел
bought|past of “buy”|купив|купил
thought|past of “think”|подумав|подумал
took|past of “take”|взяв|взял
made|past of “make”|зробив|сделал
wrote|past of “write”|написав|написал
came|past of “come”|прийшов|пришёл
gave|past of “give”|дав|дал
found|past of “find”|знайшов|нашёл
spoke|past of “speak”|розмовляв|говорил`) },
  { id: 'music', title: 'Music', level: 'A2', age: 'teens', rows: parse(`
song|music with words|пісня|песня
singer|a person who sings|співак|певец
band|a group of musicians|гурт|группа
guitar|an instrument with six strings|гітара|гитара
piano|an instrument with black and white keys|піаніно|пианино
drums|you hit them with sticks|барабани|барабаны
concert|a live music show|концерт|концерт
playlist|a list of songs you save|плейлист|плейлист
headphones|you wear them to listen to music alone|навушники|наушники
violin|a small string instrument you play with a bow|скрипка|скрипка
album|a collection of songs by one artist|альбом|альбом
chorus|the part of a song that repeats|приспів|припев`) },
  { id: 'films', title: 'Films and TV', level: 'A2', age: 'teens', rows: parse(`
film|a story you watch at the cinema|фільм|фильм
actor|a person who plays a role|актор|актёр
cinema|a place with a very big screen|кінотеатр|кинотеатр
popcorn|a snack you eat while you watch|попкорн|попкорн
comedy|a funny film|комедія|комедия
horror|a scary film|фільм жахів|фильм ужасов
cartoon|an animated film|мультфільм|мультфильм
ticket|you buy it to go in|квиток|билет
screen|the film is on it|екран|экран
series|a show with a lot of episodes|серіал|сериал
director|the person who makes a film|режисер|режиссёр
trailer|a short video about a new film|трейлер|трейлер`) },
  { id: 'social', title: 'Social media', level: 'B1', age: 'teens', rows: parse(`
post|a photo or text that you share online|пост|пост
follower|a person who sees your updates|підписник|подписчик
comment|you write it under a post|коментар|комментарий
story|a photo or video that disappears after a day|сторіз|сторис
share|to send a post to your friends|поширити|поделиться
profile|the page about you|профіль|профиль
password|a secret word to log in|пароль|пароль
selfie|a photo you take of yourself|селфі|селфи
hashtag|a word with # in front of it|хештег|хештег
download|to save a file from the internet|завантажити|скачать
notification|a message from an app on your phone|сповіщення|уведомление
viral|so popular that everyone shares it|вірусний|вирусный`) },
  { id: 'nature', title: 'Nature and the planet', level: 'B1', age: 'teens', rows: parse(`
forest|a lot of trees together|ліс|лес
river|water that flows to the sea|річка|река
mountain|a very high hill|гора|гора
ocean|a very big sea|океан|океан
recycle|to use paper or plastic again|переробляти|перерабатывать
plastic|bottles and bags are often made of it|пластик|пластик
pollution|dirty air or water|забруднення|загрязнение
climate|the usual weather in a place|клімат|климат
energy|power from the sun or the wind|енергія|энергия
waste|things we throw away|відходи|отходы
desert|a hot dry place with a lot of sand|пустеля|пустыня
island|land with water all around it|острів|остров`) },
  { id: 'people', title: 'Describing people', level: 'B1', age: 'teens', rows: parse(`
tall|not short|високий|высокий
curly|hair that is not straight|кучерявий|кудрявый
friendly|kind and nice to people|привітний|дружелюбный
lazy|doesn’t like to work|лінивий|ленивый
shy|quiet with new people|сором’язливий|застенчивый
funny|makes people laugh|смішний|смешной
clever|good at thinking and learning|розумний|умный
honest|always tells the truth|чесний|честный
brave|not afraid|сміливий|смелый
polite|always says please and thank you|ввічливий|вежливый
generous|likes to give and share|щедрий|щедрый
beard|hair on a man’s chin|борода|борода`) },
  { id: 'airport', title: 'At the airport', level: 'B1', age: 'adults', rows: parse(`
passport|a document you need to travel abroad|паспорт|паспорт
luggage|all your bags and suitcases|багаж|багаж
suitcase|a big bag for your clothes|валіза|чемодан
gate|the place where you get on the plane|вихід на посадку|выход на посадку
flight|a trip by plane|рейс|рейс
delay|when the plane leaves later than planned|затримка|задержка
boarding|getting on the plane|посадка|посадка
pilot|the person who flies the plane|пілот|пилот
arrivals|the hall where you meet passengers|прибуття|прилёт
departures|flights that are leaving|виліт|вылет
customs|they check what you bring into a country|митниця|таможня
terminal|a big building at the airport|термінал|терминал`) },
  { id: 'restaurant', title: 'At a restaurant', level: 'B1', age: 'adults', rows: parse(`
menu|a list of the food you can order|меню|меню
waiter|a person who brings your food|офіціант|официант
bill|you pay it at the end of the meal|рахунок|счёт
tip|extra money for good service|чайові|чаевые
starter|a small dish before the main course|закуска|закуска
dessert|sweet food at the end of a meal|десерт|десерт
booking|you make it to get a table|бронювання|бронирование
vegetarian|a person who doesn’t eat meat|вегетаріанець|вегетарианец
spicy|food with a lot of chilli|гострий|острый
delicious|very tasty|смачний|вкусный
chef|the main cook in a kitchen|шеф-кухар|шеф-повар
napkin|you wipe your mouth with it|серветка|салфетка`) },
  { id: 'money', title: 'Money', level: 'B1', age: 'adults', rows: parse(`
cash|money in notes and coins|готівка|наличные
card|you pay with it in a shop|картка|карта
price|how much something costs|ціна|цена
discount|a lower price than usual|знижка|скидка
salary|money you get for your work every month|зарплата|зарплата
save|to keep money for later|заощаджувати|копить
spend|to use money to buy things|витрачати|тратить
loan|money you borrow from a bank|позика, кредит|заём, кредит
budget|a plan for your money|бюджет|бюджет
receipt|a piece of paper you get after you pay|чек|чек
bank|a place that keeps your money|банк|банк
coin|round metal money|монета|монета`) },
  { id: 'housework', title: 'Housework', level: 'A2', age: 'adults', rows: parse(`
cook|to make food|готувати|готовить
clean|to make something not dirty|прибирати|убирать
dishes|plates and cups after a meal|посуд|посуда
laundry|clothes that need washing|прання|стирка
iron|you make clothes smooth with it|праска|утюг
vacuum|to clean the floor with a machine|пилососити|пылесосить
dust|grey dirt on furniture|пил|пыль
bin|you put rubbish in it|смітник|мусорное ведро
mop|you wash the floor with it|швабра|швабра
tidy|to put things back in their places|наводити лад|наводить порядок
sweep|to clean the floor with a brush|підмітати|подметать
shopping|buying food and things for the house|покупки|покупки`) },
  { id: 'used-to', title: 'Used to: when I was little', level: 'B1', age: 'teens', rows: parse(`
cartoons|I used to watch these on TV every morning|мультфільми|мультфильмы
playground|a place with swings and slides where kids play|дитячий майданчик|детская площадка
nursery|kids went there before school|дитячий садок|детский сад
swing|you sit on it and go up and down in the park|гойдалка|качели
scared|I used to be ... of the dark|наляканий|испуганный
nap|a short sleep in the afternoon|денний сон|дневной сон
bike|I used to ride my ... with three wheels|велосипед|велосипед
hobby|something you do for fun in your free time|хобі|хобби
habit|something you do again and again, often without thinking|звичка|привычка
childhood|the time when you were a child|дитинство|детство
grandma|I used to visit my ... in the village every summer|бабуся|бабушка
memories|things you remember from the past|спогади|воспоминания`) },
];

export const cwItems = (s: CwSet, mode: 'def' | 'uk' | 'ru') => s.rows.map((r) => ({ q: mode === 'def' ? r.def : mode === 'uk' ? r.uk : r.ru, a: r.en }));
