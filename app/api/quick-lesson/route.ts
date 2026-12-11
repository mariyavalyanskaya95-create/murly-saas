// «Урок за хвилину» без ШІ: беремо найкращий урок бібліотеки під рівень, вік і тему
// і додаємо до нього обрану граматику (правило, приклади, вправи з перевіркою).
import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { LIBRARY } from '@/lib/library';
import { localizeLesson } from '@/lib/content/lessons';
import { GRAMMAR, getTopic } from '@/lib/grammar';
import { parseSection } from '@/lib/exercise';
import { LEVELS, uid, type Age, type Block, type Plan } from '@/lib/lesson';
import type { Lang } from '@/lib/i18n';

export const dynamic = 'force-dynamic';

const words = (s: string) => s.toLowerCase().split(/[^\p{L}\d]+/u).filter((w) => w.length > 2);

export async function GET() {
  // список граматики і тем для форми
  const topics = Array.from(new Set(LIBRARY.map((p) => (p.topic || '').split('·')[0].trim()).filter(Boolean))).sort();
  return NextResponse.json({ grammar: GRAMMAR.map((g) => ({ slug: g.slug, title: g.title, level: g.level })), topics });
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  let b: { level?: string; age?: Age; grammar?: string; topic?: string; lang?: Lang; skip?: string[] };
  try { b = await req.json(); } catch { return NextResponse.json({ error: 'bad_json' }, { status: 400 }); }
  const lang: Lang = b.lang === 'ru' || b.lang === 'en' ? b.lang : 'uk';
  const level = LEVELS.includes(String(b.level)) ? String(b.level) : 'A2';
  const li = LEVELS.indexOf(level);
  const q = words(String(b.topic || ''));
  const skip = new Set(b.skip || []);

  // оцінка уроку: рівень (точно або сусідній), вік, збіг слів теми; дрили-тренажери не беремо за основу
  const score = (p: Plan) => {
    const pl = LEVELS.indexOf(p.level);
    let s = pl === li ? 30 : Math.abs(pl - li) === 1 ? 12 : -50;
    if (b.age && p.age === b.age) s += 15;
    const hay = words(`${p.title} ${p.topic || ''} ${p.aims || ''}`);
    s += q.filter((w) => hay.some((h) => h.startsWith(w) || w.startsWith(h))).length * 20;
    if (/drill/i.test(p.id)) s -= 40;
    if (skip.has(p.id)) s -= 100;
    return s + Math.random() * 6; // трохи випадковості: «ще варіант» дає інший урок
  };
  const base = [...LIBRARY].sort((a, c) => score(c) - score(a))[0];
  if (!base) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  const loc = lang === 'uk' ? base : localizeLesson(base, lang);
  const blocks: Block[] = JSON.parse(JSON.stringify(loc.blocks)).map((x: Block) => ({ ...x, id: uid() }));

  const g = b.grammar ? getTopic(b.grammar) : undefined;
  let title = loc.title;
  if (g) {
    title = `${loc.title} + ${g.title}`;
    const tip = [
      `${g.title}. ${g.lead}`,
      ...g.formula.map((f) => `${f.sign} ${f.text}: ${f.example}`),
      ...g.uses.map((u) => `${u.title}: ${u.example}`),
      g.markers?.length ? `Markers: ${g.markers.join(', ')}` : '',
      g.tip,
    ].filter(Boolean).join('\n');
    const choice = g.quiz.filter((x) => x.q.includes('___')).map((x) => x.q.replace('___', `{${[x.a, ...x.options.filter((o) => o !== x.a)].join('|')}}`)).join('\n');
    const tr = g.uses.map((u) => `${u.uk} = ${u.example}`).join('\n');
    const sections = [parseSection('choice', 'Choose the correct option.', choice)];
    if (tr) sections.push(parseSection('translate', 'Translate into English.', tr));
    blocks.push(
      { id: uid(), type: 'heading', text: `Grammar: ${g.title}` },
      { id: uid(), type: 'tip', text: tip },
      { id: uid(), type: 'exercise', sections: sections.filter((s) => s.tasks.length) },
      { id: uid(), type: 'speaking', questions: g.uses.map((u) => `Make your own sentence like this: ${u.example}`) },
    );
  }
  const plan = { title, level, age: (b.age || loc.age) as Age, topic: loc.topic, color: loc.color || 'lime', focus: Array.from(new Set([...(loc.focus || []), ...(g ? ['Grammar'] : [])])), aims: loc.aims, blocks };
  return NextResponse.json({ ok: true, plan, base: { id: base.id, title: loc.title } });
}
