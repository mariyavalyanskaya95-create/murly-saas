'use client';
// Інтерактивні вправи з чек-листа: відповіді зберігаються, тож людина бачить, що вже писала, і може повернутися.
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { SheetPart } from '@/lib/sheet';

type Ans = { answer: string; ok: boolean | null; key?: string };
const SID_KEY = 'murly:sheet-sid';

function getSid() {
  try {
    let s = localStorage.getItem(SID_KEY);
    if (!s) { s = crypto.randomUUID(); localStorage.setItem(SID_KEY, s); }
    return s;
  } catch { return ''; }
}

export default function SheetTrainer({ doc, lang, token, parts, full, productId }: { doc: string; lang: 'uk' | 'ru'; token: string; parts: SheetPart[]; full: boolean; productId?: string }) {
  const L = (uk: string, ru: string) => (lang === 'ru' ? ru : uk);
  const [sid, setSid] = useState('');
  const [ans, setAns] = useState<Record<string, Ans>>({});
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState('');

  useEffect(() => {
    const s = getSid();
    setSid(s);
    if (s) fetch(`/api/sheet?doc=${doc}&sid=${s}`).then((r) => r.json()).then((j) => setAns(j.answers || {})).catch(() => {});
  }, [doc]);

  const send = async (item: string, answer: string) => {
    if (!sid) return;
    setBusy(item);
    const j = await fetch('/api/sheet', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ doc, sid, t: token, item, answer, lang }) }).then((r) => r.json()).catch(() => ({}));
    setBusy('');
    if (!('ok' in j)) return;
    setAns((a) => ({ ...a, [item]: { answer, ok: j.ok, key: j.key } }));
  };

  const stats = useMemo(() => {
    const checked = parts.flatMap((p) => (p.type === 'tasks' ? p.items.filter((i) => i.kind !== 'free') : []));
    const done = checked.filter((i) => ans[i.id]);
    return { total: checked.length, done: done.length, right: done.filter((i) => ans[i.id]?.ok).length };
  }, [parts, ans]);

  return (
    <div className="sheet">
      {stats.total > 0 && (
        <div className="sheet-score">
          <b>{stats.right} / {stats.total}</b> {L('правильно', 'правильно')}
          <span>{L(`зроблено ${stats.done} із ${stats.total}`, `сделано ${stats.done} из ${stats.total}`)}</span>
        </div>
      )}
      <p className="sheet-note">{L('Відповіді зберігаються на цьому пристрої: можна закрити сторінку й повернутися пізніше.', 'Ответы сохраняются на этом устройстве: можно закрыть страницу и вернуться позже.')}</p>

      {parts.map((p, pi) => (
        <section key={pi} className="sheet-part">
          {p.title && <h2>{p.title}</h2>}
          {p.type === 'check' ? (
            <ul className="sheet-check">
              {p.items.map((it) => {
                const on = ans[it.id]?.answer === '1';
                return (
                  <li key={it.id}>
                    <label className={on ? 'is-on' : ''}>
                      <input type="checkbox" checked={on} onChange={() => send(it.id, on ? '0' : '1')} />
                      <span>{it.text}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ol className="sheet-items">
              {p.items.map((it) => {
                const a = ans[it.id];
                const val = draft[it.id] ?? a?.answer ?? '';
                const state = a ? (a.ok === true ? 'ok' : a.ok === false ? 'bad' : 'saved') : '';
                return (
                  <li key={it.id} className={`sheet-item ${state ? `is-${state}` : ''}`}>
                    <p className="sheet-q">{it.text}</p>
                    {it.kind === 'choice' ? (
                      <div className="sheet-opts">
                        {it.options!.map((o) => (
                          <button key={o} type="button" disabled={busy === it.id} className={a?.answer === o ? 'is-picked' : ''} onClick={() => send(it.id, o)}>{o}</button>
                        ))}
                      </div>
                    ) : (
                      <form className="sheet-gap" onSubmit={(e) => { e.preventDefault(); if (val.trim()) send(it.id, val.trim()); }}>
                        {it.kind === 'free'
                          ? <textarea rows={2} value={val} placeholder={L('Напиши своє речення англійською', 'Напиши своё предложение на английском')} onChange={(e) => setDraft((d) => ({ ...d, [it.id]: e.target.value }))} />
                          : <input value={val} autoCapitalize="off" autoCorrect="off" spellCheck={false} placeholder={L('Твоя відповідь', 'Твой ответ')} onChange={(e) => setDraft((d) => ({ ...d, [it.id]: e.target.value }))} />}
                        <button type="submit" className="mu-btn t-btn-sm" disabled={busy === it.id || !val.trim()}>{it.kind === 'free' ? L('Зберегти', 'Сохранить') : L('Перевірити', 'Проверить')}</button>
                      </form>
                    )}
                    {state === 'ok' && <p className="sheet-fb">{L('Правильно!', 'Правильно!')}</p>}
                    {state === 'bad' && <p className="sheet-fb">{L('Не зовсім.', 'Не совсем.')}{a?.key ? ` ${L('Правильно', 'Правильно')}: ${a.key}` : ` ${L('Спробуй ще раз.', 'Попробуй ещё раз.')}`}</p>}
                    {state === 'saved' && <p className="sheet-fb">{L('Збережено. Покажи вчителю або перевір себе за таблицею.', 'Сохранено. Покажи учителю или проверь себя по таблице.')}</p>}
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      ))}

      {!full && (
        <div className="sheet-lock">
          <p>{L('Це перша вправа для прикладу. Усі вправи відкриваються за QR-кодом з купленого матеріалу.', 'Это первое упражнение для примера. Все упражнения открываются по QR-коду из купленного материала.')}</p>
          {productId && <Link className="mu-btn mu-btn--lime" href={`/shop/${productId}`}>{L('Подивитися матеріал', 'Посмотреть материал')}</Link>}
        </div>
      )}
    </div>
  );
}
