'use client';
// Пробний НМТ для друку: завдання, бланк відповідей, ключі з поясненнями на окремій сторінці.
// Літери в Task 5-6 ті самі, що й на сайті (mockOrder).
import { useState } from 'react';
import Link from 'next/link';
import Poster from './Poster';
import { useT } from '@/components/LangProvider';
import { mockOrder } from '@/lib/mock/order';
import { LETTERS, type MockVariant } from '@/lib/mock/types';

const INSTR = {
  ads: 'Read the texts below. Match choices (A-H) to (1-5). There are three choices you do not need to use.',
  reading: 'Read the text below. For each question choose the correct answer (A, B, C or D).',
  people: 'Read the texts below. Match choices (A-H) to the people. There are two choices you do not need to use.',
  gapped: 'Read the text below. Match choices (A-H) to the gaps. There are two choices you do not need to use.',
  cloze: 'Read the text below. For each gap choose the correct answer (A, B, C or D).',
};

function Opts({ list, two }: { list: string[]; two?: boolean }) {
  return <ul className={`np-opts ${two ? 'np-opts--2' : ''}`}>{list.map((o, i) => <li key={i}><b>{LETTERS[i]}</b><span>{o}</span></li>)}</ul>;
}

// Клітинка, куди вписати літеру
const Box = () => <i className="np-box" aria-hidden="true" />;

export default function MockPrint({ v }: { v: MockVariant }) {
  const t = useT();
  const [key, setKey] = useState(true);
  let n = 0;
  const starts = v.tasks.map((x) => { const s = n; n += x.items.length; return s; });
  const total = n;
  const ord = (ti: number, qi: number, len: number) => mockOrder(`${v.id}.${ti}.${qi}`, len);
  const letter = (ti: number, qi: number) => {
    const x = v.tasks[ti];
    const a = x.items[qi].answer;
    return LETTERS[x.kind === 'cloze' ? ord(ti, qi, x.items[qi].options.length).indexOf(a) : a];
  };
  const gaps = (text: string, s: number, letters = false) => text.split('\n\n').map((p, i) => <p key={i}>{p.split(/\{(\d+)\}/).map((part, k) => k % 2 ? <span key={k} className="np-gap">({s + Number(part) + 1}) {letters ? <Box /> : '________'}</span> : part)}</p>);
  return (
    <div className={`np ${key ? '' : 'is-nokey'}`}>
      <div className="np-bar">
        <p>{t({ uk: 'Щоб зберегти PDF, натисни «Друк» і обери «Зберегти як PDF». На iPhone: «Поділитися», потім «Зберегти у Файли».', ru: 'Чтобы сохранить PDF, нажми «Печать» и выбери «Сохранить как PDF». На iPhone: «Поделиться», затем «Сохранить в Файлы».', en: 'To save a PDF, press Print and choose “Save as PDF”. On iPhone: Share, then Save to Files.' })}</p>
        <label><input type="checkbox" checked={key} onChange={(e) => setKey(e.target.checked)} /> {t({ uk: 'З відповідями', ru: 'С ответами', en: 'With answers' })}</label>
        <button type="button" className="mu-btn mu-btn--lime" onClick={() => window.print()}>{t({ uk: 'Друк або PDF', ru: 'Печать или PDF', en: 'Print or PDF' })}</button>
        <Link href={`/nmt/mock/${v.id}`} className="mu-btn">{t({ uk: 'Пройти онлайн', ru: 'Пройти онлайн', en: 'Take it online' })}</Link>
      </div>
      <header className="np-head"><h1>{t({ uk: `Пробний НМТ з англійської, варіант ${v.id}`, ru: `Пробный НМТ по английскому, вариант ${v.id}`, en: `Mock NMT English, test ${v.id}` })}</h1><b>murly.com.ua</b></header>
      <div className="np-line"><span>{t({ uk: 'Ім’я', ru: 'Имя', en: 'Name' })}</span><span>{t({ uk: 'Дата', ru: 'Дата', en: 'Date' })}</span><span>{t({ uk: 'Бали', ru: 'Баллы', en: 'Score' })} ____ / {total}</span></div>
      {v.tasks.map((x, ti) => {
        const s = starts[ti];
        return (
          <section key={ti} className={`np-t np-t--${x.kind === 'ads' ? 'cards' : x.kind}`}>
            <h2>Task {ti + 1} ({s + 1}-{s + x.items.length})</h2>
            <p className="np-instr">{INSTR[x.kind]}</p>
            {x.kind === 'ads' && <><p><b>{x.stem}</b></p><Opts list={x.options} two />{[[0, 2], [2, x.items.length]].map(([from, to]) => <div key={from}>{from > 0 && <div className="np-again"><p><b>{x.stem}</b></p><Opts list={x.options} two /></div>}<div className="np-posters">{x.items.slice(from, to).map((it, k) => <div key={k} className="np-poster"><b className="np-num">{s + from + k + 1}<Box /></b><Poster p={it.poster} /></div>)}</div></div>)}</>}
            {x.kind === 'reading' && <><h3>{x.title}</h3><div className="np-text">{x.paragraphs.map((p, i) => <p key={i}><b>{i + 1}.</b> {p}</p>)}</div>{x.items.map((it, qi) => <div key={qi} className="np-q"><p className="np-num"><span>{s + qi + 1}. {it.q}</span><Box /></p><Opts list={it.options} /></div>)}</>}
            {x.kind === 'people' && <><h3>{x.title}</h3><p><b>{x.stem}</b></p><Opts list={x.options} two />{x.items.map((it, qi) => <div key={qi} className="np-q"><p className="np-num"><span>{s + qi + 1}. {it.name}</span><Box /></p>{it.text}</div>)}</>}
            {x.kind === 'gapped' && <><h3>{x.title}</h3><div className="np-text">{gaps(x.text, s, true)}</div><Opts list={x.options} /></>}
            {x.kind === 'cloze' && <><h3>{x.title}</h3><div className="np-text">{gaps(x.text, s)}</div>{x.items.map((it, qi) => <div key={qi} className="np-q np-cz"><b className="np-num">{s + qi + 1}<Box /></b><ul className="np-opts">{ord(ti, qi, it.options.length).map((o, i) => <li key={o}><b>{LETTERS[i]}</b><span>{it.options[o]}</span></li>)}</ul></div>)}</>}
          </section>
        );
      })}
      <section className="np-blank">
      <h2>{t({ uk: 'Бланк відповідей', ru: 'Бланк ответов', en: 'Answer sheet' })}</h2>
      <p className="np-instr">{t({ uk: 'Перенеси сюди відповіді: постав хрестик під потрібною літерою.', ru: 'Перенеси сюда ответы: поставь крестик под нужной буквой.', en: 'Copy your answers here: put a cross under the right letter.' })}</p>
      <div className="np-sheets">
        {v.tasks.map((x, ti) => {
          const cols = x.kind === 'reading' || x.kind === 'cloze' ? 4 : 8;
          return <table key={ti} className="np-sheet"><tbody><tr><th />{Array.from({ length: cols }, (_, i) => <th key={i}>{LETTERS[i]}</th>)}</tr>{x.items.map((_, qi) => <tr key={qi}><th>{starts[ti] + qi + 1}</th>{Array.from({ length: cols }, (_, i) => <td key={i} />)}</tr>)}</tbody></table>;
        })}
      </div>
      </section>
      <section className="np-key">
        <h2>{t({ uk: 'Відповіді й пояснення', ru: 'Ответы и объяснения', en: 'Answers and explanations' })}</h2>
        <ul>{v.tasks.flatMap((x, ti) => x.items.map((it, qi) => <li key={`${ti}.${qi}`}><b>{starts[ti] + qi + 1}. {letter(ti, qi)}</b> {it.why}</li>))}</ul>
      </section>
      <p className="np-foot">{t({ uk: `Цей тест онлайн, з підказками й таймером: murly.com.ua/nmt/mock/${v.id}`, ru: `Этот тест онлайн, с подсказками и таймером: murly.com.ua/nmt/mock/${v.id}`, en: `This test online, with hints and a timer: murly.com.ua/nmt/mock/${v.id}` })}</p>
    </div>
  );
}
