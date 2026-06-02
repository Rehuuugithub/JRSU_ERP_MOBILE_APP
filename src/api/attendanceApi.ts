import { mockAttendance } from './mockData';
import { mockAttendanceAlerts, detailedMockAttendance, allRecentRecords } from './mockData/mockAttendanceData';
import { AttendanceSummary, AttendanceAlert, DetailedSubjectAttendance, DailyAttendanceRecord } from '../types/attendance';

export const attendanceApi = {
  getSummary: async (): Promise<AttendanceSummary> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAttendance as AttendanceSummary), 600);
    });
  },

  getAlerts: async (): Promise<AttendanceAlert[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAttendanceAlerts), 600);
    });
  },

  getSubjectDetails: async (subjectId: string): Promise<DetailedSubjectAttendance | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const subject = detailedMockAttendance.find(sub => sub.id === subjectId);
        resolve(subject);
      }, 600);
    });
  },

  getRecentRecords: async (): Promise<DailyAttendanceRecord[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(allRecentRecords), 600);
    });
  },
};
