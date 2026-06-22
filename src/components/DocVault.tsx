/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { DocumentFile } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { UploadCloud, File, FileText, Trash2, Download, AlertCircle, FileSpreadsheet, Lock, FileArchive, Search, CheckCircle } from 'lucide-react';

interface DocVaultProps {
  documents: DocumentFile[];
  onUploadDocument: (doc: DocumentFile) => void;
  onDeleteDocument: (docId: string) => void;
  currentUserRole: 'Teacher' | 'Student' | 'Developer';
}

export default function DocVault({
  documents,
  onUploadDocument,
  onDeleteDocument,
  currentUserRole
}: DocVaultProps) {
  const [dragActive, setDragActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [selectedFileType, setSelectedFileType] = useState<'all' | 'pdf' | 'doc' | 'sheet' | 'other'>('all');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and Drop implementation
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    if (!file) return;

    // Check size limit: Let's limit uploads to 5MB inside state
    const sizeInMb = file.size / (1024 * 1024);
    if (sizeInMb > 5) {
      alert("File size exceeds 5MB. Please upload a smaller document.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const extension = file.name.split('.').pop()?.toLowerCase() || '';
      
      let fileType = 'other';
      if (['pdf'].includes(extension)) fileType = 'pdf';
      else if (['doc', 'docx', 'txt', 'rtf'].includes(extension)) fileType = 'doc';
      else if (['xls', 'xlsx', 'csv'].includes(extension)) fileType = 'sheet';

      const sizeStr = sizeInMb < 1 
        ? `${Math.round(file.size / 1024)} KB` 
        : `${sizeInMb.toFixed(1)} MB`;

      const newDoc: DocumentFile = {
        id: `doc-${Date.now()}`,
        name: file.name,
        size: sizeStr,
        uploadedAt: new Date().toISOString().split('T')[0],
        fileType,
        dataUrl
      };

      onUploadDocument(newDoc);
      setToastMessage(`Successfully uploaded "${file.name}"!`);
      setTimeout(() => setToastMessage(''), 4000);
    };

    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleTriggerRef = () => {
    fileInputRef.current?.click();
  };

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'pdf':
        return <FileText className="w-5.5 h-5.5 text-rose-400" />;
      case 'doc':
        return <File className="w-5.5 h-5.5 text-blue-400" />;
      case 'sheet':
        return <FileSpreadsheet className="w-5.5 h-5.5 text-emerald-400" />;
      default:
        return <FileArchive className="w-5.5 h-5.5 text-amber-400" />;
    }
  };

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedFileType === 'all' || doc.fileType === selectedFileType;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 bg-sophisticated-card border border-sophisticated-accent text-sophisticated-accent py-3.5 px-5 rounded-xl shadow-2xl flex items-center gap-3 font-semibold text-xs font-mono animate-pulse"
          >
            <CheckCircle className="w-4 h-4 text-sophisticated-accent" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column: Drag and Drop Uploader */}
        <div className="lg:col-span-1 bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 flex flex-col h-[400px] justify-between shadow-xl">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-sophisticated-accent uppercase">VAULT STORAGE</span>
            <h3 className="text-lg font-serif italic text-white mt-1">Syllabus & Material Portal</h3>
            <p className="text-xs text-slate-400 mt-1">Upload assignments worksheets, question papers, or custom PDF manuals for easy access</p>
          </div>

          <div
            id="drag-and-drop-zone"
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`flex-1 border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-6 mt-4 transition-all ${
              dragActive 
                ? 'border-sophisticated-accent bg-sophisticated-accent/5 shadow-[0_0_20px_rgba(0,242,255,0.1)]' 
                : 'border-sophisticated-border bg-[#0a0a0a]/10 hover:border-slate-700 hover:bg-[#0a0a0a]/20'
            }`}
          >
            <input 
              ref={fileInputRef}
              type="file" 
              accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.txt,.png,.jpg"
              onChange={handleFileInputChange}
              className="hidden" 
            />

            <div className="w-12 h-12 rounded-xl bg-black border border-sophisticated-border flex items-center justify-center mb-3">
              <UploadCloud className={`w-6 h-6 transition-transform ${dragActive ? 'scale-110 text-sophisticated-accent' : 'text-slate-400'}`} />
            </div>

            <p className="text-xs text-slate-200 font-bold text-center">Click or Drag & Drop File</p>
            <p className="text-[10px] text-slate-500 mt-1 font-mono uppercase text-center">PDF, DOC, SHEETS UP TO 5 MB</p>

            <button
              id="trigger-file-upload-dialog"
              type="button"
              onClick={handleTriggerRef}
              className="mt-4 py-1.5 px-3.5 bg-black hover:bg-[#0a0a0a] border border-sophisticated-border text-[11px] font-semibold text-slate-300 rounded-lg cursor-pointer transition-all active:scale-95"
            >
              Browse Files
            </button>
          </div>

          <div className="flex items-center gap-2 mt-4 text-[11px] text-slate-500 font-mono bg-[#0a0a0a]/40 p-2.5 rounded-lg border border-sophisticated-border">
            <AlertCircle className="w-4 h-4 text-sophisticated-accent shrink-0" />
            <span>Files are stored safely inside local sandboxed session.</span>
          </div>
        </div>

        {/* Right Columns: Uploaded documents directory panel */}
        <div className="lg:col-span-2 bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 flex flex-col h-[400px] shadow-xl">
          
          {/* Header Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-sophisticated-border pb-4 mb-4">
            <div>
              <h4 className="text-md font-bold text-white tracking-tight flex items-center gap-2">
                <span className="font-serif italic text-white text-lg">Active Vault Repository</span>
                <span className="text-[10px] bg-black border border-sophisticated-border px-2 py-0.5 rounded-full font-mono text-sophisticated-accent">{filteredDocs.length} Files</span>
              </h4>
              <p className="text-xs text-slate-400">Search and download educational material packages</p>
            </div>

            <div className="relative w-full sm:w-60">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                id="search-documents-vault"
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-1.5 pl-8.5 pr-3 rounded-lg outline-none transition-all placeholder:text-slate-600 font-mono"
              />
            </div>
          </div>

          {/* Quick Categories Filter row */}
          <div className="flex items-center gap-1 mb-4 overflow-x-auto pb-1">
            {[
              { type: 'all', label: 'All files' },
              { type: 'pdf', label: 'PDF Worksheets' },
              { type: 'doc', label: 'Prose & DOCs' },
              { type: 'sheet', label: 'Grading Sheets' },
              { type: 'other', label: 'Others' }
            ].map((cat) => (
              <button
                id={`filter-vault-${cat.type}`}
                key={cat.type}
                onClick={() => setSelectedFileType(cat.type as any)}
                className={`py-1.5 px-3.5 text-[10px] font-bold rounded-lg border cursor-pointer transition-all shrink-0 ${
                  selectedFileType === cat.type 
                    ? 'bg-sophisticated-accent-dim text-sophisticated-accent border-sophisticated-accent/30' 
                    : 'bg-[#0a0a0a]/40 border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Files container */}
          <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scroll">
            <AnimatePresence mode="popLayout">
              {filteredDocs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8">
                  <File className="w-10 h-10 text-slate-700 stroke-1 mb-2" />
                  <p className="text-xs text-slate-500 font-mono">No resources match filters</p>
                </div>
              ) : (
                filteredDocs.map((doc) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ duration: 0.15 }}
                    key={doc.id}
                    className="p-3 bg-[#0a0a0a]/45 hover:bg-[#0a0a0a]/85 border border-[#121212] hover:border-sophisticated-border rounded-xl flex items-center justify-between gap-4 transition-all"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2.5 bg-black rounded-lg border border-sophisticated-border flex items-center justify-center shrink-0">
                        {getFileIcon(doc.fileType)}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-semibold text-slate-200 truncate pr-4" title={doc.name}>
                          {doc.name}
                        </h4>
                        <p className="text-[10px] font-mono text-slate-550 mt-0.5">
                          <span>Size: {doc.size}</span> <span className="mx-1">•</span> <span>Uploaded: {doc.uploadedAt}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {/* Real dynamic base64 download fallback */}
                      <a
                        id={`download-doc-${doc.id}`}
                        href={doc.dataUrl || "data:text/plain;charset=utf-8,Mock syllabus content - Yathendhiran Core File Systems"}
                        download={doc.name}
                        className="p-2 bg-black hover:bg-[#0a0a0a] text-sophisticated-accent border border-sophisticated-border hover:border-sophisticated-accent rounded-lg text-xs transition-colors flex items-center justify-center"
                        title="Download Document"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </a>

                      <button
                        id={`delete-doc-${doc.id}`}
                        onClick={() => onDeleteDocument(doc.id)}
                        className="p-2 bg-black hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 border border-sophisticated-border hover:border-rose-900/40 rounded-lg text-xs transition-colors flex items-center justify-center cursor-pointer"
                        title="Delete Document"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
