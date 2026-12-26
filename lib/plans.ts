// Тарифи і пробний місяць. Поки немає ФОП (оплати підключимо через ФОП Андрія), PAID_ENABLED = false:
// усе безкоштовно, лічильник пробного місяця і нагадування про оплату вимкнені.
export const PAID_ENABLED = false;
export const TRIAL_DAYS = 30;
// Рішення Марії 26.12.2026: місяць, 3 місяці, рік. Чим довше, тим дешевше; перекреслена ціна = місяць × кількість місяців
export const PRICES = { teacherPro: 249, teacherProQuarter: 649, teacherProYear: 2240, school: 990, schoolQuarter: 2590, schoolYear: 8910, schoolExtraTeacher: 190, studentPlus: 149, studentPlusQuarter: 379, studentPlusYear: 1190, family: 229, familyQuarter: 589, familyYear: 1890, nmtPack: 299 } as const;
// Подарунок до підписки на 3 місяці і на рік: id товару з lib/shop.ts, назва і його ціна в магазині
type Gift = { id: string; price: number; name: { uk: string; ru: string; en: string } };
const G: Record<string, Gift> = {
  tenses: { id: 'tenses', price: 85, name: { uk: 'чек-лист «Усі часи англійської»', ru: 'чек-лист «Все времена английского»', en: 'the “All English tenses” checklist' } },
  grammar: { id: 'grammar-all', price: 249, name: { uk: 'набір «Уся граматика»', ru: 'набор «Вся грамматика»', en: 'the “All grammar” set' } },
  first: { id: 'first-lesson', price: 85, name: { uk: 'матеріали для першого уроку', ru: 'материалы для первого урока', en: 'the first lesson pack' } },
  teacher: { id: 'teacher-all', price: 279, name: { uk: 'набір матеріалів для вчителя', ru: 'набор материалов для учителя', en: 'the teacher materials set' } },
  kids: { id: 'kids-pack', price: 149, name: { uk: 'набір карток та ігор для дітей', ru: 'набор карточек и игр для детей', en: 'the kids cards and games pack' } },
};
export const GIFTS: Record<string, { quarter: Gift; year: Gift }> = {
  pro: { quarter: G.first, year: G.teacher }, school: { quarter: G.first, year: G.teacher },
  plus: { quarter: G.tenses, year: G.grammar }, family: { quarter: G.kids, year: G.grammar },
};

// Скільки днів пробного місяця лишилось (від дати старту)
export function trialLeft(startIso: string | null | undefined, now = Date.now()) {
  if (!startIso) return TRIAL_DAYS;
  const used = Math.floor((now - Date.parse(startIso)) / 864e5);
  return Math.max(0, TRIAL_DAYS - used);
}

// Куди приходять відгуки «Чого не вистачає?» (Telegram-чат власниці, береться з її teacher_settings)
export const OWNER_TEACHER_ID = process.env.OWNER_TEACHER_ID || '';

// Тариф учителя: поки оплат немає, у всіх повний доступ
export function teacherPlan(s: { trial_started_at?: unknown; pro_until?: unknown } | null | undefined): 'pro' | 'start' {
  if (!PAID_ENABLED) return 'pro';
  if (s?.pro_until && Date.parse(String(s.pro_until)) > Date.now()) return 'pro';
  return trialLeft(s?.trial_started_at ? String(s.trial_started_at) : null) > 0 ? 'pro' : 'start';
}
export const START_ACTIVE_STUDENTS = 3;
