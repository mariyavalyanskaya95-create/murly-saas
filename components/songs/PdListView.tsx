// Список старих пісень (/songs/lyrics через /songs/[id]) з повним текстом і перекладом.
import type { Metadata } from 'next';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import HeroTip from '@/components/HeroTip';
import { tr } from '@/lib/i18n-server';
import { PD_SONGS } from '@/lib/songs-pd';

export function pdListMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Англійські пісні з текстом і перекладом: Jingle Bells, Silent Night, дитячі пісні | Murly', ru: 'Английские песни с текстом и переводом: Jingle Bells, Silent Night, детские песни | Murly', en: 'English songs with lyrics explained: Christmas carols and nursery rhymes | Murly' }),
    description: t({ uk: 'Різдвяні та дитячі англійські пісні: повний текст, переклад кожного рядка, озвучка, старі слова й історія пісні.', ru: 'Рождественские и детские английские песни: полный текст, перевод каждой строки, озвучка, старые слова и история песни.', en: 'Christmas carols and nursery rhymes: full lyrics, line-by-line notes, audio, old words and the story behind each song.' }),
    alternates: alt('/songs/lyrics'),
  };
}

export default function PdListView() {
  const t = tr();
  const groups = [
    { id: 'xmas', name: t({ uk: 'Різдво і Новий рік', ru: 'Рождество и Новый год', en: 'Christmas and New Year' }) },
    { id: 'kids', name: t({ uk: 'Для малюків', ru: 'Для малышей', en: 'For little ones' }) },
  ] as const;
  const card: React.CSSProperties = { display: 'block', border: '2px solid var(--mu-ink)', borderRadius: 16, padding: '14px 16px', background: '#fff', color: 'var(--mu-ink)', textDecoration: 'none' };
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero" style={{ paddingBottom: 16 }}>
        <div className="mu-container">
          <h1>{t({ uk: 'Пісні з текстом', ru: 'Песни с текстом', en: 'Songs with lyrics' })} <em>{t({ uk: 'і перекладом.', ru: 'и переводом.', en: 'explained.' })}</em></h1>
          <HeroTip>{t({ uk: 'Старі улюблені пісні: повний текст, переклад кожного рядка й озвучка. Натискай на рядок і співай разом.', ru: 'Старые любимые песни: полный текст, перевод каждой строки и озвучка. Нажимай на строку и пой вместе.', en: 'Old favourite songs: full lyrics, line-by-line notes and audio. Tap a line and sing along.' })}</HeroTip>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container">
          {groups.map((g) => (
            <div key={g.id} style={{ marginBottom: 28 }}>
              <h2>{g.name}</h2>
              <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
                {PD_SONGS.filter((s) => s.group === g.id).map((s) => (
                  <Link key={s.id} href={`/songs/${s.id}`} style={card}>
                    <b style={{ fontSize: 19 }}>{s.title}</b>
                    <p style={{ margin: '4px 0 0', fontSize: 14, color: '#55606E' }}>{s.author} · {s.year} · {s.level}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <p><Link href="/songs" className="mu-btn">{t({ uk: 'Сучасні пісні з розбором', ru: 'Современные песни с разбором', en: 'Modern songs explained' })}</Link></p>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
