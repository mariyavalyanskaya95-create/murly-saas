'use client';
// Дані кабінету вчителя.
// ЗАРАЗ: зберігаються в браузері (localStorage) для кожного акаунта окремо.
// ДАЛІ: ця ж модель переїде в базу (Supabase), інтерфейс useTeacher() не зміниться.
import { billedUnits } from './billing';
import type { Plan } from './lesson';
import type { Lang } from './i18n';
import { track } from './track';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

export type StudentProfile = { birthday?: string; job?: string; likes?: string; dislikes?: string; goals?: string; family?: string; works?: string; avoid?: string; extra?: string };
export type Student = {
  id: string; name: string; level: string; price: number;
  contact?: string; parent?: string; link?: string; color: string; createdAt: string;
  inviteCode?: string; joined?: boolean;
  tg?: boolean; parentTg?: boolean; // підключили Telegram учень / батьки
  loginPhone?: string; loginPin?: string; // вхід учня за номером і PIN
  trLang?: 'uk' | 'ru'; // мова перекладу слів у словнику учня
  tz?: string; // часовий пояс учня (IANA), порожньо = Київ
  payRemind?: boolean; passOff?: boolean; // нагадування про оплату в боті; заборона «пропуску» за монетки
  adult?: boolean; nmt?: boolean; // дорослий: без монеток; nmt: показувати НМТ
  owedLessons?: number; prepaidLessons?: number; // стартовий баланс: уроки до Murly (борг / оплачено наперед)
  song?: string; songUrl?: string; about?: string; // заповнює вчитель
  profile?: StudentProfile; // нотатки вчителя: ДР, що любить, цілі
  payMode?: 'pre' | 'post' | 'once'; // pre: наперед пакетом, post: після занять, once: разово перед кожним уроком
  nick?: string; avatar?: string; image?: string; selfSong?: string; selfSongUrl?: string; selfAbout?: string; // з профілю учня (лише для показу)
};
export type LessonStatus = 'planned' | 'done' | 'missed' | 'charged' | 'cancelled'; // missed: не прийшов без оплати; charged: не прийшов, оплата списана
// Заняття, за яке списуються гроші: відбулося або пропуск з оплатою
export const isBilled = (s: LessonStatus | string) => s === 'done' || s === 'charged';
export type Lesson = {
  id: string; studentId: string; start: string; duration: number;
  topic?: string; link?: string; status: LessonStatus;
  groupId?: string; // групове заняття: у кожного учасника свій рядок з тим самим groupId і часом
  trial?: 'free' | 'paid' | null; // пробний урок: безкоштовний не списується з балансу
};
export type Group = { id: string; name: string; color: string; studentIds: string[]; link?: string; createdAt: string };
export type NoteFile = { url: string; name: string };
export type Note = { id: string; studentId: string; text: string; at: string; images?: string[]; files?: NoteFile[] };
export type Word = { id: string; studentId: string; en: string; uk: string; example?: string; at: string; box?: number; wrong?: number }; // box/wrong: інтервальне повторення
export type Payment = { id: string; studentId: string; amount: number; note?: string; at: string };
export type HomeworkStatus = 'assigned' | 'done' | 'checked';
export type Homework = {
  id: string; studentId: string; title: string; instructions?: string;
  kind: 'game' | 'text' | 'exercise' | 'lesson' | 'mock'; items?: import('./exercise').Section[] | import('./lesson').Block[]; answers?: import('./exercise').Answers; overrides?: import('./exercise').Overrides; aiNotes?: Record<string, { ok: boolean; fix?: string; why?: string }>; game?: 'quiz' | 'match' | 'anagram' | 'cards' | (string & {}); direction?: 'en' | 'uk';
  due?: string; status: HomeworkStatus; score?: number; total?: number; answer?: string; feedback?: string;
  createdAt: string; doneAt?: string;
  groupId?: string;
  toParent?: boolean; // лише сигнал серверу: надіслати батькам у Telegram
  note?: string; // заметки й питання учня
  passUsed?: boolean; // учень узяв +1 день за монетки
 files?: { name: string; url: string }[]; studentFiles?: { name: string; url: string }[]; wordList?: { en: string; uk: string }[];
};
export type Settings = { name: string; link: string; linkKind: 'zoom' | 'meet' | 'other'; ai?: boolean; tz?: string; payInfo?: string };

type Data = {
  students: Student[]; groups: Group[]; lessons: Lesson[]; notes: Note[]; words: Word[]; payments: Payment[]; homework: Homework[]; plans: Plan[]; settings: Settings;
};

const EMPTY: Data = {
  students: [], groups: [], lessons: [], notes: [], words: [], payments: [], homework: [], plans: [],
  settings: { name: '', link: '', linkKind: 'zoom' },
};

const COLORS = ['lime', 'mustard', 'sky', 'tomato', 'lilac', 'mint'];
const uid = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : Math.random().toString(36).slice(2));
const now = () => new Date().toISOString();

// демо-учень (створюється новому вчителю автоматично)
export const isDemo = (s: { profile?: unknown }) => !!(s.profile as { demo?: boolean } | undefined)?.demo;

export type SyncMode = 'loading' | 'cloud' | 'local';

function useStore(userId: string) {
  const key = `murly:teacher:${userId}`;
  const [data, setData] = useState<Data>(EMPTY);
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<SyncMode>('loading');
  const [syncError, setSyncError] = useState(false);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const modeRef = useRef<SyncMode>('loading');
  const dataRef = useRef<Data>(EMPTY);
  useEffect(() => { dataRef.current = data; }, [data]);

  const readLocal = useCallback((): Data | null => {
    try { const raw = localStorage.getItem(key); return raw ? { ...EMPTY, ...JSON.parse(raw) } : null; } catch { return null; }
  }, [key]);

  // Завантаження: спершу пробуємо базу, якщо її ще немає, працюємо з браузером
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const local = readLocal();
      try {
        const res = await fetch('/api/teacher', { cache: 'no-store' });
        if (!res.ok) throw new Error(String(res.status));
        const json = await res.json();
        // новий вчитель (щойно створено демо): подія реєстрації для GA4 / GTM
        // GA4 отримує подію teacher_sign_up, GTM: murly_teacher_sign_up (на неї Meta Pixel CompleteRegistration для реклами на вчителів)
        if (json.newTeacher) track('teacher_sign_up', {}, true);
        let remote: Data = { ...EMPTY, ...json };
        // Перший вхід після підключення бази: переносимо дані з браузера
        if (!remote.students.length && local?.students.length) {
          const r = await fetch('/api/teacher', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'import', p: local }) });
          if (r.ok) { remote = local; try { localStorage.setItem(`${key}:migrated`, new Date().toISOString()); localStorage.removeItem(key); } catch { /* */ } }
        }
        if (cancelled) return;
        modeRef.current = 'cloud'; setMode('cloud'); setData(remote);
      } catch {
        if (cancelled) return;
        modeRef.current = 'local'; setMode('local'); if (local) setData(local);
      }
      setReady(true);
    })();
    return () => { cancelled = true; };
  }, [key, readLocal]);

  // Домашку, задану з уроку (пульт), і здані учнями роботи підтягуємо, коли вчитель повертається на вкладку кабінету
  useEffect(() => {
    let last = Date.now();
    const pull = async () => {
      if (modeRef.current !== 'cloud' || document.visibilityState !== 'visible' || Date.now() - last < 15000) return;
      last = Date.now();
      await queue.current.catch(() => {});
      try {
        const res = await fetch('/api/teacher', { cache: 'no-store' });
        if (!res.ok) return;
        const remote = (await res.json()) as Partial<Data>;
        setData((d) => ({ ...d, homework: remote.homework ?? d.homework, notes: remote.notes ?? d.notes, words: remote.words ?? d.words, students: remote.students ?? d.students }));
      } catch { /* офлайн: спробуємо наступного разу */ }
    };
    document.addEventListener('visibilitychange', pull); window.addEventListener('focus', pull);
    const iv = window.setInterval(pull, 180000);
    return () => { document.removeEventListener('visibilitychange', pull); window.removeEventListener('focus', pull); window.clearInterval(iv); };
  }, []);

  const update = useCallback((fn: (d: Data) => Data) => {
    setData((d) => {
      const next = fn(d);
      if (modeRef.current === 'local') { try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* немає місця */ } }
      return next;
    });
  }, [key]);

  // Відправка змін у базу по черзі (щоб учень зберігся раніше за його заняття)
  const sync = useCallback((op: string, p: unknown) => {
    if (modeRef.current !== 'cloud') return;
    const body = JSON.stringify({ op, p }, (_k, v) => (v === undefined ? null : v));
    queue.current = queue.current.then(async () => {
      try {
        const r = await fetch('/api/teacher', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });
        if (!r.ok) throw new Error(String(r.status));
      } catch { setSyncError(true); }
    });
  }, []);

  const actions = useMemo(() => ({
    addStudent: (s: Omit<Student, 'id' | 'createdAt' | 'color'>) => {
      const row: Student = { ...s, id: uid(), createdAt: now(), color: COLORS[dataRef.current.students.length % COLORS.length] };
      dataRef.current = { ...dataRef.current, students: [...dataRef.current.students, row] };
      update((d) => ({ ...d, students: [...d.students, row] }));
      sync('addStudent', row);
      if (!isDemo(row)) { track('add_student'); track('first_student', {}, true); }
      return row.id;
    },
    updateStudent: (id: string, patch: Partial<Student>) => {
      update((d) => ({ ...d, students: d.students.map((s) => (s.id === id ? { ...s, ...patch } : s)) }));
      sync('updateStudent', { id, patch });
    },
    removeStudent: (id: string) => {
      update((d) => ({
        ...d,
        students: d.students.filter((s) => s.id !== id),
        lessons: d.lessons.filter((x) => x.studentId !== id),
        notes: d.notes.filter((x) => x.studentId !== id),
        words: d.words.filter((x) => x.studentId !== id),
        payments: d.payments.filter((x) => x.studentId !== id),
        homework: d.homework.filter((x) => x.studentId !== id),
        groups: (d.groups ?? []).map((g) => (g.studentIds.includes(id) ? { ...g, studentIds: g.studentIds.filter((x) => x !== id) } : g)),
      }));
      sync('removeStudent', { id });
    },

    // Заняття; repeatWeeks > 1 створює щотижневу серію
    addLessons: (l: Omit<Lesson, 'id' | 'status'> & { status?: LessonStatus }, repeatWeeks = 1) => {
      track('first_lesson', {}, true);
      const base = new Date(l.start);
      const rows: Lesson[] = Array.from({ length: Math.max(1, repeatWeeks) }, (_, k) => {
        const dt = new Date(base); dt.setDate(dt.getDate() + 7 * k);
        return { ...l, id: uid(), start: dt.toISOString(), status: (l.status ?? 'planned') as LessonStatus };
      }).filter((r) => !dataRef.current.lessons.some((x) => x.studentId === r.studentId && x.status !== 'cancelled' && new Date(x.start).getTime() === new Date(r.start).getTime()));
      // без дублів: якщо в учня вже є заняття на цей самий час, нове не створюємо
      if (!rows.length) return 0;
      dataRef.current = { ...dataRef.current, lessons: [...dataRef.current.lessons, ...rows] };
      update((d) => ({ ...d, lessons: [...d.lessons, ...rows] }));
      sync('addLessons', { rows });
      return rows.length;
    },
    setLessonStatus: (id: string, status: LessonStatus) => {
      update((d) => ({ ...d, lessons: d.lessons.map((x) => (x.id === id ? { ...x, status } : x)) }));
      sync('updateLesson', { id, patch: { status } });
    },
    updateLesson: (id: string, patch: Partial<Lesson>) => {
      update((d) => ({ ...d, lessons: d.lessons.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
      sync('updateLesson', { id, patch });
    },
    // Групи: заняття створюється кожному учаснику з однаковим groupId
    addGroup: (g: Omit<Group, 'id' | 'createdAt' | 'color'>) => {
      const row: Group = { ...g, id: uid(), createdAt: now(), color: COLORS[(dataRef.current.groups?.length ?? 0) % COLORS.length] };
      dataRef.current = { ...dataRef.current, groups: [...(dataRef.current.groups ?? []), row] };
      update((d) => ({ ...d, groups: [...(d.groups ?? []), row] }));
      sync('addGroup', row);
      return row.id;
    },
    updateGroup: (id: string, patch: Partial<Group>) => {
      update((d) => ({ ...d, groups: (d.groups ?? []).map((g) => (g.id === id ? { ...g, ...patch } : g)) }));
      sync('updateGroup', { id, patch });
    },
    removeGroup: (id: string) => {
      update((d) => ({ ...d, groups: (d.groups ?? []).filter((g) => g.id !== id) }));
      sync('removeGroup', { id });
    },
    addGroupLessons: (groupId: string, l: { start: string; duration: number; topic?: string }, repeatWeeks = 1) => {
      const g = (dataRef.current.groups ?? []).find((x) => x.id === groupId);
      if (!g || !g.studentIds.length) return;
      const base = new Date(l.start);
      const rows: Lesson[] = [];
      for (let k = 0; k < Math.max(1, repeatWeeks); k++) {
        const dt = new Date(base); dt.setDate(dt.getDate() + 7 * k);
        g.studentIds.forEach((sid) => rows.push({ id: uid(), studentId: sid, start: dt.toISOString(), duration: l.duration, topic: l.topic, link: g.link, status: 'planned', groupId }));
      }
      update((d) => ({ ...d, lessons: [...d.lessons, ...rows] }));
      sync('addLessons', { rows });
    },
    removeLesson: (id: string) => {
      update((d) => ({ ...d, lessons: d.lessons.filter((x) => x.id !== id) }));
      sync('removeLesson', { id });
    },
    // Кілька занять одразу: перенесення серії і видалення серії
    updateLessons: (items: { id: string; patch: Partial<Lesson> }[]) => {
      if (!items.length) return;
      const m = new Map(items.map((x) => [x.id, x.patch]));
      update((d) => ({ ...d, lessons: d.lessons.map((x) => (m.has(x.id) ? { ...x, ...m.get(x.id) } : x)) }));
      sync('updateLessons', { items });
    },
    removeLessons: (ids: string[]) => {
      if (!ids.length) return;
      const set = new Set(ids);
      update((d) => ({ ...d, lessons: d.lessons.filter((x) => !set.has(x.id)) }));
      sync('removeLessons', { ids });
    },

    addNote: (studentId: string, text: string, extra?: { images?: string[]; files?: NoteFile[]; at?: string }) => {
      const row: Note = { id: uid(), studentId, text, at: extra?.at || now(), images: extra?.images?.length ? extra.images : undefined, files: extra?.files?.length ? extra.files : undefined };
      update((d) => ({ ...d, notes: [row, ...d.notes] }));
      sync('addNote', row);
    },
    updateNote: (id: string, patch: { text?: string; images?: string[]; files?: NoteFile[]; at?: string }) => {
      update((d) => ({ ...d, notes: d.notes.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
      sync('updateNote', { id, patch });
    },
    removeNote: (id: string) => { update((d) => ({ ...d, notes: d.notes.filter((x) => x.id !== id) })); sync('removeNote', { id }); },

    addWord: (studentId: string, w: { en: string; uk: string; example?: string; at?: string }) => {
      const row: Word = { id: uid(), studentId, en: w.en, uk: w.uk, example: w.example, at: w.at || now() };
      update((d) => ({ ...d, words: [row, ...d.words] }));
      sync('addWord', row);
    },
    removeWord: (id: string) => { update((d) => ({ ...d, words: d.words.filter((x) => x.id !== id) })); sync('removeWord', { id }); },
    updateWord: (id: string, patch: { en?: string; uk?: string; example?: string }) => {
      update((d) => ({ ...d, words: d.words.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
      sync('updateWord', { id, patch });
    },

    addPayment: (studentId: string, amount: number, note?: string) => {
      const row: Payment = { id: uid(), studentId, amount, note, at: now() };
      update((d) => ({ ...d, payments: [row, ...d.payments] }));
      sync('addPayment', row);
      return row.id;
    },
    removePayment: (id: string) => { update((d) => ({ ...d, payments: d.payments.filter((x) => x.id !== id) })); sync('removePayment', { id }); },

    addHomework: (h: Omit<Homework, 'id' | 'status' | 'createdAt'>) => {
      const row: Homework = { ...h, id: uid(), status: 'assigned', createdAt: now() };
      update((d) => ({ ...d, homework: [row, ...d.homework] }));
      sync('addHomework', row);
      track('add_homework'); track('first_homework', {}, true);
    },
    updateHomework: (id: string, patch: Partial<Homework>) => {
      update((d) => ({ ...d, homework: d.homework.map((x) => (x.id === id ? { ...x, ...patch } : x)) }));
      sync('updateHomework', { id, patch });
    },
    removeHomework: (id: string) => { update((d) => ({ ...d, homework: d.homework.filter((x) => x.id !== id) })); sync('removeHomework', { id }); },

    // Уроки (конструктор)
    addPlan: (p: Omit<Plan, 'id' | 'createdAt' | 'updatedAt'>) => {
      const row: Plan = { ...p, id: uid(), createdAt: now(), updatedAt: now() };
      update((d) => ({ ...d, plans: [row, ...d.plans] }));
      sync('addPlan', row);
      return row.id;
    },
    updatePlan: (id: string, patch: Partial<Plan>) => {
      const p2 = { ...patch, updatedAt: now() };
      update((d) => ({ ...d, plans: d.plans.map((x) => (x.id === id ? { ...x, ...p2 } : x)) }));
      sync('updatePlan', { id, patch: p2 });
    },
    removePlan: (id: string) => { update((d) => ({ ...d, plans: d.plans.filter((x) => x.id !== id) })); sync('removePlan', { id }); },

    // Запрошення учня: код генерує сервер
    createInvite: async (id: string): Promise<string | null> => {
      if (modeRef.current !== 'cloud') return null;
      try {
        const r = await fetch('/api/teacher', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'invite', p: { id } }) });
        const j = await r.json();
        if (!r.ok || !j.code) return null;
        update((d) => ({ ...d, students: d.students.map((s) => (s.id === id ? { ...s, inviteCode: j.code } : s)) }));
        return j.code as string;
      } catch { return null; }
    },
    // Вхід за номером і PIN: сервер створює учню акаунт, якщо його ще нема
    setLogin: async (id: string, phone: string, pin: string): Promise<{ ok: boolean; error?: string }> => {
      if (modeRef.current !== 'cloud') return { ok: false, error: 'offline' };
      try {
        const r = await fetch('/api/teacher', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'setLogin', p: { id, phone, pin } }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) return { ok: false, error: j.error || 'error' };
        update((d) => ({ ...d, students: d.students.map((s) => (s.id === id ? { ...s, loginPhone: j.phone || undefined, loginPin: j.pin || undefined, joined: j.joined ? true : s.joined } : s)) }));
        return { ok: true };
      } catch { return { ok: false, error: 'error' }; }
    },
    // дочекатися, поки всі зміни дійдуть до бази (напр. перед setLogin нових учнів)
    flush: () => queue.current,
    saveSettings: (s: Settings) => { update((d) => ({ ...d, settings: s })); sync('saveSettings', s); },
  }), [update, sync]);

  return { data, ready, mode, syncError, ...actions };
}

type Store = ReturnType<typeof useStore>;
const Ctx = createContext<Store | null>(null);

export function TeacherProvider({ userId, children }: { userId: string; children: React.ReactNode }) {
  const store = useStore(userId);
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useTeacher() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useTeacher поза TeacherProvider');
  return s;
}

// ---- Похідні величини ----
// Підпис балансу з урахуванням того, як учень платить (наперед чи після занять)
export function balanceText(s: Student | undefined, b: number, lang: Lang): { text: string; cls: string } {
  const T = (o: { uk: string; ru: string; en: string }) => (lang === 'ru' ? o.ru : lang === 'en' ? o.en : o.uk);
  const post = s?.payMode === 'post'; const once = s?.payMode === 'once';
  if (b < 0 && once) return { text: `${T({ uk: 'оплата перед уроком', ru: 'оплата перед уроком', en: 'pay before the lesson' })} ${fmtMoney(-b, lang)}`, cls: 't-warn' };
  if (b < 0) {
    const n = s?.price ? Math.round(-b / s.price) : 0;
    return post
      ? { text: `${T({ uk: 'до оплати', ru: 'к оплате', en: 'to pay' })} ${fmtMoney(-b, lang)}${n > 0 ? ` (${n} ${T({ uk: 'зан.', ru: 'зан.', en: n === 1 ? 'lesson' : 'lessons' })})` : ''}`, cls: 't-warn' }
      : { text: `${T({ uk: 'борг', ru: 'долг', en: 'owes' })} ${fmtMoney(-b, lang)}`, cls: 't-neg' };
  }
  if (b > 0) return { text: `${T({ uk: 'аванс', ru: 'аванс', en: 'prepaid' })} ${fmtMoney(b, lang)}`, cls: 't-pos' };
  return { text: post ? T({ uk: 'усе оплачено', ru: 'всё оплачено', en: 'all paid' }) : T({ uk: 'розраховані', ru: 'рассчитались', en: 'settled' }), cls: '' };
}

export function balanceOf(d: Data, studentId: string) {
  const st = d.students.find((s) => s.id === studentId);
  const paid = d.payments.filter((p) => p.studentId === studentId).reduce((n, p) => n + p.amount, 0);
  const spent = billedUnits(d.lessons.filter((l) => l.studentId === studentId && isBilled(l.status))) * (st?.price ?? 0); // короткий урок рахується частково
  const start = ((st?.prepaidLessons ?? 0) - (st?.owedLessons ?? 0)) * (st?.price ?? 0); // стартовий баланс у уроках
  return paid - spent + start; // < 0 означає борг
}

export function lessonLink(d: Data, l: Lesson) {
  return l.link || d.students.find((s) => s.id === l.studentId)?.link || d.settings.link || '';
}

// Локаль дат і чисел для мови інтерфейсу
export const localeOf = (lang: Lang = 'uk') => (lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-GB' : 'uk-UA');
export const fmtMoney = (n: number, lang: Lang = 'uk') => `${n.toLocaleString(localeOf(lang))} ₴`;
export const fmtDate = (iso: string, lang: Lang = 'uk') =>
  new Date(iso).toLocaleDateString(localeOf(lang), { weekday: 'short', day: 'numeric', month: 'short' });
export const fmtTime = (iso: string, lang: Lang = 'uk') =>
  new Date(iso).toLocaleTimeString(localeOf(lang), { hour: '2-digit', minute: '2-digit' });
// Множина: 1 урок, 2 уроки, 5 уроків (uk/ru мають три форми, en дві)
export function plural(n: number, lang: Lang, f: { uk: [string, string, string]; ru: [string, string, string]; en: [string, string] }) {
  if (lang === 'en') return n === 1 ? f.en[0] : f.en[1];
  const forms = f[lang];
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return forms[2];
  if (b === 1) return forms[0];
  if (b >= 2 && b <= 4) return forms[1];
  return forms[2];
}
export const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

// Серія: те саме заняття щотижня (той самий учень або група, день тижня, час), від цього заняття і далі, ще не відмічені
export function seriesOf(d: { lessons: Lesson[] }, l: Lesson) {
  const s0 = new Date(l.start);
  return d.lessons.filter((x) => {
    if (x.status !== 'planned' && x.id !== l.id) return false;
    if (l.groupId ? x.groupId !== l.groupId : x.studentId !== l.studentId || x.groupId) return false;
    const s = new Date(x.start);
    return s.getTime() >= s0.getTime() && s.getDay() === s0.getDay() && s.getHours() === s0.getHours() && s.getMinutes() === s0.getMinutes();
  });
}
