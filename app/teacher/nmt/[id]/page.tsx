import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMock, isPaidMock } from '@/lib/mock';
import { hasNmtSet } from '@/lib/mock/access';
import { localizeMock } from '@/lib/mock/ru';
import { mockTranslations } from '@/lib/mock/key-tr';
import { LETTERS, type MockTask } from '@/lib/mock/types';
import { tr } from '@/lib/i18n-server';

export const dynamic = 'force-dynamic';

const NAME: Record<MockTask['kind'], { uk: string; ru: string; en: string }> = {
  ads: { uk: 'Оголошення', ru: 'Объявления', en: 'Adverts' },
  reading: { uk: 'Читання, питання A-D', ru: 'Чтение, вопросы A-D', en: 'Reading A-D' },
  people: { uk: 'Тексти про людей', ru: 'Тексты о людях', en: 'People' },
  gapped: { uk: 'Текст із пропусками (фрази)', ru: 'Текст с пропусками (фразы)', en: 'Gapped text' },
  cloze: { uk: 'Пропуски: лексика / граматика', ru: 'Пропуски: лексика / грамматика', en: 'Cloze' },
};

// Пульт вчителя: усі відповіді пробного НМТ з перекладом і поясненням
export default async function TeacherNmtKey(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const t = tr();
  const raw = getMock(params.id);
  if (!raw || (isPaidMock(raw.id) && !(await hasNmtSet()))) notFound();
  const v = localizeMock(raw, t.lang);
  const T = await mockTranslations(raw, t.lang);
  const ru = (s?: string) => (s && T[s]) || '';
  let n = 0;
  return (
    <div className="t-page nk">
      <p className="muted"><Link href="/teacher/nmt">{t({ uk: 'Пробні НМТ', ru: 'Пробные НМТ', en: 'Mock NMT' })}</Link> / {t({ uk: `Варіант ${v.id}`, ru: `Вариант ${v.id}`, en: `Test ${v.id}` })}</p>
      <h1>{t({ uk: `Пульт вчителя: НМТ №${v.id}`, ru: `Пульт учителя: НМТ №${v.id}`, en: `Teacher key: NMT #${v.id}` })}</h1>
      <p className="nk-actions">
        <Link href={`/nmt/mock/${v.id}`} target="_blank" className="mu-btn mu-btn--lime t-btn-sm">{t({ uk: 'Відкрити тест', ru: 'Открыть тест', en: 'Open test' })}</Link>
      </p>
      {!Object.keys(T).length && <p className="muted">{t({ uk: 'Переклади зараз недоступні, оновіть сторінку пізніше.', ru: 'Переводы сейчас недоступны, обновите страницу позже.', en: 'Translations unavailable right now.' })}</p>}

      <div className="nk-short">
        {v.tasks.flatMap((task) => task.items.map((it) => it.answer)).map((a, i) => <span key={i}><b>{i + 1}</b>{LETTERS[a]}</span>)}
      </div>

      {v.tasks.map((task, ti) => {
        const shared = 'options' in task ? task.options : undefined;
        const used = new Set(task.items.map((it) => it.answer));
        return (
          <section key={ti} className="nk-task">
            <h2>Task {ti + 1} · {t(NAME[task.kind])}{'title' in task && task.title ? <> · {task.title} <span className="nk-tr">({ru(task.title)})</span></> : null}</h2>
            {shared && (
              <ul className="nk-opts">
                {shared.map((o, i) => (
                  <li key={i} className={used.has(i) ? '' : 'is-extra'}><b>{LETTERS[i]}</b> {o} <span className="nk-tr">{ru(o)}</span>{!used.has(i) && <em> {t({ uk: 'зайвий', ru: 'лишний', en: 'extra' })}</em>}</li>
                ))}
              </ul>
            )}
            <table className="nk-table">
              <thead><tr><th>№</th><th>{t({ uk: 'Відповідь', ru: 'Ответ', en: 'Answer' })}</th><th>{t({ uk: 'Переклад', ru: 'Перевод', en: 'Translation' })}</th><th>{t({ uk: 'Чому так', ru: 'Почему так', en: 'Why' })}</th></tr></thead>
              <tbody>
                {task.items.map((it, ii) => {
                  n++;
                  const x = it as { answer: number; why: string; q?: string; name?: string; options?: string[] };
                  const opts = x.options ?? shared ?? [];
                  const ans = opts[x.answer];
                  return (
                    <tr key={ii}>
                      <td className="nk-n">{n}{x.name ? <small>{x.name}</small> : null}</td>
                      <td>{x.q && <div className="nk-q">{x.q}<span className="nk-tr">{ru(x.q)}</span></div>}<b className="nk-a">{LETTERS[x.answer]}</b> {ans}</td>
                      <td className="nk-tr">{ru(ans)}</td>
                      <td><details><summary>{t({ uk: 'Пояснення', ru: 'Объяснение', en: 'Explain' })}</summary><p>{x.why}</p></details></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        );
      })}
    </div>
  );
}
