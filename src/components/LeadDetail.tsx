/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lead, LeadStatus, LeadNote } from '../types';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  Building, 
  DollarSign, 
  Compass, 
  Calendar, 
  Sparkles, 
  Copy, 
  Check, 
  Plus, 
  Send, 
  Activity, 
  TrendingUp, 
  AlertCircle,
  FileText
} from 'lucide-react';

interface LeadDetailProps {
  lead: Lead;
  onClose: () => void;
  onUpdateStatus: (id: string, newStatus: LeadStatus) => Promise<void>;
  onAddNote: (id: string, noteContent: string) => Promise<void>;
  onRunAIAnalysis: (id: string) => Promise<void>;
  token: string;
}

export default function LeadDetail({ 
  lead, 
  onClose, 
  onUpdateStatus, 
  onAddNote, 
  onRunAIAnalysis,
  token 
}: LeadDetailProps) {
  const [newNote, setNewNote] = useState('');
  const [submittingNote, setSubmittingNote] = useState(false);
  const [runningAI, setRunningAI] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);

  const handleStatusChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatusLoading(true);
    try {
      await onUpdateStatus(lead.id, e.target.value as LeadStatus);
    } finally {
      setStatusLoading(false);
    }
  };

  const handleAddNoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setSubmittingNote(true);
    try {
      await onAddNote(lead.id, newNote);
      setNewNote('');
    } finally {
      setSubmittingNote(false);
    }
  };

  const triggerAIAnalysis = async () => {
    setRunningAI(true);
    try {
      await onRunAIAnalysis(lead.id);
    } finally {
      setRunningAI(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusBadge = (status: LeadStatus) => {
    switch (status) {
      case 'new':
        return <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-blue-100">New</span>;
      case 'contacted':
        return <span className="bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-amber-100">Contacted</span>;
      case 'converted':
        return <span className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-emerald-100">Converted</span>;
      case 'lost':
        return <span className="bg-rose-50 text-rose-700 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-rose-100 font-mono">Lost</span>;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className="bg-white border-l border-slate-100 h-full flex flex-col shadow-2xl relative"
    >
      {/* Detail Header */}
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-150 flex items-center justify-center text-slate-700 border border-slate-200 text-sm font-semibold">
            {lead.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-800">{lead.name}</h4>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-slate-400">{lead.company}</span>
              <span className="text-slate-300 text-xs">•</span>
              <span className="text-[10px] text-slate-400 font-mono">Source: {lead.source}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-50 rounded-full transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Core Parameters Grid */}
        <div className="bg-slate-50/50 border border-slate-100 rounded-xl p-4 space-y-3.5">
          <div className="flex justify-between items-center pb-2.5 border-b border-slate-200/50">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
              <Activity className="w-3.5 h-3.5" /> Core Parameters
            </span>
            <div className="flex items-center gap-2">
              {statusLoading && <span className="text-[10px] text-slate-400 animate-pulse">Saving...</span>}
              <select
                value={lead.status}
                onChange={handleStatusChange}
                disabled={statusLoading}
                className="text-xs bg-white border border-slate-200/80 rounded px-2.5 py-1 font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                <option value="new">Mark as New</option>
                <option value="contacted">Mark as Contacted</option>
                <option value="converted">Mark as Converted</option>
                <option value="lost">Mark as Lost</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-2 text-slate-600">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="truncate">
                <p className="text-[9px] text-slate-400 uppercase tracking-wider">Email</p>
                <a href={`mailto:${lead.email}`} className="font-semibold text-slate-700 hover:underline">{lead.email}</a>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Phone className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <p className="text-[9px] text-slate-400 uppercase tracking-wider">Phone</p>
                <span className="font-semibold text-slate-700">{lead.phone || "Not provided"}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <DollarSign className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <p className="text-[9px] text-slate-400 uppercase tracking-wider">Project Budget</p>
                <span className="font-semibold text-slate-700">{lead.budget}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
              <div>
                <p className="text-[9px] text-slate-400 uppercase tracking-wider">Submitted</p>
                <span className="font-semibold text-slate-700 font-mono">
                  {new Date(lead.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lead Original Inquiry Message */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" /> Customer Message
          </label>
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-sm text-slate-700 leading-relaxed italic relative">
            "{lead.message}"
          </div>
        </div>

        {/* Gemini AI Analyst Section */}
        <div className="border border-indigo-100 rounded-xl overflow-hidden shadow-sm">
          <div className="bg-gradient-to-r from-indigo-55/40 to-violet-55/20 px-4 py-3 border-b border-indigo-100 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-indigo-700">
              <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" />
              <h5 className="text-xs font-bold uppercase tracking-wider">Gemini AI Lead Analyst</h5>
            </div>
            {!lead.aiAnalysis && (
              <button
                onClick={triggerAIAnalysis}
                disabled={runningAI}
                className="text-[11px] bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1 rounded font-medium transition-all flex items-center gap-1 disabled:bg-slate-400"
              >
                {runningAI ? 'Analyzing...' : 'Run Analysis'}
              </button>
            )}
          </div>

          <div className="p-4 bg-white space-y-4">
            <AnimatePresence mode="wait">
              {runningAI ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-6 flex flex-col items-center justify-center space-y-3"
                >
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-4 border-indigo-100 animate-ping"></div>
                    <div className="absolute inset-2 rounded-full border-4 border-t-indigo-600 border-indigo-200 animate-spin"></div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-semibold text-indigo-900">Evaluating client intent...</p>
                    <p className="text-[10px] text-slate-400 mt-1">Analyzing message sentiment & score</p>
                  </div>
                </motion.div>
              ) : lead.aiAnalysis ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {/* Score & Sentiment */}
                  <div className="flex items-center justify-between bg-indigo-50/50 p-3 rounded-lg border border-indigo-100/50">
                    <div className="flex items-center gap-2">
                      {/* Score circle */}
                      <div className="w-11 h-11 rounded-full bg-indigo-600 flex flex-col items-center justify-center text-white shrink-0 shadow-sm">
                        <span className="text-xs font-extrabold leading-none">{lead.aiAnalysis.score}</span>
                        <span className="text-[7px] opacity-85 uppercase font-semibold">Score</span>
                      </div>
                      <div>
                        <h6 className="text-xs font-bold text-indigo-950">High Quality Lead</h6>
                        <p className="text-[10px] text-slate-500">Predicted conversion probability</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        lead.aiAnalysis.sentiment === 'positive' 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : lead.aiAnalysis.sentiment === 'negative'
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}>
                        Sentiment: {lead.aiAnalysis.sentiment}
                      </span>
                      <p className="text-[9px] text-slate-400 mt-1">Language tone</p>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Inquiry Summary</span>
                    <p className="text-xs text-slate-700 font-medium leading-relaxed">
                      {lead.aiAnalysis.summary}
                    </p>
                  </div>

                  {/* Requirements Tags */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Key Requirements</span>
                    <div className="flex flex-wrap gap-1.5">
                      {lead.aiAnalysis.keyRequirements.map((req, i) => (
                        <span key={i} className="text-[10px] bg-indigo-55/10 text-indigo-700 px-2.5 py-0.5 rounded-full border border-indigo-100/30 font-medium">
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Action */}
                  <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 space-y-1">
                    <div className="flex items-center gap-1.5 text-amber-800 text-[10px] font-bold uppercase tracking-wider">
                      <TrendingUp className="w-3.5 h-3.5" /> Recommended Sales Tactic
                    </div>
                    <p className="text-xs text-slate-700">
                      {lead.aiAnalysis.recommendedNextStep}
                    </p>
                  </div>

                  {/* Personalized Email Draft block */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Suggested Email Response</span>
                      <button
                        onClick={() => copyToClipboard(lead.aiAnalysis!.emailDraft)}
                        className="text-[10px] text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 hover:bg-slate-100 px-2 py-0.5 rounded transition-all"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy Draft
                          </>
                        )}
                      </button>
                    </div>
                    <div className="bg-slate-900 text-slate-200 text-xs rounded-lg p-4 font-mono max-h-52 overflow-y-auto whitespace-pre-wrap leading-relaxed border border-slate-800 shadow-inner scrollbar-thin">
                      {lead.aiAnalysis.emailDraft}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-4 text-center space-y-2"
                >
                  <Sparkles className="w-8 h-8 text-indigo-300 mx-auto" />
                  <p className="text-xs text-slate-500 font-medium">No analysis generated for this lead yet.</p>
                  <p className="text-[10px] text-slate-400 max-w-xs mx-auto">
                    Let Gemini read the customer's message to score intent, extract core requirements, and write an email draft!
                  </p>
                  <button
                    onClick={triggerAIAnalysis}
                    className="mt-2 text-xs bg-indigo-65/10 hover:bg-indigo-65/20 text-indigo-700 px-4 py-1.5 rounded-full font-semibold border border-indigo-200/50 transition-all flex items-center gap-1 mx-auto"
                  >
                    Analyze Inquiry Now <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Follow-up Notes Section */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Follow-Up Notes History</span>
            <span className="text-[10px] text-slate-400 font-mono">{lead.notes.length} notes recorded</span>
          </div>

          {/* Add note input */}
          <form id="add-note-form" onSubmit={handleAddNoteSubmit} className="flex gap-2">
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Record phone follow-up details, client comments..."
              className="flex-1 text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
            />
            <button
              type="submit"
              disabled={submittingNote || !newNote.trim()}
              className="px-3 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-medium flex items-center gap-1 disabled:bg-slate-200 transition-all shrink-0"
            >
              {submittingNote ? 'Saving...' : <><Plus className="w-3.5 h-3.5" /> Note</>}
            </button>
          </form>

          {/* Notes list */}
          <div className="space-y-2.5">
            {lead.notes.length === 0 ? (
              <p className="text-xs text-slate-400 italic text-center py-4 bg-slate-50 border border-slate-100 rounded-lg">
                No activity logs. Add a note to document progress.
              </p>
            ) : (
              lead.notes.map((note: LeadNote) => (
                <div key={note.id} className="bg-slate-50/50 border border-slate-100 rounded-lg p-3 space-y-1.5">
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {note.content}
                  </p>
                  <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-mono">
                    <span>By CRM Admin</span>
                    <span>•</span>
                    <span>{new Date(note.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
