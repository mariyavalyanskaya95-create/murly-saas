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
rooster|a male chicken that wakes everyone up in the morning|півень|петух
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
rubbish|things you throw away|сміття|мусор
dishwasher|a machine that washes plates and cups|посудомийка|посудомойка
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
  { id: 'fruit', title: 'Fruit and vegetables', level: 'A1', age: 'kids', rows: parse(`
banana|a long yellow fruit that monkeys love|банан|банан
apple|a red or green fruit, one a day keeps the doctor away|яблуко|яблоко
orange|a round fruit and also a colour|апельсин|апельсин
grapes|small round fruits that grow in bunches|виноград|виноград
lemon|a yellow fruit that tastes very sour|лимон|лимон
cherry|a small red fruit with a stone inside|вишня|вишня
carrot|an orange vegetable that rabbits love|морква|морковь
potato|you make chips and fries from it|картопля|картофель
tomato|a red vegetable for salad and ketchup|помідор|помидор
cucumber|a long green vegetable for salad|огірок|огурец
onion|a vegetable that can make you cry|цибуля|лук
pear|a green or yellow fruit, wide at the bottom|груша|груша`) },
  { id: 'pets', title: 'Pets', level: 'A1', age: 'kids', rows: parse(`
kitten|a baby cat|кошеня|котёнок
puppy|a baby dog|цуценя|щенок
hamster|a small furry pet that runs on a wheel|хом’ячок|хомяк
parrot|a colourful bird that can talk|папуга|попугай
goldfish|a small orange fish in a bowl|золота рибка|золотая рыбка
rabbit|a pet with long ears that hops|кролик|кролик
turtle|a slow animal with a shell|черепаха|черепаха
cage|a home with bars for a bird or a hamster|клітка|клетка
lead|you put it on a dog for a walk|повідець|поводок
bowl|a pet eats or drinks from it|миска|миска
vet|a doctor for animals|ветеринар|ветеринар
feed|to give food to an animal|годувати|кормить`) },
  { id: 'kitchen', title: 'In the kitchen', level: 'A2', age: 'kids', rows: parse(`
fridge|it keeps food cold|холодильник|холодильник
oven|you bake a cake in it|духовка|духовка
spoon|you eat soup with it|ложка|ложка
fork|you eat pasta with it|виделка|вилка
knife|you cut bread with it|ніж|нож
plate|you put your food on it|тарілка|тарелка
cup|you drink tea from it|чашка|чашка
kettle|it boils water for tea|чайник|чайник
pan|you fry eggs in it|сковорідка|сковорода
sink|you wash the dishes in it|раковина|раковина
recipe|instructions for cooking a dish|рецепт|рецепт
apron|you wear it so your clothes stay clean when you cook|фартух|фартук`) },
  { id: 'park', title: 'At the park', level: 'A1', age: 'kids', rows: parse(`
slide|you go down it fast at the playground|гірка|горка
bench|a long seat in the park|лавка|скамейка
skateboard|a board with wheels that you ride|скейтборд|скейтборд
grass|green plants on the ground|трава|трава
pond|a small lake with ducks|ставок|пруд
fountain|water that goes up into the air in a park|фонтан|фонтан
kite|it flies in the wind on a string|повітряний змій|воздушный змей
ball|you kick or throw it|м’яч|мяч
picnic|a meal you eat outside on a blanket|пікнік|пикник
squirrel|a small animal with a fluffy tail that eats nuts|білка|белка
flowers|they are pretty and smell nice|квіти|цветы
path|a narrow way to walk on|стежка|тропинка`) },
  { id: 'fairy', title: 'Fairy tales', level: 'A2', age: 'kids', rows: parse(`
castle|a big old building where a king lives|замок|замок
princess|the daughter of a king and queen|принцеса|принцесса
dragon|a big animal with wings that breathes fire|дракон|дракон
witch|a woman with a broom and a black hat|відьма|ведьма
wizard|a man who can do magic|чарівник|волшебник
fairy|a tiny magic person with wings|фея|фея
giant|a very, very big person in stories|велетень|великан
crown|a king wears it on his head|корона|корона
magic|wands and spells are full of it|магія|магия
forest|a place with lots of trees|ліс|лес
wolf|a wild animal like a dog, often bad in stories|вовк|волк
spell|magic words that make something happen|закляття|заклинание`) },
  { id: 'garden', title: 'In the garden', level: 'A2', age: 'kids', rows: parse(`
seed|a plant grows from it|насінина|семечко
soil|plants grow in it, it is brown|ґрунт|почва
gardener|a person who looks after a garden|садівник|садовник
rose|a red flower with thorns|троянда|роза
sunflower|a tall yellow flower that turns to the sun|соняшник|подсолнух
worm|a long thin animal that lives in the ground|черв’як|червяк
ladybird|a small red insect with black spots|сонечко|божья коровка
butterfly|an insect with beautiful wings|метелик|бабочка
spade|a tool for digging|лопата|лопата
leaf|a green part of a tree|листок|лист
grow|to get bigger|рости|расти
fence|it goes around the garden|паркан|забор`) },
  { id: 'dinosaurs', title: 'Dinosaurs', level: 'A2', age: 'kids', rows: parse(`
fossil|old bones or shapes kept in stone|скам’янілість|окаменелость
bones|a skeleton is made of them|кістки|кости
extinct|when an animal does not live on Earth any more|вимерлий|вымерший
egg|baby dinosaurs came out of it|яйце|яйцо
claws|sharp nails on feet|кігті|когти
teeth|T-rex had big sharp ones in its mouth|зуби|зубы
tail|it is at the end of the body|хвіст|хвост
huge|very, very big|величезний|огромный
museum|you can see dinosaur skeletons there|музей|музей
herbivore|an animal that eats only plants|травоїдний|травоядный
volcano|a mountain that can throw out hot lava|вулкан|вулкан
scales|small hard pieces on a reptile’s skin|луска|чешуя`) },
  { id: 'summer', title: 'Summer holidays', level: 'A1', age: 'kids', rows: parse(`
beach|sand by the sea|пляж|пляж
sand|you build castles with it|пісок|песок
swim|to move in water|плавати|плавать
sunglasses|you wear them to protect your eyes from the sun|сонцезахисні окуляри|солнечные очки
shorts|short trousers for hot weather|шорти|шорты
shell|you find it on the beach|мушля|ракушка
wave|water that moves on the sea|хвиля|волна
camp|a place where kids stay in summer|табір|лагерь
holiday|time with no school|канікули|каникулы
suncream|you put it on your skin so you don't burn|сонцезахисний крем|солнцезащитный крем
hot|the opposite of cold|спекотний|жаркий
towel|you dry yourself with it|рушник|полотенце`) },
  { id: 'opposites', title: 'Opposites', level: 'A2', age: 'kids', rows: parse(`
tall|the opposite of short|високий|высокий
dangerous|the opposite of safe|небезпечний|опасный
happy|the opposite of sad|щасливий|счастливый
full|the opposite of empty|повний|полный
heavy|the opposite of light|важкий|тяжёлый
noisy|the opposite of quiet|галасливий|шумный
young|the opposite of old (for people)|молодий|молодой
easy|the opposite of difficult|легкий|лёгкий
beautiful|the opposite of ugly|гарний|красивый
strong|the opposite of weak|сильний|сильный
interesting|the opposite of boring|цікавий|интересный
cheap|the opposite of expensive|дешевий|дешёвый`) },
  { id: 'shapes', title: 'Shapes and numbers', level: 'A1', age: 'kids', rows: parse(`
circle|a round shape|коло|круг
square|a shape with four equal sides|квадрат|квадрат
triangle|a shape with three sides|трикутник|треугольник
star|a shape that shines in the night sky|зірка|звезда
heart|a shape that means love|серце|сердце
twelve|ten plus two|дванадцять|двенадцать
twenty|ten times two|двадцять|двадцать
seven|days in a week|сім|семь
hundred|ten times ten|сто|сто
eleven|one more than ten|одинадцять|одиннадцать
oval|the shape of an egg|овал|овал
line|a long thin mark from one point to another|лінія|линия`) },
  { id: 'subjects', title: 'School subjects', level: 'A2', age: 'teens', rows: parse(`
maths|numbers and sums|математика|математика
history|the subject about the past|історія|история
geography|countries, maps and mountains|географія|география
biology|the subject about living things|біологія|биология
chemistry|the subject about substances and reactions|хімія|химия
physics|the subject about energy, force and light|фізика|физика
art|drawing and painting|малювання|рисование
music|singing and instruments|музика|музыка
literature|books and poems|література|литература
timetable|it shows when each lesson is|розклад|расписание
homework|tasks you do at home after school|домашнє завдання|домашнее задание
exam|a big important test|іспит|экзамен`) },
  { id: 'gaming', title: 'Video games', level: 'A2', age: 'teens', rows: parse(`
level|a stage in a game|рівень|уровень
player|a person who plays|гравець|игрок
score|your points in a game|рахунок|счёт
controller|you hold it to play on a console|контролер|контроллер
online|playing with people on the internet|онлайн|онлайн
lives|in a game you lose them, then it is game over|життя|жизни
boss|a very strong enemy at the end of a level|бос|босс
upgrade|to make something better or stronger|покращити|улучшить
skin|a new look for your character|скін|скин
team|players who play together|команда|команда
save|to keep your progress in a game|зберегти|сохранить
headset|headphones with a microphone|гарнітура|гарнитура`) },
  { id: 'cooking', title: 'Cooking verbs', level: 'B1', age: 'teens', rows: parse(`
boil|to cook in very hot water|варити|варить
roast|to cook meat or vegetables in the oven|запікати|запекать
bake|to cook a cake in the oven|пекти|печь
slice|to cut into thin pieces|нарізати скибочками|нарезать ломтиками
peel|to take the skin off fruit or vegetables|чистити|чистить
grate|to rub cheese into small pieces|натерти|натереть
stir|to mix soup with a spoon|помішувати|помешивать
mix|to put things together|змішувати|смешивать
pour|to make a liquid go from a jug into a cup|наливати|наливать
melt|to make chocolate or butter liquid with heat|розтопити|растопить
taste|to try food to see how it is|куштувати|пробовать
season|to add salt and pepper|приправити|приправить`) },
  { id: 'personality', title: 'Personality', level: 'B1', age: 'teens', rows: parse(`
kind|nice and caring to others|добрий|добрый
honest|always tells the truth|чесний|честный
shy|feels nervous with new people|сором’язливий|стеснительный
brave|not afraid of danger|сміливий|смелый
lazy|does not want to work|лінивий|ленивый
funny|makes people laugh|смішний|смешной
patient|can wait calmly|терплячий|терпеливый
generous|happy to give things to others|щедрий|щедрый
bossy|always tells others what to do|владний|любит командовать
creative|has lots of new ideas|творчий|творческий
selfish|thinks only about himself or herself|егоїстичний|эгоистичный
polite|has good manners, says please and thank you|ввічливий|вежливый`) },
  { id: 'mystery', title: 'Mystery and detectives', level: 'B1', age: 'teens', rows: parse(`
clue|a sign that helps to solve a mystery|підказка|улика
detective|a person who solves mysteries|детектив|детектив
secret|something nobody must know|таємниця|тайна
witness|a person who saw what happened|свідок|свидетель
suspect|a person who maybe did it|підозрюваний|подозреваемый
footprint|a mark from a shoe on the ground|слід|след
alibi|proof that you were somewhere else|алібі|алиби
missing|lost, nobody can find it|зниклий|пропавший
torch|a small light you carry|ліхтарик|фонарик
evidence|facts that show what is true|докази|доказательства
solve|to find the answer|розгадати|разгадать
hidden|not easy to see or find|прихований|спрятанный`) },
  { id: 'resolutions', title: 'New Year goals', level: 'B1', age: 'teens', rows: parse(`
goal|something you want to do in the future|мета|цель
habit|something you do often|звичка|привычка
promise|to say you will really do something|обіцяти|обещать
improve|to get better|покращити|улучшить
healthy|good for your body|здоровий|здоровый
plan|what you are going to do|план|план
achieve|to reach a goal|досягти|достичь
save|to keep money, not spend it|заощаджувати|копить
practise|to do something again and again to get better|практикувати|практиковать
fluent|speaking a language easily and well|вільно|свободно
motivation|the reason you want to do something|мотивація|мотивация
challenge|something new and difficult to try|виклик|вызов`) },
  { id: 'friendship', title: 'Friends and friendship', level: 'B1', age: 'teens', rows: parse(`
trust|to believe someone is honest|довіряти|доверять
support|to help someone when it's hard|підтримувати|поддерживать
argue|to have an angry talk with someone|сваритися|ссориться
apologise|to say sorry|вибачатися|извиняться
share|to give part of what you have to others|ділитися|делиться
loyal|always on your side|вірний|верный
secret|something you only tell a best friend|секрет|секрет
classmate|a person in your class|однокласник|одноклассник
gift|something you give a friend on their birthday|подарунок|подарок
advice|ideas about what someone should do|порада|совет
forgive|to stop being angry with someone|пробачити|простить
together|with each other|разом|вместе`) },
  { id: 'camping', title: 'Camping and hiking', level: 'B1', age: 'teens', rows: parse(`
tent|you sleep in it when you camp|намет|палатка
campfire|a fire you sit around in the evening|багаття|костёр
backpack|a bag you carry on your back|рюкзак|рюкзак
map|it shows you the way|карта|карта
compass|it shows north|компас|компас
hike|a long walk in nature|похід|поход
river|water that flows to the sea|річка|река
mountain|a very high hill|гора|гора
torch|a small light you carry at night|ліхтарик|фонарик
mosquito|a small insect that bites|комар|комар
lake|a big area of water with land around it|озеро|озеро
matches|you use them to light a fire|сірники|спички`) },
  { id: 'hotel', title: 'At the hotel', level: 'B1', age: 'adults', rows: parse(`
reception|the desk where you check in|рецепція|ресепшн
booking|a reservation|бронювання|бронирование
guest|a person who stays at a hotel|гість|гость
key|it opens your room|ключ|ключ
luggage|your bags and suitcases|багаж|багаж
lift|it takes you up to your floor|ліфт|лифт
breakfast|the morning meal|сніданок|завтрак
single|a room for one person|одномісний|одноместный
view|what you can see from the window|вид|вид
checkout|when you leave the hotel and pay|виселення|выезд
towels|you dry yourself with them|рушники|полотенца
receptionist|the person at the front desk|адміністратор|администратор`) },
  { id: 'doctor', title: 'At the doctor’s', level: 'B1', age: 'adults', rows: parse(`
appointment|a time you agree to see the doctor|запис|запись
symptoms|signs that you are ill|симптоми|симптомы
fever|a high body temperature|температура|температура
cough|you do it when your throat hurts|кашель|кашель
prescription|a paper from the doctor for medicine|рецепт|рецепт
pharmacy|a shop that sells medicine|аптека|аптека
headache|pain in your head|головний біль|головная боль
allergy|when your body reacts badly to something|алергія|аллергия
rest|to relax and not work|відпочинок|отдых
pills|small pieces of medicine you swallow|таблетки|таблетки
nurse|a person who helps the doctor and looks after patients|медсестра|медсестра
recover|to get well again|одужати|выздороветь`) },
  { id: 'office', title: 'In the office', level: 'B1', age: 'adults', rows: parse(`
meeting|people come together to talk about work|нарада|совещание
deadline|the last day to finish a task|дедлайн|дедлайн
colleague|a person you work with|колега|коллега
manager|the person in charge of a team|керівник|руководитель
printer|it puts documents on paper|принтер|принтер
salary|money you get for your work every month|зарплата|зарплата
schedule|a plan of times and dates|графік|график
email|a message you send by computer|електронний лист|электронное письмо
report|a document about results|звіт|отчёт
project|a planned piece of work|проєкт|проект
break|a short rest during work|перерва|перерыв
promotion|getting a higher job|підвищення|повышение`) },
  { id: 'renting', title: 'Renting a flat', level: 'B1', age: 'adults', rows: parse(`
landlord|the owner of a flat you rent|орендодавець|арендодатель
tenant|a person who rents a flat|орендар|арендатор
rent|money you pay every month to live in a flat|орендна плата|арендная плата
deposit|money you pay first, you get it back at the end|застава|залог
contract|a document you both sign|договір|договор
furnished|with furniture in it|мебльований|меблированный
bills|money for electricity, water and gas|комунальні платежі|коммунальные платежи
neighbours|people who live next door|сусіди|соседи
balcony|a small area outside a flat with a railing|балкон|балкон
repair|to fix something broken|ремонтувати|ремонтировать
lease|a rental agreement for a long time|оренда|аренда
move|to go to live in a new place|переїжджати|переезжать`) },
  { id: 'falsefriends', title: 'False friends', level: 'B2', age: 'adults', rows: parse(`
magazine|a thin book with news and photos, not a shop|журнал|журнал
fabric|material for clothes, not a factory|тканина|ткань
accurate|correct and exact, not neat|точний|точный
sympathetic|kind to someone who is sad|співчутливий|сочувствующий
actual|real, not modern|справжній|настоящий
decade|ten years, not ten days|десятиліття|десятилетие
novel|a long book story|роман|роман
prospect|a chance for the future, not an avenue|перспектива|перспектива
artist|a painter, not an actor|художник|художник
complexion|the colour of the skin on your face|колір обличчя|цвет лица
data|facts and numbers, not a date|дані|данные
intelligent|clever and smart|розумний|умный`) },
  { id: 'news', title: 'News and media', level: 'B1', age: 'adults', rows: parse(`
headline|the title of a news story|заголовок|заголовок
article|a piece of writing in a newspaper|стаття|статья
journalist|a person who writes the news|журналіст|журналист
interview|questions and answers with a person|інтерв’ю|интервью
newspaper|news printed on paper every day|газета|газета
report|to tell people about events|повідомляти|сообщать
source|where information comes from|джерело|источник
fake|not real, not true|фейковий|фейковый
podcast|an audio show you can download|подкаст|подкаст
channel|a TV or YouTube station|канал|канал
weather|the forecast tells you about it|погода|погода
audience|people who watch or listen|аудиторія|аудитория`) },
];

export const cwItems = (s: CwSet, mode: 'def' | 'uk' | 'ru') => s.rows.map((r) => ({ q: mode === 'def' ? r.def : mode === 'uk' ? r.uk : r.ru, a: r.en }));
