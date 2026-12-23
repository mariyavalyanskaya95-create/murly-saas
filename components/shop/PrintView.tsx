// Рендер документа для друку (A4). Кнопка друку збереже його як PDF у будь-якому браузері.
import { sideOf } from '@/lib/printables/types';
import type React from 'react';
import type { Block, L2, PrintDoc } from '@/lib/printables/types';
import PrintButton from './PrintButton';
import { PRODUCTS } from '@/lib/shop';

// «Що далі» в кінці кожного матеріалу: 3 схожі матеріали з магазину
const RELATED: Record<string, string[]> = {
  'nmt-checklist': ['words-100', 'nmt-phrases', 'grammar-a1b1'], 'words-100': ['nmt-phrases', 'verbs-30', 'nmt-checklist'],
  'verbs-30': ['tenses', 'grammar-easy', 'words-100'], 'grammar-a1b1': ['tenses', 'phrasal-60', 'writing'],
  tenses: ['grammar-a1b1', 'verbs-30', 'grammar-easy'], 'phrasal-60': ['idioms-50', 'slang', 'nmt-phrases'],
  writing: ['nmt-phrases', 'grammar-a1b1', 'idioms-50'], 'kids-pack': ['grammar-easy', 'verbs-30', 'idioms-50'],
  'idioms-50': ['slang', 'phrasal-60', 'writing'], slang: ['idioms-50', 'phrasal-60', 'nmt-phrases'],
  'nmt-phrasal': ['nmt-phrases', 'words-100', 'phrasal-60'],
  'do-make': ['grammar-easy', 'idioms-50', 'nmt-phrases'],
  'nmt-phrases': ['words-100', 'nmt-checklist', 'writing'], 'grammar-easy': ['tenses', 'grammar-a1b1', 'verbs-30'],
  'speaking-club': ['first-lesson', 'xmas-pack', 'kids-pack'], 'xmas-pack': ['speaking-club', 'kids-pack', 'first-lesson'], 'first-lesson': ['speaking-club', 'kids-pack', 'grammar-easy'],
};
const NMT = ['nmt-checklist', 'words-100', 'verbs-30', 'grammar-a1b1', 'tenses', 'phrasal-60', 'writing', 'nmt-phrases', 'nmt-phrasal'];

export default function PrintView({ doc, lang, base, qr, play }: { doc: PrintDoc; lang: 'uk' | 'ru'; base?: string; qr?: { svg: string; url: string }; play?: { svg: string; url: string; label: string } }) {
  const s = (x: L2 | string) => (typeof x === 'string' ? x : x[lang] || x.uk);
  const answers = doc.blocks.filter((b): b is Extract<Block, { answers: unknown }> => 'answers' in b);
  // без порожніх сторінок: два розриви поспіль і розрив у самому кінці прибираємо
  const body = doc.blocks.filter((b) => !('answers' in b)).filter((b, i, a) => !('pagebreak' in b) || (i < a.length - 1 && !('pagebreak' in a[i + 1])));
  const render = (b: Block, i: number, head?: React.ReactNode): React.ReactNode => {
    const keep = (node: React.ReactNode, k: string | number = i) => (head ? <div key={k} className="pv-keep">{head}{node}</div> : node);
    if ('pagebreak' in b) return <div key={i} className="pv-break" />;
    if ('h' in b) return <h2 key={i}>{s(b.h)}</h2>;
    if ('p' in b) return keep(<p key={i}>{s(b.p)}</p>);
    if ('tip' in b) return keep(<div key={i} className="pv-tip">{s(b.tip)}</div>);
    if ('list' in b) return keep(<ul key={i}>{b.list.map((x, k) => <li key={k}>{s(x)}</li>)}</ul>);
    if ('check' in b) return keep(<ul key={i} className={`pv-check${b.check.length > 12 ? ' pv-check--cols' : ''}`}>{b.check.map((x, k) => <li key={k}><span className="pv-box" />{s(x)}</li>)}</ul>);
    if ('lines' in b) return keep(<div key={i} className="pv-lines">{Array.from({ length: b.lines }, (_, k) => <div key={k} />)}</div>);
    if ('table' in b) {
      // довгі таблиці ділимо на частини по 20 рядків: частина не розривається між сторінками, тож не буде «хвостів» з 2 рядків
      // частини рахуємо за висотою рядків: довгі клітинки займають кілька рядків тексту
      const rows = b.table.rows; const cols = Math.max(1, b.table.head.length);
      const cost = rows.map((r) => Math.max(1, ...r.map((c) => Math.ceil(s(c).length / (88 / cols)))));
      const total = cost.reduce((a, x) => a + x, 0); const CAP = 26;
      const cnt = total <= CAP + 4 ? 1 : Math.ceil(total / CAP); const target = total / cnt;
      const parts: typeof rows[] = [[]]; let acc = 0;
      rows.forEach((r, k) => { if (acc + cost[k] > target + 0.5 && parts[parts.length - 1].length && parts.length < cnt) { parts.push([]); acc = 0; } parts[parts.length - 1].push(r); acc += cost[k]; });
      return (
        <div key={i} className="pv-tblwrap">
          {parts.map((part, pi) => {
            const t = <table key={pi} className="pv-table pv-table--keep"><thead><tr>{b.table.head.map((h, k) => <th key={k}>{s(h)}</th>)}</tr></thead>
              <tbody>{part.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{s(c)}</td>)}</tr>)}</tbody></table>;
            return pi === 0 && head ? <div key={pi} className="pv-keep">{head}{t}</div> : t;
          })}
        </div>
      );
    }
    if ('cards' in b) return keep(
      <div key={i}><p className="pv-fold">{lang === 'ru' ? 'Вырежь карточку вместе с соседней клеткой и согни посередине: ответ окажется на обороте.' : 'Виріж картку разом із сусідньою клітинкою і зігни посередині: відповідь буде на звороті.'}</p><div className="pv-cards">{b.cards.map((c, k) => <div key={k} className="pv-card"><b>{c.front}</b><span>{s(c.back)}</span></div>)}</div></div>
    );
    if ('tasks' in b) return keep(
      <div key={i} className="pv-tasks"><h3>{s(b.tasks.title)}</h3><ol>{b.tasks.items.map((x, k) => <li key={k}>{sideOf(x, lang).replace(/^\s*\d+[.)]\s+/, '')}</li>)}</ol></div>
    );
    return null;
  };
  return (
    <div className="pv">
      <div className="pv-bar no-print">
        <span>{lang === 'ru' ? 'Нажми «Печать», в окне печати можно выбрать «Сохранить как PDF».' : 'Натисни «Друк», у вікні друку можна обрати «Зберегти як PDF».'}</span>
        {base && (
          <span className="pv-lang">
            <a href={`${base}uk`} className={lang === 'uk' ? 'on' : ''}>УКР</a>
            <a href={`${base}ru`} className={lang === 'ru' ? 'on' : ''}>РУС</a>
          </span>
        )}
        <PrintButton label={lang === 'ru' ? 'Печать или PDF' : 'Друк або PDF'} />
      </div>
      <article className="pv-page">
        <header className="pv-head"><span className="pv-logo">Murly</span>{doc.level && <span className="pv-level">{doc.level}</span>}</header>
        <h1>{doc.title[lang]}</h1>
        {doc.subtitle && <p className="pv-sub">{doc.subtitle[lang]}</p>}
        {(qr || play) && (
          <div className="pv-qrs">
            {qr && (
              <a className="pv-qr" href={qr.url} target="_blank" rel="noopener">
                <span className="pv-qr__code" dangerouslySetInnerHTML={{ __html: qr.svg }} />
                <span className="pv-qr__text">
                  <b>{lang === 'ru' ? 'Тренируйся онлайн' : 'Тренуйся онлайн'}</b>
                  {lang === 'ru' ? 'Наведи камеру телефона: все задания с проверкой, твои ответы сохраняются, можно вернуться в любой момент.' : 'Наведи камеру телефону: усі завдання з перевіркою, твої відповіді зберігаються, можна повернутися будь-коли.'}
                </span>
              </a>
            )}
            {play && (
              <a className="pv-qr" href={play.url} target="_blank" rel="noopener">
                <span className="pv-qr__code" dangerouslySetInnerHTML={{ __html: play.svg }} />
                <span className="pv-qr__text">
                  <b>{lang === 'ru' ? 'Играй и повторяй' : 'Грай і повторюй'}</b>
                  {play.label}
                </span>
              </a>
            )}
          </div>
        )}
        {body.map((b, i) => {
          // заголовок ніколи не лишається сам унизу сторінки: друкуємо його разом з наступним блоком
          if ('h' in b && body[i + 1] && !('h' in body[i + 1]) && !('pagebreak' in body[i + 1])) return null;
          // заголовок + короткий вступ + таблиця: теж разом, щоб тема не починалася внизу сторінки
          const nx = body[i + 1];
          if ('p' in b && nx && 'table' in nx && body[i - 1] && 'h' in body[i - 1]) return null;
          const p1 = body[i - 1]; const h1 = body[i - 2];
          if ('table' in b && p1 && 'p' in p1 && h1 && 'h' in h1) return render(b, i, <><h2>{s(h1.h)}</h2><p>{s(p1.p)}</p></>);
          const prev = body[i - 1];
          if (prev && 'h' in prev && !('h' in b) && !('pagebreak' in b)) return render(b, i, <h2>{s(prev.h)}</h2>);
          return render(b, i);
        })}
        {answers.length > 0 && <div className="pv-break" />}
        {answers.map((a, i) => (
          <div key={`a${i}`} className="pv-answers"><h3>{s(a.answers.title)}</h3><ul className="pv-keys">{a.answers.items.map((x, k) => <li key={k}>{s(x)}</li>)}</ul></div>
        ))}
        {(() => {
          const own = PRODUCTS.find((p) => !p.bundle && p.docs.includes(doc.id));
          const rel = (own && RELATED[own.id] || []).map((id) => PRODUCTS.find((p) => p.id === id)).filter((p): p is (typeof PRODUCTS)[number] => !!p);
          if (!rel.length) return null;
          const all = own && NMT.includes(own.id) ? PRODUCTS.find((p) => p.id === 'nmt-all') : undefined;
          return (
            <section className="pv-next">
              <h3>{lang === 'ru' ? 'Что дальше' : 'Що далі'}</h3>
              <div className="pv-next__list">
                {rel.map((p) => (
                  <div key={p.id} className="pv-next__item">
                    <b>{p.name[lang]}</b>
                    <span>{p.text[lang]}</span>
                    <small>{p.price} ₴ · murly.com.ua/shop/{p.id}</small>
                  </div>
                ))}
              </div>
              {all && <p className="pv-next__all">{lang === 'ru' ? `Всё для НМТ одним пакетом: ${all.price} ₴ вместо ${all.old} ₴ · murly.com.ua/shop/nmt-all` : `Усе для НМТ одним пакетом: ${all.price} ₴ замість ${all.old} ₴ · murly.com.ua/shop/nmt-all`}</p>}
              <p className="pv-next__free">{lang === 'ru' ? 'Бесплатно на murly.com.ua: тест на уровень, тренажёры грамматики, песни с разбором и пробные НМТ.' : 'Безкоштовно на murly.com.ua: тест на рівень, тренажери граматики, пісні з розбором і пробні НМТ.'}</p>
            </section>
          );
        })()}
        <footer className="pv-foot">murly.com.ua</footer>
      </article>
    </div>
  );
}
