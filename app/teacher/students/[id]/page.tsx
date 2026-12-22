import StudentCard from '@/components/teacher/StudentCard';

export default async function StudentPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  return <StudentCard id={params.id} />;
}
