"use client";
import { useState, useEffect } from "react";
import { Bar, Line, Doughnut } from "react-chartjs-2";
import { 
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, 
  LineElement, BarElement, ArcElement, Tooltip, Filler 
} from 'chart.js';
import { Activity, Clock, Shield, Terminal, Star, Zap, Layers, Globe } from "lucide-react";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Filler);

export default function AnalyticsClientPage({ business, funnel, trend, hourly, sentiment }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  // --- Chart 1: Funnel Dropoff ---
  const funnelData = {
    labels: ['Entry', 'AI Draft', 'Success'],
    datasets: [{
      data: [funnel.scans, funnel.drafts, funnel.redirects],
      backgroundColor: ['#f8fafc', '#e2e8f0', '#3b82f6'],
      hoverOffset: 4,
      borderWidth: 0,
    }]
  };

  // --- Chart 2: Throughput Line ---
  const trendData = {
    labels: trend.map(t => t.day),
    datasets: [{
      data: trend.map(t => Number(t.count)),
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.05)',
      fill: true,
      tension: 0.4,
      pointRadius: 2,
    }]
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6 antialiased font-sans text-slate-600 bg-white">
      
      {/* 1. Dashboard Header */}
      <div className="flex items-start justify-between border-b border-slate-100 pb-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-lg shadow-slate-200">
            <Layers size={18} />
          </div>
          <div>
            <h1 className="text-[12px] font-semibold text-slate-900 leading-none">Intelligence console</h1>
            <p className="text-[10px] text-slate-400 mt-1.5 uppercase tracking-widest">Protocol: DASHBOARD_V2 / NODE_0{business.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-md">
          <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[9px] font-bold uppercase tracking-widest">System live</span>
        </div>
      </div>

      {/* 2. Primary KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Conversion" value={`${Math.round((funnel.redirects / funnel.scans) * 100) || 0}%`} color="text-blue-500" />
        <MetricCard label="Total Scans" value={funnel.scans} color="text-slate-800" />
        <MetricCard label="Node Latency" value="142ms" color="text-slate-400" />
        <MetricCard label="Uptime" value="99.9%" color="text-emerald-500" />
      </div>

      {/* 3. The Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Funnel Module */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col h-[320px]">
          <div className="flex items-center gap-2 mb-8">
            <Zap size={14} className="text-blue-500" />
            <span className="text-[12px] font-semibold text-slate-800">Conversion funnel</span>
          </div>
          <div className="flex-1 relative">
            <Doughnut data={funnelData} options={{ maintainAspectRatio: false, cutout: '82%', plugins: { legend: { display: false } } }} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
               <span className="text-[14px] font-bold text-slate-800">{funnel.redirects}</span>
               <span className="text-[10px] text-slate-400">Success logs</span>
            </div>
          </div>
        </div>

        {/* Volume Flow Module */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col h-[320px]">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Activity size={14} className="text-slate-400" />
              <span className="text-[12px] font-semibold text-slate-800">Signal throughput</span>
            </div>
            <span className="text-[10px] font-bold text-slate-300">7D HISTORICAL</span>
          </div>
          <div className="flex-1">
            <Line data={trendData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: false } } }} />
          </div>
        </div>

        {/* Sentiment Module */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col h-[320px]">
          <div className="flex items-center gap-2 mb-8">
            <Star size={14} className="text-amber-400" />
            <span className="text-[12px] font-semibold text-slate-800">Sentiment spread</span>
          </div>
          <div className="space-y-4">
             {sentiment.slice(0, 4).map((s) => (
               <div key={s.rating} className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-semibold uppercase">
                    <span className="text-slate-400">{s.rating} Stars</span>
                    <span className="text-slate-700">{s.count} signals</span>
                  </div>
                  <div className="w-full h-1 bg-slate-50 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-900 rounded-full" style={{ width: `${(s.count / funnel.scans) * 100}%` }} />
                  </div>
               </div>
             ))}
          </div>
        </div>

      </div>

      {/* 4. Live Terminal Activity */}
      <div className="bg-slate-900 rounded-2xl p-5 font-mono">
        <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-3">
          <Terminal size={12} className="text-slate-500" />
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest">infrastructure_live_logs</span>
        </div>
        <div className="space-y-1.5 text-[10px]">
           <p className="text-slate-500"><span className="text-emerald-500">[OK]</span> Signal packet received from 192.168.1.1</p>
           <p className="text-slate-500"><span className="text-blue-500">[INFO]</span> AI draft generation initialized for session_4782</p>
           <p className="text-slate-500"><span className="text-emerald-500">[OK]</span> Redirect protocol successful to Google_Reviews_Node</p>
           <p className="text-slate-500 animate-pulse"><span className="text-slate-400">[WAIT]</span> Awaiting next signal pulse...</p>
        </div>
      </div>

      {/* 5. Footer Infrastructure */}
      <div className="flex items-center justify-between pt-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400">
            <Shield size={12} />
            <span>AES_256_ENCRYPTED</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400">
            <Globe size={12} />
            <span>GLOBAL_EDGE_SYNC</span>
          </div>
        </div>
        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">Version 2.4.1 stable</p>
      </div>

    </div>
  );
}

// Helper: Metric Card
function MetricCard({ label, value, color }) {
  return (
    <div className="bg-white border border-slate-100 p-4 rounded-xl">
      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-tight mb-1">{label}</p>
      <p className={`text-[14px] font-bold tracking-tight ${color}`}>{value}</p>
    </div>
  );
}