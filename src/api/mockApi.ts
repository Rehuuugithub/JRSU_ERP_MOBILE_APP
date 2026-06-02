/**
 * Mock API Service
 *
 * Simulates real API calls by returning mock data
 * after an artificial delay. This is swapped out with
 * apiClient once the backend is production-ready.
 */

import {
  mockStudent,
  mockAttendance,
  mockTimetable,
  mockAssignments,
  mockResults,
  mockFees,
  mockPlacement,
  mockNotifications,
  mockCertificates,
} from './mockData';

/**
 * Utility to simulate network latency.
 */
function delay<T>(data: T, ms: number = 800): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

export const mockApi = {
  // ─── Auth ─────────────────────────────────────────────
  login: async (studentId: string, password: string) => {
    await delay(null, 1000);
    if (studentId === 'STU10293' && password === 'password123') {
      return {
        success: true,
        data: {
          token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock-token',
          student: mockStudent,
        },
      };
    }
    throw new Error('Invalid Student ID or Password');
  },

  // ─── Profile ──────────────────────────────────────────
  getProfile: () => delay(mockStudent),

  // ─── Attendance ───────────────────────────────────────
  getAttendanceSummary: () => delay(mockAttendance),

  // ─── Timetable ────────────────────────────────────────
  getDailyTimetable: (dayOfWeek?: number) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayIdx = dayOfWeek ?? new Date().getDay();
    const todayData = mockTimetable.find((d) => d.day === days[todayIdx]);
    return delay(todayData || { day: days[todayIdx], classes: [] });
  },
  getWeeklyTimetable: () => delay(mockTimetable),

  // ─── Assignments ──────────────────────────────────────
  getAssignments: () => delay(mockAssignments),

  // ─── Results ──────────────────────────────────────────
  getResults: () => delay(mockResults),

  // ─── Fees ─────────────────────────────────────────────
  getFees: () => delay(mockFees),

  // ─── Placement ────────────────────────────────────────
  getPlacementDrives: () => delay(mockPlacement),

  // ─── Notifications ────────────────────────────────────
  getNotifications: () => delay(mockNotifications),

  // ─── Certificates ─────────────────────────────────────
  getCertificates: () => delay(mockCertificates),
};
