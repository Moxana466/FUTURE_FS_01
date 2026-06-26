/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LandingForm from './components/LandingForm';
import AdminLogin from './components/AdminLogin';
import DashboardStats from './components/DashboardStats';
import LeadDetail from './components/LeadDetail';
import { Lead, LeadStatus, CRMStats } from './types';
import { 
  Building, 
  Search, 
  Filter, 
  Lock, 
  Unlock, 
  Globe, 
  Terminal, 
  RefreshCw, 
  LayoutDashboard, 
  ChevronRight, 
  Calendar, 
  Sparkles,
  DollarSign,
  Briefcase,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function App() {
  // Navigation & Auth state
  const [activeTab, setActiveTab] = useState<'landing' | 'admin'>('landing');
  const [token, setToken] = useState<string | null>(localStorage.getItem('crm_admin_token'));
  
  // Leads data
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  
  // Loading & Filter states
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [budgetFilter, setBudgetFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'budget-high' | 'budget-low'>('newest');

  // Trigger leads fetch when token changes or when tab switches to admin
  useEffect(() => {
    if (activeTab === 'admin' && token) {
      fetchLeads();
    }
  }, [activeTab, token]);

  const fetchLeads = async (isSilent = false) => {
    if (!token) return;
    if (!isSilent) setLoading(true);
    else setRefreshing(true);

    try {
      const response = await fetch('/api/leads', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.status === 401) {
        // Token expired or invalid
        handleLogout();
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to retrieve leads.');
      }

      const data = await response.json();
      setLeads(data);

      // Keep selected lead data synced if open
      if (selectedLead) {
        const updated = data.find((l: Lead) => l.id === selectedLead.id);
        if (updated) setSelectedLead(updated);
      }
    } catch (err) {
      console.error('Error fetching leads:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleLoginSuccess = (newToken: string) => {
    localStorage.setItem('crm_admin_token', newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('crm_admin_token');
    setToken(null);
    setSelectedLead(null);
    setLeads([]);
  };

  // Lead Operations
  const handleUpdateStatus = async (id: string, newStatus: LeadStatus) => {
    if (!token) return;
    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) throw new Error('Failed to update status.');

      const updatedLead = await response.json();
      
      // Update in local state
      setLeads(prev => prev.map(l => l.id === id ? updatedLead : l));
      if (selectedLead?.id === id) {
        setSelectedLead(updatedLead);
      }
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Error updating status. Please try again.');
    }
  };

  const handleAddNote = async (id: string, noteContent: string) => {
    if (!token) return;
    
    // Find the lead to get existing notes
    const currentLead = leads.find(l => l.id === id);
    if (!currentLead) return;

    const newNoteObj = {
      id: Math.random().toString(36).substring(2, 9),
      content: noteContent.trim(),
      createdAt: new Date().toISOString()
    };

    const updatedNotes = [...currentLead.notes, newNoteObj];

    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ notes: updatedNotes })
      });

      if (!response.ok) throw new Error('Failed to record follow-up note.');

      const updatedLead = await response.json();
      
      setLeads(prev => prev.map(l => l.id === id ? updatedLead : l));
      if (selectedLead?.id === id) {
        setSelectedLead(updatedLead);
      }
    } catch (err) {
      console.error('Error adding note:', err);
      alert('Error saving note. Please try again.');
    }
  };

  const handleRunAIAnalysis = async (id: string) => {
    if (!token) return;
    try {
      const response = await fetch(`/api/leads/${id}/ai-analyze`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Gemini analysis failed.');
      }

      const updatedLead = await response.json();
      
      setLeads(prev => prev.map(l => l.id === id ? updatedLead : l));
      if (selectedLead?.id === id) {
        setSelectedLead(updatedLead);
      }
    } catch (err: any) {
      console.error('Error running AI analysis:', err);
      alert('AI Analysis Error: ' + err.message);
    }
  };

  // Helper: map budget text to approximate numeric value for analytics calculations
  const getBudgetWeight = (budgetText: string): number => {
    switch (budgetText) {
      case 'Under $5,000':
        return 2500;
      case '$5,000 - $10,000':
        return 7500;
      case '$10,000 - $25,000':
        return 17500;
      case '$25,000 - $50,000':
        return 37500;
      case '$50,000+':
        return 75000;
      default:
        return 0;
    }
  };

  // Compute CRM Stats
  const stats: CRMStats = React.useMemo(() => {
    const total = leads.length;
    const isNew = leads.filter(l => l.status === 'new').length;
    const contacted = leads.filter(l => l.status === 'contacted').length;
    const converted = leads.filter(l => l.status === 'converted').length;
    const conversionRate = total ? (converted / total) * 100 : 0;
    
    const convertedBudgetsSum = leads
      .filter(l => l.status === 'converted')
      .reduce((sum, l) => sum + getBudgetWeight(l.budget), 0);

    return {
      totalLeads: total,
      newLeads: isNew,
      contactedLeads: contacted,
      convertedLeads: converted,
      conversionRate,
      totalBudgetConverted: convertedBudgetsSum
    };
  }, [leads]);

  // Filter & Sort Logic
  const filteredLeads = React.useMemo(() => {
    return leads
      .filter((lead) => {
        const matchesQuery = 
          lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          lead.message.toLowerCase().includes(searchQuery.toLowerCase());
          
        const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
        const matchesBudget = budgetFilter === 'all' || lead.budget === budgetFilter;

        return matchesQuery && matchesStatus && matchesBudget;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        } else if (sortBy === 'oldest') {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        } else if (sortBy === 'budget-high') {
          return getBudgetWeight(b.budget) - getBudgetWeight(a.budget);
        } else if (sortBy === 'budget-low') {
          return getBudgetWeight(a.budget) - getBudgetWeight(b.budget);
        }
        return 0;
      });
  }, [leads, searchQuery, statusFilter, budgetFilter, sortBy]);

  const getStatusRowBorder = (status: string) => {
    switch (status) {
      case 'new': return 'border-l-4 border-l-blue-500';
      case 'contacted': return 'border-l-4 border-l-amber-500';
      case 'converted': return 'border-l-4 border-l-emerald-500';
      case 'lost': return 'border-l-4 border-l-rose-400';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Dynamic Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center border border-slate-800 shadow-md">
            <Briefcase className="w-5.5 h-5.5 text-teal-400" />
          </div>
          <div>
            <span className="text-xs font-semibold text-teal-600 uppercase tracking-widest font-mono">Creative Studio</span>
            <h1 className="text-lg font-bold text-slate-800 leading-tight">Aetheric CRM</h1>
          </div>
        </div>

        {/* Dynamic Mode Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => {
              setActiveTab('landing');
              setSelectedLead(null);
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'landing'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Globe className="w-3.5 h-3.5" /> Client Contact Form
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'admin'
                ? 'bg-white text-slate-800 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" /> Secure CRM Dashboard
          </button>
        </div>

        {/* Security indicators */}
        <div className="hidden md:flex items-center gap-2">
          {token ? (
            <div className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg text-xs font-medium">
              <Unlock className="w-3.5 h-3.5" />
              <span>Admin Session Active</span>
              <button 
                onClick={handleLogout}
                className="text-[10px] text-emerald-800 underline ml-2 hover:text-emerald-950 font-bold"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200 text-slate-500 px-3 py-1.5 rounded-lg text-xs font-medium">
              <Lock className="w-3.5 h-3.5" />
              <span>Restricted Secure Access</span>
            </div>
          )}
        </div>
      </header>

      {/* Main viewport Container */}
      <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'landing' ? (
            /* Tab 1: LANDING CONTACT PAGE DEMO */
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 py-6"
            >
              <div className="text-center max-w-lg mx-auto space-y-2 mb-6">
                <span className="text-[11px] font-bold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Live Simulation
                </span>
                <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Website Contact Form</h2>
                <p className="text-sm text-slate-500">
                  Fill out this demo client intake form. Submissions instantly propagate into the secure CRM database for processing and Gemini AI analysis!
                </p>
              </div>

              <LandingForm onSubmitSuccess={() => {
                // If logged in, silent fetch new leads to update background metrics
                if (token) fetchLeads(true);
              }} />
            </motion.div>
          ) : (
            /* Tab 2: SECURE ADMIN CRM DASHBOARD PANEL */
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="h-full flex flex-col space-y-6"
            >
              {!token ? (
                /* Admin Passcode Gate */
                <div className="py-12">
                  <AdminLogin onLoginSuccess={handleLoginSuccess} />
                </div>
              ) : (
                /* Authenticated CRM interface */
                <div className="space-y-6">
                  {/* Top Analytics Metrics Dashboard */}
                  <DashboardStats stats={stats} />

                  {/* CRM Management Block */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* LEADS LIST PANEL (8 columns if no lead selected, 7 if selected) */}
                    <div className={`${selectedLead ? 'lg:col-span-6 xl:col-span-7' : 'lg:col-span-12'} bg-white border border-slate-100 rounded-xl shadow-sm overflow-hidden flex flex-col`}>
                      
                      {/* Controls Header */}
                      <div className="p-5 border-b border-slate-150 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-50/50">
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-slate-800 text-sm">Inquiry Submissions</h3>
                          <span className="text-xs bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-full">
                            {filteredLeads.length} leads found
                          </span>
                          {refreshing && <span className="text-[10px] text-slate-400 animate-pulse">Syncing...</span>}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => fetchLeads(true)}
                            disabled={refreshing}
                            className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-all"
                            title="Refresh Leads Database"
                          >
                            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                          </button>
                        </div>
                      </div>

                      {/* Filter Controls Row */}
                      <div className="p-4 border-b border-slate-100 grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white">
                        {/* Search Input */}
                        <div className="relative sm:col-span-1.5">
                          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search client names, notes..."
                            className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                        </div>

                        {/* Status Filter */}
                        <div className="relative">
                          <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg bg-white appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          >
                            <option value="all">All Statuses</option>
                            <option value="new">Status: New</option>
                            <option value="contacted">Status: Contacted</option>
                            <option value="converted">Status: Converted</option>
                            <option value="lost">Status: Lost</option>
                          </select>
                        </div>

                        {/* Budget Filter */}
                        <div className="relative">
                          <select
                            value={budgetFilter}
                            onChange={(e) => setBudgetFilter(e.target.value)}
                            className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg bg-white appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          >
                            <option value="all">All Budgets</option>
                            <option value="Under $5,000">Under $5,000</option>
                            <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                            <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                            <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                            <option value="$50,000+">$50,000+</option>
                          </select>
                        </div>

                        {/* Sorting Selection */}
                        <div className="relative">
                          <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as any)}
                            className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg bg-white appearance-none focus:outline-none focus:ring-1 focus:ring-indigo-500"
                          >
                            <option value="newest">Sort: Newest First</option>
                            <option value="oldest">Sort: Oldest First</option>
                            <option value="budget-high">Sort: Budget (High)</option>
                            <option value="budget-low">Sort: Budget (Low)</option>
                          </select>
                        </div>
                      </div>

                      {/* Leads Data Table */}
                      <div className="overflow-x-auto">
                        {loading ? (
                          <div className="py-16 text-center space-y-2">
                            <div className="inline-block w-8 h-8 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                            <p className="text-xs text-slate-500 font-medium">Syncing database with Firestore...</p>
                          </div>
                        ) : filteredLeads.length === 0 ? (
                          <div className="py-16 text-center space-y-2">
                            <span className="text-slate-300 font-mono text-3xl block">∅</span>
                            <p className="text-xs text-slate-500 font-semibold">No Client Leads Found</p>
                            <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                              No submissions match your active filter combinations, or the collection is currently empty.
                            </p>
                          </div>
                        ) : (
                          <div className="divide-y divide-slate-100">
                            {filteredLeads.map((lead: Lead) => {
                              const isSelected = selectedLead?.id === lead.id;
                              return (
                                <div
                                  key={lead.id}
                                  onClick={() => setSelectedLead(lead)}
                                  className={`p-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/75 transition-all ${
                                    isSelected ? 'bg-indigo-55/5 hover:bg-indigo-55/10' : ''
                                  } ${getStatusRowBorder(lead.status)}`}
                                >
                                  {/* Left: Metadata */}
                                  <div className="flex-1 min-w-0 space-y-1">
                                    <div className="flex items-center gap-2">
                                      <h4 className="text-xs font-bold text-slate-800 truncate">{lead.name}</h4>
                                      {lead.aiAnalysis && (
                                        <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-wide flex items-center gap-0.5 shadow-sm shrink-0">
                                          <Sparkles className="w-2 h-2 text-indigo-600" /> Score {lead.aiAnalysis.score}
                                        </span>
                                      )}
                                    </div>
                                    
                                    <div className="flex items-center gap-2 text-[10px] text-slate-500">
                                      <span className="truncate max-w-[120px] font-semibold">{lead.company}</span>
                                      <span>•</span>
                                      <span className="font-medium text-slate-600">{lead.budget}</span>
                                    </div>

                                    {/* Small preview of message */}
                                    <p className="text-[10px] text-slate-400 truncate max-w-sm">
                                      {lead.message}
                                    </p>
                                  </div>

                                  {/* Right: Badges & Trigger */}
                                  <div className="flex items-center gap-3 shrink-0">
                                    <div className="text-right space-y-1 hidden sm:block">
                                      <span className={`inline-block text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${
                                        lead.status === 'new'
                                          ? 'bg-blue-50 text-blue-700 border-blue-100'
                                          : lead.status === 'contacted'
                                          ? 'bg-amber-50 text-amber-700 border-amber-100'
                                          : lead.status === 'converted'
                                          ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                          : 'bg-rose-50 text-rose-700 border-rose-200'
                                      }`}>
                                        {lead.status.toUpperCase()}
                                      </span>
                                      <p className="text-[9px] text-slate-400 font-mono flex items-center gap-1 justify-end">
                                        <Calendar className="w-2.5 h-2.5" />
                                        {new Date(lead.createdAt).toLocaleDateString()}
                                      </p>
                                    </div>
                                    <ChevronRight className={`w-4 h-4 text-slate-350 transition-transform ${isSelected ? 'translate-x-1 text-indigo-500' : ''}`} />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* LEAD DETAILED SLIDE-OUT / VIEW (4 columns if selected) */}
                    <AnimatePresence>
                      {selectedLead && (
                        <div className="lg:col-span-6 xl:col-span-5 bg-white border border-slate-100 rounded-xl overflow-hidden shadow-lg h-[calc(100vh-12rem)] min-h-[500px]">
                          <LeadDetail
                            lead={selectedLead}
                            onClose={() => setSelectedLead(null)}
                            onUpdateStatus={handleUpdateStatus}
                            onAddNote={handleAddNote}
                            onRunAIAnalysis={handleRunAIAnalysis}
                            token={token}
                          />
                        </div>
                      )}
                    </AnimatePresence>
                    
                    {/* Empty detailed panel placeholder when nothing selected */}
                    {!selectedLead && (
                      <div className="hidden lg:flex lg:col-span-12 bg-white border border-slate-100 border-dashed rounded-xl p-12 flex-col items-center justify-center text-center space-y-4">
                        <div className="w-14 h-14 rounded-full bg-slate-50 border border-slate-150 flex items-center justify-center text-slate-400">
                          <Layers className="w-7 h-7" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-800">No Lead Selected</h4>
                          <p className="text-xs text-slate-400 max-w-sm">
                            Select an incoming inquiry from the submission panel on the left to review operational parameters, view timeline follow-ups, and run Gemini AI conversion analysis.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Humble professional Footer */}
      <footer className="bg-white border-t border-slate-100 px-6 py-4 text-center mt-auto">
        <p className="text-[11px] text-slate-400">
          Aetheric Client Lead Management CRM • Secure Admin System • Powered by Google Gemini AI & Firestore
        </p>
      </footer>
    </div>
  );
}
