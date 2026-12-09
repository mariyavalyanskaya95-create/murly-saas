'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useT } from '@/components/LangProvider';
import { AGES, LEVELS } from '@/lib/trial';
import { parseEmbed, type FeedPost } from '@/lib/feed';
import { track } from '@/lib/track';
import type { Me } from './Feed';

const CHILD_AGES = ['4-5', '6-8', '9-11', '12-14', '15-17'];
const MAX = 50 * 1024 * 1024;

// Фото зменшуємо до 1440 px, щоб стрічка вантажилась швидко
async function shrinkPhoto(f: File): Promise<Blob> {
  const img = await createImageBitmap(f).catch(() => null);
  if (!img) return f;
  const k = Math.min(1, 1440 / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
  return new Promise((res) => c.toBlob((b) => res(b || f), 'image/jpeg', 0.85));
}
// Тривалість відео і кадр-обкладинка
function videoInfo(f: File): Promise<{ dur: number; poster: Blob | null }> {
  return new Promise((res) => {
    const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true; v.playsInline = true;
    const url = URL.createObjectURL(f); v.src = url;
    let dur = 0;
    v.onloadedmetadata = () => { dur = v.duration; v.currentTime = Math.min(0.5, dur / 2); };
    v.onseeked = () => {
      const c = document.createElement('canvas'); const k = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight));
      c.width = Math.round(v.videoWidth * k); c.height = Math.round(v.videoHeight * k);
      try { c.getContext('2d')!.drawImage(v, 0, 0, c.width, c.height); } catch { /* */ }
      c.toBlob((b) => { URL.revokeObjectURL(url); res({ dur, poster: b }); }, 'image/jpeg', 0.8);
    };
    v.onerror = () => { URL.revokeObjectURL(url); res({ dur: 0, poster: null }); };
  });
}
async function put(blob: Blob, type: string): Promise<string> {
  const s = await fetch('/api/feed', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'sign', type, size: blob.size }) });
  const j = await s.json();
  if (!s.ok) throw new Error(j.error || 'sign');
  const r = await fetch(j.uploadUrl, { method: 'PUT', headers: { 'Content-Type': type, 'x-upsert': 'false' }, body: blob });
  if (!r.ok) throw new Error('upload');
  return j.publicUrl as string;
}

export default function FeedComposer({ me, onClose, onCreated }: { me: Me; onClose: () => void; onCreated: (p: FeedPost) => void }) {
  const t = useT();
  const [role, setRole] = useState<'' | 'teacher' | 'seek'>(me?.teacher?.on ? 'teacher' : '');
  const [media, setMedia] = useState<'file' | 'link' | 'text'>('file');
  const [file, setFile] = useState<File | null>(null);
  const [link, setLink] = useState('');
  const [caption, setCaption] = useState('');
  const [levels, setLevels] = useState<string[]>([]);
  const [ages, setAges] = useState<string[]>([]);
  const [forChild, setForChild] = useState(false);
  const [childAge, setChildAge] = useState('');
  const [budget, setBudget] = useState('');
  const [adult, setAdult] = useState(false);
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const tog = (l: string[], v: string) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);
  const back = '/feed?new=1';

  if (!me) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    const body: Record<string, unknown> = { op: 'create', kind: role, caption, levels, ages, lang: t.lang };
    try {
      if (role === 'seek') {
        Object.assign(body, { forChild, childAge, budget: Number(budget) || null, adult });
      } else if (media === 'file') {
        if (!file) { setErr(t({ uk: 'Обери фото або відео', ru: 'Выбери фото или видео', en: 'Pick a photo or video' })); return; }
        if (file.type.startsWith('image/')) {
          setBusy(t({ uk: 'Завантажую фото…', ru: 'Загружаю фото…', en: 'Uploading photo…' }));
          body.media = 'photo'; body.url = await put(await shrinkPhoto(file), 'image/jpeg');
        } else if (file.type.startsWith('video/')) {
          if (file.size > MAX) { setErr(t({ uk: 'Відео завелике: до 50 МБ', ru: 'Видео слишком большое: до 50 МБ', en: 'Video too large: 50 MB max' })); return; }
          const info = await videoInfo(file);
          if (info.dur > 61) { setErr(t({ uk: 'Відео до 60 секунд', ru: 'Видео до 60 секунд', en: 'Video up to 60 seconds' })); return; }
          setBusy(t({ uk: 'Завантажую відео…', ru: 'Загружаю видео…', en: 'Uploading video…' }));
          body.media = 'video'; body.url = await put(file, file.type === 'video/quicktime' ? 'video/quicktime' : file.type);
          if (info.poster) body.poster = await put(info.poster, 'image/jpeg').catch(() => '');
        } else { setErr(t({ uk: 'Підходять фото або відео', ru: 'Подходят фото или видео', en: 'Photos or videos only' })); return; }
      } else if (media === 'link') {
        if (!parseEmbed(link)) { setErr(t({ uk: 'Встав посилання на Reels, TikTok або YouTube Shorts', ru: 'Вставь ссылку на Reels, TikTok или YouTube Shorts', en: 'Paste a Reels, TikTok or YouTube Shorts link' })); return; }
        body.media = 'embed'; body.link = link;
      } else body.media = 'none';
      setBusy(t({ uk: 'Публікую…', ru: 'Публикую…', en: 'Publishing…' }));
      const r = await fetch('/api/feed', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!r.ok) {
        setErr(j.error === 'rate' ? t({ uk: 'На сьогодні досить постів, повертайся завтра', ru: 'На сегодня хватит постов, возвращайся завтра', en: 'Enough posts for today, come back tomorrow' })
          : j.error === 'caption' ? t({ uk: 'Напиши трохи більше тексту', ru: 'Напиши чуть больше текста', en: 'Write a bit more' })
          : j.error === 'adult' ? t({ uk: 'Підтверди, що тобі є 18', ru: 'Подтверди, что тебе есть 18', en: 'Confirm you are 18+' })
          : j.error === 'child_age' ? t({ uk: 'Обери вік дитини', ru: 'Выбери возраст ребёнка', en: 'Pick the child’s age' })
          : t({ uk: 'Не вийшло. Спробуй ще раз', ru: 'Не получилось. Попробуй ещё раз', en: 'Something went wrong. Try again' }));
        setBusy(''); return;
      }
      track('feed_post', { kind: role });
      onCreated(j.post);
    } catch {
      setErr(t({ uk: 'Не вдалося завантажити. Спробуй ще раз', ru: 'Не удалось загрузить. Попробуй ещё раз', en: 'Upload failed. Try again' }));
      setBusy('');
    }
  };

  return (
    <div className="fd-sheet" role="dialog" aria-modal="true">
      <form className="fd-sheet__box fd-new" onSubmit={submit}>
        <button type="button" className="fd-sheet__x" onClick={onClose} aria-label={t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' })}>×</button>
        <b className="fd-new__h">{t({ uk: 'Новий пост', ru: 'Новый пост', en: 'New post' })}</b>

        {!me.signedIn ? (
          <>
            <p>{t({ uk: 'Щоб додати пост, увійди або створи акаунт. Це хвилина.', ru: 'Чтобы добавить пост, войди или создай аккаунт. Это минута.', en: 'Log in or sign up to post. It takes a minute.' })}</p>
            <div className="fd-row">
              <Link href={`/sign-up?redirect_url=${encodeURIComponent(back)}`} className="mu-btn mu-btn--lime">{t({ uk: 'Створити акаунт', ru: 'Создать аккаунт', en: 'Sign up' })}</Link>
              <Link href={`/sign-in?redirect_url=${encodeURIComponent(back)}`} className="mu-btn">{t({ uk: 'Увійти', ru: 'Войти', en: 'Log in' })}</Link>
            </div>
          </>
        ) : !role ? (
          <div className="fd-pick">
            <button type="button" onClick={() => setRole('teacher')}><b>{t({ uk: 'Я вчитель', ru: 'Я учитель', en: "I'm a teacher" })}</b><span>{t({ uk: 'Покажи, як пояснюєш: фото, відео, Reels', ru: 'Покажи, как объясняешь: фото, видео, Reels', en: 'Show how you teach: photo, video, Reels' })}</span></button>
            <button type="button" onClick={() => setRole('seek')}><b>{t({ uk: 'Шукаю вчителя', ru: 'Ищу учителя', en: "I'm looking for a teacher" })}</b><span>{t({ uk: 'Для себе або для дитини', ru: 'Для себя или для ребёнка', en: 'For me or my child' })}</span></button>
          </div>
        ) : role === 'teacher' && !me.teacher?.on ? (
          <>
            <p>{t({ uk: 'Спершу увімкни свою сторінку вчителя: по ній учні записуватимуться на пробний урок з твого поста.', ru: 'Сначала включи свою страницу учителя: по ней ученики будут записываться на пробный урок из твоего поста.', en: 'First turn on your teacher page: students book a trial from your post through it.' })}</p>
            <div className="fd-row">
              <Link href="/teacher/requests" className="mu-btn mu-btn--lime">{t({ uk: 'Увімкнути сторінку', ru: 'Включить страницу', en: 'Turn on my page' })}</Link>
              <button type="button" className="mu-btn" onClick={() => setRole('')}>{t({ uk: 'Назад', ru: 'Назад', en: 'Back' })}</button>
            </div>
          </>
        ) : role === 'teacher' ? (
          <>
            <div className="fd-seg" role="tablist">
              {([['file', t({ uk: 'Фото або відео', ru: 'Фото или видео', en: 'Photo or video' })], ['link', t({ uk: 'Посилання', ru: 'Ссылка', en: 'Link' })], ['text', t({ uk: 'Текст', ru: 'Текст', en: 'Text' })]] as const).map(([k, l]) => (
                <button key={k} type="button" role="tab" aria-selected={media === k} className={media === k ? 'is-on' : ''} onClick={() => setMedia(k)}>{l}</button>
              ))}
            </div>
            {media === 'file' && (
              <label className="fd-file">
                <input type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                <span>{file ? file.name : t({ uk: 'Обрати файл: фото або відео до 60 секунд', ru: 'Выбрать файл: фото или видео до 60 секунд', en: 'Choose a photo or a video up to 60 seconds' })}</span>
              </label>
            )}
            {media === 'link' && <input className="fd-in" type="url" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://www.instagram.com/reel/…" />}
            <textarea className="fd-in" value={caption} onChange={(e) => setCaption(e.target.value)} rows={media === 'text' ? 6 : 3} maxLength={600}
              placeholder={t({ uk: 'Підпис: про що урок, для кого', ru: 'Подпись: о чём урок, для кого', en: 'Caption: what the lesson is about, who it is for' })} />
            <div className="fd-chips">{AGES.map((a) => <button key={a.id} type="button" aria-pressed={ages.includes(a.id)} className={ages.includes(a.id) ? 'is-on' : ''} onClick={() => setAges(tog(ages, a.id))}>{t(a.label)}</button>)}</div>
            <div className="fd-chips">{LEVELS.map((l) => <button key={l} type="button" aria-pressed={levels.includes(l)} className={levels.includes(l) ? 'is-on' : ''} onClick={() => setLevels(tog(levels, l))}>{l}</button>)}</div>
          </>
        ) : (
          <>
            <div className="fd-seg" role="tablist">
              <button type="button" role="tab" aria-selected={!forChild} className={!forChild ? 'is-on' : ''} onClick={() => setForChild(false)}>{t({ uk: 'Для себе', ru: 'Для себя', en: 'For me' })}</button>
              <button type="button" role="tab" aria-selected={forChild} className={forChild ? 'is-on' : ''} onClick={() => setForChild(true)}>{t({ uk: 'Для дитини', ru: 'Для ребёнка', en: 'For my child' })}</button>
            </div>
            {forChild && (
              <div className="fd-chips">{CHILD_AGES.map((a) => <button key={a} type="button" aria-pressed={childAge === a} className={childAge === a ? 'is-on' : ''} onClick={() => setChildAge(a)}>{t({ uk: `${a} років`, ru: `${a} лет`, en: `${a} y.o.` })}</button>)}</div>
            )}
            <div className="fd-chips">{LEVELS.map((l) => <button key={l} type="button" aria-pressed={levels.includes(l)} className={levels.includes(l) ? 'is-on' : ''} onClick={() => setLevels(tog(levels, l))}>{l}</button>)}</div>
            <textarea className="fd-in" value={caption} onChange={(e) => setCaption(e.target.value)} rows={4} maxLength={400} required minLength={10}
              placeholder={t({ uk: 'Яка мета, коли зручно займатися, який вчитель потрібен', ru: 'Какая цель, когда удобно заниматься, какой учитель нужен', en: 'Your goal, when you can study, what teacher you want' })} />
            <input className="fd-in" type="number" min={0} max={5000} inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder={t({ uk: 'Бюджет за урок, ₴ (необовʼязково)', ru: 'Бюджет за урок, ₴ (необязательно)', en: 'Budget per lesson, UAH (optional)' })} />
            <p className="fd-hint">{t({ uk: 'Не пиши телефон чи нік: вчителі відгукнуться через Murly, лист прийде тобі на пошту.', ru: 'Не пиши телефон или ник: учителя откликнутся через Murly, письмо придёт тебе на почту.', en: 'No phone or handle: teachers reply through Murly and you get an email.' })}</p>
            <label className="fd-check"><input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
              <span>{forChild ? t({ uk: 'Я батько, мати або опікун, мені є 18', ru: 'Я отец, мать или опекун, мне есть 18', en: 'I am a parent or guardian, 18+' }) : t({ uk: 'Мені є 18 років', ru: 'Мне есть 18 лет', en: 'I am 18 or older' })}</span></label>
          </>
        )}

        {err && <p className="fd-err">{err}</p>}
        {me.signedIn && role && !(role === 'teacher' && !me.teacher?.on) && (
          <button type="submit" className="mu-btn mu-btn--lime" disabled={Boolean(busy)}>{busy || t({ uk: 'Опублікувати', ru: 'Опубликовать', en: 'Publish' })}</button>
        )}
      </form>
    </div>
  );
}
