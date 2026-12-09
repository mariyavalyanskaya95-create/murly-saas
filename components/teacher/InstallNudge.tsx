'use client';
// Учителю на телефоні: «Додай Murly на екран». Розклад відкривається одним дотиком, як застосунок.
// Показуємо лише в браузері телефона (не в уже встановленому застосунку), можна сховати назавжди.
import { useEffect, useState } from 'react';
import Icon from '../Icon';
import { useT } from '../LangProvider';
import { track } from '@/lib/track';

type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
const KEY = 'murly:install-nudge';

export default function InstallNudge() {
  const t = useT();
  const [show, setShow] = useState(false);
  const [ios, setIos] = useState(false);
  const [bip, setBip] = useState<BIP | null>(null);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    const sa = window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
    let hidden = false; try { hidden = localStorage.getItem(KEY) === 'hide'; } catch { /* */ }
    if (sa || hidden || window.innerWidth > 760) return;
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    setShow(true);
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => null);
    const onBip = (e: Event) => { e.preventDefault(); setBip(e as BIP); };
    window.addEventListener('beforeinstallprompt', onBip);
    const done = () => { setShow(false); track('app_installed', { who: 'teacher' }); };
    window.addEventListener('appinstalled', done);
    return () => { window.removeEventListener('beforeinstallprompt', onBip); window.removeEventListener('appinstalled', done); };
  }, []);

  if (!show) return null;
  const hide = () => { setShow(false); try { localStorage.setItem(KEY, 'hide'); } catch { /* */ } };
  const install = async () => {
    if (!bip) { setHelp(true); return; }
    await bip.prompt();
    const c = await bip.userChoice.catch(() => null);
    if (c?.outcome === 'accepted') { setShow(false); track('app_installed', { who: 'teacher' }); }
    setBip(null);
  };

  return (
    <div className="t-card inst-nudge">
      <img src="/icons/icon-192.png" alt="" width={44} height={44} />
      <div className="inst-nudge__body">
        <b>{t({ uk: 'Murly на екрані телефона', ru: 'Murly на экране телефона', en: 'Murly on your home screen' })}</b>
        <span>{help || ios
          ? (ios
            ? t({ uk: 'У Safari натисни «Поділитися» внизу і обери «На екран «Додому»».', ru: 'В Safari нажми «Поделиться» внизу и выбери «На экран «Домой»».', en: 'In Safari tap Share and choose Add to Home Screen.' })
            : t({ uk: 'Меню браузера (три крапки) → «Додати на головний екран».', ru: 'Меню браузера (три точки) → «Добавить на главный экран».', en: 'Browser menu (three dots) → Add to Home screen.' }))
          : t({ uk: 'Розклад і учні одним дотиком, як у застосунку.', ru: 'Расписание и ученики одним касанием, как в приложении.', en: 'Schedule and students in one tap, like an app.' })}</span>
      </div>
      {!ios && !help && <button type="button" className="mu-btn mu-btn--lime t-btn-sm" onClick={install}><Icon id="d-phone" />{t({ uk: 'Додати', ru: 'Добавить', en: 'Add' })}</button>}
      <button type="button" className="inst-nudge__x" onClick={hide} aria-label={t({ uk: 'Сховати', ru: 'Скрыть', en: 'Hide' })}>✕</button>
    </div>
  );
}
