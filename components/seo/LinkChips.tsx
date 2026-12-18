// Блок перелінковки: заголовок і «таблетки»-посилання. Допомагає Google знаходити нові сторінки.
import Link from 'next/link';
import { VERBS } from '@/lib/irregular-verbs';
import { tr } from '@/lib/i18n-server';

export function LinkChips({ title, items, more }: { title: string; items: { href: string; label: string }[]; more?: { href: string; label: string } }) {
  if (!items.length) return null;
  return (
    <section className="mu-section no-print" style={{ paddingTop: 8 }}>
      <div className="mu-container" style={{ maxWidth: 900 }}>
        <h2 style={{ fontSize: 22, marginBottom: 14 }}>{title}</h2>
        <div className="g-chips" style={{ justifyContent: 'flex-start' }}>
          {items.map((x) => <Link key={x.href} href={x.href} className="g-chip">{x.label}</Link>)}
          {more && <Link href={more.href} className="g-chip is-on">{more.label}</Link>}
        </div>
      </div>
    </section>
  );
}

const hash = (s: string) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

// Неправильні дієслова: 8 найуживаніших завжди + 12 різних на кожній сторінці, щоб посилання отримали всі 200
export function VerbLinks({ seed }: { seed: string }) {
  const t = tr();
  const top = VERBS.filter((v) => v.top).slice(0, 8);
  const rest = VERBS.filter((v) => !v.rare && !top.includes(v));
  const start = hash(seed) % rest.length;
  const pick = Array.from({ length: 12 }, (_, i) => rest[(start + i * 7) % rest.length]);
  const items = [...top, ...pick].filter((v, i, a) => a.indexOf(v) === i).map((v) => ({ href: `/irregular-verbs/${v.base}`, label: `${v.base} · ${v.past} · ${v.pp}` }));
  return <LinkChips title={t({ uk: 'Неправильні дієслова: три форми, переклад і приклади', ru: 'Неправильные глаголы: три формы, перевод и примеры', en: 'Irregular verbs: three forms, translation and examples' })} items={items} more={{ href: '/irregular-verbs', label: t({ uk: 'Уся таблиця', ru: 'Вся таблица', en: 'Full table' }) }} />;
}
