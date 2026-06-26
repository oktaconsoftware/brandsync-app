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
//   Radio // <--- Add this line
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

//   const techPattern = `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h1v1H0V0zm10 10h1v1h-1v-1z' fill='%233956BC' fill-opacity='0.05'/%3E%3C/svg%3E")`;

//   return (
//     <main className="bg-[#F1F5F9] text-slate-900 selection:bg-[#3956BC] selection:text-white antialiased font-['Poppins',sans-serif] text-[10px]">
      
//     {/* ================= 01. HERO: SYSTEM CORE INITIALIZATION ================= */}

// <section className="relative pt-6 pb-10 md:pt-8 md:pb-12 bg-white border-b border-slate-200 overflow-hidden px-4 font-['Poppins',sans-serif]">
//   {/* Architectural Grid Background */}
//   <div className="absolute inset-0 opacity-[0.12] pointer-events-none" 
//        style={{ backgroundImage: `radial-gradient(#3956BC 0.5px, transparent 0.5px)`, backgroundSize: '18px 18px' }} />
  
//   <div className="max-w-7xl mx-auto relative z-10">
//     {/* Top Status Header - Technical Detail */}
//     <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8 pb-4 border-b border-slate-100 gap-4">
//       <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
//         <div className="flex items-center gap-2">
//           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
//           <span className="text-[12px] font-semibold text-slate-500">System: Operational</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <span className="text-[12px] font-semibold text-slate-500">Latency: 0.04ms</span>
//         </div>
//         <div className="flex items-center gap-2">
//           <span className="text-[12px] font-semibold text-slate-500">Nodes: 2,400+ Active</span>
//         </div>
//       </div>
//       <div className="text-[12px] font-semibold text-[#3956BC] w-full sm:w-auto sm:text-right">
//         Last_Sync: {new Date().toLocaleTimeString()}
//       </div>
//     </div>

//     <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      
//       {/* LEFT COLUMN: ARCHITECTURAL COMMANDS */}
//       <motion.div 
//         className="lg:col-span-7 space-y-6 md:space-y-8"
//         initial={{ opacity: 0, y: 10 }} 
//         animate={{ opacity: 1, y: 0 }} 
//         transition={{ duration: 0.5 }}
//       >
//         <div className="space-y-4">
//           <div className="inline-flex items-center gap-2 px-2 py-1 bg-slate-900 text-white text-[11px] font-base rounded-md">
//             <Cpu size={12} className="text-[#3956BC]" /> Autonomous Brand Engine v2.6
//           </div>

//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 leading-tight">
//             Automate Your <br className="hidden sm:inline" /> 
//             <span className="text-[#3956BC]">Reputation Empire.</span>
//           </h1>

//           <p className="text-slate-500 text-[13px] md:text-[14px] max-w-xl font-base leading-relaxed">
//             BrandSync deploys an autonomous AI layer over your physical business. 
//             From instant NFC triggers to NLP-driven review responses, we automate 
//             the entire social proof lifecycle so you can dominate local search 
//             on total autopilot.
//           </p>
//         </div>

//         {/* Technical Capabilities Matrix: AI & Automation Focus */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 max-w-lg">
//           <div className="flex items-start gap-3">
//             <Zap size={16} className="text-[#3956BC] mt-0.5 shrink-0" fill="currentColor" />
//             <div>
//               <div className="text-[14px] font-semibold text-slate-800">AI Intercept</div>
//               <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Autonomous routing of sub-par feedback</div>
//             </div>
//           </div>
//           <div className="flex items-start gap-3">
//             <RefreshCcw size={16} className="text-[#3956BC] mt-0.5 shrink-0" />
//             <div>
//               <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">Auto-Sync Sync</div>
//               <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Zero-latency Google Profile broadcast</div>
//             </div>
//           </div>
//           <div className="flex items-start gap-3">
//             <MessageSquare size={16} className="text-[#3956BC] mt-0.5 shrink-0" />
//             <div>
//               <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">NLP Auto-Replies</div>
//               <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">AI-written SEO responses to every review</div>
//             </div>
//           </div>
//           <div className="flex items-start gap-3">
//             <TrendingUp size={16} className="text-[#3956BC] mt-0.5 shrink-0" />
//             <div>
//               <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">Velocity Bot</div>
//               <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Maintains 5-star frequency via AI nudges</div>
//             </div>
//           </div>
//         </div>

//         {/* Primary CTA & Rating Sync */}
//         <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 sm:gap-8 pt-4">
//           <Link href="/auth" className="h-12 px-8 bg-[#3956BC] text-white flex items-center justify-center font-semibold text-[13px] hover:bg-slate-900 transition-all rounded-md group shadow-xl shadow-blue-500/20 text-center sm:w-auto w-full">
//              Activate AI Sync <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
//           </Link>

//           <div className="flex items-center gap-4 border-t pt-4 sm:border-t-0 sm:border-l border-slate-100 sm:pt-0 sm:pl-8">
//             <div className="flex -space-x-2 shrink-0">
//               {[...Array(3)].map((_, i) => (
//                 <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[12px] shadow-sm">
//                   🤖
//                 </div>
//               ))}
//             </div>
//             <div>
//               <div className="text-[15px] font-semibold leading-none text-slate-900 tracking-tighter">99.9%</div>
//               <div className="text-[10px] font-base text-slate-400 uppercase tracking-widest mt-1">Automation Accuracy</div>
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       {/* RIGHT COLUMN: HARDWARE & SYSTEM FEED */}
//       <motion.div 
//         className="lg:col-span-5 space-y-4 w-full"
//         variants={staggerContainer} initial="initial" animate="whileInView"
//       >
//         <div className="grid grid-cols-2 gap-2">
//           <BentoMini icon={<ShieldAlert size={16}/>} title="The Shield" sub="Security Layer" />
//           <BentoMini icon={<SmartphoneNfc size={16}/>} title="NFC Nodes" sub="Hardware Logic" />
//           <BentoMini icon={<MessageSquare size={16}/>} title="AI Nudges" sub="NLP Requests" />
//           <BentoMini icon={<Activity size={16}/>} title="Rank Pack" sub="Search Velocity" />
//         </div>

//         {/* Live System Log Preview */}
//         <div className="bg-[#0f172a] rounded-md p-4 sm:p-6 font-mono text-[10px] border border-slate-800 shadow-2xl relative overflow-hidden group">
//           <div className="flex items-center justify-between mb-4 text-slate-500 border-b border-slate-800 pb-3">
//             <span className="flex items-center gap-2">
//               <Terminal size={14} className="text-[#2BD4E4]" /> active_log.sh
//             </span>
//             <span className="text-emerald-500 animate-pulse">● Real-time</span>
//           </div>
//           <div className="space-y-1.5 text-slate-400 break-words overflow-x-auto">
//             <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:04] <span className="text-[#3956BC]">INIT</span> node_link_active</p>
//             <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:06] <span className="text-emerald-500">SCAN</span> user_auth_success</p>
//             <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:12] <span className="text-[#2BD4E4]">AI_PROCESS</span> review_packet_ready</p>
//             <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:15] <span className="text-[#3956BC]">SYNC</span> maps_api_success</p>
//             <p className="text-slate-600 animate-pulse">_</p>
//           </div>
//           <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
//             <Radio size={80} className="text-white" />
//           </div>
//         </div>

//         {/* Technical Trust Strip */}
//         <div className="bg-slate-50 p-4 rounded-md border border-slate-100 flex items-center justify-between gap-2 flex-wrap">
//            <div className="text-[12px] font-semibold text-slate-400">Compliance Verified</div>
//            <div className="flex gap-4 grayscale opacity-60">
//               <span className="text-[10px] font-base">Google Cloud</span>
//               <span className="text-[10px] font-base">NLP Engine</span>
//            </div>
//         </div>
//       </motion.div>
      
//     </div>
//   </div>
// </section>



//       {/* ================= 02. NETWORK METRICS ================= */}
//       <section className="bg-white border-b border-slate-200 py-5 px-4">
//         <motion.div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
//           <MetricNode label="Sync Velocity" value="+410.2%" />
//           <MetricNode label="Intercept Ratio" value="94.2%" />
//           <MetricNode label="NFC Latency" value="0.04ms" />
//           <MetricNode label="Sync Integrity" value="100%" />
//           <MetricNode label="Uptime" value="99.9%" />
//         </motion.div>
//       </section>

//       {/* ================= 03. PIPELINE SCHEMATIC ================= */}
//       <section className="py-10 max-w-7xl mx-auto px-4">
//         <motion.div className="flex items-center gap-4 mb-8" {...fadeInUp}>
//           <h2 className="text-[16px] font-bold  text-slate-700">System_Architecture_Pipeline</h2>
//           <div className="h-px flex-1 bg-slate-200" />
//         </motion.div>
        
        

//         <motion.div className="grid lg:grid-cols-4 gap-3" variants={staggerContainer} initial="initial" whileInView="whileInView">
//           <PipelineCard num="01" title="Capture" icon={<Fingerprint size={20}/>} desc="NTAG215 hardware nodes trigger immediate POS touch-points." />
//           <PipelineCard num="02" title="Shield" icon={<Filter size={20}/>} desc="AI routes low ratings to private terminals before Google sync." />
//           <PipelineCard num="03" title="Calibrate" icon={<RefreshCcw size={20}/>} desc="5-star reviews are SEO-optimized and transmitted to Maps." />
//           <PipelineCard num="04" title="Retain" icon={<Database size={20}/>} desc="WhatsApp AI re-engages customers via seasonal revisit triggers." />
//         </motion.div>
//       </section>

//       {/* ================= 04. THE SHIELD MODULE ================= */}
//       <section className="py-10 bg-slate-900 text-white overflow-hidden px-4">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//            <motion.div {...fadeInUp}>
//               <div className="text-[14px] font-bold text-[#3956BC]  mb-4">Reputation Security</div>
//               <h2 className="text-2xl font-bold  tracking-tighter mb-6">Negative Sentiment Shield 🔰</h2>
//               <p className="text-[12px] text-slate-400 font-medium   leading-relaxed mb-8">
//                 Our gateway acts as a digital firewall. Customers selecting low ratings are instantly routed to an internal feedback terminal, alerting you via WhatsApp while keeping your public profile clean.
//               </p>
//               <div className="space-y-4">
//                  <ShieldList icon={<ShieldAlert size={16}/>} text="Private Resolution Protocol" />
//                  <ShieldList icon={<Check size={16}/>} text="Automatic 5.0 Protection" />
//                  <ShieldList icon={<Zap size={16}/>} text="Real-time Owner Alerts" />
//               </div>
//            </motion.div>
//            <motion.div className="bg-[#0f172a] p-8 rounded-md border border-slate-800 font-mono text-[12px]" initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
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
//         <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-md overflow-hidden shadow-sm" variants={staggerContainer} initial="initial" whileInView="whileInView">
//            <ModuleCard icon={<Code size={24} />} title="AI_Reply" desc="Auto-generates SEO responses." />
//            <ModuleCard icon={<Layers size={24} />} title="Multi_Node" desc="Manage 10+ locations." />
//            <ModuleCard icon={<Server size={24} />} title="Cloud_Sync" desc="Real-time Google API sync." />
//            <ModuleCard icon={<Lock size={24} />} title="Privacy" desc="GDPR/Compliance Shield." />
//         </motion.div>
//       </section>

//       {/* ================= 06. PRICING CONSOLE (HIGH DENSITY) ================= */}
      
// {/* new added */}
// <section id="pricing" className="py-16 bg-[#F8FAFC] border-y border-slate-200 px-4">
//         <div className="max-w-7xl mx-auto">
//           <motion.div className="text-center mb-12" {...fadeInUp}>
//             <h2 className="text-[28px] font-bold   mb-3">Pricing & Plans</h2>
//             <p className="text-[14px] font-semibold text-slate-400  leading-none">Scalable Infrastructure for Market Dominance</p>
//           </motion.div>
//           <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={staggerContainer} initial="initial" whileInView="whileInView">
//             <PricingCard 
//               tier="Basic " price="399" highlight
//               features={[
//                 "AI WhatsApp Request", "NFC Smart Card", "PVC QR Stand", 
//                 "Reputation Shield", "Monthly ROI PDF", "Safe-Send Mode",
//                 "Hardware Logistics", "Cloud Dashboard"
//               ]} 
//             />
//             <div className="pointer-events-none opacity-60">
//               <PricingCard 
//                 tier="Pro " price="799" 
//                 features={[
//                   "Everything in Booster+", "AI Customer Database", "AI Revisit Triggers", 
//                   "Festival Greetings", "Sentiment Insights", "AI Review Replies",
//                   "Advanced SEO Tracking", "Staff Leaderboard"
//                 ]} 
//               />
//             </div>
//             <div className="pointer-events-none opacity-60">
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
//           <h3 className="text-[20px] font-bold  ">Industry Velocity ROI 💰</h3>
//         </motion.div>
//         <motion.div className="grid grid-cols-2 md:grid-cols-6 gap-3" variants={staggerContainer} initial="initial" whileInView="whileInView">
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
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//           <motion.div className="space-y-7" {...fadeInUp}>
//             <h3 className="text-[24px] font-bold  tracking-tighter">Hardware Logistics</h3>
//             <p className="text-[14px] text-slate-400 font-base  leading-relaxed">
//               We ship custom-branded NTAG215 NFC cards and PVC panels within 48h. Each node is pre-programmed to your unique Google CID and hardware-locked for enterprise security.
//             </p>
//             <div className="grid grid-cols-2 gap-3">
//                <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
//                   <div className="text-[14px] font-semibold text-slate-400  mb-2">Frequency</div>
//                   <div className="text-[12px] font-bold  text-slate-900 leading-none">13.56 MHz</div>
//                </div>
//                <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
//                   <div className="text-[14px] font-semibold text-slate-400  mb-2">Chipset</div>
//                   <div className="text-[12px] font-bold  text-slate-900 leading-none">NTAG215_Pro</div>
//                </div>
//             </div>
//           </motion.div>
//           <motion.div className="bg-slate-100 rounded-md h-56 flex items-center justify-center border border-slate-200 shadow-inner" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
//              <SmartphoneNfc size={64} className="text-slate-300" />
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= 07. GLOBAL NODE DEPLOYMENT (SOCIAL PROOF MATRIX) ================= */}
// <section className="py-10 bg-white border-t border-slate-200 overflow-hidden font-['Poppins',sans-serif]">
//   <div className="max-w-7xl mx-auto px-4">
//     <div className="grid lg:grid-cols-12 gap-8 items-center">
      
//       {/* LEFT: WORLD MAP DATA VISUAL */}
//       <div className="lg:col-span-7 relative bg-slate-900 rounded-md p-4 border border-slate-800 shadow-2xl overflow-hidden group">
//         {/* Abstract Map Overlay */}
//         <div className="absolute inset-0 opacity-20 grayscale pointer-events-none" 
//              style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/carbon-fibre.png')` }} />
        
//         <div className="relative z-10">
//           <div className="flex items-center justify-between mb-8">
//             <div className="flex items-center gap-3">
//               <Globe size={20} className="text-[#2BD4E4] animate-pulse" />
//               <span className="text-[16px] font-bold   text-white">Live Deployment Heatmap</span>
//             </div>
//             <div className="flex gap-2 text-[12px] font-base  text-slate-500">
               
//                <span>Uptime: 99.9%</span>
//             </div>
//           </div>

//           {/* Simulated Node Hits */}
//           <div className="space-y-5">
//              <MapPulse city="Mumbai Node_01" status="SYNC ACTIVE" time="2ms" />
//              <MapPulse city="Delhi Node_04" status="NFC TOUCH" time="14ms" />
//              <MapPulse city="Bangalore Node_02" status="AI GEN REPLY" time="8ms" />
//              <MapPulse city="Dubai Node_01" status="SYNC ACTIVE" time="4ms" />
//           </div>
//         </div>

//         {/* Technical Grid Decoration */}
//         <div className="absolute bottom-0 right-0 p-4 opacity-5">
//            <Layers size={140} className="text-white" />
//         </div>
//       </div>

//       {/* RIGHT: MERCHANT TRUST CONTENT */}
//       <div className="lg:col-span-5 space-y-5">
//         <div>
//           <div className="inline-block px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-base rounded-md mb-4 border border-slate-200">
//             Global Trust
//           </div>
//           <h2 className="text-[28px] font-bold text-slate-900">
//             The Elite <span className="text-[#3956BC]">Merchant Network.</span>
//           </h2>
//         </div>

//         <p className="text-[14px] text-slate-400 font-lg leading-relaxed">
//           The BrandSync infrastructure powers reputation management for over 2,400+ physical outlets globally. From luxury clinics to high-traffic retail chains, our nodes provide the standard for verified brand authority.
//         </p>

//         {/* Merchant Category Matrix */}
//         <div className="grid grid-cols-2 gap-2 pt-4">
//            <div className="p-3 bg-slate-50 border border-slate-100 rounded-md">
//               <div className="text-[16px] font-bold text-slate-900 mb-1">140k+</div>
//               <div className="text-[12px] font-base text-slate-400">Reviews Synced Daily</div>
//            </div>
//            <div className="p-3 bg-slate-50 border border-slate-100 rounded-md">
//               <div className="text-[16px] font-bold text-slate-900 mb-1">92%</div>
//               <div className="text-[12px] font-base   text-slate-400">Competitor Rank Takeover</div>
//            </div>
//         </div>
//       </div>

//     </div>
//   </div>
// </section>



// {/* ================= 08. TECHNICAL KNOWLEDGE BASE // FAQ ================= */}
// <section className="py-12 bg-white border-y border-slate-200 font-['Poppins',sans-serif]">
//   <div className="max-w-7xl mx-auto px-4">
//     <div className="grid lg:grid-cols-12 gap-10">
      
//       {/* LEFT: DOCUMENTATION HEADER */}
//       <div className="lg:col-span-4 space-y-6 flex flex-col justify-center">
//         <div>
//           <div className="items-center gap-2 bg-slate-100 px-2 py-1 text-black text-[14px] font-base mb-4">
//             Support 🫶🏼
//           </div>
//           <h2 className="text-[28px] font-bold  text-slate-900">
//             System <span className="text-[#3956BC]">Briefing.</span>
//           </h2>
//         </div>
        
//         <p className="text-[14px] text-slate-500 font-base   leading-relaxed">
//           Technical documentation regarding hardware deployment, API synchronization, and reputation shield protocols.
//         </p>

//         <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
//           <div className="flex items-center gap-2 mb-2">
//             <Terminal size={14} className="text-[#3956BC]" />
//             <span className="text-[16px] font-semibold  text-slate-900">Need Direct Assistance?</span>
//           </div>
//           <p className="text-[14px] text-slate-400 font-base  mb-4">
//             Our infrastructure engineers are available for node calibration.
//           </p>
//           <button className="w-full py-2 bg-slate-900 text-white text-[10px] font-lg  tracking-widest rounded-md hover:bg-[#3956BC] transition-all">
//             Open Support Ticket
//           </button>
//         </div>
//       </div>

//       {/* RIGHT: DATA-DENSE FAQ GRID */}
//       <div className="lg:col-span-8 grid md:grid-cols-2 gap-x-8 gap-y-6">
//         <FAQNode 
//           q="Is this compliant with Google TOS?" 
//           a="Yes. The system automates the request for reviews from real, physical customers. We do not generate fake feedback; we simply optimize the capture velocity of authentic customer experiences." 
//         />
//         <FAQNode 
//           q="How does the Shield Protocol function?" 
//           a="Upon NFC trigger, the user is presented with a sentiment gateway. Logic-gates route 1-3 star selections to a private merchant terminal, while 4-5 star signals are authorized for Google Maps sync." 
//         />
//         <FAQNode 
//           q="What is the hardware lead time?" 
//           a="Hardware nodes (NTAG215) are custom-branded and programmed within 24 hours of identity verification. Global shipping typically completes within 48-72 hours post-production." 
//         />
//         <FAQNode 
//           q="Can I manage multiple terminal nodes?" 
//           a="The Empire Scale plan allows for multi-outlet synchronization. You can manage distinct Google Business CID profiles through a single unified command console." 
//         />
//         <FAQNode 
//           q="Does it require customer app installation?" 
//           a="Negative. The system utilizes native NFC NDEF protocols and standard browser-based WhatsApp triggers. No external client-side software is required for the review lifecycle." 
//         />
//         <FAQNode 
//           q="What happens if the API disconnects?" 
//           a="Our system features an Offline Queue. Reviews captured during a rare sync-outage are cached with AES-256 encryption and broadcasted automatically once the node heart-beat is restored." 
//         />
//       </div>

//     </div>
//   </div>
// </section>


//     </main>
//   );
// }

// {/* --- REUSABLE COMPONENTS --- */}

// function BentoMini({ icon, title, sub }) {
//   return (
//     <motion.div variants={fadeInUp} className="bg-white p-6 border border-slate-100 rounded-md hover:border-[#3956BC]/30 transition-all shadow-sm group">
//       <div className="text-[#3956BC] mb-3 group-hover:scale-110 transition-transform">{icon}</div>
//       <div className="text-[12px] font-semibold  tracking-tight text-slate-900 leading-none">{title}</div>
//       <div className="text-[10px] font-base   text-slate-400 mt-2">{sub}</div>
//     </motion.div>
//   );
// }

// function MetricNode({ label, value }) {
//   return (
//     <motion.div variants={fadeInUp} className="text-left border-l border-slate-200 pl-6">
//       <div className="text-[14px] font-semibold  text-slate-700 mb-2">{label}</div>
//       <div className="text-[12px] font-[550] text-slate-400 leading-none">{value}</div>
//     </motion.div>
//   );
// }

// function PipelineCard({ num, title, icon, desc }) {
//   return (
//     <motion.div variants={fadeInUp} className="bg-white p-8 border border-slate-200 rounded-md hover:bg-[#F8FAFC] transition-colors group relative overflow-hidden">
//       <div className="text-[14px] font-bold text-[#3956BC] mb-4">[{num}]</div>
//       <div className="mb-4 text-slate-400 group-hover:text-slate-900 transition-colors">{icon}</div>
//       <h3 className="text-[14px] font-bold   text-slate-900 mb-3">{title}</h3>
//       <p className="text-[12px] text-slate-500 font-medium leading-relaxed  tracking-tight">{desc}</p>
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


// {/* --- HELPER SUB-COMPONENT --- */}

// function MapPulse({ city, status, time }) {
//   return (
//     <div className="flex items-center justify-between p-2 bg-white/5 border border-white/10 rounded-sm hover:bg-white/10 transition-colors cursor-default group/line">
//       <div className="flex items-center gap-3">
//         <div className="w-1 h-1 rounded-full bg-[#2BD4E4] shadow-[0_0_8px_#2BD4E4]" />
//         <span className="text-[12px] font-mono text-slate-400  tracking-tighter">{city}</span>
//       </div>
//       <div className="flex items-center gap-4">
//         <span className="text-[12px] font-mono text-emerald-500  opacity-0 group-hover/line:opacity-100 transition-opacity">{status}</span>
//         <span className="text-[12px] font-mono text-slate-500">{time}</span>
//       </div>
//     </div>
//   );
// }

// function ModuleCard({ icon, title, desc }) {
//   return (
//     <motion.div variants={fadeInUp} className="bg-white p-8 hover:bg-slate-50 transition-colors border-r border-slate-200 last:border-0 text-center">
//        <div className="flex justify-center mb-4 text-slate-400">{icon}</div>
//        <div className="text-[14px] font-bold  mb-2">{title}</div>
//        <div className="text-[12px] font-medium text-slate-400  ">{desc}</div>
//     </motion.div>
//   );
// }

// function SectorCard({ icon, label, roi }) {
//   return (
//     <motion.div variants={fadeInUp} className="bg-white border border-slate-100 p-6 rounded-md text-center group hover:border-[#3956BC]/20 transition-all shadow-sm">
//        <div className="text-2xl mb-3">{icon}</div>
//        <div className="text-[16px] font-bold  mb-1 text-slate-900">{label}</div>
//        <div className="text-[12px] font-semibold text-blue-300  ">ROI: {roi}</div>
//     </motion.div>
//   );
// }

// function PricingCard({ tier, price, features, highlight }) {
//   return (
//     <motion.div variants={fadeInUp} className={`p-8 rounded-2xl border transition-all flex flex-col ${highlight ? 'bg-white border-[#3956BC] shadow-2xl scale-105 z-10' : 'bg-white border-slate-100 shadow-sm'}`}>
//       <div className="flex justify-between items-start mb-3">
//         <span className="text-[14px] font-semibold  opacity-40">{tier} Tier</span>
//         {highlight && <div className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse" />}
//       </div>
//       <div className="mb-5 text-left">
//         <span className="text-3xl font-bold  text-slate-900">₹{price}</span>
//         <span className="text-[11px] font-bold  opacity-40  ml-3">/ month</span>
//       </div>
//       <ul className="space-y-4 mb-7 flex-1 border-t border-slate-50 pt-4">
//         {features.map(f => (
//           <li key={f} className="flex items-center gap-4 text-[14px] font-semibold  tracking-tight opacity-70">
//             <Check size={12} className="text-[#3956BC]" /> {f}
//           </li>
//         ))}
//       </ul>
//       <Link href="/auth" className={`w-full py-5 text-[14px] font-semibold  text-center block rounded-xl ${highlight ? 'bg-[#3956BC] text-white shadow-xl' : 'bg-slate-900 text-white hover:bg-[#3956BC]'}`}>
//         Deploy {tier.split(' ')[0]}
//       </Link>
//     </motion.div>
//   );
// }



// {/* --- HELPER SUB-COMPONENT --- */}

// function FAQNode({ q, a }) {
//   return (
//     <div className="group border-b border-slate-100 pb-4 hover:border-[#3956BC]/30 transition-colors">
//       <div className="flex items-start gap-3 mb-2">
//         <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#3956BC] shrink-0" />
//         <h4 className="text-[14px] font-semibold text-slate-900 leading-tight">
//           {q}
//         </h4>
//       </div>
//       <p className="text-[12px] text-slate-400 font-sm   leading-normal pl-4">
//         {a}
//       </p>
//     </div>
//   );
// }
// {/* --- HELPER SUB-COMPONENTS --- */}

// function SyncFeature({ icon, label }) {
//   return (
//     <div className="flex items-center gap-3 px-3 py-2 bg-white border border-slate-500 rounded-md">
//       <div className="text-[#3956BC]">{icon}</div>
//       <span className="text-[10px] font-base  text-slate-500">{label}</span>
//     </div>
//   );
// }

// function SyncActivity({ user, status, rating, color = "text-[#3956BC]" }) {
//   return (
//     <div className="p-2 border border-slate-50 bg-slate-100 rounded-sm flex items-center justify-between">
//       <div className="flex items-center gap-2">
//         <div className="w-1 h-1 rounded-full bg-slate-300" />
//         <span className="text-[12px] font-bold text-slate-300">{user}</span>
//       </div>
//       <div className="flex items-center gap-3">
//         <span className={`text-[10px] font-semibold  ${color}`}>{status}</span>
//         <span className="text-[10px] font-semibold text-slate-300">{rating} ★</span>
//       </div>
//     </div>
//   );
// }

// function DataBit({ label, val }) {
//   return (
//     <div className="flex justify-between items-center border-b border-white/5 pb-1">
//       <span className="text-[10px] font-bold text-slate-500  tracking-widest">{label}</span>
//       <span className="text-[10px] font-bold text-white tracking-widest ">{val}</span>
//     </div>
//   );
// }
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  Cpu,
  Smartphone,
  ArrowRight,
  Activity,
  Check,
  BarChart3,
  Globe,
  MessageSquare,
  ShieldAlert,
  MapPin,
  TrendingUp,
  Terminal,
  Wifi,
  Fingerprint,
  RefreshCcw,
  Database,
  X,
  ZapOff,
  HardDrive,
  Filter,
  Search,
  Layers,
  Code,
  Server,
  Network,
  SmartphoneNfc,
  Key,
  Lock,
  Box,
  Layout,
  UserCheck,
  Radio
} from "lucide-react";

// Animation Variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } }
};

const techPattern = `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h1v1H0V0zm10 10h1v1h-1v-1z' fill='%233956BC' fill-opacity='0.05'/%3E%3C/svg%3E")`;

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="bg-[#F1F5F9] text-slate-900 selection:bg-[#3956BC] selection:text-white antialiased font-['Poppins',sans-serif] text-[10px]">
      
      {/* ================= 01. HERO: SYSTEM CORE INITIALIZATION ================= */}
      <section className="relative pt-6 pb-10 md:pt-8 md:pb-12 bg-white border-b border-slate-200 overflow-hidden px-4 font-['Poppins',sans-serif]">
        {/* Architectural Grid Background */}
        <div className="absolute inset-0 opacity-[0.12] pointer-events-none"
             style={{ backgroundImage: `radial-gradient(#3956BC 0.5px, transparent 0.5px)`, backgroundSize: '18px 18px' }} />
        
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Top Status Header - Technical Detail */}
          <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8 pb-4 border-b border-slate-100 gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[12px] font-semibold text-slate-500">System: Operational</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-semibold text-slate-500">Latency: 0.04ms</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[12px] font-semibold text-slate-500">Nodes: 2,400+ Active</span>
              </div>
            </div>
            <div className="text-[12px] font-semibold text-[#3956BC] w-full sm:w-auto sm:text-right">
              Last_Sync: {new Date().toLocaleTimeString()}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* LEFT COLUMN: ARCHITECTURAL COMMANDS */}
            <motion.div
              className="lg:col-span-7 space-y-6 md:space-y-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-2 py-1 bg-slate-900 text-white text-[11px] font-base rounded-md">
                  <Cpu size={12} className="text-[#3956BC]" /> Autonomous Brand Engine v2.6
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-900 leading-tight">
                  Automate Your <br className="hidden sm:inline" />
                  <span className="text-[#3956BC]">Reputation Empire.</span>
                </h1>

                <p className="text-slate-500 text-[13px] md:text-[14px] max-w-xl font-base leading-relaxed">
                  BrandSync deploys an autonomous AI layer over your physical business.
                  From instant NFC triggers to NLP-driven review responses, we automate
                  the entire social proof lifecycle so you can dominate local search
                  on total autopilot.
                </p>
              </div>

              {/* Technical Capabilities Matrix: AI & Automation Focus */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 max-w-lg">
                <div className="flex items-start gap-3">
                  <Zap size={16} className="text-[#3956BC] mt-0.5 shrink-0" fill="currentColor" />
                  <div>
                    <div className="text-[14px] font-semibold text-slate-800">AI Intercept</div>
                    <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Autonomous routing of sub-par feedback</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <RefreshCcw size={16} className="text-[#3956BC] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">Auto-Sync Sync</div>
                    <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Zero-latency Google Profile broadcast</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageSquare size={16} className="text-[#3956BC] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">NLP Auto-Replies</div>
                    <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">AI-written SEO responses to every review</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp size={16} className="text-[#3956BC] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[14px] font-semibold text-slate-800 uppercase tracking-tight">Velocity Bot</div>
                    <div className="text-[11px] font-base text-slate-400 mt-1 uppercase tracking-tighter">Maintains 5-star frequency via AI nudges</div>
                  </div>
                </div>
              </div>

              {/* Primary CTA & Rating Sync */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 sm:gap-8 pt-4">
                <Link href="/auth" className="h-12 px-8 bg-[#3956BC] text-white flex items-center justify-center font-semibold text-[13px] hover:bg-slate-900 transition-all rounded-md group shadow-xl shadow-blue-500/20 text-center sm:w-auto w-full">
                   Activate AI Sync <ArrowRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
                </Link>

                <div className="flex items-center gap-4 border-t pt-4 sm:border-t-0 sm:border-l border-slate-100 sm:pt-0 sm:pl-8">
                  <div className="flex -space-x-2 shrink-0">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-9 h-9 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[12px] shadow-sm">
                        🤖
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="text-[15px] font-semibold leading-none text-slate-900 tracking-tighter">99.9%</div>
                    <div className="text-[10px] font-base text-slate-400 uppercase tracking-widest mt-1">Automation Accuracy</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: HARDWARE & SYSTEM FEED */}
            <motion.div
              className="lg:col-span-5 space-y-4 w-full"
              variants={staggerContainer} initial="initial" animate="whileInView"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <BentoMini icon={<ShieldAlert size={16}/>} title="The Shield" sub="Security Layer" />
                <BentoMini icon={<SmartphoneNfc size={16}/>} title="NFC Nodes" sub="Hardware Logic" />
                <BentoMini icon={<MessageSquare size={16}/>} title="AI Nudges" sub="NLP Requests" />
                <BentoMini icon={<Activity size={16}/>} title="Rank Pack" sub="Search Velocity" />
              </div>

              {/* Live System Log Preview */}
              <div className="bg-[#0f172a] rounded-md p-4 sm:p-6 font-mono text-[10px] border border-slate-800 shadow-2xl relative overflow-hidden group">
                <div className="flex items-center justify-between mb-4 text-slate-500 border-b border-slate-800 pb-3">
                  <span className="flex items-center gap-2">
                    <Terminal size={14} className="text-[#2BD4E4]" /> active_log.sh
                  </span>
                  <span className="text-emerald-500 animate-pulse">● Real-time</span>
                </div>
                <div className="space-y-1.5 text-slate-400 break-words overflow-x-auto">
                  <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:04] <span className="text-[#3956BC]">INIT</span> node_link_active</p>
                  <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:06] <span className="text-emerald-500">SCAN</span> user_auth_success</p>
                  <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:12] <span className="text-[#2BD4E4]">AI_PROCESS</span> review_packet_ready</p>
                  <p className="group-hover:text-white transition-colors">[{new Date().getHours()}:01:15] <span className="text-[#3956BC]">SYNC</span> maps_api_success</p>
                  <p className="text-slate-600 animate-pulse">_</p>
                </div>
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                  <Radio size={80} className="text-white" />
                </div>
              </div>

              {/* Technical Trust Strip */}
              <div className="bg-slate-50 p-4 rounded-md border border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                 <div className="text-[12px] font-semibold text-slate-400">Compliance Verified</div>
                 <div className="flex gap-4 grayscale opacity-60">
                    <span className="text-[10px] font-base">Google Cloud</span>
                    <span className="text-[10px] font-base">NLP Engine</span>
                 </div>
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* ================= 02. NETWORK METRICS ================= */}
      <section className="bg-white border-b border-slate-200 py-5 px-4">
        <motion.div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
          <MetricNode label="Sync Velocity" value="+410.2%" />
          <MetricNode label="Intercept Ratio" value="94.2%" />
          <MetricNode label="NFC Latency" value="0.04ms" />
          <MetricNode label="Sync Integrity" value="100%" />
          <div className="col-span-2 sm:col-span-1">
            <MetricNode label="Uptime" value="99.9%" />
          </div>
        </motion.div>
      </section>

      {/* ================= 03. PIPELINE SCHEMATIC ================= */}
      <section className="py-10 max-w-7xl mx-auto px-4">
        <motion.div className="flex items-center gap-4 mb-8" {...fadeInUp}>
          <h2 className="text-[16px] font-bold text-slate-700">System_Architecture_Pipeline</h2>
          <div className="h-px flex-1 bg-slate-200" />
        </motion.div>

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" variants={staggerContainer} initial="initial" whileInView="whileInView">
          <PipelineCard num="01" title="Capture" icon={<Fingerprint size={20}/>} desc="NTAG215 hardware nodes trigger immediate POS touch-points." />
          <PipelineCard num="02" title="Shield" icon={<Filter size={20}/>} desc="AI routes low ratings to private terminals before Google sync." />
          <PipelineCard num="03" title="Calibrate" icon={<RefreshCcw size={20}/>} desc="5-star reviews are SEO-optimized and transmitted to Maps." />
          <PipelineCard num="04" title="Retain" icon={<Database size={20}/>} desc="WhatsApp AI re-engages customers via seasonal revisit triggers." />
        </motion.div>
      </section>

      {/* ================= 04. THE SHIELD MODULE ================= */}
      <section className="py-10 bg-slate-900 text-white overflow-hidden px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
           <motion.div {...fadeInUp}>
              <div className="text-[14px] font-bold text-[#3956BC] mb-4">Reputation Security</div>
              <h2 className="text-2xl font-bold tracking-tighter mb-6">Negative Sentiment Shield 🔰</h2>
              <p className="text-[12px] text-slate-400 font-medium leading-relaxed mb-8">
                Our gateway acts as a digital firewall. Customers selecting low ratings are instantly routed to an internal feedback terminal, alerting you via WhatsApp while keeping your public profile clean.
              </p>
              <div className="space-y-4">
                 <ShieldList icon={<ShieldAlert size={16}/>} text="Private Resolution Protocol" />
                 <ShieldList icon={<Check size={16}/>} text="Automatic 5.0 Protection" />
                 <ShieldList icon={<Zap size={16}/>} text="Real-time Owner Alerts" />
              </div>
           </motion.div>
           <motion.div className="bg-[#0f172a] p-6 sm:p-8 rounded-md border border-slate-800 font-mono text-[12px]" initial={{ scale: 0.9, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
              <div className="flex items-center justify-between mb-6 text-slate-500 border-b border-slate-800 pb-3 ">
                 <span>Terminal Log.v26</span>
                 <span className="text-emerald-500 animate-pulse">● System Active</span>
              </div>
              <div className="space-y-2 h-32 overflow-hidden text-slate-500">
                 <p>[17:21:04] Incoming_Scan_Detected...</p>
                 <p className="text-amber-500">[17:21:05] Low_Sentiment_Detected: 2 Stars</p>
                 <p className="text-[#3956BC]">[17:21:06] RoutingTo Private Portal: SUCCESS</p>
                 <p className="text-emerald-500">[17:21:08] Owner WhatsApp Alert Dispatched</p>
                 <p>[17:21:12] Shield Active: Profile Protected</p>
              </div>
           </motion.div>
        </div>
      </section>

      {/* ================= 05. CORE MODULES GRID ================= */}
      <section className="py-12 max-w-7xl mx-auto px-4">
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-md overflow-hidden shadow-sm" variants={staggerContainer} initial="initial" whileInView="whileInView">
           <ModuleCard icon={<Code size={24} />} title="AI_Reply" desc="Auto-generates SEO responses." />
           <ModuleCard icon={<Layers size={24} />} title="Multi_Node" desc="Manage 10+ locations." />
           <ModuleCard icon={<Server size={24} />} title="Cloud_Sync" desc="Real-time Google API sync." />
           <ModuleCard icon={<Lock size={24} />} title="Privacy" desc="GDPR/Compliance Shield." />
        </motion.div>
      </section>

      {/* ================= 06. PRICING CONSOLE (HIGH DENSITY) ================= */}
      <section id="pricing" className="py-16 bg-[#F8FAFC] border-y border-slate-200 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="text-[28px] font-bold mb-3">Pricing & Plans</h2>
            <p className="text-[14px] font-semibold text-slate-400 leading-none">Scalable Infrastructure for Market Dominance</p>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-start" variants={staggerContainer} initial="initial" whileInView="whileInView">
            <PricingCard
              tier="Basic " price="399" highlight
              features={[
                "AI WhatsApp Request", "NFC Smart Card", "PVC QR Stand",
                "Reputation Shield", "Monthly ROI PDF", "Safe-Send Mode",
                "Hardware Logistics", "Cloud Dashboard"
              ]}
            />
            <div className="pointer-events-none opacity-60 w-full">
              <PricingCard
                tier="Pro " price="799"
                features={[
                  "Everything in Booster+", "AI Customer Database", "AI Revisit Triggers",
                  "Festival Greetings", "Sentiment Insights", "AI Review Replies",
                  "Advanced SEO Tracking", "Staff Leaderboard"
                ]}
              />
            </div>
            <div className="pointer-events-none opacity-60 w-full">
              <PricingCard
                tier="Business " price="999"
                features={[
                  "Everything in AI Growth+", "2 Hub Outlets", "Full AI Autopilot",
                  "VIP Segmentation", "Priority Push Logic", "Voice-Note Support",
                  "Compliance Shield", "Advanced API Access"
                ]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= 07. SECTOR ROI GRID ================= */}
      <section className="py-10 max-w-7xl mx-auto px-4">
        <motion.div className="flex items-center gap-4 mb-10" {...fadeInUp}>
          <div className="w-1.5 h-6 bg-[#3956BC] rounded-sm" />
          <h3 className="text-[20px] font-bold">Industry Velocity ROI 💰</h3>
        </motion.div>
        <motion.div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3" variants={staggerContainer} initial="initial" whileInView="whileInView">
          <SectorCard icon="🏥" label="Clinics" roi="8.2x" />
          <SectorCard icon="✂️" label="Salons" roi="12.4x" />
          <SectorCard icon="🏋️" label="Fitness" roi="9.1x" />
          <SectorCard icon="☕" label="Cafes" roi="14.2x" />
          <SectorCard icon="🚗" label="Auto" roi="7.5x" />
          <SectorCard icon="🏨" label="Hotels" roi="11.8x" />
        </motion.div>
      </section>

      {/* ================= 08. HARDWARE LOGISTICS ================= */}
      <section className="py-16 bg-white border-t border-slate-200 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div className="space-y-7" {...fadeInUp}>
            <h3 className="text-[24px] font-bold tracking-tighter">Hardware Logistics</h3>
            <p className="text-[14px] text-slate-400 font-base leading-relaxed">
              We ship custom-branded NTAG215 NFC cards and PVC panels within 48h. Each node is pre-programmed to your unique Google CID and hardware-locked for enterprise security.
            </p>
            <div className="grid grid-cols-2 gap-3">
               <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
                  <div className="text-[14px] font-semibold text-slate-400 mb-2">Frequency</div>
                  <div className="text-[12px] font-bold text-slate-900 leading-none">13.56 MHz</div>
               </div>
               <div className="bg-slate-50 p-4 rounded-md border border-slate-200">
                  <div className="text-[14px] font-semibold text-slate-400 mb-2">Chipset</div>
                  <div className="text-[12px] font-bold text-slate-900 leading-none">NTAG215_Pro</div>
               </div>
            </div>
          </motion.div>
          <motion.div className="bg-slate-100 rounded-md h-56 flex items-center justify-center border border-slate-200 shadow-inner" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
             <SmartphoneNfc size={64} className="text-slate-300" />
          </motion.div>
        </div>
      </section>

      {/* ================= 09. GLOBAL NODE DEPLOYMENT (SOCIAL PROOF MATRIX) ================= */}
      <section className="py-10 bg-white border-t border-slate-200 overflow-hidden font-['Poppins',sans-serif]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* LEFT: WORLD MAP DATA VISUAL */}
            <div className="lg:col-span-7 relative bg-slate-900 rounded-md p-4 border border-slate-800 shadow-2xl overflow-hidden group">
              {/* Abstract Map Overlay */}
              <div className="absolute inset-0 opacity-20 grayscale pointer-events-none"
                   style={{ backgroundImage: `url('https://www.transparenttextures.com/patterns/carbon-fibre.png')` }} />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <Globe size={20} className="text-[#2BD4E4] animate-pulse" />
                    <span className="text-[16px] font-bold text-white">Live Deployment Heatmap</span>
                  </div>
                  <div className="flex gap-2 text-[12px] font-base text-slate-500">
                     <span>Uptime: 99.9%</span>
                  </div>
                </div>

                {/* Simulated Node Hits */}
                <div className="space-y-5">
                   <MapPulse city="Mumbai Node_01" status="SYNC ACTIVE" time="2ms" />
                   <MapPulse city="Delhi Node_04" status="NFC TOUCH" time="14ms" />
                   <MapPulse city="Bangalore Node_02" status="AI GEN REPLY" time="8ms" />
                   <MapPulse city="Dubai Node_01" status="SYNC ACTIVE" time="4ms" />
                </div>
              </div>

              {/* Technical Grid Decoration */}
              <div className="absolute bottom-0 right-0 p-4 opacity-5">
                 <Layers size={140} className="text-white" />
              </div>
            </div>

            {/* RIGHT: MERCHANT TRUST CONTENT */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <div className="inline-block px-2 py-1 bg-slate-100 text-slate-500 text-[10px] font-base rounded-md mb-4 border border-slate-200">
                  Global Trust
                </div>
                <h2 className="text-[28px] font-bold text-slate-900">
                  The Elite <span className="text-[#3956BC]">Merchant Network.</span>
                </h2>
              </div>

              <p className="text-[14px] text-slate-400 font-lg leading-relaxed">
                The BrandSync infrastructure powers reputation management for over 2,400+ physical outlets globally. From luxury clinics to high-traffic retail chains, our nodes provide the standard for verified brand authority.
              </p>

              {/* Merchant Category Matrix */}
              <div className="grid grid-cols-2 gap-2 pt-4">
                 <div className="p-3 bg-slate-50 border border-slate-100 rounded-md">
                    <div className="text-[16px] font-bold text-slate-900 mb-1">140k+</div>
                    <div className="text-[12px] font-base text-slate-400">Reviews Synced Daily</div>
                 </div>
                 <div className="p-3 bg-slate-50 border border-slate-100 rounded-md">
                    <div className="text-[16px] font-bold text-slate-900 mb-1">92%</div>
                    <div className="text-[12px] font-base text-slate-400">Competitor Rank Takeover</div>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= 10. TECHNICAL KNOWLEDGE BASE // FAQ ================= */}
      <section className="py-12 bg-white border-y border-slate-200 font-['Poppins',sans-serif]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* LEFT: DOCUMENTATION HEADER */}
            <div className="lg:col-span-4 space-y-6 flex flex-col justify-center">
              <div>
                <div className="items-center gap-2 bg-slate-100 px-2 py-1 text-black text-[14px] font-base mb-4 inline-block">
                  Support 🫶🏼
                </div>
                <h2 className="text-[28px] font-bold text-slate-900">
                  System <span className="text-[#3956BC]">Briefing.</span>
                </h2>
              </div>
              
              <p className="text-[14px] text-slate-500 font-base leading-relaxed">
                Technical documentation regarding hardware deployment, API synchronization, and reputation shield protocols.
              </p>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                <div className="flex items-center gap-2 mb-2">
                  <Terminal size={14} className="text-[#3956BC]" />
                  <span className="text-[16px] font-semibold text-slate-900">Need Direct Assistance?</span>
                </div>
                <p className="text-[14px] text-slate-400 font-base mb-4">
                  Our infrastructure engineers are available for node calibration.
                </p>
                <button className="w-full py-2 bg-slate-900 text-white text-[10px] font-lg tracking-widest rounded-md hover:bg-[#3956BC] transition-all">
                  Open Support Ticket
                </button>
              </div>
            </div>

            {/* RIGHT: DATA-DENSE FAQ GRID */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <FAQNode
                q="Is this compliant with Google TOS?"
                a="Yes. The system automates the request for reviews from real, physical customers. We do not generate fake feedback; we simply optimize the capture velocity of authentic customer experiences."
              />
              <FAQNode
                q="How does the Shield Protocol function?"
                a="Upon NFC trigger, the user is presented with a sentiment gateway. Logic-gates route 1-3 star selections to a private merchant terminal, while 4-5 star signals are authorized for Google Maps sync."
              />
              <FAQNode
                q="What is the hardware lead time?"
                a="Hardware nodes (NTAG215) are custom-branded and programmed within 24 hours of identity verification. Global shipping typically completes within 48-72 hours post-production."
              />
              <FAQNode
                q="Can I manage multiple terminal nodes?"
                a="The Empire Scale plan allows for multi-outlet synchronization. You can manage distinct Google Business CID profiles through a single unified command console."
              />
              <FAQNode
                q="Does it require customer app installation?"
                a="Negative. The system utilizes native NFC NDEF protocols and standard browser-based WhatsApp triggers. No external client-side software is required for the review lifecycle."
              />
              <FAQNode
                q="What happens if the API disconnects?"
                a="Our system features an Offline Queue. Reviews captured during a rare sync-outage are cached with AES-256 encryption and broadcasted automatically once the node heart-beat is restored."
              />
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

// --- REUSABLE COMPONENTS ---

function BentoMini({ icon, title, sub }) {
  return (
    <motion.div variants={fadeInUp} className="bg-white p-4 sm:p-6 border border-slate-100 rounded-md hover:border-[#3956BC]/30 transition-all shadow-sm group">
      <div className="text-[#3956BC] mb-3 group-hover:scale-110 transition-transform">{icon}</div>
      <div className="text-[12px] font-semibold tracking-tight text-slate-900 leading-none">{title}</div>
      <div className="text-[10px] font-base text-slate-400 mt-2">{sub}</div>
    </motion.div>
  );
}

function MetricNode({ label, value }) {
  return (
    <motion.div variants={fadeInUp} className="text-left border-l border-slate-200 pl-4 sm:pl-6">
      <div className="text-[14px] font-semibold text-slate-700 mb-2">{label}</div>
      <div className="text-[12px] font-[550] text-slate-400 leading-none">{value}</div>
    </motion.div>
  );
}

function PipelineCard({ num, title, icon, desc }) {
  return (
    <motion.div variants={fadeInUp} className="bg-white p-6 sm:p-8 border border-slate-200 rounded-md hover:bg-[#F8FAFC] transition-colors group relative overflow-hidden">
      <div className="text-[14px] font-bold text-[#3956BC] mb-4">[{num}]</div>
      <div className="mb-4 text-slate-400 group-hover:text-slate-900 transition-colors">{icon}</div>
      <h3 className="text-[14px] font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-[12px] text-slate-500 font-medium leading-relaxed tracking-tight">{desc}</p>
    </motion.div>
  );
}

function ShieldList({ icon, text }) {
  return (
    <div className="flex items-center gap-3">
       <span className="text-[#3956BC]">{icon}</span>
       <span className="text-[12px] font-semibold">{text}</span>
    </div>
  );
}

function MapPulse({ city, status, time }) {
  return (
    <div className="flex flex-wrap items-center justify-between p-2 bg-white/5 border border-white/10 rounded-sm hover:bg-white/10 transition-colors cursor-default group/line gap-2">
      <div className="flex items-center gap-3">
        <div className="w-1 h-1 rounded-full bg-[#2BD4E4] shadow-[0_0_8px_#2BD4E4]" />
        <span className="text-[12px] font-mono text-slate-400 tracking-tighter">{city}</span>
      </div>
      <div className="flex items-center gap-4 ml-auto sm:ml-0">
        <span className="text-[12px] font-mono text-emerald-500 opacity-0 group-hover/line:opacity-100 transition-opacity">{status}</span>
        <span className="text-[12px] font-mono text-slate-500">{time}</span>
      </div>
    </div>
  );
}

function ModuleCard({ icon, title, desc }) {
  return (
    <motion.div variants={fadeInUp} className="bg-white p-6 sm:p-8 hover:bg-slate-50 transition-colors text-center">
       <div className="flex justify-center mb-4 text-slate-400">{icon}</div>
       <div className="text-[14px] font-bold mb-2">{title}</div>
       <div className="text-[12px] font-medium text-slate-400">{desc}</div>
    </motion.div>
  );
}

function SectorCard({ icon, label, roi }) {
  return (
    <motion.div variants={fadeInUp} className="bg-white border border-slate-100 p-5 sm:p-6 rounded-md text-center group hover:border-[#3956BC]/20 transition-all shadow-sm">
       <div className="text-2xl mb-3">{icon}</div>
       <div className="text-[16px] font-bold mb-1 text-slate-900">{label}</div>
       <div className="text-[12px] font-semibold text-blue-300">ROI: {roi}</div>
    </motion.div>
  );
}

function PricingCard({ tier, price, features, highlight }) {
  return (
    <motion.div variants={fadeInUp} className={`p-6 sm:p-8 rounded-2xl border transition-all flex flex-col w-full ${highlight ? 'bg-white border-[#3956BC] shadow-2xl md:scale-105 md:z-10' : 'bg-white border-slate-100 shadow-sm'}`}>
      <div className="flex justify-between items-start mb-3">
        <span className="text-[14px] font-semibold opacity-40">{tier} Tier</span>
        {highlight && <div className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse" />}
      </div>
      <div className="mb-5 text-left">
        <span className="text-3xl font-bold text-slate-900">₹{price}</span>
        <span className="text-[11px] font-bold opacity-40 ml-3">/ month</span>
      </div>
      <ul className="space-y-4 mb-7 flex-1 border-t border-slate-50 pt-4">
        {features.map(f => (
          <li key={f} className="flex items-center gap-4 text-[14px] font-semibold tracking-tight opacity-70">
            <Check size={12} className="text-[#3956BC]" /> {f}
          </li>
        ))}
      </ul>
      <Link href="/auth" className={`w-full py-4 sm:py-5 text-[14px] font-semibold text-center block rounded-xl ${highlight ? 'bg-[#3956BC] text-white shadow-xl' : 'bg-slate-900 text-white hover:bg-[#3956BC]'}`}>
        Deploy {tier.split(' ')[0]}
      </Link>
    </motion.div>
  );
}

function FAQNode({ q, a }) {
  return (
    <div className="p-4 border-b border-slate-100 space-y-2 text-left">
      <div className="text-[14px] font-bold text-slate-900">{q}</div>
      <p className="text-[12px] font-medium text-slate-500 leading-relaxed">{a}</p>
    </div>
  );
}

// --- HELPER SUB-COMPONENTS ---

function SyncFeature({ icon, label }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2 bg-white border border-slate-500 rounded-md">
      <div className="text-[#3956BC]">{icon}</div>
      <span className="text-[10px] font-base text-slate-500">{label}</span>
    </div>
  );
}

function SyncActivity({ user, status, rating, color = "text-[#3956BC]" }) {
  return (
    <div className="flex flex-wrap items-center justify-between p-2 border border-slate-50 bg-slate-100 rounded-sm gap-2">
      <div className="flex items-center gap-2">
        <div className="w-1 h-1 rounded-full bg-slate-300" />
        <span className="text-[12px] font-bold text-slate-300">{user}</span>
      </div>
      <div className="flex items-center gap-3">
        <span className={`text-[10px] font-semibold ${color}`}>{status}</span>
        <span className="text-[10px] font-semibold text-slate-300">{rating} ★</span>
      </div>
    </div>
  );
}

function DataBit({ label, val }) {
  return (
    <div className="flex justify-between items-center border-b border-white/5 pb-1 gap-4">
      <span className="text-[10px] font-bold text-slate-500 tracking-widest truncate">{label}</span>
      <span className="text-[10px] font-bold text-white tracking-widest shrink-0">{val}</span>
    </div>
  );
}