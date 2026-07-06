// "use client";
// import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

// export default function ReputationGraph({ data, brandColor }) {
//   // 1. Safety Check: If no data, show a high-tech placeholder
//   if (!data || data.length === 0) {
//     return (
//       <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm w-full h-[350px] flex flex-col items-center justify-center text-center">
//         <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
//           <div className="w-2 h-2 bg-slate-200 rounded-full animate-pulse" />
//         </div>
//         <p className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">Awaiting Network Signals</p>
//         <p className="text-[10px] text-slate-300 mt-1">No scan telemetry detected in the last 7 days.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm w-full h-[350px]">
//       {/* Header Info */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <h3 className="text-[14px] font-bold text-slate-900 uppercase tracking-tight">Signal Telemetry</h3>
//           <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">7-Day Network Activity</p>
//         </div>
//         <div className="flex gap-4">
//           <div className="flex items-center gap-2">
//             <div className="w-2 h-2 rounded-full bg-slate-200" />
//             <span className="text-[10px] font-bold text-slate-400 uppercase">Total Scans</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: brandColor }} />
//             <span className="text-[10px] font-bold text-slate-400 uppercase">Google Redirects</span>
//           </div>
//         </div>
//       </div>

//       {/* 2. Fixed Height Wrapper (CRITICAL for ResponsiveContainer) */}
//       <div className="h-[240px] w-full"> 
//         <ResponsiveContainer width="100%" height="100%">
//           <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
//             <defs>
//               <linearGradient id="colorRedirect" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="5%" stopColor={brandColor} stopOpacity={0.3}/>
//                 <stop offset="95%" stopColor={brandColor} stopOpacity={0}/>
//               </linearGradient>
//             </defs>
//             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
//             <XAxis 
//               dataKey="name" 
//               axisLine={false} 
//               tickLine={false} 
//               tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}}
//               dy={10}
//             />
//             <YAxis hide domain={[0, 'auto']} />
//             <Tooltip 
//               contentStyle={{ 
//                 borderRadius: '16px', 
//                 border: 'none', 
//                 boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', 
//                 fontSize: '12px', 
//                 fontWeight: 'bold'
//               }}
//             />
//             {/* Scans Line */}
//             <Area 
//               type="monotone" 
//               dataKey="scans" 
//               stroke="#e2e8f0" 
//               fill="transparent" 
//               strokeWidth={2} 
//               dot={false}
//             />
//             {/* Redirects Area */}
//             <Area 
//               type="monotone" 
//               dataKey="redirects" 
//               stroke={brandColor} 
//               fill="url(#colorRedirect)" 
//               fillOpacity={1} 
//               strokeWidth={3}
//               dot={{ r: 4, fill: brandColor, strokeWidth: 2, stroke: '#fff' }}
//               activeDot={{ r: 6, strokeWidth: 0 }}
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }


// "use client";
// import { useEffect, useState } from 'react';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   Tooltip,
//   Filler,
// } from 'chart.js';
// import { Line } from 'react-chartjs-2';

// ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

// export default function ReputationGraph({ data, brandColor }) {
//   const [isMounted, setIsMounted] = useState(false);

//   useEffect(() => {
//     setIsMounted(true);
//   }, []);

//   const totalScans = data?.reduce((acc, curr) => acc + curr.scans, 0) || 0;
//   const totalRedirects = data?.reduce((acc, curr) => acc + curr.redirects, 0) || 0;
//   const growthRate = totalScans > 0 ? ((totalRedirects / totalScans) * 100).toFixed(0) : 0;

//   const chartData = {
//     labels: data?.map(d => d.name),
//     datasets: [
//       {
//         label: 'Conversion',
//         data: data?.map(d => d.redirects),
//         borderColor: brandColor,
//         backgroundColor: (context) => {
//           const ctx = context.chart.ctx;
//           const gradient = ctx.createLinearGradient(0, 0, 0, 300);
//           gradient.addColorStop(0, `${brandColor}18`);
//           gradient.addColorStop(1, `${brandColor}00`);
//           return gradient;
//         },
//         fill: true,
//         tension: 0.45,
//         pointRadius: 0,
//         pointHoverRadius: 6,
//         pointHoverBackgroundColor: brandColor,
//         pointHoverBorderColor: "#fff",
//         pointHoverBorderWidth: 3,
//         borderWidth: 2.5,
//       },
//       {
//         label: 'Traffic',
//         data: data?.map(d => d.scans),
//         borderColor: '#f1f5f9',
//         backgroundColor: 'transparent',
//         borderDash: [5, 5],
//         tension: 0.45,
//         pointRadius: 0,
//         borderWidth: 1.5,
//       }
//     ],
//   };

//   const options = {
//     responsive: true,
//     maintainAspectRatio: false,
//     animation: { duration: 2500, easing: 'easeOutQuart' },
//     plugins: {
//       legend: { display: false },
//       tooltip: {
//         mode: 'index',
//         intersect: false,
//         backgroundColor: '#1e293b',
//         padding: 12,
//         titleFont: { size: 10, weight: '400' },
//         bodyFont: { size: 12, weight: '600' },
//         usePointStyle: true,
//         borderRadius: 12,
//       }
//     },
//     scales: {
//       x: { grid: { display: false }, ticks: { font: { size: 10 }, color: '#94a3b8' } },
//       y: { display: false, beginAtZero: true }
//     }
//   };

//   if (!isMounted) return <div className="h-[400px] w-full bg-slate-50/50 animate-pulse rounded-[24px]" />;

//   return (
//     <div className="group bg-white border border-slate-200 shadow-md p-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-500 w-full h-[400px] flex flex-col">
      
//       {/* --- Header Section --- */}
//       <div className="flex items-start justify-between mb-5">
//         <div>
//           <div className="flex items-center gap-2 mb-1">
//             <h3 className="text-[14px] font-semibold text-slate-800 tracking-tight">Signal analytics</h3>
//             <span className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-semibold uppercase tracking-wider">
//               <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
//               Live
//             </span>
//           </div>
//           <p className="text-[12px] text-slate-400 font-normal">Network throughput and reputation sync</p>
//         </div>
        
//         <div className="flex gap-8">
//           <div className=" items-end">
//             <span className="text-[11px] text-slate-400 font-normal mb-1">Total scans : </span>
//             <span className="text-[12px] font-semibold text-slate-700">{totalScans}</span>
//           </div>
//           <div className=" items-end">
//             <span className="text-[11px] text-slate-400 font-normal mb-1">Redirects : </span>
//             <span className="text-[12px] font-semibold" style={{ color: brandColor }}>{totalRedirects}</span>
//           </div>
//         </div>
//       </div>

//       {/* --- Main Chart --- */}
//       <div className="flex-1 w-full relative">
//         <Line data={chartData} options={options} />
//       </div>

//       {/* --- Interactive Footer --- */}
//       <div className="mt-5 pt-5 border-t border-slate-50 flex items-center justify-between">
//         <div className="flex items-center gap-6">
//           <div className="flex items-center gap-2">
//             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: brandColor }} />
//             <span className="text-[10px] text-slate-500 font-normal">Conversion Rate: <span className="font-semibold text-slate-700">{growthRate}%</span></span>
//           </div>
//           <div className="flex items-center gap-2 text-slate-300">
//             <div className="w-2 h-0.5 rounded-full bg-current" />
//             <span className="text-[10px] font-normal text-slate-500">Global average comparison</span>
//           </div>
//         </div>
        
//         <div className="px-1 py-1  rounded-lg  transition-colors">
//           <span className="text-[10px] font-base text-blue-400 font-mono">
//             NODE_STATE: 047_SYNCED
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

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