import { SubjectAttendance, AttendanceSummary } from './index';

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface DailyAttendanceRecord {
  id: string;
  date: string;
  subjectId: string;
  subjectName: string;
  status: AttendanceStatus;
  time: string;
}

export interface AttendanceAlert {
  id: string;
  subjectId: string;
  subjectName: string;
  message: string;
  severity: 'warning' | 'danger' | 'info';
  date: string;
}

export interface DetailedSubjectAttendance extends SubjectAttendance {
  records: DailyAttendanceRecord[];
}

export { SubjectAttendance, AttendanceSummary };
