import type { DrillFun } from './types';

export const FUN_C: Record<string, DrillFun> = {
  'can-cant': {
    title: 'Бісквітик уміє майже все',
    lines: [
      { who: 'Mia', text: 'Can your dog swim?' },
      { who: 'Tom', text: 'Yes, he can. Biscuit can swim, run and jump.' },
      { who: 'Mia', text: 'Can he sit?' },
      { who: 'Tom', text: 'No, he can’t. He can only sit on my homework.' },
    ],
    point: 'Can + дієслово без to: уміє, can’t: не вміє. У питанні can стоїть перед підметом (Can he sit?), а коротка відповідь No, he can’t.',
  },
  'time-dates': {
    title: 'Свято на п’ятнадцять хвилин',
    lines: [
      { who: 'Ben', text: 'When is your birthday party?' },
      { who: 'Ruby', text: 'It’s on the first of May, at half past four.' },
      { who: 'Ben', text: 'And when does it end?' },
      { who: 'Ruby', text: 'At quarter to five. That’s when Biscuit finds the cake.' },
    ],
    point: 'On + дата, і в даті порядковий числівник: on the first of May. At + час: half past four це 4:30 (пів на п’яту), quarter to five це 4:45.',
  },
  'could-be-able-to': {
    title: 'Рівень пройдено, домашку ні',
    lines: [
      { who: 'Grace', text: 'Were you able to finish your homework yesterday?' },
      { who: 'Max', text: 'No, I couldn’t. But I managed to finish level ten!' },
      { who: 'Grace', text: 'Will you be able to do it today?' },
      { who: 'Max', text: 'Maybe. There’s a level eleven.' },
    ],
    point: 'Managed to і was able to: вдалося один раз, після зусиль. Couldn’t: не зміг. Will be able to: зможу в майбутньому, бо в can немає майбутнього часу.',
  },
  'make-do': {
    title: 'Посудомийка на чотирьох лапах',
    lines: [
      { who: 'Mrs Green', text: 'Who made this mess in the kitchen?' },
      { who: 'Leo', text: 'I did! I made a cake for you.' },
      { who: 'Mrs Green', text: 'Thank you. And who’s going to do the dishes?' },
      { who: 'Leo', text: 'Biscuit has already done them. He licked every plate.' },
    ],
    point: 'Make: створюємо щось, і є результат (a mess, a cake). Do: робота й обов’язки (the dishes, homework).',
  },
  'make-let-allow': {
    title: 'Хто кого дресирує',
    lines: [
      { who: 'Sophie', text: 'Does your mum let Biscuit sleep in your room?' },
      { who: 'Sam', text: 'No. She doesn’t allow him to go upstairs.' },
      { who: 'Sophie', text: 'So where does he sleep?' },
      { who: 'Sam', text: 'In my bed. He made me promise not to tell her.' },
    ],
    point: 'Let і make + хтось + дієслово без to (let Biscuit sleep, made me promise). Allow + хтось + to + дієслово (allow him to go).',
  },
  'purpose-result': {
    title: 'Хитрий план з будильником',
    lines: [
      { who: 'Chloe', text: 'Why did you put your alarm clock in the kitchen?' },
      { who: 'Oliver', text: 'So that I would have to get up to turn it off.' },
      { who: 'Chloe', text: 'Did it work?' },
      { who: 'Oliver', text: 'It rang so loudly that Biscuit woke up. I didn’t.' },
    ],
    point: 'So that + would і to + дієслово пояснюють мету: навіщо. So + прислівник + that показує результат: що з цього вийшло.',
  },
  'all-each-both': {
    title: 'Чесний поділ піци',
    lines: [
      { who: 'Harry', text: 'Both of us are hungry, and there are eight slices.' },
      { who: 'Emma', text: 'So each of us gets four.' },
      { who: 'Harry', text: 'Wait, where are all the slices?' },
      { who: 'Emma', text: 'Neither of us gets any. Biscuit has eaten the whole pizza.' },
    ],
    point: 'Both і neither про двох, each про кожного окремо. All the slices: усі шматки, the whole pizza: уся піца цілком.',
  },
  'narrative-tenses': {
    title: 'Справа про зниклий торт',
    lines: [
      { who: 'Ruby', text: 'So what happened to the birthday cake?' },
      { who: 'Jack', text: 'I was decorating it when the doorbell rang. I went to open the door.' },
      { who: 'Ruby', text: 'And when you came back?' },
      { who: 'Jack', text: 'The cake had disappeared. Biscuit, who had been sleeping all afternoon, was wide awake. With cream on his nose.' },
    ],
    point: 'Was decorating: фон, дія в процесі. Rang, went, came: події по черзі. Had disappeared: сталося ще раніше, had been sleeping: як довго тривало до того моменту.',
  },
  'past-modals': {
    title: 'Пікнік пішов не за планом',
    lines: [
      { who: 'Grace', text: 'We should have checked the weather before the picnic.' },
      { who: 'Ben', text: 'And you shouldn’t have let Biscuit carry the sandwiches.' },
      { who: 'Grace', text: 'He must have eaten them on the way.' },
      { who: 'Ben', text: 'Well, we needn’t have brought plates, then.' },
    ],
    point: 'Should have і shouldn’t have + V3: шкодуємо про минуле. Must have + V3: упевнена здогадка. Needn’t have + V3: зробили, але даремно.',
  },
  'participle-clauses': {
    title: 'Твір як ковдра',
    lines: [
      { who: 'Lily', text: 'Who’s that cat sleeping on my essay?' },
      { who: 'Tom', text: 'That’s Murly. Having eaten breakfast twice, she needs a rest.' },
      { who: 'Lily', text: 'But that essay, printed only this morning, is due today!' },
      { who: 'Tom', text: 'Not knowing that, she’s using it as a blanket.' },
    ],
    point: 'Sleeping on my essay замість which is sleeping, printed замість which was printed. Having eaten: це сталося раніше. Not knowing: причина, «бо не знала».',
  },
  'cleft-sentences': {
    title: 'Це не я, це Бісквітик',
    lines: [
      { who: 'Mrs Green', text: 'Who ate the last cookie?' },
      { who: 'Leo', text: 'It wasn’t me. It was Biscuit who ate it.' },
      { who: 'Mrs Green', text: 'What I don’t understand is how Biscuit opened the jar.' },
      { who: 'Leo', text: 'All he needed was a little help.' },
    ],
    point: 'It was Biscuit who ...: наголошуємо, хто саме. What I don’t understand is ...: виділяємо головну думку. All he needed was ...: усе, що треба, і нічого більше.',
  },
  'unreal-past': {
    title: 'Кіт поводиться як господар',
    lines: [
      { who: 'Chloe', text: 'It’s high time we gave Murly her own bed.' },
      { who: 'Max', text: 'Why? She acts as if she owned the whole flat.' },
      { who: 'Chloe', text: 'Well, I’d rather she didn’t sleep on my face.' },
      { who: 'Max', text: 'Suppose we bought her a bed. She’d sleep in the box it came in.' },
    ],
    point: 'Після It’s high time, as if, would rather + інша людина і suppose ставимо Past Simple (gave, owned, didn’t sleep, bought), хоча йдеться про тепер.',
  },
  'reporting-verbs': {
    title: 'Бісквітик усе заперечує',
    lines: [
      { who: 'Sophie', text: 'So what did Biscuit’s trainer say?' },
      { who: 'Harry', text: 'She advised us to hide our socks and suggested buying him a toy.' },
      { who: 'Sophie', text: 'Did it help?' },
      { who: 'Harry', text: 'He refused to play with the toy. And he denied stealing Dad’s sock, with the sock in his mouth.' },
    ],
    point: 'Advise + хтось + to + дієслово, suggest + -ing, refuse + to + дієслово, deny + -ing: кожне дієслово переказу має свою схему.',
  },
  'future-in-the-past': {
    title: 'Чіпси, які мали опинитися у смітнику',
    lines: [
      { who: 'Emma', text: 'You said you would stop eating crisps.' },
      { who: 'Jack', text: 'I was going to. I was about to throw them in the bin.' },
      { who: 'Emma', text: 'So why is the bag empty?' },
      { who: 'Jack', text: 'I knew the bin would never appreciate them.' },
    ],
    point: 'Said you would, was going to, was about to: дивимося в майбутнє з минулого. Knew ... would: що мало статися, на думку героя.',
  },
  'inversion': {
    title: 'Ніколи ще Мурлі так не сердилася',
    lines: [
      { who: 'Grace', text: 'Never have I seen Murly so angry.' },
      { who: 'Oliver', text: 'Not only did Biscuit eat her dinner, but he also slept in her box.' },
      { who: 'Grace', text: 'Hardly had he closed his eyes when she jumped on him.' },
      { who: 'Oliver', text: 'Rarely does a dog move that fast.' },
    ],
    point: 'Never, Not only, Hardly, Rarely на початку: допоміжне дієслово стає перед підметом, як у питанні (have I seen, did Biscuit eat, had he closed, does a dog move).',
  },
};
