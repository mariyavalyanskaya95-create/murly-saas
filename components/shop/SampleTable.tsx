// Частина матеріалу просто на сторінці: можна вивчити й одразу відпрацювати. Працює і для людей, і для пошуку.
import Link from 'next/link';
import { getDoc } from '@/lib/printables';
import { hasSheet } from '@/lib/sheet';
import { hasGames } from '@/lib/practice-doc';
import { tr } from '@/lib/i18n-server';

// продукт: документ і номер таблиці в ньому
const PICK: Record<string, [string, number]> = {
  'nmt-checklist': ['nmt-strategies', 1], 'words-100': ['words-100', 0], 'verbs-30': ['verbs-30-plan', 2], 'grammar-a1b1': ['grammar-a1b1', 0], tenses: ['tenses-cheatsheet', 0],
  'phrasal-60': ['phrasal-verbs-60', 2], 'nmt-phrasal': ['nmt-phrasal', 0], writing: ['writing-templates', 3], 'kids-pack': ['kids-games-print', 0], 'idioms-50': ['idioms-50', 0],
  slang: ['slang-uk', 0], 'nmt-phrases': ['nmt-phrases', 0], 'grammar-easy': ['grammar-easy', 0], 'do-make': ['do-make', 1], 'speaking-club': ['speaking-club-10', 1],
  'xmas-pack': ['xmas-lesson-pack', 1], 'first-lesson': ['first-lesson', 0],
};

export default function SampleTable({ product, lang }: { product: string; lang: 'uk' | 'ru' }) {
  const t = tr();
  const pick = PICK[product];
  const doc = pick && getDoc(pick[0]);
  if (!doc) return null;
  const tables = doc.blocks.flatMap((b) => ('table' in b ? [b.table] : []));
  const x = tables[pick[1]];
  const s = (v: string | { uk: string; ru: string }) => (typeof v === 'string' ? v : v[lang]);
  return (
    <>
      <h2>{t({ uk: 'Вивчи частину просто тут', ru: 'Выучи часть прямо здесь', en: 'Learn a part right here' })}</h2>
      {x && (
        <div className="nb-tbl">
          <table><thead><tr>{x.head.map((h, i) => <th key={i}>{s(h)}</th>)}</tr></thead><tbody>{x.rows.slice(0, 8).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{s(c)}</td>)}</tr>)}</tbody></table>
        </div>
      )}
      <div className="nb-practice">
        {hasSheet(doc) && <Link href={`/sheet/${doc.id}?lang=${lang}`} className="mu-btn">{t({ uk: 'Вправи з перевіркою', ru: 'Упражнения с проверкой', en: 'Exercises with instant checks' })}</Link>}
        {hasGames(doc) && <Link href={`/sheet/${doc.id}/games?lang=${lang}`} className="mu-btn">{t({ uk: 'Ігри на цю тему', ru: 'Игры на эту тему', en: 'Games on this topic' })}</Link>}
      </div>
    </>
  );
}
