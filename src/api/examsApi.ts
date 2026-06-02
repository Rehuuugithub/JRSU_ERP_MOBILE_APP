import { mockExams } from './mockData/mockExamsData';
import { Exam } from '../types/exams';

export const examsApi = {
  getExams: async (): Promise<Exam[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockExams), 500);
    });
  },

  getExamById: async (id: string): Promise<Exam | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const exam = mockExams.find(e => e.id === id);
        resolve(exam);
      }, 300);
    });
  }
};
