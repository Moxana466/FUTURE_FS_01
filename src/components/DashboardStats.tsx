/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { CRMStats } from '../types';
import { 
  Users, 
  PhoneCall, 
  CheckCircle2, 
  DollarSign, 
  TrendingUp, 
  Clock 
} from 'lucide-react';

interface DashboardStatsProps {
  stats: CRMStats;
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  // Let's calculate percentage of full wheel
  const strokeDashoffset = 200 - (200 * stats.conversionRate) / 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
      {/* Total Leads */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-center justify-between"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Leads</p>
          <h4 className="text-3xl font-bold text-slate-800">{stats.totalLeads}</h4>
          <span className="text-[10px] text-slate-400 font-mono block">All incoming contact form logs</span>
        </div>
        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100/50">
          <Users className="w-6 h-6" />
        </div>
      </motion.div>

      {/* Contacted / In Progress */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-center justify-between"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Contacted / Active</p>
          <h4 className="text-3xl font-bold text-slate-800">{stats.contactedLeads}</h4>
          <span className="text-[10px] text-slate-400 font-mono block">Leads with replies/notes added</span>
        </div>
        <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100/50">
          <PhoneCall className="w-6 h-6" />
        </div>
      </motion.div>

      {/* Conversion Rate Ring */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-center justify-between"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Conversion Rate</p>
          <div className="flex items-baseline gap-1">
            <h4 className="text-3xl font-bold text-slate-800">{stats.conversionRate.toFixed(1)}%</h4>
            <span className="text-xs font-medium text-emerald-600 flex items-center">
              <TrendingUp className="w-3 h-3" /> {stats.convertedLeads} converted
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-mono block">Successful conversions ratio</span>
        </div>
        <div className="relative w-12 h-12 flex items-center justify-center">
          {/* Circular SVG Progress */}
          <svg className="w-12 h-12 transform -rotate-90">
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="#f1f5f9"
              strokeWidth="4"
              fill="transparent"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="#10b981"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray="125.6"
              strokeDashoffset={125.6 - (125.6 * stats.conversionRate) / 100}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute text-[10px] font-bold text-emerald-600">
            {stats.convertedLeads}
          </div>
        </div>
      </motion.div>

      {/* Total Converted Revenue/Budget */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm flex items-center justify-between"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Converted Value</p>
          <h4 className="text-3xl font-bold text-slate-800">
            ${stats.totalBudgetConverted.toLocaleString()}
          </h4>
          <span className="text-[10px] text-slate-400 font-mono block">Total client value captured</span>
        </div>
        <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100/50">
          <DollarSign className="w-6 h-6" />
        </div>
      </motion.div>
    </div>
  );
}
