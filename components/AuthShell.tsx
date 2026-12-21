import Link from 'next/link';
import { ClerkLoading } from '@clerk/nextjs';
import Icon from './Icon';
import { LangSwitch } from './LangProvider';
import Kit from '@/components/Kit';
import RememberedLogin from './RememberedLogin';
import LoginTabs from './LoginTabs';
import PinCta from './PinCta';

// Вхід і реєстрація на весь екран: ліворуч яскрава панель Murly, праворуч форма
export default function AuthShell({ title, lead, points, aside, children, pinLink = true }: {
  title: React.ReactNode; lead?: string; pinLink?: boolean;
  points: { icon: string; text: string }[];
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="auth-split">
      <aside className="auth-split__brand">
        <Link href="/" className="mu-logo auth-split__logo">MUR<Kit id="st-cat-blep" className="mu-logo__cat" />LY</Link>
        <h1>{title}</h1>
        {lead && <p className="auth-split__lead">{lead}</p>}
        <ul className="auth-split__points">
          {points.map((p) => (
            <li key={p.text}><span className="auth-split__ic"><Icon id={p.icon} /></span>{p.text}</li>
          ))}
        </ul>
        {aside}
        <Icon id="c-cat-sit" className="mu-ic auth-split__cat" />
      </aside>
      <main className="auth-split__main">
        <div className="auth-split__top"><LangSwitch /></div>
        <div className="auth-split__form">
          <RememberedLogin />
          {pinLink && <PinCta />}
          <LoginTabs>{children}</LoginTabs>
        </div>
      </main>
    </div>
  );
}

// Вигляд форми Clerk у стилі Murly: без зайвої картки, на всю ширину колонки
export const clerkLook = {
  elements: {
    rootBox: { width: '100%' },
    cardBox: { width: '100%', maxWidth: '100%', boxShadow: 'none', border: '0', background: 'transparent' },
    card: { width: '100%', boxShadow: 'none', background: 'transparent', padding: '8px 0', border: '0' },
    header: { textAlign: 'left', alignItems: 'flex-start' },
    headerTitle: { fontSize: '30px', lineHeight: '1.15', fontFamily: 'Unbounded, Boldonse, Arial Black, sans-serif', fontWeight: '400' },
    headerSubtitle: { fontSize: '15px' },
    formButtonPrimary: { background: '#1B2140', color: '#AFC3F0', borderRadius: '999px', height: '48px', fontSize: '15px', textTransform: 'none', boxShadow: '0 3px 0 #1A1A1A' },
    formFieldInput: { height: '46px', borderRadius: '14px', border: '2px solid #1A1A1A', background: '#fff' },
    socialButtonsBlockButton: { height: '46px', borderRadius: '14px', border: '2px solid #1A1A1A', background: '#fff' },
    footer: { background: 'transparent' },
  },
};

// Поки форма Clerk вантажиться (на телефоні це кілька секунд), показуємо контур форми, а не порожнє місце
export function AuthWait({ label }: { label: string }) {
  return (
    <ClerkLoading>
      <div className="auth-wait" role="status" aria-live="polite">
        <span className="auth-wait__btn" />
        <span className="auth-wait__line" />
        <span className="auth-wait__field" />
        <span className="auth-wait__field" />
        <span className="auth-wait__btn auth-wait__btn--ink" />
        <small>{label}</small>
      </div>
    </ClerkLoading>
  );
}
