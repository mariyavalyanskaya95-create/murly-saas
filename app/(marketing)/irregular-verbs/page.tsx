import RelatedPosts from '@/components/blog/RelatedPosts';
import Link from 'next/link';
import { alt } from '@/lib/seo';
import SectionTabs from '@/components/SectionTabs';
import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import Stickers from '@/components/Stickers';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import VerbsAlphabet from '@/components/VerbsAlphabet';
import { tr } from '@/lib/i18n-server';
import type { T } from '@/lib/i18n';
import Kit from '@/components/Kit';
import Faq from '@/components/Faq';
import SeoGuide from '@/components/SeoGuide';
import { guideFor } from '@/lib/seo-guides';
import { getLang } from '@/lib/i18n-server';
import { verbImages, verbOgImage } from '@/lib/verb-images';
import { SITE_URL } from '@/lib/seo';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Таблиця неправильних дієслів англійської мови: переклад, транскрипція, PDF', ru: 'Таблица неправильных глаголов английского языка: перевод, транскрипция, PDF', en: 'English irregular verbs table: 3 forms, translation and audio' }),
    description: t({
      uk: 'Таблиця неправильних дієслів англійської мови: 200 дієслів за алфавітом, 3 форми дієслова (V1, V2, V3), переклад українською, транскрипція і вимова кожної форми, ігри та версія для друку в PDF. Безкоштовно.',
      ru: 'Таблица неправильных глаголов английского языка: 200 глаголов по алфавиту, 3 формы глагола (V1, V2, V3), перевод, транскрипция и произношение каждой формы, игры и версия для печати в PDF. Бесплатно.',
      en: 'English irregular verbs from A to Z: all three forms, translation, audio for every form and games. Free, no sign-up.',
    }),
    alternates: alt('/irregular-verbs'),
    openGraph: { images: [{ url: verbOgImage(getLang()), width: 1600, height: 1765, alt: t({ uk: 'Таблиця неправильних дієслів англійської мови з перекладом', ru: 'Таблица неправильных глаголов английского языка с переводом', en: 'English irregular verbs table' }) }] },
  };
}

const GROUPS: { icon: string; mod: string; title: T; text: T }[] = [
  { icon: 'd-bolt', mod: 'mu-card--lime', title: { uk: 'Усі три однакові', ru: 'Все три одинаковые', en: 'All three the same' }, text: { uk: 'cut, put, let, hit, hurt, cost, set, shut. Виняток read: пишеться так само, а в минулому звучить як «ред».', ru: 'cut, put, let, hit, hurt, cost, set, shut. Исключение read: пишется так же, а в прошедшем звучит как «ред».', en: 'cut, put, let, hit, hurt, cost, set, shut. Except read: same spelling, but in the past it sounds like “red”.' } },
  { icon: 'd-spark', mod: 'mu-card--mustard', title: { uk: 'Закінчення -ought / -aught', ru: 'Окончание -ought / -aught', en: 'Ending in -ought / -aught' }, text: { uk: 'buy, bring, think, fight → bought, brought, thought, fought. teach, catch → taught, caught. Друга і третя форми однакові.', ru: 'buy, bring, think, fight → bought, brought, thought, fought. teach, catch → taught, caught. Вторая и третья формы одинаковые.', en: 'buy, bring, think, fight → bought, brought, thought, fought. teach, catch → taught, caught. The second and third forms are the same.' } },
  { icon: 'e-speak', mod: 'mu-card--sky', title: { uk: 'i → a → u' }, text: { uk: 'begin, drink, sing, ring, swim, sink: sing, sang, sung.', ru: 'begin, drink, sing, ring, swim, sink: sing, sang, sung.', en: 'begin, drink, sing, ring, swim, sink: sing, sang, sung.' } },
  { icon: 'e-globe', mod: 'mu-card--ink', title: { uk: '-ew → -own' }, text: { uk: 'blow, grow, know, throw, fly → blew, grew, knew, threw, flew → blown, grown, known, thrown, flown.' } },
];

export default function IrregularVerbsPage() {
  const t = tr();
  return (
    <>
      <SiteNav />
      <SectionTabs group="grammar" active="/irregular-verbs" />
      <section className="mu-page-hero" style={{ paddingBottom: 24 }} data-stickers="4">
        <div className="mu-container">
          <Kit id="st-cat-cool" className="kit-hero" />
          <h1>{t({ uk: 'Таблиця неправильних дієслів', ru: 'Таблица неправильных глаголов', en: 'Irregular verbs table' })} <em>{t({ uk: 'з перекладом.', ru: 'с переводом.', en: 'with translation.' })}</em></h1>
          <p className="va-sub">{t({ uk: 'Усі 200 неправильних дієслів англійської мови: три форми V1, V2, V3, транскрипція, переклад і вимова.', ru: 'Все 200 неправильных глаголов английского языка: три формы V1, V2, V3, транскрипция, перевод и произношение.', en: '200 verbs from A to Z: all three forms, translation and audio for every form.' })}</p>
          <div className="va-print">
            <a href="/irregular-verbs-table.pdf" download className="mu-btn mu-btn--lime">{t({ uk: 'Завантажити PDF', ru: 'Скачать PDF', en: 'Download PDF' })}</a>
            <Link href="/irregular-verbs/poster?pages=3" className="mu-btn">{t({ uk: 'Роздрукувати таблицю / PDF', ru: 'Распечатать таблицу / PDF', en: 'Print the table / PDF' })}</Link>
            <Link href="/irregular-verbs/games" className="mu-btn">{t({ uk: 'Ігри з дієсловами', ru: 'Игры с глаголами', en: 'Verb games' })}</Link>
          </div>
        </div>
      </section>

      <section className="mu-section" style={{ paddingTop: 8 }}>
        <div className="mu-container">
          <VerbsAlphabet />
        </div>
      </section>


      {(() => {
        const lang = getLang();
        const imgs = verbImages(lang);
        const ld = { '@context': 'https://schema.org', '@graph': imgs.map((im) => ({ '@type': 'ImageObject', contentUrl: SITE_URL + im.src, name: im.title, description: im.alt, width: im.w, height: im.h, encodingFormat: 'image/webp', creditText: 'Murly', creator: { '@type': 'Organization', name: 'Murly', url: SITE_URL }, copyrightNotice: 'Murly, murly.com.ua' })) };
        return (
          <section className="mu-section" style={{ paddingTop: 0 }}>
            <div className="mu-container">
              <h2 className="mu-section__title">{t({ uk: 'Таблиця неправильних дієслів', ru: 'Таблица неправильных глаголов', en: 'Irregular verbs table' })} <em>{t({ uk: 'картинками.', ru: 'в картинках.', en: 'as pictures.' })}</em></h2>
              <div className="va-imgs">
                {imgs.map((im) => (
                  <figure key={im.src} className="va-img">
                    <a href={im.src} target="_blank" rel="noopener">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={im.src} alt={im.alt} title={im.title} width={im.w} height={im.h} loading="lazy" decoding="async" />
                    </a>
                    <figcaption>{im.cap}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
          </section>
        );
      })()}
      <div className="mu-scallop" style={{ backgroundColor: 'var(--mu-tomato)' }} />
      <section className="mu-section mu-section--tomato" data-stickers="4">
        <div className="mu-container">
          <div className="mu-section__head">
            {t.lang === 'ru' ? (
              <h2 className="mu-section__title">Учи <em>группами,</em> а не списком.</h2>
            ) : t.lang === 'en' ? (
              <h2 className="mu-section__title">Learn <em>in groups,</em> not as a list.</h2>
            ) : (
              <h2 className="mu-section__title">Вчи <em>групами,</em> а не списком.</h2>
            )}
            <p className="mu-section__lead">{t({ uk: 'Багато дієслів змінюються за одним шаблоном.', ru: 'Многие глаголы меняются по одному шаблону.', en: 'Many verbs follow the same pattern.' })}</p>
          </div>
          <div className="mu-cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {GROUPS.map((g) => (
              <div key={g.title.uk} className={`mu-card ${g.mod}`}>
                <div className="mu-card__icon"><Icon id={g.icon} /></div>
                <h3 className="mu-card__title">{t(g.title)}</h3>
                <p className="mu-card__text">{t(g.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <div className="mu-scallop mu-scallop--up" style={{ backgroundColor: 'var(--mu-tomato)' }} />

      <section className="mu-section">
        <div className="mu-container">
          <div className="mu-cta-box">
            <Icon id="e-trophy" className="mu-ic mu-ic--cta" />
            <h2>{t({ uk: 'Перевір себе', ru: 'Проверь себя', en: 'Test yourself' })} <em>{t({ uk: 'в іграх.', ru: 'в играх.', en: 'with games.' })}</em></h2>
            <p>{t({ uk: 'Квіз, пари, анаграми і картки на всі три форми.', ru: 'Квиз, пары, анаграммы и карточки на все три формы.', en: 'Quiz, pairs, anagrams and flashcards for all three forms.' })}</p>
            <Link href="/irregular-verbs/games" className="mu-btn mu-btn--tomato mu-btn--lg">
              {t({ uk: 'Грати', ru: 'Играть', en: 'Play' })}<span className="mu-btn__arrow mu-btn__arrow--lime"><Icon id="e-arrow" /></span>
            </Link>
          </div>
        </div>
      </section>

      {(() => { const lang = getLang(); const g = guideFor('page:irregular-verbs', lang); return g ? <section className="mu-section" style={{ paddingTop: 0 }}><div className="mu-container" style={{ maxWidth: 820 }}><SeoGuide g={g} lang={lang} faqSchema={false} /></div></section> : null; })()}


      <section className="mu-section">
        <div className="mu-container" style={{ maxWidth: 820 }}>
          <p className="va-intro va-intro--faq">{t({ uk: 'Усі 200 неправильних дієслів англійської мови за алфавітом: три форми (V1, V2, V3), переклад українською і вимова кожної форми. Таблицю можна роздрукувати або зберегти в PDF.', ru: 'Все 200 неправильных глаголов английского языка по алфавиту: три формы (V1, V2, V3), перевод и произношение каждой формы. Таблицу можно распечатать или сохранить в PDF.', en: 'All 200 English irregular verbs from A to Z: three forms (V1, V2, V3), translation and audio for every form. Print the table or save it as a PDF.' })}</p>
          <h2 className="mu-section__title">{t({ uk: 'Часті питання про', ru: 'Частые вопросы о', en: 'FAQ about' })} <em>{t({ uk: 'неправильні дієслова.', ru: 'неправильных глаголах.', en: 'irregular verbs.' })}</em></h2>
          <Faq items={[
            { q: t({ uk: 'Що таке неправильні дієслова в англійській мові?', ru: 'Что такое неправильные глаголы в английском языке?', en: 'What are irregular verbs in English?' }), a: t({ uk: 'Це дієслова, які в минулому часі й третій формі не отримують закінчення -ed. Наприклад, go, went, gone або buy, bought, bought. Їх треба запам’ятати, бо правила тут немає.', ru: 'Это глаголы, которые в прошедшем времени и третьей форме не получают окончание -ed. Например, go, went, gone или buy, bought, bought. Их нужно запомнить, потому что правила здесь нет.', en: 'They are verbs that do not add -ed in the past and the third form, for example go, went, gone or buy, bought, bought. You have to learn them, as there is no rule.' }) },
            { q: t({ uk: 'Що означають три форми дієслова?', ru: 'Что означают три формы глагола?', en: 'What are the three verb forms?' }), a: t({ uk: 'Перша форма (Infinitive) для теперішнього й майбутнього: I go. Друга (Past Simple) для минулого: I went. Третя (Past Participle) для Present Perfect і пасиву: I have gone, it was written.', ru: 'Первая форма (Infinitive) для настоящего и будущего: I go. Вторая (Past Simple) для прошедшего: I went. Третья (Past Participle) для Present Perfect и пассива: I have gone, it was written.', en: 'The first form (infinitive) is for the present and future: I go. The second (past simple) is for the past: I went. The third (past participle) is for the present perfect and the passive: I have gone, it was written.' }) },
            { q: t({ uk: 'Що таке 3 форма дієслова в англійській мові?', ru: 'Что такое 3 форма глагола в английском языке?', en: 'What is the third form of a verb?' }), a: t({ uk: '3 форма дієслова (V3, Past Participle) потрібна для Present Perfect (I have eaten), Past Perfect (I had eaten) і пасиву (It was eaten). У правильних дієсловах вона така сама, як друга: work, worked, worked. У неправильних її треба вивчити: eat, ate, eaten.', ru: '3 форма глагола (V3, Past Participle) нужна для Present Perfect (I have eaten), Past Perfect (I had eaten) и пассива (It was eaten). У правильных глаголов она такая же, как вторая: work, worked, worked. У неправильных её нужно выучить: eat, ate, eaten.', en: 'The third form (V3, past participle) is used in the present perfect (I have eaten), past perfect (I had eaten) and passive (It was eaten). Regular verbs: work, worked, worked. Irregular verbs must be learnt: eat, ate, eaten.' }) },
            { q: t({ uk: 'Які 3 форми дієслів eat, learn, go, be?', ru: 'Какие 3 формы у глаголов eat, learn, go, be?', en: 'What are the 3 forms of eat, learn, go, be?' }), a: t({ uk: 'eat, ate, eaten (їсти); learn, learnt / learned, learnt / learned (вчити); go, went, gone (йти); be, was / were, been (бути). Усі 200 дієслів з перекладом і вимовою є в таблиці вище.', ru: 'eat, ate, eaten (есть); learn, learnt / learned, learnt / learned (учить); go, went, gone (идти); be, was / were, been (быть). Все 200 глаголов с переводом и произношением есть в таблице выше.', en: 'eat, ate, eaten; learn, learnt / learned, learnt / learned; go, went, gone; be, was / were, been. All 200 verbs with translation and audio are in the table above.' }) },
            { q: t({ uk: 'Скільки неправильних дієслів треба знати?', ru: 'Сколько неправильных глаголов нужно знать?', en: 'How many irregular verbs do I need to know?' }), a: t({ uk: 'У таблиці 200 найуживаніших дієслів. Для повсякденної мови вистачає 60–80, для НМТ варто знати основні 130–140 (вони є в іграх), а рідкісні достатньо впізнавати в тексті.', ru: 'В таблице 200 самых употребительных глаголов. Для повседневной речи хватает 60–80, для НМТ стоит знать основные 130–140 (они есть в играх), а редкие достаточно узнавать в тексте.', en: 'The table has the 200 most common verbs. About 60 to 80 cover everyday English; for the NMT, learn the main 130–140 (they are in the games) and just recognise the rare ones.' }) },
            { q: t({ uk: 'Як швидко вивчити неправильні дієслова?', ru: 'Как быстро выучить неправильные глаголы?', en: 'How can I learn irregular verbs fast?' }), a: t({ uk: 'Вчіть групами за схожістю (sing, sang, sung; buy, bought, bought), по 5–7 дієслів на день, вголос і з прикладами. Закріплюйте в іграх: квіз, пари й анаграми на сторінці «Ігри з дієсловами».', ru: 'Учите группами по сходству (sing, sang, sung; buy, bought, bought), по 5–7 глаголов в день, вслух и с примерами. Закрепляйте в играх: квиз, пары и анаграммы на странице «Игры с глаголами».', en: 'Learn them in groups that look alike (sing, sang, sung; buy, bought, bought), 5 to 7 a day, out loud and with examples. Practise with the quiz, pairs and anagrams on the verb games page.' }) },
            { q: t({ uk: 'Чи можна роздрукувати таблицю?', ru: 'Можно ли распечатать таблицу?', en: 'Can I print the table?' }), a: t({ uk: 'Так. Готову таблицю можна одразу завантажити кнопкою «Завантажити PDF» (5 сторінок А4, 200 дієслів з перекладом). Або натисни «Роздрукувати таблицю / PDF»: відкриється версія для друку на А4 з усіма 200 дієсловами або лише з найважливішими. У вікні друку можна обрати «Зберегти як PDF». Є ще безкоштовний плакат PDF.', ru: 'Да. Готовую таблицу можно сразу скачать кнопкой «Скачать PDF» (5 страниц А4, 200 глаголов с переводом). Или нажми «Распечатать таблицу / PDF»: откроется версия для печати на А4 со всеми 200 глаголами или только с самыми важными. В окне печати можно выбрать «Сохранить как PDF». Есть ещё бесплатный плакат PDF.', en: 'Yes. Download the ready PDF with the “Download PDF” button (5 A4 pages, 200 verbs with translation), or tap “Print the table / PDF” to open an A4 print version with all 200 verbs or only the most common ones. Choose “Save as PDF” in the print dialog. There is also a free PDF poster.' }) },
          ]} />
        </div>
      </section>

      <RelatedPosts slugs={['yak-vyvchyty-nepravylni-diyeslova', 'nmt-anglijska-za-3-misyatsi']} />
      <SiteFooter />
      <Stickers />
    </>
  );
}
