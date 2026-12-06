// Сторінка пісні: кліп, повний сенс, вирази, вправи.
import type { Metadata } from 'next';
import { fitMeta } from '@/lib/seo-text';
import Link from 'next/link';
import { artistCyr } from '@/lib/artist-names';
import { notFound } from 'next/navigation';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { tr } from '@/lib/i18n-server';
import { SONGS, songById } from '@/lib/songs';
import { SongChoice, SongDeepList, SongGap, SongPhrases, SongQuiz, SongVideo, SongVocab } from '@/components/songs/SongParts';
import { SONG_DEEP } from '@/lib/songs-deep';
import { SONG_LESSONS } from '@/lib/songs-more';
import { MEANING } from '@/lib/songs-gaga';
import { MEANING_XMAS } from '@/lib/songs-xmas';
import { MEANING_A } from '@/lib/songs-meaning-a';
import { MEANING_B } from '@/lib/songs-meaning-b';
import { MEANING_C } from '@/lib/songs-meaning-c';
import { MEANING_D } from '@/lib/songs-extra7';

export function generateStaticParams() { return SONGS.map((s) => ({ id: s.id })); }

function rawMetadata({ params }: { params: { id: string } }): Metadata {
  const s = songById(params.id); const t = tr();
  if (!s) return {};
  return {
    // так шукають: «льюис капальди someone you loved», «одри нуна golden»: імʼя кирилицею першим
    title: t({ uk: `${artistCyr(s.artist, 'uk')} «${s.title}»: переклад і зміст пісні | Murly`, ru: `${artistCyr(s.artist, 'ru')} «${s.title}»: перевод и смысл песни | Murly`, en: `${s.title} by ${s.artist}: meaning and phrases explained | Murly` }),
    description: `${t({ uk: `Переклад пісні ${s.title} (${artistCyr(s.artist, 'uk')}) українською і її зміст.`, ru: `Перевод песни ${s.title} (${artistCyr(s.artist, 'ru')}) на русский и её смысл.`, en: `${s.title} by ${s.artist}: what the song means.` })} ${t(s.about)} ${t({ uk: 'Фрази з перекладом:', ru: 'Фразы с переводом:', en: 'Phrases explained:' })} ${s.phrases.slice(0, 5).map((p) => p.en).join(', ')}. ${t({ uk: 'Квіз і вправи безкоштовно.', ru: 'Квиз и упражнения бесплатно.', en: 'Free quiz and exercises.' })}`.slice(0, 300),
    alternates: alt(`/songs/${s.id}`),
  };
}

export default function SongPage({ params }: { params: { id: string } }) {
  const s = songById(params.id);
  if (!s) notFound();
  const t = tr();
  const i = SONGS.indexOf(s);
  const next = SONGS[(i + 1) % SONGS.length];
  const L = SONG_LESSONS[s.id];
  const D = SONG_DEEP[s.id];
  const M = MEANING[s.id] ?? MEANING_XMAS[s.id] ?? MEANING_A[s.id] ?? MEANING_B[s.id] ?? MEANING_C[s.id] ?? MEANING_D[s.id];
  const url = `https://murly.com.ua/songs/${s.id}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'LearningResource', name: `${s.title} (${s.artist}): ${t({ uk: 'англійська по пісні', ru: 'английский по песне', en: 'learn English with the song' })}`, url, inLanguage: ['en', t.lang], educationalLevel: s.level, learningResourceType: ['Lesson', 'Quiz'], isAccessibleForFree: true, teaches: s.phrases.map((p) => p.en).slice(0, 10), about: { '@type': 'MusicRecording', name: s.title, byArtist: { '@type': 'MusicGroup', name: s.artist }, datePublished: String(s.year) }, provider: { '@type': 'Organization', name: 'Murly', url: 'https://murly.com.ua' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Murly', item: 'https://murly.com.ua' },
        { '@type': 'ListItem', position: 2, name: t({ uk: 'Англійська через пісні', ru: 'Английский по песням', en: 'English through songs' }), item: 'https://murly.com.ua/songs' },
        { '@type': 'ListItem', position: 3, name: `${s.title} (${s.artist})`, item: url },
      ] },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />
      <section className="mu-page-hero" style={{ paddingBottom: 8 }}>
        <div className="mu-container sg-head">
          <Link href="/songs" className="t-back">← {t({ uk: 'Усі пісні', ru: 'Все песни', en: 'All songs' })}</Link>
          <p className="sg-head__artist">{s.artist} · {s.year}</p>
          <h1>{s.title}</h1>
          <p><span className="gr-level">{s.level}</span> <span className="le-tag">{s.age === 'all' ? t({ uk: 'Для всіх', ru: 'Для всех', en: 'For everyone' }) : t({ uk: 'Підлітки й дорослі', ru: 'Подростки и взрослые', en: 'Teens and adults' })}</span></p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container sg-page">
          <SongVideo yt={s.yt} title={`${s.artist} - ${s.title}`} />
          <p className="t-muted sg-src">{t({ uk: 'Офіційне відео з YouTube-каналу виконавця.', ru: 'Официальное видео с YouTube-канала исполнителя.', en: 'Official video from the artist’s YouTube channel.' })}</p>

          <h2>{t({ uk: 'Про що пісня', ru: 'О чём песня', en: 'What the song is about' })}</h2>
          <p className="sg-about">{t(s.about)}</p>
          {L && <ul className="sg-facts">{L.facts.map((f, k) => <li key={k}>{t(f)}</li>)}</ul>}

          {M && (<>
            <h2>{t({ uk: 'Повний сенс пісні', ru: 'Полный смысл песни', en: 'The full meaning' })}</h2>
            <div className="sg-meaning">{M.story.map((p, k) => <p key={k}>{t(p)}</p>)}</div>
            <h3>{t({ uk: 'Що зашифровано', ru: 'Что зашифровано', en: 'Hidden meanings' })}</h3>
            <dl className="sg-codes">{M.codes.map((c) => (<div key={c.en}><dt>{c.en}</dt><dd>{t(c.m)}</dd></div>))}</dl>
            <p className="t-muted">{t({ uk: 'Пояснення наші, своїми словами. Сам текст пісні шукай в офіційних джерелах.', ru: 'Объяснения наши, своими словами. Сам текст песни ищи в официальных источниках.', en: 'These explanations are ours, in our own words. Find the lyrics in official sources.' })}</p>
          </>)}

          {L && (<>
            <h2>{t({ uk: 'Розминка', ru: 'Разминка', en: 'Warm-up' })}</h2>
            <ol className="sg-talk">{L.warmup.map((q) => <li key={q}>{q}</li>)}</ol>
          </>)}

          {D && <p className="sg-about sg-intro">{t(D.intro)}</p>}

          <h2>{t({ uk: 'Головні вирази пісні', ru: 'Главные выражения песни', en: 'Key phrases' })}</h2>
          <SongPhrases song={s} />

          {L && (<>
            <h2>{t({ uk: 'Словник уроку', ru: 'Словарь урока', en: 'Lesson vocabulary' })}</h2>
            <p className="t-muted">{t({ uk: 'Натискай на слово або приклад, щоб послухати.', ru: 'Нажимай на слово или пример, чтобы послушать.', en: 'Tap a word or example to listen.' })}</p>
            <SongVocab groups={L.vocab} />
          </>)}

          {D && (<>
            <h2>{t({ uk: 'Розбір виразів', ru: 'Разбор выражений', en: 'Phrase deep-dive' })}</h2>
            <p className="t-muted">{t({ uk: 'Вирази на тему пісні: що означають, коли їх кажуть носії, приклади й типові помилки. Додавай потрібні у свій словник.', ru: 'Выражения на тему песни: что значат, когда их говорят носители, примеры и типичные ошибки. Добавляй нужные в свой словарь.', en: 'Expressions on the song’s theme: meaning, when natives use them, examples and common mistakes. Save the ones you need.' })}</p>
            <SongDeepList phrases={D.phrases} />
            <h2>{t({ uk: 'Цікаво знати', ru: 'Интересно знать', en: 'Good to know' })}</h2>
            <ul className="sg-facts">{D.culture.map((c, k) => <li key={k}>{t(c)}</li>)}</ul>
          </>)}

          <h2>{t({ uk: 'Міні-квіз: що означає вираз', ru: 'Мини-квиз: что значит выражение', en: 'Mini quiz: what does it mean' })}</h2>
          <SongQuiz song={s} />

          {L && (<>
            <h2>{t({ uk: 'Слухаємо й дивимось', ru: 'Слушаем и смотрим', en: 'Listen and watch' })}</h2>
            <ol className="sg-talk">{L.listen.map((x, k) => <li key={k}>{t(x)}</li>)}</ol>
            {L.lyricVideo && (<>
              <p className="sg-about">{t({ uk: 'Офіційне відео з текстом пісні від виконавця: слухай і читай.', ru: 'Официальное видео с текстом песни от исполнителя: слушай и читай.', en: 'The official lyric video from the artist: listen and read along.' })}</p>
              <SongVideo yt={L.lyricVideo} title={`${s.title} (lyric video)`} />
            </>)}
          </>)}

          <h2>{t({ uk: 'Граматика', ru: 'Грамматика', en: 'Grammar' })}</h2>
          <p className="sg-about">{L ? t(L.grammar) : t(s.grammar)}</p>
          {L && <SongChoice items={L.grammarEx} />}

          {L && (<>
            <h2>{t({ uk: 'Встав слово', ru: 'Вставь слово', en: 'Fill in the gaps' })}</h2>
            <SongGap items={L.gapfill} words={[...L.gapfill.map((g) => g.a)].sort()} />
          </>)}

          <h2>{t({ uk: 'Поговоримо', ru: 'Поговорим', en: 'Let’s talk' })}</h2>
          <ol className="sg-talk">{(L ? [...s.talk, ...L.speaking] : s.talk).map((q) => <li key={q}>{q}</li>)}</ol>

          {L && (<>
            <h2>{t({ uk: 'Рольова гра', ru: 'Ролевая игра', en: 'Role-play' })}</h2>
            <p className="sg-about">{t(L.roleplay)}</p>
            <h2>{t({ uk: 'Напиши', ru: 'Напиши', en: 'Write' })}</h2>
            <p className="sg-about">{t(L.writing)}</p>
          </>)}

          <p className="sg-next"><Link href={`/songs/${next.id}`} className="mu-btn mu-btn--lime">{t({ uk: 'Наступна пісня', ru: 'Следующая песня', en: 'Next song' })}: {next.title}</Link></p>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}

export async function generateMetadata(...a: Parameters<typeof rawMetadata>) {
  const s = songById(a[0].params.id);
  return fitMeta(await rawMetadata(...a), { image: s ? `https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg` : undefined });
}
