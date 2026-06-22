/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Student, ExamRecord, SubjectMarks } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Plus, FileSpreadsheet, Send, TrendingUp, Check, RefreshCw, Star, Info, User, ChevronRight } from 'lucide-react';

interface MarksTrackerProps {
  students: Student[];
  exams: ExamRecord[];
  onAddExamRecord: (record: ExamRecord) => void;
  currentUserRole: 'Teacher' | 'Student' | 'Developer';
}

export default function MarksTracker({
  students,
  exams,
  onAddExamRecord,
  currentUserRole
}: MarksTrackerProps) {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[9]?.id || students[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'view' | 'add'>('view');

  // Input state for adding exam records
  const [examName, setExamName] = useState('Unit Test I');
  const [customExamName, setCustomExamName] = useState('');
  const [term, setTerm] = useState('Term 1');
  const [english, setEnglish] = useState(85);
  const [tamilSanskrit, setTamilSanskrit] = useState(85);
  const [maths, setMaths] = useState(90);
  const [science, setScience] = useState(90);
  const [socialScience, setSocialScience] = useState(85);
  const [addRecordStudentId, setAddRecordStudentId] = useState(students[0]?.id || '');

  const [toastMessage, setToastMessage] = useState('');

  // Selected Student records
  const studentExams = exams.filter((record) => record.studentId === selectedStudentId);
  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  // Form Submission
  const handleSubmitExam = (e: React.FormEvent) => {
    e.preventDefault();

    const actualExamName = examName === 'Custom' ? customExamName : examName;

    if (!actualExamName.trim()) {
      alert('Please specify an Exam Name.');
      return;
    }

    const marks: SubjectMarks = {
      english: Math.min(100, Math.max(0, Number(english))),
      tamilSanskrit: Math.min(100, Math.max(0, Number(tamilSanskrit))),
      maths: Math.min(100, Math.max(0, Number(maths))),
      science: Math.min(100, Math.max(0, Number(science))),
      socialScience: Math.min(100, Math.max(0, Number(socialScience)))
    };

    const newRecord: ExamRecord = {
      id: `exam-${Date.now()}`,
      studentId: addRecordStudentId,
      examName: actualExamName,
      term: term,
      date: new Date().toISOString().split('T')[0],
      marks
    };

    onAddExamRecord(newRecord);
    setToastMessage(`Saved ${actualExamName} for ${students.find(s => s.id === addRecordStudentId)?.name || 'student'}`);
    
    // Switch to viewing the updated student
    setSelectedStudentId(addRecordStudentId);
    setActiveTab('view');

    // Clear inputs
    setCustomExamName('');
    setTimeout(() => {
      setToastMessage('');
    }, 4500);
  };

  // Performance helpers
  const calculateTotal = (marks: SubjectMarks) => {
    return marks.english + marks.tamilSanskrit + marks.maths + marks.science + marks.socialScience;
  };

  const calculatePercentage = (marks: SubjectMarks) => {
    return Math.round((calculateTotal(marks) / 500) * 100);
  };

  const getPassStatus = (g: number) => {
    return g >= 40 ? 'PASS' : 'FAIL';
  };

  const calculateGrade = (percent: number) => {
    if (percent >= 95) return 'A+ Outstanding';
    if (percent >= 90) return 'A Excellent';
    if (percent >= 80) return 'B Good';
    if (percent >= 70) return 'C Satisfactory';
    if (percent >= 50) return 'D Average';
    return 'E Needs Coaching';
  };

  const getSubjectColor = (subject: string): string => {
    const scheme: { [key: string]: string } = {
      Maths: 'bg-emerald-500 text-emerald-400 border-emerald-500/20',
      Science: 'bg-cyan-500 text-cyan-400 border-cyan-500/20',
      English: 'bg-indigo-500 text-indigo-400 border-indigo-500/20',
      TamilSanskrit: 'bg-amber-500 text-amber-400 border-amber-500/20',
      SocialScience: 'bg-pink-500 text-pink-400 border-pink-500/20'
    };
    return scheme[subject] || 'bg-slate-500 text-slate-400 border-slate-500/10';
  };

  // Class Toppers Calculation
  const classToppersList = React.useMemo(() => {
    // Generate averages per student
    const studentAverages = students.map((std) => {
      const stdRecords = exams.filter((ex) => ex.studentId === std.id);
      if (stdRecords.length === 0) return { student: std, avgPercent: 0, count: 0 };
      const sumPercent = stdRecords.reduce((sum, ex) => sum + calculatePercentage(ex.marks), 0);
      return { 
        student: std, 
        avgPercent: Math.round(sumPercent / stdRecords.length),
        count: stdRecords.length
      };
    });
    // Sort descending
    return studentAverages
      .filter((item) => item.avgPercent > 0)
      .sort((a, b) => b.avgPercent - a.avgPercent)
      .slice(0, 4);
  }, [students, exams]);

  return (
    <div className="space-y-6">
      {/* Toast Alert Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 bg-sophisticated-card border border-sophisticated-accent text-sophisticated-accent py-3 px-5 rounded-xl shadow-xl flex items-center gap-3 font-mono text-xs"
          >
            <Check className="w-4 h-4 text-sophisticated-accent animate-bounce" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Side: Student Quick-Selection Registry Panel */}
        <div className="w-full lg:w-1/3 bg-sophisticated-card border border-sophisticated-border rounded-2xl p-5 flex flex-col h-[580px] shadow-xl">
          <div className="mb-4">
            <span className="text-[10px] font-mono tracking-widest text-sophisticated-accent uppercase">ACADEMIC DATASETS</span>
            <h3 className="text-lg font-serif italic text-white mt-1 tracking-wide">Class Roll Registry</h3>
            <p className="text-xs text-slate-400">Select any student below to view their active progress report</p>
          </div>

          <div className="overflow-y-auto flex-1 space-y-2 pr-1.5 custom-scroll">
            {students.map((student) => {
              const active = student.id === selectedStudentId;
              const records = exams.filter((e) => e.studentId === student.id);
              const lastExamPercentage = records.length > 0 ? calculatePercentage(records[records.length - 1].marks) : null;

              return (
                <button
                  id={`select-student-marks-${student.id}`}
                  key={student.id}
                  onClick={() => setSelectedStudentId(student.id)}
                  className={`w-full p-3.5 rounded-xl text-left border flex items-center justify-between transition-all cursor-pointer ${
                    active 
                      ? 'bg-[#0a0a0a] border-sophisticated-accent/40 shadow-md shadow-cyan-950/20' 
                      : 'bg-[#0a0a0a]/20 border-transparent hover:bg-[#0a0a0a]/60 hover:border-sophisticated-border'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${student.avatarColor} text-slate-950 font-bold text-xs flex items-center justify-center`}>
                      {student.name[0]}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-200">{student.name}</h4>
                      <p className="text-[10px] font-mono text-slate-500">Roll No: {String(student.rollNo).padStart(2, '0')}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    {lastExamPercentage !== null ? (
                      <div>
                        <span className="text-xs font-mono font-bold text-sophisticated-accent">{lastExamPercentage}%</span>
                        <span className="block text-[8px] text-slate-500 font-mono">Last Avg</span>
                      </div>
                    ) : (
                      <span className="text-[9px] font-mono text-slate-600 italic">No exams</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Ledger / Add New View Modules */}
        <div className="w-full lg:w-2/3 flex flex-col space-y-6">

          {/* Tab Selection Header */}
          <div className="bg-sophisticated-card border border-sophisticated-border p-2.5 rounded-2xl flex items-center justify-between">
            <div className="flex gap-1.5">
              <button
                id="tab-view-marks"
                onClick={() => setActiveTab('view')}
                className={`py-2 px-4 text-xs font-semibold rounded-xl flex items-center gap-2 transition-all cursor-pointer border ${
                  activeTab === 'view' 
                    ? 'bg-sophisticated-accent-dim text-sophisticated-accent border-sophisticated-accent/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#0a0a0a]/20 border-transparent'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                Score Report Card
              </button>
              
              <button
                id="tab-add-marks"
                onClick={() => setActiveTab('add')}
                className={`py-2 px-4 text-xs font-semibold rounded-xl flex items-center gap-2 transition-all cursor-pointer border ${
                  activeTab === 'add' 
                    ? 'bg-sophisticated-accent-dim text-sophisticated-accent border-sophisticated-accent/30 shadow' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#0a0a0a]/20 border-transparent'
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
                Add New Record Ledger
              </button>
            </div>

            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest hidden sm:inline mr-2">
              Aalam Int. School, Thozhupedu
            </span>
          </div>

          <AnimatePresence mode="wait">
            
            {activeTab === 'view' ? (
              
              /* Score Report display for selected student */
              <motion.div
                key="marks-view"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {selectedStudent ? (
                  <div className="bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl relative overflow-hidden">
                    {/* Retro-futuristic top card badge */}
                    <div className="absolute top-0 right-0 w-48 h-48 bg-sophisticated-accent/5 blur-[45px] rounded-full pointer-events-none" />

                    {/* Report header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-sophisticated-border pb-5 gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedStudent.avatarColor} text-slate-950 font-bold text-lg flex items-center justify-center shadow-lg border border-[#0a0a0a]`}>
                          {selectedStudent.name[0]}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h3 className="text-lg font-serif italic text-white">{selectedStudent.name}</h3>
                            <span className="text-[9px] bg-sophisticated-accent/10 border border-sophisticated-accent/20 text-sophisticated-accent px-2 py-0.5 rounded-full font-mono font-semibold uppercase">
                              ROLL_NO {selectedStudent.rollNo}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">Primary Scholar Class 10th — Academic Session 2026</p>
                        </div>
                      </div>

                      {/* Display Class Rank */}
                      <div className="p-3 bg-[#0a0a0a] border border-sophisticated-border rounded-xl flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#00f2ff]/10 flex items-center justify-center text-sophisticated-accent border border-sophisticated-accent/20">
                          <Star className="w-5 h-5 fill-sophisticated-accent/20" />
                        </div>
                        <div>
                          <span className="block text-[9px] font-mono text-slate-500 uppercase">Class Rank</span>
                          <span className="text-sm font-bold text-white">No. {selectedStudent.rank} in Class</span>
                        </div>
                      </div>
                    </div>

                    {/* Score logs list */}
                    {studentExams.length === 0 ? (
                      <div className="py-20 text-center space-y-4">
                        <div className="inline-flex p-3 bg-[#0a0a0a] border border-sophisticated-border rounded-full text-slate-500">
                          <Info className="w-6 h-6 animate-pulse" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-slate-300 font-serif italic">No Exam Marks Recorded</h4>
                          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">Create a new exam marks report ledger for this student by triggering the 'Add New Record' tab above.</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-8 mt-6">
                        {studentExams.map((exam) => {
                          const percent = calculatePercentage(exam.marks);
                          const total = calculateTotal(exam.marks);
                          const status = getPassStatus(percent);
                          const grade = calculateGrade(percent);

                          return (
                            <div key={exam.id} className="bg-[#0a0a0a]/60 border border-sophisticated-border rounded-xl p-5 space-y-5">
                              {/* Exam overview info */}
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-sophisticated-border pb-3 gap-2">
                                <div>
                                  <h4 className="text-xs font-bold text-sophisticated-accent font-mono tracking-wider uppercase">{exam.examName}</h4>
                                  <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5 font-mono">
                                    <span>Term: {exam.term}</span> • <span>Published: {exam.date}</span>
                                  </p>
                                </div>

                                <div className="flex items-center gap-2">
                                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-black border border-sophisticated-border text-slate-300 font-mono">{grade}</span>
                                  <span className={`text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full ${
                                    status === 'PASS' 
                                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                  }`}>
                                    {status}
                                  </span>
                                </div>
                              </div>

                              {/* Progress bar visualizer */}
                              <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                  <span className="text-xs text-slate-400 font-medium">Consolidated performance</span>
                                  <span className="text-xs font-mono font-bold text-white">{total}/500 ({percent}%)</span>
                                </div>
                                <div className="w-full bg-[#050505] rounded-full h-2 overflow-hidden border border-sophisticated-border">
                                  <div 
                                    className="h-full bg-sophisticated-accent rounded-full transition-all duration-700"
                                    style={{ width: `${percent}%` }}
                                  />
                                </div>
                              </div>

                              {/* Grid subject layout with discrete progress bars */}
                              <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5 pt-2">
                                {[
                                  { score: exam.marks.english, label: 'English Literature' },
                                  { score: exam.marks.tamilSanskrit, label: 'Tamil / Sanskrit' },
                                  { score: exam.marks.maths, label: 'Mathematics' },
                                  { score: exam.marks.science, label: 'Science' },
                                  { score: exam.marks.socialScience, label: 'Social Science' }
                                ].map((sub) => (
                                  <div key={sub.label} className="bg-[#050505] rounded-lg p-3 border border-sophisticated-border flex flex-col justify-between h-[85px]">
                                    <span className="text-[10px] text-slate-400 font-bold truncate mt-0.5 leading-tight">{sub.label}</span>
                                    <div>
                                      <div className="flex items-baseline justify-between mt-1.5">
                                        <span className="text-sm font-extrabold text-white font-mono">{sub.score}</span>
                                        <span className="text-[9px] text-slate-500 font-mono">/100</span>
                                      </div>
                                      <div className="w-full bg-[#0a0a0a] border border-sophisticated-border rounded-full h-1 overflow-hidden mt-1.5">
                                        <div 
                                          className={`h-full rounded-full ${
                                            sub.score >= 90 ? 'bg-[#00f2ff]' : sub.score >= 75 ? 'bg-cyan-500' : sub.score >= 40 ? 'bg-amber-500' : 'bg-rose-500'
                                          }`}
                                          style={{ width: `${sub.score}%` }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ) : null}

                {/* Bottom Toppers Widget */}
                {classToppersList.length > 0 && (
                  <div className="bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center gap-2 mb-4">
                      <Star className="w-4 h-4 text-sophisticated-accent fill-sophisticated-accent/20" />
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-widest font-mono">Class Leaderboard Leaders</h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                      {classToppersList.map((item, idx) => (
                        <div 
                          key={item.student.id}
                          className="bg-[#0a0a0a] border border-sophisticated-border p-3.5 rounded-xl flex items-center gap-3 relative"
                        >
                          <div className="absolute top-2 right-2 text-[10px] font-mono font-bold text-sophisticated-accent bg-sophisticated-accent/10 px-1.5 py-0.5 rounded leading-none border border-sophisticated-accent/10">
                            #{idx + 1}
                          </div>

                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${item.student.avatarColor} text-slate-950 font-bold text-sm flex items-center justify-center`}>
                            {item.student.name[0]}
                          </div>

                          <div>
                            <h5 className="text-xs font-bold text-slate-200 truncate max-w-[100px]">{item.student.name}</h5>
                            <span className="text-[10px] font-mono text-sophisticated-accent font-bold">{item.avgPercent}% Average</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
              
            ) : (
              
              /* Add Score record ledger entry */
              <motion.div
                key="marks-add"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center gap-3.5 border-b border-sophisticated-border pb-4 mb-6">
                  <div className="w-9 h-9 rounded-xl bg-sophisticated-accent/10 flex items-center justify-center text-sophisticated-accent border border-sophisticated-accent/20">
                    <FileSpreadsheet className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-white uppercase tracking-wider font-mono">Input Marks Registry</h4>
                    <p className="text-xs text-slate-400">Add quarterly, mid-term, or custom diagnostic marks</p>
                  </div>
                </div>

                <form onSubmit={handleSubmitExam} className="space-y-6">
                  {currentUserRole === 'Student' && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-400 font-mono flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                      ACCESS LOCKED: Student accounts are restricted from modifying the school grade ledger databases.
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Select Student */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Select Student Target</label>
                      <select
                        id="form-marks-student"
                        disabled={currentUserRole === 'Student'}
                        value={addRecordStudentId}
                        onChange={(e) => setAddRecordStudentId(e.target.value)}
                        className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2.5 px-3 rounded-lg outline-none cursor-pointer text-slate-100"
                      >
                        {students.map((s) => (
                          <option key={s.id} value={s.id} className="bg-[#050505] text-slate-100">{s.name} (Roll: {s.rollNo})</option>
                        ))}
                      </select>
                    </div>

                    {/* Selected Exam Type */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Exam Title Category</label>
                      <select
                        id="form-marks-exam"
                        disabled={currentUserRole === 'Student'}
                        value={examName}
                        onChange={(e) => setExamName(e.target.value)}
                        className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2.5 px-3 rounded-lg outline-none cursor-pointer text-slate-100"
                      >
                        <option value="Unit Test I" className="bg-[#050505]">Unit Test I</option>
                        <option value="Unit Test II" className="bg-[#050505]">Unit Test II</option>
                        <option value="Quarterly Examination" className="bg-[#050505]">Quarterly Examination</option>
                        <option value="Half-Yearly Examination" className="bg-[#050505]">Half-Yearly Examination</option>
                        <option value="Pre-Board Examination" className="bg-[#050505]">Pre-Board Examination</option>
                        <option value="Custom" className="bg-[#050505]">Custom Named...</option>
                      </select>
                    </div>

                    {/* Term */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Academic Term Year</label>
                      <select
                        id="form-marks-term"
                        disabled={currentUserRole === 'Student'}
                        value={term}
                        onChange={(e) => setTerm(e.target.value)}
                        className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2.5 px-3 rounded-lg outline-none cursor-pointer text-slate-100"
                      >
                        <option value="Term 1" className="bg-[#050505]">Term 1 (First Half)</option>
                        <option value="Term 2" className="bg-[#050505]">Term 2 (Mid Year)</option>
                        <option value="Term 3" className="bg-[#050505]">Term 3 (Finals)</option>
                      </select>
                    </div>
                  </div>

                  {examName === 'Custom' && (
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Specify Custom Exam Title Name</label>
                      <input
                        id="form-marks-custom-exam"
                        type="text"
                        disabled={currentUserRole === 'Student'}
                        placeholder="e.g. Science Diagnostic test, Weekly Class test 3..."
                        value={customExamName}
                        onChange={(e) => setCustomExamName(e.target.value)}
                        className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2.5 px-3 rounded-lg outline-none"
                      />
                    </div>
                  )}

                  {/* Subject Inputs */}
                  <div className="border-t border-sophisticated-border pt-5 space-y-4">
                    <h5 className="text-xs font-semibold text-slate-300 font-mono uppercase tracking-wider">Individual Subjects Score Inputs (/100)</h5>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                      {/* English literature */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 uppercase">English Lit.</label>
                        <input
                          id="form-marks-english"
                          type="number"
                          disabled={currentUserRole === 'Student'}
                          min="0"
                          max="100"
                          value={english}
                          onChange={(e) => setEnglish(Number(e.target.value))}
                          className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2 px-3 rounded-lg outline-none font-mono text-center font-bold"
                        />
                      </div>

                      {/* Tamil or Sanskrit */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 uppercase">Tamil / Sanskrit</label>
                        <input
                          id="form-marks-tamil"
                          type="number"
                          disabled={currentUserRole === 'Student'}
                          min="0"
                          max="100"
                          value={tamilSanskrit}
                          onChange={(e) => setTamilSanskrit(Number(e.target.value))}
                          className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2 px-3 rounded-lg outline-none font-mono text-center font-bold"
                        />
                      </div>

                      {/* Mathematics */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 uppercase">Mathematics</label>
                        <input
                          id="form-marks-maths"
                          type="number"
                          disabled={currentUserRole === 'Student'}
                          min="0"
                          max="100"
                          value={maths}
                          onChange={(e) => setMaths(Number(e.target.value))}
                          className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2 px-3 rounded-lg outline-none font-mono text-center font-bold"
                        />
                      </div>

                      {/* Science */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 uppercase">Science</label>
                        <input
                          id="form-marks-science"
                          type="number"
                          disabled={currentUserRole === 'Student'}
                          min="0"
                          max="100"
                          value={science}
                          onChange={(e) => setScience(Number(e.target.value))}
                          className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2 px-3 rounded-lg outline-none font-mono text-center font-bold"
                        />
                      </div>

                      {/* Social science */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 uppercase">Social Sci.</label>
                        <input
                          id="form-marks-social"
                          type="number"
                          disabled={currentUserRole === 'Student'}
                          min="0"
                          max="100"
                          value={socialScience}
                          onChange={(e) => setSocialScience(Number(e.target.value))}
                          className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2 px-3 rounded-lg outline-none font-mono text-center font-bold"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-sophisticated-border pt-5 flex justify-end">
                    <motion.button
                      id="submit-exam-form-button"
                      whileTap={{ scale: 0.98 }}
                      disabled={currentUserRole === 'Student'}
                      type="submit"
                      className="py-2.5 px-5 bg-sophisticated-accent hover:bg-cyan-400 text-black font-semibold text-xs rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.01] transition-all disabled:opacity-45"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Commit Final Exam score ledger
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
