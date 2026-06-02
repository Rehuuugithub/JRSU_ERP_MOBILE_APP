import { User } from '../store/useAuthStore';

export interface AcademicHistory {
  id: string;
  degree: string;
  institution: string;
  yearOfCompletion: string;
  score: string;
}

export interface AcademicInfo {
  currentSemester: number;
  currentCGPA: number;
  history: AcademicHistory[];
}

export interface DigitalID {
  studentId: string;
  name: string;
  course: string;
  validUntil: string;
  bloodGroup: string;
  photoUrl: string;
  barcodeData: string;
}
