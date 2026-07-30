// import Image from "next/image";
// import Link from "next/link";
// import { Globe, ShieldCheck, Activity, Terminal, Database, Server } from "lucide-react";

// export default function Footer() {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="border-t border-slate-200 bg-slate-50 shadow-4xl font-['Poppins',sans-serif]">
//       <div className="max-w-7xl mx-auto px-6 py-10">
        
//         {/* --- SYSTEM TOPOGRAPHY: 3-COLUMN GRID --- */}
//         <div className="grid gap-8 md:grid-cols-12 mb-10 pb-10 border-b border-slate-100">
          
//           {/* LOGO & MISSION NODE */}
//           <div className="md:col-span-5 space-y-5">
//             <div className="flex-shrink-0">
//               <Link href="/" className="group flex items-center gap-2 transition-transform active:scale-95">
//                 <Image
//                   src="/1.png"
//                   alt="BrandSync"
//                   width={200}
//                   height={100}
//                   className="transition-all duration-300"
//                   priority
//                 />
//               </Link>
//             </div>

//             <p className="text-[14px] font-base text-slate-400 max-w-md">
//               Smart Google review infrastructure for elite local merchants. 
//               Designed for verified trust, search velocity, and automated 
//               retention — built on authorized sync protocols.
//             </p>
            
//             <div className="flex items-center gap-6 pt-2">
//               <div className="flex items-center gap-2">
//                 <ShieldCheck size={14} className="text-[#3956BC]" />
//                 <span className="text-[12px] font-semibold text-slate-400">ISO Secure</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Globe size={14} className="text-[#3956BC]" />
//                 <span className="text-[12px] font-semibold text-slate-400">Compliance Sync</span>
//               </div>
//             </div>
//           </div>

//           {/* ACCESS TERMINAL (NAVIGATION) */}
//           <div className="md:col-span-3 flex flex-col justify-center">
//             <h4 className="text-[14px] font-semibold text-slate-900 mb-5">
//               Access Terminal
//             </h4>

//             <ul className="space-y-3">
//               <li>
//                 <FooterLink href="#pricing">Billing Tiers</FooterLink>
//               </li>
//               <li>
//                 <FooterLink href="/auth">Establish Identity</FooterLink>
//               </li>
//               <li>
//                 <FooterLink href="/docs">API Documentation</FooterLink>
//               </li>
//               <li>
//                 <FooterLink href="/legal">Merchant SLA</FooterLink>
//               </li>
//             </ul>
//           </div>

//           {/* LIVE INFRASTRUCTURE STATUS CARD */}
//           <div className="md:col-span-4 bg-[#0f172a] p-6 rounded-md border border-slate-800 shadow-2xl relative overflow-hidden group">
//             <div className="relative z-10">
//               <h4 className="text-[14px] font-semibold text-white mb-5 flex items-center gap-2">
//                 <Activity size={14} className="text-emerald-500 animate-pulse" /> Infrastructure Status
//               </h4>

//               <div className="space-y-3">
//                 <StatusRow label="Sync_Engine" val="STABLE" color="text-emerald-500" />
//                 <StatusRow label="Shield_Protocol" val="ARMED" color="text-[#2BD4E4]" />
//                 <StatusRow label="API_Latency" val="24ms" color="text-slate-400" />
//               </div>
//             </div>
            
//             {/* Background Decoration */}
//             <div className="absolute -bottom-6 -right-6 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
//               <Server size={120} className="text-white" />
//             </div>
//           </div>
//         </div>

//         {/* --- BOTTOM CONSOLE BAR --- */}
//         <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
//           <div className="flex items-center gap-4 text-[12px] font-base text-slate-400">
//             <span>© {currentYear} BrandSync Engine</span>
//             <div className="hidden md:block w-1 h-1 bg-slate-200 rounded-full" />
//             <span className="text-[10px]">Region: IND_WEST_01</span>
//           </div>

//           <div className="flex items-center gap-3">
//             <div className="flex items-center gap-2 text-[12px] font-base text-slate-400">
//               <Terminal size={12} />
//               <span>Powered_By:</span>
//               <Link
//                 href="https://oktacon.com"
//                 target="_blank" ><span className="text-[#3956BC]">Oktacon Softwares</span></Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

// {/* --- FOOTER ATOMIC COMPONENTS --- */}

// function FooterLink({ href, children }) {
//   return (
//     <Link
//       href={href}
//       className="text-[13px] font-base  text-slate-400 hover:text-[#3956BC] transition-colors flex items-center gap-2 group"
//     >
//       <div className="w-1 h-px bg-slate-200 group-hover:w-2 group-hover:bg-[#3956BC] transition-all" />
//       {children}
//     </Link>
//   );
// }

// function StatusRow({ label, val, color }) {
//   return (
//     <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
//       <span className="text-[13px] font-base  text-slate-500">{label}</span>
//       <span className={`text-[12px] font-base  ${color}`}>{val}</span>
//     </div>
//   );
// }

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Globe, 
  ShieldCheck, 
  ArrowRight, 
  Mail,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Activity
} from "lucide-react";

// ================= ANIMATION VARIANTS =================
const EASE = [0.22, 0.61, 0.36, 1];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function ModernFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#f8fafc] border-t border-slate-200/60 overflow-hidden selection:bg-[#3b82f6]/20 selection:text-[#0f172a]">
      
      {/* Ambient Background Glows */}
      <div 
        className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#3b82f6]/5 rounded-full blur-[120px] pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#10b981]/5 rounded-full blur-[100px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-12 pt-20 pb-10">
        
        {/* --- MAIN FOOTER GRID --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16"
        >
          
          {/* COLUMN 1: BRAND & MISSION (Spans 4 cols on desktop) */}
          <motion.div variants={itemVariants} className="lg:col-span-4 flex flex-col items-start pr-4">
            <Link href="/" className="inline-block transition-transform active:scale-95 group">
              <Image
                src="/whitebglogo.png" // Ensure this matches your light theme logo
                alt="BrandSync"
                width={160}
                height={50}
                className="object-contain w-[200px] md:w-[260px] h-auto group-hover:opacity-90 transition-opacity"
                priority
              />
            </Link>

            <p className="mt-6 text-[14px] md:text-[15px] text-[#64748b] leading-relaxed max-w-sm">
              The all-in-one AI growth platform for local businesses. Automate reviews, design creatives, and connect with customers effortlessly.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-8">
              <SocialIcon href="https://twitter.com" Icon={Twitter} />
              <SocialIcon href="https://linkedin.com" Icon={Linkedin} />
              <SocialIcon href="https://instagram.com" Icon={Instagram} />
              <SocialIcon href="https://youtube.com" Icon={Youtube} />
            </div>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/60 rounded-full shadow-sm">
                <ShieldCheck size={14} className="text-[#3b82f6]" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#64748b]">Enterprise Secure</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/60 rounded-full shadow-sm">
                <Globe size={14} className="text-[#3b82f6]" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#64748b]">Global CDN</span>
              </div>
            </div>
          </motion.div>

          {/* COLUMN 2: PRODUCT LINKS (Spans 2 cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col">
            <h4 className="font-display text-[16px] font-bold text-[#0f172a] mb-5 tracking-tight">
              Product
            </h4>
            <ul className="space-y-3.5">
              <li><FooterLink href="#features">Platform Features</FooterLink></li>
              <li><FooterLink href="#pricing">Pricing & Plans</FooterLink></li>
              <li><FooterLink href="#ai-studio">AI Brand Studio</FooterLink></li>
              <li><FooterLink href="#integrations">Integrations</FooterLink></li>
              <li>
                <Link href="#changelog" className="text-[14.5px] font-medium text-[#64748b] hover:text-[#0f172a] transition-colors flex items-center gap-2 group">
                  <span className="group-hover:translate-x-1 transition-transform duration-200">Changelog</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#3b82f6]/10 text-[#3b82f6] font-mono text-[8px] font-bold uppercase tracking-widest">New</span>
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* COLUMN 3: COMPANY & RESOURCES (Spans 2 cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col">
            <h4 className="font-display text-[16px] font-bold text-[#0f172a] mb-5 tracking-tight">
              Company
            </h4>
            <ul className="space-y-3.5">
              <li><FooterLink href="/about">About Us</FooterLink></li>
              <li><FooterLink href="/blog">Growth Blog</FooterLink></li>
              <li><FooterLink href="/help">Help Center</FooterLink></li>
              <li><FooterLink href="/privacy">Privacy Policy</FooterLink></li>
              <li><FooterLink href="/terms">Terms of Service</FooterLink></li>
            </ul>
          </motion.div>

          {/* COLUMN 4: NEWSLETTER & STATUS (Spans 4 cols) */}
          <motion.div variants={itemVariants} className="lg:col-span-4 flex flex-col justify-between gap-8 lg:pl-4">
            
            {/* Newsletter */}
            <div className="hidden md:block">
              <h4 className="font-display text-[16px] font-bold text-[#0f172a] mb-2 tracking-tight">
                Stay updated
              </h4>
              <p className="text-[13px] text-[#64748b] mb-4 leading-relaxed">
                Get the latest local growth strategies and AI product updates delivered to your inbox monthly.
              </p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <div className="relative flex-1">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748b]" />
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-slate-200/80 text-[14px] text-[#0f172a] shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 transition-all placeholder:text-[#64748b]"
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className="h-11 px-5 rounded-xl bg-[#0f172a] text-white text-[13px] font-bold hover:bg-slate-800 transition-colors shadow-sm shrink-0"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Glassmorphism System Status Card */}
            <div className="bg-white/80 backdrop-blur-md p-6 rounded-[24px] border border-slate-200/60 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative overflow-hidden group">
              {/* Subtle hover glow inside card */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#10b981]/10 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex items-center gap-2.5 mb-5 relative z-10">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10b981]"></span>
                </span>
                <h4 className="font-display text-[15px] font-bold text-[#0f172a] tracking-tight">System Status</h4>
                <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.14em] font-bold text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 rounded border border-[#10b981]/20">
                  All Systems Normal
                </span>
              </div>

              <div className="space-y-3 relative z-10">
                <StatusRow label="AI Routing Engine" val="100% Uptime" color="text-[#64748b]" />
                <StatusRow label="Google Maps Sync" val="Operational" color="text-[#64748b]" />
                <StatusRow label="WhatsApp API" val="24ms Latency" color="text-[#3b82f6]" />
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between relative z-10">
                <Link href="/status" className="font-mono text-[10px] font-bold text-[#3b82f6] hover:text-blue-700 flex items-center gap-1.5 uppercase tracking-[0.1em] transition-colors group/link">
                  Detailed Metrics <Activity size={12} className="group-hover/link:animate-pulse" />
                </Link>
              </div>
            </div>

          </motion.div>
        </motion.div>

        {/* --- BOTTOM COPYRIGHT BAR --- */}
        <motion.div 
          variants={itemVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-slate-200/60"
        >
          <div className="font-mono text-[10px] tracking-[0.14em] text-[#64748b] uppercase font-medium">
            &copy; {currentYear} BrandSync. All rights reserved.
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#64748b] uppercase font-medium">
            <span>Powered by</span>
            <Link
              href="https://oktacon.com"
              target="_blank" 
              className="text-[#3b82f6] font-bold hover:text-blue-700 transition-colors flex items-center gap-1"
            >
              Oktacon Softwares
            </Link>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}

// ================= REUSABLE MICRO-COMPONENTS =================

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="text-[14.5px] font-medium text-[#64748b] hover:text-[#0f172a] transition-colors flex items-center group w-fit"
    >
      <span className="group-hover:translate-x-1 transition-transform duration-200">
        {children}
      </span>
    </Link>
  );
}

function SocialIcon({ href, Icon }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="grid w-9 h-9 place-items-center rounded-xl bg-white border border-slate-200/60 text-[#64748b] hover:bg-[#3b82f6] hover:text-white hover:border-[#3b82f6] hover:-translate-y-1 transition-all duration-200 shadow-sm"
    >
      <Icon size={16} />
    </a>
  );
}

function StatusRow({ label, val, color }) {
  return (
    <div className="flex justify-between items-center">
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] font-semibold text-[#64748b]">{label}</span>
      <span className={`font-mono text-[10px] uppercase tracking-[0.12em] font-bold ${color}`}>{val}</span>
    </div>
  );
}