import { redirect } from 'next/navigation';

// Матеріали тепер вкладка в бібліотеці
export default function MaterialsPage() {
  redirect('/teacher/lessons?tab=games');
}
