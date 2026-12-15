'use client';
// PDF «20 кросвордів для уроку»: після входу одразу завантаження, без входу спершу реєстрація вчителя.
import Link from 'next/link';
import { useAuth } from '@clerk/nextjs';
import Icon from '../Icon';
import { useT } from '../LangProvider';

const FILE = '/murly-20-crosswords.pdf';

export default function CrosswordPack() {
  const t = useT();
  const { isLoaded, isSignedIn } = useAuth();
  const back = '/crosswords?pack=1#pack';
  return (
    <div id="pack" className="t-card" style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap', padding: '18px 22px', background: 'var(--mu-lime)' }}>
      <div style={{ flex: '1 1 320px' }}>
        <h2 style={{ margin: '0 0 6px', fontSize: 22 }}>{t({ uk: '20 кросвордів у PDF для уроку', ru: '20 кроссвордов в PDF для урока', en: '20 crosswords as a PDF for class' })}</h2>
        <p style={{ margin: 0 }}>{t({ uk: '26 сторінок: від Animals (A1) до Phrasal verbs (B2), поле для імені учня, відповіді з перекладом наприкінці. Друкуй і роздавай.', ru: '26 страниц: от Animals (A1) до Phrasal verbs (B2), поле для имени ученика, ответы с переводом в конце. Печатай и раздавай.', en: '26 pages: from Animals (A1) to Phrasal verbs (B2), a name line for students and an answer key at the end. Print and hand out.' })}</p>
      </div>
      {isLoaded && isSignedIn ? (
        <a href={FILE} download className="mu-btn mu-btn--lg"><Icon id="e-book" />{t({ uk: 'Завантажити PDF', ru: 'Скачать PDF', en: 'Download the PDF' })}</a>
      ) : (
        <Link href={`/sign-up?role=teacher&redirect_url=${encodeURIComponent(back)}`} className="mu-btn mu-btn--lg">{t({ uk: 'Отримати безкоштовно', ru: 'Получить бесплатно', en: 'Get it free' })}</Link>
      )}
      {!(isLoaded && isSignedIn) && <p className="t-muted" style={{ margin: 0, flexBasis: '100%', fontSize: 13 }}>{t({ uk: 'Потрібен лише безкоштовний кабінет учителя. Вже є? Увійди, і кнопка стане «Завантажити».', ru: 'Нужен только бесплатный кабинет учителя. Уже есть? Войди, и кнопка станет «Скачать».', en: 'All you need is a free teacher account. Already have one? Sign in and the button turns into “Download”.' })}</p>}
    </div>
  );
}
