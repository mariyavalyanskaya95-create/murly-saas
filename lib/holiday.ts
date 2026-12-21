// Святковий період на сайті: з 1 грудня до 7 січня
export const isHoliday = (d = new Date()) => { const m = d.getMonth() + 1; return m === 12 || (m === 1 && d.getDate() <= 7); };
