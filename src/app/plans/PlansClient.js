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

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { 
//   Crown, Zap, Building2, Loader2, 
//   MessageSquare, QrCode, Smartphone, Languages, 
//   BellRing, LayoutDashboard, History, ShieldCheck,
//   Users, Calendar, BarChart3, FastForward, Headphones, Plus, ArrowLeft, Info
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
//     <main className="min-h-screen bg-[#FDFDFD] px-4 py-6 sm:px-6 md:py-10 font-['Poppins',sans-serif] text-slate-900">
//       <Toaster position="top-center" />
      
//       <div className="max-w-7xl mx-auto">
//         {/* Navigation Header */}
//         <div className="flex justify-between items-center mb-6 md:mb-8">
//           <button 
//             type="button"
//             onClick={handleBackToAuth}
//             className="flex items-center gap-2 text-[12px] font-base text-slate-400 hover:text-[#3956BC] transition-colors group cursor-pointer border-none bg-transparent"
//           >
//             <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
//             {loading === "navigating" ? "Redirecting..." : "Change Account / Back"}
//           </button>
//         </div>

//         {/* Brand Headline Section */}
//         <header className="text-center max-w-2xl mx-auto mb-6 px-2">
//           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#3956BC] text-[12px] font-base mb-3">
//              Revenue Infrastructure
//           </div>
//           <h1 className="text-3xl sm:text-4xl lg:text-5xl font-[700] text-slate-900 mb-2 tracking-tight leading-tight">
//             Choose your <span className="text-[#3956BC]">Review Engine.</span>
//           </h1>
//           <p className="text-[14px] sm:text-[15px] font-base text-slate-400 leading-normal">
//             Automated Retention & Growth for Local Businesses
//           </p>
//         </header>

//         {/* --- CLEAN PROFESSIONAL NOTICE BANNER --- */}
//         <div className="max-w-md mx-auto md:max-w-none mb-8 px-2 sm:px-0">
//           <div className="flex items-start gap-3 bg-amber-50/60 border border-amber-200/70 p-4 rounded-2xl text-amber-900 text-[13px] leading-relaxed">
//             <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
//             <p>
//               <strong>Tier Access:</strong> We are currently activating accounts on the <strong>Basic Plan</strong>. Please complete your initial business profile setup to unlock higher premium automation tiers when they expand shortly.
//             </p>
//           </div>
//         </div>

//         {/* 3-Column Plan Grid — Fully Responsive Stack -> Grid */}
//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch max-w-md mx-auto md:max-w-none px-2 sm:px-0">
          
//           {/* BASIC PLAN (Active & Fully Functional) */}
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

//           {/* PRO PLAN (Locked) */}
//           <PlanCard
//             type="pro" badge="Coming Soon" title="Pro" price="799" icon={<Crown size={18} />}
//             loading={loading === "pro"} onSelect={() => selectPlan("pro")}
//             isLocked={true}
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

//           {/* BUSINESS PLAN (Locked) */}
//           <PlanCard
//             type="business" badge="Coming Soon" title="Business" price="999" icon={<Building2 size={18} />}
//             loading={loading === "business"} onSelect={() => selectPlan("business")}
//             isLocked={true}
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
  
//         {/* Responsive Footer Utility Layout */}
//         <div className="mt-12 bg-slate-50 rounded-3xl p-6 border border-slate-100 max-w-md mx-auto md:max-w-none">
//            <div className="flex flex-col lg:flex-row justify-between items-center gap-6 text-center lg:text-left">
//               <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//                   <ShieldCheck className="text-emerald-500 shrink-0" size={20} />
//                   <div>
//                     <h4 className="text-[14px] font-semibold leading-none">Anti-Spam Protocol</h4>
//                     <p className="text-[12px] text-slate-400 font-base mt-1.5 lg:mt-1">WhatsApp Compliance Shield Active</p>
//                   </div>
//               </div>
//               <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
//                   <History className="text-blue-500 shrink-0" size={20} />
//                   <div>
//                     <h4 className="text-[14px] font-semibold leading-none">99.9% Cloud Uptime</h4>
//                     <p className="text-[12px] text-slate-400 font-base mt-1.5 lg:mt-1">24/7 Monitoring & Syncing</p>
//                   </div>
//               </div>
//               <p className="text-[12px] font-base text-slate-300 sm:mt-2 lg:mt-0">Powered by Oktacon Softwares</p>
//            </div>
//         </div>
//       </div>
//     </main>
//   );
// }

// // Clean, Modern PlanCard Component
// function PlanCard({ title, price, features, highlight, loading, onSelect, icon, badge, plusLine, isLocked }) {
//     return (
//       <div className={`relative flex flex-col p-6 sm:p-8 rounded-3xl bg-white border-2 transition-all duration-300 w-full
//         ${highlight && !isLocked ? 'border-[#3956BC] shadow-xl md:z-20 md:scale-[1.02]' : 'border-slate-100 shadow-sm'}
//         ${isLocked ? 'bg-slate-50/50 border-slate-100' : ''}`}
//       >
        
//         {/* Top Badge */}
//         <div className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-[11px] font-semibold shadow-sm z-10
//           ${isLocked ? 'bg-slate-200 text-slate-600' : highlight ? 'bg-[#3956BC] text-white' : 'bg-slate-100 text-slate-500'}`}
//         >
//             {badge}
//         </div>
  
//         {/* Content Block (Cleanly dimmed using light opacity if locked) */}
//         <div className={`flex flex-col flex-1 ${isLocked ? 'opacity-60' : ''}`}>
//           <div className="mb-6 mt-1">
//             <div className="flex items-center gap-2 mb-2">
//                 <div className={`p-2 rounded-xl shrink-0 ${highlight && !isLocked ? 'bg-blue-50 text-[#3956BC]' : 'bg-slate-50 text-slate-400'}`}>
//                     {icon}
//                 </div>
//                 <span className="text-[14px] font-semibold text-slate-400">{title}</span>
//             </div>
//             <div className="flex items-baseline gap-1">
//               <span className="text-[32px] font-[700] tracking-tighter text-slate-900">₹{price}</span>
//               <span className="text-[12px] font-base text-slate-300">/mo</span>
//             </div>
//           </div>
    
//           <div className="space-y-4 flex-1 mb-6">
//             {plusLine && (
//                 <div className="flex items-center gap-2 pb-1.5 border-b border-slate-100">
//                     <Plus size={12} className="text-emerald-600 shrink-0" strokeWidth={3} />
//                     <span className="text-[12px] font-bold text-emerald-600 tracking-tighter">{plusLine}</span>
//                 </div>
//             )}
    
//             {features.map((item, i) => (
//               <div key={i} className="flex gap-3 items-start">
//                 <div className="mt-0.5 p-1.5 h-fit rounded-lg bg-slate-50 text-slate-400 shrink-0">
//                     {item.icon}
//                 </div>
//                 <div className="flex-1 min-w-0">
//                     <h4 className="text-[14px] font-semibold text-slate-800 tracking-tight leading-tight">{item.t}</h4>
//                     <p className="text-[12px] text-slate-400 font-normal leading-tight mt-1">{item.d}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
  
//         {/* Card Activation Button (Acts as the locked text indicator) */}
//         <button
//           onClick={onSelect}
//           disabled={loading || isLocked}
//           className={`w-full py-4 rounded-xl text-[13px] font-semibold transition-all duration-200 flex items-center justify-center gap-2 mt-auto
//               ${isLocked 
//               ? 'bg-slate-200/80 text-slate-500 cursor-not-allowed' 
//               : highlight 
//               ? 'bg-[#3956BC] text-white hover:bg-slate-900 shadow-md cursor-pointer' 
//               : 'bg-slate-900 text-white hover:bg-[#3956BC] shadow-sm cursor-pointer'
//           } active:scale-95`}
//         >
//           {loading && loading === title.toLowerCase() ? (
//             <Loader2 className="animate-spin" size={16} />
//           ) : isLocked ? (
//             "Coming Soon"
//           ) : (
//             `Activate ${title}`
//           )}
//         </button>
//       </div>
//     );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Crown, Zap, Building2, Loader2, 
  MessageSquare, QrCode, Smartphone, Languages, 
  BellRing, LayoutDashboard, History, ShieldCheck,
  Users, Calendar, BarChart3, FastForward, Headphones, Plus, ArrowLeft, Info
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function PlansClient() {
  const [loading, setLoading] = useState(null);
  const router = useRouter();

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

  return (
    <main className="min-h-screen bg-[#FDFDFD] px-4 py-6 sm:px-6 md:py-10 font-['Poppins',sans-serif] text-slate-900 overflow-x-hidden">
      <Toaster position="top-center" />
      
      <div className="max-w-7xl mx-auto w-full">
        {/* Navigation Header */}
        <div className="flex justify-between items-center mb-6 md:mb-8">
          <button 
            type="button"
            onClick={handleBackToAuth}
            className="flex items-center gap-2 text-[12px] font-medium text-slate-400 hover:text-[#3956BC] transition-colors group cursor-pointer border-none bg-transparent py-1"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            {loading === "navigating" ? "Redirecting..." : "Change Account / Back"}
          </button>
        </div>

        {/* Brand Headline Section */}
        <header className="text-center max-w-2xl mx-auto mb-6 md:mb-8 px-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#3956BC] text-[11px] sm:text-[12px] font-medium mb-3">
             Revenue Infrastructure
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-[700] text-slate-900 mb-2 tracking-tight leading-tight px-2">
            Choose your <span className="text-[#3956BC]">Review Engine.</span>
          </h1>
          <p className="text-[13px] sm:text-[15px] font-normal text-slate-400 leading-normal max-w-sm sm:max-w-none mx-auto">
            Automated Retention & Growth for Local Businesses
          </p>
        </header>

        {/* --- CLEAN PROFESSIONAL NOTICE BANNER --- */}
        <div className="max-w-md mx-auto md:max-w-4xl lg:max-w-none mb-8 px-1 sm:px-0">
          <div className="flex items-start gap-2.5 sm:gap-3 bg-amber-50/60 border border-amber-200/70 p-3 sm:p-4 rounded-2xl text-amber-900 text-[12px] sm:text-[13px] leading-relaxed">
            <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="w-full">
              <strong>Tier Access:</strong> We are currently activating accounts on the <strong>Basic Plan</strong>. Please complete your initial business profile setup to unlock higher premium automation tiers when they expand shortly.
            </p>
          </div>
        </div>

        {/* 3-Column Plan Grid — Upgraded Breakpoints for Mobile, Tablet & Desktop */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch max-w-md mx-auto md:max-w-4xl lg:max-w-none px-1 sm:px-0">
          
          {/* BASIC PLAN (Active & Fully Functional) */}
          <PlanCard
            type="basic" badge="Essential" title="Basic" price="399" icon={<Zap size={18} />}
            loading={loading === "basic"} onSelect={() => selectPlan("basic")}
            features={[
              { icon: <MessageSquare size={13}/>, t: "AI WhatsApp Requests", d: "Auto-timed polite requests sent to customers." },
              { icon: <QrCode size={13}/>, t: "PVC QR Stand", d: "Durable physical stand for your counter." },
              { icon: <Smartphone size={13}/>, t: "NFC business Card", d: "Tap-to-review hardware for feedback." },
              { icon: <Languages size={13}/>, t: "AI Review Architect", d: "Helps customers write 5-star reviews." },
              { icon: <BellRing size={13}/>, t: "Negative Review Shield", d: "Alerts you privately before Google." },
              { icon: <ShieldCheck size={13}/>, t: "Safe-Send Control", d: "No messages sent after hours." }
            ]}
          />

          {/* PRO PLAN (Locked) */}
          <PlanCard
            type="pro" badge="Coming Soon" title="Pro" price="799" icon={<Crown size={16} />}
            loading={loading === "pro"} onSelect={() => selectPlan("pro")}
            isLocked={true}
            plusLine="Everything in Basic Plan +"
            features={[
              { icon: <Users size={13}/>, t: "AI Customer Database", d: "Automatically builds your asset list." },
              { icon: <FastForward size={13}/>, t: "Auto-Revisit Reminders", d: "AI nudges customers to return." },
              { icon: <Calendar size={13}/>, t: "Festival Greetings", d: "AI messages for major holidays." },
              { icon: <History size={13}/>, t: "Continuity System", d: "Ensures review flow never goes dry." },
              { icon: <BarChart3 size={13}/>, t: "Sentiment Insights", d: "AI analysis of love/hate trends." },
              { icon: <MessageSquare size={13}/>, t: "Smart Offer Generator", d: "Run sales with click-to-send AI." }
            ]}
          />

          {/* BUSINESS PLAN (Locked) */}
          <PlanCard
            type="business" badge="Coming Soon" title="Business" price="999" icon={<Building2 size={16} />}
            loading={loading === "business"} onSelect={() => selectPlan("business")}
            isLocked={true}
            plusLine="Everything in Basic & Pro Plan +"
            features={[
              { icon: <FastForward size={13}/>, t: "Set & Forget Auto-Send", d: "Sends campaigns on autopilot." },
              { icon: <Building2 size={13}/>, t: "Multi-Location Hub", d: "Manage 2 branches from 1 dashboard." },
              { icon: <Users size={13}/>, t: "Advanced Segmentation", d: "Target VIPs vs Inactive separately." },
              { icon: <Smartphone size={13}/>, t: "Deep Personalization", d: "Includes Customer Name + History." },
              { icon: <LayoutDashboard size={13}/>, t: "Quarterly ROI Snapshot", d: "Performance consulting report." },
              { icon: <Headphones size={13}/>, t: "Priority-Plus Support", d: "Voice-note assistance queue." }
            ]}
          />
        </div>
  
        {/* Responsive Footer Utility Layout */}
        <div className="mt-12 bg-slate-50 rounded-3xl p-5 sm:p-6 border border-slate-100 max-w-md mx-auto md:max-w-4xl lg:max-w-none px-4 sm:px-6">
           <div className="flex flex-col lg:flex-row justify-between items-center gap-6 text-center lg:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto text-center sm:text-left">
                  <ShieldCheck className="text-emerald-500 shrink-0" size={20} />
                  <div>
                    <h4 className="text-[13px] sm:text-[14px] font-semibold leading-tight text-slate-800">Anti-Spam Protocol</h4>
                    <p className="text-[11px] sm:text-[12px] text-slate-400 font-normal mt-1">WhatsApp Compliance Shield Active</p>
                  </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto text-center sm:text-left">
                  <History className="text-blue-500 shrink-0" size={20} />
                  <div>
                    <h4 className="text-[13px] sm:text-[14px] font-semibold leading-tight text-slate-800">99.9% Cloud Uptime</h4>
                    <p className="text-[11px] sm:text-[12px] text-slate-400 font-normal mt-1">24/7 Monitoring & Syncing</p>
                  </div>
              </div>
              <p className="text-[11px] sm:text-[12px] font-normal text-slate-400 sm:mt-2 lg:mt-0 tracking-wide">Powered by Oktacon Softwares</p>
           </div>
        </div>
      </div>
    </main>
  );
}

// Highly Responsive, Modern PlanCard Component
function PlanCard({ title, price, features, highlight, loading, onSelect, icon, badge, plusLine, isLocked }) {
    return (
      <div className={`relative flex flex-col p-5 sm:p-6 md:p-8 rounded-3xl bg-white border-2 transition-all duration-300 w-full
        ${highlight && !isLocked ? 'border-[#3956BC] shadow-xl md:z-10 md:scale-[1.01]' : 'border-slate-100 shadow-sm'}
        ${isLocked ? 'bg-slate-50/50 border-slate-100' : ''}`}
      >
        
        {/* Top Badge */}
        <div className={`absolute -top-3 left-5 sm:left-6 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold shadow-sm z-10 tracking-tight
          ${isLocked ? 'bg-slate-200 text-slate-600' : highlight ? 'bg-[#3956BC] text-white' : 'bg-slate-100 text-slate-500'}`}
        >
            {badge}
        </div>
  
        {/* Content Block (Cleanly dimmed using light opacity if locked) */}
        <div className={`flex flex-col flex-1 ${isLocked ? 'opacity-65' : ''}`}>
          <div className="mb-5 sm:mb-6 mt-1">
            <div className="flex items-center gap-2 mb-1.5">
                <div className={`p-1.5 sm:p-2 rounded-xl shrink-0 ${highlight && !isLocked ? 'bg-blue-50 text-[#3956BC]' : 'bg-slate-50 text-slate-400'}`}>
                    {icon}
                </div>
                <span className="text-[13px] sm:text-[14px] font-semibold text-slate-400 tracking-tight">{title} Tier</span>
            </div>
            <div className="flex items-baseline gap-0.5">
              <span className="text-2xl sm:text-3xl lg:text-[34px] font-[700] tracking-tighter text-slate-900">₹{price}</span>
              <span className="text-[11px] sm:text-[12px] font-normal text-slate-300">/month</span>
            </div>
          </div>
    
          <div className="space-y-3.5 sm:space-y-4 flex-1 mb-6">
            {plusLine && (
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <Plus size={11} className="text-emerald-600 shrink-0" strokeWidth={3} />
                    <span className="text-[11px] sm:text-[12px] font-bold text-emerald-600 tracking-tight uppercase">{plusLine}</span>
                </div>
            )}
    
            {features.map((item, i) => (
              <div key={i} className="flex gap-2.5 sm:gap-3 items-start">
                <div className="mt-0.5 p-1.5 h-auto rounded-lg bg-slate-50 text-slate-400 shrink-0">
                    {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                    <h4 className="text-[13px] sm:text-[14px] font-semibold text-slate-800 tracking-tight leading-snug">{item.t}</h4>
                    <p className="text-[11px] sm:text-[12px] text-slate-400 font-normal leading-normal mt-0.5">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
  
        {/* Card Activation Button (Acts as the locked text indicator) */}
        <button
          onClick={onSelect}
          disabled={loading || isLocked}
          className={`w-full py-3.5 rounded-xl text-[12px] sm:text-[13px] font-semibold transition-all duration-200 flex items-center justify-center gap-2 mt-auto
              ${isLocked 
              ? 'bg-slate-200/80 text-slate-400 cursor-not-allowed' 
              : highlight 
              ? 'bg-[#3956BC] text-white hover:bg-slate-900 shadow-md cursor-pointer' 
              : 'bg-slate-900 text-white hover:bg-[#3956BC] shadow-sm cursor-pointer'
          } active:scale-[0.98]`}
        >
          {loading && loading === title.toLowerCase() ? (
            <Loader2 className="animate-spin" size={15} />
          ) : isLocked ? (
            "Coming Soon"
          ) : (
            `Activate ${title}`
          )}
        </button>
      </div>
    );
}