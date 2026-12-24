import type { Metadata } from 'next';
import { alt } from '@/lib/seo';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import ShopPromo from '@/components/shop/ShopPromo';
import MockTest from '@/components/mock/MockTest';
import MockPultButton from '@/components/mock/MockPultButton';
import { getMock, FREE, isPaidMock } from '@/lib/mock';
import { hasNmtSet } from '@/lib/mock/access';
import MockLocked from '@/components/mock/MockLocked';
import { localizeMock } from '@/lib/mock/ru';
import { tr } from '@/lib/i18n-server';
import { auth } from '@clerk/nextjs/server';
import { isTeacher } from '@/lib/student-data';

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const params = await props.params;
  const t = tr();
  return {
    title: t({ uk: `Пробний НМТ з англійської, варіант ${params.id}`, ru: `Пробный НМТ по английскому, вариант ${params.id}`, en: `NMT English mock test ${params.id}` }),
    description: t({ uk: `Пробний НМТ з англійської онлайн, варіант ${params.id}: 32 завдання у форматі іспиту, таймер і пояснення «Чому так?» до кожної відповіді.${FREE.includes(params.id) ? ' Безкоштовно після реєстрації.' : ''}`, ru: `Пробный НМТ по английскому онлайн, вариант ${params.id}: 32 задания в формате экзамена, таймер и объяснение «Почему так?» к каждому ответу.${FREE.includes(params.id) ? ' Бесплатно после регистрации.' : ''}`, en: `NMT English mock test ${params.id} online: 32 exam-style questions, a timer and a «Why?» explanation for every answer.${FREE.includes(params.id) ? ' Free after sign-up.' : ''}` }),
    alternates: alt(`/nmt/mock/${params.id}`),
    ...(isPaidMock(params.id) ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function MockPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const t = tr();
  const v = getMock(params.id);
  if (!v) notFound();
  const paid = isPaidMock(v.id);
  const open = !paid || (await hasNmtSet());
  // вчителю кнопка на пульт з відповідями й перекладами
  const { userId } = await auth();
  const teacher = userId ? await isTeacher(userId).catch(() => false) : false;
  return (
    <>
      <SiteNav />
      <div className="mu-container mk-inner" style={{ padding: '28px 0 60px' }}>
        <p className="muted" style={{ margin: '0 0 6px' }}><Link href="/nmt/mock">{t({ uk: 'Пробний НМТ', ru: 'Пробный НМТ', en: 'Mock NMT' })}</Link> / {t({ uk: `Варіант ${v.id}`, ru: `Вариант ${v.id}`, en: `Test ${v.id}` })}</p>
        <h1 style={{ margin: '0 0 16px', fontSize: 'clamp(28px, 4vw, 44px)' }}>{t({ uk: `Пробний НМТ з англійської, варіант ${v.id}`, ru: `Пробный НМТ по английскому, вариант ${v.id}`, en: `NMT English mock test ${v.id}` })}</h1>
        {!open ? <MockLocked id={v.id} /> : (
        <div data-free={paid ? '' : undefined}>
        {teacher && <p style={{ margin: '0 0 14px' }}><MockPultButton id={v.id} /></p>}
        <p className="mk-tools"><Link href={`/print/nmt/${v.id}`} className="mu-btn" target="_blank">{t({ uk: 'Роздрукувати або зберегти PDF', ru: 'Распечатать или сохранить PDF', en: 'Print or save as PDF' })}</Link></p>
        <MockTest v={localizeMock(v, t.lang)} />
        </div>
        )}
      </div>
      {!paid && <ShopPromo id="nmt-all" />}
      <SiteFooter />
    </>
  );
}
