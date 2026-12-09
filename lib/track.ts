// Кроки воронки для GA4, GTM і Clarity. once: подія лише перший раз на цьому пристрої (first_student, first_homework...)
type W = { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[]; clarity?: (...a: unknown[]) => void };

export function track(name: string, params: Record<string, string | number> = {}, once = false) {
  if (typeof window === 'undefined') return;
  if (once) {
    const key = `murly:ev:${name}`;
    try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch { /* */ }
  }
  try {
    const w = window as unknown as W;
    // GA4 стоїть через GTM, власного gtag на сторінці немає: команди йдуть у dataLayer, тег Google їх читає
    if (!w.gtag) { w.dataLayer = w.dataLayer || []; w.gtag = function gtag() { w.dataLayer!.push(arguments); }; } // eslint-disable-line prefer-rest-params
    w.gtag('event', name, params);
    (w.dataLayer = w.dataLayer || []).push({ event: `murly_${name}`, ...params });
    w.clarity?.('event', name);
  } catch { /* */ }
}
