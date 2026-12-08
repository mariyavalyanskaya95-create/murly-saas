'use client';
// Челендж «10 днів англійської на канікулах»: прогрес у localStorage, учневі з кабінетом +10 монеток за день
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useT } from './LangProvider';

type L3 = { uk: string; ru: string; en: string };
type Day = { title: L3; text: L3; href?: string; go?: L3 };
const OPEN: L3 = { uk: 'Відкрити', ru: 'Открыть', en: 'Open' };
const DAYS: Day[] = [
  { title: { uk: 'Дізнайся свій рівень', ru: 'Узнай свой уровень', en: 'Find your level' }, text: { uk: 'Тест за 10 хвилин. Для дітей у форматі гри.', ru: 'Тест за 10 минут. Для детей в формате игры.', en: 'A 10-minute test. A game for kids.' }, href: '/level-test' },
  { title: { uk: 'Різдвяна пісня', ru: 'Рождественская песня', en: 'A Christmas song' }, text: { uk: 'Обери пісню, прочитай розбір фраз і пройди квіз.', ru: 'Выбери песню, прочитай разбор фраз и пройди квиз.', en: 'Pick a song, read the phrase breakdown and take the quiz.' }, href: '/songs' },
  { title: { uk: 'Кросворд Christmas', ru: 'Кроссворд Christmas', en: 'Christmas crossword' }, text: { uk: 'Розв’яжи святковий кросворд. Не виходить, бери підказки перекладом.', ru: 'Реши праздничный кроссворд. Не получается, бери подсказки переводом.', en: 'Solve the holiday crossword. Stuck? Use the translation hints.' }, href: '/crosswords' },
  { title: { uk: 'Неправильні дієслова', ru: 'Неправильные глаголы', en: 'Irregular verbs' }, text: { uk: '10 хвилин гри: квіз, пари або анаграми.', ru: '10 минут игры: квиз, пары или анаграммы.', en: '10 minutes of games: quiz, pairs or anagrams.' }, href: '/irregular-verbs/games' },
  { title: { uk: 'Історія з перекладом', ru: 'История с переводом', en: 'A story with translations' }, text: { uk: 'Натискаєш на слово і бачиш переклад. Обери казку свого рівня.', ru: 'Нажимаешь на слово и видишь перевод. Выбери сказку своего уровня.', en: 'Tap a word to see the translation. Pick a story for your level.' }, href: '/books' },
  { title: { uk: 'Мультик англійською', ru: 'Мультик на английском', en: 'A cartoon in English' }, text: { uk: 'Одна серія з англійськими субтитрами. Випиши 3 нові слова.', ru: 'Одна серия с английскими субтитрами. Выпиши 3 новых слова.', en: 'One episode with English subtitles. Write down 3 new words.' }, href: '/cartoons' },
  { title: { uk: 'Тренажер граматики', ru: 'Тренажёр грамматики', en: 'Grammar trainer' }, text: { uk: 'Обери тему, яка ще плутається, і зроби 20 завдань.', ru: 'Выбери тему, которая ещё путается, и сделай 20 заданий.', en: 'Pick a topic you still mix up and do 20 tasks.' }, href: '/grammar/trainer' },
  { title: { uk: 'Послухай англійську', ru: 'Послушай английский', en: 'Listen to English' }, text: { uk: 'Короткий діалог свого рівня з питаннями.', ru: 'Короткий диалог своего уровня с вопросами.', en: 'A short dialogue at your level with questions.' }, href: '/learn/listening' },
  { title: { uk: 'Гра зі словами', ru: 'Игра со словами', en: 'A word game' }, text: { uk: 'Будь-яка гра Murly: боулінг, сад, місто або квест.', ru: 'Любая игра Murly: боулинг, сад, город или квест.', en: 'Any Murly game: bowling, garden, city or quest.' }, href: '/games' },
  { title: { uk: 'Новорічні обіцянки', ru: 'Новогодние обещания', en: 'New Year’s resolutions' }, text: { uk: 'Напиши 3 обіцянки англійською: I’m going to…, I will…, I won’t… Прочитай їх уголос.', ru: 'Напиши 3 обещания на английском: I’m going to…, I will…, I won’t… Прочитай их вслух.', en: 'Write 3 resolutions: I’m going to…, I will…, I won’t… Read them out loud.' } },
];
const KEY = 'murly-challenge-winter';

export default function WinterChallenge() {
  const t = useT();
  const [done, setDone] = useState<number[]>([]);
  const [coins, setCoins] = useState('');
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { /* */ } }, []);
  const toggle = (i: number) => {
    const was = done.includes(i);
    const next = was ? done.filter((x) => x !== i) : [...done, i];
    setDone(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* */ }
    if (!was) {
      // учень з кабінетом отримує монетки; гість просто бачить прогрес
      fetch('/api/coins', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'earn', amount: 10, source: 'game', reason: 'challenge' }) })
        .then((r) => (r.ok ? r.json() : null)).then((j) => { if (j && typeof j.balance === 'number' && !j.capped) { setCoins(t({ uk: '+10 монеток у кабінеті', ru: '+10 монеток в кабинете', en: '+10 coins in your account' })); setTimeout(() => setCoins(''), 2500); } }).catch(() => {});
    }
  };
  const n = done.length;
  return (
    <div className="wc">
      <div className="t-card wc-progress">
        <b>{t({ uk: `Зроблено ${n} з 10`, ru: `Сделано ${n} из 10`, en: `${n} of 10 done` })}</b>
        <div className="wc-bar"><span style={{ width: `${n * 10}%` }} /></div>
        {coins && <span className="wc-coins">{coins}</span>}
        {n === 10 && <p className="wc-win">{t({ uk: 'Ти молодець! 10 днів англійської позаду. Приходь по нові уроки й ігри, вони з’являються щотижня.', ru: 'Ты молодец! 10 дней английского позади. Приходи за новыми уроками и играми, они появляются каждую неделю.', en: 'Well done! 10 days of English complete. Come back for new lessons and games every week.' })}</p>}
      </div>
      <ol className="wc-list">
        {DAYS.map((d, i) => {
          const on = done.includes(i);
          return (
            <li key={i} className={`t-card wc-day${on ? ' is-done' : ''}`}>
              <span className="wc-num">{i + 1}</span>
              <div className="wc-body">
                <h3>{t(d.title)}</h3>
                <p>{t(d.text)}</p>
                <div className="wc-acts">
                  {d.href && <Link href={d.href} className="mu-btn t-btn-sm">{t(d.go || OPEN)}</Link>}
                  <button type="button" className={`g-chip${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => toggle(i)}>{on ? t({ uk: 'Зроблено', ru: 'Сделано', en: 'Done' }) : t({ uk: 'Позначити зробленим', ru: 'Отметить сделанным', en: 'Mark as done' })}</button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="t-muted" style={{ textAlign: 'center' }}>{t({ uk: 'Прогрес зберігається в цьому браузері. Учні з кабінетом Murly отримують +10 монеток за кожен день.', ru: 'Прогресс сохраняется в этом браузере. Ученики с кабинетом Murly получают +10 монеток за каждый день.', en: 'Progress is saved in this browser. Students with a Murly account get +10 coins for each day.' })}</p>
    </div>
  );
}
