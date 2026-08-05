"use client";

import { BarChart3, TrendingUp, Star, Users, CheckCircle, Activity } from "lucide-react";

export default function AnalyticsClientPage({ signals, business, summary, chartRows }) {
  const totalScans = Number(summary.total || 0);
  const totalConverted = Number(summary.converted || 0);
  const conversionRate = totalScans > 0 ? ((totalConverted / totalScans) * 100).toFixed(1) : 0;
  const avgRating = summary.avg_vibe ? Number(summary.avg_vibe).toFixed(1) : "5.0";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <BarChart3 size={14} /> Performance Insights
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">Review Analytics</h1>
        <p className="text-sm text-slate-500 mt-1">Track QR code scan metrics, customer sentiment, and conversion trends.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Total Scans */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Scans</span>
            <Users size={18} className="text-[#3956BC]" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{totalScans}</div>
          <p className="text-xs text-emerald-600 font-semibold mt-2 flex items-center gap-1">
            <TrendingUp size={12} /> Real-time tracking active
          </p>
        </div>

        {/* Metric 2: Converted Reviews */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Review Redirects</span>
            <CheckCircle size={18} className="text-emerald-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{totalConverted}</div>
          <p className="text-xs text-slate-400 mt-2 font-medium">Copied & sent to Google</p>
        </div>

        {/* Metric 3: Conversion Rate */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Conversion Rate</span>
            <TrendingUp size={18} className="text-indigo-600" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{conversionRate}%</div>
          <p className="text-xs text-slate-400 mt-2 font-medium">Scans to Google Maps</p>
        </div>

        {/* Metric 4: Average Rating */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Average Rating</span>
            <Star size={18} className="fill-amber-400 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">{avgRating}</div>
          <p className="text-xs text-amber-600 font-semibold mt-2">Based on scan feedback</p>
        </div>

      </div>

      {/* Chart Section / Weekly Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Activity className="text-[#3956BC]" size={20} /> Scan Activity (Last 7 Days)
          </h2>
          
          {chartRows.length === 0 ? (
            <div className="h-60 flex items-center justify-center text-sm text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              No recent scan activity recorded yet.
            </div>
          ) : (
            <div className="h-60 flex items-end justify-between gap-2 pt-10 px-4 bg-slate-50 rounded-xl border border-slate-100">
              {chartRows.map((row, i) => {
                const heightPercent = Math.min(Math.max((Number(row.count) / 10) * 100, 15), 100);
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-[10px] font-bold text-slate-600">{row.count}</span>
                    <div 
                      className="w-full bg-[#3956BC] rounded-t-lg transition-all duration-500 hover:bg-indigo-700" 
                      style={{ height: `${heightPercent}%` }}
                    />
                    <span className="text-xs font-bold text-slate-400 uppercase">{row.day}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Live Event Stream */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="text-emerald-500" size={20} /> Recent Signals
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {signals.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-10">No logs found.</p>
            ) : (
              signals.map((sig) => (
                <div key={sig.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-800 flex items-center gap-1">
                      <Star size={12} className="fill-amber-400 text-amber-400" /> {sig.starRating} Stars
                    </div>
                    <span className="text-[10px] text-slate-400">{new Date(sig.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${sig.actionType === 'REDIRECT' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-[#3956BC]'}`}>
                    {sig.actionType}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}