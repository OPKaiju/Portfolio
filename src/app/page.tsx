'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useStudentStore } from './store/studentStore';
import { v4 as uuidv4 } from 'uuid';

export default function HomePage() {
  const addStudent = useStudentStore((state) => state.addStudent);
  const students = useStudentStore((state) => state.students);

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    gpa: '',
    talent: '',
    major: '',
    university: '',
  });

  const [error, setError] = useState('');

  const validate = () => {
    if (!form.firstName || !form.lastName || !form.phone || !form.gpa || !form.major || !form.university) {
      return 'กรุณากรอกข้อมูลให้ครบถ้วน';
    }
    if (isNaN(Number(form.gpa)) || Number(form.gpa) < 0 || Number(form.gpa) > 4) {
      return 'GPA ต้องอยู่ระหว่าง 0 ถึง 4';
    }
    if (!/^\d{10}$/.test(form.phone)) {
      return 'หมายเลขโทรศัพท์ไม่ถูกต้อง';
    }
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    addStudent({
      id: uuidv4(),
      firstName: form.firstName,
      lastName: form.lastName,
      phone: form.phone,
      gpa: parseFloat(form.gpa),
      talent: form.talent,
      major: form.major,
      university: form.university,
      year: 2,
    });

    setForm({
      firstName: '',
      lastName: '',
      phone: '',
      gpa: '',
      talent: '',
      major: '',
      university: '',
    });
    setError('');
  };

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">เพิ่มข้อมูลนักศึกษา ปี 2</h1>

      <form onSubmit={handleSubmit} className="space-y-3">
        {error && <p className="text-red-500">{error}</p>}

        <input
          type="text"
          placeholder="ชื่อ"
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="นามสกุล"
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="เบอร์โทรศัพท์"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="GPA"
          value={form.gpa}
          onChange={(e) => setForm({ ...form, gpa: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="ความสามารถพิเศษ"
          value={form.talent}
          onChange={(e) => setForm({ ...form, talent: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="สาขาที่เลือก"
          value={form.major}
          onChange={(e) => setForm({ ...form, major: e.target.value })}
          className="border p-2 w-full"
        />
        <input
          type="text"
          placeholder="มหาวิทยาลัย"
          value={form.university}
          onChange={(e) => setForm({ ...form, university: e.target.value })}
          className="border p-2 w-full"
        />
        <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded">
          เพิ่มนักศึกษา
        </button>
      </form>

      <hr className="my-8" />

      <h2 className="text-xl font-semibold mb-2">รายชื่อนักศึกษา</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ชื่อ</th>
            <th className="border p-2">นามสกุล</th>
            <th className="border p-2">GPA</th>
            <th className="border p-2">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td className="border p-2">{s.firstName}</td>
              <td className="border p-2">{s.lastName}</td>
              <td className="border p-2">{s.gpa}</td>
              <td className="border p-2">
                <Link href={`/student/${s.id}`} className="text-blue-600 underline">
                  ดูรายละเอียด
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}