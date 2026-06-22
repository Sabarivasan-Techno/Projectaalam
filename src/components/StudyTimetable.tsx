/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { StudySubject } from '../types';
import { INITIAL_TIMETABLE } from '../data/initialData';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, Play, Pause, RotateCcw, Flame, Check, BookOpen, 
  Calculator, Atom, Globe, Code, Sparkles, AlertCircle, Plus, GraduationCap
} from 'lucide-react';

export default function StudyTimetable() {
  const [timetable, setTimetable] = useState<StudySubject[]>(() => INITIAL_TIMETABLE);
  
  // Pomodoro Focus Timer State
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(INITIAL_TIMETABLE[0].id);
  const [customMinutes, setCustomMinutes] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  
  // Selected focusing subject
  const currentSubjectObj = timetable.find((s) => s.id === selectedSubjectId) || timetable[0];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      setIsCompleted(true);
      
      // Update subject study time completion in local react session state!
      setTimetable((prevTimetable) => 
        prevTimetable.map((subj) => {
          if (subj.id === selectedSubjectId) {
            const addedMinutes = Math.round(customMinutes);
            const nextCompleted = Math.min(subj.allocatedMinutes, subj.completedMinutes + addedMinutes);
            return {
              ...subj,
              completedMinutes: nextCompleted
            };
          }
          return subj;
        })
      );
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, selectedSubjectId, customMinutes]);

  const handleStartPause = () => {
    setIsActive(!isActive);
    setIsCompleted(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setTimeLeft(customMinutes * 60);
    setIsCompleted(false);
  };

  const handleSubjectChange = (id: string) => {
    setSelectedSubjectId(id);
    const targetSub = timetable.find((s) => s.id === id);
    if (targetSub) {
      // Prepopulate default focus session time
      const mins = Math.min(25, targetSub.allocatedMinutes);
      setCustomMinutes(mins);
      setTimeLeft(mins * 60);
      setIsActive(false);
      setIsCompleted(false);
    }
  };

  const handleUpdateMinutesInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const minVal = Math.min(120, Math.max(1, Number(e.target.value)));
    setCustomMinutes(minVal);
    setTimeLeft(minVal * 60);
    setIsActive(false);
    setIsCompleted(false);
  };

  // Convert seconds to readable MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;
  };

  // Quick helper to fetch lucide icon object from string key
  const renderSubjectIcon = (iconStr: string, colorClass: string) => {
    const size = "w-4.5 h-4.5 " + colorClass;
    switch (iconStr) {
      case 'Calculator':
        return <Calculator className={size} />;
      case 'Atom':
        return <Atom className={size} />;
      case 'BookOpen':
        return <BookOpen className={size} />;
      case 'Globe':
        return <Globe className={size} />;
      case 'Code':
        return <Code className={size} />;
      default:
        return <Clock className={size} />;
    }
  };

  // Total Study Accomplishment progress rate calculations
  const totalAllocated = timetable.reduce((sum, s) => sum + s.allocatedMinutes, 0);
  const totalCompleted = timetable.reduce((sum, s) => sum + s.completedMinutes, 0);
  const overallTargetPercent = Math.min(100, Math.round((totalCompleted / totalAllocated) * 100));

  return (
    <div className="space-y-6">
      
      {/* Upper Grid Layout: Left Pomodoro Focus widget, Right Timetable tracking directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Pomodoro Focus Timer Widget (5 cols) */}
        <div id="pomodoro-timer-card" className="lg:col-span-5 bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl flex flex-col justify-between min-h-[480px]">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-sophisticated-accent uppercase">ACTIVE ENGINES</span>
            <h3 className="text-lg font-serif italic text-white tracking-wide mt-1">Study Focus Pomodoro</h3>
            <p className="text-xs text-slate-400 mt-1">Select subject, start clock, and update daily completion status</p>
          </div>

          <div className="my-6">
            {/* Visual Circular countdown */}
            <div className="relative flex items-center justify-center mx-auto w-48 h-48 rounded-full border border-sophisticated-border bg-black shadow-[0_0_50px_rgba(0,242,255,0.03)]">
              
              {/* Outer SVG circle progress */}
              <svg className="absolute w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="88" stroke="#000000" strokeWidth="4" fill="transparent" />
                <circle 
                  cx="96" 
                  cy="96" 
                  r="88" 
                  stroke="#00f2ff" 
                  strokeWidth="5" 
                  fill="transparent" 
                  strokeDasharray="553" 
                  strokeDashoffset={553 - (553 * (timeLeft / (customMinutes * 60)))}
                  className="transition-all duration-300"
                />
              </svg>

              {/* Central text clock */}
              <div className="text-center z-10 space-y-1">
                <span className="text-3xl font-mono font-extrabold text-white tracking-widest">{formatTime(timeLeft)}</span>
                <span className="block text-[8px] font-mono text-sophisticated-accent tracking-wider uppercase">{isActive ? 'SESSION LIVE' : 'PAUSED'}</span>
                
                <div className="mx-auto max-w-[100px] truncate">
                  <span className="text-[10px] text-slate-400 font-medium leading-none">{currentSubjectObj?.name}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive controls */}
          <div className="space-y-4">
            {/* Subject Selector row */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Focus Subject</label>
                <select
                  id="pomodoro-subject-select"
                  value={selectedSubjectId}
                  onChange={(e) => handleSubjectChange(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-sophisticated-border text-slate-200 text-xs py-2 px-3 rounded-lg outline-none cursor-pointer"
                >
                  {timetable.map((sub) => (
                    <option key={sub.id} value={sub.id} className="bg-[#050505] text-slate-200">{sub.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Duration Mins</label>
                <input
                  id="pomodoro-minutes"
                  type="number"
                  min="1"
                  max="120"
                  value={customMinutes}
                  onChange={handleUpdateMinutesInput}
                  className="w-full bg-[#0a0a0a] border border-sophisticated-border text-slate-200 text-xs py-2 px-3 rounded-lg text-center font-semibold outline-none"
                />
              </div>
            </div>

            {/* Run triggers */}
            <div className="flex gap-2.5">
              <button
                id="pomodoro-trigger-btn"
                onClick={handleStartPause}
                className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 border ${
                  isActive 
                    ? 'bg-black border-rose-500/20 text-rose-400 hover:bg-rose-950/20' 
                    : 'bg-sophisticated-accent border-transparent text-slate-950 hover:bg-cyan-400 font-semibold'
                }`}
              >
                {isActive ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> Pause Session
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-black" /> Initiate Study Clock
                  </>
                )}
              </button>

              <button
                id="reset-pomodoro-timer"
                onClick={handleReset}
                className="py-2.5 px-3.5 bg-black hover:bg-[#0a0a0a] border border-sophisticated-border text-slate-400 rounded-lg cursor-pointer transition-colors active:scale-95"
                title="Reset Clock"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Congratulations banner */}
          <AnimatePresence>
            {isCompleted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-4 p-3 bg-sophisticated-accent-dim border border-sophisticated-accent/20 rounded-xl flex items-center gap-2 text-xs text-sophisticated-accent leading-normal"
              >
                <Sparkles className="w-4 h-4 text-sophisticated-accent shrink-0" />
                <span>Focus Completed! Successfully credited <strong>{customMinutes} mins</strong> to {currentSubjectObj.name} targets.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Timetable schedule logs & progressive track bar (7 cols) */}
        <div id="timetable-registry-panel" className="lg:col-span-7 bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl flex flex-col justify-between min-h-[480px]">
          
          {/* Header Progress panel */}
          <div className="border-b border-[#121212] pb-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-sophisticated-accent uppercase">SUBJECT-WISE SCHEDULER</span>
                <h3 className="text-lg font-serif italic text-white tracking-wide mt-1">Interactive Study Timetable</h3>
              </div>
              
              <div className="p-2.5 bg-black border border-sophisticated-border rounded-xl text-yellow-500 animate-pulse">
                <Flame className="w-5.5 h-5.5 text-sophisticated-accent" />
              </div>
            </div>

            {/* Overall daily accomplishments tracker */}
            <div className="mt-5 p-4 rounded-xl bg-[#0a0a0a] border border-sophisticated-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-200">Daily Study Target Progression</span>
                  <span className="text-[10px] bg-sophisticated-accent/10 text-sophisticated-accent border border-sophisticated-accent/10 px-1.5 py-0.5 rounded-full font-mono">LIVE TRACK</span>
                </div>
                <span className="text-xs font-mono font-bold text-sophisticated-accent">{totalCompleted} / {totalAllocated} Mins ({overallTargetPercent}%)</span>
              </div>

              <div className="w-full bg-black border border-[#161616] h-3 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-sophisticated-accent rounded-full transition-all duration-700" 
                  style={{ width: `${overallTargetPercent}%` }}
                />
              </div>

              <p className="text-[10px] text-slate-400 leading-relaxed font-sans mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-sophisticated-accent shrink-0" />
                <span>Complete focus study timers to progress bars. Settle your commitments daily!</span>
              </p>
            </div>
          </div>

          {/* Subject Timeline Listings */}
          <div className="my-5 flex-grow overflow-y-auto space-y-2.5 pr-1 custom-scroll max-h-[200px]">
            {timetable.map((sub) => {
              const subPercent = Math.min(100, Math.round((sub.completedMinutes / sub.allocatedMinutes) * 100));
              const isDone = sub.completedMinutes >= sub.allocatedMinutes;

              return (
                <div 
                  key={sub.id} 
                  className={`p-3.5 bg-[#0a0a0a]/40 border rounded-xl flex items-center justify-between gap-4 transition-all ${
                    isDone 
                      ? 'border-sophisticated-accent/30 bg-sophisticated-accent/5' 
                      : 'border-sophisticated-border'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="p-2.5 bg-black rounded-lg border border-sophisticated-border flex items-center justify-center shrink-0">
                      {renderSubjectIcon(sub.icon, isDone ? 'text-sophisticated-accent' : 'text-slate-450')}
                    </div>
                    
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-semibold text-slate-200 truncate">{sub.name}</h4>
                        <span className="text-[10px] font-mono text-slate-500">{sub.timeSlot}</span>
                      </div>

                      {/* Micro progress bar */}
                      <div className="flex items-center gap-2 pt-0.5">
                        <div className="flex-grow bg-black h-1.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              isDone ? 'bg-sophisticated-accent' : 'bg-cyan-500'
                            }`}
                            style={{ width: `${subPercent}%` }}
                          />
                        </div>
                        <span className="text-[9px] font-mono text-slate-400 shrink-0 select-none">
                          {sub.completedMinutes}m/{sub.allocatedMinutes}m
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Complete Check icon */}
                  {isDone ? (
                    <div className="p-1 text-sophisticated-accent bg-sophisticated-accent/10 border border-sophisticated-accent/20 rounded-full shadow-md">
                      <Check className="w-4.5 h-4.5" />
                    </div>
                  ) : (
                    <div className="p-1 text-slate-600 bg-black border border-[#161616] rounded-full" title="Target incomplete">
                      <Clock className="w-4.5 h-4.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick timer reset database */}
          <div className="pt-3 border-t border-[#121212] flex justify-between items-center text-[10px] text-slate-500 font-mono uppercase">
            <span>SESSION RUNS BY RE-RENDERS</span>
            <button
              id="reset-timetable-completions"
              onClick={() => {
                const refreshed = timetable.map(s => ({ ...s, completedMinutes: 0 }));
                setTimetable(refreshed);
              }}
              className="text-[10px] bg-black hover:bg-[#0a0a0a] border border-sophisticated-border text-slate-300 py-1.5 px-3 rounded-lg cursor-pointer transition-colors hover:text-sophisticated-accent"
            >
              Reset All Targets Completion
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
