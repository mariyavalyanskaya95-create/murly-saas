'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import Kit from '@/components/Kit';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';

// Якщо на сторінці щось зламалось: замість білого екрана котик і кнопка «Спробувати ще раз»
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();
  useEffect(() => {
    try {
      const w = window as unknown as { gtag?: (...a: unknown[]) => void; clarity?: (...a: unknown[]) => void };
      w.gtag?.('event', 'page_error', { page: location.pathname, digest: error.digest || '' });
      w.clarity?.('event', 'page_error');
    } catch {}
  }, [error]);
  return (
    <main className="mu-container nf">
      <div className="nf__head">
        <Kit id="st-cat-shock" className="nf__kit" />
        <div>
          <h1>{t({ uk: 'Ой, щось пішло не так.', ru: 'Ой, что-то пошло не так.', en: 'Oops, something went wrong.' })}</h1>
          <p className="mu-section__lead">{t({
            uk: 'Котик уже біжить лагодити. Спробуй ще раз, зазвичай це допомагає.',
            ru: 'Котик уже бежит чинить. Попробуй ещё раз, обычно это помогает.',
            en: 'The cat is already on it. Try again, it usually helps.',
          })}</p>
        </div>
      </div>
      <div className="nf__links">
        <button type="button" className="mu-btn mu-btn--lime" onClick={() => reset()}>
          {t({ uk: 'Спробувати ще раз', ru: 'Попробовать ещё раз', en: 'Try again' })}<span className="mu-btn__arrow"><Icon id="e-arrow" /></span>
        </button>
        <Link href="/" className="mu-btn">{t({ uk: 'На головну', ru: 'На главную', en: 'Home' })}</Link>
      </div>
    </main>
  );
}
