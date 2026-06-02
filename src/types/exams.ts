export type ExamStatus = 'upcoming' | 'completed';

export interface Exam {
  id: string;
  title: string;
  subject: string;
  date: string;
  time: string;
  duration: string;
  room: string;
  status: ExamStatus;
  syllabus: string[];
}
