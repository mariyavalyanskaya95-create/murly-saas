// Кроки воронки для GA4, GTM і Clarity. once: подія лише перший раз на цьому пристрої (first_student, first_homework...)
type W = { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[]; clarity?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void };
const FB: Record<string, string> = { view_item: 'ViewContent', begin_checkout: 'InitiateCheckout', purchase: 'Purchase' };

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
    // ті самі кроки для пікселя Meta (його ставить GTM після згоди на cookies): за ними реклама шукає покупців
    const fb = FB[name];
if (fb) {
      // GTM вантажить піксель пізніше за сторінку: чекаємо до 20 с, інакше перегляд набору губиться. Відмова від cookies: не шлемо
      let n = 0;
      const send = () => {
        let no = false; try { no = localStorage.getItem('murly:cookies') === 'no'; } catch { /* */ }
        if (no) return;
        if (!w.fbq) { if (++n < 40) setTimeout(send, 500); return; }
        w.fbq('track', fb, { value: params.value, currency: params.currency, content_ids: params.item_id ? [params.item_id] : undefined, content_type: 'product' }, params.transaction_id ? { eventID: String(params.transaction_id) } : undefined);
      };
      send();
    }
  } catch { /* */ }
}
