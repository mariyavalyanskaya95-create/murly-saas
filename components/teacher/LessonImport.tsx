'use client';
// «Урок зі свого файлу»: Word, PDF, картинки або вставлений текст → готовий урок у конструкторі
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTeacher } from '@/lib/teacher-store';
import { uploadFile } from '@/lib/upload';
import { htmlToPieces, piecesToBlocks, textToPieces, type Piece } from '@/lib/lesson-import';
import { uid, type Block } from '@/lib/lesson';
import { useT } from '../LangProvider';

export default function LessonImport({ onClose }: { onClose: () => void }) {
  const t = useT();
  const router = useRouter();
  const { addPlan } = useTeacher();
  const [text, setText] = useState('');
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');

  const save = (title: string, blocks: Block[]) => {
    if (!blocks.length) { setErr(t({ uk: 'У файлі не знайшлося тексту. Спробуй інший файл або встав текст.', ru: 'В файле не нашлось текста. Попробуй другой файл или вставь текст.', en: 'No text found in the file. Try another file or paste the text.' })); setBusy(''); return; }
    const id = addPlan({ title: title.slice(0, 90) || t({ uk: 'Мій урок', ru: 'Мой урок', en: 'My lesson' }), level: 'A2', age: 'teens', color: 'sky', blocks });
    router.push(`/teacher/lessons/${id}`);
  };

  const fromFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setErr('');
    const blocks: Block[] = [];
    let title = '';
    try {
      for (const f of Array.from(files).slice(0, 10)) {
        const name = f.name.replace(/\.[^.]+$/, '');
        title = title || name;
        setBusy(t({ uk: `Обробляю ${f.name}…`, ru: `Обрабатываю ${f.name}…`, en: `Processing ${f.name}…` }));
        if (/\.docx$/i.test(f.name)) {
          const mammoth = (await import('mammoth')).default;
          const { value } = await mammoth.convertToHtml({ arrayBuffer: await f.arrayBuffer() }, {
            convertImage: mammoth.images.imgElement(async (img: { contentType: string; readAsArrayBuffer: () => Promise<ArrayBuffer> }) => {
              const file = new File([await img.readAsArrayBuffer()], `img.${img.contentType.split('/')[1] || 'png'}`, { type: img.contentType });
              const r = await uploadFile(file);
              return { src: 'url' in r ? r.url : '' };
            }),
          });
          blocks.push(...piecesToBlocks(htmlToPieces(value)));
        } else if (/\.(txt|md)$/i.test(f.name)) {
          blocks.push(...piecesToBlocks(textToPieces(await f.text())));
        } else if (/\.pdf$/i.test(f.name) || f.type.startsWith('image/')) {
          const r = await uploadFile(f);
          if ('error' in r) throw new Error(r.error);
          blocks.push(f.type.startsWith('image/') ? { id: uid(), type: 'image', url: r.url } : { id: uid(), type: 'pdf', url: r.url, name: f.name });
        } else if (/\.doc$/i.test(f.name)) {
          throw new Error(t({ uk: 'Старий формат .doc: збережи файл у Word як .docx і завантаж ще раз.', ru: 'Старый формат .doc: сохрани файл в Word как .docx и загрузи ещё раз.', en: 'Old .doc format: save it as .docx in Word and upload again.' }));
        } else {
          throw new Error(t({ uk: `Цей формат поки не підтримується: ${f.name}`, ru: `Этот формат пока не поддерживается: ${f.name}`, en: `This format is not supported yet: ${f.name}` }));
        }
      }
      save(title, blocks);
    } catch (e) {
      setErr(e instanceof Error ? e.message : t({ uk: 'Не вдалося прочитати файл.', ru: 'Не удалось прочитать файл.', en: 'Could not read the file.' }));
      setBusy('');
    }
  };

  const fromText = () => {
    const pieces: Piece[] = textToPieces(text);
    save(pieces[0]?.kind === 'p' ? pieces[0].text : '', piecesToBlocks(pieces));
  };

  return (
    <section className="t-card">
      <h2>{t({ uk: 'Урок зі свого файлу', ru: 'Урок из своего файла', en: 'A lesson from your own file' })}</h2>
      <p className="t-muted" style={{ marginTop: 0 }}>{t({
        uk: 'Завантажте Word (.docx), PDF або картинки. Сайт сам зробить урок: заголовки, текст, слова і вправи з перевіркою. Пропуски ____ або [відповідь] стануть вправою «встав слово», {a|b} вибором, а «word - переклад» словами. Потім усе можна поправити.',
        ru: 'Загрузите Word (.docx), PDF или картинки. Сайт сам сделает урок: заголовки, текст, слова и упражнения с проверкой. Пропуски ____ или [ответ] станут упражнением «вставь слово», {a|b} выбором, а «word - перевод» словами. Потом всё можно поправить.',
        en: 'Upload Word (.docx), PDF or pictures. The site builds a lesson: headings, text, words and auto-checked exercises. Gaps ____ or [answer] become fill-in tasks, {a|b} becomes a choice, “word - translation” becomes a word list. You can edit everything after.',
      })}</p>
      <label className="mu-btn mu-btn--lime" style={{ cursor: 'pointer' }}>
        {t({ uk: 'Обрати файли', ru: 'Выбрать файлы', en: 'Choose files' })}
        <input type="file" multiple hidden accept=".docx,.doc,.pdf,.txt,image/*" onChange={(e) => fromFiles(e.target.files)} disabled={!!busy} />
      </label>
      <details className="t-form__more" style={{ marginTop: 14 }}>
        <summary>{t({ uk: 'Або вставте текст', ru: 'Или вставьте текст', en: 'Or paste the text' })}</summary>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8} style={{ width: '100%', font: 'inherit', padding: 10, border: '2px solid var(--mu-ink)', borderRadius: 12, marginTop: 8 }}
          placeholder={'Present Simple\nPut the verbs into the correct form.\n1. She [goes] (go) to school every day.\n2. I {like|likes} pizza.\napple - яблуко\nDo you like sport?\nWhat do you do at the weekend?'} />
        <button type="button" className="mu-btn" onClick={fromText} disabled={!text.trim() || !!busy}>{t({ uk: 'Зробити урок', ru: 'Сделать урок', en: 'Make a lesson' })}</button>
      </details>
      {busy && <p className="t-muted" role="status">{busy}</p>}
      {err && <p className="t-neg" role="alert">{err}</p>}
      <button type="button" className="t-link-btn" onClick={onClose} style={{ marginTop: 10 }}>{t({ uk: 'Закрити', ru: 'Закрыть', en: 'Close' })}</button>
    </section>
  );
}
