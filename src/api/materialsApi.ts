import { mockStudyMaterials } from './mockData/mockMaterialsData';
import { StudyMaterial } from '../types/materials';

export const materialsApi = {
  getMaterials: async (): Promise<StudyMaterial[]> => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockStudyMaterials), 600);
    });
  },

  getMaterialById: async (id: string): Promise<StudyMaterial | undefined> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const material = mockStudyMaterials.find(m => m.id === id);
        resolve(material);
      }, 300);
    });
  },
};
