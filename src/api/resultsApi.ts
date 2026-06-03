import { mockResults } from './mockData';
import { ResultData, SemesterResult } from '../types/results';

export const resultsApi = {
  getResults: async (): Promise<ResultData> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockResults as ResultData), 500);
    });
  },

  getSemesterResult: async (semester: number): Promise<SemesterResult | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const sem = mockResults.semesters.find(s => s.semester === semester);
        resolve(sem as SemesterResult | undefined);
      }, 300);
    });
  },
};
