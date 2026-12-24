'use client';
// Покупка для аналітики і реклами: рахуємо один раз, коли покупець бачить свої матеріали (і після банки, і з листа)
import { useEffect } from 'react';
import { track } from '@/lib/track';

export default function PaidTrack({ code, product, amount }: { code: string; product: string; amount: number }) {
  useEffect(() => {
    const key = `murly:paid:${code}`;
    try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch { /* */ }
    track('purchase', { transaction_id: code, item_id: product, value: amount, currency: 'UAH' });
  }, [code, product, amount]);
  return null;
}
