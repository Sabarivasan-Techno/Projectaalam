/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import LoginPortal from './components/LoginPortal';
import DashboardShell from './components/DashboardShell';
import AttendanceTracker from './components/AttendanceTracker';
import MarksTracker from './components/MarksTracker';
import DocVault from './components/DocVault';
import ClassDirectory from './components/ClassDirectory';
import StudyTimetable from './components/StudyTimetable';
import TechStack from './components/TechStack';
import NoticeBoard from './components/NoticeBoard';

import { Student, ExamRecord, DocumentFile, AttendanceRecord, Notice } from './types';
import { INITIAL_STUDENTS, INITIAL_EXAMS, INITIAL_DOCUMENTS, INITIAL_NOTICES } from './data/initialData';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Sparkles, School } from 'lucide-react';

export default function App() {
  // Global States loaded with LocalStorage persistence checks
  const [isLogged, setIsLogged] = useState(() => {
    return localStorage.getItem('school_logged') === 'true';
  });

  const [username, setUsername] = useState(() => {
    return localStorage.getItem('school_username') || '';
  });

  const [userRole, setUserRole] = useState<'Teacher' | 'Student' | 'Developer'>(() => {
    return (localStorage.getItem('school_role') as any) || 'Student';
  });

  const [activeScreen, setActiveScreen] = useState('notices');

  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('school_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [exams, setExams] = useState<ExamRecord[]>(() => {
    const saved = localStorage.getItem('school_exams');
    return saved ? JSON.parse(saved) : INITIAL_EXAMS;
  });

  const [documents, setDocuments] = useState<DocumentFile[]>(() => {
    const saved = localStorage.getItem('school_documents');
    return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
  });

  const [notices, setNotices] = useState<Notice[]>(() => {
    const saved = localStorage.getItem('school_notices');
    return saved ? JSON.parse(saved) : INITIAL_NOTICES;
  });

  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem('school_attendance');
    if (saved) return JSON.parse(saved);
    // Standard default starter record for today
    const today = new Date().toISOString().split('T')[0];
    return [
      {
        date: today,
        status: {
          'stud-01': 'Present',
          'stud-02': 'Present',
          'stud-03': 'Present',
          'stud-04': 'Absent',
          'stud-05': 'Present',
          'stud-06': 'Present',
          'stud-07': 'Late',
          'stud-08': 'Present',
          'stud-09': 'Present',
          'stud-10': 'Present', // Yathendhiran
          'stud-11': 'Present',
          'stud-12': 'Present',
          'stud-13': 'Present',
          'stud-14': 'Present',
          'stud-15': 'Present'
        }
      }
    ];
  });

  const [loading, setLoading] = useState(true);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('school_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('school_exams', JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem('school_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('school_notices', JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem('school_attendance', JSON.stringify(attendanceRecords));
  }, [attendanceRecords]);

  // Handle splash loading entry sequence
  useEffect(() => {
    const delay = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(delay);
  }, []);

  const handleLogin = (name: string, role: 'Teacher' | 'Student' | 'Developer') => {
    setUsername(name);
    setUserRole(role);
    setIsLogged(true);
    localStorage.setItem('school_logged', 'true');
    localStorage.setItem('school_username', name);
    localStorage.setItem('school_role', role);
  };

  const handleLogout = () => {
    setIsLogged(false);
    localStorage.removeItem('school_logged');
    localStorage.removeItem('school_username');
    localStorage.removeItem('school_role');
  };

  // State modification events
  const handleSaveAttendance = (date: string, records: { [studentId: string]: 'Present' | 'Absent' | 'Late' }) => {
    setAttendanceRecords((prev) => {
      const filtered = prev.filter((r) => r.date !== date);
      const updated = [...filtered, { date, status: records }];
      
      // Realistically adjust corresponding students attendanceRate history whenever teacher commits roll call!
      setStudents((prevStudents) => {
        return prevStudents.map((std) => {
          // Count total records for student
          let totalDays = updated.length;
          let presentCount = 0;
          updated.forEach((day) => {
            const status = day.status[std.id];
            if (status === 'Present' || status === 'Late') {
              presentCount++;
            }
          });
          const calculatedRate = Math.min(100, Math.round((presentCount / totalDays) * 100));
          return {
            ...std,
            attendanceRate: calculatedRate
          };
        });
      });

      return updated;
    });
  };

  const handleAddExamRecord = (record: ExamRecord) => {
    setExams((prev) => [...prev, record]);
  };

  const handleUploadDocument = (doc: DocumentFile) => {
    setDocuments((prev) => [doc, ...prev]);
  };

  const handleDeleteDocument = (docId: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== docId));
  };

  const handleAddNotice = (notice: Notice) => {
    setNotices((prev) => [notice, ...prev]);
  };

  const handleToggleArchiveNotice = (noticeId: string) => {
    setNotices((prev) => prev.map((n) => n.id === noticeId ? { ...n, isArchived: !n.isArchived } : n));
  };

  const handleDeleteNotice = (noticeId: string) => {
    setNotices((prev) => prev.filter((n) => n.id !== noticeId));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-100">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-4"
        >
          <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center text-slate-950 mx-auto animate-bounce shadow-[0_0_40px_rgba(34,197,94,0.15)]">
            <School className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-extrabold tracking-widest text-emerald-400 font-mono uppercase">AALAM SYSTEM</h1>
            <p className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">Connecting Students • Powering Excellence</p>
          </div>
          
          <div className="flex justify-center pt-2">
            <Loader2 className="w-5 h-5 text-emerald-400 animate-spin" />
          </div>
        </motion.div>
      </div>
    );
  }

  if (!isLogged) {
    return <LoginPortal onLoginSuccess={handleLogin} />;
  }

  return (
    <DashboardShell
      currentUser={username}
      currentUserRole={userRole}
      onLogout={handleLogout}
      activeScreen={activeScreen}
      setActiveScreen={setActiveScreen}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeScreen}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
        >
          {activeScreen === 'notices' && (
            <NoticeBoard
              notices={notices}
              documents={documents}
              onAddNotice={handleAddNotice}
              onToggleArchiveNotice={handleToggleArchiveNotice}
              onDeleteNotice={handleDeleteNotice}
              onUploadDocument={handleUploadDocument}
              currentUserRole={userRole}
              currentUsername={username}
            />
          )}

          {activeScreen === 'attendance' && (
            <AttendanceTracker
              students={students}
              attendanceRecords={attendanceRecords}
              onSaveAttendance={handleSaveAttendance}
              currentUserRole={userRole}
              currentUsername={username}
            />
          )}

          {activeScreen === 'marks' && (
            <MarksTracker
              students={students}
              exams={exams}
              onAddExamRecord={handleAddExamRecord}
              currentUserRole={userRole}
            />
          )}

          {activeScreen === 'vault' && (
            <DocVault
              documents={documents}
              onUploadDocument={handleUploadDocument}
              onDeleteDocument={handleDeleteDocument}
              currentUserRole={userRole}
            />
          )}

          {activeScreen === 'directory' && (
            <ClassDirectory students={students} />
          )}

          {activeScreen === 'timetable' && (
            <StudyTimetable />
          )}

          {activeScreen === 'tech' && (
            <TechStack />
          )}
        </motion.div>
      </AnimatePresence>
    </DashboardShell>
  );
}
