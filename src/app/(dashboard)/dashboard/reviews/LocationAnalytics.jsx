"use client";

import { useState } from "react";
import { ExternalLink, Copy, CheckCircle2, Activity, ShieldAlert, MousePointerClick, MessageSquare } from "lucide-react";

export default function LocationAnalytics({ locations = [], signals = [] }) {
  const [activeId, setActiveId] = useState(locations[0]?.id ?? null);
  const [copied, setCopied] = useState(false);

  const active = locations.find((l) => l.id === activeId) || locations[0];
  if (!active) return null;

  // Filter signals to ONLY show data for the currently selected location tab
  const locationSignals = signals.filter(s => String(s.locationId) === String(active.id));
  const totalScans = locationSignals.length;
  const interceptedCount = locationSignals.filter(s => s.starRating > 0 && s.starRating <= 3).length;
  const publicReviewsCount = locationSignals.filter(s => s.starRating >= 4).length; 

  const copyLink = () => {
    navigator.clipboard.writeText(active.reviewUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 space-y-6 font-['Poppins',sans-serif]">
      
      {/* Location tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 -mx-1 px-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {locations.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setActiveId(loc.id)}
            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 ${
              loc.id === activeId
                ? "bg-[#4285F4] text-white shadow-md shadow-blue-500/25"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            {loc.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start">
        
        {/* Left Side: Link & Actions */}
        <div className="w-full lg:w-1/3 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-6">
          <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-1">{active.name}</h3>
          <p className="text-[11px] font-medium text-slate-400 break-all bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg inline-block w-full">
            {active.reviewUrl}
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            <a
              href={active.reviewUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex justify-center items-center gap-1.5 bg-[#4285F4] text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/25 transition-all active:scale-95"
            >
              <ExternalLink size={14} /> Test Link
            </a>
            <button
              onClick={copyLink}
              className={`flex-1 inline-flex justify-center items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all active:scale-95 ${
                copied
                  ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                  : "bg-white text-slate-600 border-slate-200 hover:border-[#4285F4] hover:text-[#4285F4]"
              }`}
            >
              {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
        </div>

        {/* Right Side: Analytics */}
        <div className="w-full lg:w-2/3">
           <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Activity size={16} className="text-[#4285F4]" /> Live Location Analytics
          </h4>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <p className="text-[10px] sm:text-xs font-medium text-slate-500 mb-1 flex items-center gap-1"><MousePointerClick size={12}/> Scans/Clicks</p>
              <p className="text-xl sm:text-2xl font-bold text-slate-900">{totalScans}</p>
            </div>
            <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
              <p className="text-[10px] sm:text-xs font-medium text-emerald-600 mb-1 flex items-center gap-1"><MessageSquare size={12}/> 4-5★ Reviews</p>
              <p className="text-xl sm:text-2xl font-bold text-emerald-600">{publicReviewsCount}</p>
            </div>
            <div className="bg-red-50/50 p-4 rounded-2xl border border-red-100">
              <p className="text-[10px] sm:text-xs font-medium text-red-500 mb-1 flex items-center gap-1"><ShieldAlert size={12}/> Blocked</p>
              <p className="text-xl sm:text-2xl font-bold text-red-500">{interceptedCount}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}