
// "use client";

// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import {
//   Zap,
//   ShieldCheck,
//   Cpu,
//   Smartphone,
//   ArrowRight,
//   Activity,
//   Check,
//   BarChart3,
//   Globe,
//   MessageSquare,
//   ShieldAlert,
//   MapPin,
//   TrendingUp,
//   Terminal,
//   Wifi,
//   Fingerprint,
//   RefreshCcw,
//   Database,
//   X,
//   ZapOff,
//   HardDrive,
//   Filter,
//   Search,
//   Layers,
//   Code,
//   Server,
//   Network,
//   SmartphoneNfc,
//   Key,
//   Lock,
//   Box,
//   Layout,
//   UserCheck,
//   Radio
// } from "lucide-react";

// // Animation Variants
// const fadeInUp = {
//   initial: { opacity: 0, y: 20 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true },
//   transition: { duration: 0.5 }
// };

// const staggerContainer = {
//   initial: {},
//   whileInView: { transition: { staggerChildren: 0.1 } }
// };

// const techPattern = `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h1v1H0V0zm10 10h1v1h-1v-1z' fill='%233956BC' fill-opacity='0.05'/%3E%3C/svg%3E")`;

// export default function HomePage() {
//   const [mounted, setMounted] = useState(false);
//   const currentYear = new Date().getFullYear();

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   if (!mounted) return null;

//   return (
//     <main className="bg-[#F1F5F9] text-slate-900 selection:bg-[#3956BC] selection:text-white antialiased font-['Poppins',sans-serif] text-[10px]">
      
//       {/* ================= 01. HERO: SYSTEM CORE INITIALIZATION ================= */}
//       <section className="relative pt-6 pb-10 md:pt-8 md:pb-12 bg-white border-b border-slate-200 overflow-hidden px-4 font-['Poppins',sans-serif]">
//         {/* Architectural Grid Background */}
//         <div className="absolute inset-0 opacity-[0.12] pointer-events-none"
//              style={{ backgroundImage: `radial-gradient(#3956BC 0.5px, transparent 0.5px)`, backgroundSize: '18px 18px' }} />
        
//         <div className="max-w-7xl mx-auto relative z-10">
//           {/* Top Status Header - Technical Detail */}
//           <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8 pb-4 border-b border-slate-100 gap-4">
//             <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
//               <div className="flex items-center gap-2">
//                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
//                 <span className="text-[12px] font-semibold text-slate-500">System: Operational</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="text-[12px] font-semibold text-slate-500">Latency: 0.04ms</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <span className="text-[12px] font-semibold text-slate-500">Nodes: 2,400+ Active</span>
//               </div>
//             </div>
//             <div className="text-[12px] font-semibold text-[#3956BC] w-full sm:w-auto sm:text-right">
//               Last_Sync: {new Date().toLocaleTimeString()}
//             </div>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
//             {/* LEFT COLUMN: ARCHITECTURAL COMMANDS */}
//             <motion.div
//               className="lg:col-span-7 space-y-6 md:space-y-8"
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//             >
//               <div className="space-y-4">
//                 <div className="inline-flex items-center gap-2 px-2 py-1 bg-slate-900 text-white text-[11px] font-base rounded-md">
//                   <Cpu size={12} className="text-[#3956BC]" /> Autonomous Brand Engine v2.6
//                 </div>

//                 <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 leading-tight">
//                   Automate Your <br className="hidden sm:inline" />
//                   <span className="text-[#3956BC]">Reputation Empire.</span>
//                 </h1>

//                 <p className="text-slate-500 text-[13px] md:text-[14px] max-w-xl font-base leading-relaxed">
//                   BrandSync deploys an autonomous AI layer over your physical business.
//                   From instant NFC triggers to NLP-driven review responses, we automate
//                   the entire social proof lifecycle so you can dominate local search
//                   on total autopilot.
//                 </p>
//               </div>

//               {/* Technical Capabilities Matrix: AI & Automation Focus */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 max-w-lg">
//                 <div className="flex items-start gap-3">
//                   <Zap size={16} className="text-[#3956BC] mt-0.5 shrink-0" fill="currentColor" />
//                   <div>
//                     <div className="text-[14px] font-semibold text-slate-800">AI Intercept</div>
//                     <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Autonomous routing of sub-par feedback</div>
//                   </div>
//                 </div>
//                 <div className="flex items-start gap-3">
//                   <RefreshCcw size={16} className="text-[#3956BC] mt-0.5 shrink-0" />
//                   <div>
//                     <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">Auto-Sync Sync</div>
//                     <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Zero-latency Google Profile broadcast</div>
//                   </div>
//                 </div>
//                 <div className="flex items-start gap-3">
//                   <MessageSquare size={16} className="text-[#3956BC] mt-0.5 shrink-0" />
//                   <div>
//                     <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">NLP Auto-Replies</div>
//                     <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">AI-written SEO responses to every review</div>
//                   </div>
//                 </div>
//                 <div className="flex items-start gap-3">
//                   <TrendingUp size={16} className="text-[#3956BC] mt-0.5 shrink-0" />
//                   <div>
//                     <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">Velocity Bot</div>
//                     <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Maintains 5-star frequency via AI nudges</div>
//                   </div>
//                 </div>
//               </div>

//               {/* Primary CTA & Rating Sync */}
//               <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 sm:gap-8 pt-4">
//                 <Link href="/auth" className="h-12 px-8 bg-[#3956BC] text-white flex items-center justify-center font-semibold text-[13px] hover:bg-slate-900 transition-all rounded-md group shadow-xl shadow-blue-500/20 text-center sm:w-auto w-full">
//                    Activate AI Sync <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
//                 </Link>

//                 <div className="flex items-center gap-4 border-t pt-4 sm:border-t-0 sm:border-l border-slate-100 sm:pt-0 sm:pl-8">
//                   <div className="flex -space-x-2 shrink-0">
//                     {[...Array(3)].map((_, i) => (
//                       <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[12px] shadow-sm">
//                         🤖
//                       </div>
//                     ))}
//                   </div>
//                   <div>
//                     <div className="text-[15px] font-semibold leading-none text-slate-900 tracking-tighter">99.9%</div>
//                     <div className="text-[10px] font-base text-slate-400 uppercase tracking-widest mt-1">Automation Accuracy</div>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             {/* RIGHT COLUMN: HARDWARE & SYSTEM FEED */}
//             <motion.div
//               className="lg:col-span-5 space-y-4 w-full"
//               variants={staggerContainer} initial="initial" animate="whileInView"
//             >
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
//                 <BentoMini icon={<ShieldAlert size={16}/>} title="The Shield" sub="Security Layer" />
//                 <BentoMini icon={<SmartphoneNfc size={16}/>} title="NFC Nodes" sub="Hardware Logic" />
//                 <BentoMini icon={<MessageSquare size={16}/>} title="AI Nudges" sub="NLP Requests" />
//                 <BentoMini icon={<Activity size={16}/>} title="Rank Pack" sub="Search Velocity" />
//               </div>

//               {/* Live System Log Preview */}
//               <div className="bg-[#0f172a] rounded-md p-4 sm:p-6 font-mono text-[10px] border border-slate-800 shadow-2xl relative overflow-hidden group">
//                 <div className="flex items-center justify-between mb-4 text-slate-500 border-b border-slate-800 pb-3">
//                   <span className="flex items-center gap-2">
//                     <Terminal size={14} className="text-[#2BD4E4]" /> active_log.sh
//                   </span>
//                   <span className="text-emerald-500 animate-pulse">● Real-time</span>
//                 </div>
//                 <div className="space-y-1.5 text-slate-400 break-words overflow-x-auto">
//                   <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:04] <span className="text-[#3956BC]">INIT</span> node_link_active</p>
//                   <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:06] <span className="text-emerald-500">SCAN</span> user_auth_success</p>
//                   <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:12] <span className="text-[#2BD4E4]">AI_PROCESS</span> review_packet_ready</p>
//                   <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:15] <span className="text-[#3956BC]">SYNC</span> maps_api_success</p>
//                   <p className="text-slate-600 animate-pulse">_</p>
//                 </div>
//                 <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
//                   <Radio size={80} className="text-white" />
//                 </div>
//               </div>

//               {/* Technical Trust Strip */}
//               <div className="bg-slate-50 p-4 rounded-md border border-slate-100 flex items-center justify-between gap-2 flex-wrap">
//                  <div className="text-[12px] font-semibold text-slate-400">Compliance Verified</div>
//                  <div className="flex gap-4 grayscale opacity-60">
//                     <span className="text-[10px] font-base">Google Cloud</span>
//                     <span className="text-[10px] font-base">NLP Engine</span>
//                  </div>
//               </div>
//             </motion.div>
            
//           </div>
//         </div>
//       </section>

//       {/* ================= 02. NETWORK METRICS ================= */}
//       <section className="bg-white border-b border-slate-200 py-5 px-4">
//         <motion.div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
//           <MetricNode label="Sync Velocity" value="+410.2%" />
//           <MetricNode label="Intercept Ratio" value="94.2%" />
//           <MetricNode label="NFC Latency" value="0.04ms" />
//           <MetricNode label="Sync Integrity" value="100%" />
//           <div className="col-span-2 sm:col-span-1">
//             <MetricNode label="Uptime" value="99.9%" />
//           </div>
//         </motion.div>
//       </section>

//       {/* ================= 03. PIPELINE SCHEMATIC ================= */}
//       <section className="py-10 max-w-7xl mx-auto px-4">
//         <motion.div className="flex items-center gap-4 mb-8" {...fadeInUp}>
//           <h2 className="text-[16px] font-bold text-slate-700">System_Architecture_Pipeline</h2>
//           <div className="h-px flex-1 bg-slate-200" />
//         </motion.div>

//         <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" variants={staggerContainer} initial="initial" whileInView="whileInView">
//           <PipelineCard num="01" title="Capture" icon={<Fingerprint size={20}/>} desc="NTAG215 hardware nodes trigger immediate POS touch-points." />
//           <PipelineCard num="02" title="Shield" icon={<Filter size={20}/>} desc="AI routes low ratings to private terminals before Google sync." />
//           <PipelineCard num="03" title="Calibrate" icon={<RefreshCcw size={20}/>} desc="5-star reviews are SEO-optimized and transmitted to Maps." />
//           <PipelineCard num="04" title="Retain" icon={<Database size={20}/>} desc="WhatsApp AI re-engages customers via seasonal revisit triggers." />
//         </motion.div>
//       </section>

//       {/* ================= 04. THE SHIELD MODULE ================= */}
//       <section className="py-10 bg-slate-900 text-white overflow-hidden px-4">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//            <motion.div {...fadeInUp}>
//               <div className="text-[14px] font-bold text-[#3956BC] mb-4">Reputation Security</div>
//               <h2 className="text-2xl font-bold tracking-tighter mb-6">Negative Sentiment Shield 🔰</h2>
//               <p className="text-[12px] text-slate-400 font-medium leading-relaxed mb-8">
//                 Our gateway acts as a digital firewall. Customers selecting low ratings are instantly routed to an internal feedback terminal, alerting you via WhatsApp while keeping your public profile clean.
//               </p>
//               <div className="space-y-4">
//                  <ShieldList icon={<ShieldAlert size={16}/>} text="Private Resolution Protocol" />
//                  <ShieldList icon={<Check size={16}/>} text="Automatic 5.0 Protection" />
//                  <ShieldList icon={<Zap size={16}/>} text="Real-time Owner Alerts" />
//               </div>
//            </motion.div>
//            <motion.div className="bg-[#0f172a] p-6 sm:p-8 rounded-md border border-slate-800 font-mono text-[12px]" initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
//               <div className="flex items-center justify-between mb-6 text-slate-500 border-b border-slate-800 pb-3 ">
//                  <span>Terminal Log.v26</span>
//                  <span className="text-emerald-500 animate-pulse">● System Active</span>
//               </div>
//               <div className="space-y-2 h-32 overflow-hidden text-slate-500">
//                  <p>[17:21:04] Incoming_Scan_Detected...</p>
//                  <p className="text-amber-500">[17:21:05] Low_Sentiment_Detected: 2 Stars</p>
//                  <p className="text-[#3956BC]">[17:21:06] RoutingTo Private Portal: SUCCESS</p>
//                  <p className="text-emerald-500">[17:21:08] Owner WhatsApp Alert Dispatched</p>
//                  <p>[17:21:12] Shield Active: Profile Protected</p>
//               </div>
//            </motion.div>
//         </div>
//       </section>

//       {/* ================= 05. CORE MODULES GRID ================= */}
//       <section className="py-12 max-w-7xl mx-auto px-4">
//         <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-md overflow-hidden shadow-sm" variants={staggerContainer} initial="initial" whileInView="whileInView">
//            <ModuleCard icon={<Code size={24} />} title="AI_Reply" desc="Auto-generates SEO responses." />
//            <ModuleCard icon={<Layers size={24} />} title="Multi_Node" desc="Manage 10+ locations." />
//            <ModuleCard icon={<Server size={24} />} title="Cloud_Sync" desc="Real-time Google API sync." />
//            <ModuleCard icon={<Lock size={24} />} title="Privacy" desc="GDPR/Compliance Shield." />
//         </motion.div>
//       </section>

//       {/* ================= 06. PRICING CONSOLE (HIGH DENSITY) ================= */}
//       <section id="pricing" className="py-16 bg-[#F8FAFC] border-y border-slate-200 px-4">
//         <div className="max-w-7xl mx-auto">
//           <motion.div className="text-center mb-12" {...fadeInUp}>
//             <h2 className="text-[28px] font-bold mb-3">Pricing & Plans</h2>
//             <p className="text-[14px] font-semibold text-slate-400 leading-none">Scalable Infrastructure for Market Dominance</p>
//           </motion.div>
//           <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-start" variants={staggerContainer} initial="initial" whileInView="whileInView">
//             <PricingCard
//               tier="Basic " price="399" highlight
//               features={[
//                 "AI WhatsApp Request", "NFC Smart Card", "PVC QR Stand",
//                 "Reputation Shield", "Monthly ROI PDF", "Safe-Send Mode",
//                 "Hardware Logistics", "Cloud Dashboard"
//               ]}
//             />
//             <div className="pointer-events-none opacity-60 w-full">
//               <PricingCard
//                 tier="Pro " price="799"
//                 features={[
//                   "Everything in Booster+", "AI Customer Database", "AI Revisit Triggers",
//                   "Festival Greetings", "Sentiment Insights", "AI Review Replies",
//                   "Advanced SEO Tracking", "Staff Leaderboard"
//                 ]}
//               />
//             </div>
//             <div className="pointer-events-none opacity-60 w-full">
//               <PricingCard
//                 tier="Business " price="999"
//                 features={[
//                   "Everything in AI Growth+", "2 Hub Outlets", "Full AI Autopilot",
//                   "VIP Segmentation", "Priority Push Logic", "Voice-Note Support",
//                   "Compliance Shield", "Advanced API Access"
//                 ]}
//               />
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= 07. SECTOR ROI GRID ================= */}
//       <section className="py-10 max-w-7xl mx-auto px-4">
//         <motion.div className="flex items-center gap-4 mb-10" {...fadeInUp}>
//           <div className="w-1.5 h-6 bg-[#3956BC] rounded-sm" />
//           <h3 className="text-[20px] font-bold">Industry Velocity ROI 💰</h3>
//         </motion.div>
//         <motion.div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3" variants={staggerContainer} initial="initial" whileInView="whileInView">
//           <SectorCard icon="🏥" label="Clinics" roi="8.2x" />
//           <SectorCard icon="✂️" label="Salons" roi="12.4x" />
//           <SectorCard icon="🏋️" label="Fitness" roi="9.1x" />
//           <SectorCard icon="☕" label="Cafes" roi="14.2x" />
//           <SectorCard icon="🚗" label="Auto" roi="7.5x" />
//           <SectorCard icon="🏨" label="Hotels" roi="11.8x" />
//         </motion.div>
//       </section>

//       {/* ================= 08. HARDWARE LOGISTICS ================= */}
//       <section className="py-16 bg-white border-t border-slate-200 px-4">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//           <motion.div className="space-y-7" {...fadeInUp}>
//             <h3 className="text-[24px] font-bold tracking-tighter">Hardware Logistics</h3>
//             <p className="text-[14px] text-slate-400 font-base leading-relaxed">
//               We ship custom-branded NTAG215 NFC cards and PVC panels within 48h. Each node is pre-programmed to your unique Google CID and hardware-locked for enterprise security.
//             </p>
//             <div className="grid grid-cols-2 gap-3">
//                <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
//                   <div className="text-[14px] font-semibold text-slate-400 mb-2">Frequency</div>
//                   <div className="text-[12px] font-bold text-slate-900 leading-none">13.56 MHz</div>
//                </div>
//                <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
//                   <div className="text-[14px] font-semibold text-slate-400 mb-2">Chipset</div>
//                   <div className="text-[12px] font-bold text-slate-900 leading-none">NTAG215_Pro</div>
//                </div>
//             </div>
//           </motion.div>
//           <motion.div className="bg-slate-100 rounded-md h-56 flex items-center justify-center border border-slate-200 shadow-inner" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
//              <SmartphoneNfc size={64} className="text-slate-300" />
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= 09. GLOBAL NODE DEPLOYMENT (SOCIAL PROOF MATRIX) ================= */}
//       <section className="py-10 bg-white border-t border-slate-200 overflow-hidden font-['Poppins',sans-serif]">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
//             {/* LEFT: WORLD MAP DATA VISUAL */}
//             <div className="lg:col-span-7 relative bg-slate-900 rounded-md p-4 border border-slate-800 shadow-2xl overflow-hidden group">
//               {/* Abstract Map Overlay */}
//               <div className="absolute inset-0 opacity-20 grayscale pointer-events-none"
//                    style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/carbon-fibre.png')` }} />
              
//               <div className="relative z-10">
//                 <div className="flex items-center justify-between mb-8">
//                   <div className="flex items-center gap-3">
//                     <Globe size={20} className="text-[#2BD4E4] animate-pulse" />
//                     <span className="text-[16px] font-bold text-white">Live Deployment Heatmap</span>
//                   </div>
//                   <div className="flex gap-2 text-[12px] font-base text-slate-500">
//                      <span>Uptime: 99.9%</span>
//                   </div>
//                 </div>

//                 {/* Simulated Node Hits */}
//                 <div className="space-y-5">
//                    <MapPulse city="Mumbai Node_01" status="SYNC ACTIVE" time="2ms" />
//                    <MapPulse city="Delhi Node_04" status="NFC TOUCH" time="14ms" />
//                    <MapPulse city="Bangalore Node_02" status="AI GEN REPLY" time="8ms" />
//                    <MapPulse city="Dubai Node_01" status="SYNC ACTIVE" time="4ms" />
//                 </div>
//               </div>

//               {/* Technical Grid Decoration */}
//               <div className="absolute bottom-0 right-0 p-4 opacity-5">
//                  <Layers size={140} className="text-white" />
//               </div>
//             </div>

//             {/* RIGHT: MERCHANT TRUST CONTENT */}
//             <div className="lg:col-span-5 space-y-5">
//               <div>
//                 <div className="inline-block px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-base rounded-md mb-4 border border-slate-200">
//                   Global Trust
//                 </div>
//                 <h2 className="text-[28px] font-bold text-slate-900">
//                   The Elite <span className="text-[#3956BC]">Merchant Network.</span>
//                 </h2>
//               </div>

//               <p className="text-[14px] text-slate-400 font-lg leading-relaxed">
//                 The BrandSync infrastructure powers reputation management for over 2,400+ physical outlets globally. From luxury clinics to high-traffic retail chains, our nodes provide the standard for verified brand authority.
//               </p>

//               {/* Merchant Category Matrix */}
//               <div className="grid grid-cols-2 gap-2 pt-4">
//                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-md">
//                     <div className="text-[16px] font-bold text-slate-900 mb-1">140k+</div>
//                     <div className="text-[12px] font-base text-slate-400">Reviews Synced Daily</div>
//                  </div>
//                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-md">
//                     <div className="text-[16px] font-bold text-slate-900 mb-1">92%</div>
//                     <div className="text-[12px] font-base text-slate-400">Competitor Rank Takeover</div>
//                  </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* ================= 10. TECHNICAL KNOWLEDGE BASE // FAQ ================= */}
//       <section className="py-12 bg-white border-y border-slate-200 font-['Poppins',sans-serif]">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
//             {/* LEFT: DOCUMENTATION HEADER */}
//             <div className="lg:col-span-4 space-y-6 flex flex-col justify-center">
//               <div>
//                 <div className="items-center gap-2 bg-slate-100 px-2 py-1 text-black text-[14px] font-base mb-4 inline-block">
//                   Support 🫶🏼
//                 </div>
//                 <h2 className="text-[28px] font-bold text-slate-900">
//                   System <span className="text-[#3956BC]">Briefing.</span>
//                 </h2>
//               </div>
              
//               <p className="text-[14px] text-slate-500 font-base leading-relaxed">
//                 Technical documentation regarding hardware deployment, API synchronization, and reputation shield protocols.
//               </p>

//               <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
//                 <div className="flex items-center gap-2 mb-2">
//                   <Terminal size={14} className="text-[#3956BC]" />
//                   <span className="text-[16px] font-semibold text-slate-900">Need Direct Assistance?</span>
//                 </div>
//                 <p className="text-[14px] text-slate-400 font-base mb-4">
//                   Our infrastructure engineers are available for node calibration.
//                 </p>
//                 <button className="w-full py-2 bg-slate-900 text-white text-[10px] font-lg tracking-widest rounded-md hover:bg-[#3956BC] transition-all">
//                   Open Support Ticket
//                 </button>
//               </div>
//             </div>

//             {/* RIGHT: DATA-DENSE FAQ GRID */}
//             <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
//               <FAQNode
//                 q="Is this compliant with Google TOS?"
//                 a="Yes. The system automates the request for reviews from real, physical customers. We do not generate fake feedback; we simply optimize the capture velocity of authentic customer experiences."
//               />
//               <FAQNode
//                 q="How does the Shield Protocol function?"
//                 a="Upon NFC trigger, the user is presented with a sentiment gateway. Logic-gates route 1-3 star selections to a private merchant terminal, while 4-5 star signals are authorized for Google Maps sync."
//               />
//               <FAQNode
//                 q="What is the hardware lead time?"
//                 a="Hardware nodes (NTAG215) are custom-branded and programmed within 24 hours of identity verification. Global shipping typically completes within 48-72 hours post-production."
//               />
//               <FAQNode
//                 q="Can I manage multiple terminal nodes?"
//                 a="The Empire Scale plan allows for multi-outlet synchronization. You can manage distinct Google Business CID profiles through a single unified command console."
//               />
//               <FAQNode
//                 q="Does it require customer app installation?"
//                 a="Negative. The system utilizes native NFC NDEF protocols and standard browser-based WhatsApp triggers. No external client-side software is required for the review lifecycle."
//               />
//               <FAQNode
//                 q="What happens if the API disconnects?"
//                 a="Our system features an Offline Queue. Reviews captured during a rare sync-outage are cached with AES-256 encryption and broadcasted automatically once the node heart-beat is restored."
//               />
//             </div>

//           </div>
//         </div>
//       </section>

//     </main>
//   );
// }

// // --- REUSABLE COMPONENTS ---

// function BentoMini({ icon, title, sub }) {
//   return (
//     <motion.div variants={fadeInUp} className="bg-white p-4 sm:p-6 border border-slate-100 rounded-md hover:border-[#3956BC]/30 transition-all shadow-sm group">
//       <div className="text-[#3956BC] mb-3 group-hover:scale-110 transition-transform">{icon}</div>
//       <div className="text-[12px] font-semibold tracking-tight text-slate-900 leading-none">{title}</div>
//       <div className="text-[10px] font-base text-slate-400 mt-2">{sub}</div>
//     </motion.div>
//   );
// }

// function MetricNode({ label, value }) {
//   return (
//     <motion.div variants={fadeInUp} className="text-left border-l border-slate-200 pl-4 sm:pl-6">
//       <div className="text-[14px] font-semibold text-slate-700 mb-2">{label}</div>
//       <div className="text-[12px] font-[550] text-slate-400 leading-none">{value}</div>
//     </motion.div>
//   );
// }

// function PipelineCard({ num, title, icon, desc }) {
//   return (
//     <motion.div variants={fadeInUp} className="bg-white p-6 sm:p-8 border border-slate-200 rounded-md hover:bg-[#F8FAFC] transition-colors group relative overflow-hidden">
//       <div className="text-[14px] font-bold text-[#3956BC] mb-4">[{num}]</div>
//       <div className="mb-4 text-slate-400 group-hover:text-slate-900 transition-colors">{icon}</div>
//       <h3 className="text-[14px] font-bold text-slate-900 mb-3">{title}</h3>
//       <p className="text-[12px] text-slate-500 font-medium leading-relaxed tracking-tight">{desc}</p>
//     </motion.div>
//   );
// }

// function ShieldList({ icon, text }) {
//   return (
//     <div className="flex items-center gap-3">
//        <span className="text-[#3956BC]">{icon}</span>
//        <span className="text-[12px] font-semibold">{text}</span>
//     </div>
//   );
// }

// function MapPulse({ city, status, time }) {
//   return (
//     <div className="flex flex-wrap items-center justify-between p-2 bg-white/5 border border-white/10 rounded-sm hover:bg-white/10 transition-colors cursor-default group/line gap-2">
//       <div className="flex items-center gap-3">
//         <div className="w-1 h-1 rounded-full bg-[#2BD4E4] shadow-[0_0_8px_#2BD4E4]" />
//         <span className="text-[12px] font-mono text-slate-400 tracking-tighter">{city}</span>
//       </div>
//       <div className="flex items-center gap-4 ml-auto sm:ml-0">
//         <span className="text-[12px] font-mono text-emerald-500 opacity-0 group-hover/line:opacity-100 transition-opacity">{status}</span>
//         <span className="text-[12px] font-mono text-slate-500">{time}</span>
//       </div>
//     </div>
//   );
// }

// function ModuleCard({ icon, title, desc }) {
//   return (
//     <motion.div variants={fadeInUp} className="bg-white p-6 sm:p-8 hover:bg-slate-50 transition-colors text-center">
//        <div className="flex justify-center mb-4 text-slate-400">{icon}</div>
//        <div className="text-[14px] font-bold mb-2">{title}</div>
//        <div className="text-[12px] font-medium text-slate-400">{desc}</div>
//     </motion.div>
//   );
// }

// function SectorCard({ icon, label, roi }) {
//   return (
//     <motion.div variants={fadeInUp} className="bg-white border border-slate-100 p-5 sm:p-6 rounded-md text-center group hover:border-[#3956BC]/20 transition-all shadow-sm">
//        <div className="text-2xl mb-3">{icon}</div>
//        <div className="text-[16px] font-bold mb-1 text-slate-900">{label}</div>
//        <div className="text-[12px] font-semibold text-blue-300">ROI: {roi}</div>
//     </motion.div>
//   );
// }

// function PricingCard({ tier, price, features, highlight }) {
//   return (
//     <motion.div variants={fadeInUp} className={`p-6 sm:p-8 rounded-2xl border transition-all flex flex-col w-full ${highlight ? 'bg-white border-[#3956BC] shadow-2xl md:scale-105 md:z-10' : 'bg-white border-slate-100 shadow-sm'}`}>
//       <div className="flex justify-between items-start mb-3">
//         <span className="text-[14px] font-semibold opacity-40">{tier} Tier</span>
//         {highlight && <div className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse" />}
//       </div>
//       <div className="mb-5 text-left">
//         <span className="text-3xl font-bold text-slate-900">₹{price}</span>
//         <span className="text-[11px] font-bold opacity-40 ml-3">/ month</span>
//       </div>
//       <ul className="space-y-4 mb-7 flex-1 border-t border-slate-50 pt-4">
//         {features.map(f => (
//           <li key={f} className="flex items-center gap-4 text-[14px] font-semibold tracking-tight opacity-70">
//             <Check size={12} className="text-[#3956BC]" /> {f}
//           </li>
//         ))}
//       </ul>
//       <Link href="/auth" className={`w-full py-4 sm:py-5 text-[14px] font-semibold text-center block rounded-xl ${highlight ? 'bg-[#3956BC] text-white shadow-xl' : 'bg-slate-900 text-white hover:bg-[#3956BC]'}`}>
//         Deploy {tier.split(' ')[0]}
//       </Link>
//     </motion.div>
//   );
// }

// function FAQNode({ q, a }) {
//   return (
//     <div className="p-4 border-b border-slate-100 space-y-2 text-left">
//       <div className="text-[14px] font-bold text-slate-900">{q}</div>
//       <p className="text-[12px] font-medium text-slate-500 leading-relaxed">{a}</p>
//     </div>
//   );
// }

// // --- HELPER SUB-COMPONENTS ---

// function SyncFeature({ icon, label }) {
//   return (
//     <div className="flex items-center gap-3 px-3 py-2 bg-white border border-slate-500 rounded-md">
//       <div className="text-[#3956BC]">{icon}</div>
//       <span className="text-[10px] font-base text-slate-500">{label}</span>
//     </div>
//   );
// }

// function SyncActivity({ user, status, rating, color = "text-[#3956BC]" }) {
//   return (
//     <div className="flex flex-wrap items-center justify-between p-2 border border-slate-50 bg-slate-100 rounded-sm gap-2">
//       <div className="flex items-center gap-2">
//         <div className="w-1 h-1 rounded-full bg-slate-300" />
//         <span className="text-[12px] font-bold text-slate-300">{user}</span>
//       </div>
//       <div className="flex items-center gap-3">
//         <span className={`text-[10px] font-semibold ${color}`}>{status}</span>
//         <span className="text-[10px] font-semibold text-slate-300">{rating} ★</span>
//       </div>
//     </div>
//   );
// }

// function DataBit({ label, val }) {
//   return (
//     <div className="flex justify-between items-center border-b border-white/5 pb-1 gap-4">
//       <span className="text-[10px] font-bold text-slate-500 tracking-widest truncate">{label}</span>
//       <span className="text-[10px] font-bold text-white tracking-widest shrink-0">{val}</span>
//     </div>
//   );
// }



"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star, Contact, Palette, Bot, MessageCircle, BarChart3,
  CheckCircle2, XCircle, ArrowRight, Smartphone, QrCode, 
  Globe, Zap, PlayCircle, ShieldCheck
} from "lucide-react";

// Subtle SaaS Animations
const fadeInUp = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 }, viewport: { once: true } }
};

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="bg-[#FAFAFA] text-slate-800 selection:bg-[#3956BC] selection:text-white antialiased font-['Poppins',sans-serif]">
      
      {/* ================= 01. HERO SECTION ================= */}
      <section className="relative pt-12 pb-16 md:pt-24 md:pb-32 overflow-hidden px-4 md:px-8 flex flex-col items-center text-center">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-blue-100/40 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-6 md:space-y-8 mt-8">
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 text-[#3956BC] text-xs md:text-sm font-medium rounded-full shadow-sm mb-6">
              <Zap size={14} className="text-[#3956BC]" fill="currentColor" /> 
              Grow your business with AI
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.2] md:leading-[1.1] tracking-tight">
              One platform to get more customers, <br className="hidden md:block" />
              build trust, and <span className="text-[#3956BC]">grow faster.</span>
            </h1>

            <p className="text-slate-500 text-sm md:text-lg font-medium leading-relaxed max-w-2xl mx-auto mt-6">
              BrandSync is an AI-powered growth platform that helps local businesses collect Google reviews, create marketing content, build a digital presence, and connect on WhatsApp—all from a single dashboard.
            </p>
          </motion.div>

          {/* Feature Pills */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex flex-wrap justify-center gap-2 md:gap-3 max-w-3xl mx-auto pt-2">
            <HeroBadge icon="⭐" text="Google Reviews" />
            <HeroBadge icon="💼" text="Digital Business Card" />
            <HeroBadge icon="🎨" text="AI Brand Studio" />
            <HeroBadge icon="🤖" text="AI Marketing Manager" />
            <HeroBadge icon="💬" text="WhatsApp Hub" />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mx-auto">
            <Link href="/auth" className="w-full sm:w-auto px-6 py-3.5 bg-[#3956BC] text-white flex items-center justify-center font-semibold text-sm md:text-base hover:bg-slate-800 transition-colors rounded-xl shadow-md">
               Start free trial <ArrowRight size={18} className="ml-2" />
            </Link>
            <button className="w-full sm:w-auto px-6 py-3.5 bg-white text-slate-700 border border-slate-200 flex items-center justify-center font-semibold text-sm md:text-base hover:bg-slate-50 transition-colors rounded-xl shadow-sm">
               <PlayCircle size={18} className="mr-2 text-slate-400" /> Watch demo
            </button>
          </motion.div>
          
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-xs md:text-sm font-medium text-slate-400">
            Only ₹399/month • Cancel anytime
          </motion.p>
          
        </div>
      </section>

      {/* ================= 02. PROBLEM & SOLUTION (SaaS Style) ================= */}
      <section className="py-16 md:py-24 bg-white border-y border-slate-100 px-4 md:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div {...fadeInUp}>
             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Running a business is hard.</h2>
             <h3 className="text-lg md:text-xl font-semibold text-slate-500 mb-6">Marketing shouldn't be.</h3>
             <p className="text-sm md:text-base text-slate-600 mb-6">Business owners waste hours every week trying to keep up with digital demands:</p>
             <ul className="space-y-3">
               <ProblemItem text="Asking customers for reviews manually" />
               <ProblemItem text="Designing social media posts from scratch" />
               <ProblemItem text="Replying to scattered WhatsApp messages" />
               <ProblemItem text="Planning marketing campaigns blindly" />
             </ul>
          </motion.div>
          
          <motion.div {...fadeInUp} className="bg-slate-50 border border-slate-100 p-8 md:p-12 rounded-3xl text-center flex flex-col justify-center items-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
             <Bot size={48} className="text-[#3956BC] mb-5 relative z-10" />
             <h3 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight relative z-10">
               BrandSync automates <br/> all of it with AI.
             </h3>
             <p className="text-sm text-slate-500 mt-3 relative z-10">Your digital marketing on autopilot.</p>
          </motion.div>
        </div>
      </section>

      {/* ================= 03. OUTCOME-DRIVEN FEATURES ================= */}
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Everything you need to grow</h2>
            <p className="text-sm md:text-base text-slate-500 mt-3">Built for business owners who want results, not complexity.</p>
          </div>

          <div className="space-y-6">
            {/* Outcome 1: Customers & Trust */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FeatureBlock 
                icon={<Star size={22} />} 
                title="AI-powered Google reviews" 
                subtitle="Build trust & improve your online reputation."
                quote="More reviews = More customers."
                features={["QR review system", "NFC review cards", "AI review writer", "AI review replies", "Review analytics"]}
              />
              <FeatureBlock 
                icon={<Contact size={22} />} 
                title="Digital business card" 
                subtitle="Your business online in minutes."
                quote="Share your business with one QR code."
                features={["AI mini website", "Products & services", "Image gallery", "Click to call", "WhatsApp chat"]}
              />
            </div>

            {/* Outcome 2: Promotion */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FeatureBlock 
                icon={<Palette size={22} />} 
                title="AI brand studio" 
                subtitle="Design marketing content instantly."
                features={["Festival posts & stories", "Promotional banners", "Offer posters", "Caption generator", "Hashtag generator"]}
              />
              <FeatureBlock 
                icon={<Bot size={22} />} 
                title="AI marketing manager" 
                subtitle="Your personal 24x7 marketing expert."
                features={["Daily posting guide", "Festival alerts", "Offer suggestions", "Competitor insights", "Growth recommendations"]}
              />
            </div>

            {/* Outcome 3: Connection & Measurement */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FeatureBlock 
                icon={<MessageCircle size={22} />} 
                title="WhatsApp customer hub" 
                subtitle="Connect with customers easily."
                features={["Click-to-WhatsApp", "AI reply suggestions", "Review follow-ups", "Broadcast templates", "Appointment reminders"]}
              />
              <FeatureBlock 
                icon={<BarChart3 size={22} />} 
                title="AI business dashboard" 
                subtitle="Know exactly what's happening."
                features={["Google reviews tracking", "Customer growth metrics", "Marketing performance", "Profile views", "AI recommendations"]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 04. HOW IT WORKS ================= */}
      <section className="py-16 md:py-24 bg-white border-y border-slate-100 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">How it works</h2>
            <p className="text-sm md:text-base text-slate-500 mt-2">Get started in under 10 minutes.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative">
            <StepCard num="1" title="Register" desc="Sign up your business." />
            <StepCard num="2" title="Profile" desc="Complete details." />
            <StepCard num="3" title="Digital card" desc="Generate QR & link." />
            <StepCard num="4" title="Reviews" desc="Start collecting." />
            <StepCard num="5" title="Content" desc="Create AI posts." />
            <StepCard num="6" title="Grow" desc="Scale your brand." />
          </div>
        </div>
      </section>

      {/* ================= 05. WHO IS IT FOR ================= */}
      <section className="py-16 md:py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 md:mb-10">Perfect for every local business</h2>
          <div className="flex flex-wrap justify-center gap-3">
             <IndustryPill icon="🍽" name="Restaurants" />
             <IndustryPill icon="☕" name="Cafes" />
             <IndustryPill icon="💇" name="Salons" />
             <IndustryPill icon="🏥" name="Clinics" />
             <IndustryPill icon="💊" name="Medical stores" />
             <IndustryPill icon="🏋" name="Gyms" />
             <IndustryPill icon="🏨" name="Hotels" />
             <IndustryPill icon="🏡" name="Real estate" />
             <IndustryPill icon="🛒" name="Retail shops" />
             <IndustryPill icon="📱" name="Mobile shops" />
             <IndustryPill icon="🚗" name="Garages" />
             <IndustryPill icon="🎓" name="Coaching classes" />
          </div>
        </div>
      </section>

      {/* ================= 06. COMPARISON TABLE ================= */}
      <section className="py-16 md:py-24 bg-white border-t border-slate-100 px-4 md:px-8 overflow-x-auto">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-3">Why choose BrandSync?</h2>
          <p className="text-sm md:text-base text-center text-slate-500 mb-10">Unlike scattered tools, BrandSync combines everything into one unified platform.</p>
          
          <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
            <table className="w-full text-left text-sm md:text-[15px]">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="py-4 px-4 md:px-6 font-semibold text-slate-700">Feature</th>
                  <th className="py-4 px-4 md:px-6 font-semibold text-slate-500 text-center border-x border-slate-200">Other tools</th>
                  <th className="py-4 px-4 md:px-6 font-bold text-[#3956BC] text-center bg-blue-50/50">BrandSync</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <TableRow feature="Google reviews management" />
                <TableRow feature="Digital business card" />
                <TableRow feature="AI marketing studio" />
                <TableRow feature="WhatsApp customer hub" />
                <TableRow feature="AI manager assistant" />
                <TableRow feature="Unified single dashboard" />
                <tr>
                  <td className="py-4 px-4 md:px-6 font-semibold text-slate-800">Pricing structure</td>
                  <td className="py-4 px-4 md:px-6 text-center text-slate-500 font-medium border-x border-slate-200">Expensive & fragmented</td>
                  <td className="py-4 px-4 md:px-6 text-center text-[#3956BC] font-bold bg-blue-50/50">₹399 / month</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================= 07. PRICING ================= */}
      <section id="pricing" className="py-16 md:py-24 bg-slate-50 px-4 md:px-8 border-y border-slate-200">
        <div className="max-w-md mx-auto">
          <motion.div {...fadeInUp} className="bg-white rounded-3xl p-6 md:p-10 relative overflow-hidden text-center shadow-md border border-slate-200">
            <div className="inline-block px-3 py-1 bg-blue-50 text-[#3956BC] text-xs font-semibold rounded-full mb-6">
              One simple plan
            </div>
            
            <div className="flex justify-center items-baseline gap-1 mb-2">
              <span className="text-4xl md:text-5xl font-bold text-slate-900">₹399</span>
              <span className="text-sm font-medium text-slate-500">/ month</span>
            </div>
            <p className="text-sm text-slate-500 mb-8">Everything included. No hidden fees.</p>

            <ul className="space-y-4 mb-8 text-left border-t border-slate-100 pt-8">
              <CheckItem text="AI Google reviews" />
              <CheckItem text="AI digital business card" />
              <CheckItem text="AI brand studio" />
              <CheckItem text="AI marketing manager" />
              <CheckItem text="WhatsApp customer hub" />
              <CheckItem text="Business analytics dashboard" />
              <CheckItem text="Free updates & secure cloud" />
            </ul>

            <div className="space-y-4">
              <Link href="/auth" className="w-full py-3.5 bg-[#3956BC] text-white text-sm md:text-base font-semibold rounded-xl flex items-center justify-center hover:bg-slate-800 transition-colors shadow-sm">
                Get started today
              </Link>
              <p className="text-xs font-medium text-slate-500">Cancel anytime. 100% risk-free.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= 08. FAQ & ABOUT ================= */}
      <section className="py-16 md:py-24 px-4 md:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
           
           <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-[#3956BC] font-semibold text-sm mb-2">
                <ShieldCheck size={18} /> About us
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Built for modern businesses</h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                BrandSync is an innovative AI platform developed by <strong className="font-semibold text-slate-900">Oktacon Softwares</strong>. We help local shops, clinics, restaurants, salons, and service providers centralize their customer engagement, reputation management, and digital marketing into one easy-to-use application.
              </p>
           </div>

           <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Frequently asked questions</h2>
              <div className="space-y-4 pt-4">
                <FAQNode q="What is BrandSync?" a="BrandSync is an AI-powered business growth platform designed to help businesses improve their online presence, collect Google reviews, create marketing content, and connect with customers." />
                <FAQNode q="Is there any setup fee?" a="No. There are no setup fees or hidden charges. You only pay the flat monthly subscription." />
                <FAQNode q="Do I need technical knowledge?" a="Not at all. BrandSync is built specifically for business owners. The interface is clean, intuitive, and incredibly easy to use." />
                <FAQNode q="Can I use it on mobile?" a="Yes. The platform is fully cloud-based and responsive, working seamlessly on desktop, tablet, and mobile devices." />
                <FAQNode q="Is my data secure?" a="Absolutely. We use industry-standard encryption and secure cloud infrastructure to protect your business and customer data." />
              </div>
           </div>

        </div>
      </section>

      {/* ================= 09. FINAL CTA & FOOTER ================= */}
      <footer className="bg-white border-t border-slate-200 text-center pt-16 md:pt-24 pb-8 px-4">
         <div className="max-w-3xl mx-auto mb-16 md:mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Ready to grow your business?</h2>
            <p className="text-sm md:text-base text-slate-500 mb-8 max-w-xl mx-auto">Join BrandSync today and start attracting more customers, earning more Google reviews, and marketing your business effortlessly with AI.</p>
            <Link href="/auth" className="inline-flex items-center justify-center px-8 py-3.5 bg-[#3956BC] text-white font-semibold text-sm md:text-base hover:bg-slate-800 transition-colors rounded-xl shadow-md">
               Start free trial — Only ₹399/mo
            </Link>
         </div>

         <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 border-t border-slate-100 pt-8">
            <div className="text-lg font-bold text-slate-900 tracking-tight">
              Brand<span className="text-[#3956BC]">Sync</span>
            </div>
            <div className="text-xs md:text-sm text-slate-500 font-medium">
               &copy; {new Date().getFullYear()} BrandSync. Powered by Oktacon Softwares.
            </div>
         </div>
      </footer>

    </main>
  );
}

// --- REUSABLE UI COMPONENTS ---

function HeroBadge({ icon, text }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full text-xs md:text-sm font-medium text-slate-700 shadow-sm">
      <span>{icon}</span> {text}
    </div>
  );
}

function ProblemItem({ text }) {
  return (
    <li className="flex items-start gap-3 text-sm md:text-base text-slate-600 font-medium">
       <XCircle size={18} className="text-slate-300 shrink-0 mt-0.5" /> {text}
    </li>
  );
}

function FeatureBlock({ icon, title, subtitle, quote, features }) {
  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 hover:border-slate-300 transition-colors shadow-sm">
       <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50/50 rounded-xl flex items-center justify-center text-[#3956BC] border border-blue-100 mb-5">
          {icon}
       </div>
       <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-1">{title}</h3>
       <p className="text-sm md:text-[15px] text-slate-500 font-medium mb-6">{subtitle}</p>
       
       <div className="flex flex-col gap-3 mb-6">
          {features.map((f, i) => (
             <div key={i} className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#3956BC] shrink-0 mt-0.5" />
                <span className="text-xs md:text-sm text-slate-600 font-medium">{f}</span>
             </div>
          ))}
       </div>

       {quote && (
          <div className="bg-slate-50 border-l-2 border-[#3956BC] px-4 py-3 text-xs md:text-sm font-medium text-slate-700 italic rounded-r-lg">
            "{quote}"
          </div>
       )}
    </div>
  );
}

function StepCard({ num, title, desc }) {
  return (
    <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center shadow-sm">
       <div className="w-8 h-8 mx-auto bg-white border border-slate-200 text-slate-700 rounded-full flex items-center justify-center font-bold text-sm mb-3 shadow-sm">
         {num}
       </div>
       <div className="font-semibold text-slate-900 text-sm mb-1">{title}</div>
       <div className="text-xs text-slate-500 font-medium">{desc}</div>
    </div>
  );
}

function IndustryPill({ icon, name }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 bg-white border border-slate-200 rounded-full text-xs md:text-sm font-medium text-slate-700 shadow-sm hover:shadow-md transition-shadow cursor-default">
       <span>{icon}</span> {name}
    </div>
  );
}

function TableRow({ feature }) {
  return (
    <tr>
      <td className="py-4 px-4 md:px-6 font-medium text-sm md:text-base text-slate-700">{feature}</td>
      <td className="py-4 px-4 md:px-6 text-center text-slate-300 border-x border-slate-200"><XCircle size={18} className="mx-auto" /></td>
      <td className="py-4 px-4 md:px-6 text-center text-[#3956BC] bg-blue-50/30"><CheckCircle2 size={20} className="mx-auto" /></td>
    </tr>
  );
}

function CheckItem({ text }) {
  return (
    <li className="flex items-center gap-3 text-sm md:text-base font-medium text-slate-700">
      <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
         <CheckCircle2 size={14} className="text-[#3956BC]" />
      </div>
      {text}
    </li>
  );
}

function FAQNode({ q, a }) {
  return (
    <div className="bg-white border border-slate-200 p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
       <h4 className="text-sm md:text-base font-bold text-slate-900 mb-2">{q}</h4>
       <p className="text-xs md:text-sm text-slate-600 leading-relaxed font-medium">{a}</p>
    </div>
  );
}
