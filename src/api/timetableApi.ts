import { mockDailyTimetable, mockWeeklyTimetable, mockAllClassesDetails } from './mockData/mockTimetableData';
import { DayTimetable, WeeklyTimetable, ClassDetail } from '../types/timetable';

export const timetableApi = {
  getDailyTimetable: async (): Promise<DayTimetable> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockDailyTimetable), 500);
    });
  },

  getWeeklyTimetable: async (): Promise<WeeklyTimetable> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockWeeklyTimetable), 600);
    });
  },

  getClassDetails: async (classId: string): Promise<ClassDetail | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const classDetail = mockAllClassesDetails.find(c => c.id === classId);
        resolve(classDetail);
      }, 400);
    });
  },
};
