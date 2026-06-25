"use client";
import React, { useState } from 'react';
import { 
  Users, UserCheck, Zap, Brain, 
  Search, Filter, ArrowUpRight, Activity 
} from 'lucide-react';

export default function IntelligenceClientPage({ identities, business }) {
  const [search, setSearch] = useState("");

  const filtered = identities.filter(id => 
    id.customer_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-[1400px] mx-auto p-6 lg:p-10 space-y-10 antialiased text-slate-600">
      
      {/* --- Page Header --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-[14px] font-semibold text-slate-900 tracking-tight uppercase">Customer Intelligence</h1>
          <p className="text-[10px] font-base text-slate-400 mt-1">IDENTITY_ENGINE: Processing behavioral metadata for {business.name}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={12} />
            <input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="SEARCH_IDENTITY..." 
              className="pl-9 pr-4 py-2 border border-slate-200 bg-white text-[10px] font-semibold outline-none focus:border-slate-400 w-64"
            />
          </div>
        </div>
      </div>

      {/* --- Intelligence Summary Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <IntelCard icon={<Brain size={14}/>} label="Cognitive Load" value="High" sub="88% Interaction Density" />
        <IntelCard icon={<UserCheck size={14}/>} label="Loyalty Index" value="4.8/5.0" sub="Top 12% Segment" />
        <IntelCard icon={<Zap size={14}/>} label="Conversion Velocity" value="124ms" sub="Avg Signal Latency" />
      </div>

      {/* --- Identity Ledger --- */}
      <div className="bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
           <div className="flex items-center gap-2">
             <Users size={14} className="text-slate-400" />
             <h3 className="text-[12px] font-semibold text-slate-900 uppercase">Identity Ledger</h3>
           </div>
           <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Live Metadata Stream</span>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              <th className="px-6 py-4 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Customer Identity</th>
              <th className="px-6 py-4 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Signal Volume</th>
              <th className="px-6 py-4 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Sentiment profile</th>
              <th className="px-6 py-4 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Primary Protocol</th>
              <th className="px-6 py-4 text-[10px] font-semibold text-slate-400 uppercase tracking-widest text-right">Last Sync</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((id, index) => (
              <tr key={index} className="hover:bg-slate-50 transition-colors group cursor-default">
                <td className="px-6 py-5">
                   <div className="flex flex-col">
                     <span className="text-[12px] font-semibold text-slate-900">{id.customer_name}</span>
                     <span className="text-[10px] font-base text-slate-400 font-mono tracking-tighter">UID_{id.customer_name.slice(0,3).toUpperCase()}_0{index}</span>
                   </div>
                </td>
                <td className="px-6 py-5">
                   <span className="text-[12px] font-semibold text-slate-700">{id.total_signals} Signals</span>
                </td>
                <td className="px-6 py-5">
                   <div className="flex items-center gap-2">
                     <div className="w-24 h-1.5 bg-slate-100 overflow-hidden">
                        <div 
                          className="h-full bg-emerald-500" 
                          style={{ width: `${(id.avg_sentiment / 5) * 100}%` }} 
                        />
                     </div>
                     <span className="text-[10px] font-bold text-slate-700">{Number(id.avg_sentiment).toFixed(1)}★</span>
                   </div>
                </td>
                <td className="px-6 py-5">
                   <span className="px-2 py-0.5 border border-slate-200 text-[9px] font-bold uppercase text-slate-500 tracking-wider">
                     {id.primary_protocol}
                   </span>
                </td>
                <td className="px-6 py-5 text-right">
                   <div className="flex flex-col">
                     <span className="text-[11px] font-semibold text-slate-700">
                        {new Date(id.last_seen).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                     </span>
                     <span className="text-[9px] font-base text-slate-300 uppercase tracking-tighter">
                        {new Date(id.last_seen).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                     </span>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* --- Bottom Intelligence Layer --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 p-8 text-white">
           <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
              <Activity size={16} className="text-blue-400" />
              <span className="text-[12px] font-semibold uppercase tracking-widest">Behavioral Sync Status</span>
           </div>
           <p className="text-[10px] font-base text-slate-400 leading-relaxed uppercase">
             Processing cluster is analyzing 42 unique customer identifiers. Identity resolution is currently at 94.2% across all physical edge nodes.
           </p>
        </div>
        <div className="bg-white border border-slate-200 p-8">
           <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
              <Filter size={16} className="text-slate-400" />
              <span className="text-[12px] font-semibold text-slate-900 uppercase tracking-widest">Intelligence Segments</span>
           </div>
           <div className="flex flex-wrap gap-3">
             <SegmentBadge label="VIP_HIGH_VOLUME" />
             <SegmentBadge label="FIRST_TIME_SCAN" />
             <SegmentBadge label="CRITICAL_SENTIMENT" />
             <SegmentBadge label="AI_DRAFT_USER" />
           </div>
        </div>
      </div>

    </div>
  );
}

function IntelCard({ icon, label, value, sub }) {
  return (
    <div className="bg-white border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 text-slate-300 mb-4">
        {icon}
        <span className="text-[10px] font-semibold uppercase tracking-widest">{label}</span>
      </div>
      <p className="text-[18px] font-semibold text-slate-900 leading-none">{value}</p>
      <p className="text-[10px] font-base text-slate-400 mt-2 uppercase tracking-tighter">{sub}</p>
    </div>
  );
}

function SegmentBadge({ label }) {
  return (
    <span className="px-3 py-1 border border-slate-200 text-[9px] font-bold uppercase text-slate-400 hover:border-slate-900 hover:text-slate-900 transition-colors cursor-default">
      {label}
    </span>
  );
}