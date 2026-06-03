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

export interface ResultData {
  cgpa: number;
  semesters: SemesterResult[];
}
