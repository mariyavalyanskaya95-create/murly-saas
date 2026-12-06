'use client';
// «Мʼяка стіна»: матеріали видно всім (і Google), а вправи, ігри, аудіо й прогрес відкриваються після безкоштовної реєстрації.
// Без входу перше натискання на щось інтерактивне показує вікно з реєстрацією. Ігри /play закриті одразу.
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import Icon from './Icon';
import { useT } from './LangProvider';

// сторінки-матеріали (списки й лендинги лишаються вільними)
const DETAIL = ['/activities/', '/books/', '/grammar/', '/grammar-book/', '/lessons/', '/nmt/mock/', '/practice/', '/scary-stories/', '/series/', '/songs/', '/stories/', '/worlds/', '/quiz/', '/irregular-verbs/games'];
const PAGES = ['/cartoons', '/crosswords', '/tongue-twisters', '/baby-english', '/games'];
const gated = (p: string) => p.startsWith('/play/') || DETAIL.some((x) => p.startsWith(x)) || PAGES.some((x) => p === x || p.startsWith(`${x}/`));

// що ніколи не блокуємо: меню, футер, кукі, перекладач слів, декор, наші вікна
const FREE = '.mu-nav, .mu-footer, .mu-cookie, .wp-box, .mu-decor, .mu-decor-btn, .mu-buddy, .sw-modal, [data-free], [role="dialog"]';
const FIELD = 'input:not([type="search"]):not([type="hidden"]), textarea, select';

function clickable(el: Element | null): Element | null {
  if (!el || el.closest(FREE)) return null;
  for (let n: Element | null = el; n && n !== document.body; n = n.parentElement) {
    if (n.tagName === 'A') {
      const href = n.getAttribute('href') || '';
      // звичайні посилання між сторінками вільні, а запуск гри чи інтерактивного уроку ні
      return /\/(game-lessons|play)\//.test(href) ? n : null;
    }
    if (n.matches('button, [role="button"], input, select, textarea, label, summary, audio, video, [data-play]')) return n.matches('summary') ? null : n;
    if (getComputedStyle(n).cursor === 'pointer') return n;
  }
  return null;
}

export default function SoftWall() {
  const t = useT();
  const path = usePathname() || '/';
  const { isLoaded, isSignedIn } = useAuth();
  const [open, setOpen] = useState(false);
  const on = isLoaded && !isSignedIn && gated(path);
  const play = path.startsWith('/play/');

  useEffect(() => {
    if (!on) return;
    if (document.documentElement.classList.contains('is-embed')) return; // сторінка всередині дошки або кімнати уроку
    if (play) { setOpen(true); return; }
    const stop = (e: Event) => { e.preventDefault(); e.stopPropagation(); setOpen(true); };
    const onClick = (e: MouseEvent) => { if (clickable(e.target as Element)) stop(e); };
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (el?.matches?.(FIELD) && !el.closest(FREE)) { el.blur(); setOpen(true); }
    };
    const onPlay = (e: Event) => { const m = e.target as HTMLMediaElement; if (m && !m.closest(FREE)) { m.pause(); setOpen(true); } };
    document.addEventListener('click', onClick, true);
    document.addEventListener('focusin', onFocus, true);
    document.addEventListener('play', onPlay, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('focusin', onFocus, true);
      document.removeEventListener('play', onPlay, true);
    };
  }, [on, play]);

  useEffect(() => { if (!on) setOpen(false); }, [on]);
  useEffect(() => {
    if (!open || play) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, play]);

  if (!on || !open) return null;
  const back = typeof window !== 'undefined' ? window.location.pathname + window.location.search : path;
  const q = `redirect_url=${encodeURIComponent(back)}`;
  return (
    <div className="sw-modal" role="dialog" aria-modal="true" aria-labelledby="sw-title" onClick={(e) => { if (e.target === e.currentTarget && !play) setOpen(false); }}>
      <div className="sw-card">
        <img src="/icons/icon-192.png" alt="" width={64} height={64} className="sw-ic" />
        <h2 id="sw-title">{t({ uk: 'Зареєструйся безкоштовно', ru: 'Зарегистрируйся бесплатно', en: 'Sign up for free' })}</h2>
        <p>{play
          ? t({ uk: 'Ігри Murly відкриваються після реєстрації. Це безкоштовно й займає хвилину.', ru: 'Игры Murly открываются после регистрации. Это бесплатно и занимает минуту.', en: 'Murly games open after you sign up. It is free and takes a minute.' })
          : t({ uk: 'Вправи, ігри й аудіо відкриваються після реєстрації. Це безкоштовно й займає хвилину.', ru: 'Упражнения, игры и аудио открываются после регистрации. Это бесплатно и занимает минуту.', en: 'Exercises, games and audio open after you sign up. It is free and takes a minute.' })}</p>
        <ul className="sw-list">
          <li><Icon id="e-pencil" />{t({ uk: 'Перевірка відповідей і підказки', ru: 'Проверка ответов и подсказки', en: 'Answer checking and hints' })}</li>
          <li><Icon id="e-trophy" />{t({ uk: 'Ігри, тренажери й пробні НМТ', ru: 'Игры, тренажёры и пробные НМТ', en: 'Games, drills and mock NMT tests' })}</li>
          <li><Icon id="d-rocket" />{t({ uk: 'Прогрес і монетки зберігаються', ru: 'Прогресс и монетки сохраняются', en: 'Your progress and coins are saved' })}</li>
        </ul>
        <div className="sw-row">
          <a href={`/sign-up?${q}`} className="mu-btn mu-btn--lime">{t({ uk: 'Зареєструватися', ru: 'Зарегистрироваться', en: 'Sign up' })}</a>
          <a href={`/sign-in?${q}`} className="mu-btn">{t({ uk: 'У мене вже є акаунт', ru: 'У меня уже есть аккаунт', en: 'I have an account' })}</a>
        </div>
        {play
          ? <a href="/games" className="sw-later mu-textlink">{t({ uk: 'Повернутися до ігор', ru: 'Вернуться к играм', en: 'Back to games' })}</a>
          : <button type="button" className="sw-later mu-textlink" onClick={() => setOpen(false)}>{t({ uk: 'Пізніше', ru: 'Позже', en: 'Later' })}</button>}
      </div>
    </div>
  );
}
