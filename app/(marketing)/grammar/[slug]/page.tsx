import { fitMeta } from '@/lib/seo-text';
import GrammarTopicPage, { topicMetadata } from '@/components/GrammarTopicPage';
import { GRAMMAR } from '@/lib/grammar';
import { notFound } from 'next/navigation';

export const dynamicParams = false;

export function generateStaticParams() {
  return GRAMMAR.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  if (!GRAMMAR.some((t) => t.slug === params.slug)) return {};
  return fitMeta(topicMetadata(params.slug));
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!GRAMMAR.some((t) => t.slug === params.slug)) notFound();
  return <GrammarTopicPage slug={params.slug} />;
}
