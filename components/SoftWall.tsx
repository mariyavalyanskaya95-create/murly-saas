'use client';
// «Мʼяка стіна»: матеріали видно всім (і Google), а вправи, ігри, аудіо й прогрес відкриваються після безкоштовної реєстрації.
// Без входу перше натискання на щось інтерактивне показує вікно з реєстрацією. Ігри /play закриті одразу.
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import Icon from './Icon';
import { useT } from './LangProvider';

// сторінки-матеріали (списки й лендинги лишаються вільними)
const DETAIL = ['/activities/', '/books/', '/grammar/', '/grammar-book/', '/lessons/', '/practice/', '/scary-stories/', '/series/', '/songs/', '/stories/', '/quiz/', '/irregular-verbs/games'];
const PAGES = ['/cartoons', '/crosswords', '/word-search', '/tongue-twisters', '/baby-english', '/games'];
// завжди лише з реєстрацією: ігри-світи й пробні НМТ
const CLOSED = ['/play/', '/worlds/', '/nmt/mock/'];
const isClosed = (p: string) => CLOSED.some((x) => p.startsWith(x));
const gated = (p: string) => isClosed(p) || DETAIL.some((x) => p.startsWith(x)) || PAGES.some((x) => p === x || p.startsWith(`${x}/`));

// без входу: 3 матеріали на день повністю, далі читання й аудіо вільні, а вправи після реєстрації
const LIMIT = 3;
const KEY = 'murly:free';
function freeToday(path: string): { free: boolean; n: number } {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}') as { d?: string; p?: string[] };
    const list = raw.d === today && Array.isArray(raw.p) ? raw.p : [];
    if (list.includes(path)) return { free: true, n: list.indexOf(path) + 1 };
    if (list.length >= LIMIT) return { free: false, n: list.length };
    const next = [...list, path];
    localStorage.setItem(KEY, JSON.stringify({ d: today, p: next }));
    return { free: true, n: next.length };
  } catch { return { free: true, n: 1 }; }
}

// що ніколи не блокуємо: меню, футер, кукі, перекладач слів, декор, наші вікна
const FREE = '.mu-nav, .mu-footer, .mu-cookie, .wp-box, .mu-decor, .mu-decor-btn, .mu-buddy, .sw-modal, .sw-toast, [data-free], [role="dialog"]';
const FIELD = 'input:not([type="search"]):not([type="hidden"]), textarea, select';
// слухати можна завжди: плеєр, кнопки озвучки
const AUDIO = /^(слухати|слушать|listen|play|повільно|медленно|slowly|▶|озвучити|озвучить)/i;
const isAudio = (n: Element) => Boolean(n.closest('.tp, [data-play]')) || AUDIO.test(((n.getAttribute('aria-label') || '') + ' ' + (n.textContent || '')).trim());

function clickable(el: Element | null, audioOk: boolean): Element | null {
  if (!el || el.closest(FREE)) return null;
  for (let n: Element | null = el; n && n !== document.body; n = n.parentElement) {
    if (n.tagName === 'A') {
      const href = n.getAttribute('href') || '';
      // звичайні посилання між сторінками вільні, а запуск гри чи інтерактивного уроку ні
      return /\/(game-lessons|play)\//.test(href) ? n : null;
    }
    if (n.matches('summary')) return null;
    if (n.matches('button, [role="button"], input, select, textarea, label, audio, video, [data-play]') || getComputedStyle(n).cursor === 'pointer') {
      return audioOk && isAudio(n) ? null : n;
    }
  }
  return null;
}

export default function SoftWall() {
  const t = useT();
  const path = usePathname() || '/';
  const { isLoaded, isSignedIn } = useAuth();
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false); // ліміт на сьогодні вичерпано
  const [toast, setToast] = useState(0); // номер безкоштовного матеріалу для підказки
  const on = isLoaded && !isSignedIn && gated(path);
  const play = isClosed(path);

  useEffect(() => {
    setOpen(false); setLocked(false); setToast(0);
    if (!on) return;
    if (document.documentElement.classList.contains('is-embed')) return; // сторінка всередині дошки або кімнати уроку
    if (path.startsWith('/play/') || path.startsWith('/worlds/')) { setOpen(true); return; }
    let audioOk = true;
    let timer = 0;
    if (!play) {
      const f = freeToday(path);
      if (f.free) {
        // матеріал відкритий повністю; з другого м'яко нагадуємо про реєстрацію
        if (f.n >= 2) timer = window.setTimeout(() => setToast(f.n), 25000);
        return () => window.clearTimeout(timer);
      }
      setLocked(true);
    } else audioOk = false;
    const stop = (e: Event) => { e.preventDefault(); e.stopPropagation(); setOpen(true); };
    const onClick = (e: MouseEvent) => { if (clickable(e.target as Element, audioOk)) stop(e); };
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (el?.matches?.(FIELD) && !el.closest(FREE) && !(audioOk && el.closest('.tp'))) { el.blur(); setOpen(true); }
    };
    const onPlay = (e: Event) => { if (audioOk) return; const m = e.target as HTMLMediaElement; if (m && !m.closest(FREE)) { m.pause(); setOpen(true); } };
    document.addEventListener('click', onClick, true);
    document.addEventListener('focusin', onFocus, true);
    document.addEventListener('play', onPlay, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('focusin', onFocus, true);
      document.removeEventListener('play', onPlay, true);
    };
  }, [on, play, path]);

  useEffect(() => {
    if (!open || play) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, play]);

  const back = typeof window !== 'undefined' ? window.location.pathname + window.location.search : path;
  const q = `redirect_url=${encodeURIComponent(back)}`;
  if (on && toast && !open) return (
    <div className="sw-toast" role="status">
      <p><b>{t({ uk: `Безкоштовно сьогодні: ${toast} з ${LIMIT}`, ru: `Бесплатно сегодня: ${toast} из ${LIMIT}`, en: `Free today: ${toast} of ${LIMIT}` })}</b>{' '}
        {t({ uk: 'Зареєструйся, і всі уроки будуть доступні без обмежень. Зараз усе безкоштовно.', ru: 'Зарегистрируйся, и все уроки будут доступны без ограничений. Сейчас всё бесплатно.', en: 'Sign up and get every lesson without limits. Everything is free right now.' })}</p>
      <div className="sw-toast__row">
        <a href={`/sign-up?${q}`} className="mu-btn mu-btn--lime t-btn-sm">{t({ uk: 'Зареєструватися', ru: 'Зарегистрироваться', en: 'Sign up' })}</a>
        <button type="button" className="mu-textlink sw-later" onClick={() => setToast(0)}>{t({ uk: 'Пізніше', ru: 'Позже', en: 'Later' })}</button>
      </div>
    </div>
  );
  if (!on || !open) return null;
  return (
    <div className="sw-modal" role="dialog" aria-modal="true" aria-labelledby="sw-title" onClick={(e) => { if (e.target === e.currentTarget && !play) setOpen(false); }}>
      <div className="sw-card">
        <img src="/icons/icon-192.png" alt="" width={64} height={64} className="sw-ic" />
        <h2 id="sw-title">{locked ? t({ uk: 'Сподобалося?', ru: 'Понравилось?', en: 'Enjoying it?' }) : t({ uk: 'Зареєструйся безкоштовно', ru: 'Зарегистрируйся бесплатно', en: 'Sign up for free' })}</h2>
        <p>{locked
          ? t({ uk: `Сьогодні ти вже відкрив ${LIMIT} матеріали. Зареєструйся, і тобі будуть доступні всі уроки, вправи й ігри без обмежень. Зараз усе безкоштовно.`, ru: `Сегодня ты уже открыл ${LIMIT} материала. Зарегистрируйся, и тебе будут доступны все уроки, упражнения и игры без ограничений. Сейчас всё бесплатно.`, en: `You have opened ${LIMIT} materials today. Sign up and get all lessons, exercises and games without limits. Everything is free right now.` })
          : path.startsWith('/nmt/mock/')
            ? t({ uk: 'Пробні НМТ з розбором відкриваються після реєстрації, разом з усіма уроками та іграми. Зараз усе безкоштовно.', ru: 'Пробные НМТ с разбором открываются после регистрации, вместе со всеми уроками и играми. Сейчас всё бесплатно.', en: 'Mock NMT tests with explanations open after you sign up, together with all lessons and games. Everything is free right now.' })
            : t({ uk: 'Ігри Murly відкриваються після реєстрації, разом з усіма уроками. Зараз усе безкоштовно.', ru: 'Игры Murly открываются после регистрации, вместе со всеми уроками. Сейчас всё бесплатно.', en: 'Murly games open after you sign up, together with all lessons. Everything is free right now.' })}</p>
        <ul className="sw-list">
          <li><Icon id="e-book" />{t({ uk: 'Усі уроки й вправи з перевіркою', ru: 'Все уроки и упражнения с проверкой', en: 'All lessons and exercises with checking' })}</li>
          <li><Icon id="e-trophy" />{t({ uk: 'Ігри, тренажери й пробні НМТ', ru: 'Игры, тренажёры и пробные НМТ', en: 'Games, drills and mock NMT tests' })}</li>
          <li><Icon id="d-rocket" />{t({ uk: 'Прогрес і монетки зберігаються', ru: 'Прогресс и монетки сохраняются', en: 'Your progress and coins are saved' })}</li>
        </ul>
        <div className="sw-row">
          <a href={`/sign-up?${q}`} className="mu-btn mu-btn--lime">{t({ uk: 'Зареєструватися', ru: 'Зарегистрироваться', en: 'Sign up' })}</a>
          <a href={`/sign-in?${q}`} className="mu-btn">{t({ uk: 'У мене вже є акаунт', ru: 'У меня уже есть аккаунт', en: 'I have an account' })}</a>
        </div>
        {play && !path.startsWith('/nmt/')
          ? <a href="/games" className="sw-later mu-textlink">{t({ uk: 'Повернутися до ігор', ru: 'Вернуться к играм', en: 'Back to games' })}</a>
          : <button type="button" className="sw-later mu-textlink" onClick={() => setOpen(false)}>{t({ uk: 'Пізніше', ru: 'Позже', en: 'Later' })}</button>}
      </div>
    </div>
  );
}
