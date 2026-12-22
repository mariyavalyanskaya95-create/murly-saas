'use client';
import { useEffect, useMemo, useState, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from '@/components/Icon';
import { useT } from '@/components/LangProvider';
import { useTeacher, isDemo } from '@/lib/teacher-store';
import { BANDS, RUBRIC, bandResult, getPlacement, type Band, type PItem } from '@/lib/placement';
import { speakEn } from '@/lib/speak';

const levelOf = (b: Band) => (b === 'A0' ? 'A0' : b);

export default function PlacementRun(props: { params: Promise<{ id: string }> }) {
  const params = use(props.params);
  const t = useT();
  const router = useRouter();
  const test = getPlacement(params.id);
  const { data, ready, updateStudent, addNote } = useTeacher();
  const [sid, setSid] = useState('');
  const [step, setStep] = useState(0); // розділ; sections.length = результат
  const [score, setScore] = useState<Record<string, number>>({});
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [rub, setRub] = useState<Record<string, Band>>({});
  const [final, setFinal] = useState<string>('');
  const [saved, setSaved] = useState(false);
  useEffect(() => { const q = new URLSearchParams(window.location.search).get('student'); if (q) setSid(q); }, []);

  const res = useMemo(() => (test ? bandResult(test, score) : null), [test, score]);
  const rubBands = Object.values(rub);
  const rubLevel = rubBands.length ? BANDS[Math.round(rubBands.reduce((a, b) => a + BANDS.indexOf(b), 0) / rubBands.length)] : null;
  // підсумок: середнє тесту й говоріння, з перевагою говоріння
  const suggested = res ? (rubLevel ? BANDS[Math.round((BANDS.indexOf(res.level) + 2 * BANDS.indexOf(rubLevel)) / 3)] : res.level) : 'A1';
  useEffect(() => { if (step === (test?.sections.length ?? 0)) setFinal(levelOf(suggested)); }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!test) return <div className="t-page"><p className="t-empty">{t({ uk: 'Тест не знайдено.', ru: 'Тест не найден.', en: 'Test not found.' })} <Link href="/teacher/placement">←</Link></p></div>;
  if (!ready) return null;
  const st = data.students.find((s) => s.id === sid);
  const sec = test.sections[step];
  const done = step >= test.sections.length;
  const key = (i: number) => `${sec.id}-${i}`;
  const answered = sec ? sec.items.filter((_, i) => score[key(i)] !== undefined).length : 0;

  const setChoice = (i: number, it: Extract<PItem, { k: 'choice' | 'listen' }>, o: number) => {
    setPicked((p) => ({ ...p, [key(i)]: o }));
    setScore((s) => ({ ...s, [key(i)]: o === it.a ? 1 : 0 }));
  };
  const save = () => {
    if (!st || !final) return;
    updateStudent(st.id, { level: final });
    const per = res!.per.filter((p) => p.max).map((p) => `${p.band}: ${p.got}/${p.max}`).join(', ');
    const rubText = RUBRIC.filter((r) => rub[r.id]).map((r) => `${t(r.title)} ${rub[r.id]}`).join(', ');
    addNote(st.id, [
      `${t(test.title)}: ${t({ uk: 'рівень', ru: 'уровень', en: 'level' })} ${final}`,
      `${t({ uk: 'Тест', ru: 'Тест', en: 'Test' })}: ${per}`,
      rubText ? `${t({ uk: 'Говоріння', ru: 'Говорение', en: 'Speaking' })}: ${rubText}` : '',
    ].filter(Boolean).join('\n'));
    setSaved(true);
  };

  return (
    <div className="t-page pl-run">
      <div className="t-head"><div>
        <p className="t-eyebrow"><Link href={`/teacher/placement${sid ? `?student=${sid}` : ''}`}>← {t({ uk: 'Тест-уроки', ru: 'Тест-уроки', en: 'Placement lessons' })}</Link>{st ? ` · ${st.name}` : ''}</p>
        <h1>{t(test.title)}</h1>
      </div></div>

      <div className="pl-steps" role="tablist">
        {test.sections.map((s, i) => (
          <button key={s.id} type="button" role="tab" aria-selected={i === step} className={`pl-step ${i === step ? 'is-on' : ''} ${i < step ? 'is-done' : ''}`} onClick={() => setStep(i)}>{i + 1}. {t(s.title)}</button>
        ))}
        <button type="button" role="tab" aria-selected={done} className={`pl-step ${done ? 'is-on' : ''}`} onClick={() => setStep(test.sections.length)}>{t({ uk: 'Результат', ru: 'Результат', en: 'Result' })}</button>
      </div>

      {step === 0 && <div className="t-card pl-intro"><Icon id="d-bulb" /><p>{t(test.intro)}</p></div>}

      {!done && sec && (
        <div className="t-card pl-sec">
          <p className="pl-note"><Icon id="d-bulb" />{t(sec.note)}</p>
          {sec.text && <div className="pl-text">{sec.text}</div>}
          <ol className="pl-items">
            {sec.items.map((it, i) => {
              const v = score[key(i)];
              return (
                <li key={i} className="pl-item">
                  <span className="pl-band">{it.band}</span>
                  <div className="pl-body">
                    {it.k === 'listen' && <button type="button" className="mu-btn t-btn-sm pl-play" onClick={() => speakEn(it.say, 0.9)}><Icon id="e-speak" />{t({ uk: 'Слухати', ru: 'Слушать', en: 'Listen' })}</button>}
                    <p className="pl-q">{it.q}</p>
                    {it.k === 'ask' && it.colors && <div className="pl-swatches">{it.colors.map((c) => <span key={c} style={{ background: c }} />)}</div>}
                    {it.k === 'ask' && it.digits && <div className="pl-digits">{it.digits.map((d) => <span key={d}>{d}</span>)}</div>}
                    {it.k === 'ask' && it.look && <p className="pl-look">{t({ uk: 'Чекаємо', ru: 'Ждём', en: 'Look for' })}: {it.look}</p>}
                    {it.k !== 'ask' ? (
                      <div className="pl-opts">{it.o.map((o, oi) => {
                        const p = picked[key(i)];
                        const cls = p === undefined ? '' : oi === it.a ? 'is-ok' : oi === p ? 'is-bad' : '';
                        return <button key={oi} type="button" className={`pl-opt ${cls}`} onClick={() => setChoice(i, it, oi)}>{o}</button>;
                      })}</div>
                    ) : (
                      <div className="pl-marks" role="group">
                        {[{ v: 1, l: '✓', n: { uk: 'Впорався', ru: 'Справился', en: 'Good' } }, { v: 0.5, l: '½', n: { uk: 'Частково', ru: 'Частично', en: 'Partly' } }, { v: 0, l: '✗', n: { uk: 'Не впорався', ru: 'Не справился', en: 'Not yet' } }].map((m) => (
                          <button key={m.v} type="button" aria-pressed={v === m.v} aria-label={t(m.n)} title={t(m.n)} className={`pl-mark ${v === m.v ? 'is-on' : ''}`} onClick={() => setScore((s) => ({ ...s, [key(i)]: m.v }))}>{m.l}</button>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="pl-nav">
            <span className="t-muted">{answered} / {sec.items.length}</span>
            <button type="button" className="mu-btn t-btn-sm" onClick={() => setStep(step + 1)}>{t({ uk: 'Пропустити розділ', ru: 'Пропустить раздел', en: 'Skip section' })}</button>
            <button type="button" className="mu-btn mu-btn--lime" onClick={() => setStep(step + 1)}>{t({ uk: 'Далі', ru: 'Дальше', en: 'Next' })}</button>
          </div>
        </div>
      )}

      {done && res && (
        <div className="t-card pl-res">
          <h2><Icon id="e-trophy" />{t({ uk: 'Результат', ru: 'Результат', en: 'Result' })}</h2>
          <div className="pl-bars">
            {res.per.map((p) => (
              <div key={p.band} className={`pl-bar ${p.ok ? 'is-ok' : ''}`}>
                <b>{p.band}</b>
                <span className="rt-bar"><i style={{ width: p.max ? `${Math.round((p.got / p.max) * 100)}%` : '0%' }} /></span>
                <small>{p.max ? `${p.got}/${p.max}` : t({ uk: 'не проходили', ru: 'не проходили', en: 'skipped' })}</small>
              </div>
            ))}
          </div>
          <h3>{t({ uk: 'Говоріння: обери рівень за кожним критерієм', ru: 'Говорение: выбери уровень по каждому критерию', en: 'Speaking: choose a level for each criterion' })}</h3>
          {RUBRIC.map((r) => (
            <div key={r.id} className="pl-rub">
              <span><b>{t(r.title)}</b><small>{t(r.hint)}</small></span>
              <div className="rq-chips">{test.bands.map((b) => <button key={b} type="button" aria-pressed={rub[r.id] === b} className={`g-chip ${rub[r.id] === b ? 'is-on' : ''}`} onClick={() => setRub((x) => ({ ...x, [r.id]: b }))}>{b}</button>)}</div>
            </div>
          ))}
          <div className="pl-final">
            <span>{t({ uk: 'Тест показав', ru: 'Тест показал', en: 'Test shows' })}: <b>{res.level}</b>{rubLevel && <> · {t({ uk: 'говоріння', ru: 'говорение', en: 'speaking' })}: <b>{rubLevel}</b></>}</span>
            <label>{t({ uk: 'Рівень учня', ru: 'Уровень ученика', en: 'Student level' })}
              <select value={final} onChange={(e) => { setFinal(e.target.value); setSaved(false); }}>
                {['A0', 'A1', 'A2', 'B1', 'B2', 'C1'].map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </label>
          </div>
          {st ? (
            isDemo(st) ? <p className="t-muted">{t({ uk: 'Це демо-учень, рівень не збережеться.', ru: 'Это демо-ученик, уровень не сохранится.', en: 'This is the demo student, the level won’t be saved.' })}</p> : (
              <div className="pl-save">
                <button type="button" className="mu-btn mu-btn--lime" onClick={save} disabled={saved}>{saved ? t({ uk: 'Збережено', ru: 'Сохранено', en: 'Saved' }) : t({ uk: `Зберегти ${final} для ${st.name}`, ru: `Сохранить ${final} для ${st.name}`, en: `Save ${final} for ${st.name}` })}</button>
                {saved && <button type="button" className="mu-btn" onClick={() => router.push(`/teacher/students/${st.id}?tab=route`)}>{t({ uk: 'До маршруту учня', ru: 'К маршруту ученика', en: 'Open the route' })}</button>}
                <Link href={`/teacher/trial-result?student=${st.id}&level=${final}`} className="mu-btn mu-btn--lime">{t({ uk: 'Підсумок для батьків', ru: 'Итог для родителей', en: 'Results for parents' })}</Link>
              </div>
            )
          ) : (
            <label className="pl-who">{t({ uk: 'Щоб зберегти рівень, обери учня', ru: 'Чтобы сохранить уровень, выбери ученика', en: 'Pick a student to save the level' })}
              <select value={sid} onChange={(e) => setSid(e.target.value)}>
                <option value="">…</option>
                {data.students.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </label>
          )}
          {!st && <Link href={`/teacher/trial-result?level=${final}`} className="mu-btn mu-btn--lime" style={{ justifySelf: 'start' }}>{t({ uk: 'Підсумок для батьків', ru: 'Итог для родителей', en: 'Results for parents' })}</Link>}
          <p className="t-muted">{t({ uk: 'Збереження ставить рівень у картку учня і додає запис у «Що було на уроці». Маршрут учня відкриється з цього рівня.', ru: 'Сохранение ставит уровень в карточку ученика и добавляет запись в «Что было на уроке». Маршрут ученика откроется с этого уровня.', en: 'Saving sets the level on the student card and adds an entry to the lesson log. The route will open at this level.' })}</p>
        </div>
      )}
    </div>
  );
}
