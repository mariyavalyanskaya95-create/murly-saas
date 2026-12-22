// Домашка за посиланням, сторона учня (без входу)
//  POST { key }                → чи вже здано з цього пристрою (тоді результат)
//  POST { key, name, answers } → здати: перевірка на сервері, результат учневі й учителю
import { NextResponse } from 'next/server';
import { db, dbReady } from '@/lib/db';
import { grade, type Answers, type Section } from '@/lib/exercise';
import { TOKEN_RE, cleanAnswers, cleanName, hashKey } from '@/lib/hw-link';
import { esc, notifyTeacher } from '@/lib/telegram';

export const dynamic = 'force-dynamic';
const enc = encodeURIComponent;
const MAX_TOTAL = 200; const MAX_HOUR = 40; // захист від спаму на одне посилання

const result = (items: Section[], answers: Answers, name: string) => { const g = grade(items, answers); return { ok: true, done: true, name, items, answers, marks: g.marks, score: g.score, total: g.total }; };

export async function POST(req: Request, props: { params: Promise<{ token: string }> }) {
  const { token } = await props.params;
  if (!TOKEN_RE.test(token)) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  if (!dbReady()) return NextResponse.json({ error: 'db' }, { status: 503 });
  const text = await req.text();
  if (text.length > 200_000) return NextResponse.json({ error: 'too_big' }, { status: 413 });
  let b: { key?: string; name?: string; answers?: unknown };
  try { b = JSON.parse(text); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const key = String(b?.key || '');
  if (!/^[\w-]{16,64}$/.test(key)) return NextResponse.json({ error: 'key' }, { status: 400 });
  try {
    const [link] = await db.query(`hw_links?token=eq.${enc(token)}&select=id,teacher_id,title,items,closed`);
    if (!link) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    const items = link.items as Section[]; const kh = hashKey(key);
    const mine = () => db.query(`hw_link_answers?link_id=eq.${enc(String(link.id))}&key_hash=eq.${kh}&select=name,answers`);
    const [was] = await mine();
    if (was) return NextResponse.json(result(items, was.answers as Answers, String(was.name)));
    if (b.answers === undefined) return NextResponse.json({ ok: true, done: false });
    if (link.closed) return NextResponse.json({ error: 'closed' }, { status: 410 });
    const name = cleanName(b.name);
    if (name.length < 2) return NextResponse.json({ error: 'name' }, { status: 400 });
    const answers = cleanAnswers(items, b.answers);
    if (!Object.keys(answers).length) return NextResponse.json({ error: 'empty' }, { status: 400 });
    const rows = await db.query(`hw_link_answers?link_id=eq.${enc(String(link.id))}&select=created_at&limit=${MAX_TOTAL}`);
    const hour = Date.now() - 36e5;
    if (rows.length >= MAX_TOTAL || rows.filter((r) => +new Date(String(r.created_at)) > hour).length >= MAX_HOUR) return NextResponse.json({ error: 'limit' }, { status: 429 });
    const g = grade(items, answers);
    try {
      await db.insert('hw_link_answers', [{ link_id: link.id, teacher_id: link.teacher_id, name, key_hash: kh, answers, score: g.score, total: g.total }]);
    } catch (e) {
      const [again] = await mine(); // подвійне натискання: відповідь уже збережено
      if (again) return NextResponse.json(result(items, again.answers as Answers, String(again.name)));
      throw e;
    }
    await notifyTeacher(String(link.teacher_id), (l) => {
      const who = esc(name); const what = esc(String(link.title)); const sc = g.total ? ` ${g.score}/${g.total}` : '';
return l === 'ru' ? `Домашка по ссылке, ответ от <b>${who}</b>: «${what}»${sc}` : l === 'en' ? `Homework by link, answer from <b>${who}</b>: “${what}”${sc}` : `Домашка за посиланням, відповідь від <b>${who}</b>: «${what}»${sc}`;
    }, (l) => ({ text: l === 'ru' ? 'Посмотреть' : l === 'en' ? 'Open' : 'Подивитися', url: 'https://murly.com.ua/teacher/review?view=links' })).catch(() => null);
    return NextResponse.json(result(items, answers, name));
  } catch (e) { console.error(e); return NextResponse.json({ error: 'db_error' }, { status: 500 }); }
}
