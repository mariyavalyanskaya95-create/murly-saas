// Підсумок пробного уроку для батьків або самого учня: учитель створює, пересилає посилання сам
import type { T } from './i18n';

export type TrialResult = {
  token: string; name: string; age?: string | null; level: string;
  strengths: string[]; improve: string[]; plan?: string | null;
  perWeek?: number | null; price?: number | null; minutes?: number | null; lang: 'uk' | 'ru' | 'en';
  createdAt?: string; teacher?: { name: string; photo?: string; slug?: string | null; link?: string | null };
};

export const LEVEL_INFO: Record<string, T> = {
  A0: { uk: 'Старт: знайомимося з англійською, перші слова й фрази.', ru: 'Старт: знакомимся с английским, первые слова и фразы.', en: 'Starter: first words and phrases.' },
  A1: { uk: 'Початковий: розуміє прості фрази, говорить про себе короткими реченнями.', ru: 'Начальный: понимает простые фразы, говорит о себе короткими предложениями.', en: 'Beginner: understands simple phrases and talks about themselves in short sentences.' },
  A2: { uk: 'Базовий: розповідає про свій день і минуле, розуміє короткі тексти й розмови.', ru: 'Базовый: рассказывает о своём дне и прошлом, понимает короткие тексты и разговоры.', en: 'Elementary: talks about their day and the past, understands short texts and conversations.' },
  B1: { uk: 'Середній: впевнено спілкується на знайомі теми, читає й розуміє більшість простих текстів.', ru: 'Средний: уверенно общается на знакомые темы, читает и понимает большинство простых текстов.', en: 'Intermediate: talks confidently about familiar topics and understands most simple texts.' },
  B2: { uk: 'Вище середнього: вільно говорить на більшість тем, розуміє фільми й статті.', ru: 'Выше среднего: свободно говорит на большинство тем, понимает фильмы и статьи.', en: 'Upper-intermediate: speaks freely on most topics, understands films and articles.' },
  C1: { uk: 'Просунутий: говорить вільно й точно, розуміє складні тексти.', ru: 'Продвинутый: говорит свободно и точно, понимает сложные тексты.', en: 'Advanced: speaks fluently and precisely, understands complex texts.' },
};
export const RESULT_LEVELS = Object.keys(LEVEL_INFO);

// Готові формулювання, щоб учитель натискав, а не писав
export const STRENGTHS: T[] = [
  { uk: 'Знає багато слів', ru: 'Знает много слов', en: 'Knows a lot of words' },
  { uk: 'Добре розуміє на слух', ru: 'Хорошо понимает на слух', en: 'Good listening' },
  { uk: 'Гарно читає', ru: 'Хорошо читает', en: 'Reads well' },
  { uk: 'Не боїться говорити', ru: 'Не боится говорить', en: 'Not afraid to speak' },
  { uk: 'Гарна вимова', ru: 'Хорошее произношение', en: 'Good pronunciation' },
  { uk: 'Знає to be і прості часи', ru: 'Знает to be и простые времена', en: 'Knows to be and simple tenses' },
  { uk: 'Швидко запам’ятовує нове', ru: 'Быстро запоминает новое', en: 'Learns new things fast' },
  { uk: 'Дуже старається й зацікавлена', ru: 'Очень старается и заинтересована', en: 'Motivated and hard-working' },
];
export const IMPROVE: T[] = [
  { uk: 'Говорити реченнями, а не словами', ru: 'Говорить предложениями, а не словами', en: 'Speak in sentences, not single words' },
  { uk: 'Минулий час (Past Simple)', ru: 'Прошедшее время (Past Simple)', en: 'Past Simple' },
  { uk: 'Am, is, are', ru: 'Am, is, are', en: 'Am, is, are' },
  { uk: 'Питання й заперечення', ru: 'Вопросы и отрицания', en: 'Questions and negatives' },
  { uk: 'Розуміння на слух', ru: 'Понимание на слух', en: 'Listening' },
  { uk: 'Читання', ru: 'Чтение', en: 'Reading' },
  { uk: 'Словниковий запас', ru: 'Словарный запас', en: 'Vocabulary' },
  { uk: 'Вимова', ru: 'Произношение', en: 'Pronunciation' },
  { uk: 'Впевненість у розмові', ru: 'Уверенность в разговоре', en: 'Confidence in speaking' },
];

export const newToken = () => {
  const a = new Uint8Array(12);
  crypto.getRandomValues(a);
  return Array.from(a, (b) => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32]).join('');
};
