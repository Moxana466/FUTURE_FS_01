/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LeadNote {
  id: string;
  content: string;
  createdAt: string;
}

export interface LeadAIAnalysis {
  score: number; // 1-100 conversion probability
  summary: string; // One sentence executive summary
  sentiment: 'positive' | 'neutral' | 'negative';
  keyRequirements: string[];
  recommendedNextStep: string;
  emailDraft: string; // Tailored follow-up draft based on budget and message
}

export type LeadStatus = 'new' | 'contacted' | 'converted' | 'lost';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  source: string;
  message: string;
  budget: string;
  status: LeadStatus;
  notes: LeadNote[];
  createdAt: string;
  updatedAt: string;
  aiAnalysis?: LeadAIAnalysis | null;
}

export interface CRMStats {
  totalLeads: number;
  newLeads: number;
  contactedLeads: number;
  convertedLeads: number;
  conversionRate: number;
  totalBudgetConverted: number;
}
