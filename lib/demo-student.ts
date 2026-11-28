// Демо-учень для нового вчителя: одразу видно, як виглядають здана домашка, відповіді, словник і розклад.
// Створюється один раз (прапорець demoSeeded у privateMetadata Clerk), позначка profile.demo = true.
import { grade, parseSection, type Answers, type Section } from './exercise';
import type { Lang, T } from './i18n';

const pick = (x: T, lang: Lang) => x[lang] ?? x.uk;
// h, m: київський час (сервер працює в UTC, взимку Київ = UTC+2)
const iso = (dayOffset: number, h = 0, m = 0) => {
  const d = new Date(); d.setUTCDate(d.getUTCDate() + dayOffset);
  if (h || m) d.setUTCHours(h - 2, m, 0, 0);
  return d.toISOString();
};

// Стабільний id демо-учня з id вчителя: два паралельні запити не створять двох учнів (другий упреться в первинний ключ)
export async function demoId(teacherId: string) {
  const h = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`murly-demo:${teacherId}`))), (b) => b.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

export function demoRows(teacherId: string, lang: Lang, sid: string) {
  const t = (x: T) => pick(x, lang);
  const student = {
    id: sid, teacher_id: teacherId, name: t({ uk: 'Софія (демо)', ru: 'София (демо)', en: 'Sofia (demo)' }), level: 'A2', price: 0, color: 'lilac',
    about: t({ uk: 'Демо-учень, щоб подивитися, як усе працює. Можна видалити будь-коли.', ru: 'Демо-ученик, чтобы посмотреть, как всё работает. Можно удалить в любой момент.', en: 'A demo student to see how everything works. Delete any time.' }),
    profile: { demo: true, likes: t({ uk: 'коти, малювання, Minecraft', ru: 'коты, рисование, Minecraft', en: 'cats, drawing, Minecraft' }) },
    pay_mode: 'pre', is_adult: false, nmt: false, owed_lessons: 0, prepaid_lessons: 0, created_at: iso(-7),
  };

  // 1. Вправи з уроку, здані: автоперевірка + письмо
  const sections: Section[] = [
    parseSection('gap', "Write can or can't.", "A monkey [can] climb trees.\nA penguin [can't] fly.\nA parrot [can] fly.\nAn elephant [can't] jump.\nA fish [can] swim."),
    parseSection('choice', 'Choose the right word.', '{Can|Does|Is} a lion run fast?\nA cat {can|cans|is} climb.\nI {can\'t|not can|don\'t can} swim.'),
    parseSection('open', 'Write 5 sentences about what you can and can’t do (30-40 words).', 'I can ...'),
  ];
  const answers: Answers = {};
  sections.forEach((s, si) => s.tasks.forEach((tk, ti) => {
    if (s.type === 'open') return;
    (tk.parts ?? []).forEach((p, pi) => {
      if (p.t === 'gap') answers[`${si}.${ti}.${pi}`] = p.answers[0];
      if (p.t === 'choice') answers[`${si}.${ti}.${pi}`] = p.options[0];
    });
  }));
  // дві типові помилки, щоб було видно підсвітку
  answers['0.2.1'] = 'cans';
  const c = sections[1].tasks[1].parts?.findIndex((p) => p.t === 'choice') ?? -1;
  if (c >= 0) answers[`1.1.${c}`] = 'cans';
  answers['2.0.0'] = 'I can draw cats and I can ride a bike. I can play Minecraft very good. I can’t swim and I can’t cook. My cat can jump on the table but he can’t open the door.';
  const g = grade(sections, answers);

  const homework = [
    {
      id: crypto.randomUUID(), teacher_id: teacherId, student_id: sid,
      title: t({ uk: 'Animals: can / can’t (вправи з уроку)', ru: 'Animals: can / can’t (упражнения с урока)', en: 'Animals: can / can’t (lesson exercises)' }),
      kind: 'exercise', items: sections, answers, score: g.score, total: g.total, status: 'done',
      student_note: t({ uk: 'Не зрозуміла, чому cans неправильно', ru: 'Не поняла, почему cans неправильно', en: 'I didn’t get why cans is wrong' }),
      due: iso(1), created_at: iso(-3), done_at: iso(-1, 18, 20),
    },
    {
      id: crypto.randomUUID(), teacher_id: teacherId, student_id: sid,
      title: t({ uk: 'Письмо: мій ідеальний вихідний', ru: 'Письмо: мой идеальный выходной', en: 'Writing: my perfect weekend' }),
      instructions: t({ uk: 'Напиши 6-8 речень про свій ідеальний вихідний. Використай can і like + -ing.', ru: 'Напиши 6-8 предложений о своём идеальном выходном. Используй can и like + -ing.', en: 'Write 6-8 sentences about your perfect weekend. Use can and like + -ing.' }),
      kind: 'text', status: 'done',
      answer: 'On my perfect weekend I sleep until ten. Then I have pancakes with my mum. I like drawing, so I draw my cat Murchik. In the afternoon I go to the park with my friends and we ride bikes. I can ride very fast! In the evening we watch a film and eat popcorn. I like weekends because I don’t go to school.',
      due: iso(2), created_at: iso(-2), done_at: iso(0, 9, 5),
    },
    {
      id: crypto.randomUUID(), teacher_id: teacherId, student_id: sid,
      title: t({ uk: 'Слова: тварини', ru: 'Слова: животные', en: 'Words: animals' }),
      kind: 'game', game: 'match', direction: 'en', status: 'assigned', due: iso(3), created_at: iso(0),
    },
  ];

  const W: [string, T][] = [
    ['monkey', { uk: 'мавпа', ru: 'обезьяна', en: 'monkey' }], ['penguin', { uk: 'пінгвін', ru: 'пингвин', en: 'penguin' }],
    ['parrot', { uk: 'папуга', ru: 'попугай', en: 'parrot' }], ['climb', { uk: 'лазити', ru: 'лазить', en: 'climb' }],
    ['fly', { uk: 'літати', ru: 'летать', en: 'fly' }], ['swim', { uk: 'плавати', ru: 'плавать', en: 'swim' }],
  ];
  const words = W.map(([en, tr], i) => ({ id: crypto.randomUUID(), teacher_id: teacherId, student_id: sid, en, uk: t(tr), example: null, at: iso(-3, 17, i) }));

  const lessons = [
    { id: crypto.randomUUID(), teacher_id: teacherId, student_id: sid, start: iso(-3, 17, 0), duration: 60, topic: 'Animals: can / can’t', link: null, status: 'done', group_id: null, trial: 'free' },
    { id: crypto.randomUUID(), teacher_id: teacherId, student_id: sid, start: iso(4, 17, 0), duration: 60, topic: 'My weekend', link: null, status: 'planned', group_id: null, trial: null },
  ];

  const notes = [{
    id: crypto.randomUUID(), teacher_id: teacherId, student_id: sid, at: iso(-3, 18, 5), images: null, files: null,
    text: t({ uk: 'Добре говорить, плутає can / cans. Наступного разу: like + -ing.', ru: 'Хорошо говорит, путает can / cans. В следующий раз: like + -ing.', en: 'Speaks well, mixes up can / cans. Next time: like + -ing.' }),
  }];

  return { student, homework, words, lessons, notes };
}
