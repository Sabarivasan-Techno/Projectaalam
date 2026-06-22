/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  School, Calendar, Users, FileText, ClipboardList, 
  Activity, GraduationCap, ChevronLeft, ChevronRight, LogOut, 
  ShieldAlert, User, Clock, Terminal, Star, Clock3, Megaphone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardShellProps {
  children: React.ReactNode;
  currentUser: string;
  currentUserRole: 'Teacher' | 'Student' | 'Developer';
  onLogout: () => void;
  activeScreen: string;
  setActiveScreen: (screen: string) => void;
}

export default function DashboardShell({
  children,
  currentUser,
  currentUserRole,
  onLogout,
  activeScreen,
  setActiveScreen
}: DashboardShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [time, setTime] = useState(new Date());

  // Digital countdown clock updater
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatClockTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const getGreeting = () => {
    const hr = time.getHours();
    if (hr < 12) return 'Good Morning';
    if (hr < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const menuItems = [
    { id: 'notices', label: 'Notice Board', icon: Megaphone, color: 'text-cyan-400' },
    { id: 'attendance', label: 'Attendance Roll', icon: Calendar, color: 'text-emerald-400' },
    { id: 'marks', label: 'Academics Ledger', icon: ClipboardList, color: 'text-indigo-400' },
    { id: 'vault', label: 'Worksheets Vault', icon: FileText, color: 'text-teal-400' },
    { id: 'directory', label: 'Classroom Bento', icon: Users, color: 'text-rose-400' },
    { id: 'timetable', label: 'Study Timetable', icon: Clock3, color: 'text-amber-400' },
    { id: 'tech', label: 'Tech Stack Schema', icon: Terminal, color: 'text-emerald-300' }
  ];

  return (
    <div className="min-h-screen bg-sophisticated-bg text-slate-200 flex flex-col md:flex-row relative overflow-hidden font-sans">
      
      {/* Sophisticated Dark background radial gradient layers */}
      <div className="mesh-bg absolute inset-0 pointer-events-none" />

      {/* Left Sidebar Navigation */}
      <motion.aside
        id="side-bar"
        animate={{ width: collapsed ? 80 : 280 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="w-full md:w-64 bg-[#0c0c0c]/90 backdrop-blur-xl border-b md:border-b-0 md:border-r border-sophisticated-border flex flex-col justify-between shrink-0 relative z-20"
      >
        <div>
          {/* Brand school name */}
          <div className="p-6 border-b border-sophisticated-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sophisticated-accent to-blue-600 flex items-center justify-center text-slate-950 shrink-0 shadow-lg shadow-sophisticated-accent/10">
                <School className="w-5 h-5 font-bold text-[#050505]" />
              </div>
              
              {!collapsed && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="min-w-0"
                >
                  <h2 className="text-md font-serif italic tracking-wide text-white leading-none">
                    Aalam Int.
                  </h2>
                  <span className="text-[8px] text-slate-500 font-mono tracking-widest mt-1 block truncate uppercase">
                    Thozhupedu, TN
                  </span>
                </motion.div>
              )}
            </div>

            {/* Collapse toggle (Desktop only) */}
            <button
              id="sidebar-collapse-toggle"
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:flex p-1.5 rounded-lg bg-sophisticated-card hover:bg-[#1a1a1a] border border-sophisticated-border text-slate-400 cursor-pointer"
            >
              {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Nav menu links */}
          <nav className="p-4 space-y-1.5">
            {menuItems.map((item) => {
              const active = activeScreen === item.id;
              const Icon = item.icon;

              return (
                <button
                  id={`nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => setActiveScreen(item.id)}
                  className={`w-full p-3 rounded-xl flex items-center gap-3.5 transition-all text-left relative cursor-pointer group ${
                    active 
                      ? 'bg-sophisticated-accent-dim/20 border-l-[3px] border-sophisticated-accent text-sophisticated-accent' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-sophisticated-card/40 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4.5 h-4.5 shrink-0 group-hover:scale-110 transition-transform ${item.color}`} />
                  
                  {!collapsed && (
                    <span className="text-xs font-semibold tracking-wide">
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom: Active Persona and Prominent Credit Line */}
        <div className="p-4 border-t border-sophisticated-border bg-sophisticated-card/60 space-y-4">
          
          {/* Active user badge */}
          <div className="p-3 bg-sophisticated-bg border border-sophisticated-border rounded-xl flex items-center justify-between min-w-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-sophisticated-accent-dim/40 flex items-center justify-center border border-sophisticated-accent/20 text-sophisticated-accent shrink-0 select-none">
                <User className="w-3.5 h-3.5" />
              </div>
              {!collapsed && (
                <div className="min-w-0">
                  <h5 className="text-[10px] font-bold text-slate-200 truncate leading-snug">{currentUser}</h5>
                  <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest leading-none block">{currentUserRole} Access</span>
                </div>
              )}
            </div>

            {!collapsed && (
              <button
                id="sidebar-logout-button"
                onClick={onLogout}
                className="p-1 text-slate-500 hover:text-rose-400 rounded cursor-pointer transition-colors"
                title="Secure Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* CRITICAL BINDING RULE: Prominent credit line visible. Let's make it look pristine */}
          {!collapsed && (
            <div className="text-center bg-[#050505]/80 border border-sophisticated-accent/20 rounded-xl py-3 px-2 shadow">
              <span className="block text-[8px] font-mono text-slate-500 uppercase tracking-widest">PROJECT AUTHOR</span>
              <p className="text-xs text-sophisticated-accent font-extrabold tracking-tight mt-1 leading-none font-serif italic">
                Made by Yathendhiran, Class 10
              </p>
            </div>
          )}
        </div>
      </motion.aside>

      {/* Main Screen Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Controls bar */}
        <header className="px-6 py-4 bg-[#0a0a0a]/60 border-b border-sophisticated-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-sophisticated-accent tracking-wider">STATUS_OK</span>
            <span className="w-1.5 h-1.5 rounded-full bg-sophisticated-accent animate-pulse" />
            <h1 className="text-md font-serif italic text-white tracking-wide">
              {getGreeting()}, {currentUser.split(' ')[0]}
            </h1>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            {/* Live digital time countdown */}
            <div className="px-3.5 py-1.5 bg-sophisticated-card border border-sophisticated-border rounded-xl flex items-center gap-2.5 shadow-md">
              <div className="w-1.5 h-1.5 bg-sophisticated-accent rounded-full animate-pulse" />
              <Clock className="w-3.5 h-3.5 text-sophisticated-accent" />
              <span id="digital-live-timer" className="text-xs font-mono font-bold text-sophisticated-accent">
                {formatClockTime(time)}
              </span>
            </div>

            {/* School Session Indicator */}
            <div className="px-3 py-1.5 bg-[#0a0a0a]/80 border border-sophisticated-border rounded-xl text-xs text-slate-400 font-mono flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500/20" />
              <span>TERM II (2026)</span>
            </div>
          </div>
        </header>

        {/* Content Focal View Container */}
        <main className="p-6 flex-1 relative z-10">
          {children}
        </main>

        {/* Prominent sticky footer credit block at the bottom of *every* page/view */}
        <footer className="mt-auto px-6 py-4 border-t border-sophisticated-border bg-[#0a0a0a]/90 text-center flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">
            Aalam International School, Thozhupedu • Official Student System Dashboard
          </p>
          
          {/* PROMINENT CREDIT LINE */}
          <div className="inline-flex items-center gap-2 bg-[#121212] border border-sophisticated-accent/20 py-1.5 px-4 rounded-xl">
            <GraduationCap className="w-4 h-4 text-sophisticated-accent" />
            <span id="footer-credit" className="text-xs text-sophisticated-accent font-extrabold tracking-tight font-serif italic">
              Made by Yathendhiran, Class 10
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
