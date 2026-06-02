import { mockStudent } from './mockData';
import { AcademicInfo, DigitalID } from '../types/profile';

const mockAcademicInfo: AcademicInfo = {
  currentSemester: mockStudent.semester,
  currentCGPA: 8.75,
  history: [
    {
      id: '1',
      degree: 'Higher Secondary (12th)',
      institution: 'Delhi Public School',
      yearOfCompletion: '2023',
      score: '92%',
    },
    {
      id: '2',
      degree: 'Secondary (10th)',
      institution: 'Delhi Public School',
      yearOfCompletion: '2021',
      score: '95%',
    },
  ],
};

const mockDigitalID: DigitalID = {
  studentId: mockStudent.id,
  name: `${mockStudent.firstName} ${mockStudent.lastName}`.trim(),
  course: mockStudent.course,
  validUntil: '2026-06-30',
  bloodGroup: mockStudent.bloodGroup,
  photoUrl: mockStudent.profileImageUrl,
  barcodeData: mockStudent.id,
};

export const profileApi = {
  getAcademicInfo: async (): Promise<AcademicInfo> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAcademicInfo), 800);
    });
  },
  
  getDigitalID: async (): Promise<DigitalID> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockDigitalID), 800);
    });
  },
};
