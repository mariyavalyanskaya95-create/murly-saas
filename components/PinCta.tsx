'use client';
// «Учень? Увійти за номером»: на сторінці входу не потрібна, там є перемикач
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useT } from './LangProvider';

export default function PinCta() {
  const t = useT();
  const path = usePathname() || '';
  if (path.startsWith('/sign-in')) return null;
  return <Link href="/sign-in?by=phone" className="pin-login__cta">{t({ uk: 'Учень? Увійти за номером телефону і PIN', ru: 'Ученик? Войти по номеру телефона и PIN', en: 'Student? Log in with a phone number and PIN' })} →</Link>;
}
