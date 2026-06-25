"use client";

import React from "react";
import { 
  ArrowLeft, Gift, Sparkles, ShieldCheck, 
  Clock, CheckCircle2, AlertCircle, ChevronRight,
  CalendarDays, Settings
} from "lucide-react";
import Link from "next/link";

export default function AutoGreetingsClient({ business }) {
  return (
    <div className="p-6 space-y-8 font-['Poppins',sans-serif] bg-[#f8fafc] min-h-screen">
      
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Link href="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-slate-600 text-[12px] font-bold uppercase tracking-widest mb-2 transition-colors">
            <ArrowLeft size={14} /> Back to Command
          </Link>
          <h1 className="text-[24px] font-black text-slate-900 uppercase tracking-tight">Auto-Outreach Engine</h1>
          <p className="text-[12px] text-slate-500 font-medium">Configure automated triggers for festivals and business continuity.</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-lg">
           <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
           <span className="text-[11px] font-black text-emerald-600 uppercase tracking-widest">Engine Optimized</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column: Automation Toggles */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Festival Automation Card */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="p-6 flex items-center justify-between border-b border-slate-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-pink-50 text-pink-500 rounded-lg">
                  <Gift size={20} />
                </div>
                <div>
                  <h3 className="text-[15px] font-black text-slate-900 uppercase tracking-widest">Festival Greetings</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Auto-dispatch seasonal wishes to your base.</p>
                </div>
              </div>
              <Toggle active={business?.enableFestivalGreetings} />
            </div>
            
            <div className="p-0">
               <GreetingRow event="Maha Shivratri" date="Feb 26, 2026" status="AI Preparing" />
               <GreetingRow event="Holi Festival" date="March 14, 2026" status="Queued" />
               <GreetingRow event="Gudi Padwa" date="March 30, 2026" status="Standby" />
            </div>
          </div>

          {/* Dry Spell Protection */}
          <div className="bg-slate-900 rounded-xl p-6 text-white relative overflow-hidden">
            <ShieldCheck size={140} className="absolute -right-10 -bottom-10 text-emerald-500 opacity-5 rotate-12" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                    <Sparkles size={20} />
                  </div>
                  <h3 className="text-[15px] font-black uppercase tracking-[0.2em]">Dry Spell Protection</h3>
                </div>
                <Toggle active={business?.enableDrySpellProtection} isDark />
              </div>
              <p className="text-[12px] text-slate-400 leading-relaxed mb-6 max-w-lg">
                If no reviews are detected for 72 hours, the AI will automatically reach out to your most loyal customers to bridge the gap and maintain your Google ranking velocity.
              </p>
              <div className="flex items-center gap-6 border-t border-white/5 pt-6">
                 <div className="flex flex-col">
                    <span className="text-emerald-400 text-[18px] font-black">72 Hours</span>
                    <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Trigger Gap</span>
                 </div>
                 <div className="h-8 w-px bg-white/10" />
                 <div className="flex flex-col">
                    <span className="text-white text-[18px] font-black">Top 20%</span>
                    <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">Target segment</span>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Config & Meta */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
             <div className="flex items-center gap-2 mb-6">
               <Settings size={18} className="text-slate-400" />
               <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-widest">Outreach Rules</h3>
             </div>
             <div className="space-y-5">
                <RuleBox label="Daily Limit" value="15 Messages" sub="To prevent spam flags" />
                <RuleBox label="AI Language" value={business?.aiLanguage || "English"} sub="Matching your profile" />
                <RuleBox label="Cool-down" value="30 Days" sub="Per unique customer" />
             </div>
          </div>

          <div className="bg-amber-50 border border-amber-100 p-6 rounded-xl">
             <div className="flex items-center gap-2 mb-2 text-amber-600">
               <AlertCircle size={16} />
               <span className="text-[12px] font-black uppercase tracking-widest">Smart Buffer</span>
             </div>
             <p className="text-[11px] text-amber-700 font-medium leading-relaxed uppercase tracking-tighter">
               System only sends greetings between 10:30 AM and 8:30 PM to ensure high open rates and professional delivery.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function GreetingRow({ event, date, status }) {
  return (
    <div className="flex items-center justify-between p-5 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors group">
      <div className="flex items-center gap-4">
        <CalendarDays size={16} className="text-slate-300 group-hover:text-pink-400 transition-colors" />
        <div>
          <p className="text-[13px] font-bold text-slate-800 uppercase tracking-tight">{event}</p>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{date}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-[9px] font-black text-slate-400 border border-slate-100 px-2 py-1 rounded-md uppercase">
          {status}
        </span>
        <ChevronRight size={14} className="text-slate-300" />
      </div>
    </div>
  )
}

function RuleBox({ label, value, sub }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-[14px] font-black text-slate-900">{value}</p>
      <p className="text-[9px] text-slate-400 uppercase font-medium">{sub}</p>
    </div>
  )
}

function Toggle({ active, isDark = false }) {
  return (
    <div className={`w-10 h-5 rounded-full relative transition-colors cursor-pointer ${active ? 'bg-emerald-500' : isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
      <div className={`absolute top-1 w-3 h-3 rounded-full transition-all ${active ? 'right-1 bg-white' : 'left-1 bg-slate-400'}`} />
    </div>
  )
}