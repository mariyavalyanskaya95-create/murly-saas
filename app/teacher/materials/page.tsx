'use client';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import type { T } from '@/lib/i18n';

// Усі матеріали вчителя в одному місці замість шести пунктів у меню
const ITEMS: { href: string; icon: string; title: T; text: T }[] = [
  { href: '/teacher/team-game', icon: 'd-team', title: { uk: 'Командна гра', ru: 'Командная игра', en: 'Team game' }, text: { uk: 'Дві команди, табло з балами.', ru: 'Две команды, табло с баллами.', en: 'Two teams and a scoreboard.' } },
  { href: '/game-lessons', icon: 'e-trophy', title: { uk: 'Уроки-ігри', ru: 'Уроки-игры', en: 'Game lessons' }, text: { uk: 'Готовий урок на весь екран.', ru: 'Готовый урок на весь экран.', en: 'A ready lesson, full screen.' } },
  { href: '/activities', icon: 'e-speak', title: { uk: 'Розмовні activities', ru: 'Разговорные activities', en: 'Speaking activities' }, text: { uk: 'Щоб учень говорив.', ru: 'Чтобы ученик говорил.', en: 'Get the student talking.' } },
  { href: '/teacher/games', icon: 'd-spark', title: { uk: 'Мої ігри', ru: 'Мои игры', en: 'My games' }, text: { uk: 'Зроби гру зі своїх слів.', ru: 'Сделай игру из своих слов.', en: 'Make a game from your words.' } },
  { href: '/games', icon: 'e-trophy', title: { uk: 'Ігри для учнів', ru: 'Игры для учеников', en: 'Games for students' }, text: { uk: 'Готові ігри на слова.', ru: 'Готовые игры на слова.', en: 'Ready word games.' } },
  { href: '/grammar', icon: 'e-book', title: { uk: 'Граматика', ru: 'Грамматика', en: 'Grammar' }, text: { uk: 'Правила з вправами.', ru: 'Правила с упражнениями.', en: 'Rules with exercises.' } },
  { href: '/irregular-verbs', icon: 'e-abc', title: { uk: 'Неправильні дієслова', ru: 'Неправильные глаголы', en: 'Irregular verbs' }, text: { uk: 'Таблиця й ігри.', ru: 'Таблица и игры.', en: 'Table and games.' } },
  { href: '/teacher/nmt', icon: 'e-pencil', title: { uk: 'Пробні НМТ', ru: 'Пробные НМТ', en: 'Mock NMT' }, text: { uk: 'Варіанти з відповідями.', ru: 'Варианты с ответами.', en: 'Tests with answer keys.' } },
];

export default function MaterialsPage() {
  const t = useT();
  return (
    <div className="t-page">
      <div className="t-head"><div><h1>{t({ uk: 'Матеріали та ігри', ru: 'Материалы и игры', en: 'Materials and games' })}</h1></div></div>
      <div className="t-mat">
        {ITEMS.map((x) => (
          <Link key={x.href} href={x.href} className="t-mat__item">
            <Icon id={x.icon} />
            <span><b>{t(x.title)}</b><small>{t(x.text)}</small></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
