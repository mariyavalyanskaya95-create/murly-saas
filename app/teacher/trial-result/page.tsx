'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import { useTeacher } from '@/lib/teacher-store';
import { IMPROVE, RESULT_LEVELS, STRENGTHS } from '@/lib/trial-result';

type Saved = { token: string; name: string; level: string; created_at: string };

// Підсумок пробного уроку: учитель за хвилину збирає сторінку й сам пересилає посилання
export default function TrialResultPage() {
  const t = useT();
  const { data, ready } = useTeacher();
  const [lang, setLang] = useState<'uk' | 'ru' | 'en'>('uk');
  const [sid, setSid] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [level, setLevel] = useState('A1');
  const [good, setGood] = useState<string[]>([]);
  const [grow, setGrow] = useState<string[]>([]);
  const [extraGood, setExtraGood] = useState('');
  const [extraGrow, setExtraGrow] = useState('');
  const [perWeek, setPerWeek] = useState(2);
  const [minutes, setMinutes] = useState(50);
  const [price, setPrice] = useState('');
  const [plan, setPlan] = useState('');
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [list, setList] = useState<Saved[]>([]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get('student')) setSid(q.get('student')!);
    if (q.get('level') && RESULT_LEVELS.includes(q.get('level')!)) setLevel(q.get('level')!);
    setLang(t.lang);
    fetch('/api/trial-result').then((r) => r.json()).then((j) => setList(j.results || [])).catch(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const s = data.students.find((x) => x.id === sid);
    if (s) { setName(s.name); if (!new URLSearchParams(window.location.search).get('level') && RESULT_LEVELS.includes(s.level)) setLevel(s.level); if (s.price) setPrice(String(s.price)); }
  }, [sid, data.students]);
  if (!ready) return null;

  const L = (x: { uk: string; ru?: string; en?: string }) => x[lang] ?? x.uk;
  const toggle = (arr: string[], set: (v: string[]) => void, v: string) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v].slice(0, 8));
  const defaultPlan = {
    uk: `Перший місяць: зміцнюємо базу (${grow.slice(0, 2).join(', ').toLowerCase() || 'граматика й слова'}), багато говоримо й граємо. Домашка 10-15 хвилин у кабінеті Murly.`,
    ru: `Первый месяц: укрепляем базу (${grow.slice(0, 2).join(', ').toLowerCase() || 'грамматика и слова'}), много говорим и играем. Домашка 10-15 минут в кабинете Murly.`,
    en: `First month: we build the basics (${grow.slice(0, 2).join(', ').toLowerCase() || 'grammar and words'}), talk a lot and play games. Homework is 10-15 minutes in Murly.`,
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); if (busy) return; setBusy(true);
    const body = {
      studentId: sid || null, name, age, level, lang, perWeek, minutes, price: Number(price) || null,
      strengths: [...good, ...extraGood.split('\n').map((x) => x.trim()).filter(Boolean)],
      improve: [...grow, ...extraGrow.split('\n').map((x) => x.trim()).filter(Boolean)],
      plan: plan.trim() || defaultPlan[lang],
    };
    const r = await fetch('/api/trial-result', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);
    setBusy(false);
    if (!r?.ok) return;
    const j = await r.json();
    const url = `${window.location.origin}/result/${j.token}`;
    setLink(url);
    setList((l) => [{ token: j.token, name, level, created_at: new Date().toISOString() }, ...l]);
  };
  const msg = {
    uk: `Добрий день! Ось підсумок пробного уроку ${name}: рівень, що вже виходить і план навчання. `,
    ru: `Добрый день! Вот итог пробного урока ${name}: уровень, что уже получается и план обучения. `,
    en: `Hello! Here are ${name}’s trial lesson results: level, strengths and a learning plan. `,
  }[lang];

  return (
    <div className="t-page">
      <div className="t-head"><div>
        <p className="t-eyebrow">{t({ uk: 'Після пробного уроку', ru: 'После пробного урока', en: 'After the trial lesson' })}</p>
        <h1>{t({ uk: 'Підсумок для батьків', ru: 'Итог для родителей', en: 'Results for parents' })}</h1>
      </div></div>

      {link ? (
        <div className="t-card tr-done">
          <h2><Icon id="e-trophy" />{t({ uk: 'Готово! Надішли це посилання', ru: 'Готово! Отправь эту ссылку', en: 'Done! Send this link' })}</h2>
          <div className="rq-link"><a href={link} target="_blank" rel="noreferrer">{link.replace(/^https?:\/\//, '')}</a>
            <button type="button" className="mu-btn t-btn-sm" onClick={() => navigator.clipboard?.writeText(msg + link).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {})}>{copied ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати з текстом', ru: 'Копировать с текстом', en: 'Copy with message' })}</button></div>
          <div className="tr-share">
            <a className="mu-btn t-btn-sm" href={`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer">Telegram</a>
            <a className="mu-btn t-btn-sm" href={`viber://forward?text=${encodeURIComponent(msg + link)}`}>Viber</a>
            <a className="mu-btn t-btn-sm" href={`https://wa.me/?text=${encodeURIComponent(msg + link)}`} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <p className="t-muted">{t({ uk: 'Ми нічого не надсилаємо самі: посилання пересилаєш ти.', ru: 'Мы ничего не отправляем сами: ссылку пересылаешь ты.', en: 'We never send anything ourselves: you share the link.' })}</p>
          <button type="button" className="mu-btn" onClick={() => setLink('')}>{t({ uk: 'Ще один підсумок', ru: 'Ещё один итог', en: 'Another one' })}</button>
        </div>
      ) : (
        <form className="t-card rq-prof" onSubmit={save}>
          <div className="t-form">
            <label>{t({ uk: 'Учень (можна не обирати)', ru: 'Ученик (можно не выбирать)', en: 'Student (optional)' })}
              <select value={sid} onChange={(e) => setSid(e.target.value)}><option value="">…</option>{data.students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
            <label>{t({ uk: 'Мова сторінки', ru: 'Язык страницы', en: 'Page language' })}
              <select value={lang} onChange={(e) => { setLang(e.target.value as 'uk' | 'ru' | 'en'); setGood([]); setGrow([]); }}><option value="uk">Українська</option><option value="ru">Русский</option><option value="en">English</option></select></label>
            <label>{t({ uk: 'Ім’я', ru: 'Имя', en: 'Name' })}<input required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label>{t({ uk: 'Вік', ru: 'Возраст', en: 'Age' })}<input maxLength={20} value={age} onChange={(e) => setAge(e.target.value)} /></label>
          </div>
          <h3>{t({ uk: 'Рівень', ru: 'Уровень', en: 'Level' })}</h3>
          <div className="rq-chips">{RESULT_LEVELS.map((l) => <button key={l} type="button" aria-pressed={level === l} className={`g-chip ${level === l ? 'is-on' : ''}`} onClick={() => setLevel(l)}>{l}</button>)}</div>
          <h3>{t({ uk: 'Що вже виходить', ru: 'Что уже получается', en: 'What is going well' })}</h3>
          <div className="rq-chips">{STRENGTHS.map((x) => { const v = L(x); return <button key={v} type="button" aria-pressed={good.includes(v)} className={`g-chip ${good.includes(v) ? 'is-on' : ''}`} onClick={() => toggle(good, setGood, v)}>{v}</button>; })}</div>
          <textarea className="rq-area" rows={2} value={extraGood} onChange={(e) => setExtraGood(e.target.value)} placeholder={t({ uk: 'Своє, кожне з нового рядка', ru: 'Своё, каждое с новой строки', en: 'Your own, one per line' })} />
          <h3>{t({ uk: 'Над чим попрацюємо', ru: 'Над чем поработаем', en: 'What we will work on' })}</h3>
          <div className="rq-chips">{IMPROVE.map((x) => { const v = L(x); return <button key={v} type="button" aria-pressed={grow.includes(v)} className={`g-chip ${grow.includes(v) ? 'is-on' : ''}`} onClick={() => toggle(grow, setGrow, v)}>{v}</button>; })}</div>
          <textarea className="rq-area" rows={2} value={extraGrow} onChange={(e) => setExtraGrow(e.target.value)} placeholder={t({ uk: 'Своє, кожне з нового рядка', ru: 'Своё, каждое с новой строки', en: 'Your own, one per line' })} />
          <h3>{t({ uk: 'План', ru: 'План', en: 'Plan' })}</h3>
          <div className="t-form">
            <label>{t({ uk: 'Уроків на тиждень', ru: 'Уроков в неделю', en: 'Lessons a week' })}<input type="number" min={1} max={7} value={perWeek} onChange={(e) => setPerWeek(Number(e.target.value) || 1)} /></label>
            <label>{t({ uk: 'Хвилин', ru: 'Минут', en: 'Minutes' })}<input type="number" min={15} max={180} step={5} value={minutes} onChange={(e) => setMinutes(Number(e.target.value) || 50)} /></label>
            <label>{t({ uk: 'Ціна уроку, ₴ (можна порожньо)', ru: 'Цена урока, ₴ (можно пусто)', en: 'Price per lesson, UAH (optional)' })}<input type="number" min={0} inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} /></label>
          </div>
          <textarea className="rq-area" rows={3} value={plan} onChange={(e) => setPlan(e.target.value)} placeholder={defaultPlan[lang]} />
          <div className="t-form__actions"><button className="mu-btn mu-btn--lime" type="submit" disabled={busy || !name}>{t({ uk: 'Створити посилання', ru: 'Создать ссылку', en: 'Create link' })}</button></div>
        </form>
      )}

      {list.length > 0 && (
        <div className="t-card">
          <h2>{t({ uk: 'Мої підсумки', ru: 'Мои итоги', en: 'My results' })}</h2>
          {list.map((r) => (
            <div key={r.token} className="rq-item">
              <div className="rq-item__main"><b>{r.name} · {r.level}</b><span className="t-muted">{new Date(r.created_at).toLocaleDateString()}</span></div>
              <div className="rq-item__act"><Link href={`/result/${r.token}`} target="_blank" className="mu-btn t-btn-sm">{t({ uk: 'Відкрити', ru: 'Открыть', en: 'Open' })}</Link>
                <button type="button" className="mu-btn t-btn-sm" onClick={() => { setList((l) => l.filter((x) => x.token !== r.token)); fetch('/api/trial-result', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'delete', token: r.token }) }).catch(() => null); }}>{t({ uk: 'Видалити', ru: 'Удалить', en: 'Delete' })}</button></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
