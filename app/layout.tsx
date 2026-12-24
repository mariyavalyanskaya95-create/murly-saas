import CookieBar from '@/components/CookieBar';
import SignupPing from '@/components/SignupPing';
import SoftWall from '@/components/SoftWall';
import type { Metadata } from 'next';
import WordPick from '@/components/WordPick';
import LessonDict from '@/components/LessonDict';
import SeasonalDecor from '@/components/SeasonalDecor';
import DoneWithStudent from '@/components/DoneWithStudent';
import SegCss from '@/components/SegCss';
import { FULL_SITE_SCRIPT } from '@/lib/full-site';
import { ClerkProvider } from '@clerk/nextjs';
import { ruRU, ukUA } from '@clerk/localizations';
import LangProvider from '@/components/LangProvider';
import { getLang } from '@/lib/i18n-server';
import { headers } from 'next/headers';
import { alt, PRIVATE_PREFIXES, SITE_URL, SOCIALS } from '@/lib/seo';
import './globals.css';

const META = {
  uk: { title: 'Murly: англійська, яку хочеться вчити', desc: 'Уроки з учителем, домашка-гра, граматика простими словами і 3D-містечко, де все англійською. Кабінети для вчителя й учня.', og: 'Murly: англійська, яку хочеться вчити', locale: 'uk_UA' },
  ru: { title: 'Murly: английский, который хочется учить', desc: 'Уроки с учителем, домашка-игра, грамматика простыми словами и 3D-городок, где всё на английском. Кабинеты для учителя и ученика.', og: 'Murly: английский, который хочется учить', locale: 'ru_UA' },
  en: { title: 'Murly: English you actually want to learn', desc: 'Lessons with a teacher, homework as a game, simple grammar and a 3D town where everything is in English. Dashboards for teachers and students.', og: 'Murly: English you actually want to learn', locale: 'en_US' },
};

export async function generateMetadata(): Promise<Metadata> {
  const m = META[getLang()];
  const path = (await headers()).get('x-path') || '/';
  // '/p/' не повинно ловити /play, /pricing, /practice: порівнюємо цілий сегмент шляху
  const priv = PRIVATE_PREFIXES.some((x) => { const b = x.replace(/\/$/, ''); return path === b || path.startsWith(`${b}/`) || path.startsWith(`${b}?`); });
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.desc,
    icons: { icon: '/favicon.svg', apple: '/icons/apple-touch-icon.png' },
    appleWebApp: { capable: true, title: 'Murly', statusBarStyle: 'default' },
    alternates: priv ? undefined : alt(path),
    robots: priv ? { index: false, follow: false } : undefined,
    verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
    openGraph: { title: m.og, description: m.desc, type: 'website', locale: m.locale, siteName: 'Murly', url: path },
  };
}

// Хто ми для пошуковиків: організація і сайт (з пошуком)
const LD = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'Murly', alternateName: ['Мурлі', 'Мурли', 'Murly English', 'murly.com.ua'], url: SITE_URL, sameAs: SOCIALS.map((x) => x.url), logo: `${SITE_URL}/favicon.svg` },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, name: 'Murly', alternateName: ['Мурлі', 'Мурли', 'murly.com.ua'], url: SITE_URL, inLanguage: ['uk', 'ru', 'en'], publisher: { '@id': `${SITE_URL}/#org` } },
  ],
};
const GA = process.env.NEXT_PUBLIC_GA_ID;

// Clerk: свої підказки в полях і короткі підзаголовки (у ukUA підказки порожні, тому в полях був англійський текст)
const UK = {
  ...ukUA,
  formFieldInputPlaceholder__firstName: "Ім'я",
  formFieldInputPlaceholder__lastName: 'Прізвище',
  formFieldInputPlaceholder__emailAddress: 'Ваша пошта',
  formFieldInputPlaceholder__emailAddress_username: 'Ваша пошта',
  formFieldInputPlaceholder__password: 'Пароль',
  signUp: { ...ukUA.signUp, start: { ...ukUA.signUp?.start, title: 'Створіть акаунт', subtitle: 'Через Google або пошту, за хвилину' }, emailCode: { ...ukUA.signUp?.emailCode, subtitle: 'Ми надіслали код на вашу пошту' } },
  signIn: { ...ukUA.signIn, start: { ...ukUA.signIn?.start, subtitle: 'Через Google або пошту' }, emailCode: { ...ukUA.signIn?.emailCode, subtitle: 'Ми надіслали код на вашу пошту' } },
};
const RU = {
  ...ruRU,
  formFieldInputPlaceholder__firstName: 'Имя',
  formFieldInputPlaceholder__lastName: 'Фамилия',
  formFieldInputPlaceholder__emailAddress: 'Ваша почта',
  formFieldInputPlaceholder__emailAddress_username: 'Ваша почта',
  formFieldInputPlaceholder__password: 'Пароль',
  signUp: { ...ruRU.signUp, start: { ...ruRU.signUp?.start, title: 'Создайте аккаунт', subtitle: 'Через Google или почту, за минуту' }, emailCode: { ...ruRU.signUp?.emailCode, subtitle: 'Мы отправили код на вашу почту' } },
  signIn: { ...ruRU.signIn, start: { ...ruRU.signIn?.start, subtitle: 'Через Google или почту' }, emailCode: { ...ruRU.signIn?.emailCode, subtitle: 'Мы отправили код на вашу почту' } },
};
const EN = {
  formFieldInputPlaceholder__emailAddress: 'Your email',
  signUp: { start: { title: 'Create an account', subtitle: 'With Google or email, in a minute' }, emailCode: { subtitle: 'We sent a code to your email' } },
  signIn: { start: { subtitle: 'With Google or email' }, emailCode: { subtitle: 'We sent a code to your email' } },
};
// Google Tag Manager: усі лічильники (GA4, Meta Pixel тощо) налаштовуються вже в GTM, без змін коду
const GTM = 'GTM-NKKFJ46T';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = getLang();
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      afterSignOutUrl="/"
      localization={lang === 'ru' ? RU : lang === 'en' ? EN : UK}
      appearance={{
        variables: {
          colorPrimary: '#1B2140',
          colorBackground: '#EEF0FA',
          borderRadius: '1rem',
          fontFamily: 'General Sans, system-ui, sans-serif',
        },
      }}
    >
      <html lang={lang} suppressHydrationWarning>
        <head>
          <link rel="preconnect" href="https://images.unsplash.com" />
          {/* шрифти локально: Unbounded для заголовків, General Sans для тексту */}
          <link rel="preload" href="/fonts/unbounded-700.woff2" as="font" type="font/woff2" crossOrigin="" />
          {/* сторінка відкрита вікном на дошці: ховаємо меню й футер */}
          {/* GTM (GA4, Clarity) вантажимо після показу сторінки: через 1,5 с після load або одразу при першій дії. Події до цього чекають у dataLayer */}
          <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem('murly:cookies')==='no')window.fbq=function(){}}catch(e){}(function(w,d,l,i){w[l]=w[l]||[];var done=0;function go(){if(done)return;done=1;w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var j=d.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;d.head.appendChild(j);['scroll','pointerdown','keydown','touchstart'].forEach(function(e){w.removeEventListener(e,go)})};['scroll','pointerdown','keydown','touchstart'].forEach(function(e){w.addEventListener(e,go,{once:true,passive:true})});if(d.readyState==='complete')setTimeout(go,1500);else w.addEventListener('load',function(){setTimeout(go,1500)});})(window,document,'dataLayer','${GTM}');` }} />
          {/* перша UTM-мітка відвідувача (90 днів), щоб знати, звідки прийшов новий вчитель */}
          <script dangerouslySetInnerHTML={{ __html: `try{var q=new URLSearchParams(location.search);if(q.get('utm_source')&&document.cookie.indexOf('murly_src=')<0){var v={s:q.get('utm_source'),m:q.get('utm_medium'),c:q.get('utm_campaign'),x:q.get('utm_content'),p:location.pathname,t:new Date().toISOString().slice(0,10)};document.cookie='murly_src='+encodeURIComponent(JSON.stringify(v))+';path=/;max-age=7776000;samesite=lax'}}catch(e){}` }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
          {GA && <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} />}
          {GA && <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');` }} />}
          {/* Sentry: ловить помилки сайту в браузерах учнів (без персональних даних) */}
          <script dangerouslySetInnerHTML={{ __html: `window.sentryOnLoad=function(){Sentry.init({environment:location.hostname==='murly.com.ua'?'production':'preview',tracesSampleRate:0,sendDefaultPii:false,ignoreErrors:['ResizeObserver loop','Non-Error promise rejection','NotAllowedError','AbortError','Load failed','Failed to fetch'],denyUrls:[/extensions\\//i,/^chrome:\\/\\//i,/^moz-extension:/i]})};` }} />
          <script src="https://js-de.sentry-cdn.com/ab16a8689135769db5b55f83469560fd.min.js" crossOrigin="anonymous" async />
          <script dangerouslySetInnerHTML={{ __html: "try{if(window.self!==window.top)document.documentElement.classList.add('is-embed')}catch(e){document.documentElement.classList.add('is-embed')}" }} />
        </head>
        <body><script dangerouslySetInnerHTML={{ __html: FULL_SITE_SCRIPT }} /><noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript><SegCss /><LangProvider lang={lang}>{children}<WordPick /><LessonDict /><SoftWall /><CookieBar /><SeasonalDecor /><DoneWithStudent /><SignupPing /></LangProvider></body>
      </html>
    </ClerkProvider>
  );
}
