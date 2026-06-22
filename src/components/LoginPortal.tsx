/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, User, Shield, School, Sparkles, ArrowRight, BookOpen } from 'lucide-react';

interface LoginPortalProps {
  onLoginSuccess: (username: string, role: 'Teacher' | 'Student' | 'Developer') => void;
}

export default function LoginPortal({ onLoginSuccess }: LoginPortalProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password.trim()) {
      setError('Please fill in all details.');
      return;
    }

    setIsSubmitting(true);

    // Simulate authenticating delay
    setTimeout(() => {
      const lowerName = username.toLowerCase();
      if ((lowerName.includes('yathendhiran') || lowerName.includes('dev')) && password === 'yathen10') {
        onLoginSuccess('Yathendhiran', 'Developer');
      } else if (lowerName.includes('teacher') || lowerName === 'admin') {
        onLoginSuccess(username, 'Teacher');
      } else {
        onLoginSuccess(username, 'Student');
      }
      setIsSubmitting(false);
    }, 850);
  };

  const handleQuickLogin = (user: string, pass: string) => {
    setUsername(user);
    setPassword(pass);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sophisticated-bg px-4 py-12 relative overflow-hidden font-sans">
      {/* Mesh background gradient layer */}
      <div className="mesh-bg absolute inset-0 pointer-events-none" />

      <motion.div 
        id="login-container"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-lg bg-sophisticated-card/90 backdrop-blur-xl border border-sophisticated-border rounded-2xl p-8 shadow-[0_0_50px_rgba(0,242,255,0.06)] relative z-10"
      >
        {/* Top Header Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a0a0a] border border-sophisticated-accent/20 text-sophisticated-accent text-xs font-mono tracking-widest uppercase">
            <School className="w-3.5 h-3.5" />
            Official Portal
          </div>
        </div>

        {/* Brand Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif italic tracking-wide text-white">
            Aalam International School
          </h1>
          <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase mt-2">
            Thozhupedu, Tamil Nadu
          </p>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-sophisticated-accent to-transparent mx-auto mt-4" />
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-4 py-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping" />
              {error}
            </motion.div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-400 font-mono tracking-wider">MEMBER USERNAME</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                <User className="w-4 h-4" />
              </span>
              <input
                id="username-input"
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent/60 focus:ring-1 focus:ring-sophisticated-accent/30 text-slate-200 placeholder-slate-500 text-sm py-3 pl-10 pr-4 rounded-xl outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] text-slate-400 font-mono tracking-wider">SECRET PASSCODE_</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                id="password-input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent/60 focus:ring-1 focus:ring-sophisticated-accent/30 text-slate-200 placeholder-slate-500 text-sm py-3 pl-10 pr-4 rounded-xl outline-none transition-all"
              />
            </div>
          </div>

          <button
            id="login-submit-button"
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 bg-sophisticated-accent hover:bg-cyan-400 text-[#050505] font-semibold text-sm rounded-xl cursor-pointer shadow-lg shadow-cyan-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                Initiate Secure Access
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Credentials for Fast Evaluation */}
        <div className="mt-8 border-t border-sophisticated-border pt-6">
          <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center mb-4 flex items-center justify-center gap-1">
            <Sparkles className="w-3 h-3 text-sophisticated-accent" /> Quick Access Credentials
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            <button
              id="quick-login-dev"
              type="button"
              onClick={() => handleQuickLogin('Yathendhiran', 'yathen10')}
              className="py-2 px-1 bg-gradient-to-br from-cyan-950/20 to-slate-950 border border-sophisticated-accent/20 text-[10px] text-sophisticated-accent rounded-lg hover:border-sophisticated-accent/50 hover:bg-cyan-950/40 transition-all font-mono"
            >
              Developer<br />
              <span className="text-[8px] text-slate-500 block mt-0.5">pass: yathen10</span>
            </button>

            <button
              id="quick-login-teacher"
              type="button"
              onClick={() => handleQuickLogin('Teacher Prema', 'teacher123')}
              className="py-2 px-1 bg-[#0a0a0a] border border-sophisticated-border text-[10px] text-slate-300 rounded-lg hover:border-sophisticated-accent/30 hover:bg-[#121212] transition-all font-mono"
            >
              Teacher login<br />
              <span className="text-[8px] text-slate-500 block mt-0.5">pass: any</span>
            </button>

            <button
              id="quick-login-student"
              type="button"
              onClick={() => handleQuickLogin('Student Harish', 'student123')}
              className="py-2 px-1 bg-[#0a0a0a] border border-sophisticated-border text-[10px] text-slate-300 rounded-lg hover:border-sophisticated-accent/30 hover:bg-[#121212] transition-all font-mono"
            >
              Student login<br />
              <span className="text-[8px] text-slate-500 block mt-0.5">pass: any</span>
            </button>
          </div>
        </div>

        {/* Bottom Absolute Developer Credit Badge */}
        <div className="mt-8 pt-4 border-t border-sophisticated-border/50 text-center">
          <p className="text-xs text-slate-500 font-mono uppercase tracking-wider">
            Made by <span className="text-sophisticated-accent font-semibold">Yathendhiran, Class 10</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
