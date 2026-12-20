// «Читати і слухати»: один вхід замість семи схожих розділів (казки, герої, історії, серіали, страшні історії, мультики, пісні)
import Link from 'next/link';
import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { tr } from '@/lib/i18n-server';
import { alt } from '@/lib/seo';
import type { T } from '@/lib/i18n';

export function generateMetadata(): Metadata {
  const t = tr();
  return {
    title: t({ uk: 'Читати і слухати англійською: казки, історії, серіали, пісні | Murly', ru: 'Читать и слушать на английском: сказки, истории, сериалы, песни | Murly', en: 'Read and listen in English: fairy tales, stories, series, songs | Murly' }),
    description: t({ uk: 'Казки й історії з перекладом слова по натисканню, аудіосеріали, мультики й пісні з розбором фраз. Для дітей і дорослих, A1-B2.', ru: 'Сказки и истории с переводом слова по нажатию, аудиосериалы, мультики и песни с разбором фраз. Для детей и взрослых, A1-B2.', en: 'Fairy tales and stories with tap-to-translate, audio series, cartoons and songs with phrase notes. Kids and adults, A1-B2.' }),
    alternates: alt('/read'),
  };
}

const SECTIONS: { href: string; icon: string; img?: string; title: T; text: T; who: T }[] = [
  { href: '/heroes', icon: 'c-cat-sit', img: '/books/biscuit-1.webp', title: { uk: 'Історії з героями', ru: 'Истории с героями', en: 'Stories with characters' }, text: { uk: 'Кіт Бісквітик, лінивець Мо, бабуся Джиджі та інші. Серії, як у мультику.', ru: 'Кот Бисквитик, ленивец Мо, бабушка Джиджи и другие. Серии, как в мультике.', en: 'Biscuit the cat, Mo the sloth, Granny Gigi and friends. Episodes, like a cartoon.' }, who: { uk: 'Діти, A1-A2', ru: 'Дети, A1-A2', en: 'Kids, A1-A2' } },
  { href: '/books', icon: 'e-book', title: { uk: 'Казки', ru: 'Сказки', en: 'Fairy tales' }, text: { uk: 'Попелюшка, Три поросята, Червона Шапочка. Натиснув слово, бачиш переклад.', ru: 'Золушка, Три поросёнка, Красная Шапочка. Нажал на слово, видишь перевод.', en: 'Cinderella, The Three Little Pigs, Little Red Riding Hood. Tap a word to see it translated.' }, who: { uk: 'Діти, A1-B1', ru: 'Дети, A1-B1', en: 'Kids, A1-B1' } },
  { href: '/stories', icon: 'e-head', title: { uk: 'Історії', ru: 'Истории', en: 'Stories' }, text: { uk: 'Смішні, романтичні й загадкові історії з аудіо і словами для словника.', ru: 'Смешные, романтичные и загадочные истории с аудио и словами для словаря.', en: 'Funny, romantic and mysterious stories with audio and words for your dictionary.' }, who: { uk: 'Підлітки й дорослі, A2-B2', ru: 'Подростки и взрослые, A2-B2', en: 'Teens and adults, A2-B2' } },
  { href: '/series', icon: 'e-mic', title: { uk: 'Аудіосеріали', ru: 'Аудиосериалы', en: 'Audio series' }, text: { uk: 'Історії на кілька серій: слухаєш, читаєш і чекаєш наступну.', ru: 'Истории на несколько серий: слушаешь, читаешь и ждёшь следующую.', en: 'Multi-episode stories: listen, read and wait for the next one.' }, who: { uk: 'A2-B1', ru: 'A2-B1', en: 'A2-B1' } },
  { href: '/scary-stories', icon: 'e-flame', title: { uk: 'Страшні історії', ru: 'Страшные истории', en: 'Scary stories' }, text: { uk: 'Трохи моторошно й дуже захопливо. Для тих, хто любить мурашки.', ru: 'Немного жутко и очень захватывающе. Для тех, кто любит мурашки.', en: 'A little creepy and very gripping. For fans of goosebumps.' }, who: { uk: 'Підлітки, A2-B2', ru: 'Подростки, A2-B2', en: 'Teens, A2-B2' } },
  { href: '/cartoons', icon: 'e-speak', title: { uk: 'Мультики', ru: 'Мультики', en: 'Cartoons' }, text: { uk: 'Peppa Pig, Bluey, Numberblocks: фрази з серій і поради батькам.', ru: 'Peppa Pig, Bluey, Numberblocks: фразы из серий и советы родителям.', en: 'Peppa Pig, Bluey, Numberblocks: phrases from episodes and tips for parents.' }, who: { uk: 'Малюки й діти', ru: 'Малыши и дети', en: 'Little ones and kids' } },
  { href: '/songs', icon: 'e-speak', title: { uk: 'Пісні', ru: 'Песни', en: 'Songs' }, text: { uk: 'Taylor Swift, Katy Perry, The Weeknd: кліп, фрази з перекладом і квіз.', ru: 'Taylor Swift, Katy Perry, The Weeknd: клип, фразы с переводом и квиз.', en: 'Taylor Swift, Katy Perry, The Weeknd: the video, phrases with translation and a quiz.' }, who: { uk: 'Підлітки й дорослі', ru: 'Подростки и взрослые', en: 'Teens and adults' } },
];

export default function ReadPage() {
  const t = tr();
  return (
    <>
      <SiteNav />
      <section className="mu-page-hero" data-stickers="6">
        <div className="mu-container">
          <h1>{t({ uk: 'Читати', ru: 'Читать', en: 'Read' })} <em>{t({ uk: 'і слухати.', ru: 'и слушать.', en: 'and listen.' })}</em></h1>
          <p>{t({ uk: 'Обери, що цікаво. Нові слова можна одразу додати у свій словник.', ru: 'Выбери, что интересно. Новые слова можно сразу добавить в свой словарь.', en: 'Pick what you like. New words go straight into your dictionary.' })}</p>
        </div>
      </section>
      <section className="mu-section" style={{ paddingTop: 0 }}>
        <div className="mu-container rd-grid">
          {SECTIONS.map((s) => (
            <Link key={s.href} href={s.href} className="rd-card">
              <span className="rd-card__pic">
                {s.img
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={s.img} alt="" width={160} height={160} loading="lazy" />
                  : <Icon id={s.icon} />}
              </span>
              <span className="rd-card__body">
                <b>{t(s.title)}</b>
                <span>{t(s.text)}</span>
                <small>{t(s.who)}</small>
              </span>
              <Icon id="e-arrow" className="rd-card__go" />
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
