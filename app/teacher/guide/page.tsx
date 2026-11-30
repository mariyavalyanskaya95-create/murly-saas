import Guide from '@/components/Guide';
import TourButton from '@/components/teacher/TourButton';

// Допомога вчителю: підказки по кабінету і мануал
export default function TeacherGuidePage() {
  return <div className="t-page"><TourButton /><Guide who="teacher" /></div>;
}
