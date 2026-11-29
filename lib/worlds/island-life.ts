// Життя котика як у Sims: бажання (wishes), історії з кроків (stories) і словничок (My words).
// Усе в грі англійською; українське слово тільки як підказка в словничку.
import { HOME_ITEMS } from './home-items';
import { PRODUCTS } from './island-data';

export type Need = 'food' | 'energy' | 'fun';
// ev: події, які виконують бажання. 'eat' підходить до 'eat:apple' (префікс до двокрапки).
// home: предмет такого типу має стояти вдома. pic: k:<kenney>, p:<product>, x:<code item>.
export type When = 'night' | 'day' | 'rain' | 'dry' | 'winter';
export type Wish = { id: string; en: string; word: string; uk: string; ev: string[]; tip: string; coins: number; need?: Need; home?: string; pet?: boolean; pic?: string; topic: Topic; when?: When };
export type Ctx = { night: boolean; rain: boolean; winter: boolean };
export type Topic = 'home' | 'food' | 'fun' | 'places' | 'people' | 'actions' | 'clothes';
export const TOPICS: { id: Topic; en: string }[] = [
  { id: 'home', en: 'At home' }, { id: 'food', en: 'Food' }, { id: 'fun', en: 'Fun and hobbies' }, { id: 'places', en: 'Places and jobs' },
  { id: 'people', en: 'People and pets' }, { id: 'actions', en: 'Actions' }, { id: 'clothes', en: 'Clothes' },
];

const FRUIT = ['eat:apple', 'eat:banana', 'eat:orange', 'eat:strawberries', 'eat:dish:fruitsalad'];
const VEG = ['shop:tomato', 'shop:cucumber', 'shop:lettuce', 'shop:carrots', 'shop:potatoes', 'shop:onion', 'shop:pepper'];
const MEAL = ['cook'];
const W = (id: string, en: string, word: string, uk: string, ev: string[], tip: string, topic: Topic, o: Partial<Wish> = {}): Wish => ({ id, en, word, uk, ev, tip, topic, coins: 3, ...o });

export const WISHES: Wish[] = [
  // ---- втома ----
  W('nap', 'I want to have a nap in my bed.', 'bed', 'ліжко', ['use:sleep'], 'Go home and walk to your bed.', 'home', { need: 'energy', home: 'sleep', pic: 'k:bedSingle' }),
  W('rest', 'I want to sit on a sofa and rest.', 'sofa', 'диван', ['use:sit'], 'Walk to a sofa, a chair or a bench.', 'home', { need: 'energy', pic: 'k:loungeSofa', coins: 2 }),
  W('sun', 'I want to lie in the sun on the beach.', 'beach', 'пляж', ['use:sunbathe'], 'Go to the beach and lie on a sun lounger.', 'places', { need: 'energy', when: 'dry' }),
  W('bath', 'I want to have a bubble bath.', 'bath', 'ванна', ['use:bath'], 'Go home and walk to the bath.', 'home', { need: 'energy', home: 'bath', pic: 'k:bathtub' }),
  W('shower', 'I want to have a shower.', 'shower', 'душ', ['use:shower'], 'Go home and walk to the shower.', 'home', { need: 'energy', home: 'shower', pic: 'k:showerRound' }),
  W('fire', 'I want to warm up by the fireplace.', 'fireplace', 'камін', ['use:fire'], 'Go home and walk to your fireplace.', 'home', { need: 'energy', home: 'fire', pic: 'x:x-fireplace' }),
  // ---- голод ----
  W('fruit', 'I want to eat some fruit.', 'fruit', 'фрукти', FRUIT, 'Buy an apple, a banana or an orange at the supermarket. Then eat it from your bag.', 'food', { need: 'food', pic: 'p:apple' }),
  W('pancakes', 'I want to cook pancakes.', 'pancakes', 'млинці', ['cook:pancakes'], 'Open the fridge, put flour, eggs and milk in the pan and cook.', 'food', { need: 'food', coins: 4 }),
  W('omelette', 'I want to make an omelette.', 'eggs', 'яйця', ['cook:omelette', 'cook:friedegg'], 'Put eggs and cheese in the pan at home.', 'food', { need: 'food', pic: 'p:eggs', coins: 4 }),
  W('toast', 'I want some toast for breakfast.', 'toaster', 'тостер', ['use:toast'], 'Go home and use the toaster.', 'home', { need: 'food', home: 'toast', pic: 'k:toaster' }),
  W('cocoa', 'I want a cup of hot chocolate.', 'hot chocolate', 'гарячий шоколад', ['use:coffee', 'eat:cocoa', 'eat:cafe-cocoa'], 'Use the coffee machine at home or buy one at the Cat Cafe.', 'food', { need: 'food', pic: 'p:cocoa' }),
  W('icecream', 'I want to eat an ice cream.', 'ice cream', 'морозиво', ['eat:icecream'], 'Buy an ice cream at the supermarket (frozen food) and eat it.', 'food', { need: 'food', pic: 'p:icecream' }),
  W('picnic', 'I want to have a picnic in the park.', 'picnic', 'пікнік', ['use:picnic'], 'Find the picnic blanket in the park.', 'food', { need: 'food', when: 'dry' }),
  W('marsh', 'I want to roast marshmallows.', 'campfire', 'багаття', ['use:marsh'], 'Find the campfire near the tent.', 'fun', { need: 'food' }),
  W('soup', 'I want to heat up some soup.', 'microwave', 'мікрохвильовка', ['use:micro', 'cook:stew'], 'Use the microwave at home or cook a vegetable stew.', 'home', { need: 'food', pic: 'k:kitchenMicrowave' }),
  W('veg', 'I need some vegetables.', 'vegetables', 'овочі', VEG, 'Go to the supermarket and buy tomatoes, carrots or potatoes.', 'food', { need: 'food', pic: 'p:carrots' }),
  W('milk', 'I need milk for my fridge.', 'milk', 'молоко', ['shop:milk'], 'Buy a bottle of milk at the supermarket.', 'food', { need: 'food', pic: 'p:milk', coins: 2 }),
  W('bread', 'I need a loaf of bread.', 'bread', 'хліб', ['shop:bread', 'shop:bun'], 'Buy bread at the supermarket.', 'food', { need: 'food', pic: 'p:bread', coins: 2 }),
  W('meal', 'I want to cook a big dinner.', 'dinner', 'вечеря', MEAL, 'Go home, open the fridge, put food in the pan and cook.', 'food', { need: 'food', pic: 'k:kitchenStove', coins: 4 }),
  W('fish-eat', 'I want to eat grilled fish.', 'fish', 'риба', ['cook:grilledfish'], 'Buy a fish at the supermarket or catch one, then cook it.', 'food', { need: 'food', pic: 'p:fish', coins: 5 }),
  // ---- нудно ----
  W('tv', 'I want to watch cartoons on TV.', 'television', 'телевізор', ['use:tv'], 'Go home and walk to the TV.', 'home', { need: 'fun', home: 'tv', pic: 'k:televisionModern' }),
  W('read', 'I want to read a book.', 'bookcase', 'книжкова шафа', ['use:read'], 'Walk to a bookcase at home.', 'home', { need: 'fun', home: 'read', pic: 'k:bookcaseOpen' }),
  W('music', 'I want to listen to music.', 'radio', 'радіо', ['use:music'], 'Turn on the radio at home.', 'home', { need: 'fun', home: 'music', pic: 'k:radio' }),
  W('swing', 'I want to go on the swings.', 'swing', 'гойдалка', ['use:swing'], 'Find the swings in the park.', 'fun', { need: 'fun', coins: 2 }),
  W('swim', 'I want to swim in the pool.', 'swimming pool', 'басейн', ['use:swim'], 'Find the swimming pool and jump in.', 'fun', { need: 'fun', when: 'dry' }),
  W('sand', 'I want to build a sandcastle.', 'sandcastle', 'замок з піску', ['use:sand'], 'Go to the beach and find the sandpit.', 'fun', { need: 'fun', when: 'dry' }),
  W('hoops', 'I want to play basketball.', 'basketball', 'баскетбол', ['use:hoops'], 'Find the basketball hoop in the park.', 'fun', { need: 'fun' }),
  W('fountain', 'I want to make a wish at the fountain.', 'fountain', 'фонтан', ['use:wish'], 'Walk to the fountain in the middle of the island.', 'places', { need: 'fun', coins: 2 }),
  W('dance', 'I want to dance!', 'dance', 'танцювати', ['emote:dance'], 'Press Do, then Dance. Or press Q.', 'actions', { need: 'fun', coins: 2 }),
  W('fish', 'I want to catch a fish.', 'fishing rod', 'вудка', ['job:fish'], 'Go to the pier and go fishing.', 'fun', { need: 'fun' }),
  W('piano', 'I want to play the piano.', 'piano', 'піаніно', ['use:piano'], 'Go home and play your piano.', 'fun', { need: 'fun', home: 'piano', pic: 'x:x-piano' }),
  W('paint', 'I want to paint a picture.', 'easel', 'мольберт', ['use:paint'], 'Go home and walk to your easel.', 'fun', { need: 'fun', home: 'paint', pic: 'x:x-easel' }),
  W('aquarium', 'I want to feed my fish.', 'aquarium', 'акваріум', ['use:aquarium'], 'Go home and walk to the aquarium.', 'home', { need: 'fun', home: 'aquarium', pic: 'x:x-aquarium' }),
  W('plant', 'I want to water my plant.', 'plant', 'рослина', ['use:plant'], 'Go home and water the plant.', 'home', { need: 'fun', home: 'plant', pic: 'k:pottedPlant', coins: 2 }),
  W('garden', 'I want to grow vegetables in my garden.', 'garden', 'город', ['garden'], 'Walk to your vegetable garden near your house.', 'home', { need: 'fun' }),
  W('teddy', 'I want to hug my teddy bear.', 'teddy bear', 'плюшевий ведмедик', ['use:hug'], 'Go home and hug the teddy bear.', 'home', { need: 'fun', home: 'hug', pic: 'k:bear', coins: 2 }),
  W('computer', 'I want to play a word game.', 'computer', "комп'ютер", ['use:computer'], 'Go home and use the computer.', 'home', { need: 'fun', home: 'computer', pic: 'k:computerScreen' }),
  W('telescope', 'I want to look at the stars.', 'telescope', 'телескоп', ['use:telescope'], 'Go home and look through your telescope.', 'fun', { need: 'fun', home: 'telescope', pic: 'x:x-telescope', when: 'night' }),
  W('tree', 'I want to decorate the Christmas tree.', 'Christmas tree', 'ялинка', ['use:tree'], 'Go home and walk to your Christmas tree.', 'home', { need: 'fun', home: 'tree', pic: 'x:x-xmastree' }),
  W('toys', 'I want to play with my toys.', 'toy box', 'скриня з іграшками', ['use:toys'], 'Go home and open the toy box.', 'home', { need: 'fun', home: 'toys', pic: 'x:x-toybox' }),
  W('sew', 'I want to make a new scarf.', 'sewing machine', 'швейна машинка', ['use:sew'], 'Go home and use your sewing machine.', 'clothes', { need: 'fun', home: 'sew', pic: 'x:x-sewing' }),
  // ---- друзі й улюбленці ----
  W('chat', 'I want to chat with a friend.', 'friend', 'друг', ['job:chat', 'friend'], 'Walk up to any cat and press Talk.', 'people'),
  W('pet', 'I want to play with my pet.', 'pet', 'домашній улюбленець', ['pet'], 'Press Do and play with your pet.', 'people', { pet: true }),
  W('grandma', 'I want to help Grandma Rose.', 'grandmother', 'бабуся', ['job:errand'], 'Read the notice board near the fountain.', 'people', { coins: 4 }),
  W('nice', 'I want to say something nice.', 'kind', 'добрий', ['friend'], 'Talk to a cat and choose Say something nice.', 'people', { coins: 2 }),
  // ---- робота й місця ----
  W('cafe', 'I want to work at the Cat Cafe.', 'cafe', 'кафе', ['job:cafe'], 'Go into the Cat Cafe and talk to Chef Mia.', 'places', { coins: 4 }),
  W('bakery', 'I want to bake a cake.', 'bakery', 'пекарня', ['job:bakery'], 'Go into the bakery and make a cake.', 'places', { coins: 4 }),
  W('boutique', 'I want to help at the boutique.', 'clothes shop', 'магазин одягу', ['job:boutique'], 'Go into the boutique and dress a customer.', 'places', { coins: 4 }),
  W('post', 'I want to deliver a parcel.', 'post office', 'пошта', ['job:post'], 'Go into the post office and take a parcel.', 'places', { coins: 4 }),
  W('taxi', 'I want to drive a taxi.', 'taxi', 'таксі', ['job:taxi'], 'Find the taxi stand and take a passenger.', 'places', { coins: 4 }),
  W('school', 'I want to have a lesson at school.', 'lesson', 'урок', ['job:school'], 'Go into Murly School and talk to Miss Apple.', 'places', { coins: 4 }),
  W('lighthouse', 'I want to visit the lighthouse.', 'lighthouse', 'маяк', ['job:keeper'], 'Walk to the red and white lighthouse.', 'places', { coins: 4 }),
  W('market', 'I want to sell fruit at the market.', 'market', 'ринок', ['job:market'], 'Go to the Fruit Market and help a customer.', 'places', { coins: 4 }),
  W('salon', 'I want to cut some hair.', 'hairdresser', 'перукар', ['job:salon'], 'Go into the hair salon and help a customer.', 'places', { coins: 4 }),
  W('icejob', 'I want to sell ice cream on the beach.', 'ice cream van', 'фургон з морозивом', ['job:icecream'], 'Find the ice cream stand on the beach.', 'places', { coins: 4 }),
  W('lost', 'I want to find a lost thing.', 'notice board', 'дошка оголошень', ['job:lost'], 'Read the notice board near the fountain.', 'places', { coins: 4 }),
  // ---- одяг і покупки ----
  W('look', 'I want to try on new clothes.', 'mirror', 'дзеркало', ['wear', 'use:mirror', 'use:wardrobe'], 'Press Me, then My look.', 'clothes', { pic: 'k:bathroomMirror', coins: 2 }),
  W('buy', 'I want to buy something new.', 'shop', 'магазин', ['buy'], 'Press Shop and choose something nice.', 'places', { coins: 2 }),
  W('umbrella', 'It\u2019s raining! I need my umbrella.', 'umbrella', 'парасолька', ['wear:hold:hold-umbrella'], 'Press Me, then My look. Hold an umbrella (you can buy one there).', 'clothes', { when: 'rain' }),
  W('latenap', 'It\u2019s late. I want to go to bed.', 'night', 'ніч', ['use:sleep'], 'Go home and sleep in your bed.', 'home', { need: 'energy', home: 'sleep', when: 'night', pic: 'k:bedDouble' }),
  W('morning', 'Good morning! I want breakfast.', 'breakfast', 'сніданок', ['use:toast', 'use:coffee', 'cook', 'eat'], 'Make toast, cook something or eat food from your bag.', 'food', { need: 'food', when: 'day' }),
  W('shells', 'I want to find a seashell on the beach.', 'seashell', 'черепашка', ['find:beach'], 'Walk along the beach and look for shiny things in the sand.', 'fun', { when: 'dry' }),
  W('flowers', 'I want to pick a flower.', 'flower', 'квітка', ['find:flowers'], 'Look for flowers in the grass.', 'fun'),
  W('bugs', 'I want to find a little bug.', 'insect', 'комаха', ['find:bugs'], 'Look for ladybirds, bees and butterflies in the grass.', 'fun', { when: 'dry' }),
  W('pinecone', 'I want to find a pine cone.', 'pine cone', 'шишка', ['find:nature'], 'Look under the trees.', 'fun', { when: 'winter' }),
  W('snowman', 'I want to build a snowman.', 'snowman', 'сніговик', ['use:snowman'], 'Go to your house. There is a lot of snow in the garden.', 'fun', { when: 'winter', coins: 4 }),
  W('wash', 'I want to wash my hands.', 'soap', 'мило', ['use:wash'], 'Go home and walk to the sink.', 'home', { home: 'wash', pic: 'k:bathroomSink', coins: 2 }),
  W('laundry', 'I want to wash my clothes.', 'washing machine', 'пральна машина', ['use:washer'], 'Go home and use the washing machine.', 'home', { home: 'washer', pic: 'k:washer', coins: 2 }),
];
// картинки для бажань: i: іконка, намальована кодом; x: річ з магазину; p: продукт; f: знахідка
const PIC: Record<string, string> = {
  sun: 'i:lounger', picnic: 'i:basket', marsh: 'i:campfire', swing: 'i:swing', swim: 'i:ring', sand: 'i:sandcastle', hoops: 'i:hoop', fountain: 'i:fountain', dance: 'i:note',
  fish: 'x:hold-rod', garden: 'i:garden', chat: 'i:bubble', pet: 'x:pet-puppy', grandma: 'i:basket', nice: 'i:heart', cafe: 'i:coffee', bakery: 'p:cake', boutique: 'i:dress',
  post: 'i:parcel', taxi: 'x:ride-taxi', school: 'i:board', lighthouse: 'i:lighthouse', market: 'p:orange', salon: 'i:scissors', icejob: 'p:icecream', lost: 'i:magnifier',
  buy: 'i:bag', pancakes: 'p:dish:pancakes', umbrella: 'i:umbrella', morning: 'p:croissant', shells: 'f:shell', flowers: 'f:daisy', bugs: 'f:ladybird', pinecone: 'f:pinecone', snowman: 'i:snowman',
};
WISHES.forEach((w) => { if (!w.pic && PIC[w.id]) w.pic = PIC[w.id]; });
// бажання, які можна виконати поза домом (завжди доступні)
const OUTDOOR = new Set(['snowman', 'sit', 'swing', 'swim', 'sand', 'sunbathe', 'picnic', 'marsh', 'hoops', 'wish', 'garden']);

export function evMatch(want: string, ev: string) { return ev === want || ev.startsWith(`${want}:`); }

// ---------- історії: кроки по черзі, як маленькі квести в Sims ----------
export type Step = { en: string; ev: string[]; word: string; uk: string; tip: string; home?: string };
export type Story = { id: string; en: string; intro: string; end: string; steps: Step[]; coins: number; gift?: { id: string; en: string } };
const S = (en: string, ev: string[], word: string, uk: string, tip: string, home?: string): Step => ({ en, ev, word, uk, tip, home });
export const STORIES: Story[] = [
  { id: 'morning', en: 'Good morning!', intro: 'A new day on Murly Island. Let’s start it the right way.', end: 'What a great morning! You are ready for anything.', coins: 12,
    steps: [S('Sleep in your bed.', ['use:sleep'], 'bed', 'ліжко', 'Go home and walk to your bed.'), S('Wash your hands.', ['use:wash', 'use:shower', 'use:bath'], 'sink', 'раковина', 'Use the sink, the shower or the bath at home.'),
      S('Have breakfast.', ['use:toast', 'use:coffee', 'cook', 'eat'], 'breakfast', 'сніданок', 'Make toast, cook something or eat food from your bag.'), S('Go to work.', ['job'], 'work', 'робота', 'Do any job on the island: the cafe, the post office, the market...')] },
  { id: 'chef', en: 'Little chef', intro: 'You want to cook a real dinner for yourself.', end: 'Delicious! You are a real chef now.', coins: 15, gift: { id: 'hat-chef', en: 'chef’s hat' },
    steps: [S('Buy food at the supermarket.', ['shop'], 'supermarket', 'супермаркет', 'Go into the supermarket, put food in your basket and pay at the till.'), S('Open the fridge.', ['use:fridge'], 'fridge', 'холодильник', 'Go home and walk to the fridge.'),
      S('Cook a meal in the pan.', ['cook'], 'pan', 'сковорідка', 'Put food in the pan and press Cook.'), S('Eat your dinner.', ['eat:dish'], 'dinner', 'вечеря', 'Press Eat when the dish is in your paws.')] },
  { id: 'party', en: 'Party time!', intro: 'It’s party day! Let’s make it fun for everyone.', end: 'Best party ever! Everyone loved it.', coins: 18, gift: { id: 'hold-balloon', en: 'balloon' },
    steps: [S('Bake a cake at the bakery.', ['job:bakery'], 'cake', 'торт', 'Go into the bakery and make a cake.'), S('Invite a friend: talk to a cat.', ['job:chat', 'friend'], 'invite', 'запрошувати', 'Walk up to any cat and press Talk.'),
      S('Play some music.', ['use:music', 'use:piano', 'use:drums', 'use:guitar'], 'music', 'музика', 'Turn on the radio or play an instrument.'), S('Dance!', ['emote:dance'], 'dance', 'танцювати', 'Press Do, then Dance.')] },
  { id: 'beach', en: 'Beach day', intro: 'The sun is shining. Time for the beach!', end: 'What a lovely, sunny day!', coins: 15,
    steps: [S('Sell an ice cream.', ['job:icecream'], 'ice cream', 'морозиво', 'Find the ice cream stand on the beach.'), S('Build a sandcastle.', ['use:sand'], 'sand', 'пісок', 'Find the sandpit on the beach.'),
      S('Lie in the sun.', ['use:sunbathe'], 'sun lounger', 'шезлонг', 'Lie down on a sun lounger.'), S('Go for a swim.', ['use:swim'], 'swimsuit', 'купальник', 'Jump in the swimming pool.')] },
  { id: 'neighbour', en: 'Good neighbour', intro: 'The cats on the island need your help today.', end: 'Thank you! The whole island loves you.', coins: 18,
    steps: [S('Help Grandma Rose.', ['job:errand'], 'help', 'допомагати', 'Read the notice board near the fountain.'), S('Find a lost thing.', ['job:lost'], 'lost', 'загублений', 'Read the notice board near the fountain.'),
      S('Deliver a parcel.', ['job:post'], 'parcel', 'посилка', 'Go into the post office.'), S('Say something nice to a cat.', ['friend'], 'kind', 'добрий', 'Talk to a cat and choose Say something nice.')] },
  { id: 'garden', en: 'From the garden', intro: 'Let’s grow our own vegetables and cook them.', end: 'You grew and cooked your own food. Amazing!', coins: 18,
    steps: [S('Plant some seeds in your garden.', ['garden:plant'], 'seeds', 'насіння', 'Walk to your garden and choose a vegetable to plant.'), S('Water the plants.', ['garden:water'], 'watering can', 'лійка', 'Walk to your garden and press Water.'),
      S('Pick your vegetables.', ['garden:harvest'], 'pick', 'збирати', 'Come back later, when they are ready, and pick them.'), S('Cook something.', ['cook'], 'cook', 'готувати', 'Cook something in the pan at home.')] },
  { id: 'artist', en: 'Artist day', intro: 'Today you feel creative.', end: 'You are a real artist!', coins: 15,
    steps: [S('Paint a picture.', ['use:paint'], 'paintbrush', 'пензлик', 'Buy an easel in the shop (Special) and use it at home.', 'paint'), S('Play a song.', ['use:piano', 'use:guitar', 'use:drums', 'use:music'], 'song', 'пісня', 'Play an instrument or the radio.'),
      S('Make something on the sewing machine.', ['use:sew'], 'sewing machine', 'швейна машинка', 'Buy a sewing machine in the shop (Special).', 'sew'), S('Dress a customer at the boutique.', ['job:boutique'], 'fashion', 'мода', 'Go into the boutique.')] },
  { id: 'winter', en: 'Cosy winter evening', intro: 'It’s cold outside. Let’s make the house warm and cosy.', end: 'So warm and cosy! Happy winter!', coins: 20, gift: { id: 'scarf-green', en: 'green scarf' },
    steps: [S('Make a cup of hot chocolate.', ['use:coffee', 'eat:cocoa', 'eat:cafe-cocoa'], 'mug', 'горнятко', 'Use the coffee machine at home or buy a cocoa at the Cat Cafe.'), S('Warm up by the fireplace.', ['use:fire'], 'fireplace', 'камін', 'Buy a fireplace in the shop (Special) and sit by it.', 'fire'),
      S('Decorate the Christmas tree.', ['use:tree'], 'decorations', 'прикраси', 'Buy a Christmas tree in the shop (Special).', 'tree'), S('Read a book.', ['use:read'], 'book', 'книжка', 'Walk to a bookcase.')] },
  { id: 'newyear', en: 'Happy New Year!', intro: 'New Year is coming! Let\u2019s get ready for the party.', end: 'Happy New Year, Murly Island!', coins: 25, gift: { id: 'hold-wand', en: 'magic wand' },
    steps: [S('Build a snowman.', ['use:snowman'], 'snowman', 'сніговик', 'Go to your house. Use the snow in the garden three times.'), S('Decorate the Christmas tree.', ['use:tree'], 'Christmas tree', 'ялинка', 'Buy a Christmas tree in the shop (Special).', 'tree'),
      S('Give a present to a friend.', ['gift'], 'present', 'подарунок', 'Talk to a cat, press Give a present and choose something from your bag.'), S('Make a New Year wish at the fountain.', ['use:wish'], 'wish', 'бажання', 'Walk to the fountain in the middle of the island.')] },
  { id: 'pets', en: 'Pet lover', intro: 'Pets make every day better.', end: 'Your pet loves you so much!', coins: 15,
    steps: [S('Get a pet.', ['buy:pet'], 'pet shop', 'зоомагазин', 'Press Shop, then Pets.'), S('Feed your pet.', ['pet:feed'], 'feed', 'годувати', 'Press Do and feed your pet.'),
      S('Play ball with your pet.', ['pet:ball'], 'ball', "м'яч", 'Press Do and play ball.'), S('Stroke your pet.', ['pet:pet'], 'stroke', 'гладити', 'Press Do and stroke your pet.')] },
];

// ---------- збереження ----------
export type Invite = { date: string; addr: string; host: string; done?: boolean };
export type Life = { invite?: Invite | null; snow?: number; wishes: string[]; done: number; story?: { id: string; step: number } | null; stories: string[]; words: Record<string, number>; names?: boolean; skip?: number; album?: Record<string, number>; finds?: { date: string; got: number[] } };
export const LIFE0: Life = { wishes: [], done: 0, story: null, stories: [], words: {} };

// які бажання зараз можна виконати
export function wishOk(w: Wish, homeKinds: Set<string>, hasPet: boolean, c?: Ctx) {
  if (w.pet && !hasPet) return false;
  if (w.when && c) { if (w.when === 'night' && !c.night) return false; if (w.when === 'day' && c.night) return false; if (w.when === 'rain' && !c.rain) return false; if (w.when === 'dry' && c.rain) return false; if (w.when === 'winter' && !c.winter) return false; }
  if (w.home && !OUTDOOR.has(w.home) && !homeKinds.has(w.home)) return false;
  return true;
}
// нові бажання: більше тих, що про найнижчу потребу
export function pickWishes(have: string[], n: number, needs: Record<Need, number>, homeKinds: Set<string>, hasPet: boolean, avoid: string[] = [], c?: Ctx) {
  const low = (Object.entries(needs) as [Need, number][]).sort((a, b) => a[1] - b[1])[0];
  const pool = WISHES.filter((w) => !have.includes(w.id) && !avoid.includes(w.id) && wishOk(w, homeKinds, hasPet, c));
  // бажання про погоду й час доби з'являються частіше, коли вони доречні
  const timely = pool.filter((w) => w.when && w.when !== 'dry'); if (timely.length && have.length < n && Math.random() < 0.6) { const w = timely[Math.floor(Math.random() * timely.length)]; have = [...have, w.id]; pool.splice(pool.indexOf(w), 1); }
  const out = [...have];
  while (out.length < n && pool.length) {
    const urgent = low[1] < 50 ? pool.filter((w) => w.need === low[0]) : [];
    const from = urgent.length && Math.random() < 0.7 ? urgent : pool;
    const w = from[Math.floor(Math.random() * from.length)];
    out.push(w.id); pool.splice(pool.indexOf(w), 1);
  }
  return out;
}
export const wishOf = (id: string) => WISHES.find((w) => w.id === id);
export const storyOf = (id: string) => STORIES.find((s) => s.id === id);

// ---------- словничок ----------
const PROD_UK: Record<string, string> = {
  apple: 'яблуко', banana: 'банан', orange: 'апельсин', strawberries: 'полуниці', tomato: 'помідор', cucumber: 'огірок', lettuce: 'салат', carrots: 'морква',
  potatoes: 'картопля', onion: 'цибуля', pepper: 'перець', bread: 'хліб', bun: 'булочка', croissant: 'круасан', cake: 'торт', cookie: 'печиво', dough: 'тісто',
  milk: 'молоко', cheese: 'сир', butter: 'масло', eggs: 'яйця', yogurt: 'йогурт', chicken: 'курка', ham: 'шинка', steak: 'стейк', fish: 'риба', sausages: 'сосиски',
  flour: 'борошно', sugar: 'цукор', salt: 'сіль', rice: 'рис', pasta: 'макарони', 'olive oil': 'оливкова олія', chocolate: 'шоколад', 'tomato sauce': 'томатний соус',
  water: 'вода', juice: 'сік', lemonade: 'лимонад', cocoa: 'какао', crisps: 'чипси', sweets: 'цукерки', gingerbread: 'імбирний пряник', 'candy cane': 'льодяник',
  icecream: 'морозиво', 'frozen pizza': 'заморожена піца', peas: 'горошок',
};
export type WordInfo = { en: string; uk?: string; topic: Topic; pic?: string };
const DICT = new Map<string, WordInfo>();
HOME_ITEMS.forEach((h) => { if (!DICT.has(h.en)) DICT.set(h.en, { en: h.en, uk: h.uk, topic: 'home', pic: `k:${h.file}` }); });
PRODUCTS.forEach((p) => { if (!DICT.has(p.en)) DICT.set(p.en, { en: p.en, uk: PROD_UK[p.id], topic: 'food', pic: `p:${p.id}` }); });
WISHES.forEach((w) => { if (!DICT.has(w.word)) DICT.set(w.word, { en: w.word, uk: w.uk, topic: w.topic, pic: w.pic }); });
STORIES.forEach((s) => s.steps.forEach((st) => { if (!DICT.has(st.word)) DICT.set(st.word, { en: st.word, uk: st.uk, topic: 'actions' }); }));
const X_UK: Record<string, [string, Topic]> = {
  piano: ['піаніно', 'fun'], 'easel for painting': ['мольберт', 'fun'], aquarium: ['акваріум', 'home'], 'drum kit': ['барабани', 'fun'], 'arcade game': ['ігровий автомат', 'fun'],
  telescope: ['телескоп', 'fun'], fireplace: ['камін', 'home'], 'Christmas tree': ['ялинка', 'home'], 'toy box': ['скриня з іграшками', 'home'], 'sewing machine': ['швейна машинка', 'clothes'],
};
Object.entries(X_UK).forEach(([en, [uk, topic]]) => { if (!DICT.has(en)) DICT.set(en, { en, uk, topic }); });
export function wordInfo(en: string): WordInfo { return DICT.get(en) ?? { en, topic: 'actions' }; }
export const WORDS_TOTAL = DICT.size;

// ---------- знахідки: черепашки на пляжі, квіти, комахи, дари природи. Щодня нові ----------
export type FindSet = 'beach' | 'flowers' | 'bugs' | 'nature';
export type Find = { id: string; en: string; uk: string; set: FindSet; rare: 1 | 2 | 3; c: string; c2?: string };
export const FIND_SETS: { id: FindSet; en: string; where: string }[] = [
  { id: 'beach', en: 'Beach treasures', where: 'on the beach' }, { id: 'flowers', en: 'Flowers', where: 'in the grass' },
  { id: 'bugs', en: 'Little bugs', where: 'in the grass' }, { id: 'nature', en: 'Nature finds', where: 'under the trees' },
];
export const FINDS: Find[] = [
  { id: 'shell', en: 'seashell', uk: 'черепашка', set: 'beach', rare: 1, c: '#F7C6B0', c2: '#E8967A' },
  { id: 'scallop', en: 'scallop shell', uk: 'гребінець', set: 'beach', rare: 1, c: '#F5A3B7', c2: '#E5708E' },
  { id: 'pebble', en: 'pebble', uk: 'камінчик', set: 'beach', rare: 1, c: '#9AA3AE', c2: '#7A838E' },
  { id: 'starfish', en: 'starfish', uk: 'морська зірка', set: 'beach', rare: 2, c: '#F5862D', c2: '#FFB870' },
  { id: 'conch', en: 'conch shell', uk: 'мушля', set: 'beach', rare: 2, c: '#F3D9B1', c2: '#F7A1B5' },
  { id: 'seaglass', en: 'sea glass', uk: 'морське скло', set: 'beach', rare: 2, c: '#7FD8C6', c2: '#B8F0E4' },
  { id: 'pearl', en: 'pearl', uk: 'перлина', set: 'beach', rare: 3, c: '#FFFFFF', c2: '#E8DCEB' },
  { id: 'daisy', en: 'daisy', uk: 'ромашка', set: 'flowers', rare: 1, c: '#FFFFFF', c2: '#FFC53D' },
  { id: 'tulip', en: 'tulip', uk: 'тюльпан', set: 'flowers', rare: 1, c: '#E5484D' },
  { id: 'bluebell', en: 'bluebell', uk: 'дзвоник', set: 'flowers', rare: 1, c: '#7C66DC' },
  { id: 'poppy', en: 'poppy', uk: 'мак', set: 'flowers', rare: 2, c: '#F2402F', c2: '#1A1A1A' },
  { id: 'sunflower', en: 'sunflower', uk: 'соняшник', set: 'flowers', rare: 2, c: '#FFC53D', c2: '#6B4F2A' },
  { id: 'rose', en: 'rose', uk: 'троянда', set: 'flowers', rare: 3, c: '#F76AA8' },
  { id: 'ladybird', en: 'ladybird', uk: 'сонечко', set: 'bugs', rare: 1, c: '#E5484D', c2: '#1A1A1A' },
  { id: 'snail', en: 'snail', uk: 'равлик', set: 'bugs', rare: 1, c: '#C68A4A', c2: '#B8C2CC' },
  { id: 'bee', en: 'bee', uk: 'бджола', set: 'bugs', rare: 2, c: '#FFC53D', c2: '#1A1A1A' },
  { id: 'caterpillar', en: 'caterpillar', uk: 'гусениця', set: 'bugs', rare: 2, c: '#7BC86C', c2: '#30A46C' },
  { id: 'butterfly', en: 'butterfly', uk: 'метелик', set: 'bugs', rare: 3, c: '#3E7BFA', c2: '#FFC53D' },
  { id: 'acorn', en: 'acorn', uk: 'жолудь', set: 'nature', rare: 1, c: '#C68A4A', c2: '#7A4E25' },
  { id: 'pinecone', en: 'pine cone', uk: 'шишка', set: 'nature', rare: 1, c: '#8B5E34', c2: '#6B4F2A' },
  { id: 'feather', en: 'feather', uk: 'пір’їна', set: 'nature', rare: 2, c: '#8EC9F5', c2: '#FFFFFF' },
  { id: 'mushroom', en: 'mushroom', uk: 'гриб', set: 'nature', rare: 2, c: '#E5484D', c2: '#FFFFFF' },
  { id: 'clover', en: 'four-leaf clover', uk: 'чотирилиста конюшина', set: 'nature', rare: 3, c: '#30A46C' },
];
export const findOf = (id: string) => FINDS.find((f) => f.id === id);
FINDS.forEach((f) => { if (!DICT.has(f.en)) DICT.set(f.en, { en: f.en, uk: f.uk, topic: 'fun', pic: `f:${f.id}` }); });
// денний набір знахідок: однаковий для всіх гравців у цей день
export function dailyFinds(date: string, winter: boolean): { id: string; set: FindSet }[] {
  let h = 99; for (const ch of date) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { h = (Math.imul(h, 1103515245) + 12345) >>> 0; return (h >>> 8) / 16777216; };
  const plan: [FindSet, number][] = winter ? [['beach', 5], ['nature', 5], ['flowers', 2], ['bugs', 1]] : [['beach', 5], ['flowers', 4], ['bugs', 4], ['nature', 2]];
  const out: { id: string; set: FindSet }[] = [];
  plan.forEach(([set, n]) => { const pool = FINDS.filter((f) => f.set === set); for (let i = 0; i < n; i++) { const w = pool.flatMap((f) => Array(f.rare === 1 ? 6 : f.rare === 2 ? 3 : 1).fill(f)); out.push({ id: w[Math.floor(rnd() * w.length)].id, set }); } });
  return out;
}

// ---------- чаювання в гостях: житель кличе додому і просить накрити на стіл ----------
export const HOSTS: Record<string, string> = { a2: 'Lily', a3: 'Captain Paws', a4: 'Grandma Whiskers', a5: 'Tom', a6: 'Daisy', a7: 'Professor Meow', a8: 'Ruby' };
export const TABLEWARE: { id: string; en: string; uk: string; a: string }[] = [
  { id: 'cup', en: 'cup', uk: 'чашка', a: 'a' }, { id: 'plate', en: 'plate', uk: 'тарілка', a: 'a' }, { id: 'bowl', en: 'bowl', uk: 'миска', a: 'a' },
  { id: 'spoon', en: 'spoon', uk: 'ложка', a: 'a' }, { id: 'fork', en: 'fork', uk: 'виделка', a: 'a' }, { id: 'knife', en: 'knife', uk: 'ніж', a: 'a' },
  { id: 'teapot', en: 'teapot', uk: 'чайник', a: 'a' }, { id: 'glass', en: 'glass', uk: 'склянка', a: 'a' },
];
TABLEWARE.forEach((t) => { if (!DICT.has(t.en)) DICT.set(t.en, { en: t.en, uk: t.uk, topic: 'home', pic: `i:${t.id}` }); });
export function newInvite(date: string): Invite {
  const ids = Object.keys(HOSTS); const a = ids[Math.floor(Math.random() * ids.length)];
  return { date, addr: a, host: HOSTS[a] };
}
