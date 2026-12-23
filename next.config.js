/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'web-production-81be0.up.railway.app' },
      { protocol: 'https', hostname: '**.railway.app' },
    ],
  },
  // стилі розділів мають хеш у назві, шрифти не змінюються: кешуємо надовго
  async headers() {
    return [
      { source: '/css/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/fonts/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  // старі адреси з суфіксом -reading (Google їх ще пам'ятає) ведуть на саму сторінку
  async redirects() {
    return [
      { source: '/:sec(stories|practice|lessons)/:slug(.+)-reading', destination: '/:sec/:slug', permanent: true },
      // коротка адреса лендингу НМТ для реклами, біо і сторіс
      { source: '/nmt-nabir', destination: '/shop/nmt-all', permanent: false },
      { source: '/nabir-gramatyka', destination: '/shop/grammar-all', permanent: false },
      { source: '/nabir-rozmovna', destination: '/shop/speak-all', permanent: false },
      { source: '/nabir-vchytelya', destination: '/shop/teacher-all', permanent: false },
      { source: '/listening', destination: '/learn/listening', permanent: true },
      { source: '/grammar/prepositions-of-place', destination: '/grammar/trainer/prepositions-place', permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/api/backend/:path*',
        destination: 'https://web-production-81be0.up.railway.app/:path*',
      },
    ];
  },
};

module.exports = nextConfig;
