import type { Metadata } from 'next';
import PrintWords from '@/components/words/PrintWords';

export const metadata: Metadata = { title: 'Словник | Murly', robots: { index: false, follow: false } };

// Словник учня для друку або PDF: усі слова чи за дату
export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  return <PrintWords id={params.id} />;
}
