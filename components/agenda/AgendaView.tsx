'use client';
// Як виглядає план уроку: картки з текстом, посиланнями, картинками, файлами
import Icon from '../Icon';
import { useT } from '../LangProvider';

export type AgendaItem = { id: string; kind: 'text' | 'link' | 'image' | 'file' | 'lesson'; text?: string; url?: string; title?: string; private?: boolean; done?: boolean };

export const hostOf = (u?: string) => { try { return u && u.startsWith('http') ? new URL(u).hostname.replace(/^www\./, '') : 'murly.com.ua'; } catch { return ''; } };
const fileName = (u?: string) => decodeURIComponent((u || '').split('/').pop() || '').replace(/^[0-9a-f]{8}-/, '');
const ytId = (u?: string) => (u || '').match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]{11})/)?.[1];

// Текст: посилання всередині стають клікабельними
function Linked({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/\S+)/g);
  return <>{parts.map((p, i) => (/^https?:\/\//.test(p) ? <a key={i} href={p} target="_blank" rel="noopener noreferrer">{p.length > 60 ? `${p.slice(0, 57)}…` : p}</a> : <span key={i}>{p}</span>))}</>;
}

export function AgendaCard({ it, n }: { it: AgendaItem; n?: number }) {
  const t = useT();
  const num = n != null ? <span className="ag-num">{n}</span> : null;
  if (it.kind === 'text') return <div className={`ag-card ag-card--text ${it.done ? 'is-done' : ''}`}>{num}<p><Linked text={it.text || ''} /></p></div>;
  if (it.kind === 'image') return <div className={`ag-card ag-card--img ${it.done ? 'is-done' : ''}`}>{num}<a href={it.url} target="_blank" rel="noopener noreferrer"><img src={it.url} alt={it.title || ''} loading="lazy" /></a>{it.title && <p>{it.title}</p>}</div>;
  const yt = it.kind === 'link' ? ytId(it.url) : undefined;
  const label = it.kind === 'file' ? (it.title || fileName(it.url)) : (it.title || hostOf(it.url));
  const ic = it.kind === 'file' ? 'e-book' : it.kind === 'lesson' ? 'e-board' : yt ? 'e-head' : 'e-globe';
  return (
    <a className={`ag-card ag-card--link ${it.done ? 'is-done' : ''}`} href={it.url} target="_blank" rel="noopener noreferrer">
      {num}
      {yt ? <img className="ag-yt" src={`https://i.ytimg.com/vi/${yt}/mqdefault.jpg`} alt="" loading="lazy" /> : <span className="ag-ic"><Icon id={ic} /></span>}
      <span className="ag-link__txt"><b>{label}</b><small>{it.kind === 'lesson' ? t({ uk: 'Урок Murly', ru: 'Урок Murly', en: 'Murly lesson' }) : it.kind === 'file' ? t({ uk: 'Файл', ru: 'Файл', en: 'File' }) : hostOf(it.url)}</small></span>
    </a>
  );
}
