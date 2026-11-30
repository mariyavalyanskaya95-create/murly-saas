import Guide from '@/components/Guide';
import TourButton from '@/components/teacher/TourButton';

// Допомога учню: підказки по кабінету і мануал
export default function StudentGuidePage() {
  return <main className="mu-container" style={{ padding: '24px 16px 48px' }}><TourButton id="student" /><Guide who="student" /></main>;
}
