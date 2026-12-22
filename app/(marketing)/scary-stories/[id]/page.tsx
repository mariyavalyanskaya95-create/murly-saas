import { redirect } from 'next/navigation';

export default async function ScaryStoryRedirect(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  redirect(`/stories/${params.id}`);
}
