'use client';
// Картка «Murly на телефоні»: встановити застосунок на екран «Додому» і ввімкнути сповіщення
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { useT } from './LangProvider';

type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

function b64ToU8(b64: string) {
  const pad = '='.repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

export default function AppInstall({ who }: { who: 'student' | 'teacher' }) {
  const t = useT();
  const [ok, setOk] = useState(false); // браузер уміє service worker
  const [standalone, setStandalone] = useState(false);
  const [ios, setIos] = useState(false);
  const [bip, setBip] = useState<BIP | null>(null);
  const [perm, setPerm] = useState<NotificationPermission | 'none'>('default');
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
    setOk(true);
    const sa = window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
    setStandalone(sa);
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
    setPerm('Notification' in window ? Notification.permission : 'none');
    try { setHidden(localStorage.getItem('murly:app-card') === 'hide'); } catch { /* */ }
    const onBip = (e: Event) => { e.preventDefault(); setBip(e as BIP); };
    window.addEventListener('beforeinstallprompt', onBip);
    window.addEventListener('appinstalled', () => { setBip(null); setStandalone(true); });
    navigator.serviceWorker.register('/sw.js').then(async (reg) => {
      const sub = await reg.pushManager?.getSubscription().catch(() => null);
      if (!sub) return;
      const r = await fetch(`/api/push?endpoint=${encodeURIComponent(sub.endpoint)}`).then((x) => (x.ok ? x.json() : null)).catch(() => null);
      if (r?.on) {
        setOn(true);
        fetch('/api/push', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'lang', endpoint: sub.endpoint, lang: t.lang }) }).catch(() => {});
      }
    }).catch(() => {});
    return () => window.removeEventListener('beforeinstallprompt', onBip);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!ok) return null;
  const pushOk = typeof window !== 'undefined' && 'PushManager' in window && 'Notification' in window;
  const needInstallFirst = ios && !standalone; // на iPhone сповіщення працюють лише з екрана «Додому»
  if (hidden && on && standalone) return null;

  const install = async () => { if (!bip) return; await bip.prompt(); const c = await bip.userChoice.catch(() => null); if (c?.outcome === 'accepted') setStandalone(true); setBip(null); };

  const enable = async () => {
    setBusy(true); setMsg('');
    try {
      const p = await Notification.requestPermission();
      setPerm(p);
      if (p !== 'granted') { setMsg(t({ uk: 'Сповіщення заборонені в налаштуваннях браузера. Дозволь їх для murly.com.ua і спробуй ще раз.', ru: 'Уведомления запрещены в настройках браузера. Разреши их для murly.com.ua и попробуй ещё раз.', en: 'Notifications are blocked in your browser settings. Allow them for murly.com.ua and try again.' })); return; }
      const j = await fetch('/api/push').then((r) => (r.ok ? r.json() : null));
      if (!j?.key) throw new Error('key');
      const reg = await navigator.serviceWorker.ready;
      const sub = (await reg.pushManager.getSubscription()) || (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToU8(j.key) }));
      const r = await fetch('/api/push', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'subscribe', sub: sub.toJSON(), lang: t.lang }) });
      if (!r.ok) throw new Error('save');
      setOn(true);
      await fetch('/api/push', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'test', lang: t.lang }) }).catch(() => null);
      setMsg(t({ uk: 'Готово! Надіслали тестове сповіщення.', ru: 'Готово! Отправили тестовое уведомление.', en: 'Done! We sent a test notification.' }));
    } catch {
      setMsg(t({ uk: 'Не вдалося ввімкнути. Онови сторінку і спробуй ще раз.', ru: 'Не удалось включить. Обнови страницу и попробуй ещё раз.', en: 'Could not turn it on. Refresh the page and try again.' }));
    } finally { setBusy(false); }
  };

  const disable = async () => {
    setBusy(true);
    const reg = await navigator.serviceWorker.ready.catch(() => null);
    const sub = await reg?.pushManager.getSubscription().catch(() => null);
    if (sub) {
      await fetch('/api/push', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'unsubscribe', endpoint: sub.endpoint }) }).catch(() => null);
      await sub.unsubscribe().catch(() => null);
    }
    setOn(false); setBusy(false); setMsg('');
  };

  const what = who === 'student'
    ? t({ uk: 'нагадування про уроки, нова домашка й повідомлення від учителя', ru: 'напоминания об уроках, новая домашка и сообщения от учителя', en: 'lesson reminders, new homework and messages from your teacher' })
    : t({ uk: 'нагадування про уроки, здана домашка й повідомлення від учнів', ru: 'напоминания об уроках, сданная домашка и сообщения от учеников', en: 'lesson reminders, submitted homework and messages from students' });

  return (
    <div className="t-card app-card">
      <img src="/icons/icon-192.png" alt="" width={56} height={56} className="app-card__ic" />
      <div className="app-card__body">
        <h3>{t({ uk: 'Murly на телефоні', ru: 'Murly на телефоне', en: 'Murly on your phone' })}</h3>
        {!standalone && (
          bip ? (
            <p>{t({ uk: 'Додай Murly на екран телефона: відкривається як застосунок, одним дотиком.', ru: 'Добавь Murly на экран телефона: открывается как приложение, одним касанием.', en: 'Add Murly to your home screen: it opens like an app with one tap.' })}</p>
          ) : ios ? (
            <p>{t({ uk: 'Відкрий цю сторінку в Safari, натисни «Поділитися» внизу і обери «На екран «Додому»».', ru: 'Открой эту страницу в Safari, нажми «Поделиться» внизу и выбери «На экран «Домой»».', en: 'Open this page in Safari, tap Share at the bottom and choose Add to Home Screen.' })}</p>
          ) : (
            <p>{t({ uk: 'У меню браузера (три крапки) обери «Встановити застосунок» або «Додати на головний екран».', ru: 'В меню браузера (три точки) выбери «Установить приложение» или «Добавить на главный экран».', en: 'In the browser menu (three dots) choose Install app or Add to Home screen.' })}</p>
          )
        )}
        {pushOk && (
          on
            ? <p className="app-card__on"><Icon id="d-bolt" />{t({ uk: 'Сповіщення ввімкнені', ru: 'Уведомления включены', en: 'Notifications are on' })}: {what}.</p>
            : <p>{needInstallFirst
              ? t({ uk: 'На iPhone сповіщення працюють, коли Murly додано на екран «Додому». Додай і відкрий звідти.', ru: 'На iPhone уведомления работают, когда Murly добавлен на экран «Домой». Добавь и открой оттуда.', en: 'On iPhone, notifications work once Murly is on your Home Screen. Add it and open it from there.' })
              : `${t({ uk: 'Сповіщення', ru: 'Уведомления', en: 'Notifications' })}: ${what}.`}</p>
        )}
        <div className="app-card__row">
          {!standalone && bip && <button type="button" className="mu-btn mu-btn--lime" onClick={install}><Icon id="d-phone" />{t({ uk: 'Встановити', ru: 'Установить', en: 'Install' })}</button>}
          {pushOk && !on && !needInstallFirst && perm !== 'denied' && <button type="button" className="mu-btn mu-btn--lime" disabled={busy} onClick={enable}><Icon id="d-bolt" />{t({ uk: 'Увімкнути сповіщення', ru: 'Включить уведомления', en: 'Turn on notifications' })}</button>}
          {on && <button type="button" className="mu-btn" disabled={busy} onClick={disable}>{t({ uk: 'Вимкнути', ru: 'Выключить', en: 'Turn off' })}</button>}
          {on && standalone && <button type="button" className="mu-textlink app-card__hide" onClick={() => { setHidden(true); try { localStorage.setItem('murly:app-card', 'hide'); } catch { /* */ } }}>{t({ uk: 'Сховати картку', ru: 'Скрыть карточку', en: 'Hide this card' })}</button>}
        </div>
        {perm === 'denied' && !on && <p className="t-muted">{t({ uk: 'Сповіщення заблоковані. Дозволь їх у налаштуваннях браузера для murly.com.ua.', ru: 'Уведомления заблокированы. Разреши их в настройках браузера для murly.com.ua.', en: 'Notifications are blocked. Allow them in your browser settings for murly.com.ua.' })}</p>}
        {msg && <p className="t-muted" role="status">{msg}</p>}
      </div>
    </div>
  );
}
