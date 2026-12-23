'use client';
// Відео без звуку: вантажиться і грає, лише коли його видно. Хто вимкнув анімацію або береже трафік, запускає сам.
import { useEffect, useRef } from 'react';

export default function PromoVideo({ id, label }: { id: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    const save = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || save || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let byUser = false;
    const stop = () => { if (v.dataset.auto !== '1') byUser = true; };
    v.addEventListener('pause', stop);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !byUser) v.play().catch(() => {});
      else if (!e.isIntersecting && !v.paused) { v.dataset.auto = '1'; v.pause(); setTimeout(() => { v.dataset.auto = ''; }, 50); }
    }, { threshold: 0.5 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener('pause', stop); };
  }, []);
  return <video ref={ref} className="nb-video" src={`/video/${id}.mp4`} poster={`/video/${id}.webp`} width={540} height={960} muted loop playsInline controls preload="none" aria-label={label} />;
}
