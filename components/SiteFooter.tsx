import Link from 'next/link';
import { SOCIALS } from '@/lib/seo';
import Icon from './Icon';
import { LangSwitch } from './LangProvider';
import { tr } from '@/lib/i18n-server';
import Kit from '@/components/Kit';
import FreeNote from '@/components/FreeNote';
import FullSiteToggle from '@/components/FullSiteToggle';
import { LEGAL } from '@/lib/legal-config';
import { LEGAL_DOCS } from '@/lib/legal';

export default function SiteFooter({ note = true, fullToggle = true }: { note?: boolean; fullToggle?: boolean } = {}) {
  const t = tr();
  return (
    <>
    {note && <FreeNote />}
    <footer className="mu-footer">
      <div className="mu-container">
        <div className="mu-footer__grid">
          <div>
            <div className="mu-logo">MUR<Kit id="st-cat-blep" className="mu-logo__cat" />LY</div>
            <p>{t({
              uk: 'Онлайн-платформа англійської для дітей, підлітків і дорослих. Кабінети для вчителя й учня.',
              ru: 'Онлайн-платформа английского для детей, подростков и взрослых. Кабинеты для учителя и ученика.',
              en: 'An online English platform for kids, teens and adults. Dashboards for teachers and students.',
            })}</p>
            <LangSwitch className="mu-lang--footer" />
          </div>
          <div>
            <h4 aria-level={2}>Murly</h4>
            <ul>
              <li><Link href="/#students">{t({ uk: 'Учням', ru: 'Ученикам', en: 'Students' })}</Link></li>
              <li><Link href="/for-teachers">{t({ uk: 'Вчителям', ru: 'Учителям', en: 'Teachers' })}</Link></li>
              <li><Link href="/for-parents">{t({ uk: 'Батькам', ru: 'Родителям', en: 'Parents' })}</Link></li>
              <li><Link href="/pricing">{t({ uk: 'Тарифи', ru: 'Тарифы', en: 'Pricing' })}</Link></li>
              <li><Link href="/shop">{t({ uk: 'Магазин', ru: 'Магазин', en: 'Shop' })}</Link></li>
              <li><Link href="/blog">{t({ uk: 'Блог', ru: 'Блог', en: 'Blog' })}</Link></li>
              <li><Link href="/about">{t({ uk: 'Про нас', ru: 'О нас', en: 'About us' })}</Link></li>
              <li><Link href="/contact">{t({ uk: 'Контакти', ru: 'Контакты', en: 'Contact' })}</Link></li>
            </ul>
          </div>
          <div>
            <h4 aria-level={2}>{t({ uk: 'Вчитися', ru: 'Учиться', en: 'Learn' })}</h4>
            <ul>
              <li><Link href="/level-test">{t({ uk: 'Тест на рівень', ru: 'Тест на уровень', en: 'Level test' })}</Link></li>
              <li><Link href="/grammar">{t({ uk: 'Граматика', ru: 'Грамматика', en: 'Grammar' })}</Link></li>
              <li><Link href="/irregular-verbs">{t({ uk: 'Неправильні дієслова', ru: 'Неправильные глаголы', en: 'Irregular verbs' })}</Link></li>
              <li><Link href="/read">{t({ uk: 'Читати і слухати', ru: 'Читать и слушать', en: 'Read and listen' })}</Link></li>
              <li><Link href="/games">{t({ uk: 'Ігри', ru: 'Игры', en: 'Games' })}</Link></li>
              <li><Link href="/challenge">{t({ uk: 'Челендж на канікули', ru: 'Челлендж на каникулы', en: 'Holiday challenge' })}</Link></li>
            </ul>
          </div>
          <div>
            <h4 aria-level={2}>{t({ uk: 'Для уроку', ru: 'Для урока', en: 'For lessons' })}</h4>
            <ul>
              <li><Link href="/lessons">{t({ uk: 'Готові уроки', ru: 'Готовые уроки', en: 'Ready lessons' })}</Link></li>
              <li><Link href="/christmas">{t({ uk: 'Різдво й Новий рік', ru: 'Рождество и Новый год', en: 'Christmas and New Year' })}</Link></li>
              <li><Link href="/activities">{t({ uk: 'Розмовні activities', ru: 'Разговорные activities', en: 'Speaking activities' })}</Link></li>
              <li><Link href="/blog/temy-dlya-rozmovy-anglijskoyu">{t({ uk: 'Розмовні теми', ru: 'Темы для разговора', en: 'Speaking topics' })}</Link></li>
              <li><Link href="/tongue-twisters">{t({ uk: 'Скоромовки', ru: 'Скороговорки', en: 'Tongue twisters' })}</Link></li>
            </ul>
          </div>
          <div>
            <h4 aria-level={2}>{t({ uk: 'НМТ', ru: 'НМТ', en: 'NMT' })}</h4>
            <ul>
              <li><Link href="/nmt/english">{t({ uk: 'НМТ з англійської 2027', ru: 'НМТ по английскому 2027', en: 'NMT English 2027' })}</Link></li>
              <li><Link href="/nmt/mock">{t({ uk: 'Пробні НМТ', ru: 'Пробные НМТ', en: 'Mock NMT tests' })}</Link></li>
              <li><Link href="/nmt/calculator">{t({ uk: 'Калькулятор балів', ru: 'Калькулятор баллов', en: 'Score calculator' })}</Link></li>
              <li><Link href="/bonus/nmt-checklist">{t({ uk: 'Чек-листи НМТ', ru: 'Чек-листы НМТ', en: 'NMT checklists' })}</Link></li>
              <li><Link href="/bonus/100-words">{t({ uk: '100 слів для НМТ', ru: '100 слов для НМТ', en: '100 NMT words' })}</Link></li>
            </ul>
          </div>
        </div>
        <details className="mu-footer__more">
          <summary>{t({ uk: 'Популярні теми', ru: 'Популярные темы', en: 'Popular topics' })}</summary>
          <ul>
            <li><Link href="/grammar-book/beginner/am-is-are">{t({ uk: 'Am, is, are: правило', ru: 'Am, is, are: правило', en: 'Am, is, are rule' })}</Link></li>
            <li><Link href="/lessons/gr-have-you-ever">{t({ uk: 'Have you ever: приклади', ru: 'Have you ever: примеры', en: 'Have you ever examples' })}</Link></li>
            <li><Link href="/grammar/trainer">{t({ uk: 'Тренажери граматики', ru: 'Тренажёры грамматики', en: 'Grammar trainers' })}</Link></li>
            <li><Link href="/grammar/present-simple">Present Simple</Link></li>
            <li><Link href="/grammar/present-continuous">Present Continuous</Link></li>
            <li><Link href="/grammar/past-simple">Past Simple</Link></li>
            <li><Link href="/grammar/present-perfect">Present Perfect</Link></li>
            <li><Link href="/grammar/passive-voice">Passive Voice</Link></li>
            <li><Link href="/grammar/comparatives-superlatives">{t({ uk: 'Ступені порівняння', ru: 'Степени сравнения', en: 'Comparatives' })}</Link></li>
            <li><Link href="/grammar/articles">{t({ uk: 'Артиклі a, an, the', ru: 'Артикли a, an, the', en: 'Articles a, an, the' })}</Link></li>
            <li><Link href="/learn/listening?level=A1">Listening A1</Link></li>
            <li><Link href="/learn/listening?level=A2">Listening A2</Link></li>
            <li><Link href="/learn/listening?level=B1">Listening B1</Link></li>
            <li><Link href="/bonus/verbs-30">{t({ uk: 'Дієслова за 30 днів', ru: 'Глаголы за 30 дней', en: 'Verbs in 30 days' })}</Link></li>
            <li><Link href="/practice">{t({ uk: 'Діалоги й тексти', ru: 'Диалоги и тексты', en: 'Dialogues and texts' })}</Link></li>
            <li><Link href="/baby-english">{t({ uk: 'Англійська з малюком', ru: 'Английский с малышом', en: 'English with little ones' })}</Link></li>
            <li><Link href="/?tour=site">{t({ uk: 'Як користуватися сайтом', ru: 'Как пользоваться сайтом', en: 'How to use the site' })}</Link></li>
            <li><Link href="/thanks">{t({ uk: 'Подякувати Murly', ru: 'Сказать спасибо', en: 'Say thanks' })}</Link></li>
          </ul>
        </details>
        {/* телефон: замість 40 посилань стовпчиком коротка сітка головних розділів */}
        <nav className="mu-footer__mob" aria-label={t({ uk: 'Розділи', ru: 'Разделы', en: 'Sections' })}>
          <Link href="/lessons">{t({ uk: 'Уроки', ru: 'Уроки', en: 'Lessons' })}</Link>
          <Link href="/read">{t({ uk: 'Читати', ru: 'Читать', en: 'Read' })}</Link>
          <Link href="/grammar">{t({ uk: 'Граматика', ru: 'Грамматика', en: 'Grammar' })}</Link>
          <Link href="/level-test">{t({ uk: 'Тест на рівень', ru: 'Тест на уровень', en: 'Level test' })}</Link>
          <Link href="/games">{t({ uk: 'Ігри', ru: 'Игры', en: 'Games' })}</Link>
          <Link href="/nmt">{t({ uk: 'НМТ', ru: 'НМТ', en: 'NMT' })}</Link>
          <Link href="/shop">{t({ uk: 'Магазин', ru: 'Магазин', en: 'Shop' })}</Link>
          <Link href="/for-teachers">{t({ uk: 'Вчителям', ru: 'Учителям', en: 'Teachers' })}</Link>
          <Link href="/contact">{t({ uk: 'Контакти', ru: 'Контакты', en: 'Contact' })}</Link>
        </nav>
        {(
          <div className="mu-footer__legal">
            {Object.values(LEGAL_DOCS).filter((d) => LEGAL.ready || d.public).map((d) => (
              <Link key={d.id} href={d.href}>{t(d.title)}</Link>
            ))}
          </div>
        )}
        {fullToggle && <FullSiteToggle className="mu-fullsite--footer" />}
        <div className="mu-footer__social">
          {SOCIALS.map((x) => <a key={x.name} href={x.url} target="_blank" rel="me noopener">{x.name}</a>)}
        </div>
        <div className="mu-footer__bottom">
          <Icon id="c-cat-sleep" className="mu-ic mu-ic--sleep" />© {new Date().getFullYear()} Murly{t({ uk: ' (Мурлі)', ru: ' (Мурли)', en: '' })} · {t({ uk: 'Зроблено в Україні', ru: 'Сделано в Украине', en: 'Made in Ukraine' })}
        </div>
      </div>
    </footer>
    </>
  );
}
