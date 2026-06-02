/**
 * Type definitions for the Student ERP application
 */

// ─── API Response wrapper ─────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// ─── Attendance ───────────────────────────────────────────
export interface SubjectAttendance {
  id: string;
  name: string;
  total: number;
  attended: number;
  percentage: number;
}

export interface AttendanceSummary {
  overallPercentage: number;
  totalClasses: number;
  attendedClasses: number;
  subjects: SubjectAttendance[];
}

// ─── Timetable ────────────────────────────────────────────
export interface ClassSlot {
  time: string;
  subject: string;
  faculty: string;
  room: string;
}

export interface DayTimetable {
  day: string;
  classes: ClassSlot[];
}

// ─── Assignment ───────────────────────────────────────────
export type AssignmentStatus = 'pending' | 'submitted' | 'graded';

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: AssignmentStatus;
  description: string;
  grade?: string;
}

// ─── Result ───────────────────────────────────────────────
export interface SubjectResult {
  code: string;
  name: string;
  grade: string;
  credits: number;
}

export interface SemesterResult {
  semester: number;
  sgpa: number;
  subjects: SubjectResult[];
}

export interface Results {
  cgpa: number;
  semesters: SemesterResult[];
}

// ─── Fee ──────────────────────────────────────────────────
export type PaymentStatus = 'SUCCESS' | 'PENDING' | 'FAILED';

export interface PaymentRecord {
  transactionId: string;
  date: string;
  amount: number;
  method: string;
  status: PaymentStatus;
}

export interface FeeStatus {
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  dueDate: string;
}

export interface Fees {
  status: FeeStatus;
  history: PaymentRecord[];
}

// ─── Notification ─────────────────────────────────────────
export type NotificationType = 'exam' | 'fee' | 'assignment' | 'placement' | 'alert';

export interface Notification {
  id: string;
  title: string;
  body: string;
  date: string;
  type: NotificationType;
  read: boolean;
}

// ─── Placement ────────────────────────────────────────────
export interface PlacementDrive {
  id: string;
  company: string;
  role: string;
  ctc: string;
  driveDate: string;
  status: 'Open' | 'Closed';
  applied: boolean;
  eligibility: string;
}

// ─── Certificate ──────────────────────────────────────────
export interface Certificate {
  id: string;
  title: string;
  type: 'marksheet' | 'certificate' | 'transcript';
  issueDate: string;
  downloadUrl: string;
}
