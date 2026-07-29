// "use client";

// import React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   Sparkles,
//   PlayCircle,
//   Bot,UserPlus ,CheckCircle2 ,
//   Star,
//   MessageCircle 
// } from "lucide-react";
// import UserMenu from "../../components/common/UserMenu.client";

// function FloatingDashboard() {
//   return (
//     <div className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-lg mx-auto mt-8 md:mt-0 z-20">
//       <motion.div
//         animate={{ y: [-8, 8, -8] }}
//         transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//         className="w-full bg-[#0d2044]/60 backdrop-blur-xl border border-white/10 rounded-[20px] md:rounded-[24px] shadow-2xl overflow-hidden flex flex-col"
//       >
//         {/* Browser / App Header */}
//         <div className="h-8 md:h-12 bg-white/5 border-b border-white/10 flex items-center px-3 md:px-5 gap-2 md:gap-3">
//           <div className="flex gap-1.5">
//             <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-red-400" />
//             <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-amber-400" />
//             <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-emerald-400" />
//           </div>
//           <div className="flex-1 bg-black/20 rounded-md md:rounded-lg h-5 md:h-7 flex items-center justify-center border border-white/5">
//             <span className="text-[9px] md:text-[11px] text-slate-400 font-mono tracking-wider">app.brandsync.ai</span>
//           </div>
//         </div>

//         {/* Dashboard Body */}
//         <div className="p-4 md:p-6 flex flex-col gap-4">
          
//           {/* Features Summary Row */}
//           <div className="grid grid-cols-3 gap-2 md:gap-4">
//             <div className="bg-white/5 border border-white/10 rounded-xl p-2 md:p-4 flex flex-col items-center text-center gap-1 md:gap-2 shadow-sm">
//               <div className="bg-amber-500/20 p-1.5 md:p-2 rounded-lg">
//                 <Star className="w-3.5 h-3.5 md:w-5 md:h-5 text-amber-400" fill="#fbbf24" />
//               </div>
//               <div>
//                 <div className="text-[12px] md:text-xl font-semibold text-white">4.9 ★</div>
//                 <div className="text-[8px] md:text-[11px] text-slate-400">AI Reviews</div>
//               </div>
//             </div>
            
//             <div className="bg-white/5 border border-white/10 rounded-xl p-2 md:p-4 flex flex-col items-center text-center gap-1 md:gap-2 shadow-sm">
//               <div className="bg-emerald-500/20 p-1.5 md:p-2 rounded-lg">
//                 <MessageCircle className="w-3.5 h-3.5 md:w-5 md:h-5 text-emerald-400" />
//               </div>
//               <div>
//                 <div className="text-[12px] md:text-xl font-semibold text-white">24/7</div>
//                 <div className="text-[8px] md:text-[11px] text-slate-400">WhatsApp Hub</div>
//               </div>
//             </div>
            
//             <div className="bg-white/5 border border-white/10 rounded-xl p-2 md:p-4 flex flex-col items-center text-center gap-1 md:gap-2 shadow-sm">
//               <div className="bg-blue-500/20 p-1.5 md:p-2 rounded-lg">
//                 <UserPlus className="w-3.5 h-3.5 md:w-5 md:h-5 text-blue-400" />
//               </div>
//               <div>
//                 <div className="text-[12px] md:text-xl font-semibold text-white">Active</div>
//                 <div className="text-[8px] md:text-[11px] text-slate-400">Digital Card</div>
//               </div>
//             </div>
//           </div>

//           {/* AI Live Activity Feed */}
//           <div className="bg-white/5 border border-white/10 rounded-xl p-3 md:p-5 mt-1">
//             <div className="flex justify-between items-center mb-3 md:mb-4">
//               <span className="text-[10px] md:text-[13px] font-medium text-slate-200 flex items-center gap-1.5">
//                 <Bot size={14} className="text-[#00c2cc]"/> AI Manager Live
//               </span>
//               <span className="flex items-center gap-1.5 text-[8px] md:text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 px-2.5 py-0.5 rounded-full border border-emerald-400/20">
//                 <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"/>
//                 Syncing
//               </span>
//             </div>
            
//             <div className="space-y-2 md:space-y-3">
//               <div className="flex items-center gap-2 md:gap-3 bg-black/20 p-2 md:p-2.5 rounded-lg border border-white/5">
//                 <CheckCircle2 size={14} className="text-[#00c2cc] shrink-0" />
//                 <span className="text-[9px] md:text-[12px] text-slate-300 flex-1 truncate">Auto-replied to 3 new Google reviews</span>
//                 <span className="text-[8px] md:text-[10px] text-slate-500">Just now</span>
//               </div>
//               <div className="flex items-center gap-2 md:gap-3 bg-black/20 p-2 md:p-2.5 rounded-lg border border-white/5">
//                 <CheckCircle2 size={14} className="text-[#00c2cc] shrink-0" />
//                 <span className="text-[9px] md:text-[12px] text-slate-300 flex-1 truncate">Generated "Diwali Offer" brand poster</span>
//                 <span className="text-[8px] md:text-[10px] text-slate-500">2m ago</span>
//               </div>
//               <div className="flex items-center gap-2 md:gap-3 bg-black/20 p-2 md:p-2.5 rounded-lg border border-white/5">
//                 <CheckCircle2 size={14} className="text-[#00c2cc] shrink-0" />
//                 <span className="text-[9px] md:text-[12px] text-slate-300 flex-1 truncate">Sent WhatsApp reminders to 14 leads</span>
//                 <span className="text-[8px] md:text-[10px] text-slate-500">12m ago</span>
//               </div>
//             </div>
//           </div>

//         </div>
//       </motion.div>
      
//       {/* Ambient glow behind the UI block */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-[#00c2cc]/20 rounded-full blur-[70px] -z-10" />
//     </div>
//   );
// }

// // Receive 'user' as a prop from the server component
// export default function HeroSection({ user }) {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1930] via-[#0d2044] to-[#081527] font-['Poppins',sans-serif]">
//       {/* Background Gradients & Grids */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
//       <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#00c2cc]/10 rounded-full blur-[130px] pointer-events-none" />
//       <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-[#00c2cc]/5 rounded-full blur-[130px] pointer-events-none" />

//       {/* ================= MERGED NAVBAR ================= */}
//       <nav className="absolute top-0 left-0 w-full z-50 bg-transparent ">
//         <div className="max-w-7xl mx-auto px-4 md:px-10 py-5">
//           <div className="flex justify-between items-center h-12 md:h-14">
            
//             {/* Logo */}
//             <div className="flex items-center">
//               <Link href="/" className="transition-transform active:scale-95 flex 
//               items-center">
//                 <Image
//                   src="/LogoForDarkBG.png"
//                   alt="BrandSync"
//                   width={160}
//                   height={40}
//                   className="object-contain w-[130px] md:w-[260px] h-auto"
//                   priority
//                 />
//               </Link>
//             </div>

//             {/* Dynamic Nav Actions based on user */}
//             <div className="flex items-center gap-4 md:gap-6">
//               {!user ? (
//                 <>
//                   <Link 
//                     href="/auth" 
//                     className="hidden sm:block text-[13px] md:text-[14px] font-medium text-slate-300 hover:text-white transition-colors"
//                   >
//                     Log in
//                   </Link>
//                   <Link
//                     href="/auth"
//                     className="inline-flex items-center justify-center rounded-xl bg-white px-5 md:px-6 py-2.5 text-[13px] md:text-[14px] font-medium text-[#0a1930] shadow-lg shadow-white/10 hover:bg-slate-100 transition-colors active:scale-95 group"
//                   >
//                     Get started
//                     <ArrowRight size={16} className="ml-1.5 group-hover:translate-x-0.5 transition-transform" />
//                   </Link>
//                 </>
//               ) : (
//                 <>
//                   <Link 
//                     href="/dashboard" 
//                     className="hidden sm:block text-[13px] md:text-[14px] font-medium text-slate-300 hover:text-white transition-colors"
//                   >
//                     Dashboard
//                   </Link>
//                   <div className="h-5 w-px bg-white/20 hidden sm:block" />
//                   <UserMenu
//                     email={user.email}
//                     avatar={user.image || `https://api.dicebear.com/7.x/initials/svg?seed=${user.email}`}
//                   />
//                 </>
//               )}
//             </div>
            
//           </div>
//         </div>
//       </nav>

//       {/* ================= HERO CONTENT ================= */}
//       <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-10 pt-28 md:pt-32 pb-12 lg:pb-16">
//         <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
//           {/* Left Text */}
//           <div className="flex flex-col text-center lg:text-left items-center lg:items-start">
//             <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00c2cc]/10 border border-[#00c2cc]/20 mb-5">
//               <Sparkles size={12} className="text-[#00c2cc]" />
//               <span className="text-[11px] md:text-[12px] font-medium text-[#00c2cc]">AI-powered growth platform</span>
//             </div>
            
//             <h1 className="text-3xl md:text-5xl font-semibold text-white leading-[1.15] tracking-tight mb-1 md:mb-2">
//               One platform to get more customers
//             </h1>
//             <h1 className="text-2xl md:text-3xl font-semibold text-red-400 leading-[1.15] tracking-tight mb-4 md:mb-5">
//               build trust and grow faster.
//             </h1>
            
//             <p className="text-slate-300 text-[13px] md:text-[15px] leading-relaxed max-w-md mb-6">
//               BrandSync is an AI-powered growth platform that helps local businesses collect Google reviews, create marketing content, build a digital presence, and connect on WhatsApp.
//             </p>
            
//             <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto mb-4">
//               <Link
//                 href="/auth"
//                 className="w-full sm:w-auto h-11 md:h-12 px-6 rounded-xl bg-[#00c2cc] hover:bg-[#00aeb8] transition-colors text-[13px] md:text-[14px] font-medium text-white flex items-center justify-center gap-1.5 shadow-md shadow-[#00c2cc]/20"
//               >
//                 Start free trial <ArrowRight size={14} />
//               </Link>
//               <a
//                 href="#product"
//                 className="w-full sm:w-auto h-11 md:h-12 px-6 rounded-xl border border-white/20 hover:bg-white/5 transition-colors text-[13px] md:text-[14px] font-medium text-white flex items-center justify-center gap-1.5"
//               >
//                 <PlayCircle size={16} /> Watch demo
//               </a>
//             </div>
            
//             <p className="text-[11px] md:text-[12px] text-slate-400">No credit card required · 14-day free trial</p>
//           </div>

//           {/* Right Hero Dashboard Mockup */}
//           <div className="relative flex items-center justify-center min-h-[300px] md:min-h-[350px]">
//             <FloatingDashboard />
//           </div>
//         </div>

//         {/* Trusted By Section */}
//         <div className="mt-12 md:mt-16 pt-6 md:pt-8 border-t border-white/10">
//           <div className="text-[11px] md:text-[12px] text-slate-400 mb-3 text-center lg:text-left">
//             Trusted by local businesses everywhere
//           </div>
//           <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 md:gap-x-8 gap-y-3 opacity-60">
//             <span className="text-[14px] md:text-base text-slate-300 font-medium tracking-wide">CAFE BISTRO</span>
//             <span className="text-[14px] md:text-base text-slate-300 font-medium tracking-wide">ELITE SALON</span>
//             <span className="text-[14px] md:text-base text-slate-300 font-medium tracking-wide">CITY CLINIC</span>
//             <span className="text-[14px] md:text-base text-slate-300 font-medium tracking-wide">AUTO GARAGE</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  MessageSquare,
  Star,
  Zap,
  CheckCircle,
  Bot,
} from "lucide-react";
import UserMenu from "../../components/common/UserMenu.client";

// Modern Analytics - Floating Dashboard Component
function ModernAnalytics() {
  const [metrics, setMetrics] = useState({
    reviews: 1247,
    content: 89,
    leads: 3420,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        reviews: prev.reviews + Math.floor(Math.random() * 4),
        content: prev.content + (Math.random() > 0.7 ? 1 : 0),
        leads: prev.leads + Math.floor(Math.random() * 12),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-lg mx-auto z-20">
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="w-full bg-[#0d2044]/60 backdrop-blur-xl border border-white/10 rounded-[20px] md:rounded-[24px] overflow-hidden flex flex-col"
      >
        {/* Browser / App Header */}
        <div className="h-7 md:h-10 bg-white/5 border-b border-white/10 flex items-center px-3 md:px-5 gap-2 md:gap-3">
          <div className="flex gap-1.5">
            <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full" style={{ backgroundColor: "#0ECCD7" }} />
            <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full" style={{ backgroundColor: "#046279" }} />
            <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full" style={{ backgroundColor: "#0ECCD7" }} opacity="0.5" />
          </div>
          <div className="flex-1 bg-black/20 rounded-md md:rounded-lg h-4 md:h-6 flex items-center justify-center border border-white/5">
            <span className="text-[8px] md:text-[10px] text-slate-400 font-mono tracking-wider">brandsync.oktacon.com</span>
          </div>
        </div>

        {/* Dashboard Body */}
        <div className="p-3 md:p-6 flex flex-col gap-3 md:gap-4">
          
          {/* Features Summary Row */}
          <div className="grid grid-cols-3 gap-2 md:gap-4">
            {/* Reviews Card */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-2 md:p-4 flex flex-col items-center text-center gap-1 md:gap-2">
              <div className="p-1.5 md:p-2 rounded-lg" style={{ backgroundColor: "rgba(14, 204, 215, 0.1)" }}>
                <Star className="w-3 h-3 md:w-4 md:h-4" style={{ color: "#0ECCD7" }} fill="#0ECCD7" />
              </div>
              <div>
                <div className="text-[11px] md:text-lg font-semibold text-white">{metrics.reviews}</div>
                <div className="text-[7px] md:text-[10px] text-slate-400">Google Reviews</div>
              </div>
            </div>
            
            {/* Content Card */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-2 md:p-4 flex flex-col items-center text-center gap-1 md:gap-2">
              <div className="p-1.5 md:p-2 rounded-lg" style={{ backgroundColor: "rgba(4, 98, 121, 0.1)" }}>
                <Zap className="w-3 h-3 md:w-4 md:h-4" style={{ color: "#046279" }} />
              </div>
              <div>
                <div className="text-[11px] md:text-lg font-semibold text-white">{metrics.content}</div>
                <div className="text-[7px] md:text-[10px] text-slate-400">Content Made</div>
              </div>
            </div>
            
            {/* Leads Card */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-2 md:p-4 flex flex-col items-center text-center gap-1 md:gap-2">
              <div className="p-1.5 md:p-2 rounded-lg" style={{ backgroundColor: "rgba(14, 204, 215, 0.1)" }}>
                <MessageSquare className="w-3 h-3 md:w-4 md:h-4" style={{ color: "#0ECCD7" }} />
              </div>
              <div>
                <div className="text-[11px] md:text-lg font-semibold text-white">{metrics.leads}</div>
                <div className="text-[7px] md:text-[10px] text-slate-400">Active Leads</div>
              </div>
            </div>
          </div>

          {/* AI Live Activity Feed */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-3 md:p-4 mt-1">
            <div className="flex justify-between items-center mb-2 md:mb-3">
              <span className="text-[9px] md:text-[12px] font-medium text-slate-200 flex items-center gap-1.5">
                <Bot size={13} style={{ color: "#0ECCD7" }} /> AI Manager Live
              </span>
              <span className="flex items-center gap-1.5 text-[7px] md:text-[9px] font-semibold px-2 py-0.5 rounded-full border" style={{ color: "#0ECCD7", backgroundColor: "rgba(14, 204, 215, 0.1)", borderColor: "rgba(14, 204, 215, 0.2)" }}>
                <div className="w-1 h-1 rounded-full animate-pulse" style={{ backgroundColor: "#0ECCD7" }} />
                Syncing
              </span>
            </div>
            
            <div className="space-y-1.5 md:space-y-2">
              <div className="flex items-center gap-2 md:gap-3 bg-black/20 p-2 md:p-2.5 rounded-lg border border-white/5">
                <CheckCircle size={12} className="shrink-0" style={{ color: "#0ECCD7" }} />
                <span className="text-[8px] md:text-[11px] text-slate-300 flex-1 truncate">Auto-replied to 3 Google reviews</span>
                <span className="text-[7px] md:text-[9px] text-slate-500 whitespace-nowrap">Just now</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3 bg-black/20 p-2 md:p-2.5 rounded-lg border border-white/5">
                <CheckCircle size={12} className="shrink-0" style={{ color: "#0ECCD7" }} />
                <span className="text-[8px] md:text-[11px] text-slate-300 flex-1 truncate">Generated "Diwali Offer" poster</span>
                <span className="text-[7px] md:text-[9px] text-slate-500 whitespace-nowrap">2m ago</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3 bg-black/20 p-2 md:p-2.5 rounded-lg border border-white/5">
                <CheckCircle size={12} className="shrink-0" style={{ color: "#0ECCD7" }} />
                <span className="text-[8px] md:text-[11px] text-slate-300 flex-1 truncate">Sent WhatsApp reminders to 14 leads</span>
                <span className="text-[7px] md:text-[9px] text-slate-500 whitespace-nowrap">12m ago</span>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
      
      {/* Ambient glow behind the UI block */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] rounded-full blur-[70px] -z-10" style={{ backgroundColor: "rgba(14, 204, 215, 0.08)" }} />
    </div>
  );
}

// Hero Section
export default function HeroSection({ user }) {
    const industries = [
    { name: "Restaurants", emoji: "🍽️" },
    { name: "Retail Stores", emoji: "🛍️" },
    { name: "Healthcare & Clinics", emoji: "⚕️" },
    { name: "Local Services", emoji: "🔧" },
    { name: "Cafes & Bakeries", emoji: "☕" },
    { name: "Salons & Spas", emoji: "💇" },
    { name: "Gyms & Fitness", emoji: "🏋️" },
    { name: "Hotels & Stays", emoji: "🏨" },
    { name: "Real Estate", emoji: "🏡" },
  ];
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950
     via-blue-950 to-slate-950 font-['Inter',sans-serif]">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute top-20 -right-40 w-96 h-96 rounded-full blur-[120px] pointer-events-none" style={{ backgroundColor: "rgba(14, 204, 215, 0.08)" }} />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-[120px] pointer-events-none" style={{ backgroundColor: "rgba(4, 98, 121, 0.08)" }} />

      {/* ================= NAVBAR ================= */}
      <nav className="absolute top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-10 py-4 md:py-5">
          <div className="flex justify-between items-center h-10 px-3 md:px-1 pt-2 md:h-12">
            {/* Logo */}
            <div className="flex items-center">
              <Link
                href="/"
                className="transition-transform active:scale-95 flex items-center"
              >
                <Image
                  src="/LogoForDarkBG.png"
                  alt="BrandSync"
                  width={160}
                  height={40}
                  className="object-contain w-[150px] md:w-[160px] h-auto"
                  priority
                />
              </Link>
            </div>

            {/* Nav Actions */}
            <div className="flex items-center gap-3 md:gap-6">
              {!user ? (
                <>
                  <Link
                    href="/auth"
                    className="hidden sm:block text-xs md:text-sm font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    Log in
                  </Link>
                  <Link
                    href="/auth"
                    className="inline-flex items-center justify-center rounded-lg px-4 md:px-6 py-2 md:py-2.5 text-xs md:text-sm font-semibold text-white transition-colors active:scale-95"
                    style={{ backgroundColor: "#0ECCD7", color: "#0a1930" }}
                  >
                    Get started
                    <ArrowRight size={14} className="ml-1.5 md:ml-2" />
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/dashboard"
                    className="hidden sm:block text-xs md:text-sm font-medium text-slate-300 hover:text-white transition-colors"
                  >
                    Dashboard
                  </Link>
                  <div className="h-5 w-px bg-white/20 hidden sm:block" />
                  <UserMenu
                    email={user.email}
                    avatar={user.image || `https://api.dicebear.com/7.x/initials/svg?seed=${user.email}`}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ================= HERO CONTENT ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-10 md:px-10 pt-24 md:pt-28 pb-8 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Headline + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col text-center lg:text-left items-center lg:items-start"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/5 border border-white/10 mb-4 md:mb-6"
            >
              <TrendingUp size={13} className="text-[#0ECCD7]" />
              <span className="text-[10px] md:text-xs font-semibold uppercase tracking-wide" style={{ color: "#0ECCD7" }}>
                Join 2000+ growing businesses
              </span>
            </motion.div>

            {/* Headline - Split for impact */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-2 md:mb-3 font-['Plus_Jakarta_Sans',sans-serif]">
              Get more customers
            </h1>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight font-['Plus_Jakarta_Sans',sans-serif]"
              style={{ color: "#7f43f0" }}
            >
              Without the hustle.
            </motion.h2>

            {/* Subheading */}
            <p className="text-slate-300 text-sm md:text-base lg:text-lg leading-relaxed max-w-lg mb-6 md:mb-8">
              BrandSync automates Google reviews, creates AI-powered marketing content, and connects you with customers on WhatsApp—so you can focus on running your business.
            </p>

            {/* CTA Buttons - Side by Side on Mobile & Desktop */}
            <div className="flex flex-row gap-2.5 md:gap-4 w-full sm:w-auto mb-6 md:mb-8">
              <Link
                href="/auth"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center
                 px-4 md:px-8 py-2.5 md:py-3.5 rounded-xl transition-all active:scale-95 
                 font-semibold text-sm md:text-base shadow-lg shadow-[#0ECCD7]/10"
                style={{ backgroundColor: "#92fd97", color: "#0a1930" }}
              >
                Start free trial
                <ArrowRight size={16} className="ml-1.5 shrink-0" />
              </Link>
              <a
                href="#product"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center
                 px-4 sm:px-6 md:px-8 py-2.5 md:py-3.5 rounded-xl border border-white/20
                  bg-white/5 hover:bg-white/10 text-white font-semibold text-sm md:text-base transition-colors"
              >
                Watch demo
              </a>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 text-xs md:text-sm text-slate-400">
              <div className="flex items-center gap-2">
               
                <span>
                  <span className="font-semibold text-white">500+</span> reviews this month
                </span>
              </div>
              <div className="hidden sm:block w-px h-5 md:h-6 bg-white/10" />
              <span>✓ No credit card required · 14 days free</span>
            </div>
          </motion.div>

          {/* Right: Modern Analytics */}
          <div className="relative min-h-[150px] md:min-h-[400px] flex items-center
           justify-center">
            <ModernAnalytics />
          </div>
        </div>

       <div className="mt-12 md:mt-16 pt-6 md:pt-8 border-t border-white/10  relative w-full">
  <div className="text-[10px] md:text-xs font-semibold text-slate-400 mb-4 text-center lg:text-left uppercase tracking-widest">
    Trusted by businesses across industries
  </div>
  

  <div className="flex w-full ">
    <motion.div
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      className="flex items-center gap-4 shrink-0 whitespace-nowrap"
    >
      {[...industries, ...industries, ...industries].map((industry, idx) => (
        <div
          key={idx}
          className="flex items-center gap-2 px-4 py-2  border border-white/5 rounded-xl backdrop-blur-sm text-slate-200 shrink-0 shadow-sm"
        >
          <span className="text-base md:text-lg">{industry.emoji}</span>
          <span className="font-medium text-xs md:text-sm tracking-wide">{industry.name}</span>
        </div>
      ))}
    </motion.div>
  </div>
</div>
  
      </div>
    </section>
  );
}