export interface StudyMaterial {
  id: string;
  title: string;
  subject: string;
  category: 'PDF' | 'Notes' | 'Video' | 'Document';
  size: string;
  dateAdded: string;
  author: string;
  description: string;
  url: string;
}
