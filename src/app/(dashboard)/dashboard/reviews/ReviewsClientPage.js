"use client";
import { useState } from "react";
import { Search, ArrowUpRight, Globe , Scan, MessageSquare, Cpu, Clock, ShieldCheck, Activity, Laptop, Zap } from "lucide-react";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler } from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function ReviewsClientPage({ signals, business, summary, chartRows }) {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("ALL");

  const filtered = signals.filter(s => {
    const matchesSearch = s.customerName?.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === "ALL" || s.actionType === activeTab;
    return matchesSearch && matchesTab;
  });

  // --- Real Data Sparkline Config ---
  const chartData = {
    labels: chartRows.map(r => r.day),
    datasets: [{
      data: chartRows.map(r => Number(r.count)),
      borderColor: "#94a3b8",
      borderWidth: 1.5,
      pointRadius: 0,
      tension: 0.4,
      fill: true,
      backgroundColor: (context) => {
        const ctx = context.chart.ctx;
        const gradient = ctx.createLinearGradient(0, 0, 0, 40);
        gradient.addColorStop(0, "rgba(241, 245, 249, 1)");
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
        return gradient;
      },
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-4 font-sans antialiased text-slate-600 bg-white">
      
      {/* 1. Infrastructure Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-sm">
            <Cpu size={18} />
          </div>
          <div>
            <h1 className="text-[12px] font-semibold text-slate-900 leading-none">Signal ledger</h1>
            <p className="text-[10px] text-slate-400 mt-1">Node_0{business.id}_Production</p>
          </div>
        </div>

        {/* Real Data Sparkline */}
        <div className="md:col-span-2 h-12 bg-slate-50/40 rounded-lg overflow-hidden relative border border-slate-50 group">
           <Line data={chartData} options={chartOptions} />
           <div className="absolute top-2 left-3 flex items-center gap-2">
              <Activity size={10} className="text-slate-300" />
              <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest">7D Throughput</span>
           </div>
        </div>

        <div className="flex items-center justify-end gap-6 text-right">
          <div>
            <p className="text-[10px] text-slate-400">Total Signals</p>
            <p className="text-[12px] font-semibold text-slate-800 tracking-tight">{summary?.total || 0}</p>
          </div>
          <div className="w-px h-6 bg-slate-100" />
          <div>
            <p className="text-[10px] text-slate-400">Avg Vibe</p>
            <p className="text-[12px] font-semibold text-amber-500">{Number(summary?.avg_vibe).toFixed(1)}★</p>
          </div>
        </div>
      </div>

      {/* 2. Controls & Advanced Search */}
      <div className="flex items-center justify-between gap-4 py-1">
        <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-100 items-center">
          <button onClick={() => setActiveTab("ALL")} className={`px-4 py-1.5 rounded-md text-[10px] font-semibold transition-all ${activeTab === "ALL" ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400'}`}>All Signals</button>
          <button onClick={() => setActiveTab("REDIRECT")} className={`px-4 py-1.5 rounded-md text-[10px] font-semibold transition-all ${activeTab === "REDIRECT" ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400'}`}>Successful</button>
        </div>

        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={12} />
          <input 
            placeholder="Search by name or device..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-[12px] placeholder:text-slate-300 outline-none focus:border-slate-400 transition-all"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* 3. High-Density Ledger */}
      <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="px-5 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Customer Identity</th>
              <th className="px-5 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Protocol Type</th>
              <th className="px-5 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Sentiment Data</th>
              <th className="px-5 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Client Environment</th>
              <th className="px-5 py-3 text-[10px] font-semibold text-slate-400 uppercase tracking-widest text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50/40 transition-all cursor-default group">
                <td className="px-5 py-3.5">
                  <div className="flex flex-col">
                    <span className="text-[12px] font-semibold text-slate-800">{s.customerName || "Anonymous Node"}</span>
                    <span className="text-[10px] text-slate-400 font-mono">ID_{s.id.toString().slice(-6)}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                   <SignalTypeBadge type={s.actionType} />
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded">{s.starRating}★</span>
                    <div className="flex gap-1">
                      {JSON.parse(s.selectedChips || "[]").slice(0, 2).map(chip => (
                        <span key={chip} className="text-[9px] text-slate-400 px-1.5 py-0.5 border border-slate-100 rounded bg-slate-50 font-medium lowercase">{chip}</span>
                      ))}
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                   <div className="flex items-center gap-3 text-slate-300">
                      <div className="flex items-center gap-1.5">
                        <Laptop size={10} />
                        <span className="text-[10px] font-medium text-slate-400 uppercase">Mobile-Safari</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Zap size={10} className="text-emerald-400" />
                        <span className="text-[10px] font-medium text-slate-400 uppercase">124ms</span>
                      </div>
                   </div>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-semibold text-slate-700">{new Date(s.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                    <div className="flex items-center justify-end gap-1 text-slate-300">
                      <Clock size={8} />
                      <span className="text-[9px] font-normal">{new Date(s.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 4. Telemetry Footer */}
      <div className="flex items-center justify-between py-4 px-2 border-t border-slate-50 mt-4">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-1.5 text-[10px] text-emerald-500 font-semibold">
             <ShieldCheck size={12} />
             <span>SSL_ENCRYPTED</span>
           </div>
           <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-normal">
             <Globe size={10} />
             <span>Origin: Global Nodes</span>
           </div>
        </div>
        <p className="text-[10px] text-slate-300 font-medium">Export signal batch active // rev_v2.1</p>
      </div>
    </div>
  );
}

function SignalTypeBadge({ type }) {
  const theme = {
    SCAN: { label: "ENTRY_SCAN", color: "text-blue-500", icon: <Scan size={10} /> },
    GENERATE: { label: "AI_DRAFTING", color: "text-purple-500", icon: <MessageSquare size={10} /> },
    REDIRECT: { label: "REDIRECT", color: "text-emerald-500", icon: <ArrowUpRight size={10} /> }
  }[type] || { label: "SYS_LOG", color: "text-slate-400", icon: <Activity size={10} /> };

  return (
    <div className={`flex items-center gap-2 ${theme.color}`}>
      {theme.icon}
      <span className="text-[10px] font-semibold tracking-tighter uppercase">{theme.label}</span>
    </div>
  );
}