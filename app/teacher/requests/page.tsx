'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useUser } from '@clerk/nextjs';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import { useTeacher } from '@/lib/teacher-store';
import { AGES, DAYS, LEVELS, slugify, ytId, type TrialProfile, type TrialRequest, type WeekSlot } from '@/lib/trial';

const BLANK: TrialProfile = { slug: '', on: false, name: '', levels: [], ages: [], price: null, trial: 'free', trialPrice: null, trialMin: 30, slots: [], shorts: [] };

// Посилання на контакт: @нік → Telegram, номер → дзвінок
function contactHref(c: string) {
  const s = c.trim();
  if (/^@[A-Za-z0-9_]{4,}$/.test(s)) return `https://t.me/${s.slice(1)}`;
  if (/^https?:\/\//.test(s)) return s;
  const d = s.replace(/[^\d+]/g, '');
  if (d.replace('+', '').length >= 9) return `tel:${d}`;
  return '';
}

export default function RequestsPage() {
  const t = useT();
  const { user } = useUser();
  const { data, ready, addStudent, addLessons } = useTeacher();
  const [p, setP] = useState<TrialProfile | null>(null);
  const [reqs, setReqs] = useState<TrialRequest[]>([]);
  const [saved, setSaved] = useState<'' | 'ok' | 'taken' | 'err'>('');
  const [day, setDay] = useState(1);
  const [time, setTime] = useState('18:00');
  const [shortsText, setShortsText] = useState('');
  const [copied, setCopied] = useState(false);
  const loc = t.lang === 'en' ? 'en-GB' : t.lang === 'ru' ? 'ru-RU' : 'uk-UA';

  useEffect(() => {
    fetch('/api/trial').then((r) => r.json()).then((j) => {
      setReqs(Array.isArray(j.requests) ? j.requests : []);
      const pr: TrialProfile = j.profile ?? BLANK;
      setP(pr); setShortsText(pr.shorts.join('\n'));
    }).catch(() => setP(BLANK));
  }, []);
  // нове: ім’я з налаштувань кабінету
  useEffect(() => {
    if (!p || p.slug || p.name) return;
    const n = data.settings.name || user?.fullName || '';
    if (n) setP({ ...p, name: n, slug: slugify(n) });
  }, [p, data.settings.name, user?.fullName]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!p || !ready) return null;
  const edit = (patch: Partial<TrialProfile>) => { setP({ ...p, ...patch }); setSaved(''); };
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const addSlot = () => { if (!p.slots.some((s) => s.d === day && s.t === time)) edit({ slots: [...p.slots, { d: day, t: time }].sort((a, b) => a.d - b.d || a.t.localeCompare(b.t)) }); };
  const delSlot = (s: WeekSlot) => edit({ slots: p.slots.filter((x) => !(x.d === s.d && x.t === s.t)) });
  const url = typeof window !== 'undefined' && p.slug ? `${window.location.origin}/t/${p.slug}` : '';

  const save = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const shorts = shortsText.split(/\s+/).filter((x) => ytId(x));
    const body = { ...p, slug: p.slug || slugify(p.name), photo: user?.imageUrl, shorts };
    const r = await fetch('/api/trial', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);
    if (r?.ok) { const j = await r.json(); setP({ ...body, slug: j.slug }); setSaved('ok'); }
    else setSaved(r?.status === 409 ? 'taken' : 'err');
  };

  const setStatus = async (id: string, status: TrialRequest['status'], extra: { studentId?: string } = {}) => {
    setReqs((l) => l.map((x) => (x.id === id ? { ...x, status, studentId: extra.studentId ?? x.studentId } : x)));
    await fetch('/api/trial', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ op: 'status', id, status, ...extra }) }).catch(() => null);
  };
  // Прийняти: учень з’являється в кабінеті, пробний урок у розкладі
  const accept = (r: TrialRequest) => {
    const sid = addStudent({ name: r.name, level: r.level || 'A1', price: p.price ?? 0, contact: r.contact, about: [r.age && `${t({ uk: 'Вік', ru: 'Возраст', en: 'Age' })}: ${r.age}`, r.goal, r.note].filter(Boolean).join('\n') || undefined });
    if (r.slot) addLessons({ studentId: sid, start: r.slot, duration: p.trialMin, topic: t({ uk: 'Пробний урок', ru: 'Пробный урок', en: 'Trial lesson' }), trial: p.trial === 'paid' ? 'paid' : 'free' });
    setStatus(r.id, 'accepted', { studentId: sid });
  };

  const fresh = reqs.filter((r) => r.status === 'new');
  const done = reqs.filter((r) => r.status !== 'new');
  const when = (s?: string | null) => (s ? new Date(s).toLocaleString(loc, { weekday: 'short', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : t({ uk: 'час не обрано', ru: 'время не выбрано', en: 'no time chosen' }));

  const Item = ({ r }: { r: TrialRequest }) => {
    const href = contactHref(r.contact);
    const st = data.students.find((s) => s.id === r.studentId);
    return (
      <div className="rq-item">
        <div className="rq-item__main">
          <b>{r.name}</b>
          <span className="rq-when"><Icon id="e-cal" />{when(r.slot)}</span>
          <span>{href ? <a href={href} target="_blank" rel="noreferrer">{r.contact}</a> : r.contact}</span>
          {(r.age || r.level) && <span className="t-muted">{[r.age && `${t({ uk: 'вік', ru: 'возраст', en: 'age' })} ${r.age}`, r.level].filter(Boolean).join(' · ')}</span>}
          {r.goal && <span>{r.goal}</span>}
          {r.note && <span className="t-muted">{r.note}</span>}
        </div>
        <div className="rq-item__act">
          {r.status === 'new' && <>
            <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={() => accept(r)}>{t({ uk: 'Прийняти', ru: 'Принять', en: 'Accept' })}</button>
            <button type="button" className="mu-btn t-btn-sm" onClick={() => setStatus(r.id, 'declined')}>{t({ uk: 'Відхилити', ru: 'Отклонить', en: 'Decline' })}</button>
          </>}
          {r.status === 'accepted' && (st
            ? <><Link href={`/teacher/placement?student=${st.id}`} className="mu-btn mu-btn--lime t-btn-sm">{t({ uk: 'Тест на рівень', ru: 'Тест на уровень', en: 'Placement test' })}</Link><Link href={`/teacher/trial-result?student=${st.id}`} className="mu-btn t-btn-sm">{t({ uk: 'Підсумок для батьків', ru: 'Итог для родителей', en: 'Results for parents' })}</Link><Link href={`/teacher/students/${st.id}`} className="mu-btn t-btn-sm">{t({ uk: 'Картка учня', ru: 'Карточка ученика', en: 'Student card' })}</Link></>
            : <span className="t-tag t-tag--done">{t({ uk: 'Прийнято', ru: 'Принято', en: 'Accepted' })}</span>)}
          {r.status === 'declined' && <button type="button" className="mu-btn t-btn-sm" onClick={() => setStatus(r.id, 'new')}>{t({ uk: 'Повернути', ru: 'Вернуть', en: 'Restore' })}</button>}
        </div>
      </div>
    );
  };

  return (
    <div className="t-page">
      <div className="t-head"><div>
        <p className="t-eyebrow">{t({ uk: 'Нові учні', ru: 'Новые ученики', en: 'New students' })}</p>
        <h1>{t({ uk: 'Заявки на пробний урок', ru: 'Заявки на пробный урок', en: 'Trial lesson requests' })}</h1>
      </div></div>

      <div className="t-card">
        <h2><Icon id="d-send" />{t({ uk: 'Нові', ru: 'Новые', en: 'New' })} {fresh.length > 0 && <span className="t-tag t-tag--done">{fresh.length}</span>}</h2>
        {fresh.length ? fresh.map((r) => <Item key={r.id} r={r} />) : (
          <p className="t-empty">{p.on
            ? t({ uk: 'Поки порожньо. Поділися посиланням на свою сторінку, і заявки прийдуть сюди та в Telegram.', ru: 'Пока пусто. Поделись ссылкой на свою страницу, и заявки придут сюда и в Telegram.', en: 'Nothing yet. Share your page link and requests will arrive here and in Telegram.' })
            : t({ uk: 'Увімкни свою сторінку нижче, щоб учні могли записуватися.', ru: 'Включи свою страницу ниже, чтобы ученики могли записываться.', en: 'Turn on your page below so students can book.' })}</p>
        )}
        {done.length > 0 && <details className="t-fold"><summary>{t({ uk: 'Опрацьовані', ru: 'Обработанные', en: 'Handled' })} ({done.length})</summary>{done.map((r) => <Item key={r.id} r={r} />)}</details>}
      </div>

      <form className="t-card rq-prof" onSubmit={save}>
        <div className="t-card__head">
          <h2><Icon id="d-web" />{t({ uk: 'Моя сторінка для запису', ru: 'Моя страница для записи', en: 'My booking page' })}</h2>
          <label className="rq-switch"><input type="checkbox" checked={p.on} onChange={(e) => edit({ on: e.target.checked })} />{p.on ? t({ uk: 'Увімкнено', ru: 'Включено', en: 'On' }) : t({ uk: 'Вимкнено', ru: 'Выключено', en: 'Off' })}</label>
        </div>
        {p.on && url && saved !== 'err' && (
          <div className="rq-link">
            <a href={url} target="_blank" rel="noreferrer">{url.replace(/^https?:\/\//, '')}</a>
            <button type="button" className="mu-btn t-btn-sm" onClick={() => { navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }).catch(() => {}); }}>{copied ? t({ uk: 'Скопійовано', ru: 'Скопировано', en: 'Copied' }) : t({ uk: 'Копіювати', ru: 'Копировать', en: 'Copy' })}</button>
          </div>
        )}
        <div className="t-form">
          <label>{t({ uk: 'Ім’я на сторінці', ru: 'Имя на странице', en: 'Name on the page' })}<input required maxLength={60} value={p.name} onChange={(e) => edit({ name: e.target.value })} /></label>
          <label>{t({ uk: 'Адреса сторінки', ru: 'Адрес страницы', en: 'Page address' })}<input required maxLength={40} value={p.slug} onChange={(e) => edit({ slug: slugify(e.target.value) })} placeholder="maria-english" /></label>
          <label className="t-form__wide">{t({ uk: 'Про себе', ru: 'О себе', en: 'About you' })}
            <textarea className="rq-area" rows={4} maxLength={1200} value={p.about ?? ''} onChange={(e) => edit({ about: e.target.value })} placeholder={t({ uk: 'Досвід, з ким працюєш, як проходять уроки', ru: 'Опыт, с кем работаешь, как проходят уроки', en: 'Experience, who you teach, what lessons are like' })} />
          </label>
        </div>

        <h3>{t({ uk: 'Рівні', ru: 'Уровни', en: 'Levels' })}</h3>
        <div className="rq-chips">{LEVELS.map((l) => <button key={l} type="button" className={`g-chip ${p.levels.includes(l) ? 'is-on' : ''}`} aria-pressed={p.levels.includes(l)} onClick={() => edit({ levels: toggle(p.levels, l) })}>{l}</button>)}</div>
        <h3>{t({ uk: 'З ким займаєшся', ru: 'С кем занимаешься', en: 'Who you teach' })}</h3>
        <div className="rq-chips">{AGES.map((a) => <button key={a.id} type="button" className={`g-chip ${p.ages.includes(a.id) ? 'is-on' : ''}`} aria-pressed={p.ages.includes(a.id)} onClick={() => edit({ ages: toggle(p.ages, a.id) })}>{t(a.label)}</button>)}</div>

        <h3>{t({ uk: 'Пробний урок', ru: 'Пробный урок', en: 'Trial lesson' })}</h3>
        <div className="rq-chips">
          <button type="button" className={`g-chip ${p.trial === 'free' ? 'is-on' : ''}`} onClick={() => edit({ trial: 'free' })}>{t({ uk: 'Безкоштовно', ru: 'Бесплатно', en: 'Free' })}</button>
          <button type="button" className={`g-chip ${p.trial === 'paid' ? 'is-on' : ''}`} onClick={() => edit({ trial: 'paid' })}>{t({ uk: 'Платно', ru: 'Платно', en: 'Paid' })}</button>
          {[20, 30, 45, 60].map((m) => <button key={m} type="button" className={`g-chip ${p.trialMin === m ? 'is-on' : ''}`} onClick={() => edit({ trialMin: m })}>{m} {t({ uk: 'хв', ru: 'мин', en: 'min' })}</button>)}
        </div>
        <div className="t-form">
          {p.trial === 'paid' && <label>{t({ uk: 'Ціна пробного, ₴', ru: 'Цена пробного, ₴', en: 'Trial price, UAH' })}<input type="number" min={1} inputMode="numeric" value={p.trialPrice ?? ''} onChange={(e) => edit({ trialPrice: Number(e.target.value) || null })} /></label>}
          <label>{t({ uk: 'Ціна звичайного уроку, ₴', ru: 'Цена обычного урока, ₴', en: 'Regular lesson price, UAH' })}<input type="number" min={1} inputMode="numeric" value={p.price ?? ''} onChange={(e) => edit({ price: Number(e.target.value) || null })} /></label>
        </div>

        <h3>{t({ uk: 'Коли можна записатися', ru: 'Когда можно записаться', en: 'When students can book' })}</h3>
        <p className="t-muted">{t({ uk: 'Час у твоєму поясі. Зайняті уроками години учні не побачать.', ru: 'Время в твоём поясе. Занятые уроками часы ученики не увидят.', en: 'Times are in your zone. Hours with lessons are hidden from students.' })}</p>
        <div className="rq-slot-add">
          <div className="rq-chips">{DAYS.map((d, i) => <button key={i} type="button" className={`g-chip ${day === i + 1 ? 'is-on' : ''}`} onClick={() => setDay(i + 1)}>{t(d)}</button>)}</div>
          <div className="t-form rq-slot-row"><label>{t({ uk: 'Час', ru: 'Время', en: 'Time' })}<input type="time" step={900} value={time} onChange={(e) => setTime(e.target.value)} /></label>
            <button type="button" className="mu-btn t-btn-sm" onClick={addSlot}>{t({ uk: '+ Додати', ru: '+ Добавить', en: '+ Add' })}</button></div>
        </div>
        {p.slots.length > 0 ? (
          <div className="rq-slots">{DAYS.map((d, i) => {
            const list = p.slots.filter((s) => s.d === i + 1);
            if (!list.length) return null;
            return <div key={i} className="rq-slots__day"><b>{t(d)}</b>{list.map((s) => <button key={s.t} type="button" className="rq-slot" onClick={() => delSlot(s)} aria-label={`${t({ uk: 'Прибрати', ru: 'Убрать', en: 'Remove' })} ${s.t}`}>{s.t} ×</button>)}</div>;
          })}</div>
        ) : <p className="t-empty">{t({ uk: 'Додай хоча б кілька вільних годин на тиждень.', ru: 'Добавь хотя бы несколько свободных часов в неделю.', en: 'Add at least a few free hours a week.' })}</p>}

        <h3>{t({ uk: 'Твої короткі відео', ru: 'Твои короткие видео', en: 'Your short videos' })}</h3>
        <p className="t-muted">{t({ uk: 'Посилання на YouTube Shorts, кожне з нового рядка. Вони з’являться на твоїй сторінці.', ru: 'Ссылки на YouTube Shorts, каждая с новой строки. Они появятся на твоей странице.', en: 'YouTube Shorts links, one per line. They will appear on your page.' })}</p>
        <textarea className="rq-area" rows={3} value={shortsText} onChange={(e) => { setShortsText(e.target.value); setSaved(''); }} placeholder="https://youtube.com/shorts/…" />
        {(() => {
          const lines = shortsText.split(/\s+/).filter(Boolean);
          const ids = lines.map(ytId).filter(Boolean) as string[];
          const bad = lines.length - ids.length;
          return <>
            {ids.length > 0 && <div className="rq-shorts">{ids.map((id) => <img key={id} src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />)}</div>}
            {bad > 0 && <p className="t-neg">{t({ uk: 'Деякі рядки не схожі на посилання YouTube, їх не збережемо.', ru: 'Некоторые строки не похожи на ссылки YouTube, их не сохраним.', en: 'Some lines are not YouTube links and will not be saved.' })}</p>}
            {p.on && ids.length > 0 && <p className="t-muted">{t({ uk: 'Відео також потраплять у загальну стрічку', ru: 'Видео также попадут в общую ленту', en: 'Videos also appear in the shared feed' })}: <a href="/shorts" target="_blank" rel="noreferrer">murly.com.ua/shorts</a></p>}
          </>;
        })()}

        <div className="t-form__actions">
          {saved === 'ok' && <span className="t-pos">{t({ uk: 'Збережено', ru: 'Сохранено', en: 'Saved' })}</span>}
          {saved === 'taken' && <span className="t-neg">{t({ uk: 'Ця адреса вже зайнята', ru: 'Этот адрес уже занят', en: 'This address is taken' })}</span>}
          {saved === 'err' && <span className="t-neg">{t({ uk: 'Не вдалося зберегти', ru: 'Не удалось сохранить', en: 'Could not save' })}</span>}
          <button className="mu-btn mu-btn--lime" type="submit">{t({ uk: 'Зберегти', ru: 'Сохранить', en: 'Save' })}</button>
        </div>
      </form>
    </div>
  );
}
