'use client';
import { useState } from 'react';
import Icon from './Icon';
import { useT } from './LangProvider';
import { say } from '@/lib/speak';

// Три форми дієслова з озвучкою
export function VerbForms({ forms }: { forms: { label: string; text: string; ipa?: string }[] }) {
  const t = useT();
  const play = (s: string) => say(s.replace(/ \/ /g, ', '), { voice: 'narrator' });
  return (
    <div className="vf-forms">
      {forms.map((f) => (
        <button key={f.label} type="button" className="vf-form" onClick={() => play(f.text)} aria-label={`${t({ uk: 'Послухати', ru: 'Послушать', en: 'Listen' })}: ${f.text}`}>
          <small>{f.label}</small>
          <b>{f.text}</b>
          {f.ipa && <i className="vf-ipa">[{f.ipa}]</i>}
          <Icon id="e-head" className="mu-ic" />
        </button>
      ))}
      <button type="button" className="mu-btn mu-btn--lime vf-all" onClick={() => play(forms.map((f) => f.text).join('. '))}>
        {t({ uk: 'Послухати всі три', ru: 'Послушать все три', en: 'Listen to all three' })}
      </button>
    </div>
  );
}

// Перевір себе: вписати форму в речення
export function VerbCheck({ items }: { items: { before: string; after: string; answers: string[]; hint: string }[] }) {
  const t = useT();
  const [val, setVal] = useState<string[]>(items.map(() => ''));
  const [shown, setShown] = useState(false);
  const ok = (i: number) => items[i].answers.some((a) => a.toLowerCase() === val[i].trim().toLowerCase());
  return (
    <div className="vf-check">
      {items.map((it, i) => (
        <p key={i} className={shown ? (ok(i) ? 'is-ok' : 'is-bad') : ''}>
          {it.before}
          <input value={val[i]} onChange={(e) => { const v = [...val]; v[i] = e.target.value; setVal(v); setShown(false); }} aria-label={it.hint} placeholder={it.hint} autoCapitalize="off" autoCorrect="off" spellCheck={false} />
          {it.after}
          {shown && !ok(i) && <span className="vf-ans">{it.answers[0]}</span>}
        </p>
      ))}
      <button type="button" className="mu-btn" onClick={() => setShown(true)}>{t({ uk: 'Перевірити', ru: 'Проверить', en: 'Check' })}</button>
    </div>
  );
}
