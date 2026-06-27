// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { 
//   Crown, Zap, Building2, Loader2, 
//   MessageSquare, QrCode, Smartphone, Languages, 
//   BellRing, LayoutDashboard, History, ShieldCheck,
//   Users, Calendar, BarChart3, FastForward, Headphones, Plus, ArrowLeft
// } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";

// export default function PlansClient() {
//   const [loading, setLoading] = useState(null);
//   const router = useRouter();

//   const handleBackToAuth = async (e) => {
//     e.preventDefault();
//     setLoading("navigating");
//     try {
//       await fetch("/api/auth/cleanup", { method: "POST" });
//       localStorage.clear();
//       window.location.href = "/auth?reset=true"; 
//     } catch (err) {
//       window.location.href = "/auth?reset=true";
//     }
//   };

//   async function selectPlan(planName) {
//     try {
//       setLoading(planName);
//       const res = await fetch("/api/plan/select", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ plan: planName }),
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Something went wrong");
//       window.location.href = data.next;
//     } catch (err) {
//       toast.error(err.message);
//       setLoading(null);
//     }
//   }

//   return (
//     <main className="min-h-screen bg-[#FDFDFD] px-6 py-6 font-['Poppins',sans-serif] text-slate-900 relative">
//       <Toaster position="top-center" />
      
//       <div className="max-w-7xl mx-auto">
//         <div className="flex justify-between items-center mb-4">
//           <button 
//             type="button"
//             onClick={handleBackToAuth}
//             className="flex items-center gap-2 text-[12px] font-base text-slate-400 hover:text-[#3956BC] transition-colors group cursor-pointer border-none bg-transparent"
//           >
//             <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
//             {loading === "navigating" ? "Redirecting..." : "Change Account / Back"}
//           </button>
//         </div>

//         <header className="text-center max-w-2xl mx-auto mb-8">
//           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#3956BC] text-[12px] font-base mb-2">
//              Revenue Infrastructure
//           </div>
//           <h1 className="text-4xl font-[700] text-slate-900 mb-1">
//             Choose your <span className="text-[#3956BC]">Review Engine.</span>
//           </h1>
//           <p className="text-[14px] font-base text-slate-400 leading-tight">
//             Automated pro & Retention for Local Business
//           </p>
//         </header>

//         <div className="grid gap-4 md:grid-cols-3 items-stretch">
//           <PlanCard
//             type="basic" badge="Essential" title="Basic" price="399" icon={<Zap size={20} />}
//             loading={loading === "basic"} onSelect={() => selectPlan("basic")}
//             features={[
//               { icon: <MessageSquare size={14}/>, t: "AI WhatsApp Requests", d: "Auto-timed polite requests sent to customers." },
//               { icon: <QrCode size={14}/>, t: "PVC QR Stand", d: "Durable physical stand for your counter." },
//               { icon: <Smartphone size={14}/>, t: "NFC business Card", d: "Tap-to-review hardware for feedback." },
//               { icon: <Languages size={14}/>, t: "AI Review Architect", d: "Helps customers write 5-star reviews." },
//               { icon: <BellRing size={14}/>, t: "Negative Review Shield", d: "Alerts you privately before Google." },
//               { icon: <ShieldCheck size={14}/>, t: "Safe-Send Control", d: "No messages sent after hours." }
//             ]}
//           />

//           <PlanCard
//             type="pro" badge="Best Value" title="Pro" price="799" highlight icon={<Crown size={18} />}
//             loading={loading === "pro"} onSelect={() => selectPlan("pro")}
//             plusLine="Everything in Basic Plan +"
//             features={[
//               { icon: <Users size={14}/>, t: "AI Customer Database", d: "Automatically builds your asset list." },
//               { icon: <FastForward size={14}/>, t: "Auto-Revisit Reminders", d: "AI nudges customers to return." },
//               { icon: <Calendar size={14}/>, t: "Festival Greetings", d: "AI messages for major holidays." },
//               { icon: <History size={14}/>, t: "Continuity System", d: "Ensures review flow never goes dry." },
//               { icon: <BarChart3 size={14}/>, t: "Sentiment Insights", d: "AI analysis of love/hate trends." },
//               { icon: <MessageSquare size={14}/>, t: "Smart Offer Generator", d: "Run sales with click-to-send AI." }
//             ]}
//           />

//           <PlanCard
//             type="business" badge="Top Tier" title="Business" price="999" icon={<Building2 size={18} />}
//             loading={loading === "business"} onSelect={() => selectPlan("business")}
//             plusLine="Everything in Basic & Pro Plan +"
//             features={[
//               { icon: <FastForward size={14}/>, t: "Set & Forget Auto-Send", d: "Sends campaigns on autopilot." },
//               { icon: <Building2 size={14}/>, t: "Multi-Location Hub", d: "Manage 2 branches from 1 dashboard." },
//               { icon: <Users size={14}/>, t: "Advanced Segmentation", d: "Target VIPs vs Inactive separately." },
//               { icon: <Smartphone size={14}/>, t: "Deep Personalization", d: "Includes Customer Name + History." },
//               { icon: <LayoutDashboard size={14}/>, t: "Quarterly ROI Snapshot", d: "Performance consulting report." },
//               { icon: <Headphones size={14}/>, t: "Priority-Plus Support", d: "Voice-note assistance queue." }
//             ]}
//           />
//         </div>
  
//         <div className="mt-6 bg-slate-50 rounded-3xl p-6 border border-slate-100">
//            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//               <div className="flex items-center gap-3">
//                   <ShieldCheck className="text-emerald-500" size={20} />
//                   <div>
//                     <h4 className="text-[14px] font-semibold leading-none">Anti-Spam Protocol</h4>
//                     <p className="text-[12px] text-slate-400 font-base mt-1">WhatsApp Compliance Shield Active</p>
//                   </div>
//               </div>
//               <div className="flex items-center gap-3">
//                   <History className="text-blue-500" size={20} />
//                   <div>
//                     <h4 className="text-[14px] font-semibold leading-none">99.9% Cloud Uptime</h4>
//                     <p className="text-[12px] text-slate-400 font-base mt-1">24/7 Monitoring & Syncing</p>
//                   </div>
//               </div>
//               <p className="text-[12px] font-base text-slate-300">Powered by Oktacon Softwares</p>
//            </div>
//         </div>
//       </div>
//     </main>
//   );
// }

// function PlanCard({ title, price, features, highlight, loading, onSelect, icon, badge, plusLine }) {
//     return (
//       <div className={`relative flex flex-col p-6 rounded-3xl bg-white border-2 transition-all duration-500 group/card ${highlight ? 'border-[#3956BC] shadow-xl z-20 scale-105' : 'border-slate-100 shadow-sm z-10'}`}>
//         <div className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-[11px] font-semibold shadow-sm ${highlight ? 'bg-[#3956BC] text-white' : 'bg-slate-100 text-slate-500'}`}>
//             {badge}
//         </div>
  
//         <div className="mb-4 mt-1">
//           <div className="flex items-center gap-2 mb-2">
//               <div className={`p-2 rounded-xl ${highlight ? 'bg-blue-50 text-[#3956BC]' : 'bg-slate-50 text-slate-400'}`}>
//                   {icon}
//               </div>
//               <span className="text-[14px] font-semibold text-slate-400">{title}</span>
//           </div>
//           <div className="flex items-baseline gap-1">
//             <span className="text-[28px] font-[600] tracking-tighter text-slate-900">₹{price}</span>
//             <span className="text-[12px] font-base text-slate-300">/mo</span>
//           </div>
//         </div>
  
//         <div className="space-y-3 flex-1 mb-5">
//           {plusLine && (
//               <div className="flex items-center gap-2 pb-1 border-b border-slate-50">
//                   <Plus size={12} className="text-emerald-600" strokeWidth={3} />
//                   <span className="text-[12px] font-semibold text-emerald-600 tracking-tighter">{plusLine}</span>
//               </div>
//           )}
  
//           {features.map((item, i) => (
//             <div key={i} className="flex gap-3 group">
//               <div className="mt-0.5 p-1.5 h-fit rounded-lg bg-slate-50 text-slate-400 group-hover:bg-[#3956BC] group-hover:text-white transition-all">
//                   {item.icon}
//               </div>
//               <div className="flex-1 mb-0.2">
//                   <h4 className="text-[14px] font-semibold  text-slate-800 tracking-tight leading-none">{item.t}</h4>
//                   <p className="text-[12px] text-slate-400 font-md leading-tight mt-2">{item.d}</p>
//               </div>
//             </div>
//           ))}
//         </div>
  
//         <button
//           onClick={onSelect}
//           disabled={loading}
//           className={`w-full py-4 cursor-pointer rounded-xl text-[13px] font-base transition-all duration-300 flex items-center justify-center gap-2 
//               ${highlight 
//               ? 'bg-[#3956BC] text-white hover:bg-slate-900 shadow-md' 
//               : 'bg-slate-900 text-white hover:bg-[#3956BC] shadow-sm'
//           } active:scale-95 disabled:opacity-50`}
//         >
//           {loading && loading !== "navigating" ? <Loader2 className="animate-spin" size={16} /> : `Activate ${title}`}
//         </button>
//       </div>
//     );
// }


"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Loader2, QrCode, Plus, ArrowLeft, Info, 
  AlertTriangle, Layers, ShieldCheck, Sparkles, 
  ChevronRight, MessageSquare, Smartphone, Languages, BellRing
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function PlansClient() {
  const [loading, setLoading] = useState(null);
  const [systemId, setSystemId] = useState("BSR-000000");
  const router = useRouter();

  useEffect(() => {
    const randomHex = Math.floor(Math.random() * 16777215).toString(16).toUpperCase().padStart(6, '0');
    setSystemId(`BSR-${randomHex}`);
  }, []);

  const handleBackToAuth = async (e) => {
    e.preventDefault();
    setLoading("navigating");
    try {
      await fetch("/api/auth/cleanup", { method: "POST" });
      localStorage.clear();
      window.location.href = "/auth?reset=true"; 
    } catch (err) {
      window.location.href = "/auth?reset=true";
    }
  };

  async function selectPlan(planName) {
    try {
      setLoading(planName);
      const res = await fetch("/api/plan/select", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planName }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      window.location.href = data.next;
    } catch (err) {
      toast.error(err.message);
      setLoading(null);
    }
  }

  const features = [
    { icon: <MessageSquare size={13}/>, t: "AI WhatsApp Requests", d: "Auto-timed polite requests sent to customers." },
    { icon: <QrCode size={13}/>, t: "PVC QR Stand", d: "Durable physical stand for your counter." },
    { icon: <Smartphone size={13}/>, t: "NFC Business Card", d: "Tap-to-review hardware for instant feedback." },
    { icon: <Languages size={13}/>, t: "AI Review Architect", d: "Helps customers write detailed 5-star reviews." },
    { icon: <BellRing size={13}/>, t: "Negative Review Shield", d: "Alerts you privately before it hits Google." },
    { icon: <ShieldCheck size={13}/>, t: "Safe-Send Control", d: "Anti-spam limits: no messages sent after hours." }
  ];

  return (
    <main className="min-h-screen w-full px-5 md:px-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-['Poppins',sans-serif] bg-[#FAFBFD] relative overflow-hidden selection:bg-[#3956BC]/10">
      <Toaster position="top-right" />
      
      {/* Precision Geometric Hexagonal Background Pattern */}
      <div 
        className="absolute top-0 left-0 w-full h-full z-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='28' height='49' viewBox='0 0 28 49' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.47v12.81l11 6.35 11-6.35V17.47L14 11.11 3 17.47z' fill='%233956BC'/%3E%3C/svg%3E")` }} 
      />

      {/* Optimized Desktop & Mobile Grid Frame */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10 py-6 lg:py-0">
        
{/* Left Side Section: Clean Brand Content */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6 lg:space-y-8 self-center w-full">
          
          {/* Back Button Repositioned & Aligned */}
          <button 
            type="button"
            onClick={handleBackToAuth}
            disabled={loading === "basic" || loading === "navigating"}
            className="flex items-center gap-2 text-[12px] font-semibold text-slate-500 hover:text-[#3956BC] transition-all group w-fit cursor-pointer border-none bg-transparent p-1 disabled:opacity-50 self-start lg:mb-2"
          >
            <div className="p-1.5 bg-white rounded-xl border border-slate-200 shadow-sm group-hover:border-[#3956BC]/40 transition-all">
              <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <span>{loading === "navigating" ? "Disconnecting Core..." : "Change Account / Back"}</span>
          </button>

          <div className="space-y-4">
            {/* System Identity Flag */}
            <div className="flex items-center gap-2.5">
              <img 
                src="/assets/logobrandsync.png" 
                alt="BrandSync Logo"
                className="h-20 sm:h-20 w-auto object-contain" 
              />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#3956BC] text-[10px] font-semibold uppercase tracking-wider w-fit">
               System Console Ready • {systemId}
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-[700] text-slate-900 leading-[1.15] tracking-tight">
              Scale your reputation on <span className="text-[#3956BC]">autopilot.</span>
            </h1>
            
            <p className="text-slate-400 font-normal text-[13px] md:text-[14px] leading-relaxed max-w-md">
              Deploying specialized AI hardware interfaces and high-speed local nodes engineered to intercept consumer feedback streams, manage reviews, and lock down market authority.
            </p>
          </div>

        </div>

        {/* Right Side Section: Main Selection Hub Pricing Box */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-end w-full self-center">
          <div className="w-full max-w-md relative space-y-5 lg:space-y-4">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-50/10 via-transparent to-transparent pointer-events-none" />

            {/* Focused Premium Selection Box */}
            <div className="bg-white border-0.4 border-[#3956BC] rounded-md shadow-[0_20px_50px_-15px_rgba(57,86,188,0.06)] p-5 sm:p-6 md:p-7 relative overflow-hidden transition-all duration-300 hover:shadow-[0_24px_60px_rgba(57,86,188,0.1)]">
              
              {/* Active Standard Badge */}
              <div className="absolute top-0 right-0 bg-[#3956BC]/5 text-[#3956BC] px-3.5 py-1 rounded-bl-xl text-[9px] font-bold uppercase tracking-widest border-l border-b border-blue-100/50">
                Primary Deployment
              </div>

              {/* Header Context */}
              <div className="mb-5 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-1.5 text-[#3956BC] font-bold text-[10px] uppercase tracking-wider mb-1">
                  <Sparkles size={12} className="animate-pulse" />
                  <span>Available Hub</span>
                </div>
             
                
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-[800] tracking-tight text-slate-900">₹399</span>
                  <span className="text-xs font-semibold text-slate-400">/ month</span>
                </div>
              </div>

              {/* Feature Points Content mapped from original array */}
              <div className="space-y-4 mb-6">
                {features.map((item, i) => (
                  <div key={i} className="flex gap-3 items-start group">
                    <div className="mt-0.5 p-1.5 rounded-lg bg-blue-50 text-[#3956BC] shrink-0 transition-all duration-200 group-hover:bg-[#3956BC] group-hover:text-white">
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[13px] font-semibold text-slate-800 tracking-tight leading-none">{item.t}</h4>
                      <p className="text-[11px] text-slate-400 font-normal leading-normal mt-1">{item.d}</p>
                    </div>
                  </div>
                ))}

                {/* Technical Addons Framework Box */}
                <div className="mt-5 pt-4 border-t border-dashed border-slate-200">
                  <div className="bg-slate-50/50 border border-slate-100 p-3.5 rounded-xl flex flex-col gap-2">
                    <div className="flex items-center gap-1.5">
                      <div className="p-0.5 bg-emerald-50 text-emerald-600 rounded-md">
                        <Plus size={10} strokeWidth={3} />
                      </div>
                      <span className="text-[11px] font-bold text-slate-800 tracking-tight uppercase">Add-on: 1 Bulk WhatsApp Msg Suite</span>
                    </div>
                    <p className="text-[11px] text-slate-400 pl-4 leading-normal">Broadcast custom personalized outreach campaigns or loyalty triggers to your entire list with a single click.</p>
                    
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200/40 w-fit ml-4 mt-1">
                      <AlertTriangle size={11} className="shrink-0" />
                      <span>Warning: Volume rates apply.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Implementation Core Button */}
              <button
                type="button"
                onClick={() => selectPlan("basic")}
                disabled={loading === "basic" || loading === "navigating"}
                className="w-full py-4 rounded-xl text-[14px] font-semibold transition-all duration-300 flex items-center justify-center gap-2 bg-[#3956BC] text-white hover:bg-slate-900 shadow-md active:scale-[0.98] disabled:opacity-50 cursor-pointer"
              >
                {loading === "basic" ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : (
                  <>
                    <span>Choose This Plan</span>
                    <ChevronRight size={16} />
                  </>
                )}
              </button>

            </div>

            {/* Account Utilities (Change account / back UI) */}
            <div className="w-full flex flex-col items-center justify-center gap-3 pt-2 text-center pb-8 lg:pb-0">
             
              <div className="text-[10px] font-medium text-slate-300">
                ©️ {new Date().getFullYear()} BrandSync Terminal Access Powerd by Oktacon
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}