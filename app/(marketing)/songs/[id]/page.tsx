// Сторінка пісні: кліп, повний сенс, вирази, вправи.
import type { Metadata } from 'next';
import { fitMeta } from '@/lib/seo-text';
import Link from 'next/link';
import { artistCyr } from '@/lib/artist-names';
import { notFound } from 'next/navigation';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { tr, getLang } from '@/lib/i18n-server';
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
import { MEANING_E } from '@/lib/songs-extra8';
import { MEANING_RETRO } from '@/lib/songs-retro';
import { MEANING_RETRO2 } from '@/lib/songs-retro2';
import { isRetroSong } from '@/lib/songs-retro-ids';
import ShopPromo, { promoFor } from '@/components/shop/ShopPromo';
import Faq from '@/components/Faq';
import PdSongView, { pdSongMetadata } from '@/components/songs/PdSongView';
import PdListView, { pdListMetadata } from '@/components/songs/PdListView';
import { PD_SONGS, pdById } from '@/lib/songs-pd';
import { VerbLinks, LinkChips } from '@/components/seo/LinkChips';

// старі пісні з повним текстом (public domain) і їх список /songs/lyrics живуть у тому ж маршруті
export function generateStaticParams() { return [...SONGS.map((s) => ({ id: s.id })), { id: 'lyrics' }, ...PD_SONGS.map((s) => ({ id: s.id }))]; }

function rawMetadata({ params }: { params: { id: string } }): Metadata {
  const s = songById(params.id); const t = tr();
  if (!s) return {};
  return {
    // так шукають: «льюис капальди someone you loved», «одри нуна golden»: імʼя кирилицею першим
    // довгі імена (Ідіна Мензел, Крижане серце) раніше обрізали «переклад»: беремо перший варіант, що вміщується
    title: (() => {
      const lang = getLang();
      if (lang === 'en') return `${s.title} by ${s.artist}: meaning and phrases explained | Murly`;
      const a = artistCyr(s.artist, lang === 'ru' ? 'ru' : 'uk'); const q = `«${s.title}»`;
      const tr1 = lang === 'ru' ? 'перевод и смысл песни' : 'переклад і зміст пісні';
      const tr2 = lang === 'ru' ? 'перевод песни' : 'переклад пісні';
      const opts = [`${a} ${q}: ${tr1} | Murly`, `${a} ${q}: ${tr1}`, `${a} ${q}: ${tr2}`, `${a.split(',')[0]} ${q}: ${tr2}`];
      return { absolute: opts.find((x) => x.length <= 62) || opts[3] };
    })(),
    // коротко й по суті: Google показує ~155 символів, тож перше речення «про що пісня» і 3 фрази
    description: (() => {
      const first = (t(s.about).match(/^[^.!?]+[.!?]/) || [t(s.about)])[0].trim();
      const ph = s.phrases.slice(0, 3).map((p) => p.en).join(', ');
      const hit = isRetroSong(s) ? ` ${t({ uk: `Хіт ${s.year} року.`, ru: `Хит ${s.year} года.`, en: `A ${s.year} hit.` })}` : '';
      return `${s.artist}, «${s.title}».${hit} ${t({ uk: `Про що пісня:`, ru: `О чём песня:`, en: `What it is about:` })} ${first} ${t({ uk: 'Переклад фраз:', ru: 'Перевод фраз:', en: 'Phrases explained:' })} ${ph}.`;
    })(),
    alternates: alt(`/songs/${s.id}`),
  };
}

export default async function SongPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  if (params.id === 'lyrics') return <PdListView />;
  if (pdById(params.id)) return <PdSongView params={params} />;
  const s = songById(params.id);
  if (!s) notFound();
  const t = tr();
  const i = SONGS.indexOf(s);
  const next = SONGS[(i + 1) % SONGS.length];
  const L = SONG_LESSONS[s.id];
  const D = SONG_DEEP[s.id];
  const M = MEANING[s.id] ?? MEANING_XMAS[s.id] ?? MEANING_A[s.id] ?? MEANING_B[s.id] ?? MEANING_C[s.id] ?? MEANING_D[s.id] ?? MEANING_E[s.id] ?? MEANING_RETRO[s.id] ?? MEANING_RETRO2[s.id];
  const retro = isRetroSong(s);
  const url = `https://murly.com.ua/songs/${s.id}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'LearningResource', name: `${s.title} (${s.artist}): ${t({ uk: 'англійська по пісні', ru: 'английский по песне', en: 'learn English with the song' })}`, url, inLanguage: ['en', t.lang], educationalLevel: s.level, learningResourceType: ['Lesson', 'Quiz'], isAccessibleForFree: true, teaches: s.phrases.map((p) => p.en).slice(0, 10), about: { '@type': 'MusicRecording', name: s.title, byArtist: { '@type': 'MusicGroup', name: s.artist }, datePublished: String(s.year) }, provider: { '@type': 'Organization', name: 'Murly', url: 'https://murly.com.ua' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Murly', item: 'https://murly.com.ua' },
        { '@type': 'ListItem', position: 2, name: t({ uk: 'Англійська через пісні', ru: 'Английский по песням', en: 'English through songs' }), item: 'https://murly.com.ua/songs' },
        ...(retro ? [{ '@type': 'ListItem', position: 3, name: t({ uk: 'Хіти 80-х і 90-х', ru: 'Хиты 80-х и 90-х', en: '80s and 90s hits' }), item: 'https://murly.com.ua/songs/hits-80s-90s' }] : []),
        { '@type': 'ListItem', position: retro ? 4 : 3, name: `${s.title} (${s.artist})`, item: url },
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
          <p className="sg-head__artist">{s.artist} · {s.year}{retro && <> · <Link href="/songs/hits-80s-90s">{t({ uk: 'Хіти 80-х і 90-х', ru: 'Хиты 80-х и 90-х', en: '80s and 90s hits' })}</Link></>}</p>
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
            <p className="t-muted">{t({ uk: 'Вирази на тему пісні: що означають, коли їх кажуть носії, приклади й лайфхаки. Додавай потрібні у свій словник.', ru: 'Выражения на тему песни: что значат, когда их говорят носители, примеры и лайфхаки. Добавляй нужные в свой словарь.', en: 'Expressions on the song’s theme: meaning, when natives use them, examples and tips. Save the ones you need.' })}</p>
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

          <h2>{t({ uk: 'Питання про пісню', ru: 'Вопросы о песне', en: 'Questions about the song' })}</h2>
          <Faq items={[
            { q: t({ uk: `Про що пісня ${s.title}?`, ru: `О чём песня ${s.title}?`, en: `What is ${s.title} about?` }), a: t(s.about) },
            ...(M ? [{ q: t({ uk: `Який головний сенс пісні ${s.title}?`, ru: `Какой главный смысл песни ${s.title}?`, en: `What is the main message of ${s.title}?` }), a: M.story.map((x) => t(x)).join(' ') }] : []),
            { q: t({ uk: `Які слова й фрази з пісні ${s.title} варто вивчити?`, ru: `Какие слова и фразы из песни ${s.title} стоит выучить?`, en: `Which words and phrases from ${s.title} are worth learning?` }), a: s.phrases.map((p) => `${p.en}: ${t(p.m)}`).join('; ') + '.' },
            { q: t({ uk: 'Для якого рівня англійської підходить пісня?', ru: 'Для какого уровня английского подходит песня?', en: 'What English level is the song for?' }), a: t({ uk: `Рівень ${s.level}. ${s.age === 'teens' ? 'Радимо підліткам і дорослим.' : 'Підходить і дітям, і дорослим.'} Граматика пісні: ${t(s.grammar)}`, ru: `Уровень ${s.level}. ${s.age === 'teens' ? 'Советуем подросткам и взрослым.' : 'Подходит и детям, и взрослым.'} Грамматика песни: ${t(s.grammar)}`, en: `Level ${s.level}. ${s.age === 'teens' ? 'Best for teens and adults.' : 'Good for kids and adults.'} Grammar in the song: ${t(s.grammar)}` }) },
          ]} />

          <p className="sg-next"><Link href={`/songs/${next.id}`} className="mu-btn mu-btn--lime">{t({ uk: 'Наступна пісня', ru: 'Следующая песня', en: 'Next song' })}: {next.title}</Link></p>
        </div>
      </section>
      {(() => {
        const same = SONGS.filter((x) => x.id !== s.id && x.artist === s.artist).slice(0, 8);
        const lvl = s.level.split('-');
        const near = SONGS.filter((x) => x.id !== s.id && x.artist !== s.artist && x.level.split('-').some((y) => lvl.includes(y)));
        const lv = near.length >= 10 ? near : [...near, ...SONGS.filter((x) => x.id !== s.id && x.artist !== s.artist && !near.includes(x))];
        const off = i % Math.max(1, lv.length);
        const like = [...lv.slice(off), ...lv.slice(0, off)].slice(0, 10);
        return (<>
          {same.length > 0 && <LinkChips title={t({ uk: `Ще пісні ${s.artist} з перекладом`, ru: `Ещё песни ${s.artist} с переводом`, en: `More songs by ${s.artist}` })} items={same.map((x) => ({ href: `/songs/${x.id}`, label: x.title }))} />}
          <LinkChips title={t({ uk: 'Ще пісні з перекладом і розбором', ru: 'Ещё песни с переводом и разбором', en: 'More songs explained' })} items={like.map((x) => ({ href: `/songs/${x.id}`, label: `${x.title} · ${x.artist}` }))} more={{ href: '/songs', label: t({ uk: 'Усі пісні', ru: 'Все песни', en: 'All songs' }) }} />
        </>);
      })()}
      <ShopPromo id={promoFor('song')} />
      <SiteFooter />
    </>
  );
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }) {
  const a = [{ params: await props.params }] as const;
  if (a[0].params.id === 'lyrics') return pdListMetadata();
  if (pdById(a[0].params.id)) return pdSongMetadata(a[0].params);
  const s = songById(a[0].params.id);
  return fitMeta(await rawMetadata(...a), { image: s ? `https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg` : undefined });
}
