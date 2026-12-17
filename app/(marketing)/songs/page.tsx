import type { Metadata } from 'next';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import HeroTip from '@/components/HeroTip';
import { tr } from '@/lib/i18n-server';
import { SONGS } from '@/lib/songs';
import SongSearch from '@/components/songs/SongSearch';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Англійська через пісні: Taylor Swift, The Weeknd та інші', ru: 'Английский по песням: Taylor Swift, The Weeknd и другие', en: 'Learn English with songs: Taylor Swift, The Weeknd and more' }),
    description: t({ uk: 'Англійська через пісні з офіційними кліпами: про що пісня, корисні вирази з озвучкою, граматика, міні-квіз і питання для розмови. Безкоштовно.', ru: 'Английский по песням с официальными клипами: о чём песня, полезные выражения с озвучкой, грамматика, мини-квиз и вопросы для разговора. Бесплатно.', en: 'Learn English with official music videos: what the song is about, useful phrases with audio, grammar, a mini quiz and questions to discuss. Free.' }),
    alternates: alt('/songs'),
  };
}

export default function SongsPage() {
  const t = tr();
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: t({ uk: 'Англійська через пісні', ru: 'Английский по песням', en: 'Learn English with songs' }), numberOfItems: SONGS.length, itemListElement: SONGS.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://murly.com.ua/songs/${s.id}`, name: `${s.title} (${s.artist})` })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />
      <section className="mu-page-hero" style={{ paddingBottom: 16 }}>
        <div className="mu-container">
          <h1>{t({ uk: 'Англійська', ru: 'Английский', en: 'English' })} <em>{t({ uk: 'через пісні.', ru: 'по песням.', en: 'through songs.' })}</em></h1>
          <HeroTip>{t({ uk: 'Офіційний кліп, вирази з озвучкою, міні-квіз і питання для розмови. Тексти пісень шукай в офіційних джерелах.', ru: 'Официальный клип, выражения с озвучкой, мини-квиз и вопросы для разговора. Тексты песен ищи в официальных источниках.', en: 'Official video, phrases with audio, a mini quiz and questions to discuss. Find the lyrics in official sources.' })}</HeroTip>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container">
          <p style={{ margin: '0 0 16px' }}><Link href="/songs/lyrics" className="mu-btn mu-btn--lime">{t({ uk: 'Різдвяні й дитячі пісні з текстом і перекладом', ru: 'Рождественские и детские песни с текстом и переводом', en: 'Christmas carols and nursery rhymes with lyrics' })}</Link> <Link href="/songs/hits-80s-90s" className="mu-btn mu-btn--blue">{t({ uk: 'Хіти 80-х і 90-х', ru: 'Хиты 80-х и 90-х', en: '80s and 90s hits' })}</Link></p>
          <SongSearch songs={SONGS.map(({ id, artist, title, yt, level, age, year }) => ({ id, artist, title, yt, level, age, year }))} />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
