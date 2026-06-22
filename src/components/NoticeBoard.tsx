/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Notice, DocumentFile } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Megaphone, Calendar, Film, Bookmark, BookmarkCheck, Trash2, 
  Plus, Search, FileText, Download, User, Clock, CheckCircle, 
  AlertCircle, FileCheck, ArrowRight, X, Sparkles, UploadCloud 
} from 'lucide-react';

interface NoticeBoardProps {
  notices: Notice[];
  documents: DocumentFile[];
  onAddNotice: (notice: Notice) => void;
  onToggleArchiveNotice: (noticeId: string) => void;
  onDeleteNotice: (noticeId: string) => void;
  onUploadDocument: (doc: DocumentFile) => void;
  currentUserRole: 'Teacher' | 'Student' | 'Developer';
  currentUsername: string;
}

export default function NoticeBoard({
  notices,
  documents,
  onAddNotice,
  onToggleArchiveNotice,
  onDeleteNotice,
  onUploadDocument,
  currentUserRole,
  currentUsername
}: NoticeBoardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'announcement' | 'event' | 'news' | 'archived'>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [fileSearchQuery, setFileSearchQuery] = useState('');

  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState<'announcement' | 'event' | 'news'>('announcement');
  const [selectedFileId, setSelectedFileId] = useState<string>('');
  
  // File Upload State inside Form
  const [uploadProgress, setUploadProgress] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isStaff = currentUserRole === 'Teacher' || currentUserRole === 'Developer';

  // Sort notices chronologically (most recent date and ID first)
  const sortedNotices = [...notices].sort((a, b) => {
    const dateCompare = b.date.localeCompare(a.date);
    if (dateCompare !== 0) return dateCompare;
    return b.id.localeCompare(a.id);
  });

  const filteredNotices = sortedNotices.filter((notice) => {
    const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          notice.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (categoryFilter === 'archived') {
      return notice.isArchived && matchesSearch;
    } else if (categoryFilter === 'all') {
      return !notice.isArchived && matchesSearch;
    } else {
      return !notice.isArchived && notice.category === categoryFilter && matchesSearch;
    }
  });

  const filteredFiles = documents.filter((doc) => {
    return doc.name.toLowerCase().includes(fileSearchQuery.toLowerCase());
  });

  // Handle local file attaching upload
  const handleFormFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeInMb = file.size / (1024 * 1024);
      if (sizeInMb > 5) {
        alert("File size exceeds 5MB limit.");
        return;
      }

      setUploadProgress(true);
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
        setSelectedFileId(newDoc.id);
        setUploadProgress(false);
        showToast(`Uploaded details: attached "${file.name}"!`);
      };
      reader.readAsDataURL(file);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleSubmitNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      alert("Please fill in both title and brief content.");
      return;
    }

    const newNotice: Notice = {
      id: `notice-${Date.now()}`,
      title: newTitle,
      content: newContent,
      category: newCategory,
      author: currentUsername,
      date: new Date().toISOString().split('T')[0],
      isArchived: false,
      attachedFileId: selectedFileId || undefined
    };

    onAddNotice(newNotice);
    showToast(`Notice "${newTitle}" posted successfully!`);
    
    // Reset form
    setNewTitle('');
    setNewContent('');
    setNewCategory('announcement');
    setSelectedFileId('');
    setShowAddForm(false);
  };

  const renderCategoryIcon = (category: 'announcement' | 'event' | 'news', size = "w-4 h-4") => {
    switch (category) {
      case 'announcement':
        return <Megaphone className={`${size} text-sophisticated-accent`} />;
      case 'event':
        return <Calendar className={`${size} text-amber-500`} />;
      case 'news':
        return <Film className={`${size} text-emerald-400`} />;
    }
  };

  const renderCategoryBadge = (category: 'announcement' | 'event' | 'news') => {
    switch (category) {
      case 'announcement':
        return (
          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-sophisticated-accent-dim text-sophisticated-accent border border-sophisticated-accent/20 uppercase tracking-wider">
            Announcement
          </span>
        );
      case 'event':
        return (
          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-amber-500/10 text-amber-500 border border-amber-550/25 uppercase tracking-wider">
            Camp Event
          </span>
        );
      case 'news':
        return (
          <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 uppercase tracking-wider font-extrabold">
            School News
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 bg-sophisticated-card border border-sophisticated-accent text-sophisticated-accent py-3.5 px-5 rounded-xl shadow-2xl flex items-center gap-3 font-semibold text-xs font-mono"
          >
            <CheckCircle className="w-4 h-4 text-sophisticated-accent" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner introducing Notice Board */}
      <div className="bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sophisticated-accent/5 blur-[80px] rounded-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-[10px] font-mono tracking-widest text-sophisticated-accent uppercase">CAMPUS BULLETINS</span>
            <h2 className="text-2xl font-serif italic text-white tracking-wide">Notice Board & Public Ledger</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Official circulars, academic events, and emergency announcements. 
              {isStaff ? " You possess authorized administrative rights to publish, modify, archive, and sync circular items." : " Check this bulletin board daily for critical educational attachments."}
            </p>
          </div>

          <div className="flex items-center gap-2shrink-0">
            {isStaff && (
              <button
                id="toggle-add-notice-btn"
                onClick={() => setShowAddForm(!showAddForm)}
                className="py-2.5 px-4 bg-sophisticated-accent hover:bg-cyan-400 text-[#050505] font-semibold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-all active:scale-95 shadow-md shadow-cyan-950/20"
              >
                {showAddForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {showAddForm ? "Cancel Posting" : "Publish Announcement"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Slide down notice posting form */}
      <AnimatePresence>
        {isStaff && showAddForm && (
          <motion.div
            id="notice-post-panel"
            initial={{ height: 0, opacity: 0, y: -10 }}
            animate={{ height: 'auto', opacity: 1, y: 0 }}
            exit={{ height: 0, opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <form 
              onSubmit={handleSubmitNotice}
              className="bg-sophisticated-card border border-sophisticated-accent/30 rounded-2xl p-6 shadow-xl space-y-5"
            >
              <div className="flex items-center gap-2 border-b border-sophisticated-border pb-3">
                <Sparkles className="w-4.5 h-4.5 text-sophisticated-accent" />
                <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">Publish New Campus Bulletin</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                
                {/* Title */}
                <div className="md:col-span-8 space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider">BULLETIN TITLE</label>
                  <input
                    id="new-notice-title"
                    type="text"
                    required
                    placeholder="e.g. Unit Test II Portions & Syllabus Guide"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent/60 focus:ring-1 focus:ring-sophisticated-accent/30 text-slate-200 text-xs py-2.5 px-3 rounded-lg outline-none font-sans"
                  />
                </div>

                {/* Category selection */}
                <div className="md:col-span-4 space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider">BULLETIN CATEGORY</label>
                  <select
                    id="new-notice-category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-[#0a0a0a] border border-sophisticated-border text-slate-200 text-xs py-2.5 px-3 rounded-lg outline-none cursor-pointer"
                  >
                    <option value="announcement">Announcement (Cyan)</option>
                    <option value="event">Campus Event (Yellow)</option>
                    <option value="news">School News (Green)</option>
                  </select>
                </div>
              </div>

              {/* Contents */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-mono tracking-wider">BULLETIN CONTENT / DETAILS</label>
                <textarea
                  id="new-notice-content"
                  required
                  rows={4}
                  placeholder="Write clear circular message body here. Detail dates, syllabus numbers, rooms, and instructions..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent/60 focus:ring-1 focus:ring-sophisticated-accent/30 text-slate-200 text-xs p-3 rounded-lg outline-none font-sans leading-relaxed"
                />
              </div>

              {/* Attachment logic */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
                
                {/* File link dropdown */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-mono tracking-wider">ATTACH EXISTING SYLLABUS/FILE</label>
                  <select
                    id="new-notice-attachment"
                    value={selectedFileId}
                    onChange={(e) => setSelectedFileId(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-sophisticated-border text-slate-200 text-xs py-2.5 px-3 rounded-lg outline-none cursor-pointer"
                  >
                    <option value="">-- No Attached Syllabus --</option>
                    {documents.map((doc) => (
                      <option key={doc.id} value={doc.id}>{doc.name} ({doc.size})</option>
                    ))}
                  </select>
                </div>

                {/* Upload attachment right inside the board creator */}
                <div className="p-3 bg-[#0a0a0a] border border-sophisticated-border rounded-xl flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="block text-[8px] font-mono text-slate-500 uppercase leading-none">OR UPLOAD AND ATTACH NEW FILE</span>
                    <span className="text-[10px] text-slate-400 font-medium truncate shrink mt-1 block">Maximum upload cap: 5MB</span>
                  </div>

                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFormFileUpload} 
                    className="hidden" 
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt"
                  />
                  <button
                    id="trigger-form-file-upload"
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadProgress}
                    className="py-1.5 px-3 bg-sophisticated-card hover:bg-[#1a1a1a] border border-sophisticated-border text-[10px] font-semibold text-slate-200 rounded-lg cursor-pointer transition-all active:scale-95 flex items-center gap-1 shrink-0"
                  >
                    <UploadCloud className="w-3.5 h-3.5 text-sophisticated-accent" />
                    {uploadProgress ? 'Uploading...' : 'Upload Circular'}
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  id="reset-notice-form-btn"
                  type="button"
                  onClick={() => {
                    setNewTitle('');
                    setNewContent('');
                    setNewCategory('announcement');
                    setSelectedFileId('');
                    setShowAddForm(false);
                  }}
                  className="py-2 px-4 border border-sophisticated-border hover:bg-[#151515] text-slate-400 text-xs font-semibold rounded-lg cursor-pointer transition-colors"
                >
                  Discard Draft
                </button>
                
                <button
                  id="submit-notice-form-btn"
                  type="submit"
                  className="py-2 px-5 bg-sophisticated-accent hover:bg-cyan-400 text-slate-950 text-xs font-semibold rounded-lg cursor-pointer transition-all shadow-md shadow-cyan-950/20 flex items-center gap-1.5"
                >
                  <FileCheck className="w-4 h-4 text-slate-950" />
                  Post Notice to Board
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Standard Notice listings area */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Notice board list index (2/3 width) */}
        <div className="xl:col-span-2 bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl flex flex-col min-h-[520px]">
          
          {/* Header query controllers */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-sophisticated-border pb-5 mb-5 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-black border border-sophisticated-border rounded-xl text-sophisticated-accent">
                <Megaphone className="w-5 h-5 text-sophisticated-accent" />
              </div>
              <div>
                <h3 className="text-md font-serif italic text-white text-lg">Timeline Bulletins</h3>
                <p className="text-xs text-slate-400">Classroom news feeds displayed chronologically.</p>
              </div>
            </div>

            {/* Keyword Input search */}
            <div className="relative w-full sm:w-64">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                id="search-notices-feed"
                type="text"
                placeholder="Search bulletin boards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-xs py-1.5 pl-9 pr-3 rounded-lg outline-none font-mono"
              />
            </div>
          </div>

          {/* Quick Bulletin Filter row */}
          <div className="flex items-center gap-1 mb-5 overflow-x-auto pb-1.5 shrink-0 border-b border-[#121212]">
            {[
              { id: 'all', label: 'All Notices' },
              { id: 'announcement', label: 'Announcements Only' },
              { id: 'event', label: 'School Events' },
              { id: 'news', label: 'Press & News' },
              { id: 'archived', label: 'Archives Log' }
            ].map((tab) => (
              <button
                id={`filter-notices-${tab.id}`}
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id as any)}
                className={`py-1.5 px-3 rounded-lg border text-[10px] font-bold cursor-pointer transition-all shrink-0 ${
                  categoryFilter === tab.id 
                    ? 'bg-sophisticated-accent-dim text-sophisticated-accent border-sophisticated-accent/30' 
                    : 'bg-[#0a0a0a]/30 border-transparent text-slate-500 hover:text-slate-200 hover:bg-[#0a0a0a]/80'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Notices listings feed */}
          <div className="flex-grow overflow-y-auto space-y-4 max-h-[500px] pr-1.5 custom-scroll">
            <AnimatePresence mode="popLayout">
              {filteredNotices.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-16 h-16 rounded-full bg-black border border-sophisticated-border flex items-center justify-center text-slate-600 mb-4 animate-pulse">
                    <Megaphone className="w-8 h-8 text-slate-500" />
                  </div>
                  <h4 className="text-xs font-semibold text-slate-300 font-mono">No announcements posted</h4>
                  <p className="text-[11px] text-slate-500 mt-1 max-w-xs leading-relaxed">
                    Either there are no active circulars matching your filter, or they have been archived by staff.
                  </p>
                </div>
              ) : (
                filteredNotices.map((notice) => {
                  const hasAttachment = notice.attachedFileId;
                  const docObj = documents.find(d => d.id === notice.attachedFileId);

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={notice.id}
                      className={`p-5 rounded-2xl border transition-all ${
                        notice.isArchived 
                          ? 'bg-[#090909] border-[#1c1c1c] opacity-65' 
                          : 'bg-[#0a0a0a]/50 border-sophisticated-border hover:border-slate-700/80 hover:bg-[#0a0a0a]/85'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            {renderCategoryBadge(notice.category)}
                            
                            {notice.isArchived && (
                              <span className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-550 rounded text-[8px] uppercase tracking-wider font-mono">
                                Archived
                              </span>
                            )}
                          </div>
                          
                          <h4 className="text-sm font-serif font-bold text-white tracking-wide pt-1">
                            {notice.title}
                          </h4>
                        </div>

                        {/* Metainfo date & author */}
                        <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono sm:text-right sm:flex-col sm:items-end">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-slate-600" /> {notice.date}
                          </span>
                          <span className="hidden sm:inline">•</span>
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3 text-slate-600" /> {notice.author}
                          </span>
                        </div>
                      </div>

                      {/* Content Text */}
                      <p className="text-xs text-slate-350 leading-relaxed mt-3 pt-3 border-t border-[#121212]">
                        {notice.content}
                      </p>

                      {/* Display attachment section if linked */}
                      {hasAttachment && docObj && (
                        <div className="mt-4 p-3 bg-black border border-[#1a1a1a] rounded-xl flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="p-2 bg-[#121212] border border-[#222] rounded-lg text-sophisticated-accent shrink-0">
                              <FileText className="w-4 h-4 text-sophisticated-accent" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider leading-none">ATTACHED DOCUMENT SYLLABUS</span>
                              <span className="text-xs font-semibold text-slate-200 mt-1 block truncate" title={docObj.name}>
                                {docObj.name}
                              </span>
                            </div>
                          </div>

                          {/* Instant download attachment link */}
                          <a
                            id={`down-notice-attach-${notice.id}`}
                            href={docObj.dataUrl || "data:text/plain;charset=utf-8,Attached Syllabus Manual from Aalam system - Yathendhiran Core File Systems"}
                            download={docObj.name}
                            className="py-1.5 px-3.5 bg-[#121212] hover:bg-[#1a1a1a] border border-sophisticated-border hover:border-sophisticated-accent text-[10px] font-bold text-sophisticated-accent rounded-lg flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </a>
                        </div>
                      )}

                      {/* Administrator action triggers */}
                      {isStaff && (
                        <div className="flex items-center justify-end gap-2 mt-4 pt-3 border-t border-[#121212]/40">
                          <button
                            id={`archive-notice-${notice.id}`}
                            onClick={() => {
                              onToggleArchiveNotice(notice.id);
                              showToast(notice.isArchived ? `Notice "${notice.title}" restored!` : `Notice "${notice.title}" archived successfully!`);
                            }}
                            className="p-1 px-2.5 bg-[#0d0d0d] hover:bg-[#151515] text-[10px] border border-[#222222] hover:border-slate-700 text-slate-400 font-mono uppercase rounded-lg cursor-pointer transition-colors flex items-center gap-1"
                            title={notice.isArchived ? "Unarchive Notice" : "Archive Notice"}
                          >
                            {notice.isArchived ? (
                              <>
                                <BookmarkCheck className="w-3.5 h-3.5 text-sophisticated-accent" />
                                Restore
                              </>
                            ) : (
                              <>
                                <Bookmark className="w-3.5 h-3.5 text-slate-500" />
                                Archive
                              </>
                            )}
                          </button>

                          <button
                            id={`delete-notice-${notice.id}`}
                            onClick={() => {
                              if (confirm(`Do you absolutely wish to delete "${notice.title}" notice?`)) {
                                onDeleteNotice(notice.id);
                                showToast(`Deleted "${notice.title}" notice.`);
                              }
                            }}
                            className="p-1 px-2.5 bg-black hover:bg-rose-950/40 border border-sophisticated-border hover:border-rose-900/30 text-slate-400 hover:text-rose-400 text-[10px] font-mono uppercase rounded-lg cursor-pointer transition-colors flex items-center gap-1"
                            title="Delete Notice"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        </div>
                      )}
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Public Shared Files Repository sidebar (1/3 width) */}
        {/* Satisfies: "also the files uploaded can be seen public those who are using can watch that" */}
        <div className="bg-sophisticated-card border border-sophisticated-border rounded-2xl p-6 shadow-xl flex flex-col justify-between h-[520px]">
          
          <div className="flex-1 flex flex-col min-h-0 space-y-4">
            
            {/* Sidebar Title */}
            <div className="border-b border-[#121212] pb-4 shrink-0">
              <span className="text-[9px] font-mono tracking-widest text-sophisticated-accent uppercase">PUBLIC DIRECTORY</span>
              <h3 className="text-md font-serif italic text-white text-lg mt-0.5">Shared Campus Files Vault</h3>
              <p className="text-[11px] text-slate-400 leading-normal mt-1">
                Any school document or worksheet uploaded inside the core portal is immediately cataloged here below. Anyone logged on can view or download!
              </p>
            </div>

            {/* Local file search filter within sidebar */}
            <div className="relative shrink-0">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input
                id="search-public-files"
                type="text"
                placeholder="Search public documents..."
                value={fileSearchQuery}
                onChange={(e) => setFileSearchQuery(e.target.value)}
                className="w-full bg-black border border-sophisticated-border focus:border-sophisticated-accent text-slate-200 text-[11px] py-1.5 pl-8.5 pr-3 rounded-lg outline-none font-mono"
              />
            </div>

            {/* List container scrolled */}
            <div className="flex-grow overflow-y-auto space-y-2 pr-1.5 custom-scroll">
              <AnimatePresence mode="popLayout">
                {filteredFiles.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-10">
                    <FileText className="w-9 h-9 text-slate-700 stroke-1 mb-2 animate-pulse" />
                    <p className="text-[10px] text-slate-500 font-mono uppercase">Vault folder empty</p>
                  </div>
                ) : (
                  filteredFiles.map((doc) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      key={doc.id}
                      className="p-3 bg-[#0a0a0a] border border-[#161616] hover:border-sophisticated-border rounded-xl flex items-center justify-between gap-2 transition-all hover:bg-[#070707]"
                    >
                      <div className="min-w-0 flex items-center gap-2.5">
                        <div className="p-2 bg-[#121212] border border-[#222222] rounded-lg shrink-0">
                          <FileText className="w-4 h-4 text-emerald-400 shrink-0" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-semibold text-slate-200 block truncate" title={doc.name}>
                            {doc.name}
                          </span>
                          <span className="text-[9px] font-mono text-slate-500 block leading-none mt-1">
                            {doc.size} • {doc.uploadedAt}
                          </span>
                        </div>
                      </div>

                      {/* Download file hook */}
                      <a
                        id={`download-public-doc-${doc.id}`}
                        href={doc.dataUrl || "data:text/plain;charset=utf-8,Aalam School shared worksheet vault resource - Yathendhiran"}
                        download={doc.name}
                        className="p-1.5 bg-[#121212] border border-[#222] hover:border-sophisticated-accent text-slate-400 hover:text-sophisticated-accent transition-all rounded-lg shrink-0 flex items-center justify-center shadow"
                        title="Download Document"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </a>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Prompt footer */}
          <div className="pt-4 border-t border-sophisticated-border shrink-0 text-[10px] font-mono text-slate-500 flex items-center justify-between mt-3">
            <span>TOTAL: {documents.length} SHARED UTILS</span>
            <span className="flex items-center gap-1">
              <FileCheck className="w-3.5 h-3.5 text-sophisticated-accent" /> Active Ledger public
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
