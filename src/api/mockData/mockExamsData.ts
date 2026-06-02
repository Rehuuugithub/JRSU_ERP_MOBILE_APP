import { Exam } from '../../types/exams';

export const mockExams: Exam[] = [
  {
    id: 'EXM-001',
    title: 'Mid-Term Examination',
    subject: 'Cyber Security Fundamentals',
    date: '2026-07-10',
    time: '10:00 AM',
    duration: '2 Hours',
    room: 'Examination Hall 1 (Cyber Block)',
    status: 'upcoming',
    syllabus: [
      'Unit 1: Introduction to Cyber Security',
      'Unit 2: Network Threats and Countermeasures',
      'Unit 3: Cryptography Basics'
    ]
  },
  {
    id: 'EXM-002',
    title: 'Mid-Term Examination',
    subject: 'Digital Forensics',
    date: '2026-07-12',
    time: '10:00 AM',
    duration: '2 Hours',
    room: 'Examination Hall 2 (Forensics Block)',
    status: 'upcoming',
    syllabus: [
      'Unit 1: Digital Evidence Collection',
      'Unit 2: Disk Imaging Techniques',
      'Unit 3: File System Analysis'
    ]
  },
  {
    id: 'EXM-003',
    title: 'Practical Assessment',
    subject: 'Ethical Hacking',
    date: '2026-07-15',
    time: '02:00 PM',
    duration: '3 Hours',
    room: 'Digital Forensics Lab 1',
    status: 'upcoming',
    syllabus: [
      'Vulnerability Scanning',
      'Web Application Penetration Testing',
      'Report Writing'
    ]
  },
  {
    id: 'EXM-004',
    title: 'Semester 5 Final',
    subject: 'Disaster Management',
    date: '2025-12-15',
    time: '10:00 AM',
    duration: '3 Hours',
    room: 'Main Auditorium',
    status: 'completed',
    syllabus: [
      'Complete Syllabus'
    ]
  }
];
