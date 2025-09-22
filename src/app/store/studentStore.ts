import { create } from 'zustand';

export type Student = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  gpa: number;
  talent: string;
  major: string;
  university: string;
  year: number;
};

type StudentStore = {
  students: Student[];
  addStudent: (student: Student) => void;
  getStudentById: (id: string) => Student | undefined;
};

export const useStudentStore = create<StudentStore>((set : any, get : any) => ({
  students: [],
  addStudent: (student : any) =>
    set((state : any) => ({
      students: [...state.students, student],
    })),
  getStudentById: (id : any) => {
    return get().students.find((s : any) => s.id === id);
  },
}));