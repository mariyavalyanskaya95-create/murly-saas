// Карта картинок для Google Картинок: таблиця неправильних дієслів українською й російською
import { SITE_URL } from '@/lib/seo';
import { verbImages } from '@/lib/verb-images';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const pages = [
    { loc: `${SITE_URL}/irregular-verbs`, lang: 'uk' },
    { loc: `${SITE_URL}/irregular-verbs?lang=ru`, lang: 'ru' },
  ];
  const extra = [
    { loc: `${SITE_URL}/grammar-book/beginner/am-is-are`, img: '/img/grammar/am-is-are-tablytsia.webp', title: 'Am, is, are: таблиця-шпаргалка', cap: 'Таблиця am, is, are: дієслово to be в теперішньому часі' },
    { loc: `${SITE_URL}/grammar-book/beginner/am-is-are?lang=ru`, img: '/img/grammar/am-is-are-tablitsa.webp', title: 'Am, is, are: таблица-шпаргалка', cap: 'Таблица am, is, are: глагол to be в настоящем времени' },
  ].map((e) => `<url><loc>${esc(e.loc)}</loc><image:image><image:loc>${esc(SITE_URL + e.img)}</image:loc><image:title>${esc(e.title)}</image:title><image:caption>${esc(e.cap)}</image:caption></image:image></url>`).join('');
  const body = extra + pages.map((p) => `<url><loc>${esc(p.loc)}</loc>${verbImages(p.lang).map((im) => `<image:image><image:loc>${esc(SITE_URL + im.src)}</image:loc><image:title>${esc(im.title)}</image:title><image:caption>${esc(im.alt)}</image:caption></image:image>`).join('')}</url>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${body}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
