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
