import { ClassSlot, DayTimetable } from './index';

export interface ClassDetail extends ClassSlot {
  id: string;
  facultyEmail: string;
  syllabusTopic: string;
  isLab: boolean;
}

export interface WeeklyTimetable {
  week: DayTimetable[];
}

export { ClassSlot, DayTimetable };
