

// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { 
//   Zap, MessageSquare, Star, ShieldCheck, 
//   SmartphoneNfc, QrCode, Clock, BarChart3, 
//   FileText, BellRing, Settings2, ShieldAlert,
//   Terminal, Cpu, Check, ArrowRight, Smartphone, 
//   History, PenTool, ExternalLink, Activity,
//   ChevronRight, Sparkles, User, Instagram, Facebook, Globe, MapPin,
//   Send, Shield , CheckCircle2 , business  , Orbit,Package ,CalendarCheck, UserPlus, HeartHandshake, RefreshCcw, Users , Gift
// } from "lucide-react";


// export default function BoosterDashboard({ business, stats, recentReviews ,graphData, benchmark }) {
//   const [currentTime, setCurrentTime] = useState(new Date());
  
//   const brandColor = business?.brandColor || "#50a2ff";


// // 1. Force the plan name to be clean and lowercase
//   const planName = (business?.plan || "basic").toLowerCase().trim();
  
//   // 2. Definitive check
//   const isPro = planName !== "basic";

//   useEffect(() => {
//     // Sync telemetry
//     const timer = setInterval(() => setCurrentTime(new Date()), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   // Log for you to see in the browser console
//   console.log(`[Plan Sync] Mode: ${isPro ? 'PRO/BUSINESS' : 'BASIC'} | Received: ${planName}`);

//   const currentHour = currentTime.getHours();
//   const openHour = parseInt(business?.openTime?.split(":")[0] || "10");
//   const closeHour = parseInt(business?.closeTime?.split(":")[0] || "21");
//   const isAIWake = currentHour >= openHour && currentHour < closeHour;

//   return (
//     <div className="p-3 sm:p-6 space-y-4 sm:space-y-6 font-['Poppins',sans-serif] bg-[#f8fafc] min-h-screen font-normal text-slate-700">



// {/* --- ultra-modern command blade --- */}
// <div className="bg-white border border-slate-200 shadow-slate-100/50 overflow-hidden mb-6 sm:mb-8 group transition-all duration-500 hover:border-slate-300 rounded-md sm:rounded-none">
//   <div className="flex flex-col md:flex-row items-stretch">
    
//     {/* 1. PRIMARY STATUS NODE */}
//     <div className="p-4 sm:p-5 flex items-center gap-3 sm:gap-4 bg-slate-50/50 border-b md:border-b-0 md:border-r border-slate-100 md:min-w-[300px]">
//       <div className="relative shrink-0">
//         <div className={`absolute inset-0 rounded-full animate-ping opacity-20 ${business?.isOnboarded ? 'bg-emerald-500' : 'bg-amber-500'}`} />
//         <div className={`w-3 h-3 rounded-full relative z-10 border-2 border-white shadow-sm ${business?.isOnboarded ? 'bg-emerald-500' : 'bg-amber-500'}`} />
//       </div>
//       <div className="flex flex-col min-w-0">
//         <div className="flex items-center gap-2 flex-wrap">
//           <span className="text-[13px] sm:text-[14px] font-bold text-slate-900 tracking-tight truncate">
//             AI ENGINE: {business?.isOnboarded ? "SYNCED" : "QUEUED"}
//           </span>
//           <div className="px-2 py-1 rounded-xl bg-white border border-slate-200 text-[10px] font-base text-slate-400  tracking-tighter shrink-0">
//             V2.4.0-STABLE
//           </div>
//         </div>
//         <div className="flex items-center gap-1.5 mt-0.5">
//           <Activity size={14} className="text-slate-300 shrink-0" />
//           <span className="text-[10px] text-slate-400 font-medium  tracking-widest truncate">
//             {business?.name || "root"}  infrastructure_active
//           </span>
//         </div>
//       </div>
//     </div>

//     {/* 2. LIVE TELEMETRY (CENTER) */}
//     <div className="flex-1 p-4 sm:p-5 grid grid-cols-3 md:flex md:items-center gap-3 sm:gap-8 justify-around border-b md:border-b-0 border-slate-100">
//       {/* Uptime telemetry */}
//       <div className="flex flex-col gap-1">
//         <span className="text-[10px] sm:text-[11px] font-medium text-slate-300 ">Global Uptime</span>
//         <div className="flex items-center gap-1.5 sm:gap-2">
//             <Zap size={12} className="text-amber-400 shrink-0" />
//             <span className="text-[13px] sm:text-[16px] font-semibold text-slate-700">99.98%</span>
//         </div>
//       </div>

//       {/* Latency telemetry */}
//       <div className="flex flex-col gap-1">
//         <span className="text-[10px] sm:text-[11px] font-medium text-slate-300 ">Signal Latency</span>
//         <div className="flex items-center gap-1.5 sm:gap-2">
//             <Globe size={12} className="text-blue-400 shrink-0" />
//             <span className="text-[13px] sm:text-[16px] font-semibold  text-slate-700">24ms</span>
//         </div>
//       </div>

//       {/* Hardware Status Node */}
//       <div className="flex flex-col gap-1">
//         <span className="text-[10px] sm:text-[11px] font-medium text-slate-300 ">Hardware Node</span>
//         <div className="flex items-center gap-1.5 sm:gap-2">
//             {business?.shippingStatus === "delivered" ? (
//                 <>
//                     <MapPin size={12} className="text-emerald-500 shrink-0" />
//                     <span className="text-[10px] sm:text-[11px] font-bold text-emerald-600 uppercase">Live at Site</span>
//                 </>
//             ) : (
//                 <>
//                     <Package size={12} className="text-slate-400 shrink-0" />
//                     <span className="text-[10px] sm:text-[11px] font-bold text-slate-400 uppercase">In Transit</span>
//                 </>
//             )}
//         </div>
//       </div>
//     </div>

//     {/* 3. CORE INFRA BADGE (RIGHT) */}
//     <div className="p-4 sm:p-5 flex items-center gap-4 bg-slate-900 text-white md:min-w-[220px] relative overflow-hidden group-hover:bg-black transition-colors">
//       {/* Decorative background icon */}
//       <ShieldCheck size={60} className="absolute -right-4 -bottom-4 opacity-10 rotate-12" />
      
//       <div className="relative z-15 w-full flex flex-col items-start md:items-end gap-1">
//         <div className="flex items-center gap-2">
//             <span className="text-[10px] font-base text-slate-200 ">Security Layer 1</span>
//             <ShieldCheck size={12} className="text-blue-400" />
//         </div>
//         <div className="text-[12px] sm:text-[13px] font-medium font-black tracking-tighter flex items-center gap-2">
//           <Cpu size={16} className="animate-pulse"  />
//           NODE_CID: <span className="font-semibold text-blue-100">{business?.id?.toString().padStart(4, '0')}</span>
//         </div>
//       </div>
//     </div>

//   </div>
// </div>     


// {/* --- METRICS HUB: PLAN ADAPTIVE --- */}

//     <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 animate-in fade-in duration-500">
//       <HudCard 
//         label="total reviews" 
//         value={stats?.totalReviews || "0"} 
//         sub="Lifetime Synced" 
//         icon={<MessageSquare size={14}/>} 
//         brandColor={brandColor} 
//       />
//       <HudCard 
//         label="growth velocity" 
//         value={stats?.velocity || "0%"} 
//         sub="Sync Momentum" 
//         icon={<BarChart3 size={14}/>} 
//         brandColor={brandColor} 
//       />
//       <HudCard 
//         label="customer vibe" 
//         value={stats?.sentiment || "n/a"} 
//         sub="AI Perception" 
//         icon={<ShieldCheck size={14}/>} 
//         brandColor={brandColor} 
//       />
//       <HudCard 
//         label="nfc node" 
//         value="active" 
//         sub="NTAG215 Frequency" 
//         icon={<SmartphoneNfc size={14}/>} 
//         brandColor={brandColor} 
//       />
//     </div>

// <div className="w-full">
//   {business?.plan !== "basic" && (
//     /* PRO & BUSINESS VIEW: Only shows if NOT basic */
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 animate-in fade-in slide-in-from-top-4 duration-700">
//       <CustomerAssetNode stats={stats} brandColor={brandColor} />
//       <RevenueRecoveryNode stats={stats} />
//       <RetentionPulse stats={stats} />
//     </div>
//   )}
// </div>







//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
//         <div className="lg:col-span-8 space-y-4 sm:space-y-6 min-w-0">
          
// {/* --- identity & social console --- */}
// <div className="bg-white border border-slate-200  shadow-sm overflow-hidden w-full">
//   {/* header node: matching shield style */}
//   <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between gap-2 flex-wrap">
//     <div className="flex items-center gap-2">
//       <div className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 shrink-0">
//         <User size={16} />
//       </div>
//       <span className="text-[13px] sm:text-[15px] font-[600] text-slate-900 leading-none tracking-tight">
//         business profile synchronization
//       </span>
//     </div>
//     <div className="flex items-center gap-2 sm:gap-3">
//         <SocialBadge icon={<Instagram size={14}/>} link={business?.instagramUrl} brandColor={brandColor} />
//         <SocialBadge icon={<Facebook size={14}/>} link={business?.facebookUrl} brandColor={brandColor} />
//         <SocialBadge icon={<Globe size={14}/>} link={business?.websiteUrl} brandColor={brandColor} />
//     </div>
//   </div>

//   {/* content body: 4-column data grid */}
//   <div className="p-4 sm:p-6">
//     <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 sm:gap-y-8 gap-x-3 sm:gap-x-4">
//       <ConfigBox label="manager identity" value={business?.managerName} />
//       <ConfigBox label="sector category" value={business?.category} />
//       <ConfigBox label="ai language" value={business?.aiLanguage} />
//       <ConfigBox label="node status" value={business?.isVerified ? "verified" : "shield mode"} isStatus />
      
//       <ConfigBox label="wake sequence" value={business?.openTime} />
//       <ConfigBox label="sleep sequence" value={business?.closeTime} />
//       <ConfigBox label="revisit nudge" value={business?.revisitDays ? `${business.revisitDays} days` : "inactive"} />
//       <ConfigBox label="legal entity" value={business?.legalName} />
//     </div>
//   </div>

//   {/* footer detail: technical metadata */}
//   <div className="px-4 sm:px-6 py-3 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
//     <div className="flex items-center gap-4 flex-wrap">
//       <div className="flex items-center gap-1.5">
//         <div className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
//         <span className="text-[10px] font-base text-slate-400 truncate max-w-[200px] sm:max-w-none">"{business?.standTagline}"</span>
//       </div>
//       <div className="flex items-center gap-1.5">
//         <div className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
//         <span className="text-[10px] font-base text-slate-400 uppercase tracking-tighter">node_id: b-0{business?.id}</span>
//       </div>
//     </div>
//     <button className="text-[12px] font-base text-slate-900 hover:text-blue-600 transition-colors">
//       Refresh handshake →
//     </button>
//   </div>
// </div>

//         {/* reputation shield protocol */}
// <div className="bg-white border border-slate-200  shadow-sm overflow-hidden w-full">
//   {/* header node */}
//   <div className="p-4 border-b border-slate-100 bg-amber-50/30 flex items-center justify-between gap-2 flex-wrap">
//     <div className="flex items-center gap-2">
//       <div className="p-1.5 bg-amber-100 rounded-lg text-amber-600 shrink-0">
//         <Shield size={16} />
//       </div>
//       <span className="text-[13px] sm:text-[14px] font-semibold text-slate-900 leading-none tracking-tight">
//         reputation shield protocol
//       </span>
//     </div>
//     <div className="flex items-center gap-2">
//       <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
//       <span className="text-[10px] font-semibold text-amber-600">armed & monitoring</span>
//     </div>
//   </div>

//   {/* content body */}
//   <div className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
//     <div className="flex-1 min-w-0">
//       <div className="flex flex-col gap-1.5">
//         <span className="text-[10px] font-semibold text-slate-400">active interception</span>
//         <p className="text-[12px] text-slate-600 leading-relaxed max-w-2xl font-medium break-words">
//           negative sentiment (1-2 stars) is automatically intercepted before reaching google maps. 
//           instant alerts are dispatched to your whatsapp: 
//           <span className="ml-1 px-2 py-0.5 bg-slate-100 rounded-md font-semibold text-slate-900 inline-block">
//             {business?.whatsappNumber || "node not connected"}
//           </span>
//         </p>
//       </div>
//     </div>

//     {/* alert status indicator */}
//     <div className="relative shrink-0 self-center sm:self-auto">
//       <div className="absolute inset-0 bg-amber-400 rounded-full animate-ping opacity-20" />
//       <div className="relative w-12 h-12 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shadow-sm">
//         <BellRing size={20} />
//       </div>
//     </div>
//   </div>

//   {/* footer detail */}
//   <div className="px-4 sm:px-6 py-3 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
//     <div className="flex items-center gap-4 flex-wrap">
//       <div className="flex items-center gap-1.5">
//         <div className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
//         <span className="text-[10px] font-semibold text-slate-400">latency: 0.4ms</span>
//       </div>
//       <div className="flex items-center gap-1.5">
//         <div className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
//         <span className="text-[10px] font-semibold text-slate-400">bypass protection: active</span>
//       </div>
//     </div>
//     <button className="text-[10px] font-semibold text-slate-900 hover:text-amber-600 transition-colors">
//       test alert system →
//     </button>
//   </div>
// </div>

// {/* --- Growth Pro plan --- */}

// {business?.plan !== "basic" && (
//   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
//     {/* Growth Automation Status */}
//     <div className="bg-slate-900 rounded-md p-4 sm:p-5 text-white flex flex-col justify-between min-h-[180px]">
//       <div className="space-y-4">
//         <div className="flex items-center gap-2 mb-4">
//           <CalendarCheck size={16} className="text-emerald-400" />
//           <span className="text-[12px] font-bold text-slate-400 uppercase tracking-widest">Growth Automations</span>
//         </div>
//         <div className="space-y-2">
//           <div className="flex items-center justify-between text-[11px] font-bold uppercase">
//               <span className="text-slate-400">Festival Greetings</span>
//               <span className={business?.enableFestivalGreetings ? 'text-emerald-400' : 'text-slate-600'}>{business?.enableFestivalGreetings ? 'Active' : 'Disabled'}</span>
//           </div>
//           <div className="flex items-center justify-between text-[11px] font-bold uppercase">
//               <span className="text-slate-400">Dry Spell Protection</span>
//               <span className={business?.enableDrySpellProtection ? 'text-emerald-400' : 'text-slate-600'}>{business?.enableDrySpellProtection ? 'Active' : 'Disabled'}</span>
//           </div>
//           <div className="flex items-center justify-between text-[11px] font-bold uppercase">
//               <span className="text-slate-400">Smart 24h Reminder</span>
//               <span className={business?.enableSmartReminders ? 'text-emerald-400' : 'text-slate-600'}>{business?.enableSmartReminders ? 'Active' : 'Disabled'}</span>
//           </div>
//         </div>
//       </div>
//     </div>

//     {/* AI Database Node */}
//     <div className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 shadow-sm border-t-4 border-emerald-500 flex flex-col justify-between">
//         <div className="flex items-center gap-2">
//           <Users size={16} className="text-emerald-500" />
//           <span className="text-[12px] font-bold text-slate-700 uppercase tracking-widest">AI Database Node</span>
//         </div>
//         <div className="space-y-3 mt-4">
//             <div className="flex justify-between items-center bg-slate-50 p-2 rounded">
//                 <span className="text-[10px] font-bold text-slate-500 uppercase">Total Assets</span>
//                 <span className="text-[14px] font-black text-slate-900">{stats?.customerCount || "0"}</span>
//             </div>
//             <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter leading-tight">Every scan builds your permanent business list for AI reach.</p>
//             <Link href="/dashboard/customers" className="block text-center w-full py-2 border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-colors">
//                 view base
//             </Link>
//         </div>
//     </div>
//   </div>
// )}


// {business?.plan !== "basic" && (
//   <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
    
//     <RetentionHeat brandColor={brandColor} />
    
//   </div>
// )}

// {business?.plan !== "basic" && (
//   <div className="mb-6">
//     <ContentSuite brandColor={brandColor} />
//   </div>
// )}



// {/* --- end of Pro Plan --- */}

// {/* --- Market Intelligence Section (Full Width) --- */}
// <div className="w-full mt-6 sm:mt-8">
//   <MarketIntelligence benchmark={benchmark} brandColor={brandColor} />
// </div>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//              <div className="bg-slate-900 rounded-md p-4 sm:p-5 text-white relative overflow-hidden flex flex-col justify-between min-h-[160px]">
//                 <div className="relative z-10 space-y-4">
//                   <div className="flex items-center gap-2 mb-4">
//                     <PenTool size={16} className="text-[#2bd4e4]" />
//                     <span className="text-[12px] font-semibold text-slate-400">review architect</span>
//                   </div>
//                   <p className="text-[12px] text-slate-300 leading-relaxed font-medium">
//                     landing page ai is assisting customers with nlp starters to convert satisfaction into 5-star signals.
//                   </p>
//                 </div>
//                 <div className="mt-4 flex items-center gap-2 text-[10px] text-emerald-400 bg-white/5 p-2 rounded border border-white/5">
//                     <Activity size={12} /> engine load: 0.02% // status: optimized
//                 </div>
//              </div>

//              <div className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 shadow-sm flex flex-col justify-between">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-2">
//                     <MessageSquare size={16} style={{ color: brandColor }} />
//                     <span className="text-[12px] font-semibold text-slate-700">ai reply drafts</span>
//                   </div>
//                   <Sparkles size={14} className="text-amber-400" />
//                 </div>
//                 <div className="my-3 p-3 bg-slate-50 rounded text-[11px] text-slate-500 font-medium leading-relaxed" style={{ borderLeft: `2px solid ${brandColor}` }}>
//                    "thank you for choosing {business?.name || 'us'}! we're thrilled you enjoyed our services."
//                 </div>
//                 <button 
//                   className="w-full py-2 text-white text-[12px] font-semibold rounded transition-all active:scale-95 hover:brightness-110"
//                   style={{ backgroundColor: brandColor }}
//                 >
//                    copy reply draft
//                 </button>
//              </div>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//             <div className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 shadow-sm">
//               <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
//                  <div className="flex items-center gap-2">
//                    <Send size={16} style={{ color: brandColor }} />
//                    <span className="text-[12px] font-semibold text-slate-700">Manual Node Trigger</span>
//                  </div>
//                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${isAIWake ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
//                    {isAIWake ? 'Live: Instant Send' : 'Queued: Safe-Send Mode'}
//                  </span>
//               </div>
//               <div className="flex flex-col sm:flex-row gap-2">
//                  <input 
//                    placeholder="Customer WhatsApp" 
//                    className="flex-1 bg-slate-50 border border-slate-100 p-2 rounded text-[12px] outline-none w-full" 
//                  />
//                  <button 
//                    style={{ backgroundColor: brandColor }}
//                    className="px-4 py-2 text-white text-[11px] font-semibold rounded w-full sm:w-auto"
//                  >
//                    Request
//                  </button>
//               </div>
//               <p className="text-[9px] text-slate-400 mt-3 italic">
//                 *System waits 30 mins (Cool-down) then sends via NLP-Engine.
//               </p>
//             </div>

//             <div className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 shadow-sm flex items-center justify-between gap-3">
//               <div className="flex items-start gap-3 min-w-0">
//                  <div className="p-2 rounded bg-amber-50 text-amber-500 shrink-0">
//                    <ShieldAlert size={18} />
//                  </div>
//                  <div className="min-w-0">
//                    <p className="text-[12px] font-semibold text-slate-700">Reputation Shield</p>
//                    <p className="text-[10px] text-slate-400 leading-tight">Intercepting negative intent before Google Maps.</p>
//                  </div>
//               </div>
//               <div className="text-right shrink-0">
//                  <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-tighter">Armed</p>
//                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full ml-auto mt-1 animate-pulse" />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* --- right column --- */}
//         <div className="lg:col-span-4 space-y-4 sm:space-y-6 min-w-0">
          
          
          
// {/* logistics & hardware telemetry */}

// {/* hardware infrastructure lifecycle */}
// <div className="bg-white border border-slate-200 overflow-hidden w-full">
//   {/* header node */}
//   <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between gap-2 flex-wrap">
//     <div className="flex items-center gap-2">
//       <div className="p-1.5 bg-white border border-slate-200 rounded-lg text-slate-400 shrink-0">
//         <QrCode size={16} style={{ color: brandColor }} />
//       </div>
//       <span className="text-[13px] sm:text-[14px] font-semibold text-slate-900 leading-none tracking-tight">
//         hardware infrastructure lifecycle
//       </span>
//     </div>

//     {/* Only show status pulse if NOT fully completed */}
//     {!(business?.isPrinting && business?.isEncoded && business?.isOnboarded) && (
//       <div className="flex items-center gap-1.5">
//         <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${business?.isPrinting && business?.isEncoded ? 'bg-emerald-500' : 'bg-amber-500'}`} />
//         <span className="text-[11px] font-base text-slate-400">
//           status : <span className="text-emerald-500">{business?.shippingStatus || "in-production"}</span>
//         </span>
//       </div>
//     )}
//   </div>

//   {/* content body */}
//   <div className="p-4 sm:p-6">
//     {/* ⚡ LOGIC: IF ALL COMPLETED -> SHOW REORDER SCREEN */}
//     {business?.isPrinting && business?.isEncoded && business?.isOnboarded ? (
//       <div className="flex flex-col items-center text-center py-2 animate-in fade-in zoom-in duration-500">
//         <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 border border-emerald-100 mb-3">
//           <CheckCircle2 size={24} />
//         </div>
//         <h4 className="text-[14px] font-semibold text-slate-900">hardware deployed</h4>
//         <p className="text-[11px] text-slate-400 mt-1 mb-4">Your physical nodes are active and synchronized.</p>
        
//         <button 
//           onClick={async () => {
//             const res = await fetch('/api/user/request-stand', { 
//               method: 'POST', 
//               body: JSON.stringify({ businessId: business.id })
//             });
//             if(res.ok) window.location.reload(); 
//           }}
//           className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[11px] font-bold hover:bg-black transition-all cursor-pointer shadow-lg shadow-slate-200 w-full sm:w-auto"
//         >
//           order replacement standy
//         </button>
//       </div>
//     ) : (
//       /* ⚡ ELSE -> SHOW HORIZONTAL TRACKER */
//       <div className="grid grid-cols-3 w-full relative">
//         <div className="absolute top-3.5 left-0 w-full h-[2px] bg-slate-100 z-0" />
        
//         <TrackStep 
//           label="pvc stand" 
//           status={business?.isPrinting ? "completed" : "printing"} 
//           sub="4x6 durable" 
//           done={business?.isPrinting} 
//           brandColor={brandColor} 
//         />
        
//         <TrackStep 
//           label="smart card" 
//           status={business?.isEncoded ? "completed" : "encoded"} 
//           sub="nfc node" 
//           done={business?.isEncoded} 
//           brandColor={brandColor} 
//         />
        
//         <TrackStep 
//           label="onboarding" 
//           status={business?.isOnboarded ? "completed" : "queued"} 
//           sub="strategy" 
//           done={business?.isOnboarded} 
//           brandColor={brandColor} 
//         />
//       </div>
//     )}
//   </div>
// </div>
//           <div className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 shadow-sm">
//              <div className="flex items-center gap-2 mb-4">
//                 <Send size={16} style={{ color: brandColor }} />
//                 <span className="text-[12px] font-semibold text-slate-700">manual request trigger</span>
//              </div>
//              <div className="space-y-3">
//                 <input placeholder="whatsapp number" className="w-full h-9 px-3 bg-slate-50 rounded border border-slate-100 text-[12px] outline-none focus:ring-1" style={{ '--tw-ring-color': brandColor }} />
//                 <button 
//                   className="w-full h-9 text-white text-[11px] font-semibold rounded hover:brightness-110 transition-all shadow-sm"
//                   style={{ backgroundColor: brandColor }}
//                 >
//                   send request
//                 </button>
//              </div>
//           </div>

//           <div className="rounded-md p-5 sm:p-6 text-white shadow-lg relative overflow-hidden" style={{ backgroundColor: brandColor }}>
//              <div className="relative z-10 space-y-3">
//                 <div className="flex justify-between items-start">
//                     <FileText size={20} />
//                     <span className="text-[10px] font-semibold bg-white/20 px-2 py-0.5 rounded">jan report</span>
//                 </div>
//                 <h4 className="text-[14px] font-semibold">monthly ai roi summary</h4>
//                 <p className="text-[11px] text-white/90 leading-relaxed font-medium">
//                   growth velocity is stable. ranking predicted to rise by 12.2% this month.
//                 </p>
//                 <button className="w-full py-2 bg-white text-slate-900 text-[12px] font-semibold rounded hover:bg-slate-50 transition-colors">
//                     download report
//                 </button>
//              </div>
//              <Activity size={100} className="absolute -bottom-8 -right-8 text-white opacity-10" />
//           </div>

// {/* --- Growth Pro plan --- */}
// {business?.plan !== "basic" && (
//   <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6">
//     <RevenueRecoveryNode stats={stats} brandColor={brandColor} />
   
//     <GhostwriterStatus />
//     <FestivalSchedule brandColor={brandColor} />
//   </div>
// )}
// {business?.plan !== "basic" && (
//   <div className=" gap-6 mb-12">
//     <div className="">
//       <SmartOutreachSequence />
//     </div>
//     <div className="mt-6">
//       <SentimentIQ />
//     </div>
//   </div>
// )}

// {/* --- end of right Pro Plan column --- */}

//         </div>
//       </div>
//     </div>
//   );
// }
// function MarketIntelligence({ benchmark, brandColor }) {
//   const isLeading = benchmark.userRate >= benchmark.industryRate;
//   const potentialGain = 85 - benchmark.userRate;

//   return (
//     <div className="bg-white border border-slate-200  p-4 sm:p-6 shadow-sm w-full">
//       {/* Header Area */}
//       <div className="flex items-center justify-between mb-6 gap-2 flex-wrap">
//         <div className="flex items-center gap-2">
//           <div className="p-1.5 bg-slate-900 rounded-lg text-white shrink-0">
//             <Globe size={16} />
//           </div>
//           <div>
//             <h3 className="text-[13px] sm:text-[14px] font-semibold text-slate-900 leading-none">Market intelligence</h3>
//             <p className="text-[10px] text-slate-400 font-base mt-1">
//               Real-time {benchmark.category} sector analysis
//             </p>
//           </div>
//         </div>
        
//         <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
//           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
//           <span className="text-[10px] font-base text-emerald-600">market sync live</span>
//         </div>
//       </div>

//       {/* Main Content Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        
//         {/* Column 1: Core Metrics */}
//         <div className="space-y-5 py-2">
//           <div className="space-y-2">
//             <div className="flex justify-between items-end">
//               <div>
//                 <span className="text-[14px] font-semibold text-slate-900 leading-none">{benchmark.userRate}%</span>
//                 <p className="text-[12px] text-slate-400 font-base mt-1">node efficiency</p>
//               </div>
//               <span className="text-[12px] font-semibold text-emerald-500">top 15%</span>
//             </div>
//             <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
//               <div 
//                 className="h-full rounded-full transition-all duration-1000" 
//                 style={{ width: `${benchmark.userRate}%`, backgroundColor: brandColor }} 
//               />
//             </div>
//           </div>

//           <div className="space-y-2">
//             <div className="flex justify-between items-end">
//               <div>
//                 <span className="text-[14px] font-semibold text-slate-500 leading-none">{benchmark.industryRate}%</span>
//                 <p className="text-[12px] text-slate-300 font-base mt-1">sector benchmark</p>
//               </div>
//             </div>
//             <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
//               <div 
//                 className="h-full bg-slate-200" 
//                 style={{ width: `${benchmark.industryRate}%` }} 
//               />
//             </div>
//           </div>
//         </div>

//         {/* Column 2: Growth Insight */}
//         <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 flex flex-col justify-center">
//            <p className="text-[13px] font-medium text-slate-400">growth forecast</p>
//            <div className="mt-1">
//               <span className="text-[16px] font-semibold text-green-900 leading-none">
//                 {potentialGain > 0 ? `+${potentialGain}%` : 'Peak'}
//               </span>
//               <p className="text-[12px] text-slate-500 mt-1 font-base">
//                 Potential capture lift available from your current foot traffic.
//               </p>
//            </div>
//         </div>

//         {/* Column 3: Actionable Node */}
//         <div className={`p-5 rounded-2xl border flex flex-col justify-between ${isLeading ? 'bg-emerald-50/30 border-emerald-100' : 'bg-amber-50/30 border-amber-100'}`}>
//           <div className="flex items-center gap-2 mb-2">
//             <Zap size={14} className={isLeading ? 'text-emerald-500' : 'text-amber-500'} />
//             <span className={`text-[12px] font-semibold ${isLeading ? 'text-emerald-600' : 'text-amber-600'}`}>
//               {isLeading ? 'market leader' : 'performance gap detected'}
//             </span>
//           </div>

//           <p className={`text-[12px] font-base leading-normal ${isLeading ? 'text-emerald-200' : 'text-amber-800'}`}>
//             {isLeading 
//               ? `Your infrastructure is outperforming the average. Maintain lead by refreshing review chips monthly.`
//               : `Regional competitors are capturing more signals. We recommend deploying the fast-response strategy.`
//             }
//           </p>

//           <button className="mt-4 w-full py-2 bg-white border border-slate-200 rounded-xl text-[12px] font-semibold text-slate-600 hover:text-slate-900 transition-colors shadow-sm">
//             unlock sector audit
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// function HudCard({ label, value, sub, icon, brandColor }) {
//   const isNeutral = value === "0" || value === "n/a" || value === "0%";

//   return (
//     <div className="bg-white p-3 sm:p-5  border border-slate-200 shadow-sm transition-all hover:border-slate-300 group cursor-default">
      
//       {/* Top Row: Icon + Label */}
//       <div className="flex items-center gap-2 mb-3">
//         <div 
//           className="w-10 h-10 sm:w-13 sm:h-13 shrink-0 flex items-center justify-center rounded-lg transition-colors"
//           style={{ 
//             backgroundColor: isNeutral ? '#F8FAFC' : `${brandColor}12`,
//             color: isNeutral ? '#CBD5E1' : brandColor,
//           }}
//         >
//           {icon}
//         </div>
//         <p className="text-[12px] sm:text-[14px] font-bold text-slate-400   leading-none">
//           {label}
//         </p>
//       </div>

//       {/* Bottom Row: Value + Subtext Side-by-Side */}
//       <div className="flex items-baseline gap-2 mt-2 flex-wrap">
//         <span className="text-[13px] sm:text-[14px] font-semibold text-slate-900 tracking-tight leading-none">
//           {value}
//         </span>
//         <span className="text-[10px] text-slate-400 font-medium tracking-tight whitespace-nowrap">
//           {sub}
//         </span>
//       </div>

//       {/* Infrastructure Mini Accent */}
//       {!isNeutral && (
//         <div className="mt-2 h-1 w-6 rounded-full opacity-30" style={{ backgroundColor: brandColor }} />
//       )}
//     </div>
//   );
// }

// function ConfigBox({ label, value, isStatus = false }) {
//   return (
//     <div className="flex flex-col gap-1.5 min-w-0">
//       <span className="text-[12px] sm:text-[13px] font-medium text-slate-300 capitalize">{label}</span>
//       <div className="flex items-center gap-2 min-w-0">
//         {isStatus && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />}
//         <span className={`text-[12px] sm:text-[13px] font-medium mb-2 truncate  ${isStatus ? 'text-emerald-600' : 'text-slate-900'}`}>
//           {value || "pending config"}
//         </span>
//       </div>
//     </div>
//   );
// }

// function SocialBadge({ icon, link, brandColor }) {
//   const isActive = Boolean(link);
//   return (
//     <a 
//       href={link || "#"} 
//       target="_blank"
//       className={`w-8 h-8 flex items-center justify-center rounded-xl border transition-all shrink-0 ${
//         isActive ? 'bg-white border-slate-200 hover:border-slate-300 shadow-sm' : 'bg-slate-50 border-slate-100 opacity-40 grayscale pointer-events-none'
//       }`}
//     >
//       <span style={{ color: isActive ? brandColor : '#cbd5e1' }}>{icon}</span>
//     </a>
//   );
// }

// function TrackStep({ label, status, sub, done, brandColor }) {
//   return (
//     <div className="flex flex-col items-center text-center relative z-10 px-1 sm:px-2">
//       {/* High-Tech Indicator */}
//       <div className="relative mb-4 shrink-0">
//         {done && (
//           <div 
//             className="absolute inset-0 rounded-full animate-ping opacity-20" 
//             style={{ backgroundColor: brandColor }} 
//           />
//         )}
        
//         <div 
//           className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all duration-700 ${
//             done ? 'shadow-lg' : 'bg-white border-slate-100'
//           }`}
//           style={{ 
//             backgroundColor: done ? brandColor : '#ffffff', 
//             borderColor: done ? brandColor : '#f1f5f9',
//             boxShadow: done ? `0 0 12px ${brandColor}40` : 'none'
//           }} 
//         >
//           {done ? (
//             <Check size={14} className="text-white stroke-[3]" />
//           ) : (
//             <div className="w-2 h-2 rounded-full bg-slate-200" />
//           )}
//         </div>
//       </div>
      
//       {/* Text Content */}
//       <div className="space-y-1">
//         <p className={`text-[11px] sm:text-[13px] font-semibold capitalize leading-none ${done ? 'text-slate-900' : 'text-slate-400'}`}>
//           {label}
//         </p>
//         <p className="text-[9px] sm:text-[11px] mt-2 text-slate-400 capitalize font-base leading-none">
//           {sub}
//         </p>
//         <p 
//           className="text-[9px] sm:text-[11px] capitalize font-medium mt-2 inline-block px-1.5 sm:px-2 py-0.5 rounded-md border" 
//           style={{ 
//             color: done ? brandColor : '#cbd5e1',
//             backgroundColor: done ? `${brandColor}10` : 'transparent',
//             borderColor: done ? `${brandColor}20` : 'transparent'
//           }}
//         >
//           {status}
//         </p>
//       </div>
//     </div>
//   );
// }


// {/* --- Pro Plans component --- */}

// function GhostwriterStatus() {
//   return (
//     <div className="bg-emerald-50 border border-emerald-100 rounded-md p-4 flex items-center gap-3 sm:gap-4">
//       <div className="p-2 bg-emerald-500 rounded-lg text-white shrink-0">
//         <PenTool size={18} />
//       </div>
//       <div className="flex-1 min-w-0">
//         <p className="text-[11px] font-black text-emerald-700 uppercase tracking-widest leading-none">AI Ghostwriter Active</p>
//         <p className="text-[10px] text-emerald-600 mt-1 font-medium">Currently drafting responses for 4 new reviews.</p>
//       </div>
//       <button className="text-[10px] font-bold text-emerald-700 underline uppercase tracking-tighter shrink-0">Review All</button>
//     </div>
//   );
// }
// function RetentionHeat({ brandColor }) {
//   return (
//     <div className="bg-white border border-slate-200 rounded-md p-4 sm:p-5 shadow-sm">
//       <div className="flex items-center justify-between mb-4">
//         <div className="flex items-center gap-2">
//           <Orbit size={16} style={{ color: brandColor }} />
//           <span className="text-[11px] sm:text-[12px] font-bold text-slate-700 uppercase tracking-widest">Retention Heat</span>
//         </div>
//         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
//       </div>
//       <div className="h-24 w-full flex items-end gap-1 px-1">
//         {[40, 70, 45, 90, 65, 80, 30, 90, 50, 75, 40, 60].map((h, i) => (
//           <div 
//             key={i} 
//             className="flex-1 rounded-t-sm transition-all hover:opacity-80" 
//             style={{ height: `${h}%`, backgroundColor: h > 70 ? brandColor : '#e2e8f0' }} 
//           />
//         ))}
//       </div>
//       <p className="text-[9px] text-slate-400 mt-3 text-center uppercase font-bold tracking-widest">AI Prediction: Peak visit surge in 48 hours</p>
//     </div>
//   );
// }

// function FestivalSchedule({ brandColor }) {
//   const upcoming = [
//     { event: "Republic Day", date: "Jan 26", status: "AI Ready" },
//     { event: "Holi", date: "Mar 14", status: "Drafting" }
//   ];

//   return (
//     <div className="bg-slate-900 rounded-md p-4 sm:p-5 text-white border border-slate-800">
//       <div className="flex items-center gap-2 mb-4">
//         <Gift size={16} className="text-emerald-400" />
//         <span className="text-[11px] sm:text-[12px] font-bold text-slate-400 uppercase tracking-widest">Seasonal Outreach</span>
//       </div>
//       <div className="space-y-3">
//         {upcoming.map((item, idx) => (
//           <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-2 gap-2">
//             <div className="min-w-0">
//               <p className="text-[11px] font-bold truncate">{item.event}</p>
//               <p className="text-[9px] text-slate-500">{item.date}</p>
//             </div>
//             <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase font-bold shrink-0">
//               {item.status}
//             </span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// function ContentSuite({ brandColor }) {
//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//       {/* Offer Generator */}
//       <div className="bg-slate-50 border border-slate-200 p-4 sm:p-5 rounded-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
//         <div className="flex items-center gap-4 min-w-0">
//            <div className="p-3 bg-white rounded-lg border border-slate-200 text-slate-400 shrink-0">
//               <Zap size={20} />
//            </div>
//            <div className="min-w-0">
//               <p className="text-[12px] font-bold text-slate-700 uppercase tracking-widest">Offer Generator</p>
//               <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Boost slow hours with AI-safe messages.</p>
//            </div>
//         </div>
//         <button className="px-5 py-2 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded shadow-lg w-full sm:w-auto shrink-0">Generate</button>
//       </div>

//       {/* Contextual Replies */}
//       <div className="bg-emerald-50 border border-emerald-100 p-4 sm:p-5 rounded-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
//         <div className="flex items-center gap-4 min-w-0">
//            <div className="p-3 bg-white rounded-lg border border-emerald-100 text-emerald-500 shrink-0">
//               <MessageSquare size={20} />
//            </div>
//            <div className="min-w-0">
//               <p className="text-[12px] font-bold text-emerald-800 uppercase tracking-widest">Context AI Replies</p>
//               <p className="text-[10px] text-emerald-600 uppercase font-bold tracking-tighter">AI reading review content for human responses.</p>
//            </div>
//         </div>
//         <div className="flex items-center gap-2 shrink-0">
//            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
//            <span className="text-[10px] font-black text-emerald-700 uppercase">Armed</span>
//         </div>
//       </div>
//     </div>
//   );
// }

// function SentimentIQ() {
//   return (
//     <div className="bg-white border border-slate-200 p-4 sm:p-6 shadow-sm rounded-md">
//       <div className="flex items-center gap-2 mb-6">
//         <HeartHandshake size={18} className="text-pink-500" />
//         <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-900 uppercase tracking-widest">Sentiment IQ (NLP)</h3>
//       </div>
//       <div className="space-y-5">
//          <VibeBar label="Staff Behavior" score={92} color="#10B981" />
//          <VibeBar label="Waiting Time" score={64} color="#F59E0B" />
//          <VibeBar label="Product Quality" score={88} color="#10B981" />
//       </div>
//       <div className="mt-8 p-3 bg-slate-50 border-l-2 border-slate-200 italic">
//         <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
//           "AI Intelligence: 85% of positive reviews mention 'Fast delivery' and 'Polite staff'. Wait-time mentions increased by 4%."
//         </p>
//       </div>
//     </div>
//   );
// }

// function SmartOutreachSequence() {
//   return (
//     <div className="bg-white border border-slate-200 p-4 sm:p-6 shadow-sm rounded-md">
//       <div className="flex items-center justify-between mb-6 gap-2 flex-wrap">
//         <div className="flex items-center gap-2">
//           <CalendarCheck size={18} className="text-[#10B981]" />
//           <h3 className="text-[13px] sm:text-[14px] font-bold text-slate-900 uppercase tracking-widest">Smart Outreach Sequence</h3>
//         </div>
//         <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Next 60 Days</span>
//       </div>
      
//       <div className="space-y-3">
//          <SequenceItem event="Republic Day Node" date="Jan 26" status="AI DRAFTING" active />
//          <SequenceItem event="Valentine's Flash Sale" date="Feb 14" status="QUEUED" />
//          <SequenceItem event="Maha Shivratri Greeting" date="Feb 26" status="QUEUED" />
//       </div>

//       <div className="mt-6 pt-6 border-t border-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
//          <p className="text-[10px] text-slate-400 font-medium uppercase italic">AI generates drafts 48h before event.</p>
//          <button className="text-[11px] font-bold text-[#10B981] uppercase underline tracking-tighter">Approval Console →</button>
//       </div>
//     </div>
//   );
// }


// /* --- PRO SUPPORTING ATOMS --- */

// function SequenceItem({ event, date, status, active = false }) {
//   return (
//     <div className={`flex items-center justify-between p-3 border gap-2 ${active ? 'border-emerald-500 bg-emerald-50/20' : 'border-slate-100 bg-white'}`}>
//       <div className="flex items-center gap-3 min-w-0">
//         <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${active ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
//         <div className="min-w-0">
//           <p className="text-[12px] font-bold text-slate-700 uppercase tracking-tight truncate">{event}</p>
//           <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{date}</p>
//         </div>
//       </div>
//       <span className={`text-[9px] font-black px-2 py-1 rounded border shrink-0 ${active ? 'text-emerald-500 border-emerald-500' : 'text-slate-300 border-slate-100'} uppercase`}>
//         {status}
//       </span>
//     </div>
//   );
// }

// function VibeBar({ label, score, color }) {
//   return (
//     <div className="space-y-1.5">
//       <div className="flex justify-between items-end uppercase font-bold tracking-tighter text-[10px]">
//         <span className="text-slate-400">{label}</span>
//         <span style={{ color }}>{score}% Positive</span>
//       </div>
//       <div className="h-1.5 w-full bg-slate-50 border border-slate-100 rounded-full overflow-hidden">
//         <div className="h-full transition-all duration-1000" style={{ width: `${score}%`, backgroundColor: color }} />
//       </div>
//     </div>
//   );
// }

// function CustomerAssetNode({ stats, brandColor }) {
//   return (
//     <div className="bg-white border border-slate-200 p-4 sm:p-5 shadow-sm border-t-4 border-emerald-500">
//       <div className="flex items-center justify-between mb-4">
//         <div className="flex items-center gap-2">
//           <Users size={16} className="text-emerald-500" />
//           <span className="text-[11px] sm:text-[12px] font-bold text-slate-700 uppercase tracking-widest">Customer Assets</span>
//         </div>
//         <div className="px-2 py-0.5 bg-emerald-50 text-emerald-600 text-[9px] font-black rounded uppercase shrink-0">Synced</div>
//       </div>
//       <div className="space-y-4">
//         <div className="flex justify-between items-baseline">
//           <span className="text-[24px] sm:text-[28px] font-black text-slate-900 leading-none">{stats?.customerCount || "0"}</span>
//           <span className="text-[10px] font-bold text-emerald-500">Permanent Base</span>
//         </div>
//         <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter leading-tight">
//           Unique identities captured for repeat triggers & seasonal reach.
//         </p>
//       </div>
//     </div>
//   );
// }



// function RevenueRecoveryNode({ stats }) {
//   return (
//     <div className="bg-white border border-slate-200 p-4 sm:p-5 shadow-sm">
//       <div className="flex items-center gap-2 mb-4">
//         <ShieldCheck size={16} className="text-[#10B981]" />
//         <span className="text-[11px] sm:text-[12px] font-bold text-slate-700 uppercase tracking-widest">Shield Protocol</span>
//       </div>
//       <div className="space-y-4">
//         <div className="flex justify-between items-baseline">
//           <span className="text-[24px] sm:text-[28px] font-black text-slate-900 leading-none">₹{stats?.recoveredRevenue || "0"}</span>
//           <span className="text-[10px] font-bold text-slate-400">ROI Saved</span>
//         </div>
//         <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter leading-tight">
//           Estimated value of negative sentiment intercepted privately.
//         </p>
//       </div>
//     </div>
//   );
// }

// function RetentionPulse({ stats }) {
//   return (
//     <div className="bg-slate-900 p-4 sm:p-5 text-white shadow-lg relative overflow-hidden rounded-md">
//       <History size={80} className="absolute -right-4 -bottom-4 opacity-5 rotate-12" />
//       <div className="relative z-10 space-y-4">
//         <div className="flex items-center gap-2">
//           <RefreshCcw size={16} className="text-emerald-400" />
//           <span className="text-[11px] sm:text-[12px] font-bold text-slate-400 uppercase tracking-widest">Repeat Cycle</span>
//         </div>
//         <div className="flex items-center gap-4">
//            <div className="flex flex-col">
//               <span className="text-[18px] sm:text-[20px] font-black">{stats?.repeatTriggersSent || "0"}</span>
//               <span className="text-[9px] font-bold text-slate-500 uppercase">Invites</span>
//            </div>
//            <div className="h-8 w-px bg-slate-800" />
//            <div className="flex flex-col">
//               <span className="text-[18px] sm:text-[20px] font-black text-emerald-400">Active</span>
//               <span className="text-[9px] font-bold text-slate-500 uppercase">Status</span>
//            </div>
//         </div>
//         <p className="text-[9px] text-slate-500 uppercase tracking-tighter font-medium">AI is inviting old customers back to your shop.</p>
//       </div>
//     </div>
//   );
// }

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Zap, MessageSquare, Star, ShieldCheck, 
  QrCode, Activity, ExternalLink, Smartphone, 
  Megaphone, Users, RefreshCw, Sparkles, TrendingUp, ChevronRight
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';

export default function BoosterDashboard({ business }) {
  const [greeting, setGreeting] = useState("Welcome");
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState(null);

  const brandColor = business?.brandColor || "#10B981";
  const businessName = business?.businessName || business?.legalName || "Your Business";
  const planName = (business?.plan || "basic").toLowerCase().trim();
  const isPro = planName !== "basic";

  // Real-time Fetcher
  const fetchRealData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/dashboard/metrics');
      if (res.ok) {
        const data = await res.json();
        setMetrics(data);
      }
    } catch (error) {
      console.error("Failed to fetch real-time metrics", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial Setup
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");

    fetchRealData();
  }, []);

  // Filter for only the last 5 days
  const fiveDayData = metrics?.chartData ? metrics.chartData.slice(-5) : [];

  // --- NEW: Date & Expiration Logic ---
  const startDate = business?.currentPeriodStart ? new Date(business.currentPeriodStart) : null;
  const endDate = business?.currentPeriodEnd ? new Date(business.currentPeriodEnd) : null;
  
  let daysRemaining = null;
  if (endDate) {
    const diffTime = endDate.getTime() - new Date().getTime();
    daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }
  
  const formatDate = (date) => date ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
  // ------------------------------------

  return (
    <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8 space-y-8 font-['Poppins',sans-serif] bg-[#f8fafc] min-h-screen text-slate-700 selection:bg-blue-100 selection:text-blue-900">
      
      {/* 🌟 PREMIUM HERO BANNER */}
      <div className="relative overflow-hidden bg-white border border-slate-200 rounded-[2rem] p-6 sm:p-8 shadow-sm">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 rounded-full blur-[100px] opacity-20 pointer-events-none" style={{ backgroundColor: brandColor }}></div>
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-lg shadow-sm">
                {planName} Plan
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Live DB Sync
              </span>

                 {/* 🔥 NEW: Purchase, Expiry, and Countdown Warning Badge */}
              {endDate && startDate && (
                <span className={`px-3 py-1 text-[10px] font-base shadow-sm flex items-center gap-1.5
                  ${daysRemaining <= 5 
                    ? 'bg-red-50 text-red-600 border-red-200 animate-pulse' 
                    : 'bg-white text-sky-500 border-slate-200'}`}
                >
                  {daysRemaining <= 5 && daysRemaining > 0 
                    ? `⚠️ ${daysRemaining} Days to expire (${formatDate(endDate)})` 
                    : daysRemaining === 0 
                      ? `⚠️ Expires Today` 
                      : `Purchased: ${formatDate(startDate)} • Expires: ${formatDate(endDate)}`
                  }
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              {greeting}, <span style={{ color: brandColor }}>{businessName}</span>.
            </h1>
            <p className="text-sm font-medium text-slate-500 mt-2 max-w-xl leading-relaxed">
              Your intelligent command center. Monitor real-time analytics, intercept negative feedback, and launch campaigns from a single dashboard.
            </p>
          </div>
          
          
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={fetchRealData}
              disabled={loading}
              className="flex-1 sm:flex-none px-5 py-3 bg-white border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Sync Data
            </button>
            <a 
              href={`/p/${business?.slug || 'card'}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-none px-5 py-3 text-white font-semibold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 hover:opacity-90 hover:shadow-lg hover:-translate-y-0.5"
              style={{ backgroundColor: brandColor }}
            >
              Live Site <ExternalLink size={16} />
            </a>
            
          </div>

          
        </div>
      </div>

      {/* 🚀 QUICK LAUNCHPAD */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Zap size={18} className="text-amber-500" />
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Quick Launchpad</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <ModuleCard href="/dashboard/whatsapp-hub" icon={<MessageSquare size={20}/>} title="WhatsApp Hub" desc="Broadcasts & CRM" color="#10B981" />
          <ModuleCard href="/dashboard/ai-manager" icon={<Sparkles size={20}/>} title="AI Manager" desc="Daily Strategy" color="#6366F1" />
          <ModuleCard href="/dashboard/reviews" icon={<Star size={20}/>} title="AI Reviews" desc="Reputation Control" color="#F59E0B" />
          <ModuleCard href="/dashboard/brandpost" icon={<Megaphone size={20}/>} title="Brand Studio" desc="Social Media Posts" color="#EC4899" />
        </div>
      </div>

      {/* 📊 REAL CORE METRICS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Scans" value={loading ? "-" : metrics?.stats?.totalScans} sub="QR & NFC Hits" icon={<QrCode size={18}/>} color="#8B5CF6" />
        <StatCard title="Reviews Generated" value={loading ? "-" : metrics?.stats?.totalReviews} sub={`Avg Rating: ${metrics?.stats?.avgRating}`} icon={<Star size={18}/>} color="#F59E0B" />
        <StatCard title="Conversion Rate" value={loading ? "-" : `${metrics?.stats?.conversionRate}%`} sub="Scan to Review" icon={<TrendingUp size={18}/>} color="#3B82F6" />
        <StatCard title="CRM Audience" value={loading ? "-" : metrics?.stats?.customerCount} sub="Real Contacts" icon={<Users size={18}/>} color={brandColor} />
      </div>

      {/* 📈 REAL CHARTS & ACTIVITY */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* RECHARTS Premium 5-Day Performance Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Traffic Analytics</h2>
              <p className="text-xs font-medium text-slate-500 mt-1">5-Day performance of your Smart Stands.</p>
            </div>
            <div className="flex gap-5 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-200"></div><span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Scans</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: brandColor }}></div><span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Reviews</span></div>
            </div>
          </div>
          
          <div className="w-full h-[250px] sm:h-[300px] mt-6">
            {loading ? (
              <div className="w-full h-full flex items-center justify-center text-sm font-semibold text-slate-400 animate-pulse">Syncing telemetry...</div>
            ) : fiveDayData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={fiveDayData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 11 }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-800 min-w-[140px]">
                            <p className="font-semibold text-xs mb-3 text-slate-400 uppercase tracking-widest">{label}</p>
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
                                  <span className="text-sm font-semibold text-slate-200">Scans</span>
                                </div>
                                <span className="text-sm font-bold">{payload[0].value}</span>
                              </div>
                              <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">
                                  <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.5)]" style={{ backgroundColor: brandColor }}></div>
                                  <span className="text-sm font-semibold text-white">Reviews</span>
                                </div>
                                <span className="text-sm font-bold text-white">{payload[1]?.value || 0}</span>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar 
                    dataKey="scans" 
                    fill="#e2e8f0" 
                    radius={[4, 4, 0, 0]} 
                    maxBarSize={32}
                    animationDuration={1500}
                  />
                  <Bar 
                    dataKey="redirects" 
                    fill={brandColor} 
                    radius={[4, 4, 0, 0]} 
                    maxBarSize={32}
                    animationDuration={1500}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm font-normal text-slate-400">No data available.</div>
            )}
          </div>
        </div>

        {/* Real Live Activity Feed (No Auto-scroll, Max 4 Items) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Live Activity</h2>
            <Link href="/dashboard/reviews" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View All <ChevronRight size={14}/>
            </Link>
          </div>
          
          <div className="flex-1 flex flex-col space-y-3 mt-2">
            {loading ? (
              <div className="text-center py-12">
                <RefreshCw size={28} className="mx-auto text-slate-200 animate-spin mb-3"/>
                <p className="text-xs font-medium text-slate-400">Syncing database logs...</p>
              </div>
            ) : metrics?.recentActivity && metrics.recentActivity.length > 0 ? (
              metrics.recentActivity.slice(0, 4).map((signal, i) => {
                const isReviewAction = signal.actionType === 'REVIEW_SUBMIT' || signal.actionType === 'RATING';
                
                return (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all group">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${isReviewAction ? 'bg-amber-50 text-amber-500 border border-amber-100' : 'bg-blue-50 text-blue-500 border border-blue-100'}`}>
                      {isReviewAction ? <Star size={16} className="fill-current"/> : <Smartphone size={16}/>}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-800 truncate group-hover:text-slate-900">
                        {signal.actionType === 'REVIEW_SUBMIT' ? 'Submitted a Google Review' : 
                         signal.actionType === 'RATING' ? `Rated ${signal.starRating} Stars` : 
                         'Scanned Smart Stand'}
                      </p>
                      <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5">
                        {signal.customerName || "Anonymous Scan"}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 shrink-0 bg-slate-50 px-2 py-1 rounded-md">
                      {new Date(signal.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12">
                <Activity size={32} className="mx-auto text-slate-200 mb-3"/>
                <p className="text-xs font-medium text-slate-400">No activity yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 🛡️ REAL REPUTATION SHIELD STATUS (PRO ONLY) */}
      {isPro && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col justify-between border border-slate-800 relative overflow-hidden group">
            <ShieldCheck size={160} className="absolute -right-10 -bottom-10 text-emerald-500 opacity-5 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/20 rounded-xl border border-emerald-500/30">
                    <ShieldCheck size={20} className="text-emerald-400" />
                  </div>
                  <h2 className="text-xl font-semibold">Reputation Shield Live</h2>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                  <div>
                    <span className="text-sm font-bold block mb-1">Negative Reviews Intercepted</span>
                    <span className="text-xs text-slate-400 font-medium">1 & 2 star ratings prevented from reaching Google.</span>
                  </div>
                  <span className="text-4xl font-black text-emerald-400 tracking-tighter">
                    {loading ? "-" : metrics?.stats?.shieldedCount || "0"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -z-0"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 border border-blue-100">
                <Zap size={24} />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-3 tracking-tight">Automations Armed</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed mb-8 max-w-md">
                Your business is fully synchronized. Your WhatsApp Hub has securely captured <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded mx-1">{loading ? "-" : metrics?.stats?.customerCount} contacts</span> ready for your next broadcast campaign.
              </p>
              <Link 
                href="/dashboard/whatsapp-hub" 
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5"
              >
                Launch Broadcast <ChevronRight size={16}/>
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// --- PREMIUM MICRO COMPONENTS ---

function ModuleCard({ href, icon, title, desc, color }) {
  return (
    <Link href={href} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1.5 hover:shadow-lg hover:border-slate-300 transition-all duration-300 group flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: color }}></div>
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" style={{ backgroundColor: `${color}15`, color: color }}>
        {icon}
      </div>
      <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">{title}</h3>
      <p className="text-xs font-medium text-slate-500 mt-1.5">{desc}</p>
    </Link>
  );
}

function StatCard({ title, value, sub, icon, color }) {
  return (
    <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between h-36 relative overflow-hidden group hover:border-slate-300 transition-colors">
      <div className="flex justify-between items-start mb-2 relative z-10">
        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{title}</p>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ backgroundColor: `${color}15`, color: color }}>
          {icon}
        </div>
      </div>
      <div className="relative z-10">
        <div className="flex items-baseline gap-2">
          <p className="text-3xl font-semibold text-slate-900 tracking-tighter leading-none">{value}</p>
          {sub && <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{sub}</span>}
        </div>
      </div>
      {/* Decorative Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 opacity-10" style={{ backgroundColor: color }}></div>
    </div>
  );
}