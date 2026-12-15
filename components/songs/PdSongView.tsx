// Сторінка старої пісні (public domain), показується через /songs/[id]: повний текст, переклад кожного рядка, історія, слова, граматика.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fitMeta } from '@/lib/seo-text';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import Faq from '@/components/Faq';
import PdLyrics from '@/components/songs/PdLyrics';
import { tr } from '@/lib/i18n-server';
import { PD_SONGS, pdById } from '@/lib/songs-pd';


export function pdSongMetadata(params: { id: string }): Metadata {
  const s = pdById(params.id); const t = tr();
  if (!s) return {};
  const first = (t(s.about).match(/^[^.!?]+[.!?]/) || [t(s.about)])[0].trim();
  return fitMeta({
    title: t({ uk: `${s.title}: текст і переклад пісні українською | Murly`, ru: `${s.title}: текст и перевод песни на русский | Murly`, en: `${s.title}: lyrics, meaning and vocabulary | Murly` }),
    description: `${first} ${t({ uk: 'Повний текст, переклад кожного рядка, озвучка, старі слова й історія пісні.', ru: 'Полный текст, перевод каждой строки, озвучка, старые слова и история песни.', en: 'Full lyrics, line-by-line notes, audio, old words and the story of the song.' })}`,
    alternates: alt(`/songs/${s.id}`),
  });
}

export default function PdSongView({ params }: { params: { id: string } }) {
  const s = pdById(params.id);
  if (!s) notFound();
  const t = tr();
  const i = PD_SONGS.indexOf(s);
  const next = PD_SONGS[(i + 1) % PD_SONGS.length];
  const url = `https://murly.com.ua/songs/${s.id}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'MusicComposition', name: s.title, lyricist: s.author, dateCreated: s.year, inLanguage: 'en', url },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Murly', item: 'https://murly.com.ua' },
        { '@type': 'ListItem', position: 2, name: t({ uk: 'Пісні з текстом і перекладом', ru: 'Песни с текстом и переводом', en: 'Songs with lyrics' }), item: 'https://murly.com.ua/songs/lyrics' },
        { '@type': 'ListItem', position: 3, name: s.title, item: url },
      ] },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />
      <section className="mu-page-hero" style={{ paddingBottom: 8 }}>
        <div className="mu-container sg-head">
          <Link href="/songs/lyrics" className="t-back">← {t({ uk: 'Усі пісні з текстом', ru: 'Все песни с текстом', en: 'All songs with lyrics' })}</Link>
          <p className="sg-head__artist">{s.author} · {s.year}</p>
          <h1>{s.title}: <em>{t({ uk: 'текст і переклад', ru: 'текст и перевод', en: 'lyrics and meaning' })}</em></h1>
          <p><span className="gr-level">{s.level}</span> <span className="le-tag">{s.group === 'xmas' ? t({ uk: 'Різдво і Новий рік', ru: 'Рождество и Новый год', en: 'Christmas and New Year' }) : t({ uk: 'Для малюків', ru: 'Для малышей', en: 'For little ones' })}</span></p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container sg-page">
          <p className="sg-about">{t(s.about)}</p>

          <h2>{t({ uk: 'Текст пісні з перекладом', ru: 'Текст песни с переводом', en: 'The lyrics' })}</h2>
          <p className="t-muted">{t({ uk: 'Натисни на рядок, щоб послухати. Пісні понад 100 років, текст вільний від авторських прав.', ru: 'Нажми на строку, чтобы послушать. Песне больше 100 лет, текст свободен от авторских прав.', en: 'Tap a line to listen. The song is over 100 years old, so the words are in the public domain.' })}</p>
          <PdLyrics song={s} />

          <h2>{t({ uk: 'Слова з пісні', ru: 'Слова из песни', en: 'Words from the song' })}</h2>
          <dl className="sg-codes">{s.words.map((w) => (<div key={w.en}><dt>{w.en}</dt><dd>{t.lang === 'ru' ? w.ru : t.lang === 'en' ? (w.note ? t(w.note) : w.uk) : w.uk}{w.note && t.lang !== 'en' ? <><br /><span className="t-muted">{t(w.note)}</span></> : null}</dd></div>))}</dl>

          <h2>{t({ uk: 'Історія пісні', ru: 'История песни', en: 'The story of the song' })}</h2>
          <div className="sg-meaning">{s.story.map((p, k) => <p key={k}>{t(p)}</p>)}</div>

          <h2>{t({ uk: 'Граматика', ru: 'Грамматика', en: 'Grammar' })}</h2>
          <p className="sg-about">{t(s.grammar)}</p>

          <h2>{t({ uk: 'Поговоримо', ru: 'Поговорим', en: 'Let’s talk' })}</h2>
          <ol className="sg-talk">{s.talk.map((q) => <li key={q}>{q}</li>)}</ol>

          <h2>{t({ uk: 'Питання про пісню', ru: 'Вопросы о песне', en: 'Questions about the song' })}</h2>
          <Faq items={[
            { q: t({ uk: `Про що пісня ${s.title}?`, ru: `О чём песня ${s.title}?`, en: `What is ${s.title} about?` }), a: t(s.about) },
            { q: t({ uk: `Хто написав ${s.title}?`, ru: `Кто написал ${s.title}?`, en: `Who wrote ${s.title}?` }), a: s.author === 'Traditional' ? t({ uk: `Це народна пісня, точний автор невідомий. Текст відомий з ${s.year} року.`, ru: `Это народная песня, точный автор неизвестен. Текст известен с ${s.year} года.`, en: `It is a traditional song; the exact author is unknown. The words date from ${s.year}.` }) : t({ uk: `Слова написав ${s.author} у ${s.year} році.`, ru: `Слова написал ${s.author} в ${s.year} году.`, en: `The words were written by ${s.author} in ${s.year}.` }) },
            { q: t({ uk: 'Для якого рівня англійської підходить пісня?', ru: 'Для какого уровня английского подходит песня?', en: 'What English level is the song for?' }), a: t({ uk: `Рівень ${s.level}. Переклад під кожним рядком допомагає зрозуміти все.`, ru: `Уровень ${s.level}. Перевод под каждой строкой помогает понять всё.`, en: `Level ${s.level}. The notes under each line help you understand everything.` }) },
          ]} />

          <p className="sg-next"><Link href={`/songs/${next.id}`} className="mu-btn mu-btn--lime">{t({ uk: 'Наступна пісня', ru: 'Следующая песня', en: 'Next song' })}: {next.title}</Link></p>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
