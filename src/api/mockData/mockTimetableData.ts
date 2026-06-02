import { DayTimetable, ClassDetail, WeeklyTimetable } from '../../types/timetable';

const baseClasses: ClassDetail[] = [
  {
    id: 'CS301-1',
    time: '09:00 AM - 10:00 AM',
    subject: 'Cyber Security Fundamentals',
    faculty: 'Dr. S. K. Singh',
    room: 'Cyber Security Block',
    facultyEmail: 'sk.singh@jrsu.ac.in',
    syllabusTopic: 'Network Threats and Countermeasures',
    isLab: false,
  },
  {
    id: 'CS302-1',
    time: '10:15 AM - 11:15 AM',
    subject: 'Digital Forensics',
    faculty: 'Prof. Neha Sharma',
    room: 'Forensic Science Dept',
    facultyEmail: 'neha.sharma@jrsu.ac.in',
    syllabusTopic: 'Data Recovery Techniques',
    isLab: false,
  },
  {
    id: 'CS303-1',
    time: '11:30 AM - 12:30 PM',
    subject: 'Ethical Hacking',
    faculty: 'Dr. Ramesh Kumar',
    room: 'Criminology Wing',
    facultyEmail: 'ramesh.kumar@jrsu.ac.in',
    syllabusTopic: 'Penetration Testing Phases',
    isLab: false,
  },
  {
    id: 'CS301-LAB',
    time: '01:30 PM - 03:30 PM',
    subject: 'Digital Forensics Lab',
    faculty: 'Prof. Neha Sharma',
    room: 'Digital Forensics Lab 1',
    facultyEmail: 'neha.sharma@jrsu.ac.in',
    syllabusTopic: 'Disk Image Analysis with Autopsy',
    isLab: true,
  },
];

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const mockWeeklyTimetable: WeeklyTimetable = {
  week: days.map((day, idx) => ({
    day,
    // Slightly scramble classes per day for realism
    classes: baseClasses.filter((_, i) => (i + idx) % 2 === 0 || i === 0).map(c => ({
      ...c,
      id: `${c.id}-${day.substring(0, 3)}`
    }))
  }))
};

// Assuming today is Tuesday for mock purposes
export const mockDailyTimetable: DayTimetable = mockWeeklyTimetable.week[1];

export const mockAllClassesDetails: ClassDetail[] = mockWeeklyTimetable.week.flatMap(d => d.classes as ClassDetail[]);
