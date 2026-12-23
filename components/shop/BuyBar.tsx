'use client';
// Кнопка купівлі внизу екрана на телефоні: зникає, коли форма вже видно
import { useEffect, useState } from 'react';
import { track } from '@/lib/track';

export default function BuyBar({ id, price, old, label }: { id: string; price: number; old?: number; label: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    track('view_item', { item_id: id, value: price, currency: 'UAH' });
    const top = document.getElementById('shop-top-cta'); const box = document.getElementById('buy');
    if (!top || !box || !('IntersectionObserver' in window)) return;
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      setShow(!seen.get(top) && !seen.get(box));
    });
    io.observe(top); io.observe(box);
    return () => io.disconnect();
  }, [id, price]);
  if (!show) return null;
  return <div className="buy-bar"><b>{old && <s>{old} ₴</s>} {price} ₴</b><a href="#buy" className="mu-btn mu-btn--lime">{label}</a></div>;
}
