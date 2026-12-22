import { redirect } from 'next/navigation';

// Стара адреса квесту: тепер це локація «Під водою» в «Знайди, Бульбашко!»
export default async function SeaPage(props: { searchParams: Promise<{ hw?: string }> }) {
  const searchParams = await props.searchParams;
  redirect(`/play/quest/sea${searchParams.hw ? `?hw=${encodeURIComponent(searchParams.hw)}` : ''}`);
}
