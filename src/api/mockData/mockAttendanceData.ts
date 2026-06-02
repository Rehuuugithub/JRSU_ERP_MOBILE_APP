import { mockAttendance } from './index';
import { DailyAttendanceRecord, AttendanceAlert, DetailedSubjectAttendance } from '../../types/attendance';

export const mockAttendanceAlerts: AttendanceAlert[] = [
  {
    id: 'AL1',
    subjectId: 'CS303',
    subjectName: 'Ethical Hacking',
    message: 'Your attendance in Ethical Hacking is below 75%. You may face defaulter action.',
    severity: 'danger',
    date: '2026-06-01T10:00:00Z',
  },
];

const generateMockRecords = (subjectId: string, subjectName: string, attended: number, total: number): DailyAttendanceRecord[] => {
  const records: DailyAttendanceRecord[] = [];
  const baseDate = new Date();
  
  for (let i = 0; i < total; i++) {
    const recordDate = new Date(baseDate);
    recordDate.setDate(baseDate.getDate() - i * 2); // Spread over past days
    
    records.push({
      id: `${subjectId}-rec-${i}`,
      date: recordDate.toISOString(),
      subjectId,
      subjectName,
      status: i < attended ? 'present' : 'absent',
      time: '10:15 AM - 11:15 AM',
    });
  }
  
  return records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const detailedMockAttendance: DetailedSubjectAttendance[] = mockAttendance.subjects.map(sub => ({
  ...sub,
  records: generateMockRecords(sub.id, sub.name, sub.attended, sub.total),
}));

export const allRecentRecords: DailyAttendanceRecord[] = detailedMockAttendance
  .flatMap(sub => sub.records)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
