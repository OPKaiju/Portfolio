import { Link } from 'react-router-dom';
import { useStudentStore } from '../store/studentStore';

const StudentTable = () => {
  const students = useStudentStore((state) => state.students);

  return (
    <div>
      <h2>รายชื่อนักศึกษา</h2>
      <table>
        <thead>
          <tr>
            <th>ชื่อ</th>
            <th>นามสกุล</th>
            <th>GPA</th>
            <th>รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.firstName}</td>
              <td>{s.lastName}</td>
              <td>{s.gpa}</td>
              <td>
                <Link to={`/student/${s.id}`}>ดูรายละเอียด</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;