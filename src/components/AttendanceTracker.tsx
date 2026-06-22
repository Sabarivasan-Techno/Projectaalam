/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Student, AttendanceRecord } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, CheckCircle2, XCircle, Search, Clock, Save, Eye, Filter, Loader2, Sparkles } from 'lucide-react';

interface AttendanceTrackerProps {
  students: Student[];
  attendanceRecords: AttendanceRecord[];
  onSaveAttendance: (date: string, records: { [studentId: string]: 'Present' | 'Absent' | 'Late' }) => void;
  currentUserRole: 'Teacher' | 'Student' | 'Developer';
  currentUsername: string;
}

export default function AttendanceTracker({
  students,
  attendanceRecords,
  onSaveAttendance,
  currentUserRole,
  currentUsername
}: AttendanceTrackerProps) {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'Present' | 'Absent' | 'Late'>('all');
  const [isSaving, setIsSaving] = useState(false);

  // Load attendance state for the selected date from records or fallback to present for all
  const getCurrentRecordsForDate = (): { [studentId: string]: 'Present' | 'Absent' | 'Late' } => {
    const record = attendanceRecords.find((r) => r.date === selectedDate);
    if (record) {
      return { ...record.status };
    }
    // Default fallback: make everyone present
    const defaultStatus: { [studentId: string]: 'Present' | 'Absent' | 'Late' } = {};
    students.forEach((s) => {
      // Small simulated absenteeism to look realistic if record is brand new
      if (s.id === 'stud-04') defaultStatus[s.id] = 'Absent';
      else if (s.id === 'stud-07') defaultStatus[s.id] = 'Late';
      else defaultStatus[s.id] = 'Present';
    });
    return defaultStatus;
  };

  const [currentStatus, setCurrentStatus] = useState<{ [studentId: string]: 'Present' | 'Absent' | 'Late' }>(() => getCurrentRecordsForDate());

  // Update selected records whenever date shifts
  React.useEffect(() => {
    setCurrentStatus(getCurrentRecordsForDate());
  }, [selectedDate, attendanceRecords]);

  const handleStatusChange = (studentId: string, status: 'Present' | 'Absent' | 'Late') => {
    if (currentUserRole === 'Student') {
      // Students cannot modify status
      return;
    }
    setCurrentStatus((prev) => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onSaveAttendance(selectedDate, currentStatus);
      setIsSaving(false);
    }, 600);
  };

  // Perform statistics calculations
  const totalStudents = students.length;
  const presentCount = Object.values(currentStatus).filter((s) => s === 'Present').length;
  const absentCount = Object.values(currentStatus).filter((s) => s === 'Absent').length;
  const lateCount = Object.values(currentStatus).filter((s) => s === 'Late').length;
  const presentPercent = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 0;

  const filteredStudents = students.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          student.rollNo.toString() === searchQuery;
    const status = currentStatus[student.id];
    const matchesFilter = activeFilter === 'all' || status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Upper Status Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Present Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-sophisticated-card border border-sophisticated-border p-5 rounded-2xl flex items-center justify-between shadow-lg"
        >
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Present Status</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{presentCount}</h3>
            <p className="text-xs text-slate-500 mt-1">Students marked active</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30 text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </motion.div>

        {/* Absent Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-sophisticated-card border border-sophisticated-border p-5 rounded-2xl flex items-center justify-between shadow-lg"
        >
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Absent Status</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{absentCount}</h3>
            <p className="text-xs text-slate-500 mt-1">Leave of Absence</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center border border-rose-500/30 text-rose-400">
            <XCircle className="w-6 h-6" />
          </div>
        </motion.div>

        {/* Late Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-sophisticated-card border border-sophisticated-border p-5 rounded-2xl flex items-center justify-between shadow-lg"
        >
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Late Arrivals</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{lateCount}</h3>
            <p className="text-xs text-slate-500 mt-1">Arrived delay</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center border border-amber-500/30 text-amber-500">
            <Clock className="w-6 h-6" />
          </div>
        </motion.div>

        {/* Overall Percentage Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-sophisticated-card border border-sophisticated-border p-5 rounded-2xl flex items-center justify-between shadow-lg"
        >
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Daily Success</span>
            <h3 className="text-3xl font-extrabold text-white mt-1">{presentPercent}%</h3>
            <p className="text-xs text-slate-500 mt-1">High attendance rate</p>
          </div>
          <div className="relative flex items-center justify-center">
            {/* Pie Circle Visualizer using Sophisticated Accent */}
            <svg className="w-14 h-14 transform -rotate-95">
              <circle cx="28" cy="28" r="22" stroke="#222" strokeWidth="4" fill="transparent" />
              <circle 
                cx="28" 
                cy="28" 
                r="22" 
                stroke="#00f2ff" 
                strokeWidth="4" 
                fill="transparent" 
                strokeDasharray="138" 
                strokeDashoffset={138 - (138 * presentPercent) / 100}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute text-[10px] font-mono font-bold text-sophisticated-accent">{presentPercent}%</div>
          </div>
        </motion.div>
      </div>

      <motion.div 
        id="attendance-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-sophisticated-card border border-sophisticated-border rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Sub-header Filter Panel */}
        <div className="p-6 border-b border-sophisticated-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#0a0a0a] border border-sophisticated-border rounded-xl text-sophisticated-accent">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-lg font-serif italic text-white tracking-wide">Daily Roll-Call Registry</h4>
              <p className="text-xs text-slate-400">Review status logs or perform direct class registration adjustments</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400 uppercase mr-1">Log Date:</span>
            <input 
              id="attendance-date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2 px-3 rounded-lg outline-none transition-all font-mono"
            />
          </div>
        </div>

        {/* Action Bar */}
        <div className="px-6 py-4 bg-[#0a0a0a]/40 border-b border-sophisticated-border flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          {/* Left search & filters */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:max-w-2xl">
            {/* Search inputs */}
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                id="search-attendance"
                type="text"
                placeholder="Search Student by Roll No. or Name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-2 pl-9 pr-4 rounded-lg outline-none transition-all placeholder:text-slate-600"
              />
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1 bg-[#0a0a0a]/60 p-1 border border-sophisticated-border rounded-lg">
              <button
                id="filter-attendance-all"
                onClick={() => setActiveFilter('all')}
                className={`py-1 px-3 text-[11px] font-medium rounded-md transition-all ${
                  activeFilter === 'all' 
                    ? 'bg-sophisticated-accent-dim text-sophisticated-accent border border-sophisticated-accent/30' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                All ({totalStudents})
              </button>
              <button
                id="filter-attendance-present"
                onClick={() => setActiveFilter('Present')}
                className={`py-1 px-3 text-[11px] font-medium rounded-md transition-all ${
                  activeFilter === 'Present' 
                    ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Present ({presentCount})
              </button>
              <button
                id="filter-attendance-absent"
                onClick={() => setActiveFilter('Absent')}
                className={`py-1 px-3 text-[11px] font-medium rounded-md transition-all ${
                  activeFilter === 'Absent' 
                    ? 'bg-rose-500/10 text-rose-300 border border-rose-500/20' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Absent ({absentCount})
              </button>
            </div>
          </div>

          {/* Right Action Trigger */}
          {currentUserRole !== 'Student' && (
            <motion.button
              id="save-attendance-button"
              whileTap={{ scale: 0.98 }}
              onClick={handleSave}
              disabled={isSaving}
              className="py-2 px-4 bg-sophisticated-accent hover:bg-cyan-400 text-[#050505] font-semibold text-xs rounded-lg cursor-pointer flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Synchronizing...
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  Save Registration
                </>
              )}
            </motion.button>
          )}

          {currentUserRole === 'Student' && (
            <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5 px-3 py-1.5 bg-[#0a0a0a] border border-sophisticated-border rounded-lg">
              <Eye className="w-3.5 h-3.5 text-sophisticated-accent" />
              <span>READ-ONLY VIEW (Authorized student: {currentUsername})</span>
            </div>
          )}
        </div>

        {/* Registry Table List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-sophisticated-border bg-[#0a0a0a]/40 text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                <th className="py-4 px-6 font-semibold">Roll No.</th>
                <th className="py-4 px-6 font-semibold">Student Name</th>
                <th className="py-4 px-6 font-semibold">Register Status Indicator</th>
                <th className="py-4 px-6 font-semibold">Overall Attd Rate</th>
                <th className="py-4 px-6 font-semibold text-right">Quick Action Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sophisticated-border/50">
              <AnimatePresence mode="popLayout">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-500 font-mono text-xs">
                      No matching class students found inside criteria filters
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => {
                    const status = currentStatus[student.id] || 'Present';
                    return (
                      <motion.tr 
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        key={student.id} 
                        className={`hover:bg-sophisticated-border/10 transition-all ${
                          status === 'Absent' ? 'bg-rose-500/[0.01]' : ''
                        }`}
                      >
                        {/* Roll No */}
                        <td className="py-4 px-6 text-xs text-slate-400 font-mono">
                          {String(student.rollNo).padStart(2, '0')}
                        </td>

                        {/* Name and avatar badge */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${student.avatarColor} flex items-center justify-center font-bold text-slate-950 text-xs shadow-md`}>
                              {student.name.split(' ')[0][0]}
                            </div>
                            <div>
                              <div className="text-xs font-semibold text-slate-200">
                                {student.name}
                                {student.id === 'stud-10' && (
                                  <span className="ml-[6px] text-[8px] bg-sophisticated-accent/10 border border-sophisticated-accent/20 text-sophisticated-accent px-1 py-0.5 rounded font-mono uppercase font-bold tracking-widest leading-none">
                                    Dev
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-slate-500 max-w-xs truncate mt-0.5 font-sans italic">
                                "{student.remarks}"
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Visual register flag */}
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                            status === 'Present' 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                              : status === 'Absent' 
                              ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' 
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              status === 'Present' ? 'bg-emerald-400' : status === 'Absent' ? 'bg-rose-400' : 'bg-amber-400'
                            }`} />
                            {status}
                          </span>
                        </td>

                        {/* Historical tracker */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-[#0a0a0a] border border-sophisticated-border rounded-full h-1.5 overflow-hidden">
                              <div 
                                className="h-full bg-sophisticated-accent rounded-full"
                                style={{ width: `${student.attendanceRate}%` }}
                              />
                            </div>
                            <span className="text-xs font-mono font-bold text-sophisticated-accent">{student.attendanceRate}%</span>
                          </div>
                        </td>

                        {/* Multi status control triggers */}
                        <td className="py-4 px-6 text-right">
                          <div className="inline-flex items-center gap-1 bg-[#0a0a0a]/60 p-1 border border-sophisticated-border rounded-lg">
                            <button
                              id={`status-present-${student.id}`}
                              disabled={currentUserRole === 'Student'}
                              onClick={() => handleStatusChange(student.id, 'Present')}
                              className={`p-1.5 rounded text-xs transition duration-150 ${
                                status === 'Present' 
                                  ? 'bg-emerald-500 text-slate-950 shadow-md font-bold' 
                                  : 'text-slate-400 hover:text-slate-200 disabled:opacity-40'
                              }`}
                              title="Mark Present"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </button>

                            <button
                              id={`status-late-${student.id}`}
                              disabled={currentUserRole === 'Student'}
                              onClick={() => handleStatusChange(student.id, 'Late')}
                              className={`p-1.5 rounded text-xs transition duration-150 ${
                                status === 'Late' 
                                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold' 
                                  : 'text-slate-400 hover:text-slate-200 disabled:opacity-40'
                              }`}
                              title="Mark Late"
                            >
                              <Clock className="w-3.5 h-3.5" />
                            </button>

                            <button
                              id={`status-absent-${student.id}`}
                              disabled={currentUserRole === 'Student'}
                              onClick={() => handleStatusChange(student.id, 'Absent')}
                              className={`p-1.5 rounded text-xs transition duration-150 ${
                                status === 'Absent' 
                                  ? 'bg-rose-500 text-slate-950 shadow-md font-bold' 
                                  : 'text-slate-400 hover:text-slate-200 disabled:opacity-40'
                              }`}
                              title="Mark Absent"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
