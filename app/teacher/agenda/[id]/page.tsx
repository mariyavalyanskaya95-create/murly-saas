import { LIBRARY } from '@/lib/library';
import { localizeLesson } from '@/lib/content/lessons';
import { tr } from '@/lib/i18n-server';
import AgendaEditor from '@/components/agenda/AgendaEditor';

export const metadata = { title: 'План уроку | Murly', robots: { index: false } };

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const t = tr();
  const library = LIBRARY.map((p) => { const l = t.lang === 'uk' ? p : localizeLesson(p, t.lang); return { id: p.id, title: l.title, level: p.level }; });
  return <AgendaEditor lessonId={params.id} library={library} />;
}
