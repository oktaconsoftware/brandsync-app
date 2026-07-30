
"use client";
import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function ReputationGraph({ data, brandColor }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const totalScans = data?.reduce((acc, curr) => acc + curr.scans, 0) || 0;
  const totalRedirects = data?.reduce((acc, curr) => acc + curr.redirects, 0) || 0;
  const growthRate = totalScans > 0 ? ((totalRedirects / totalScans) * 100).toFixed(0) : 0;

  const chartData = {
    labels: data?.map(d => d.name),
    datasets: [
      {
        label: 'Conversion',
        data: data?.map(d => d.redirects),
        borderColor: brandColor,
        backgroundColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return null; // Avoids build crashes if chart elements render early
          
          const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradient.addColorStop(0, `${brandColor}18`);
          gradient.addColorStop(1, `${brandColor}00`);
          return gradient;
        },
        fill: true,
        tension: 0.45,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: brandColor,
        pointHoverBorderColor: "#fff",
        pointHoverBorderWidth: 3,
        borderWidth: 2.5,
      },
      {
        label: 'Traffic',
        data: data?.map(d => d.scans),
        borderColor: '#f1f5f9',
        backgroundColor: 'transparent',
        borderDash: [5, 5],
        tension: 0.45,
        pointRadius: 0,
        borderWidth: 1.5,
      }
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 2500, easing: 'easeOutQuart' },
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#1e293b',
        padding: 12,
        titleFont: { size: 10, weight: '400' },
        bodyFont: { size: 12, weight: '600' },
        usePointStyle: true,
        borderRadius: 12,
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { font: { size: 10 }, color: '#94a3b8' } },
      y: { display: false, beginAtZero: true }
    }
  };

  // 🛠️ FIXED: Synchronized layout height properties with the primary component below 
  if (!isMounted) return <div className="min-h-[500px] sm:min-h-0 sm:h-[400px] w-full bg-slate-50/50 animate-pulse rounded-lg border border-slate-100" />;

  return (
    /* 🛠️ FIXED: Extracted h-[400px] configuration. Now dynamic auto-height on mobile via min-h values */
    <div className="group w-full min-h-[500px] sm:min-h-0 sm:h-[400px] flex flex-col justify-between border border-slate-200 bg-white p-4 sm:p-6 shadow-md transition-all duration-500 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
      
      {/* --- Header Section --- */}
      {/* 🛠️ FIXED: Turned parent container into a vertical-first column stack on phones */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-4 sm:mb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="text-[14px] font-semibold text-slate-800 tracking-tight">Signal analytics</h3>
            <span className="flex shrink-0 items-center gap-1.5 px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-semibold uppercase tracking-wider">
              <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
              Live
            </span>
          </div>
          <p className="text-[12px] text-slate-400 font-normal leading-normal">Network throughput and reputation sync</p>
        </div>
        
        {/* 🛠️ FIXED: Keeps statistics indicators running side-by-side cleanly without breaking alignment */}
        <div className="flex gap-6 sm:gap-8 border-t border-slate-100 pt-3 sm:border-0 sm:pt-0">
          <div className="flex flex-col sm:items-end">
            <span className="text-[11px] text-slate-400 font-normal mb-0.5 sm:mb-1">Total scans:</span>
            <span className="text-[12px] font-semibold text-slate-700">{totalScans}</span>
          </div>
          <div className="flex flex-col sm:items-end">
            <span className="text-[11px] text-slate-400 font-normal mb-0.5 sm:mb-1">Redirects:</span>
            <span className="text-[12px] font-semibold" style={{ color: brandColor }}>{totalRedirects}</span>
          </div>
        </div>
      </div>

      {/* --- Main Chart --- */}
      {/* 🛠️ FIXED: Imposed explicit baseline min-height boundaries so chart canvas doesn't flatten out */}
      <div className="relative w-full flex-1 min-h-[180px] sm:min-h-0">
        <Line data={chartData} options={options} />
      </div>

      {/* --- Interactive Footer --- */}
      {/* 🛠️ FIXED: Prevent items from squishing into each other; stacks beautifully on mobile viewports */}
      <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-slate-100 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2 xs:flex-row xs:items-center sm:gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: brandColor }} />
            <span className="text-[10px] text-slate-500 font-normal">
              Conversion Rate: <span className="font-semibold text-slate-700">{growthRate}%</span>
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <div className="w-2 h-0.5 rounded-full bg-current shrink-0" />
            <span className="text-[10px] font-normal text-slate-500">Global average comparison</span>
          </div>
        </div>
        
        <div className="self-start rounded-lg px-1 py-0.5 transition-colors sm:self-auto">
          <span className="text-[10px] font-medium text-blue-400 font-mono tracking-tight">
            NODE_STATE: 047_SYNCED
          </span>
        </div>
      </div>

    </div>
  );
}