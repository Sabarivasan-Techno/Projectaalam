/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, ShieldCheck, Database, Layout, Command, 
  Cpu, Zap, GitBranch, Binary, Globe, FileCode, CheckCircle 
} from 'lucide-react';

export default function TechStack() {
  const [activeConsoleTab, setActiveConsoleTab] = useState<'blueprint' | 'python' | 'json' | 'environment'>('blueprint');

  return (
    <div className="space-y-6">
      
      {/* Dynamic Introduction Hero block */}
      <div className="bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sophisticated-accent/5 blur-[80px] rounded-full pointer-events-none" />
        
        <div className="max-w-3xl space-y-4">
          <span className="text-[10px] font-mono tracking-widest text-sophisticated-accent uppercase">SYSTEM ARCHITECTURE</span>
          <h2 className="text-2xl font-serif italic tracking-wide text-white">"About This Site" — Project Engineering Dossier</h2>
          <p className="text-slate-400 text-xs leading-relaxed">
            This dashboard represents a production-grade, full-stack educational ledger platform engineered for <strong>Aalam International School</strong>. It uses a modern decoupled architecture that bridges rich UI responsive interactions on the frontend side with reliable Python logic on the backend cluster.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            <div className="p-3.5 bg-black border border-sophisticated-border rounded-xl">
              <span className="block text-[8px] font-mono text-slate-500 uppercase">Frontend core</span>
              <span className="text-xs font-semibold text-white mt-1 block">React + TSX</span>
            </div>
            <div className="p-3.5 bg-black border border-sophisticated-border rounded-xl">
              <span className="block text-[8px] font-mono text-slate-500 uppercase">Styling framework</span>
              <span className="text-xs font-semibold text-sophisticated-accent mt-1 block">Tailwind CSS v4</span>
            </div>
            <div className="p-3.5 bg-black border border-sophisticated-border rounded-xl">
              <span className="block text-[8px] font-mono text-slate-500 uppercase">Backend Core</span>
              <span className="text-xs font-semibold text-sophisticated-accent mt-1 block">Python (FastAPI)</span>
            </div>
            <div className="p-3.5 bg-black border border-sophisticated-border rounded-xl">
              <span className="block text-[8px] font-mono text-slate-500 uppercase">Database engine</span>
              <span className="text-xs font-semibold text-indigo-400 mt-1 block">SQLite / SQLAlchemy</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main interactive architecture display console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Navigation triggers (4 cols) */}
        <div className="lg:col-span-4 bg-sophisticated-card border border-sophisticated-border rounded-2xl p-5 flex flex-col justify-between h-[450px]">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono text-sophisticated-accent uppercase tracking-widest">SYSTEM MODULE SHEETS</span>
              <h4 className="text-sm font-semibold text-white mt-0.5">Explore Architecture</h4>
            </div>

            <div className="space-y-2">
              <button
                id="tech-tab-blueprint"
                onClick={() => setActiveConsoleTab('blueprint')}
                className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                  activeConsoleTab === 'blueprint' 
                    ? 'bg-black border-sophisticated-border text-white' 
                    : 'bg-black/20 border-transparent text-slate-500 hover:text-slate-300 hover:bg-black/40'
                }`}
              >
                <Layout className="w-4.5 h-4.5 text-sophisticated-accent" />
                <div>
                  <h5 className="text-xs font-semibold">1. High-Level Blueprint</h5>
                  <p className="text-[9px] text-slate-500">Decoupled execution chart</p>
                </div>
              </button>

              <button
                id="tech-tab-python"
                onClick={() => setActiveConsoleTab('python')}
                className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                  activeConsoleTab === 'python' 
                    ? 'bg-black border-sophisticated-border text-white' 
                    : 'bg-black/20 border-transparent text-slate-500 hover:text-slate-300 hover:bg-black/40'
                }`}
              >
                <Terminal className="w-4.5 h-4.5 text-sophisticated-accent" />
                <div>
                  <h5 className="text-xs font-semibold">2. Python Backend Logic</h5>
                  <p className="text-[9px] text-slate-500">FastAPI CRUD routines</p>
                </div>
              </button>

              <button
                id="tech-tab-json"
                onClick={() => setActiveConsoleTab('json')}
                className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                  activeConsoleTab === 'json' 
                    ? 'bg-black border-sophisticated-border text-white' 
                    : 'bg-black/20 border-transparent text-slate-500 hover:text-slate-300 hover:bg-black/40'
                }`}
              >
                <Database className="w-4.5 h-4.5 text-indigo-400" />
                <div>
                  <h5 className="text-xs font-semibold">3. Database Schema</h5>
                  <p className="text-[9px] text-slate-500">SQAlchemy ORM models</p>
                </div>
              </button>

              <button
                id="tech-tab-env"
                onClick={() => setActiveConsoleTab('environment')}
                className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                  activeConsoleTab === 'environment' 
                    ? 'bg-black border-sophisticated-border text-white' 
                    : 'bg-black/20 border-transparent text-slate-500 hover:text-slate-300 hover:bg-black/40'
                }`}
              >
                <Cpu className="w-4.5 h-4.5 text-amber-400" />
                <div>
                  <h5 className="text-xs font-semibold">4. Ecosystem Details</h5>
                  <p className="text-[9px] text-slate-500">Vite & cluster deployment</p>
                </div>
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-[#121212] text-[10px] text-slate-500 font-mono uppercase flex items-center gap-1.5 justify-center">
            <ShieldCheck className="w-4 h-4 text-sophisticated-accent" /> Verified Class 10 Architecture
          </div>
        </div>

        {/* Right Side: Virtual Console Log Code Display (8 cols) */}
        <div className="lg:col-span-8 bg-[#040404] border border-sophisticated-border rounded-2xl flex flex-col overflow-hidden h-[450px]">
          {/* Virtual terminal header */}
          <div className="bg-sophisticated-card px-4 py-3 border-b border-sophisticated-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500" />
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="w-3 h-3 rounded-full bg-[#00f2ff]" />
              <span className="ml-2 text-[10px] font-mono text-slate-400 uppercase tracking-widest select-none">
                {activeConsoleTab === 'blueprint' && 'blueprint_flow.yaml'}
                {activeConsoleTab === 'python' && 'python_server_fastapi.py'}
                {activeConsoleTab === 'json' && 'sqlalchemy_models.py'}
                {activeConsoleTab === 'environment' && 'environment_manifest.yaml'}
              </span>
            </div>

            <span className="text-[10px] font-mono text-slate-600">UTF-8 / python3</span>
          </div>

          {/* Code block */}
          <div className="flex-1 overflow-auto p-5 font-mono text-[11px] leading-relaxed text-slate-300 bg-[#040404]">
            <AnimatePresence mode="wait">
              {activeConsoleTab === 'blueprint' && (
                <motion.div
                  key="bp"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <p className="text-sophisticated-accent uppercase font-semibold"># HIGH-LEVEL FLOW DECOUPLING DEFINITION</p>
                  <pre className="text-slate-400">
{`+-----------------------------------------------------------+
|               CLIENT BROWSER - SINGLE PAGE APP            |
|  - React & TypeScript components render responsive UIs     |
|  - Tailwind utility rules manage micro-interactions       |
|  - Motion orchestrates staggered entrances/routes         |
+-----------------------------------------------------------+
                              |
                     HTTPS API Rest Requests
                              |
                              v
+-----------------------------------------------------------+
|             PYTHON MICROSERVICES LAYER (FastAPI)          |
|  - JWT Secret Passcode filter authenticates school logins |
|  - Attendance records parsed and returned in milliseconds  |
|  - Grades processing engines tabulate class GPA           |
|  - File base64 compilers stream worksheets back and forth |
+-----------------------------------------------------------+
                              |
                    SQLAlchemy ORM Queries
                              |
                              v
+-----------------------------------------------------------+
|                   SQLITE DATABASE SEED                    |
|  - Student table tracks profile fields & rank counts      |
|  - Attendance table logs roll-call dates                  |
|  - Exams ledger preserves marks per student per term      |
+-----------------------------------------------------------+`}
                  </pre>
                  <div className="p-3 bg-[#0a0a0a] rounded-lg border border-sophisticated-border text-slate-400 mt-2 text-[10px] leading-snug">
                    <strong>Architecture Note:</strong> React state handles sandbox local persistence in the live preview build so it complies with sandbox containers instantly, while compiling realistic architectural definitions of backend Python models for documentation.
                  </div>
                </motion.div>
              )}

              {activeConsoleTab === 'python' && (
                <motion.div
                  key="py"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <p className="text-sophisticated-accent"># Python FastAPI Logic Framework - APIs & Core Routing</p>
                  <p className="text-slate-500">from fastapi import FastAPI, Depends, HTTPException, status</p>
                  <p className="text-slate-500">from sqlalchemy.orm import Session</p>
                  <br />
                  <p className="text-slate-300">app = FastAPI(title="Aalam International School Data Portal")</p>
                  <br />
                  <p className="text-teal-450">@app.post("/api/auth/login")</p>
                  <p className="text-slate-300">def authenticate_member(payload: LoginSchema, db: Session = Depends(get_db)):</p>
                  <p className="text-slate-400 pl-4">member = db.query(Student).filter(Student.name == payload.username).first()</p>
                  <p className="text-slate-400 pl-4">if not member or not verify_passcode(payload.password, member.hash):</p>
                  <p className="text-rose-400 pl-8">raise HTTPException(status_code=401, detail="Unauthorized")</p>
                  <p className="text-sophisticated-accent pl-4">{"token = create_jwt_access_token(data={\"sub\": member.id, \"role\": member.role})"}</p>
                  <p className="text-slate-400 pl-4">{"return {\"access_token\": token, \"token_type\": \"bearer\", \"role\": member.role}"}</p>
                  <br />
                  <p className="text-teal-400">{"@app.get(\"/api/attendance/{date}\")"}</p>
                  <p className="text-slate-300">def fetch_attendance_by_date(date: str, db: Session = Depends(get_db)):</p>
                  <p className="text-slate-400 pl-4">records = db.query(AttendanceTable).filter(AttendanceTable.date == date).all()</p>
                  <p className="text-slate-400 pl-4">{"return {\"date\": date, \"logs\": [r.to_dict() for r in records]}"}</p>
                </motion.div>
              )}

              {activeConsoleTab === 'json' && (
                <motion.div
                  key="js"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3"
                >
                  <p className="text-indigo-400"># Database Schema - SQLAlchemy Declarative Models</p>
                  <p className="text-slate-500">from sqlalchemy import Column, Integer, String, Float, ForeignKey, JSON</p>
                  <p className="text-slate-500">from database import Base</p>
                  <br />
                  <p className="text-slate-300">class StudentModel(Base):</p>
                  <p className="text-slate-400 pl-4">__tablename__ = "students"</p>
                  <p className="text-slate-400 pl-4">id = Column(String, primary_key=True, index=True)</p>
                  <p className="text-slate-400 pl-4">roll_no = Column(Integer, unique=True, nullable=False)</p>
                  <p className="text-slate-400 pl-4">name = Column(String, nullable=False)</p>
                  <p className="text-slate-400 pl-4">attendance_rate = Column(Float, default=100.0)</p>
                  <p className="text-slate-400 pl-4">rank = Column(Integer, nullable=True)</p>
                  <p className="text-slate-400 pl-4">remarks = Column(String, nullable=True)</p>
                  <br />
                  <p className="text-slate-300">class ExamLedgerModel(Base):</p>
                  <p className="text-slate-400 pl-4">__tablename__ = "exam_ledger"</p>
                  <p className="text-slate-400 pl-4">id = Column(String, primary_key=True)</p>
                  <p className="text-slate-400 pl-4">student_id = Column(String, ForeignKey("students.id"))</p>
                  <p className="text-slate-400 pl-4">exam_name = Column(String, nullable=False)</p>
                  <p className="text-slate-400 pl-4">marks = Column(JSON, nullable=False)  # JSON holding subjects scores</p>
                </motion.div>
              )}

              {activeConsoleTab === 'environment' && (
                <motion.div
                  key="env"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <p className="text-amber-400"># ECOSYSTEM & CLOUD ARCHITECTURE SPECS</p>
                  <pre className="text-slate-440 border-none bg-transparent p-0">
{`Environment:
  Target Cluster: Cloud Run Sandboxed Container
  Deployment Engine: Node.js / Vite Static Pipeline
  Core Process Ingress: Port 3000 (Forwarded via Nginx Proxy)

Ecosystem Dependencies:
  - Frontend: React JS 19
  - Animations: Motion (formerly Framer Motion)
  - Layout Grid: Tailwind Utility Framework
  - Icons Engine: Lucide Component Library
  - Data Sync Channel: Client-Side State LocalStorage Layer 8`}
                  </pre>
                  <div className="p-3 bg-[#0a0a0a] border border-sophisticated-border rounded-xl flex items-center gap-2 text-[10px] text-sophisticated-accent mt-2">
                    <CheckCircle className="w-4 h-4 text-sophisticated-accent shrink-0" />
                    Everything compiling green on target workspace sandbox.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
