/**
 * Mock Data — Static JSON datasets
 *
 * These mirror the JSON files in docs/08_Mock_Data/ and are
 * used by mockApi.ts to simulate backend responses during dev.
 */

// ─── Student ──────────────────────────────────────────────
export const mockStudent = {
  id: 'JRSU2023001',
  firstName: 'Rahul',
  lastName: 'Kumar',
  email: 'rahul.k@student.jrsu.ac.in',
  phone: '+91 9876543210',
  course: 'B.Sc Cyber Security',
  semester: 6,
  batch: '2023-26',
  bloodGroup: 'O+',
  dob: '2001-08-15',
  profileImageUrl: require('../../../assets/pfp.png'),
};

// ─── Attendance ───────────────────────────────────────────
export const mockAttendance = {
  summary: {
    overallPercentage: 86.5,
    totalClasses: 120,
    attendedClasses: 104,
  },
  subjects: [
    { id: 'CS301', name: 'Cyber Security Fundamentals', total: 30, attended: 28, percentage: 93.33 },
    { id: 'CS302', name: 'Digital Forensics', total: 30, attended: 26, percentage: 86.67 },
    { id: 'CS303', name: 'Ethical Hacking', total: 30, attended: 24, percentage: 80.0 },
    { id: 'CS304', name: 'Disaster Management', total: 30, attended: 26, percentage: 86.67 },
  ],
};

// ─── Timetable ────────────────────────────────────────────
export const mockTimetable = [
  {
    day: 'Monday',
    classes: [
      { time: '09:00 AM - 10:00 AM', subject: 'Data Structures', faculty: 'Dr. Saleem Sanatan Kujur', room: 'Block A - 101' },
      { time: '10:15 AM - 11:15 AM', subject: 'Operating Systems', faculty: 'Prof. Vikash Aggarwal', room: 'Block A - 102' },
      { time: '11:30 AM - 12:30 PM', subject: 'Database Systems', faculty: 'Ms. Suchi Priya', room: 'Block B - 201' },
      { time: '02:00 PM - 03:00 PM', subject: 'Computer Networks', faculty: 'Prof. Kumar', room: 'Lab 3' },
    ],
  },
  {
    day: 'Tuesday',
    classes: [
      { time: '09:00 AM - 10:00 AM', subject: 'Computer Networks', faculty: 'Prof. Kumar', room: 'Block A - 103' },
      { time: '10:15 AM - 11:15 AM', subject: 'Data Structures Lab', faculty: 'Dr. Prakash', room: 'Lab 1' },
      { time: '11:30 AM - 12:30 PM', subject: 'Operating Systems', faculty: 'Prof. Vikash Aggarwal', room: 'Block A - 102' },
    ],
  },
  {
    day: 'Wednesday',
    classes: [
      { time: '09:00 AM - 10:00 AM', subject: 'Database Systems', faculty: 'Ms. Suchi Priya', room: 'Block B - 201' },
      { time: '10:15 AM - 11:15 AM', subject: 'Data Structures', faculty: 'Mr. Saleem Sanatan Kujur', room: 'Block A - 101' },
      { time: '02:00 PM - 04:00 PM', subject: 'OS Lab', faculty: 'Mr. Vikash Aggarwal', room: 'Lab 2' },
    ],
  },
  {
    day: 'Thursday',
    classes: [
      { time: '09:00 AM - 10:00 AM', subject: 'Operating Systems', faculty: 'Prof. Vikash Aggarwal', room: 'Block A - 102' },
      { time: '10:15 AM - 11:15 AM', subject: 'Computer Networks', faculty: 'Prof. Kumar', room: 'Block A - 103' },
      { time: '11:30 AM - 12:30 PM', subject: 'Data Structures', faculty: 'Dr. Sourav Kumar', room: 'Block A - 101' },
    ],
  },
  {
    day: 'Friday',
    classes: [
      { time: '09:00 AM - 10:00 AM', subject: 'Database Systems Lab', faculty: 'Ms. Suchi Priya', room: 'Lab 4' },
      { time: '11:30 AM - 12:30 PM', subject: 'Computer Networks', faculty: 'Prof. Saleem Sanatan Kujur', room: 'Block A - 103' },
    ],
  },
];

// ─── Assignments ──────────────────────────────────────────
export const mockAssignments = [
  {
    id: 'A101',
    title: 'Network Vulnerability Assessment',
    subject: 'Cyber Security Fundamentals',
    dueDate: '2026-06-20T23:59:59Z',
    status: 'pending' as const,
    description: 'Perform a full vulnerability scan on the provided subnet and document findings.',
  },
  {
    id: 'A102',
    title: 'Digital Evidence Analysis',
    subject: 'Digital Forensics',
    dueDate: '2026-06-10T23:59:59Z',
    status: 'graded' as const,
    grade: '9/10',
    description: 'Extract and document metadata from the provided disk image.',
  },
  {
    id: 'A103',
    title: 'Disaster Response Planning',
    subject: 'Disaster Management',
    dueDate: '2026-06-25T23:59:59Z',
    status: 'submitted' as const,
    description: 'Draft a 5-page rapid response plan for an urban earthquake scenario.',
  },
];

// ─── Results ──────────────────────────────────────────────
export const mockResults = {
  cgpa: 8.75,
  semesters: [
    {
      semester: 1,
      sgpa: 8.5,
      subjects: [
        { code: 'MA101', name: 'Mathematics I', grade: 'A', credits: 4 },
        { code: 'PH101', name: 'Physics', grade: 'B+', credits: 4 },
        { code: 'CS101', name: 'Intro to Programming', grade: 'A+', credits: 3 },
        { code: 'EE101', name: 'Basic Electrical', grade: 'A', credits: 3 },
      ],
    },
    {
      semester: 2,
      sgpa: 9.0,
      subjects: [
        { code: 'MA102', name: 'Mathematics II', grade: 'A+', credits: 4 },
        { code: 'CH101', name: 'Chemistry', grade: 'A', credits: 4 },
        { code: 'CS102', name: 'OOP with C++', grade: 'A', credits: 3 },
        { code: 'ME101', name: 'Engineering Drawing', grade: 'B+', credits: 3 },
      ],
    },
    {
      semester: 3,
      sgpa: 8.8,
      subjects: [
        { code: 'CS201', name: 'Discrete Mathematics', grade: 'A', credits: 4 },
        { code: 'CS202', name: 'Digital Logic', grade: 'A', credits: 4 },
        { code: 'CS203', name: 'Data Structures', grade: 'A+', credits: 4 },
      ],
    },
  ],
};

// ─── Fees ─────────────────────────────────────────────────
export const mockFees = {
  status: {
    totalAmount: 125000,
    paidAmount: 75000,
    dueAmount: 50000,
    dueDate: '2026-07-15',
  },
  history: [
    { transactionId: 'TXN998822', date: '2026-01-15', amount: 50000, method: 'UPI', status: 'SUCCESS' as const },
    { transactionId: 'TXN887711', date: '2025-07-10', amount: 25000, method: 'Credit Card', status: 'SUCCESS' as const },
  ],
};

// ─── Placement ────────────────────────────────────────────
export const mockPlacement = [
  {
    id: 'P1',
    company: 'National Cyber Security Agency',
    role: 'Security Analyst Trainee',
    ctc: '₹8,00,000',
    driveDate: '2026-08-10',
    status: 'Open' as const,
    applied: false,
    eligibility: 'CGPA ≥ 7.0, No active backlogs',
  },
  {
    id: 'P2',
    company: 'CBI Cyber Cell',
    role: 'Digital Forensics Intern',
    ctc: '₹5,50,000',
    driveDate: '2026-08-15',
    status: 'Open' as const,
    applied: true,
    eligibility: 'CGPA ≥ 6.5',
  },
  {
    id: 'P3',
    company: 'TCS Cyber Security Practice',
    role: 'Ethical Hacker Analyst',
    ctc: '₹7,00,000',
    driveDate: '2026-07-28',
    status: 'Closed' as const,
    applied: true,
    eligibility: 'CGPA ≥ 7.0',
  },
];

// ─── Notifications ────────────────────────────────────────
export const mockNotifications = [
  { id: 'N1', title: 'Police Science Seminar', body: 'Mandatory seminar on Modern Law Enforcement at Auditorium.', date: '2026-06-01T10:00:00Z', type: 'exam' as const, read: false },
  { id: 'N2', title: 'Fee Payment Reminder', body: 'Semester 6 fees are due by 15th July.', date: '2026-06-01T09:00:00Z', type: 'fee' as const, read: false },
  { id: 'N3', title: 'Cyber Lab Maintenance', body: 'Servers will be down for scheduled maintenance.', date: '2026-05-30T14:00:00Z', type: 'alert' as const, read: true },
  { id: 'N4', title: 'Placement Drive', body: 'TCS Cyber Security is visiting campus on Aug 10.', date: '2026-05-28T11:00:00Z', type: 'placement' as const, read: true },
  { id: 'N5', title: 'Library Due', body: 'Please return "Digital Evidence Collection" by tomorrow.', date: '2026-05-27T09:00:00Z', type: 'alert' as const, read: true },
];

// ─── Certificates ─────────────────────────────────────────
export const mockCertificates = [
  { id: 'C1', title: 'Semester 1 Marksheet', type: 'marksheet' as const, issueDate: '2022-01-15', downloadUrl: '#' },
  { id: 'C2', title: 'Semester 2 Marksheet', type: 'marksheet' as const, issueDate: '2022-07-20', downloadUrl: '#' },
  { id: 'C3', title: 'Bonafide Certificate', type: 'certificate' as const, issueDate: '2023-05-10', downloadUrl: '#' },
  { id: 'C4', title: 'Semester 3 Marksheet', type: 'marksheet' as const, issueDate: '2023-01-18', downloadUrl: '#' },
];
