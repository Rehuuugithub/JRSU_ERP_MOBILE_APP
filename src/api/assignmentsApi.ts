import { mockAssignments } from './mockData';
import { Assignment } from '../types/assignments';

export const assignmentsApi = {
  getAssignments: async (): Promise<Assignment[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAssignments), 500);
    });
  },

  getAssignmentById: async (id: string): Promise<Assignment | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const assignment = mockAssignments.find(a => a.id === id);
        resolve(assignment);
      }, 300);
    });
  },

  submitAssignment: async (id: string, fileUri: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // In a real app, we would upload the file here.
        // For mock purposes, we will mutate the mock data locally.
        const assignment = mockAssignments.find(a => a.id === id);
        if (assignment && assignment.status === 'pending') {
          // @ts-ignore - mutating mock data directly for demo purposes
          assignment.status = 'submitted';
        }
        resolve(true);
      }, 1500); // Simulate upload delay
    });
  }
};
