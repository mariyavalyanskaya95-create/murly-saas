'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import { AGES } from '@/lib/trial';
import { embedSrc, type FeedPost } from '@/lib/feed';
import { track } from '@/lib/track';
import FeedComposer from './FeedComposer';

type Tab = '' | 'teacher' | 'seek';
export type Me = { signedIn: boolean; teacher: { slug: string; on: boolean; name: string } | null } | null;

function deviceId() {
  try {
    let d = localStorage.getItem('murly:dev');
    if (!d) { d = crypto.randomUUID(); localStorage.setItem('murly:dev', d); }
    return d;
  } catch { return ''; }
}

// Стрічка як у Reels: один пост на екран, відео грає лише на активному
export default function Feed({ initial, start }: { initial: FeedPost[]; start?: string }) {
  const t = useT();
  const [tab, setTab] = useState<Tab>('');
  const [posts, setPosts] = useState(initial);
  const [active, setActive] = useState(initial[0]?.id || '');
  const [muted, setMuted] = useState(true);
  const [me, setMe] = useState<Me>(null);
  const [compose, setCompose] = useState(false);
  const [more, setMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // висота: від верху стрічки до низу екрана
  useLayoutEffect(() => {
    const set = () => { const el = box.current; if (el) el.style.setProperty('--fd-top', `${Math.max(0, el.getBoundingClientRect().top + window.scrollY)}px`); };
    set(); window.addEventListener('resize', set); return () => window.removeEventListener('resize', set);
  }, []);
  useEffect(() => { fetch('/api/feed?me=1').then((r) => r.json()).then(setMe).catch(() => setMe({ signedIn: false, teacher: null })); }, []);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (new URLSearchParams(window.location.search).get('new') === '1') setCompose(true);
    track('feed_open', {}, false);
  }, []);

  const load = useCallback(async (k: Tab, before = '') => {
    setLoading(true);
    const r = await fetch(`/api/feed?kind=${k}${before ? `&before=${encodeURIComponent(before)}` : ''}`).then((x) => x.json()).catch(() => ({ posts: [] }));
    const list: FeedPost[] = Array.isArray(r.posts) ? r.posts : [];
    setPosts((p) => {
      if (!before) return list;
      const ids = new Set(p.map((x) => x.id));
      return [...p, ...list.filter((x) => !ids.has(x.id))];
    });
    if (!before) { setActive(list[0]?.id || ''); box.current?.scrollTo({ top: 0 }); }
    setMore(list.filter((x) => !x.id.startsWith('yt-')).length >= 20);
    setLoading(false);
  }, []);

  const pick = (k: Tab) => { if (k === tab) return; setTab(k); load(k); };

  // активний пост: той, що займає більшу частину екрана
  useEffect(() => {
    const root = box.current; if (!root) return;
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting && e.intersectionRatio >= 0.6) setActive((e.target as HTMLElement).dataset.id || '');
    }, { root, threshold: [0.6] });
    root.querySelectorAll('[data-id]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [posts]);

  // підвантаження, коли до кінця лишилось 3 пости
  useEffect(() => {
    const i = posts.findIndex((p) => p.id === active);
    if (!more || loading || i < 0 || i < posts.length - 3) return;
    const last = [...posts].reverse().find((p) => !p.id.startsWith('yt-'));
    if (last) load(tab, last.createdAt); else setMore(false);
  }, [active, posts, more, loading, tab, load]);

  // глибоке посилання ?post=id
  useEffect(() => {
    if (!start) return;
    const el = box.current?.querySelector(`[data-id="${start}"]`) as HTMLElement | null;
    el?.scrollIntoView();
  }, [start]);

  const onCreated = (p: FeedPost) => {
    setCompose(false);
    if (tab && p.kind !== tab) { setTab(''); load(''); return; }
    setPosts((x) => [p, ...x]); setActive(p.id); box.current?.scrollTo({ top: 0 });
  };
  const onDelete = async (id: string) => {
    if (!window.confirm(t({ uk: 'Видалити цей пост?', ru: 'Удалить этот пост?', en: 'Delete this post?' }))) return;
    const r = await fetch('/api/feed', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'delete', id }) });
    if (r.ok) setPosts((x) => x.filter((p) => p.id !== id));
  };

  const TABS: { id: Tab; label: string }[] = [
    { id: '', label: t({ uk: 'Усе', ru: 'Всё', en: 'All' }) },
    { id: 'teacher', label: t({ uk: 'Вчителі', ru: 'Учителя', en: 'Teachers' }) },
    { id: 'seek', label: t({ uk: 'Шукають вчителя', ru: 'Ищут учителя', en: 'Looking for a teacher' }) },
  ];

  return (
    <div className="fd">
      <div className="fd-tabs" role="tablist">
        {TABS.map((x) => <button key={x.id || 'all'} type="button" role="tab" aria-selected={tab === x.id} className={tab === x.id ? 'is-on' : ''} onClick={() => pick(x.id)}>{x.label}</button>)}
      </div>
      <div ref={box} className="fd-scroll">
        {posts.map((p) => (
          <Card key={p.id} p={p} on={p.id === active} muted={muted} setMuted={setMuted} me={me} onDelete={onDelete} />
        ))}
        {/* поки постів мало, стрічка не порожня: підбірка Murly */}
        {!tab && posts.filter((p) => !p.id.startsWith('yt-')).length < 4 && PICKS.map((x) => (
          <article key={x.id} className="fd-card fd-card--pick" data-id={x.id}>
            <div className="fd-media" style={{ background: x.bg }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.img} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="fd-info">
              <span className="fd-pick__badge">{t({ uk: 'Murly радить', ru: 'Murly советует', en: 'Murly picks' })}</span>
              <b className="fd-pick__title">{t(x.title)}</b>
              <p className="fd-cap is-open">{t(x.text)}</p>
              <Link href={x.href} className="mu-btn mu-btn--lime fd-cta">{t(x.cta)}</Link>
            </div>
          </article>
        ))}
        <section className="fd-end" data-id="__end">
          <Icon id="c-cat-sleep" className="fd-end__cat" />
          <b>{posts.length > 3 ? t({ uk: 'Ти все подивився', ru: 'Ты всё посмотрел', en: "You're all caught up" }) : t({ uk: 'Тут поки тихо', ru: 'Здесь пока тихо', en: 'It’s quiet here for now' })}</b>
          <p>{me?.teacher
            ? t({ uk: 'Покажи себе першим: коротке відео з уроку приводить учнів краще за будь-який текст.', ru: 'Покажи себя первым: короткое видео с урока приводит учеников лучше любого текста.', en: 'Be first: a short lesson clip brings students better than any text.' })
            : t({ uk: 'Будь першим: вчитель може показати урок, учень або батьки написати, кого шукають.', ru: 'Будь первым: учитель может показать урок, ученик или родители написать, кого ищут.', en: 'Be first: teachers show a lesson, students or parents say who they are looking for.' })}</p>
          <button type="button" className="mu-btn mu-btn--lime" onClick={() => setCompose(true)}>{me?.teacher ? t({ uk: 'Додати відео', ru: 'Добавить видео', en: 'Add a video' }) : t({ uk: 'Додати пост', ru: 'Добавить пост', en: 'Add a post' })}</button>
          <Link href="/teachers" className="fd-end__link">{t({ uk: 'Усі вчителі списком', ru: 'Все учителя списком', en: 'All teachers as a list' })}</Link>
        </section>
      </div>
      <button type="button" className="fd-add" aria-label={t({ uk: 'Додати пост', ru: 'Добавить пост', en: 'Add a post' })} onClick={() => setCompose(true)}><span aria-hidden="true">+</span></button>
      {compose && <FeedComposer me={me} onClose={() => setCompose(false)} onCreated={onCreated} />}
    </div>
  );
}

// підбірка Murly для порожньої стрічки: свої матеріали
const PICKS = [
  { id: 'pick-heroes', href: '/heroes', img: '/books/hero-mo.svg', bg: '#CDEBC0',
    title: { uk: 'Історії з героями', ru: 'Истории с героями', en: 'Stories with characters' },
    text: { uk: 'Лінивець Мо, собака-детектив Пеппер і бабуся Джиджі. Читай по частинах, кожне слово перекладається одним дотиком.', ru: 'Ленивец Мо, собака-детектив Пеппер и бабушка Джиджи. Читай по частям, каждое слово переводится одним касанием.', en: 'Mo the sloth, Pepper the detective dog and Grandma Gigi. Read part by part, tap any word to translate it.' },
    cta: { uk: 'Читати', ru: 'Читать', en: 'Read' } },
  { id: 'pick-cheats', href: '/cheatsheets', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=720&h=1080&q=70', bg: '#111',
    title: { uk: '12 часів англійської з котами', ru: '12 времён английского с котами', en: '12 English tenses with cats' },
    text: { uk: 'Шпаргалки, які запам’ятовуються з першого разу. Для дітей і дорослих.', ru: 'Шпаргалки, которые запоминаются с первого раза. Для детей и взрослых.', en: 'Cheat sheets that stick the first time. For kids and adults.' },
    cta: { uk: 'Дивитися', ru: 'Смотреть', en: 'Open' } },
  { id: 'pick-lessons', href: '/lessons', img: '/teach/lesson.webp', bg: '#EEF0FA',
    title: { uk: 'Вчителям: готові уроки', ru: 'Учителям: готовые уроки', en: 'For teachers: ready lessons' },
    text: { uk: 'Уроки на 60 хвилин з іграми й домашкою. Відкрий, проведи і задай учню в один клік.', ru: 'Уроки на 60 минут с играми и домашкой. Открой, проведи и задай ученику в один клик.', en: '60-minute lessons with games and homework. Open, teach and assign in one click.' },
    cta: { uk: 'Обрати урок', ru: 'Выбрать урок', en: 'Pick a lesson' } },
];

function Card({ p, on, muted, setMuted, me, onDelete }: { p: FeedPost; on: boolean; muted: boolean; setMuted: (m: boolean) => void; me: Me; onDelete: (id: string) => void }) {
  const t = useT();
  const [likes, setLikes] = useState(p.likes);
  const [liked, setLiked] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reply, setReply] = useState(false);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    try { setLiked(Boolean(localStorage.getItem(`murly:like:${p.id}`))); } catch { /* */ }
  }, [p.id]);
  useEffect(() => {
    const v = vid.current; if (!v) return;
    if (on && !paused) v.play().catch(() => { /* автоплей заборонено */ }); else v.pause();
  }, [on, paused]);
  useEffect(() => { if (!on) setPaused(false); }, [on]);

  const like = async () => {
    if (liked || p.id.startsWith('yt-')) return;
    setLiked(true); setLikes((n) => n + 1);
    try { localStorage.setItem(`murly:like:${p.id}`, '1'); } catch { /* */ }
    fetch('/api/feed', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'like', id: p.id, device: deviceId() }) }).catch(() => null);
  };
  const share = async () => {
    const url = p.id.startsWith('yt-') && p.author.slug ? `${location.origin}/t/${p.author.slug}` : `${location.origin}/feed?post=${p.id}`;
    try {
      if (navigator.share) await navigator.share({ url, title: 'Murly' });
      else { await navigator.clipboard.writeText(url); window.alert(t({ uk: 'Посилання скопійовано', ru: 'Ссылка скопирована', en: 'Link copied' })); }
    } catch { /* скасували */ }
  };
  const report = async () => {
    setMenu(false);
    const reason = window.prompt(t({ uk: 'Що не так з цим постом?', ru: 'Что не так с этим постом?', en: 'What is wrong with this post?' }));
    if (reason === null) return;
    await fetch('/api/feed', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'report', id: p.id, reason, device: deviceId() }) }).catch(() => null);
    window.alert(t({ uk: 'Дякуємо, ми перевіримо.', ru: 'Спасибо, мы проверим.', en: 'Thanks, we will check it.' }));
  };

  const a = p.author;
  const ageLabel = (id: string) => { const x = AGES.find((g) => g.id === id); return x ? t(x.label) : id; };
  const trial = a.trial === 'paid' && a.trialPrice
    ? t({ uk: `Пробний ${a.trialPrice} ₴`, ru: `Пробный ${a.trialPrice} ₴`, en: `Trial ${a.trialPrice} UAH` })
    : t({ uk: 'Пробний урок', ru: 'Пробный урок', en: 'Trial lesson' });
  const levels = p.levels.length ? p.levels : a.levels;
  const ages = p.ages.length ? p.ages : a.ages;

  return (
    <article className={`fd-card fd-card--${p.kind} fd-card--${p.media}`} data-id={p.id}>
      <div className="fd-media">
        {p.kind === 'seek' ? (
          <div className="fd-seek">
            <span className="fd-seek__badge">{t({ uk: 'Шукаю вчителя', ru: 'Ищу учителя', en: 'Looking for a teacher' })}</span>
            <b className="fd-seek__who">
              {p.forChild
                ? t({ uk: `Для дитини ${p.childAge} років`, ru: `Для ребёнка ${p.childAge} лет`, en: `For a child aged ${p.childAge}` })
                : `${a.name || t({ uk: 'Дорослий учень', ru: 'Взрослый ученик', en: 'Adult learner' })}, ${t({ uk: 'для себе', ru: 'для себя', en: 'for myself' })}`}
            </b>
            <p className="fd-seek__text">{p.caption}</p>
            <div className="fd-seek__meta">
              {p.levels.map((l) => <span key={l}>{l}</span>)}
              {p.budget ? <span>{t({ uk: `до ${p.budget} ₴ за урок`, ru: `до ${p.budget} ₴ за урок`, en: `up to ${p.budget} UAH a lesson` })}</span> : null}
            </div>
          </div>
        ) : p.media === 'photo' && p.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.url} alt={p.caption.slice(0, 80)} loading="lazy" decoding="async" />
        ) : p.media === 'video' && p.url ? (
          <video ref={vid} src={on ? p.url : undefined} poster={p.poster} muted={muted} loop playsInline preload="none" onClick={() => setPaused((x) => !x)} />
        ) : p.media === 'embed' ? (
          on ? <iframe src={embedSrc(p)} title={a.name || 'video'} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
            : p.provider === 'youtube' ? <img src={`https://i.ytimg.com/vi/${p.embedId}/hqdefault.jpg`} alt="" loading="lazy" />
            : <div className="fd-ph">{p.provider === 'tiktok' ? 'TikTok' : 'Instagram'}</div>
        ) : (
          <div className="fd-text"><p>{p.caption}</p></div>
        )}
        {p.media === 'video' && (
          <button type="button" className="fd-mute" onClick={() => setMuted(!muted)}>{muted ? t({ uk: 'Звук', ru: 'Звук', en: 'Sound' }) : t({ uk: 'Тихо', ru: 'Тихо', en: 'Mute' })}</button>
        )}
      </div>

      <div className="fd-side">
        <button type="button" className={`fd-act ${liked ? 'is-on' : ''}`} onClick={like} aria-pressed={liked} aria-label={t({ uk: 'Подобається', ru: 'Нравится', en: 'Like' })}><Icon id="d-heart" /><span>{likes || ''}</span></button>
        <button type="button" className="fd-act" onClick={share} aria-label={t({ uk: 'Поділитися', ru: 'Поделиться', en: 'Share' })}><Icon id="d-send" /></button>
        {!p.id.startsWith('yt-') && (
          <div className="fd-more">
            <button type="button" className="fd-act" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label={t({ uk: 'Ще', ru: 'Ещё', en: 'More' })}><span className="fd-dots" aria-hidden="true">•••</span></button>
            {menu && (
              <div className="fd-menu">
                {p.mine ? <button type="button" onClick={() => { setMenu(false); onDelete(p.id); }}>{t({ uk: 'Видалити', ru: 'Удалить', en: 'Delete' })}</button> : null}
                <button type="button" onClick={report}>{t({ uk: 'Поскаржитися', ru: 'Пожаловаться', en: 'Report' })}</button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="fd-info">
        {p.kind === 'teacher' && a.slug && (
          <Link href={`/t/${a.slug}`} className="fd-who">
            {a.photo ? <img src={a.photo} alt="" className="fd-ava" loading="lazy" /> : <span className="fd-ava fd-ava--x"><Icon id="c-cat" /></span>}
            <b>{a.name}</b>
          </Link>
        )}
        {p.kind === 'teacher' && p.caption && p.media !== 'none' && (
          <p className={`fd-cap ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)}>{p.caption}</p>
        )}
        {p.kind === 'teacher' && (levels.length > 0 || ages.length > 0) && (
          <div className="fd-tags">{ages.map((x) => <span key={x}>{ageLabel(x)}</span>)}{levels.map((x) => <span key={x}>{x}</span>)}</div>
        )}
        {p.kind === 'teacher' && a.slug && (
          <Link href={`/t/${a.slug}#book`} className="mu-btn mu-btn--lime fd-cta" onClick={() => track('feed_trial_click', { teacher: a.slug || '' })}>{trial}</Link>
        )}
        {p.kind === 'seek' && (
          me?.teacher?.on
            ? (p.mine ? null : <button type="button" className="mu-btn mu-btn--lime fd-cta" onClick={() => setReply(true)}>{t({ uk: 'Відгукнутися', ru: 'Откликнуться', en: 'Reply' })}</button>)
            : <Link href={me?.signedIn ? '/teacher/requests' : '/sign-up?role=teacher'} className="mu-btn fd-cta fd-cta--ghost">{t({ uk: 'Я вчитель, хочу відгукнутися', ru: 'Я учитель, хочу откликнуться', en: "I'm a teacher, reply" })}</Link>
        )}
      </div>
      {reply && <ReplyBox id={p.id} onClose={() => setReply(false)} />}
    </article>
  );
}

function ReplyBox({ id, onClose }: { id: string; onClose: () => void }) {
  const t = useT();
  const [msg, setMsg] = useState('');
  const [st, setSt] = useState<'' | 'sending' | 'ok' | 'already' | 'err'>('');
  const send = async (e: React.FormEvent) => {
    e.preventDefault(); setSt('sending');
    const r = await fetch('/api/feed', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'reply', id, message: msg }) }).catch(() => null);
    setSt(r?.ok ? 'ok' : r?.status === 409 ? 'already' : 'err');
    if (r?.ok) track('feed_reply', {});
  };
  return (
    <div className="fd-sheet" role="dialog" aria-modal="true">
      <form className="fd-sheet__box" onSubmit={send}>
        <button type="button" className="fd-sheet__x" onClick={onClose} aria-label={t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' })}>×</button>
        {st === 'ok' || st === 'already' ? (
          <>
            <b>{st === 'ok' ? t({ uk: 'Надіслано', ru: 'Отправлено', en: 'Sent' }) : t({ uk: 'Ви вже відгукувалися', ru: 'Вы уже откликались', en: 'You already replied' })}</b>
            <p>{t({ uk: 'Автор отримає лист з вашим повідомленням і посиланням на вашу сторінку. Якщо ви підходите, він запишеться сам.', ru: 'Автор получит письмо с вашим сообщением и ссылкой на вашу страницу. Если вы подходите, он запишется сам.', en: 'The author gets an email with your message and a link to your page, and books if it is a fit.' })}</p>
            <button type="button" className="mu-btn" onClick={onClose}>OK</button>
          </>
        ) : (
          <>
            <b>{t({ uk: 'Ваш відгук', ru: 'Ваш отклик', en: 'Your reply' })}</b>
            <p className="fd-hint">{t({ uk: 'Коротко: досвід, як проходить урок, ціна. Контакти учня ви не побачите, він сам запишеться на вашій сторінці.', ru: 'Коротко: опыт, как проходит урок, цена. Контакты ученика вы не увидите, он сам запишется на вашей странице.', en: 'Briefly: experience, how lessons go, price. You will not see their contacts; they book on your page.' })}</p>
            <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={5} maxLength={500} required minLength={5} />
            {st === 'err' && <p className="fd-err">{t({ uk: 'Не вдалося надіслати. Спробуйте ще раз.', ru: 'Не удалось отправить. Попробуйте ещё раз.', en: 'Could not send. Try again.' })}</p>}
            <button type="submit" className="mu-btn mu-btn--lime" disabled={st === 'sending'}>{t({ uk: 'Надіслати', ru: 'Отправить', en: 'Send' })}</button>
          </>
        )}
      </form>
    </div>
  );
}
