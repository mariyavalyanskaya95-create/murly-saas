'use client';
import { useT } from '@/components/LangProvider';

// Текст завдання з клікабельними посиланнями: урок Murly показуємо як кнопку «Відкрити урок», інші адреси як звичайне посилання
export default function LinkText({ text }: { text: string }) {
  const t = useT();
  const parts = text.split(/(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)])/);
  return (
    <>
      {parts.map((x, i) => {
        if (i % 2 === 0) return x ? <span key={i}>{x}</span> : null;
        let href = x;
        try { const u = new URL(x); if (u.hostname === 'murly.com.ua' || u.hostname === 'www.murly.com.ua') href = u.pathname + u.search + u.hash; } catch { /* залишаємо як є */ }
        const internal = href.startsWith('/');
        const lesson = internal && /^\/(game-lessons|lessons)\//.test(href);
        return (
          <a key={i} href={href} target="_blank" rel={internal ? 'noopener' : 'noopener noreferrer'} className={lesson ? 'mu-textlink t-hw__link' : 'mu-textlink'}>
            {lesson ? t({ uk: 'Відкрити урок', ru: 'Открыть урок', en: 'Open the lesson' }) : x.replace(/^https?:\/\/(www\.)?/, '')}
          </a>
        );
      })}
    </>
  );
}
