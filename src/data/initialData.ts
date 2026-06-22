/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student, ExamRecord, ClassroomRule, StudySubject, DocumentFile, Notice } from '../types';

export const INITIAL_STUDENTS: Student[] = [
  { id: 'stud-01', rollNo: 1, name: 'Aditya K.', attendanceRate: 98, rank: 4, avatarColor: 'from-pink-500 to-rose-500', remarks: 'Exceptional in sports and mathematical logic.' },
  { id: 'stud-02', rollNo: 2, name: 'Charanya S.', attendanceRate: 95, rank: 3, avatarColor: 'from-purple-500 to-indigo-500', remarks: 'Very creative, great leadership in Science exhibitions.' },
  { id: 'stud-03', rollNo: 3, name: 'Devedarshan M.', attendanceRate: 92, rank: 9, avatarColor: 'from-blue-500 to-cyan-500', remarks: 'Consistent performer, shows keen interest in physics.' },
  { id: 'stud-04', rollNo: 4, name: 'Harish Prasad V.', attendanceRate: 88, rank: 11, avatarColor: 'from-teal-500 to-emerald-500', remarks: 'Needs to focus on language subjects. Good coder.' },
  { id: 'stud-05', rollNo: 5, name: 'Kavin Kumar S.', attendanceRate: 97, rank: 6, avatarColor: 'from-green-500 to-lime-500', remarks: 'Brilliant comprehension skills, quiet in class.' },
  { id: 'stud-06', rollNo: 6, name: 'Logeshwari R.', attendanceRate: 96, rank: 5, avatarColor: 'from-yellow-500 to-amber-500', remarks: 'Outstanding speaker, represents school in debates.' },
  { id: 'stud-07', rollNo: 7, name: 'Madhan S.', attendanceRate: 91, rank: 12, avatarColor: 'from-orange-500 to-red-500', remarks: 'Active in group projects, showing steady improvement.' },
  { id: 'stud-08', rollNo: 8, name: 'Nila Bharathi P.', attendanceRate: 99, rank: 2, avatarColor: 'from-fuchsia-500 to-pink-500', remarks: 'Sincere listener. Outstanding assignments work.' },
  { id: 'stud-09', rollNo: 9, name: 'Pranav Vignesh A.', attendanceRate: 94, rank: 8, avatarColor: 'from-indigo-500 to-blue-500', remarks: 'Excellent cricket player, balanced focus on academics.' },
  { id: 'stud-10', rollNo: 10, name: 'Yathendhiran (Developer)', attendanceRate: 100, rank: 1, avatarColor: 'from-cyan-400 to-emerald-400', remarks: 'Lead developer, software prodigy, unmatched logical skills.' },
  { id: 'stud-11', rollNo: 11, name: 'Renuka Devi K.', attendanceRate: 97, rank: 7, avatarColor: 'from-rose-400 to-orange-400', remarks: 'Highly methodical, excellent language articulation.' },
  { id: 'stud-12', rollNo: 12, name: 'Sanjay Karthik M.', attendanceRate: 90, rank: 13, avatarColor: 'from-violet-500 to-fuchsia-500', remarks: 'Good analytical skills, active quiz team builder.' },
  { id: 'stud-13', rollNo: 13, name: 'Tarun Prasanna V.', attendanceRate: 93, rank: 10, avatarColor: 'from-emerald-400 to-teal-600', remarks: 'Inquisitive mind, passionate about historical facts.' },
  { id: 'stud-14', rollNo: 14, name: 'Vaishnavi S.', attendanceRate: 96, rank: 14, avatarColor: 'from-purple-400 to-pink-600', remarks: 'Articulate writer, editor of Class 10 monthly wall magazine.' },
  { id: 'stud-15', rollNo: 15, name: 'Yazhini B.', attendanceRate: 95, rank: 15, avatarColor: 'from-teal-400 to-indigo-500', remarks: 'Passionate artist, excels in visual science models.' },
];

export const INITIAL_EXAMS: ExamRecord[] = [
  // Quarterly Exams
  {
    id: 'exam-01',
    studentId: 'stud-10', // Yathendhiran
    examName: 'Quarterly Examination',
    term: 'Term 1',
    date: '2026-09-18',
    marks: { english: 98, tamilSanskrit: 99, maths: 100, science: 100, socialScience: 99 }
  },
  {
    id: 'exam-02',
    studentId: 'stud-08', // Nila Bharathi
    examName: 'Quarterly Examination',
    term: 'Term 1',
    date: '2026-09-18',
    marks: { english: 95, tamilSanskrit: 96, maths: 98, science: 99, socialScience: 95 }
  },
  {
    id: 'exam-03',
    studentId: 'stud-01', // Aditya
    examName: 'Quarterly Examination',
    term: 'Term 1',
    date: '2026-09-18',
    marks: { english: 90, tamilSanskrit: 92, maths: 99, science: 94, socialScience: 91 }
  },
  {
    id: 'exam-04',
    studentId: 'stud-02', // Charanya
    examName: 'Quarterly Examination',
    term: 'Term 1',
    date: '2026-09-18',
    marks: { english: 94, tamilSanskrit: 95, maths: 93, science: 96, socialScience: 95 }
  },
  {
    id: 'exam-05',
    studentId: 'stud-05', // Kavin
    examName: 'Quarterly Examination',
    term: 'Term 1',
    date: '2026-09-18',
    marks: { english: 91, tamilSanskrit: 89, maths: 94, science: 93, socialScience: 92 }
  },

  // Half-Yearly Exams
  {
    id: 'exam-06',
    studentId: 'stud-10', // Yathendhiran
    examName: 'Half-Yearly Examination',
    term: 'Term 2',
    date: '2026-12-12',
    marks: { english: 99, tamilSanskrit: 98, maths: 100, science: 100, socialScience: 100 }
  },
  {
    id: 'exam-07',
    studentId: 'stud-08', // Nila Bharathi
    examName: 'Half-Yearly Examination',
    term: 'Term 2',
    date: '2026-12-12',
    marks: { english: 97, tamilSanskrit: 94, maths: 99, science: 96, socialScience: 97 }
  },
  {
    id: 'exam-08',
    studentId: 'stud-02', // Charanya
    examName: 'Half-Yearly Examination',
    term: 'Term 2',
    date: '2026-12-12',
    marks: { english: 96, tamilSanskrit: 97, maths: 95, science: 98, socialScience: 96 }
  }
];

export const CLASSROOM_RULES: ClassroomRule[] = [
  // Do's
  {
    id: 'rule-do-1',
    category: 'do',
    text: 'Punctuality is Pride',
    iconName: 'Clock',
    description: 'Enter the classroom at least 5 minutes before the bell rings.'
  },
  {
    id: 'rule-do-2',
    category: 'do',
    text: 'Raise Your Hand',
    iconName: 'Hand',
    description: 'Wait for acknowledgement before speaking or leaving your seat.'
  },
  {
    id: 'rule-do-3',
    category: 'do',
    text: 'Respect Each Other',
    iconName: 'Heart',
    description: 'Listen carefully when your peers or teachers are sharing ideas.'
  },
  {
    id: 'rule-do-4',
    category: 'do',
    text: 'Wear Correct Uniform',
    iconName: 'Shirt',
    description: 'Ensure neat and clean standard attire with official school ID cards.'
  },
  {
    id: 'rule-do-5',
    category: 'do',
    text: 'Keep It Clean',
    iconName: 'Trash',
    description: 'Throw waste only in the designated dustbins. Maintain your desk tidy.'
  },

  // Don'ts
  {
    id: 'rule-dont-1',
    category: 'dont',
    text: 'No Side Conversations',
    iconName: 'MessageSquareOff',
    description: 'Refrain from whispering or distracting others during lectures.'
  },
  {
    id: 'rule-dont-2',
    category: 'dont',
    text: 'Avoid Smart Devices',
    iconName: 'SmartphoneOff',
    description: 'Phones, smartwatches, or tablets must be powered off during hours.'
  },
  {
    id: 'rule-dont-3',
    category: 'dont',
    text: 'No Food/Drinks are Allowed',
    iconName: 'Cookie',
    description: 'Snacking is prohibited during active teaching. Keep bottles on the table.'
  },
  {
    id: 'rule-dont-4',
    category: 'dont',
    text: 'No Late Submissions',
    iconName: 'CalendarOff',
    description: 'Do not miss homework milestones without formal parent permission.'
  },
  {
    id: 'rule-dont-5',
    category: 'dont',
    text: 'Zero Toleration on Cheating',
    iconName: 'ShieldAlert',
    description: 'Plagiarism or copying in exams leads to immediate suspension.'
  }
];

export const INITIAL_TIMETABLE: StudySubject[] = [
  { id: 'sub-01', name: 'Mathematics', timeSlot: '04:30 PM - 05:30 PM', allocatedMinutes: 60, completedMinutes: 45, color: 'emerald', icon: 'Calculator' },
  { id: 'sub-02', name: 'Science (Physics & Chemistry)', timeSlot: '05:40 PM - 06:40 PM', allocatedMinutes: 60, completedMinutes: 50, color: 'cyan', icon: 'Atom' },
  { id: 'sub-03', name: 'English Literature', timeSlot: '06:50 PM - 07:30 PM', allocatedMinutes: 40, completedMinutes: 10, color: 'indigo', icon: 'BookOpen' },
  { id: 'sub-04', name: 'Social Science', timeSlot: '08:00 PM - 08:50 PM', allocatedMinutes: 50, completedMinutes: 0, color: 'fuchsia', icon: 'Globe' },
  { id: 'sub-05', name: 'Tamil / Sanskrit Coding', timeSlot: '09:00 PM - 09:45 PM', allocatedMinutes: 45, completedMinutes: 40, color: 'amber', icon: 'Code' }
];

export const INITIAL_DOCUMENTS: DocumentFile[] = [
  { id: 'doc-01', name: 'Class 10 - Mathematics Trigonometry Formulas.pdf', size: '1.2 MB', uploadedAt: '2026-06-15', fileType: 'pdf' },
  { id: 'doc-02', name: 'Aalam School Science Blueprint 2026.pdf', size: '840 KB', uploadedAt: '2026-06-18', fileType: 'pdf' },
  { id: 'doc-03', name: 'English Prose Chapters and Syllabus Breakup.docx', size: '3.4 MB', uploadedAt: '2026-06-21', fileType: 'doc' },
];

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'notice-1',
    title: 'Unit Test III Scheduled Timetable',
    content: 'The official timetable for Unit Test III starting from July 1st has been published. All syllabus portions up to June 20th are included. Please verify subject times on the official schedule attachment.',
    category: 'announcement',
    author: 'Principal Office',
    date: '2026-06-20',
    isArchived: false,
    attachedFileId: 'doc-02'
  },
  {
    id: 'notice-2',
    title: 'Thozhupedu Campus Science Exhibition 2026',
    content: 'We are proud to announce the Annual Inter-School Science Exhibition to be held on August 15th, 2026. Projects can be submitted in groups of max 4. Registered teams will get special lab sessions with experimental rigs.',
    category: 'event',
    author: 'Teacher Prema',
    date: '2026-06-19',
    isArchived: false
  },
  {
    id: 'notice-3',
    title: 'Aalam School Sports Complex Inauguration',
    content: 'The new multi-sport complex on school grounds was officially inaugurated today by our esteemed alum. The facility includes indoor badminton courts, table tennis spaces, and standard athletics arenas.',
    category: 'news',
    author: 'Admin Office',
    date: '2026-06-21',
    isArchived: false
  }
];

