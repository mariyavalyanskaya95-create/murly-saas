import type { Metadata } from 'next';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import HeroTip from '@/components/HeroTip';
import { tr } from '@/lib/i18n-server';
import { SONGS, type Song } from '@/lib/songs';
import { isRetroSong } from '@/lib/songs-retro-ids';

// Хаб «хіти 80-х і 90-х»: окрема сторінка під запити «пісні 80-х англійською», «хіти 90-х переклад».
const RETRO = () => SONGS.filter(isRetroSong).sort((a, b) => a.year - b.year);
const URL = 'https://murly.com.ua/songs/hits-80s-90s';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Хіти 80-х і 90-х англійською: переклад і зміст пісень', ru: 'Хиты 80-х и 90-х на английском: перевод и смысл песен', en: '80s and 90s hits: learn English with classic songs' }),
    description: t({
      uk: 'Ace of Base, Roxette, Oasis, Spice Girls, Michael Jackson та інші хіти 80-х і 90-х: про що пісні, переклад фраз, граматика й уроки англійської для дорослих.',
      ru: 'Ace of Base, Roxette, Oasis, Spice Girls, Michael Jackson и другие хиты 80-х и 90-х: о чём песни, перевод фраз, грамматика и уроки английского для взрослых.',
      en: 'Ace of Base, Roxette, Oasis, Spice Girls, Michael Jackson and more 80s and 90s hits: what the songs mean, phrases, grammar and English lessons for adults.',
    }),
    alternates: alt('/songs/hits-80s-90s'),
  };
}

function Card({ s, t }: { s: Song; t: ReturnType<typeof tr> }) {
  const gram = (t(s.grammar).split(/[:.]/)[0] || '').trim();
  return (
    <Link href={`/songs/${s.id}`} className="sg-card">
      <span className="sg-card__img" style={{ backgroundImage: `url(https://i.ytimg.com/vi/${s.yt}/hqdefault.jpg)` }} />
      <span className="sg-card__body">
        <small>{s.artist} · {s.year}</small>
        <b>{s.title}</b>
        <span className="t-muted" style={{ fontSize: 14 }}>{gram}</span>
        <span className="sg-card__tags"><span className="gr-level">{s.level}</span></span>
      </span>
    </Link>
  );
}

export default function Hits8090() {
  const t = tr();
  const all = RETRO();
  const s80 = all.filter((s) => s.year < 1990);
  const s90 = all.filter((s) => s.year >= 1990);
  const faq = [
    { q: { uk: 'Чи є тут тексти пісень?', ru: 'Есть ли здесь тексты песен?', en: 'Are the lyrics here?' }, a: { uk: 'Ні. Тексти захищені авторським правом, тому ми пояснюємо зміст своїми словами, розбираємо фрази й граматику, а кліп дивимося на офіційному каналі.', ru: 'Нет. Тексты защищены авторским правом, поэтому мы объясняем смысл своими словами, разбираем фразы и грамматику, а клип смотрим на официальном канале.', en: 'No. Lyrics are protected by copyright, so we explain the meaning in our own words, cover phrases and grammar, and link the official video.' } },
    { q: { uk: 'Для якого рівня ці уроки?', ru: 'Для какого уровня эти уроки?', en: 'What level are these lessons?' }, a: { uk: 'Від A2 до B2. Рівень указано на кожній картці. Усі пісні розраховані на підлітків і дорослих.', ru: 'От A2 до B2. Уровень указан на каждой карточке. Все песни рассчитаны на подростков и взрослых.', en: 'From A2 to B2. Each card shows the level. All songs are for teens and adults.' } },
    { q: { uk: 'Як учителю використати пісню на уроці?', ru: 'Как учителю использовать песню на уроке?', en: 'How can a teacher use a song in class?' }, a: { uk: 'У кожній пісні є готовий урок: розминка, лексика, граматика з вправами, аудіювання, питання для розмови, рольова гра і письмове завдання.', ru: 'В каждой песне есть готовый урок: разминка, лексика, грамматика с упражнениями, аудирование, вопросы для разговора, ролевая игра и письменное задание.', en: 'Each song has a ready lesson: warm-up, vocabulary, grammar with exercises, listening, speaking questions, a role-play and a writing task.' } },
  ];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ItemList', name: t({ uk: 'Хіти 80-х і 90-х англійською', ru: 'Хиты 80-х и 90-х на английском', en: '80s and 90s hits in English' }), url: URL, numberOfItems: all.length, itemListElement: all.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://murly.com.ua/songs/${s.id}`, name: `${s.title} (${s.artist}, ${s.year})` })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Murly', item: 'https://murly.com.ua' },
        { '@type': 'ListItem', position: 2, name: t({ uk: 'Англійська через пісні', ru: 'Английский по песням', en: 'English through songs' }), item: 'https://murly.com.ua/songs' },
        { '@type': 'ListItem', position: 3, name: t({ uk: 'Хіти 80-х і 90-х', ru: 'Хиты 80-х и 90-х', en: '80s and 90s hits' }), item: URL },
      ] },
      { '@type': 'FAQPage', mainEntity: faq.map((x) => ({ '@type': 'Question', name: t(x.q), acceptedAnswer: { '@type': 'Answer', text: t(x.a) } })) },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteNav />
      <section className="mu-page-hero" style={{ paddingBottom: 16 }}>
        <div className="mu-container">
          <Link href="/songs" className="t-back">← {t({ uk: 'Усі пісні', ru: 'Все песни', en: 'All songs' })}</Link>
          <h1>{t({ uk: 'Хіти 80-х і 90-х', ru: 'Хиты 80-х и 90-х', en: '80s and 90s hits' })} <em>{t({ uk: 'англійською.', ru: 'на английском.', en: 'in English.' })}</em></h1>
          <HeroTip>{t({ uk: 'Пісні, які знають усі: про що вони насправді, корисні фрази, граматика й готовий урок для дорослих.', ru: 'Песни, которые знают все: о чём они на самом деле, полезные фразы, грамматика и готовый урок для взрослых.', en: 'Songs everybody knows: what they really mean, useful phrases, grammar and a ready lesson for adults.' })}</HeroTip>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container">
          <p style={{ maxWidth: 720 }}>{t({
            uk: 'Англійська через пісні 80-х і 90-х працює для дорослих особливо добре: мелодію ти вже знаєш, тож можна зосередитися на словах. Ми пояснюємо, про що пісня, звідки взялася назва, які вирази варто запам’ятати і яку граматику на ній зручно розібрати.',
            ru: 'Английский по песням 80-х и 90-х особенно хорошо работает для взрослых: мелодию ты уже знаешь, поэтому можно сосредоточиться на словах. Мы объясняем, о чём песня, откуда взялось название, какие выражения стоит запомнить и какую грамматику на ней удобно разобрать.',
            en: 'Learning English with 80s and 90s songs works especially well for adults: you already know the tune, so you can focus on the words. We explain what each song is about, where the title comes from, which phrases to remember and which grammar it is good for.',
          })}</p>
          <h2 style={{ marginTop: 32 }}>{t({ uk: 'Хіти 80-х', ru: 'Хиты 80-х', en: '80s hits' })}</h2>
          <div className="sg-grid">{s80.map((s) => <Card key={s.id} s={s} t={t} />)}</div>
          <h2 style={{ marginTop: 40 }}>{t({ uk: 'Хіти 90-х', ru: 'Хиты 90-х', en: '90s hits' })}</h2>
          <div className="sg-grid">{s90.map((s) => <Card key={s.id} s={s} t={t} />)}</div>
          <h2 style={{ marginTop: 40 }}>{t({ uk: 'Питання', ru: 'Вопросы', en: 'Questions' })}</h2>
          <div className="mu-faq" style={{ margin: 0 }}>
            {faq.map((x, k) => (
              <details key={k}>
                <summary>{t(x.q)}</summary>
                <p>{t(x.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
