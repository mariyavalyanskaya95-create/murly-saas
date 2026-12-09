'use client';
// Переїзд з Edvibe, ProgressMe чи таблиці: учні списком, по одному в рядку.
// «Ім'я, телефон, рівень»: телефон і рівень необов'язкові. Хто з телефоном, одразу отримує вхід за номером і PIN.
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useTeacher } from '@/lib/teacher-store';
import { normPhone, randomPin, validPhone } from '@/lib/pin-login';
import { track } from '@/lib/track';
import { useT } from '../LangProvider';

const LEVEL = /(?<![\p{L}\d])(A1|A2|B1|B2|C1|C2|НМТ|NMT)(?![\p{L}\d])/iu;

type Row = { name: string; phone: string; level: string };

export function parseStudents(text: string, def: string): Row[] {
  return text.split(/\r?\n/).map((line) => {
    let rest = line.replace(/\t/g, ',').trim();
    if (!rest) return null;
    const lv = rest.match(LEVEL);
    if (lv) rest = rest.replace(lv[0], ' ');
    const ph = rest.match(/\+?\d[\d\s()-]{8,}\d/);
    if (ph) rest = rest.replace(ph[0], ' ');
    const name = rest.replace(/[,;|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!name) return null;
    const phone = ph ? normPhone(ph[0]) : '';
    const level = lv ? (/nmt|нмт/i.test(lv[0]) ? 'НМТ' : lv[0].toUpperCase()) : def;
    return { name, phone: validPhone(phone) ? phone : '', level };
  }).filter(Boolean).slice(0, 100) as Row[];
}

export default function StudentImport({ onDone }: { onDone?: () => void }) {
  const t = useT();
  const { addStudent, setLogin, flush } = useTeacher();
  const [text, setText] = useState('');
  const [level, setLevel] = useState('A2');
  const [price, setPrice] = useState('400');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ n: number; pins: number; failed: string[] } | null>(null);
  const rows = useMemo(() => parseStudents(text, level), [text, level]);

  const go = async () => {
    if (!rows.length || busy) return;
    setBusy(true);
    const made = rows.map((r) => ({ r, id: addStudent({ name: r.name, level: r.level, price: Number(price) || 0, payMode: 'pre', adult: false, nmt: r.level === 'НМТ', contact: r.phone ? `+${r.phone}` : undefined }) }));
    await flush();
    let pins = 0; const failed: string[] = [];
    for (const { r, id } of made) {
      if (!r.phone || !id) continue;
      let res = await setLogin(id, r.phone, randomPin());
      if (!res.ok && res.error === 'pin_taken') res = await setLogin(id, r.phone, randomPin());
      if (res.ok) pins++; else failed.push(r.name);
    }
    track('import_students', { n: made.length });
    setDone({ n: made.length, pins, failed });
    setText(''); setBusy(false);
  };

  if (done) return (
    <div className="t-import__done" role="status">
      <p><b>{t({ uk: `Додано учнів: ${done.n}.`, ru: `Добавлено учеников: ${done.n}.`, en: `Students added: ${done.n}.` })}</b>{done.pins > 0 && ' ' + t({ uk: `${done.pins} з них уже мають вхід за номером і PIN.`, ru: `У ${done.pins} из них уже есть вход по номеру и PIN.`, en: `${done.pins} of them can already log in with phone and PIN.` })}</p>
      {done.failed.length > 0 && <p className="t-neg">{t({ uk: 'Не вдалося дати вхід: ', ru: 'Не удалось дать вход: ', en: 'Could not set a login for: ' })}{done.failed.join(', ')}. {t({ uk: 'Відкрий картку учня і задай номер там.', ru: 'Открой карточку ученика и задай номер там.', en: 'Open the student card and set the phone there.' })}</p>}
      <p>{t({ uk: 'Далі відкрий учня і натисни «Копіювати повідомлення для учня»: там номер, PIN і посилання.', ru: 'Дальше открой ученика и нажми «Копировать сообщение для ученика»: там номер, PIN и ссылка.', en: 'Next, open a student and press “Copy the message for the student”: it has the phone, PIN and link.' })}</p>
      <div className="t-form__actions"><Link href="/teacher/students" className="mu-btn mu-btn--lime" onClick={() => { setDone(null); onDone?.(); }}>{t({ uk: 'До учнів', ru: 'К ученикам', en: 'To students' })}</Link></div>
    </div>
  );

  return (
    <div className="t-import">
      <p className="t-muted">{t({ uk: 'Один учень у рядку: ім’я, телефон, рівень. Телефон і рівень можна не писати. Можна вставити стовпці з таблиці.', ru: 'Один ученик в строке: имя, телефон, уровень. Телефон и уровень можно не писать. Можно вставить столбцы из таблицы.', en: 'One student per line: name, phone, level. Phone and level are optional. You can paste columns from a spreadsheet.' })}</p>
      <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} placeholder={'Софія, +380 67 123 45 67, A2\nМаксим, 0501234567, B1\nОлена'} aria-label={t({ uk: 'Список учнів', ru: 'Список учеников', en: 'Student list' })} />
      <div className="t-form">
        <label>{t({ uk: 'Рівень, якщо не вказано', ru: 'Уровень, если не указан', en: 'Level if not given' })}<select value={level} onChange={(e) => setLevel(e.target.value)}>{['A1', 'A2', 'B1', 'B2', 'C1', 'НМТ'].map((l) => <option key={l}>{l}</option>)}</select></label>
        <label>{t({ uk: 'Ціна заняття, ₴', ru: 'Цена занятия, ₴', en: 'Price per lesson, ₴' })}<input type="number" min="0" step="10" value={price} onChange={(e) => setPrice(e.target.value)} /></label>
      </div>
      {rows.length > 0 && (
        <ul className="t-import__list">
          {rows.map((r, i) => <li key={i}><b>{r.name}</b><span>{r.level}</span><span>{r.phone ? `+${r.phone}` : t({ uk: 'без телефону', ru: 'без телефона', en: 'no phone' })}</span></li>)}
        </ul>
      )}
      <div className="t-form__actions">
        <button type="button" className="mu-btn mu-btn--lime" disabled={!rows.length || busy} onClick={go}>
          {busy ? '…' : rows.length ? t({ uk: `Додати учнів: ${rows.length}`, ru: `Добавить учеников: ${rows.length}`, en: `Add ${rows.length} students` }) : t({ uk: 'Додати учнів', ru: 'Добавить учеников', en: 'Add students' })}
        </button>
      </div>
    </div>
  );
}
