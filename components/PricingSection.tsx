'use client';
// Тарифи Murly: вчителям і учням/батькам, місяць або рік. Оплата поки «скоро».
import Link from 'next/link';
import { useState } from 'react';
import Icon from './Icon';
import { useT } from './LangProvider';
import type { T } from '@/lib/i18n';
import { GIFTS, PAID_ENABLED, PRICES } from '@/lib/plans';

type Plan = {
  more?: string;
  icon: string;
  name: T;
  month: number;
  quarter?: number;
  year?: number;
  note: T;
  items: T[];
  cta: T;
  href: string;
  hit?: boolean;
  paid?: boolean;
};

const FREE_NOTE: T = { uk: 'Для тих, хто веде учнів', ru: 'Для тех, кто ведёт учеников', en: 'For teachers with students' };
const PLUS_NOTE: T = { uk: 'Для тих, хто вчиться сам', ru: 'Для тех, кто учится сам', en: 'For self-learners' };
const TEACHER: Plan[] = [
  {
    more: 'start', icon: 'd-smile', name: { uk: 'Старт', ru: 'Старт', en: 'Start' }, month: 0,
    note: { uk: 'Назавжди, без картки', ru: 'Навсегда, без карты', en: 'Forever, no card' },
    items: [
      { uk: 'До 3 учнів', ru: 'До 3 учеников', en: 'Up to 3 students' },
      { uk: 'Розклад, домашка, словник учня', ru: 'Расписание, домашка, словарь ученика', en: 'Schedule, homework, student dictionary' },
      { uk: 'Частина уроків і activities', ru: 'Часть уроков и activities', en: 'Some lessons and activities' },
      { uk: 'Дані не зникають ніколи', ru: 'Данные не пропадают никогда', en: 'Your data never disappears' },
    ],
    cta: { uk: 'Почати', ru: 'Начать', en: 'Start' }, href: '/sign-up?role=teacher',
  },
  {
    more: 'pro', icon: 'd-rocket', name: { uk: 'Вчитель Pro', ru: 'Учитель Pro', en: 'Teacher Pro' }, month: PRICES.teacherPro, quarter: PRICES.teacherProQuarter, year: PRICES.teacherProYear, hit: true, paid: true,
    note: FREE_NOTE,
    items: [
      { uk: 'Скільки завгодно учнів', ru: 'Сколько угодно учеников', en: 'Any number of students' },
      { uk: 'Усі уроки, activities і тренажери', ru: 'Все уроки, activities и тренажёры', en: 'All lessons, activities and trainers' },
      { uk: 'Telegram-бот: оплати, уроки, домашка', ru: 'Telegram-бот: оплаты, уроки, домашка', en: 'Telegram bot: payments, lessons, homework' },
      { uk: 'Кімната уроку, дошка, групи', ru: 'Комната урока, доска, группы', en: 'Lesson room, whiteboard, groups' },
      { uk: 'Твоя сторінка в каталозі вчителів', ru: 'Твоя страница в каталоге учителей', en: 'Your page in the teacher catalogue' },
      { uk: 'Сторінка успіхів для батьків', ru: 'Страница успехов для родителей', en: 'Progress page for parents' },
    ],
    cta: { uk: 'Спробувати місяць безкоштовно', ru: 'Попробовать месяц бесплатно', en: 'Try a month free' }, href: '/sign-up?role=teacher&plan=pro',
  },
  {
    more: 'school', icon: 'd-team', name: { uk: 'Школа', ru: 'Школа', en: 'School' }, month: PRICES.school, quarter: PRICES.schoolQuarter, year: PRICES.schoolYear, paid: true,
    note: { uk: `До 5 вчителів, далі +${PRICES.schoolExtraTeacher} ₴ за кожного`, ru: `До 5 учителей, дальше +${PRICES.schoolExtraTeacher} ₴ за каждого`, en: `Up to 5 teachers, then +${PRICES.schoolExtraTeacher} ₴ each` },
    items: [
      { uk: 'Pro для кожного вчителя', ru: 'Pro для каждого учителя', en: 'Pro for every teacher' },
      { uk: 'Спільний список учнів і груп', ru: 'Общий список учеников и групп', en: 'Shared students and groups' },
      { uk: 'Оплати й борги всієї школи', ru: 'Оплаты и долги всей школы', en: 'Payments for the whole school' },
    ],
    cta: { uk: 'Написати нам', ru: 'Написать нам', en: 'Contact us' }, href: '/contact',
  },
];

const STUDENT: Plan[] = [
  {
    icon: 'd-smile', name: { uk: 'Старт', ru: 'Старт', en: 'Start' }, month: 0,
    note: { uk: 'Назавжди', ru: 'Навсегда', en: 'Forever' },
    items: [
      { uk: 'Граматика і неправильні дієслова', ru: 'Грамматика и неправильные глаголы', en: 'Grammar and irregular verbs' },
      { uk: 'Квіз щодня', ru: 'Квиз каждый день', en: 'A quiz every day' },
      { uk: 'Ігри з дієсловами', ru: 'Игры с глаголами', en: 'Verb games' },
      { uk: 'Пробні НМТ 1-10 з розбором', ru: 'Пробные НМТ 1-10 с разбором', en: 'NMT mock tests 1-10 explained' },
      { uk: 'Домашка від свого вчителя', ru: 'Домашка от своего учителя', en: 'Homework from your teacher' },
    ],
    cta: { uk: 'Почати', ru: 'Начать', en: 'Start' }, href: '/sign-up?role=student',
  },
  {
    more: 'plus', icon: 'd-rocket', name: { uk: 'Учень Плюс', ru: 'Ученик Плюс', en: 'Student Plus' }, month: PRICES.studentPlus, quarter: PRICES.studentPlusQuarter, year: PRICES.studentPlusYear, hit: true, paid: true,
    note: PLUS_NOTE,
    items: [
      { uk: 'Закриті пробні НМТ 11-25', ru: 'Закрытые пробные НМТ 11-25', en: 'Closed NMT mock tests 11-25' },
      { uk: 'Усі тренажери на 100 завдань', ru: 'Все тренажёры на 100 заданий', en: 'All 100-task trainers' },
      { uk: 'Історії, аудіо й серіали без обмежень', ru: 'Истории, аудио и сериалы без ограничений', en: 'Unlimited stories, audio and series' },
      { uk: 'Повторення слів за розкладом', ru: 'Повторение слов по расписанию', en: 'Spaced word review' },
    ],
    cta: { uk: 'Спробувати місяць безкоштовно', ru: 'Попробовать месяц бесплатно', en: 'Try a month free' }, href: '/sign-up?role=student&plan=plus',
  },
  {
    more: 'family', icon: 'd-heart', name: { uk: "Сім'я", ru: 'Семья', en: 'Family' }, month: PRICES.family, quarter: PRICES.familyQuarter, year: PRICES.familyYear, paid: true,
    note: { uk: 'Для 2-3 дітей', ru: 'Для 2-3 детей', en: 'For 2-3 kids' },
    items: [
      { uk: 'Усе з «Учень Плюс» для кожної дитини', ru: 'Всё из «Ученик Плюс» для каждого ребёнка', en: 'Student Plus for every child' },
      { uk: 'Окремий прогрес кожного', ru: 'Отдельный прогресс каждого', en: 'Separate progress for each' },
      { uk: 'Звіт батькам', ru: 'Отчёт родителям', en: 'Report for parents' },
    ],
    cta: { uk: 'Спробувати місяць безкоштовно', ru: 'Попробовать месяц бесплатно', en: 'Try a month free' }, href: '/sign-up?role=student&plan=family',
  },
];

const fmt = (n: number) => n.toLocaleString('uk-UA').replace(/ /g, ' ');

export default function PricingSection({ firstQuiz = '/sign-up?role=student', start = 'teacher' }: { firstQuiz?: string; start?: 'teacher' | 'student' }) {
  const t = useT();
  const [who, setWho] = useState<'teacher' | 'student'>(start);
  const [term, setTerm] = useState<1 | 3 | 12>(3);
  const plans = who === 'teacher' ? TEACHER : STUDENT;
  const mo = t({ uk: '/міс', ru: '/мес', en: '/mo' });
  const yr = t({ uk: '/рік', ru: '/год', en: '/yr' });
  const qr = t({ uk: '/3 міс', ru: '/3 мес', en: '/3 mo' });

  return (
    <div className="pr">
      {!PAID_ENABLED && <p className="pr-free"><Icon id="c-cat-glass" className="mu-ic" />{t({ uk: 'Зараз усе безкоштовно. Тарифи запрацюють пізніше, ми попередимо заздалегідь.', ru: 'Сейчас всё бесплатно. Тарифы заработают позже, мы предупредим заранее.', en: 'Everything is free right now. Plans start later, and we will tell you in advance.' })}</p>}
      <div className="pr-switches">
        <div className="lp-switch" role="tablist" aria-label={t({ uk: 'Для кого', ru: 'Для кого', en: 'Who is it for' })}>
          <button role="tab" aria-selected={who === 'teacher'} className={who === 'teacher' ? 'is-on' : ''} onClick={() => setWho('teacher')}><Icon id="d-team" />{t({ uk: 'Вчителям', ru: 'Учителям', en: 'Teachers' })}</button>
          <button role="tab" aria-selected={who === 'student'} className={who === 'student' ? 'is-on' : ''} onClick={() => setWho('student')}><Icon id="d-kid" />{t({ uk: 'Учням і батькам', ru: 'Ученикам и родителям', en: 'Students and parents' })}</button>
        </div>
        <div className="lp-switch pr-bill" role="tablist" aria-label={t({ uk: 'Період оплати', ru: 'Период оплаты', en: 'Billing period' })}>
          {([[1, t({ uk: 'Місяць', ru: 'Месяц', en: 'Month' }), ''], [3, t({ uk: '3 місяці', ru: '3 месяца', en: '3 months' }), '−15%'], [12, t({ uk: 'Рік', ru: 'Год', en: 'Year' }), '−33%']] as const).map(([n, label, off]) => (
            <button key={n} role="tab" aria-selected={term === n} className={term === n ? 'is-on' : ''} onClick={() => setTerm(n)}>{label}{off && <span className="pr-save">{t({ uk: 'до', ru: 'до', en: 'up to' })} {off}</span>}</button>
          ))}
        </div>
      </div>

      <div className="mu-pricing">
        {plans.map((p) => {
          const sum = term === 12 ? p.year : term === 3 ? p.quarter : undefined;
          const full = p.month * term;
          const gift = sum && p.more ? GIFTS[p.more]?.[term === 12 ? 'year' : 'quarter'] : undefined;
          const amount = p.month === 0 ? '0' : fmt(sum ?? p.month);
          const href = p.month === 0 && who === 'student' ? firstQuiz : p.href;
          return (
            <div key={p.name.uk} className={`mu-price ${p.hit ? 'mu-price--featured' : ''}`} data-hit={t({ uk: 'Хіт', ru: 'Хит', en: 'Best pick' })}>
              <div className="mu-price__name"><Icon id={p.icon} />{t(p.name)}</div>
              {sum && <div className="mu-price__save"><s>{fmt(full)} ₴</s><b>−{Math.round((1 - sum / full) * 100)}%</b></div>}
              <div className={`mu-price__amount ${sum ? 'is-year' : ''}`}>{amount} ₴{p.month > 0 && <span>{!sum ? mo : term === 12 ? yr : qr}</span>}</div>
              <div className="mu-price__period">
                {sum
                  ? t({ uk: `${fmt(Math.round(sum / term))} ₴ на місяць, економія ${fmt(full - sum)} ₴`, ru: `${fmt(Math.round(sum / term))} ₴ в месяц, экономия ${fmt(full - sum)} ₴`, en: `${fmt(Math.round(sum / term))} ₴ a month, you save ${fmt(full - sum)} ₴` })
                  : t(p.note)}
              </div>
              {gift && <p className="mu-price__gift"><Icon id="d-heart" /><span><b>{t({ uk: 'У подарунок:', ru: 'В подарок:', en: 'Gift:' })}</b> {t(gift.name)} <s>{gift.price} ₴</s></span></p>}
              <ul className="mu-price__list">{p.items.map((it) => <li key={it.uk}>{t(it)}</li>)}</ul>
              {p.more && <Link href={`/pricing/${p.more}`} className="mu-price__more">{t({ uk: 'Детальніше про тариф', ru: 'Подробнее о тарифе', en: 'More about this plan' })}<Icon id="e-arrow" /></Link>}
              <Link href={href} className={`mu-btn ${p.hit ? 'mu-btn--tomato' : ''}`}>
                {p.paid && !PAID_ENABLED ? t({ uk: 'Почати', ru: 'Начать', en: 'Start' }) : t(p.cta)}
                {p.hit && <span className="mu-btn__arrow mu-btn__arrow--lime"><Icon id="e-arrow" /></span>}
              </Link>
            </div>
          );
        })}
      </div>

      <div className="pr-rule">
        <Icon id="c-cat-glass" className="mu-ic pr-rule__ic" />
        <p>{t({
          uk: 'Якщо твій вчитель на платному тарифі, усе для навчання з ним у тебе вже є.',
          ru: 'Если твой учитель на платном тарифе, всё для учёбы с ним у тебя уже есть.',
          en: 'If your teacher is on a paid plan, you already have everything for their lessons.',
        })}</p>
      </div>
    </div>
  );
}
