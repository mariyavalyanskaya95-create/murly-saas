// Повна (десктопна) версія сайту на телефоні: ширина сторінки 1280. Скрипт ставимо на початку body, щоб не блимало.
export const FULL_SITE_KEY = 'murly:full';
export const FULL_SITE_SCRIPT = `try{if(localStorage.getItem('${FULL_SITE_KEY}')==='1'){var m=document.querySelector('meta[name=viewport]');if(m)m.setAttribute('content','width=1280');document.documentElement.classList.add('mu-full')}}catch(e){}`;
