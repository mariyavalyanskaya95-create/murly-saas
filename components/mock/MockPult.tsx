'use client';
// Пульт учителя для пробного НМТ (окреме вікно, як пульт в уроках).
// Іде за завданням, яке зараз відкрите в тесті (той самий localStorage), показує відповідь, переклад, підказку й пояснення.
import { useEffect, useState } from 'react';

export type PultItem = {
  task: number; kind: string; title: string; titleTr: string; label: string;
  q: string; qTr: string; opts: { l: string; text: string; tr: string; ok: boolean }[];
  hint: string; why: string;
};

const CSS = `
body{background:#F4F5FB}
.np{font-family:inherit;color:#1B2140;max-width:560px;margin:0 auto;padding:12px 14px 40px}
.np-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
.np-top b{font-size:17px}
.np-live{font-size:12px;color:#2E7D4F;background:#E3F5EA;border-radius:99px;padding:3px 9px}
.np-live.off{color:#6a6f8a;background:#ECEDF3;cursor:pointer;border:0}
.np-strip{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;margin-bottom:12px}
.np-strip button{border:1px solid #DADDEA;background:#fff;border-radius:8px;padding:3px 0;font:inherit;font-size:12px;cursor:pointer;line-height:1.2}
.np-strip button b{display:block;font-size:14px;color:#534AB7}
.np-strip button.on{background:#534AB7;color:#fff;border-color:#534AB7}
.np-strip button.on b{color:#fff}
.np-card{background:#fff;border-radius:16px;padding:14px;box-shadow:0 1px 0 #E4E6F0}
.np-meta{font-size:13px;color:#5a607a;margin:0 0 4px}
.np-num{font-size:22px;font-weight:800;margin:0 0 6px}
.np-tr{display:block;color:#5a607a;font-size:14px;margin-top:2px}
.np-q{margin:8px 0;font-weight:600}
.np-opts{list-style:none;padding:0;margin:10px 0;display:grid;gap:6px}
.np-opts li{border:1px solid #E4E6F0;border-radius:10px;padding:7px 10px;display:grid;grid-template-columns:24px 1fr;gap:6px}
.np-opts li>b{color:#534AB7}
.np-opts li.ok{background:#E3F5EA;border-color:#7CC49A}
.np-opts li.ok>b{color:#2E7D4F}
.np-opts em{font-style:normal;font-size:12px;font-weight:700;color:#2E7D4F;margin-left:6px}
.np-box{border-radius:12px;padding:9px 11px;margin-top:8px;font-size:14px;line-height:1.45}
.np-box h4{margin:0 0 3px;font-size:13px}
.np-hint{background:#FFF6D6}
.np-why{background:#EEF0FA}
.np-nav{display:flex;gap:8px;margin-top:12px}
.np-nav button{flex:1;border:0;border-radius:99px;padding:10px;font:inherit;font-weight:700;background:#534AB7;color:#fff;cursor:pointer}
.np-nav button:disabled{opacity:.4}
`;

export default function MockPult({ id, items, lang }: { id: string; items: PultItem[]; lang: string }) {
  const ru = lang === 'ru';
  const L = (uk: string, r: string) => (ru ? r : uk);
  const store = `murly-mock-${id}`;
  const [cur, setCur] = useState(0);
  const [follow, setFollow] = useState(true);

  useEffect(() => {
    if (!follow) return;
    const read = () => {
      try { const s = JSON.parse(localStorage.getItem(store) || '{}'); if (typeof s.cur === 'number') setCur(Math.max(0, Math.min(items.length - 1, s.cur))); } catch { /* немає сховища */ }
    };
    read();
    const on = (e: StorageEvent) => { if (e.key === store) read(); };
    window.addEventListener('storage', on);
    const iv = setInterval(read, 1500);
    return () => { window.removeEventListener('storage', on); clearInterval(iv); };
  }, [follow, store, items.length]);

  const pick = (n: number) => { setFollow(false); setCur(Math.max(0, Math.min(items.length - 1, n))); };
  const it = items[cur];
  const right = it.opts.find((o) => o.ok);

  return (
    <div className="np">
      <style>{CSS}</style>
      <div className="np-top">
        <b>{L('Пульт учителя', 'Пульт учителя')} · НМТ №{id}</b>
        {follow
          ? <span className="np-live">{L('Іде за тестом', 'Следит за тестом')}</span>
          : <button type="button" className="np-live off" onClick={() => setFollow(true)}>{L('Повернутися до тесту', 'Вернуться к тесту')}</button>}
      </div>

      <div className="np-strip">
        {items.map((x, n) => (
          <button key={n} type="button" className={n === cur ? 'on' : ''} onClick={() => pick(n)}>
            {n + 1}<b>{x.opts.find((o) => o.ok)?.l}</b>
          </button>
        ))}
      </div>

      <div className="np-card">
        <p className="np-meta">Task {it.task} · {it.kind}{it.title ? ` · ${it.title}` : ''}{it.titleTr ? ` (${it.titleTr})` : ''}</p>
        <p className="np-num">{cur + 1}. {L('Відповідь', 'Ответ')}: {right?.l} {right?.text}</p>
        {right?.tr && <span className="np-tr">{right.tr}</span>}
        {it.label && <p className="np-meta" style={{ marginTop: 8 }}>{it.label}</p>}
        {it.q && <p className="np-q">{it.q}<span className="np-tr">{it.qTr}</span></p>}
        <ul className="np-opts">
          {it.opts.map((o) => (
            <li key={o.l} className={o.ok ? 'ok' : ''}>
              <b>{o.l}</b>
              <span>{o.text}{o.ok && <em>{L('правильно', 'правильно')}</em>}<span className="np-tr">{o.tr}</span></span>
            </li>
          ))}
        </ul>
        {it.hint && <div className="np-box np-hint"><h4>{L('Підказка учню', 'Подсказка ученику')}</h4>{it.hint}</div>}
        {it.why && <div className="np-box np-why"><h4>{L('Чому так', 'Почему так')}</h4>{it.why}</div>}
      </div>

      <div className="np-nav">
        <button type="button" disabled={cur === 0} onClick={() => pick(cur - 1)}>{L('Назад', 'Назад')}</button>
        <button type="button" disabled={cur === items.length - 1} onClick={() => pick(cur + 1)}>{L('Далі', 'Дальше')}</button>
      </div>
    </div>
  );
}
