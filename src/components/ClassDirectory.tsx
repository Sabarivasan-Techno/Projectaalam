/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Student, ClassroomRule } from '../types';
import { CLASSROOM_RULES } from '../data/initialData';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, CheckCircle, ShieldAlert, Sparkles, AlertTriangle, 
  HelpCircle, UserCheck, GraduationCap, Clock, Hand, Heart, 
  Shirt, Trash, MessageSquareOff, Smartphone, Cookie, CalendarOff, Search, Compass
} from 'lucide-react';

interface ClassDirectoryProps {
  students: Student[];
}

export default function ClassDirectory({ students }: ClassDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [rulesFilter, setRulesFilter] = useState<'all' | 'do' | 'dont'>('all');

  const filteredStudents = students.filter((std) => 
    std.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    std.rollNo.toString() === searchQuery
  );

  const filteredRules = CLASSROOM_RULES.filter((rule) => {
    if (rulesFilter === 'all') return true;
    return rule.category === rulesFilter;
  });

  // Map rule custom strings to corresponding Lucide icons directly
  const renderRuleIcon = (iconName: string, category: 'do' | 'dont') => {
    const isDo = category === 'do';
    const colorClass = isDo ? 'text-emerald-400' : 'text-rose-400';
    const size = "w-4.5 h-4.5";

    switch (iconName) {
      case 'Clock':
        return <Clock className={`${size} ${colorClass}`} />;
      case 'Hand':
        return <Hand className={`${size} ${colorClass}`} />;
      case 'Heart':
        return <Heart className={`${size} ${colorClass}`} />;
      case 'Shirt':
        return <Shirt className={`${size} ${colorClass}`} />;
      case 'Trash':
        return <Trash className={`${size} ${colorClass}`} />;
      case 'MessageSquareOff':
        return <MessageSquareOff className={`${size} ${colorClass}`} />;
      case 'SmartphoneOff':
        return <Smartphone className={`${size} ${colorClass}`} />;
      case 'Cookie':
        return <Cookie className={`${size} ${colorClass}`} />;
      case 'CalendarOff':
        return <CalendarOff className={`${size} ${colorClass}`} />;
      case 'ShieldAlert':
        return <ShieldAlert className={`${size} ${colorClass}`} />;
      default:
        return <Compass className={`${size} ${colorClass}`} />;
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Upper Grid: Classroom Directory Bento Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Class Registry Index List (2/3 width) */}
        <div className="xl:col-span-2 bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl flex flex-col h-[520px]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-sophisticated-border pb-5 mb-5 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-black border border-sophisticated-border rounded-xl text-sophisticated-accent">
                <Users className="w-5.5 h-5.5" />
              </div>
              <div>
                <h3 className="text-md font-serif italic text-white text-lg">Class 10 Directory</h3>
                <p className="text-xs text-slate-400">Aalam School Grade 10 active directory listing of scholars.</p>
              </div>
            </div>

            {/* Quick search inputs */}
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                id="search-classroom-directory"
                type="text"
                placeholder="Search scholars..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-1.5 pl-9 pr-3 rounded-lg outline-none font-mono"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-1.5 custom-scroll">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {filteredStudents.map((student) => {
                const isSelected = selectedStudent?.id === student.id;
                return (
                  <motion.button
                    layout
                    id={`student-profile-${student.id}`}
                    key={student.id}
                    onClick={() => setSelectedStudent(student)}
                    className={`p-3.5 border rounded-xl text-left transition-all flex flex-col justify-between h-[115px] cursor-pointer ${
                      isSelected 
                        ? 'bg-[#0a0a0a] border-sophisticated-accent/60 shadow-md shadow-cyan-950/20' 
                        : 'bg-[#0a0a0a]/40 border-sophisticated-border hover:border-slate-700 hover:bg-[#0a0a0a]/80'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 w-full">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${student.avatarColor} text-slate-950 font-bold text-xs flex items-center justify-center shrink-0 shadow-sm`}>
                        {student.name[0]}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between w-full">
                          <span className="text-[9px] font-mono text-slate-500">ROLL NO {String(student.rollNo).padStart(2, '0')}</span>
                          {student.id === 'stud-10' && (
                            <span className="text-[7px] bg-sophisticated-accent-dim border border-sophisticated-accent/20 text-sophisticated-accent px-1.5 py-0.5 rounded font-mono uppercase font-bold tracking-widest leading-none shrink-0 scale-90">
                              Dev
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs font-semibold text-slate-200 truncate mt-0.5" title={student.name}>{student.name}</h4>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full border-t border-[#121212] pt-2 mt-2">
                      <span className="text-[10px] font-mono text-slate-500">Rank: <span className="font-semibold text-slate-300">#{student.rank}</span></span>
                      <span className="text-[10px] font-mono text-slate-500">Attendance: <span className="font-semibold text-sophisticated-accent">{student.attendanceRate}%</span></span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected student focal profile block (1/3 width) */}
        <div className="bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl flex flex-col justify-between h-[520px]">
          {selectedStudent ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedStudent.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="text-center pb-5 border-b border-sophisticated-border">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${selectedStudent.avatarColor} text-slate-950 text-3xl font-extrabold flex items-center justify-center mx-auto shadow-xl border border-black`}>
                      {selectedStudent.name[0]}
                    </div>
                    
                    <h3 className="text-base font-serif italic text-white text-lg mt-4">{selectedStudent.name}</h3>
                    <p className="text-xs text-sophisticated-accent font-mono mt-1">Grade 10 Scholar • Aalam School</p>
                  </div>

                  <div className="space-y-4 pt-5">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-[#0a0a0a] p-3 rounded-xl border border-sophisticated-border">
                        <span className="block text-[8px] font-mono text-slate-500 uppercase">Class Roll No</span>
                        <span className="text-xs font-semibold text-slate-200"># {selectedStudent.rollNo}</span>
                      </div>
                      <div className="bg-[#0a0a0a] p-3 rounded-xl border border-sophisticated-border">
                        <span className="block text-[8px] font-mono text-slate-500 uppercase">Class Academics Rank</span>
                        <span className="text-xs font-semibold text-sophisticated-accent">Rank {selectedStudent.rank}</span>
                      </div>
                    </div>

                    <div className="bg-[#0a0a0a] p-3 rounded-xl border border-sophisticated-border">
                      <span className="block text-[8px] font-mono text-slate-500 uppercase mb-2">Registered Attendance Rating</span>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-black rounded-full h-2 overflow-hidden border border-[#161616]">
                          <div 
                            className="h-full bg-sophisticated-accent rounded-full"
                            style={{ width: `${selectedStudent.attendanceRate}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono font-bold text-white">{selectedStudent.attendanceRate}%</span>
                      </div>
                    </div>

                    <div className="bg-[#0a0a0a] p-4 rounded-xl border border-sophisticated-border">
                      <span className="block text-[8px] font-mono text-slate-500 uppercase mb-1">Academic Advisor Remarks</span>
                      <p className="text-xs text-slate-400 leading-relaxed italic">
                        "{selectedStudent.remarks}"
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-sophisticated-border flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>ID: Aalam-2026-{selectedStudent.id}</span>
                  <span className="flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5 text-sophisticated-accent" /> Active Registry</span>
                </div>
              </motion.div>
            </AnimatePresence>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-16 h-16 rounded-full bg-black border border-sophisticated-border flex items-center justify-center text-slate-600 mb-4 animate-pulse">
                <Users className="w-8 h-8 text-sophisticated-accent" />
              </div>
              <h4 className="text-xs font-semibold text-slate-300 font-mono">Scholastic Profile Viewer</h4>
              <p className="text-[11px] text-slate-500 mt-1 max-w-xs leading-relaxed">
                Click any profile button card inside the grade index list to open standard academic statistics dossier.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Classroom Rules Section (Do's and Don'ts) */}
      <motion.div 
        id="classroom-rules-panel"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-sophisticated-border pb-5 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-black border border-sophisticated-border rounded-xl text-sophisticated-accent">
              <CheckCircle className="w-5 h-5 text-sophisticated-accent" />
            </div>
            <div>
              <h3 className="text-base font-serif italic text-white text-lg">Classroom Rules & Behavior Conduct</h3>
              <p className="text-xs text-slate-400">Class 10 codes of execution: Standard operational expectations inside Thozhupedu Campus</p>
            </div>
          </div>

          {/* Quick rules filter buttons */}
          <div className="flex bg-[#0a0a0a] p-1 border border-sophisticated-border rounded-lg shrink-0">
            <button
              id="rules-filter-all"
              onClick={() => setRulesFilter('all')}
              className={`py-1.5 px-3.5 text-xs font-semibold rounded-md transition-all cursor-pointer border ${
                rulesFilter === 'all' ? 'bg-sophisticated-accent-dim text-sophisticated-accent border-sophisticated-accent/20' : 'text-slate-500 hover:text-slate-200 border-transparent'
              }`}
            >
              All Code
            </button>
            <button
              id="rules-filter-dos"
              onClick={() => setRulesFilter('do')}
              className={`py-1.5 px-3.5 text-xs font-semibold rounded-md transition-all cursor-pointer border ${
                rulesFilter === 'do' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-500 hover:text-slate-200 border-transparent'
              }`}
            >
              Do's Guide
            </button>
            <button
              id="rules-filter-donts"
              onClick={() => setRulesFilter('dont')}
              className={`py-1.5 px-3.5 text-xs font-semibold rounded-md transition-all cursor-pointer border ${
                rulesFilter === 'dont' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'text-slate-500 hover:text-slate-200 border-transparent'
              }`}
            >
              Don'ts Guide
            </button>
          </div>
        </div>

        {/* Visual Columns / Side Cards wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Green Class Do's (Only visible if not filtered to donts) */}
          {(rulesFilter === 'all' || rulesFilter === 'do') && (
            <div className="space-y-3.5">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">Aalam Golden Dos (Classroom Do's)</span>
              </div>

              {CLASSROOM_RULES.filter((rule) => rule.category === 'do').map((rule) => (
                <div 
                  key={rule.id}
                  className="bg-[#0a0a0a]/45 border border-emerald-500/15 hover:border-emerald-500/35 p-4 rounded-xl flex items-start gap-3.5 transition-all"
                >
                  <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg shrink-0">
                    {renderRuleIcon(rule.iconName, 'do')}
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-emerald-300">{rule.text}</h5>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{rule.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Red Class Don'ts (Only visible if not filtered to dos) */}
          {(rulesFilter === 'all' || rulesFilter === 'dont') && (
            <div className="space-y-3.5">
              <div className="flex items-center gap-2 mb-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400">Class Red Don'ts (Strictly Prohibited)</span>
              </div>

              {CLASSROOM_RULES.filter((rule) => rule.category === 'dont').map((rule) => (
                <div 
                  key={rule.id}
                  className="bg-[#0a0a0a]/45 border border-rose-500/15 hover:border-rose-500/35 p-4 rounded-xl flex items-start gap-3.5 transition-all"
                >
                  <div className="p-2 bg-rose-500/10 border border-rose-500/20 rounded-lg shrink-0">
                    {renderRuleIcon(rule.iconName, 'dont')}
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-rose-300">{rule.text}</h5>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{rule.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
