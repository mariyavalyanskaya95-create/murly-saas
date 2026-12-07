'use client';
import Link from 'next/link';
import { useState } from 'react';
import Icon from '../Icon';
import { Lesson, fmtDate, fmtTime, lessonLink, useTeacher } from '@/lib/teacher-store';
import { useT } from '../LangProvider';
import SeriesTools from './SeriesTools';
import { useAgendaMarks } from '../agenda/marks';

export default function LessonRow({ l, showStudent = true, showDate = true }: { l: Lesson; showStudent?: boolean; showDate?: boolean }) {
  const t = useT();
  const { data, setLessonStatus, addLessons } = useTeacher();
  const [dup, setDup] = useState<string | null>(null); // дата для копії заняття
  const [more, setMore] = useState(false); // рідкісні дії сховані під «Ще»
  const [dupMsg, setDupMsg] = useState('');
  const marks = useAgendaMarks();
  const planN = marks[l.id] || 0;
  const st = data.students.find((s) => s.id === l.studentId);
  const link = lessonLink(data, l);
  // Час у поясі учня, якщо він інший, ніж у тебе
  const theirs = (() => { if (!st?.tz) return null; try { const loc = t.lang === 'en' ? 'en-GB' : t.lang === 'ru' ? 'ru-RU' : 'uk-UA'; const o = { hour: '2-digit', minute: '2-digit' } as const; const a = new Date(l.start).toLocaleTimeString(loc, { ...o, timeZone: st.tz }); return a !== new Date(l.start).toLocaleTimeString(loc, o) ? a : null; } catch { return null; } })();
  const past = new Date(l.start).getTime() + l.duration * 60000 < Date.now();
  const started = new Date(l.start).getTime() <= Date.now(); // «був / не прийшов» можна відмітити тільки коли урок уже почався

  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const openDup = () => { const d = new Date(l.start); d.setDate(d.getDate() + 7); setDup(iso(d)); };
  const makeDup = () => {
    if (!dup) return;
    const s0 = new Date(l.start);
    const [y, m, dd] = dup.split('-').map(Number);
    const n = new Date(y, m - 1, dd, s0.getHours(), s0.getMinutes());
    const ok = addLessons({ studentId: l.studentId, start: n.toISOString(), duration: l.duration, topic: l.topic, link: l.link, groupId: l.groupId });
    const when = n.toLocaleDateString(t.lang === 'en' ? 'en-GB' : t.lang === 'ru' ? 'ru-RU' : 'uk-UA', { weekday: 'short', day: 'numeric', month: 'short' });
    setDupMsg(ok ? t({ uk: `Готово: копія на ${when}.`, ru: `Готово: копия на ${when}.`, en: `Done: copy on ${when}.` }) : t({ uk: `На ${when} у учня вже є заняття о цій порі.`, ru: `На ${when} у ученика уже есть занятие в это время.`, en: `There is already a lesson then on ${when}.` }));
    setDup(null);
  };

  return (
    <div className={`t-lesson is-${l.status}`}>
      <div className="t-lesson__time">
        <b>{fmtTime(l.start, t.lang)}</b>
        {theirs && <span className="t-lesson__tz" title={st?.tz}>{t({ uk: 'в учня', ru: 'у ученика', en: 'their time' })} {theirs}</span>}
        {showDate && <span>{fmtDate(l.start, t.lang)}</span>}
        <span>{l.duration} {t({ uk: 'хв', ru: 'мин', en: 'min' })}</span>
      </div>
      <div className="t-lesson__info">
        {showStudent && st && <Link href={`/teacher/students/${st.id}`} className="t-lesson__name"><span className={`t-dot t-dot--${st.color}`} />{st.name}</Link>}
        {l.groupId && (() => { const g = (data.groups ?? []).find((x) => x.id === l.groupId); return g ? <Link href="/teacher/groups" className="t-tag t-tag--group">{t({ uk: 'Група', ru: 'Группа', en: 'Group' })}: {g.name}</Link> : null; })()}
        {l.trial && <span className="t-tag t-tag--trial">{l.trial === 'free' ? t({ uk: 'Пробний, безкоштовний', ru: 'Пробный, бесплатный', en: 'Trial, free' }) : t({ uk: 'Пробний, платний', ru: 'Пробный, платный', en: 'Trial, paid' })}</span>}
        {l.topic && <span className="t-lesson__topic">{l.topic}</span>}
        {l.status === 'done' && <span className="t-tag t-tag--done">{t({ uk: 'Відбувся', ru: 'Состоялся', en: 'Took place' })}</span>}
        {l.status === 'missed' && <span className="t-tag t-tag--late">{t({ uk: 'Не прийшов', ru: 'Не пришёл', en: 'No-show' })}</span>}
        {l.status === 'charged' && <span className="t-tag t-tag--late">{t({ uk: 'Не прийшов, оплата списана', ru: 'Не пришёл, оплата списана', en: 'No-show, charged' })}</span>}
        {l.status === 'cancelled' && <span className="t-tag">{t({ uk: 'Скасовано', ru: 'Отменён', en: 'Cancelled' })}</span>}
        {l.status === 'planned' && past && <span className="t-tag t-tag--warn">{t({ uk: 'Познач, чи був урок', ru: 'Отметь, был ли урок', en: 'Mark what happened' })}</span>}
      </div>
      <div className="t-lesson__actions">
        {(l.status === 'planned' || planN > 0) && (
          <Link href={`/teacher/agenda/${l.id}`} className={`mu-btn t-btn-sm ag-btn ${planN ? 'has-plan' : ''}`} title={t({ uk: 'Що буде на уроці: посилання, картинки, файли', ru: 'Что будет на уроке: ссылки, картинки, файлы', en: 'What the lesson includes: links, images, files' })}>
            <Icon id="e-board" />{planN ? t({ uk: `План · ${planN}`, ru: `План · ${planN}`, en: `Plan · ${planN}` }) : t({ uk: '+ План', ru: '+ План', en: '+ Plan' })}
          </Link>
        )}
        {l.status === 'planned' && link && !past && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="mu-btn mu-btn--lime t-btn-sm"><Icon id="d-phone" />{t({ uk: 'Дзвінок', ru: 'Звонок', en: 'Call' })}</a>
        )}
        {l.status === 'planned' && (
          <span className="t-lesson__st">
            {started && <button className="mu-btn t-btn-sm t-st--done" onClick={() => setLessonStatus(l.id, 'done')} title={t({ uk: 'Урок відбувся', ru: 'Урок состоялся', en: 'The lesson took place' })}>{t({ uk: 'Був', ru: 'Был', en: 'Done' })}</button>}
            {started && <button className="mu-btn t-btn-sm t-st--missed" onClick={() => setLessonStatus(l.id, 'missed')} title={t({ uk: 'Учень не прийшов, оплату не списуємо', ru: 'Ученик не пришёл, оплату не списываем', en: 'No-show, not charged' })}>{t({ uk: 'Не прийшов', ru: 'Не пришёл', en: 'No-show' })}</button>}
            {started && <button className="mu-btn t-btn-sm t-st--missed" onClick={() => setLessonStatus(l.id, 'charged')} title={t({ uk: 'Учень забув або не попередив: урок оплачується', ru: 'Ученик забыл или не предупредил: урок оплачивается', en: 'Forgot or did not warn: the lesson is charged' })}>{t({ uk: 'Пропуск з оплатою', ru: 'Пропуск с оплатой', en: 'Charged no-show' })}</button>}
            <button className="mu-btn t-btn-sm" onClick={() => setLessonStatus(l.id, 'cancelled')} title={t({ uk: 'Урок скасовано', ru: 'Урок отменён', en: 'The lesson was cancelled' })}>{t({ uk: 'Скасовано', ru: 'Отменён', en: 'Cancelled' })}</button>
          </span>
        )}
        {l.status !== 'planned' && (
          <button className="t-icon-btn" onClick={() => setLessonStatus(l.id, 'planned')} aria-label={t({ uk: 'Змінити статус', ru: 'Изменить статус', en: 'Change status' })} title={t({ uk: 'Змінити статус', ru: 'Изменить статус', en: 'Change status' })}>↺</button>
        )}
        <button type="button" className={`t-icon-btn t-more-btn ${more ? 'is-on' : ''}`} onClick={() => setMore(!more)} aria-expanded={more} title={t({ uk: 'Ще дії: копія, перенести, видалити', ru: 'Ещё действия: копия, перенести, удалить', en: 'More: copy, move, delete' })}>⋯</button>
        {more && (
          <div className="t-lesson__more">
          {dup === null
            ? <button className="t-icon-btn" onClick={openDup} aria-label={t({ uk: 'Дублювати заняття', ru: 'Дублировать занятие', en: 'Duplicate lesson' })} title={t({ uk: 'Дублювати: той самий час в інший день', ru: 'Дублировать: то же время в другой день', en: 'Duplicate: same time, another day' })}>⧉</button>
            : (
              <span className="t-dup">
                <input type="date" value={dup} onChange={(e) => setDup(e.target.value)} aria-label={t({ uk: 'Дата копії', ru: 'Дата копии', en: 'Copy date' })} />
                <button className="mu-btn mu-btn--lime t-btn-sm" onClick={makeDup}>{t({ uk: 'Додати', ru: 'Добавить', en: 'Add' })} {fmtTime(l.start, t.lang)}</button>
                <button className="t-icon-btn" onClick={() => setDup(null)} aria-label={t({ uk: 'Скасувати', ru: 'Отмена', en: 'Cancel' })}>✕</button>
              </span>
            )}
          {dupMsg && <span className="wg-msg" role="status">{dupMsg}</span>}
          <SeriesTools ls={[l]} />
          </div>
        )}
      </div>
    </div>
  );
}
