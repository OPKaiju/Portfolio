import { useState } from 'react';
import { useStudentStore } from '../store/studentStore';
import { v4 as uuidv4 } from 'uuid';

const AddStudentForm = () => {
  const addStudent = useStudentStore((state) => state.addStudent);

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
    alert('เพิ่มข้อมูลเรียบร้อย');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>เพิ่มข้อมูลนักศึกษา</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <input placeholder="ชื่อ" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
      <input placeholder="นามสกุล" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
      <input placeholder="เบอร์โทรศัพท์" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input placeholder="GPA" value={form.gpa} onChange={(e) => setForm({ ...form, gpa: e.target.value })} />
      <input placeholder="ความสามารถพิเศษ" value={form.talent} onChange={(e) => setForm({ ...form, talent: e.target.value })} />
      <input placeholder="สาขาที่เลือก" value={form.major} onChange={(e) => setForm({ ...form, major: e.target.value })} />
      <input placeholder="มหาวิทยาลัย" value={form.university} onChange={(e) => setForm({ ...form, university: e.target.value })} />
      <button type="submit">เพิ่ม</button>
    </form>
  );
};

export default AddStudentForm;