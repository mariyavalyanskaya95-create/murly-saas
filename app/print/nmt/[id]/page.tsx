import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { auth } from '@clerk/nextjs/server';
import MockPrint from '@/components/mock/MockPrint';
import { getMock, isPaidMock } from '@/lib/mock';
import { hasNmtSet } from '@/lib/mock/access';
import MockLocked from '@/components/mock/MockLocked';
import { localizeMock } from '@/lib/mock/ru';
import { tr } from '@/lib/i18n-server';

export const dynamic = 'force-dynamic';

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await props.params;
  // назва вкладки стає назвою PDF-файлу
  return { title: { absolute: `Murly NMT English ${id}` }, robots: { index: false, follow: false } };
}

// Пробний НМТ на папері або PDF. Як і сам тест: безкоштовно після реєстрації
export default async function Page(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  const v = getMock(id);
  if (!v) notFound();
  const t = tr();
  if (isPaidMock(id)) return (await hasNmtSet()) ? <MockPrint v={localizeMock(v, t.lang)} /> : <div className="np"><MockLocked id={id} /></div>;
  const { userId } = await auth();
  if (!userId) {
    const back = encodeURIComponent(`/print/nmt/${id}`);
    return (
      <div className="np">
        <h1>{t({ uk: `Пробний НМТ, варіант ${id}: PDF для друку`, ru: `Пробный НМТ, вариант ${id}: PDF для печати`, en: `Mock NMT, test ${id}: printable PDF` })}</h1>
        <p>{t({ uk: 'Друк безкоштовний, потрібна лише реєстрація. Після неї ти одразу повернешся сюди.', ru: 'Печать бесплатная, нужна только регистрация. После неё ты сразу вернёшься сюда.', en: 'Printing is free, you only need to sign up. You will come straight back here.' })}</p>
        <p className="nb-mock__go">
          <Link href={`/sign-up?role=student&track=nmt&redirect_url=${back}`} className="mu-btn mu-btn--lime">{t({ uk: 'Зареєструватися', ru: 'Зарегистрироваться', en: 'Sign up' })}</Link>
          <Link href={`/sign-in?redirect_url=${back}`} className="mu-btn">{t({ uk: 'У мене вже є акаунт', ru: 'У меня уже есть аккаунт', en: 'I have an account' })}</Link>
        </p>
      </div>
    );
  }
  return <MockPrint v={localizeMock(v, t.lang)} />;
}
