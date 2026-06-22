/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Student {
  id: string;
  rollNo: number;
  name: string;
  attendanceRate: number; // percentage, e.g. 96
  rank: number;
  avatarColor: string; // Tailwind class name
  remarks: string;
}

export interface SubjectMarks {
  english: number;
  tamilSanskrit: number;
  maths: number;
  science: number;
  socialScience: number;
}

export interface ExamRecord {
  id: string;
  studentId: string;
  examName: string; // 'Quarterly', 'Half-Yearly', 'Unit Test I', etc.
  marks: SubjectMarks;
  term: string; // 'Term 1', 'Term 2', 'Term 3'
  date: string;
}

export interface DocumentFile {
  id: string;
  name: string;
  size: string;
  uploadedAt: string;
  fileType: string; // 'pdf', 'doc', 'sheet', 'image', 'other'
  dataUrl?: string; // base64 for real download/preview (optional)
}

export interface ClassroomRule {
  id: string;
  text: string;
  category: 'do' | 'dont';
  iconName: string;
  description: string;
}

export interface StudySubject {
  id: string;
  name: string;
  timeSlot: string; // e.g. "04:30 PM - 05:30 PM"
  allocatedMinutes: number;
  completedMinutes: number;
  color: string; // e.g. "emerald" or "cyan"
  icon: string;
}

export interface AttendanceRecord {
  date: string; // YYYY-MM-DD
  status: { [studentId: string]: 'Present' | 'Absent' | 'Late' };
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  category: 'announcement' | 'event' | 'news';
  author: string;
  date: string;
  isArchived: boolean;
  attachedFileId?: string; // Reference to doc id
}
