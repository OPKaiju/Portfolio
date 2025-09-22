'use client';

import { useParams } from 'next/navigation';
import { useStudentStore } from '@/app/store/studentStore';

export default function StudentDetailPage() {
  const { id } = useParams();
  const student = useStudentStore((state) => state.getStudentById(id as string));

  if (!student) {
    return <p className="p-4 text-red-500">ไม่พบนักศึกษา</p>;
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">รายละเอียดนักศึกษา</h1>
      <p>ชื่อ: {student.firstName} {student.lastName}</p>
      <p>เบอร์โทร: {student.phone}</p>
      <p>GPA: {student.gpa}</p>
      <p>ความสามารถพิเศษ: {student.talent}</p>
      <p>สาขาที่เลือก: {student.major}</p>
      <p>มหาวิทยาลัย: {student.university}</p>
      <p>ชั้นปี: ปี {student.year}</p>
    </div>
  );
}