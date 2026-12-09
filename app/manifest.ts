import type { MetadataRoute } from 'next';

// Застосунок Murly на телефоні: іконка на екрані «Додому», відкривається без рядка браузера
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/dashboard',
    name: 'Murly',
    short_name: 'Murly',
    description: 'Англійська з учителем: уроки, домашка, слова й ігри',
    start_url: '/dashboard',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#EEF0FA',
    theme_color: '#AFC3F0',
    lang: 'uk',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Мій кабінет', url: '/dashboard', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Розклад', url: '/teacher/schedule', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Учні', url: '/teacher/students', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
    ],
  };
}
