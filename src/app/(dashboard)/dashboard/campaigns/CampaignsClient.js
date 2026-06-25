"use client";

import React from "react";
import { 
  Send, Sparkles, Calendar, Zap, 
  MessageSquare, Users, ArrowLeft, Plus 
} from "lucide-react";
import Link from "next/link";

export default function CampaignsClient({ business }) {
  return (
    <div className="p-6 space-y-8 font-['Poppins',sans-serif] bg-[#f8fafc] min-h-screen">
      
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Link href="/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-slate-600 text-[12px] font-bold uppercase tracking-widest mb-2 transition-colors">
            <ArrowLeft size={14} /> Back to Command
          </Link>
          <h1 className="text-[24px] font-black text-slate-900 uppercase tracking-tight">Campaign Architecture</h1>
          <p className="text-[12px] text-slate-500 font-medium">Deploy AI outreach to your captured customer base.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-md text-[12px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 hover:brightness-110 transition-all">
          <Plus size={16} /> Create New Campaign
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: Active Sequences */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Smart Outreach Card */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-emerald-500" />
                <span className="text-[14px] font-black text-slate-700 uppercase tracking-widest">Seasonal Outreach</span>
              </div>
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 text-[9px] font-black rounded uppercase">AI Managed</span>
            </div>
            <div className="p-0">
               <CampaignItem title="Republic Day Greeting" date="Jan 26, 2026" status="Drafting" reach="All Assets" />
               <CampaignItem title="Valentine's Flash Sale" date="Feb 14, 2026" status="Queued" reach="Repeat Only" />
               <CampaignItem title="Maha Shivratri Node" date="Feb 26, 2026" status="Scheduled" reach="All Assets" />
            </div>
          </div>

          {/* Quick Offer Generator */}
          <div className="bg-slate-900 rounded-xl p-8 text-white relative overflow-hidden">
            <Zap size={120} className="absolute -right-8 -bottom-8 text-emerald-500 opacity-10 rotate-12" />
            <div className="relative z-10 max-w-md">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={20} className="text-emerald-400" />
                <span className="text-[12px] font-bold text-emerald-400 uppercase tracking-[0.2em]">AI Flash Generator</span>
              </div>
              <h2 className="text-[20px] font-black mb-2 uppercase">Boost Slow Hours</h2>
              <p className="text-[12px] text-slate-400 leading-relaxed mb-6">AI will draft a WhatsApp-safe promotional message for your customers visiting on Sundays or slow afternoons.</p>
              <div className="flex gap-2">
                <input placeholder="e.g. 10% Off Today" className="flex-1 bg-white/10 border border-white/10 px-4 py-2 text-[12px] rounded-md outline-none focus:border-emerald-500" />
                <button className="px-6 py-2 bg-white text-slate-900 text-[11px] font-black uppercase tracking-widest rounded-md hover:bg-emerald-400 transition-all">Generate</button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Base Stats */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Users size={18} className="text-emerald-500" />
              <h3 className="text-[14px] font-black text-slate-900 uppercase tracking-widest">Targetable Base</h3>
            </div>
            <div className="space-y-4">
               <StatRow label="Verified Mobile Numbers" value="124" />
               <StatRow label="Opt-in Rate" value="92%" />
               <StatRow label="Estimated Reach" value="~118" />
            </div>
            <Link href="/dashboard/customers" className="block w-full text-center mt-6 py-3 border border-slate-100 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:bg-slate-50 transition-colors rounded-md">
               View Asset Database
            </Link>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl">
             <div className="flex items-center gap-2 mb-2 text-emerald-600">
               <MessageSquare size={16} />
               <span className="text-[12px] font-black uppercase tracking-widest">Outreach Tip</span>
             </div>
             <p className="text-[11px] text-emerald-700 font-medium leading-relaxed uppercase tracking-tighter">
               Campaigns sent between 11:00 AM and 1:00 PM see a 40% higher conversion rate in the {business?.category || 'Retail'} sector.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CampaignItem({ title, date, status, reach }) {
  return (
    <div className="flex items-center justify-between p-5 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
      <div className="flex items-start gap-4">
        <div className="mt-1 w-2 h-2 rounded-full bg-slate-200" />
        <div>
          <p className="text-[13px] font-bold text-slate-800 uppercase tracking-tight">{title}</p>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{date} // {reach}</p>
        </div>
      </div>
      <span className="text-[9px] font-black text-slate-400 border border-slate-200 px-2 py-1 rounded uppercase tracking-widest">
        {status}
      </span>
    </div>
  )
}

function StatRow({ label, value }) {
  return (
    <div className="flex justify-between items-center border-b border-slate-50 pb-3 last:border-0 last:pb-0">
      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">{label}</span>
      <span className="text-[14px] font-black text-slate-900">{value}</span>
    </div>
  )
}