'use client';
// Відео без звуку: вантажиться і грає, лише коли його видно. Хто вимкнув анімацію або береже трафік, запускає сам.
// На весь екран нічого не зупиняємо: телефон при цьому вважає, що відео зникло зі сторінки.
import { useEffect, useRef } from 'react';

type V = HTMLVideoElement & { webkitDisplayingFullscreen?: boolean };

export default function PromoVideo({ id, label }: { id: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current as V | null;
    if (!v) return;
    let full = false; let auto = false; let byUser = false; let timer = 0; let tries = 0;
    const isFull = () => full || Boolean(v.webkitDisplayingFullscreen) || document.fullscreenElement === v;
    const play = () => { v.play().catch(() => {}); };
    // відкрили на весь екран: граємо далі, вийшли: теж не лишаємо застиглим
    const enter = () => { full = true; play(); };
    const leave = () => { full = false; setTimeout(play, 250); };
    const change = () => { if (document.fullscreenElement === v) enter(); else if (full) leave(); };
    const onPause = () => { if (!auto && !isFull()) byUser = true; auto = false; };
    const onPlay = () => { byUser = false; };
    // зависло на завантаженні: пробуємо ще раз з того самого місця
    const clear = () => { window.clearTimeout(timer); };
    const wait = () => {
      clear();
      timer = window.setTimeout(() => {
        if (v.readyState >= 3 || v.paused || tries++ >= 3) return;
        const at = v.currentTime;
        v.addEventListener('loadedmetadata', () => { v.currentTime = at; play(); }, { once: true });
        v.load();
      }, 5000);
    };
    v.addEventListener('webkitbeginfullscreen', enter); v.addEventListener('webkitendfullscreen', leave);
    document.addEventListener('fullscreenchange', change);
    v.addEventListener('pause', onPause); v.addEventListener('play', onPlay);
    v.addEventListener('waiting', wait); v.addEventListener('playing', clear);
    const save = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
    let io: IntersectionObserver | undefined;
    if (!save && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      io = new IntersectionObserver(([e]) => {
        if (isFull()) return;
        if (e.isIntersecting && !byUser) play();
        else if (!e.isIntersecting && !v.paused) { auto = true; v.pause(); }
      }, { threshold: 0.35 });
      io.observe(v);
    }
    return () => {
      io?.disconnect(); clear();
      v.removeEventListener('webkitbeginfullscreen', enter); v.removeEventListener('webkitendfullscreen', leave);
      document.removeEventListener('fullscreenchange', change);
      v.removeEventListener('pause', onPause); v.removeEventListener('play', onPlay);
      v.removeEventListener('waiting', wait); v.removeEventListener('playing', clear);
    };
  }, []);
  return <video ref={ref} className="nb-video" src={`/video/${id}.mp4`} poster={`/video/${id}.webp`} width={540} height={960} muted loop playsInline controls preload="metadata" aria-label={label} />;
}
