
// "use client";

// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   TrendingUp,
//   MessageSquare,
//   Star,
//   Zap,
//   CheckCircle,
//   BarChart2 ,
//   Bot,
// } from "lucide-react";
// import UserMenu from "../../components/common/UserMenu.client";

// // Modern Analytics - Floating Dashboard Component
// function ModernAnalytics() {
//   const [metrics, setMetrics] = useState({
//     reviews: 1247,
//     content: 89,
//     leads: 3420,
//   });

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setMetrics((prev) => ({
//         reviews: prev.reviews + Math.floor(Math.random() * 4),
//         content: prev.content + (Math.random() > 0.7 ? 1 : 0),
//         leads: prev.leads + Math.floor(Math.random() * 12),
//       }));
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="relative w-full max-w-[280px] sm:max-w-[340px] md:max-w-lg mx-auto z-20">
//       <motion.div
//         animate={{ y: [-8, 8, -8] }}
//         transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//         className="w-full bg-[#0d2044]/60 backdrop-blur-xl border border-white/10 rounded-[20px] md:rounded-[24px] overflow-hidden flex flex-col"
//       >
//         {/* Browser / App Header */}
//         <div className="h-7 md:h-10 bg-white/5 border-b border-white/10 flex items-center px-3 md:px-5 gap-2 md:gap-3">
//           <div className="flex gap-1.5">
//             <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full" style={{ backgroundColor: "#0ECCD7" }} />
//             <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full" style={{ backgroundColor: "#046279" }} />
//             <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full" style={{ backgroundColor: "#0ECCD7" }} opacity="0.5" />
//           </div>
//           <div className="flex-1 bg-black/20 rounded-md md:rounded-lg h-4 md:h-6 flex items-center justify-center border border-white/5">
//             <span className="text-[8px] md:text-[10px] text-slate-400 font-mono tracking-wider">brandsync.oktacon.com</span>
//           </div>
//         </div>

//         {/* Dashboard Body */}
//         <div className="p-3 md:p-6 flex flex-col gap-3 md:gap-4">

//           {/* Features Summary Row */}
//           <div className="grid grid-cols-3 gap-2 md:gap-4">
//             {/* Reviews Card */}
//             <div className="bg-white/5 border border-white/10 rounded-xl p-2 md:p-4 flex flex-col items-center text-center gap-1 md:gap-2">
//               <div className="p-1.5 md:p-2 rounded-lg" style={{ backgroundColor: "rgba(14, 204, 215, 0.1)" }}>
//                 <Star className="w-3 h-3 md:w-4 md:h-4" style={{ color: "#0ECCD7" }} fill="#0ECCD7" />
//               </div>
//               <div>
//                 <div className="text-[11px] md:text-lg font-semibold text-white">{metrics.reviews}</div>
//                 <div className="text-[7px] md:text-[10px] text-slate-400">Google Reviews</div>
//               </div>
//             </div>

//             {/* Content Card */}
//             <div className="bg-white/5 border border-white/10 rounded-xl p-2 md:p-4 flex flex-col items-center text-center gap-1 md:gap-2">
//               <div className="p-1.5 md:p-2 rounded-lg" style={{ backgroundColor: "rgba(4, 98, 121, 0.1)" }}>
//                 <Zap className="w-3 h-3 md:w-4 md:h-4" style={{ color: "#046279" }} />
//               </div>
//               <div>
//                 <div className="text-[11px] md:text-lg font-semibold text-white">{metrics.content}</div>
//                 <div className="text-[7px] md:text-[10px] text-slate-400">Content Made</div>
//               </div>
//             </div>

//             {/* Leads Card */}
//             <div className="bg-white/5 border border-white/10 rounded-xl p-2 md:p-4 flex flex-col items-center text-center gap-1 md:gap-2">
//               <div className="p-1.5 md:p-2 rounded-lg" style={{ backgroundColor: "rgba(14, 204, 215, 0.1)" }}>
//                 <MessageSquare className="w-3 h-3 md:w-4 md:h-4" style={{ color: "#0ECCD7" }} />
//               </div>
//               <div>
//                 <div className="text-[11px] md:text-lg font-semibold text-white">{metrics.leads}</div>
//                 <div className="text-[7px] md:text-[10px] text-slate-400">Active Leads</div>
//               </div>
//             </div>
//           </div>

//           {/* AI Live Activity Feed */}
//           <div className="bg-white/5 border border-white/10 rounded-xl p-3 md:p-4 mt-1">
//             <div className="flex justify-between items-center mb-2 md:mb-3">
//               <span className="text-[9px] md:text-[12px] font-medium text-slate-200 flex items-center gap-1.5">
//                 <Bot size={13} style={{ color: "#0ECCD7" }} /> AI Manager Live
//               </span>
//               <span className="flex items-center gap-1.5 text-[7px] md:text-[9px] font-semibold px-2 py-0.5 rounded-full border" style={{ color: "#0ECCD7", backgroundColor: "rgba(14, 204, 215, 0.1)", borderColor: "rgba(14, 204, 215, 0.2)" }}>
//                 <div className="w-1 h-1 rounded-full animate-pulse" style={{ backgroundColor: "#0ECCD7" }} />
//                 Syncing
//               </span>
//             </div>

//             <div className="space-y-1.5 md:space-y-2">
//               <div className="flex items-center gap-2 md:gap-3 bg-black/20 p-2 md:p-2.5 rounded-lg border border-white/5">
//                 <CheckCircle size={12} className="shrink-0" style={{ color: "#0ECCD7" }} />
//                 <span className="text-[8px] md:text-[11px] text-slate-300 flex-1 truncate">Auto-replied to 3 Google reviews</span>
//                 <span className="text-[7px] md:text-[9px] text-slate-500 whitespace-nowrap">Just now</span>
//               </div>
//               <div className="flex items-center gap-2 md:gap-3 bg-black/20 p-2 md:p-2.5 rounded-lg border border-white/5">
//                 <CheckCircle size={12} className="shrink-0" style={{ color: "#0ECCD7" }} />
//                 <span className="text-[8px] md:text-[11px] text-slate-300 flex-1 truncate">Generated "Diwali Offer" poster</span>
//                 <span className="text-[7px] md:text-[9px] text-slate-500 whitespace-nowrap">2m ago</span>
//               </div>
//               <div className="flex items-center gap-2 md:gap-3 bg-black/20 p-2 md:p-2.5 rounded-lg border border-white/5">
//                 <CheckCircle size={12} className="shrink-0" style={{ color: "#0ECCD7" }} />
//                 <span className="text-[8px] md:text-[11px] text-slate-300 flex-1 truncate">Sent WhatsApp reminders to 14 leads</span>
//                 <span className="text-[7px] md:text-[9px] text-slate-500 whitespace-nowrap">12m ago</span>
//               </div>
//             </div>
//           </div>

//         </div>
//       </motion.div>

//       {/* Ambient glow behind the UI block */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] rounded-full blur-[70px] -z-10" style={{ backgroundColor: "rgba(14, 204, 215, 0.08)" }} />
//     </div>
//   );
// }

// // Hero Section
// export default function HeroSection({ user }) {
//   const industries = [
//   { name: "Restaurants", emoji: "🍽️" },
//   { name: "Retail Stores", emoji: "🛍️" },
//   { name: "Healthcare & Clinics", emoji: "⚕️" },
//   { name: "Local Services", emoji: "🔧" },
//   { name: "Cafes & Bakeries", emoji: "☕" },
//   { name: "Salons & Spas", emoji: "💇" },
//   { name: "Gyms & Fitness", emoji: "🏋️" },
//   { name: "Hotels & Stays", emoji: "🏨" },
//   { name: "Real Estate", emoji: "🏡" },
// ];
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-br from-slate-950
//      via-blue-950 to-slate-950 font-['Inter',sans-serif]">
//       {/* Background Elements */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
//       <div className="absolute top-20 -right-40 w-96 h-96 rounded-full blur-[120px] pointer-events-none" style={{ backgroundColor: "rgba(14, 204, 215, 0.08)" }} />
//       <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-[120px] pointer-events-none" style={{ backgroundColor: "rgba(4, 98, 121, 0.08)" }} />

//       {/* ================= NAVBAR ================= */}
//       <nav className="absolute top-0 left-0 w-full z-50">
//         <div className="max-w-7xl mx-auto px-4 md:px-10 py-4 md:py-5">
//           <div className="flex justify-between items-center h-10 px-3 md:px-1 pt-2 md:h-12">
//             {/* Logo */}
//             <div className="flex items-center">
//               <Link
//                 href="/"
//                 className="transition-transform active:scale-95 flex items-center"
//               >
//                 <Image
//                   src="/LogoForDarkBG.png"
//                   alt="BrandSync"
//                   width={160}
//                   height={40}
//                   className="object-contain w-[150px] md:w-[160px] h-auto"
//                   priority
//                 />
//               </Link>
//             </div>

//             {/* Nav Actions */}
//             <div className="flex items-center gap-3 md:gap-6">
//               {!user ? (
//                 <>
//                   <Link
//                     href="/auth"
//                     className="hidden sm:block text-xs md:text-sm font-medium text-slate-300 hover:text-white transition-colors"
//                   >
//                     Log in
//                   </Link>
//                   <Link
//                     href="/auth"
//                     className="inline-flex items-center justify-center rounded-lg px-4 md:px-6 py-2 md:py-2.5 text-xs md:text-sm font-semibold text-white transition-colors active:scale-95"
//                     style={{ backgroundColor: "#0ECCD7", color: "#0a1930" }}
//                   >
//                     Get started
//                     <ArrowRight size={14} className="ml-1.5 md:ml-2" />
//                   </Link>
//                 </>
//               ) : (
//                 <>
//                   <Link
//                     href="/dashboard"
//                     className="hidden sm:block text-xs md:text-sm font-medium text-slate-300 hover:text-white transition-colors"
//                   >
//                     Dashboard
//                   </Link>
// <div className="h-5 w-px bg-white/20 hidden sm:block" />
// <UserMenu
//   email={user.email}
//   avatar={user.image || `https://api.dicebear.com/7.x/initials/svg?seed=${user.email}`}
// />
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* ================= HERO CONTENT ================= */}
//       <div className="relative z-10 max-w-7xl mx-auto px-10 md:px-10 pt-24 md:pt-28 pb-8 lg:pb-20">
//         <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
//           {/* Left: Headline + CTAs */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//             className="flex flex-col text-center lg:text-left items-center lg:items-start"
//           >
//             {/* Badge */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.6 }}
//               className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white/5 border border-white/10 mb-4 md:mb-6"
//             >
//               <TrendingUp size={13} className="text-[#0ECCD7]" />
//               <span className="text-[10px] md:text-xs font-semibold uppercase tracking-wide" style={{ color: "#0ECCD7" }}>
//                 Join 2000+ growing businesses
//               </span>
//             </motion.div>

//             {/* Headline - Split for impact */}
//             <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-2 md:mb-3 font-['Plus_Jakarta_Sans',sans-serif]">
//               Get more customers
//             </h1>
//             <motion.h2
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 0.8, delay: 0.1 }}
//               className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight font-['Plus_Jakarta_Sans',sans-serif]"
//               style={{ color: "#7f43f0" }}
//             >
//               Without the hustle.
//             </motion.h2>

//             {/* Subheading */}
//             <p className="text-slate-300 text-sm md:text-base lg:text-lg leading-relaxed max-w-lg mb-6 md:mb-8">
//               BrandSync automates Google reviews, creates AI-powered marketing content, and connects you with customers on WhatsApp—so you can focus on running your business.
//             </p>

//             {/* CTA Buttons - Side by Side on Mobile & Desktop */}
//             <div className="flex flex-row gap-2.5 md:gap-4 w-full sm:w-auto mb-6 md:mb-8">
//               <Link
//                 href="/auth"
//                 className="flex-1 sm:flex-initial inline-flex items-center justify-center
//                  px-4 md:px-8 py-2.5 md:py-3.5 rounded-xl transition-all active:scale-95 
//                  font-semibold text-sm md:text-base shadow-lg shadow-[#0ECCD7]/10"
//                 style={{ backgroundColor: "#92fd97", color: "#0a1930" }}
//               >
//                 Start free trial
//                 <ArrowRight size={16} className="ml-1.5 shrink-0" />
//               </Link>
//               <a
//                 href="#product"
//                 className="flex-1 sm:flex-initial inline-flex items-center justify-center
//                  px-4 sm:px-6 md:px-8 py-2.5 md:py-3.5 rounded-xl border border-white/20
//                   bg-white/5 hover:bg-white/10 text-white font-semibold text-sm md:text-base transition-colors"
//               >
//                 Watch demo
//               </a>
//             </div>

//             {/* Social Proof */}
//             <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 text-xs md:text-sm text-slate-400">
//               <div className="flex items-center gap-2">

//                 <span>
//                   <span className="font-semibold text-white">500+</span> reviews this month
//                 </span>
//               </div>
//               <div className="hidden sm:block w-px h-5 md:h-6 bg-white/10" />
//               <span>✓ No credit card required · 14 days free</span>
//             </div>
//           </motion.div>

//           {/* Right: Modern Analytics */}
//           <div className="relative min-h-[150px] md:min-h-[400px] flex items-center
//            justify-center">
//             <ModernAnalytics />
//           </div>
//         </div>



//     {/* ================= BOTTOM GLOWING TECH TICKER ================= */}
//         <div className="mt-24 md:mt-32 relative w-full">

//           <div className="text-[10px] md:text-xs font-semibold text-slate-600 mb-8 text-center uppercase tracking-[0.3em]">
//             Integrates natively with your stack
//           </div>

//           <div className="flex w-full overflow-hidden">
//             <motion.div
//               animate={{ x: ["0%", "-50%"] }}
//               transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
//               className="flex items-center gap-8 md:gap-16 shrink-0"
//             >
//               {[...Array(2)].map((_, i) => (
//                 <React.Fragment key={i}>
//                   {/* Abstract Tech Logos / Badges */}
//                   <div className="flex items-center gap-2 text-slate-400 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
//                     <Star size={20} /> <span className="font-bold text-lg tracking-tight">Google</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-slate-400 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
//                     <MessageSquare size={20} /> <span className="font-bold text-lg tracking-tight">WhatsApp API</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-slate-400 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
//                     <Zap size={20} /> <span className="font-bold text-lg tracking-tight">NFC Tech</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-slate-400 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
//                     <BarChart2 size={20} /> <span className="font-bold text-lg tracking-tight">Analytics</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-slate-400 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
//                     <Bot size={20} /> <span className="font-bold text-lg tracking-tight">OpenAI</span>
//                   </div>
//                 </React.Fragment>
//               ))}
//             </motion.div>
//           </div>
//         </div>




//        <div className="mt-12 md:mt-16 pt-6 md:pt-8 border-t border-white/10  relative w-full">
//   <div className="text-[10px] md:text-xs font-semibold text-slate-400 mb-4 text-center lg:text-left uppercase tracking-widest">
//     Trusted by businesses across industries
//   </div>


//   <div className="flex w-full ">
//     <motion.div
//       animate={{ x: ["0%", "-50%"] }}
//       transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
//       className="flex items-center gap-4 shrink-0 whitespace-nowrap"
//     >
//       {[...industries, ...industries, ...industries].map((industry, idx) => (
//         <div
//           key={idx}
//           className="flex items-center gap-2 px-4 py-2  border border-white/5 rounded-xl backdrop-blur-sm text-slate-200 shrink-0 shadow-sm"
//         >
//           <span className="text-base md:text-lg">{industry.emoji}</span>
//           <span className="font-medium text-xs md:text-sm tracking-wide">{industry.name}</span>
//         </div>
//       ))}
//     </motion.div>
//   </div>
// </div>

//       </div>
//     </section>
//   );
// }


"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Image as ImageIcon,
  Megaphone,
  TrendingUp,
  MessageCircle,
  Chrome,
  Star,
  Play,
  ArrowRight,
  Check
} from "lucide-react";
import UserMenu from "../../components/common/UserMenu.client";

/* ================= CUSTOM STYLES ================= */
const InjectStyles = () => (
  <style>{`
    @keyframes dashtravel {
      to { stroke-dashoffset: -1400; }
    }
    .animate-dashtravel {
      animation: dashtravel 20s linear infinite;
    }
    @keyframes floaty {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }
    .animate-floaty {
      animation: floaty 4s ease-in-out infinite;
    }
    .animate-floaty-slow {
      animation: floaty 6s ease-in-out infinite;
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    .animate-blink {
      animation: blink 1s step-end infinite;
    }
    
    /* Marquee Animations added here */
    @keyframes marquee {
      0% { transform: translateX(0%); }
      100% { transform: translateX(-50%); }
    }
    .animate-marquee {
      animation: marquee 25s linear infinite;
    }
    @keyframes marquee-rev {
      0% { transform: translateX(-50%); }
      100% { transform: translateX(0%); }
    }
    .animate-marquee-rev {
      animation: marquee-rev 25s linear infinite;
    }
    .marquee-hover:hover .animate-marquee,
    .marquee-hover:hover .animate-marquee-rev {
      animation-play-state: paused;
    }
  `}</style>
);

/* ================= UTILS & FX ================= */

const GLYPHS = "█▓▒░<>/\\|=+*#";

function Scramble({
  text,
  className = "",
  speed = 26,
}) {
  const [out, setOut] = useState(text);

  useEffect(() => {
    let frame = 0;

    const id = setInterval(() => {
      frame += 1;

      const locked = Math.floor(frame / 2);

      if (locked >= text.length) {
        setOut(text);
        clearInterval(id);
        return;
      }

      setOut(
        text
          .split("")
          .map((c, i) => {
            if (
              c === " " ||
              c === "/" ||
              c === "·"
            ) {
              return c;
            }

            if (i < locked) {
              return c;
            }

            return GLYPHS[
              Math.floor(
                Math.random() *
                GLYPHS.length
              )
            ];
          })
          .join("")
      );
    }, speed);

    return () => clearInterval(id);
  }, [text, speed]);

  return (
    <span className={className}>
      {out}
    </span>
  );
}

function Stars({ n = 5, className = "" }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(n)].map((_, i) => (
        <Star key={i} className={`fill-current ${className}`} />
      ))}
    </div>
  );
}

function PulseLine() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute bottom-16 left-0 w-full text-[#50A2FF] opacity-[0.16]"
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M0 70 H560 l36 -44 48 88 36 -70 28 26 H1440"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M0 70 H560 l36 -44 48 88 36 -70 28 26 H1440"
        stroke="#50A2FF"
        strokeWidth="2.5"
        pathLength={1400}
        strokeDasharray="140 1260"
        className="animate-dashtravel"
      />
    </svg>
  );
}

/* ================= AGENT CONSOLE DATA ================= */

const TASKS = [
  { icon: "google", text: "Replied to a 5★ review from Rahul M.", tag: "2.1s", tone: "blue" },
  { icon: "wa", text: "Qualified a lead · booked tasting for 7 PM", tag: "LEAD", tone: "gold" },
  { icon: "post", text: "Generated 3 Instagram posts — weekend offer", tag: "AI", tone: "blue" },
  { icon: "cast", text: "Broadcast “Monsoon Menu” to 142 warm leads", tag: "SENT", tone: "blue" },
  { icon: "alert", text: "Flagged a 2★ review for owner attention", tag: "REVIEW", tone: "ember" },
  { icon: "wa", text: "Followed up on 12 dormant WhatsApp chats", tag: "NURTURE", tone: "gold" },
  { icon: "insight", text: "Weekly insight: leads up 38% vs last month", tag: "REPORT", tone: "blue" },
  { icon: "post", text: "Refreshed Google Business cover photo", tag: "AI", tone: "blue" },
];

const REVIEWS = [
  {
    name: "Rahul M.",
    stars: 5,
    text: "Best biryani in the city — delivery was lightning fast!",
    reply: "Thank you, Rahul! Every order leaves the dum pot à la minute, so that means a lot. Your usual table is already noted for Friday — see you then.",
  },
  {
    name: "Sneha K.",
    stars: 4,
    text: "Lovely ambience, but the staff could be a little faster.",
    reply: "Thanks for the honest words, Sneha. We've just added two more floor staff on weekends — we'd love a second chance to make it a full five.",
  },
  {
    name: "Arjun P.",
    stars: 5,
    text: "Their WhatsApp booking took me 30 seconds flat.",
    reply: "That's exactly the experience we designed for, Arjun. Next visit, try the chef's thali — it's our answer to a 30-second decision.",
  },
];

const TOASTS = [
  "New lead · WhatsApp · +91 98••• 4421",
  "Booking confirmed · table for 4, 8 PM",
  "New lead · WhatsApp · +91 97••• 1180",
  "Google call tracked · 2m 14s",
];

const TONE_STYLES = {
  blue: "border-[#50A2FF]/30 text-[#50A2FF] bg-[#50A2FF]/[0.07]",
  gold: "border-[#facc15]/30 text-[#facc15] bg-[#facc15]/[0.07]",
  ember: "border-[#f87171]/30 text-[#f87171] bg-[#f87171]/[0.07]",
};

function TaskIcon({ icon }) {
  switch (icon) {
    case "google":
      return <Chrome className="h-3.5 w-3.5 text-[#f1f5f9]" />;
    case "wa":
      return <MessageCircle className="h-3.5 w-3.5 text-[#50A2FF]" />;
    case "post":
      return <ImageIcon size={13} className="text-[#facc15]" />;
    case "cast":
      return <Megaphone size={13} className="text-[#50A2FF]" />;
    case "insight":
      return <TrendingUp size={13} className="text-[#50A2FF]" />;
    case "alert":
      return <AlertTriangle size={13} className="text-[#f87171]" />;
    default:
      return null;
  }
}

function secLabel(sec) {
  if (sec === 0) return "just now";
  if (sec < 60) return `${sec}s ago`;
  return `${Math.floor(sec / 60)}m ago`;
}

/* ================= AGENT CONSOLE COMPONENT ================= */

function AgentConsole() {
  const [metrics, setMetrics] = useState({ reviews: 1248, leads: 3421, posts: 89 });
  const [feed, setFeed] = useState(() =>
    TASKS.slice(0, 4).map((t, i) => ({ ...t, id: 3 - i, sec: i * 3 }))
  );
  const tickRef = useRef(4);

  const [reviewIdx, setReviewIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState("typing");
  const review = REVIEWS[reviewIdx];

  const [toast, setToast] = useState(null);

  /* live metrics */
  useEffect(() => {
    const id = setInterval(() => {
      setMetrics((m) => ({
        reviews: m.reviews + Math.floor(Math.random() * 3),
        leads: m.leads + 1 + Math.floor(Math.random() * 9),
        posts: m.posts + (Math.random() > 0.72 ? 1 : 0),
      }));
    }, 3400);
    return () => clearInterval(id);
  }, []);

  /* task stream */
  useEffect(() => {
    const id = setInterval(() => {
      const t = tickRef.current;
      tickRef.current = t + 1;
      const task = TASKS[t % TASKS.length];
      setFeed((prev) =>
        [{ ...task, id: t, sec: 0 }, ...prev.map((p) => ({ ...p, sec: p.sec + 3 }))].slice(0, 4)
      );
    }, 3000);
    return () => clearInterval(id);
  }, []);

  /* typewriter driver */
  useEffect(() => {
    let t;
    if (phase === "typing") {
      if (typed.length < review.reply.length) {
        t = setTimeout(() => setTyped(review.reply.slice(0, typed.length + 1)), 15);
      } else {
        t = setTimeout(() => setPhase("posted"), 650);
      }
    } else {
      t = setTimeout(() => {
        setReviewIdx((i) => (i + 1) % REVIEWS.length);
        setTyped("");
        setPhase("typing");
      }, 2100);
    }
    return () => clearTimeout(t);
  }, [phase, typed, review]);

  /* lead toasts */
  useEffect(() => {
    let i = 0;
    const show = () => {
      setToast({ id: Date.now(), text: TOASTS[i % TOASTS.length] });
      i += 1;
    };
    const first = setTimeout(show, 1200);
    const id = setInterval(show, 7600);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4300);
    return () => clearTimeout(t);
  }, [toast]);

  const initials = review.name
    .split(" ")
    .map((s) => s[0])
    .join("");

  return (
    <div className="relative mx-auto w-full max-w-full sm:max-w-[540px] z-20">
      {/* ambient glow */}

      <div
        aria-hidden
        className="absolute -inset-4 sm:-inset-8 -z-10 rounded-[30px] sm:rounded-[40px] opacity-70 sm:opacity-80 blur-[60px] sm:blur-[80px]"
        style={{
          background: "radial-gradient(60% 60% at 60% 30%, rgba(80,162,255,0.16), transparent 70%), radial-gradient(45% 45% at 25% 80%, rgba(242,190,92,0.10), transparent 70%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 0.61, 0.36, 1], delay: 0.15 }}
        className="relative overflow-hidden rounded-[16px] sm:rounded-[18px] border border-white/10 bg-[#06152a]/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md"
      >
        {/* top hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#50A2FF]/40 to-transparent" />

        {/* window chrome */}
        <div className="flex h-10 sm:h-11 items-center gap-2 sm:gap-3 border-b border-white/10 bg-[#030b17]/70 px-3 sm:px-4">
          <div className="flex gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]/70 transition-colors hover:bg-[#f87171]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#facc15]/70 transition-colors hover:bg-[#facc15]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#50A2FF]/70 transition-colors hover:bg-[#50A2FF]" />
          </div>
          <p className="flex-1 text-center font-mono text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.14em] text-[#94a3b8] truncate px-2">
            brandsync · agent-console
          </p>
          <span className="flex shrink-0 items-center gap-1 sm:gap-1.5 rounded-full border border-[#50A2FF]/25 bg-[#50A2FF]/[0.08] px-2 py-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#50A2FF] animate-pulse" />
            <span className="font-mono text-[8px] sm:text-[9px] font-bold tracking-[0.18em] text-[#50A2FF]">LIVE</span>
          </span>
        </div>

        {/* stats */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 border-b border-white/10 p-2 sm:p-3">
          {[
            { label: "REVIEWS", value: metrics.reviews, accent: false },
            { label: "LEADS", value: metrics.leads, accent: true },
            { label: "POSTS", value: metrics.posts, accent: false },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-white/5 bg-[#f1f5f9]/[0.03] px-2 sm:px-3 py-2 sm:py-2.5 flex flex-col items-center sm:items-start text-center sm:text-left">
              <p className="font-mono text-[7.5px] sm:text-[8.5px] tracking-[0.16em] text-[#94a3b8]">{s.label}</p>
              <p
                className={`mt-0.5 sm:mt-1 font-display text-lg sm:text-xl font-bold tracking-tight md:text-[22px] ${s.accent ? "text-[#50A2FF]" : "text-[#f1f5f9]"
                  }`}
              >
                <motion.span
                  key={s.value}
                  initial={{ y: 7, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.35 }}
                  className="inline-block tabular-nums"
                >
                  {s.value.toLocaleString("en-IN")}
                </motion.span>
              </p>
              <p className="font-mono text-[7px] sm:text-[8.5px] text-[#50A2FF] mt-0.5">▲ this week</p>
            </div>
          ))}
        </div>

        {/* task stream */}
        <div className="px-2 sm:px-3 pt-2 sm:pt-3">
          <div className="mb-2 flex items-center justify-between px-1">
            <p className="font-mono text-[8px] sm:text-[9px] tracking-[0.22em] text-[#94a3b8]">TASK STREAM</p>
            <p className="flex items-center gap-1.5 font-mono text-[8px] sm:text-[9px] tracking-[0.14em] text-[#50A2FF]">
              <span className="h-1 w-1 rounded-full bg-[#50A2FF] animate-blink" />
              AUTO-EXEC · ON
            </p>
          </div>
          <div className="space-y-1.5">
            <AnimatePresence initial={false}>
              {feed.map((item) => (
                <motion.div
                  key={item.id}

                  transition={{ duration: 0.35 }}
                  className="flex items-center gap-2 sm:gap-2.5 rounded-lg border border-white/5 bg-[#f1f5f9]/[0.025] px-2 sm:px-2.5 py-1.5 sm:py-2 transition-colors hover:bg-[#f1f5f9]/[0.05]"
                >
                  <span className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#040e21]">
                    <TaskIcon icon={item.icon} />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[10px] sm:text-[11.5px] font-medium text-[#f1f5f9]/90">
                    {item.text}
                  </span>
                  <span className={`hidden sm:inline-block rounded border px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-[0.12em] ${TONE_STYLES[item.tone]}`}>
                    {item.tag}
                  </span>
                  <span className="w-[40px] sm:w-[52px] shrink-0 text-right font-mono text-[8px] sm:text-[9px] text-[#94a3b8]/70">
                    {secLabel(item.sec)}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* reply composer */}
        <div className="m-2 sm:m-3 overflow-hidden rounded-xl border border-white/10 bg-[#040e21]/70">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-white/10 px-3 py-2">
            <p className="flex items-center gap-2 font-mono text-[8px] sm:text-[9px] tracking-[0.18em] text-[#94a3b8]">
              <Chrome className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> COMPOSING · GOOGLE REPLY
            </p>
            <p className="font-mono text-[8px] sm:text-[9px] tracking-[0.12em] text-[#50A2FF]">IN YOUR VOICE</p>
          </div>
          <div className="p-2.5 sm:p-3">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <span className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-[#2563EB] font-display text-[9px] sm:text-[10px] font-bold text-[#f1f5f9]">
                {initials}
              </span>
              <span className="text-[11px] sm:text-[12px] font-semibold text-[#f1f5f9]">{review.name}</span>
              <Stars n={review.stars} className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-[#facc15]" />
            </div>
            <p className="mt-2 text-[10px] sm:text-[11px] italic leading-relaxed text-[#94a3b8]">“{review.text}”</p>
            <p className="mt-2.5 sm:mt-3 font-mono text-[7.5px] sm:text-[8.5px] tracking-[0.22em] text-[#50A2FF]">AGENT DRAFT</p>
            <div className="mt-1.5 min-h-[56px] sm:min-h-[66px] rounded-lg border-l-2 border-[#50A2FF] bg-[#f1f5f9]/[0.035] px-2.5 sm:px-3 py-2 sm:py-2.5 text-[10.5px] sm:text-[11.5px] leading-relaxed text-[#f1f5f9]/95">
              {typed}
              <span className="animate-blink text-[#50A2FF]">▍</span>
            </div>
            <div className="mt-1.5 sm:mt-2 h-4">
              <AnimatePresence>
                {phase === "posted" && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] tracking-[0.08em] text-[#50A2FF]"
                  >
                    <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Posted to Google Business · 2.3s
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* status footer */}
        <div className="flex items-center justify-between border-t border-white/10 px-3 sm:px-4 py-2 sm:py-2.5 font-mono text-[7.5px] sm:text-[8.5px] tracking-[0.1em] text-[#94a3b8]/70">
          <span>UPTIME 99.98%</span>
          <span className="hidden sm:inline">412 TASKS TODAY</span>
          <span>AVG RESPONSE 2.4S</span>
        </div>
      </motion.div>

      {/* lead toast (Hidden on very small screens to avoid clutter, visible on sm and up) */}
      <div className="pointer-events-none absolute bottom-4 right-4 sm:bottom-auto sm:-right-6 sm:top-14 z-30 w-[calc(100%-2rem)] sm:w-[240px]">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="flex items-start gap-2.5 rounded-xl border border-[#50A2FF]/25 bg-[#030b17]/95 px-3.5 py-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] backdrop-blur"
            >
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#50A2FF]" />
              <div className="min-w-0">
                <p className="font-display text-[11px] sm:text-[11.5px] font-semibold text-[#f1f5f9]">New lead</p>
                <p className="truncate font-mono text-[9px] sm:text-[10px] text-[#94a3b8]">{toast.text}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ================= HERO SECTION ================= */
/* ================= HERO SECTION ================= */

const EASE = [0.22, 0.61, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

export default function HeroSection({ user, marketer, business }) {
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

  // 🚀 THE FIX: Determine the correct dashboard link based on the user's role
  const role = user?.role || "user";
  const isAdmin = role === process.env.NEXT_PUBLIC_ADMIN_ROLE || role === "admin";
  const isMarketing = role === "marketing";

  let dashLink = "/dashboard";
  let dashLabel = "Dashboard";

  if (isAdmin) {
    dashLink = "/admin";
    dashLabel = "Admin Panel";
  } else if (isMarketing) {
    dashLink = "/marketing-dashboard";
    dashLabel = "Marketing Hub";
  }

  return (
    <>
      <InjectStyles />
      <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#020617] selection:bg-[#50A2FF]/30 selection:text-white">

        {/* layered ambience */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" aria-hidden />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(760px circle at 78% 30%, rgba(80,162,255,0.11), transparent 62%), radial-gradient(640px circle at 6% 10%, rgba(242,190,92,0.07), transparent 55%), linear-gradient(to bottom, transparent 55%, rgba(2,6,23,0.95) 100%)",
          }}
        />

        {/* ================= NAVBAR ================= */}
        {/* Added to fix the issue of status bar of android app BY Aditya Salokhe */}
        <nav className="absolute inset-x-0 top-0 z-50" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">
            <div className="flex min-h-[76px] items-center justify-between gap-3 sm:min-h-[82px]">

              {/* =====================================================
          LOGO
      ====================================================== */}
              <Link
                href="/"
                aria-label="BrandSync home"
                className="group flex shrink-0 items-center transition-all active:scale-[0.98]"
              >
                <Image
                  src="/blackbglog.png"
                  alt="BrandSync"
                  width={240}
                  height={60}
                  priority
                  className="h-auto w-[170px] object-contain transition-opacity group-hover:opacity-90 sm:w-[190px] md:w-[210px] lg:w-[220px]"
                />
              </Link>

              {/* =====================================================
    ACTIONS
====================================================== */}
              <div className="flex shrink-0 items-center gap-2 sm:gap-3 md:gap-4">
                {!user ? (
                  <>
                    {/* Login */}
                    <Link
                      href="/auth"
                      className="hidden items-center rounded-xl px-3 py-2.5 text-xs font-medium text-slate-400 transition-all hover:bg-white/[0.05] hover:text-white active:scale-[0.98] sm:inline-flex sm:text-sm"
                    >
                      Log in
                    </Link>

                    {/* Get Started */}
                    <Link
                      href="/auth"
                      className="group inline-flex min-h-[32px] items-center justify-center gap-1.5 
        rounded-3xl bg-[#50A2FF] px-4 py-1 text-[11px] 
        font-semibold text-[#02152a] transition-all duration-200 hover:bg-[#3b82f6] hover:shadow-[#50A2FF]/25 active:scale-[0.98] sm:min-h-[46px] sm:gap-2 sm:px-5 sm:py-3 sm:text-xs md:px-6 md:py-3.5 md:text-sm"
                    >
                      <span className="whitespace-nowrap">
                        Get started
                      </span>

                      <ArrowRight
                        size={14}
                        className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </>
                ) : (
                  <UserMenu
                    email={user?.email}
                    avatar={user?.image}
                    businessLogo={business?.logoUrl}
                    role={user?.role}
                  />
                )}
              </div>

            </div>

            {/* Divider */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>
        </nav>

        {/* ================= HERO CONTENT ================= */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 md:px-8 lg:pb-20 lg:pt-32">
          <div className="grid w-full items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 xl:gap-16">

            {/* =====================================================
    LEFT — HERO COPY
====================================================== */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left"
            >

              {/* Eyebrow */}
              <motion.div variants={item}>
                <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#50A2FF]/25 bg-[#50A2FF]/10 px-3 py-1.5 font-mono text-[9px] font-semibold tracking-[0.12em] text-[#50A2FF] sm:text-[10px]">
                  <span className="relative flex h-1.5 w-1.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#50A2FF] opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#50A2FF]" />
                  </span>

                  <Scramble
                    text="AI-POWERED BUSINESS GROWTH · LIVE"
                    speed={26}
                    className="truncate"
                  />
                </span>
              </motion.div>

              {/* Main heading */}
              <motion.h1
                variants={item}
                className="mt-6 max-w-3xl font-display text-[2.7rem] font-bold leading-[1.03] tracking-[-0.045em] text-[#f1f5f9] sm:mt-7 sm:text-5xl md:text-6xl xl:text-[72px]"
              >
                Your business.
                <br />

                <span className="font-serif font-normal italic text-[#50A2FF]">
                  Always growing.
                </span>

                <svg
                  aria-hidden
                  className="mx-auto mt-2 block h-2.5 w-36 sm:w-48 md:w-60 lg:mx-0"
                  viewBox="0 0 240 12"
                  fill="none"
                >
                  <path
                    d="M4 8.5C56 3.5 150 2.5 236 5.5"
                    stroke="#facc15"
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity="0.55"
                  />
                </svg>
              </motion.h1>

              {/* Description */}
              <motion.p
                variants={item}
                className="mt-5 max-w-xl text-[14px] leading-7 text-[#94a3b8] sm:mt-6 sm:text-[15px] md:text-[16px]"
              >
                BrandSync automates your Google reviews, customer follow-ups,
                WhatsApp engagement and marketing content — so your business
                keeps moving while you focus on running it.
              </motion.p>

              {/* CTA */}
              <motion.div
                variants={item}
                className="mt-7 w-full sm:mt-8 sm:w-auto"
              >
                {/* Buttons */}
                <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-row sm:gap-3">
                  {/* Get started */}
                  <Link
                    href="/auth"
                    className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#50A2FF] px-4 py-3 text-[11px] font-semibold text-[#02152a] shadow-lg shadow-[#50A2FF]/10 transition-all hover:bg-[#3b82f6] hover:shadow-xl active:scale-[0.98] sm:min-h-[48px] sm:px-6 sm:text-sm"
                  >
                    <span className="whitespace-nowrap">
                      Get started
                    </span>

                    <ArrowRight
                      size={14}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
                    />
                  </Link>

                  {/* View pricing */}
                  <Link
                    href="/pricing"
                    className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[11px] font-semibold text-white transition-all hover:border-white/20 hover:bg-white/[0.08] active:scale-[0.98] sm:min-h-[48px] sm:px-6 sm:text-sm"
                  >
                    <span className="whitespace-nowrap">
                      View pricing
                    </span>
                  </Link>
                </div>

                {/* Supporting content */}
                <div className="mt-3 flex items-center justify-center gap-2 text-center sm:justify-start">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#916522]" />

                  <p className="text-[9px] font-medium leading-5 text-[#FACC15] sm:text-[10px]">
                    Start your BrandSync workspace and choose the plan that fits your business.
                  </p>
                </div>
              </motion.div>

              {/* Trust points */}
              <motion.div
                variants={item}
                className="mt-5 flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[10px] font-medium text-[#94a3b8] sm:mt-6 sm:gap-x-5 sm:text-[11px] lg:justify-start"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#50A2FF]" />
                  No trial required
                </span>

                <span className="hidden h-4 w-px bg-white/10 sm:block" />

                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#50A2FF]" />
                  Simple plans
                </span>

                <span className="hidden h-4 w-px bg-white/10 sm:block" />

                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#50A2FF]" />
                  Cancel anytime
                </span>
              </motion.div>

              {/* =====================================================
    USED PLATFORMS — LOGOS ONLY
====================================================== */}
              <motion.div
                variants={item}
                className="mt-7 w-full sm:mt-8"
              >
                <div className="mb-4 flex items-center justify-center gap-3 lg:justify-start">
                  <span className="h-px w-6 bg-white/10" />

                  <p className="text-[9px] font-semibold text-slate-500 sm:text-[10px]">
                    Works with your favorite tools
                  </p>

                  <span className="h-px w-6 bg-white/10" />
                </div>

                <div className="flex w-full items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                  {[
                    {
                      name: "Google Reviews",
                      image: "/integrations/2.png",
                    },
                    {
                      name: "Meta",
                      image: "/integrations/1.png",
                    },
                    {
                      name: "Gemini",
                      image: "/integrations/3.png",
                    },
                    {
                      name: "ChatGPT",
                      image: "/integrations/5.png",
                    },
                    {
                      name: "deepsea",
                      image: "/integrations/6.png",
                    },
                    {
                      name: "map",
                      image: "/integrations/4.png",
                    },
                  ].map((platform) => (
                    <div
                      key={platform.name}
                      className="group flex h-10 w-10 shrink-0 items-center justify-center
          backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/[0.09] hover:-translate-y-0.5 active:scale-95 sm:h-12 sm:w-12"
                    >
                      <img
                        src={platform.image}
                        alt={platform.name}
                        className="h-8 w-8 md:w-9 md:h-9 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-6 sm:w-6"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* =====================================================
      RUNNING FEATURES
  ====================================================== */}
              <motion.div
                variants={item}
                className="mt-6 w-full sm:mt-7"
              >
                <div className="relative w-full overflow-hidden border-y border-white/10 py-3">
                  {/* Left fade */}
                  <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#020617] to-transparent sm:w-14" />

                  {/* Right fade */}
                  <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#020617] to-transparent sm:w-14" />

                  <motion.div
                    animate={{
                      x: ["0%", "-50%"],
                    }}
                    transition={{
                      duration: 28,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="flex w-max items-center gap-7 whitespace-nowrap sm:gap-10"
                  >
                    {[
                      "AI Google Reviews",
                      "AI Review Replies",
                      "Reputation Shield",
                      "WhatsApp CRM",
                      "Lead Follow-ups",
                      "AI Marketing",
                      "AI Brand Studio",
                      "Digital Business Card",
                      "Campaign Generator",
                      "Multi-location Analytics",

                      "AI Google Reviews",
                      "AI Review Replies",
                      "Reputation Shield",
                      "WhatsApp CRM",
                      "Lead Follow-ups",
                      "AI Marketing",
                      "AI Brand Studio",
                      "Digital Business Card",
                      "Campaign Generator",
                      "Multi-location Analytics",
                    ].map((feature, index) => (
                      <div
                        key={`${feature}-${index}`}
                        className="flex shrink-0 items-center gap-2.5 text-[9px] font-semibold text-slate-400 sm:text-[10px]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#50A2FF] shadow-[0_0_8px_rgba(80,162,255,0.7)]" />

                        {feature}
                      </div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>

              {/* Honest Social Proof */}
              <motion.div
                variants={item}
                className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:mt-9 sm:gap-x-6 lg:justify-start"
              >
                <div className="flex -space-x-2">
                  {[
                    {
                      i: "AG",
                      c: "bg-[#2563EB] text-white",
                      title: "Ambatgod",
                    },
                    {
                      i: "ST",
                      c: "bg-[#facc15] text-[#020617]",
                      title: "Saksham Tea",
                    },
                    {
                      i: "AT",
                      c: "bg-[#50A2FF] text-[#020617]",
                      title: "Anand Tailor",
                    },
                    {
                      i: "AN",
                      c: "bg-[#f87171] text-[#020617]",
                      title: "Adivasi Neelambari",
                    },
                    {
                      i: "+",
                      c: "bg-[#1e3a8a] text-[#94a3b8]",
                      title: "And more",
                    },
                  ].map((avatar, index) => (
                    <span
                      key={index}
                      title={avatar.title}
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#020617] font-display text-[9px] font-bold sm:h-9 sm:w-9 sm:text-[10px] ${avatar.c} transition-transform hover:scale-110 cursor-default`}
                    >
                      {avatar.i}
                    </span>
                  ))}
                </div>

                <div className="text-left">
                  {/* Kept your custom Stars component */}
                  <Stars
                    n={5}
                    className="h-3 w-3 text-[#facc15] sm:h-3.5 sm:w-3.5"
                  />

                  <p className="mt-1 text-[10px] font-medium text-[#94a3b8] sm:text-[11px]">
                    <span className="font-semibold text-[#f1f5f9]">
                      Trusted
                    </span>{" "}
                    by real businesses
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* =====================================================
        RIGHT — AGENT CONSOLE
    ====================================================== */}
            <div className="relative mt-2 w-full lg:mt-0">
              <AgentConsole />

              {/* Desktop floating badge */}
              <div className="pointer-events-none absolute -left-5 top-8 z-30 hidden lg:block">
                <div className="animate-floaty flex items-center gap-2 rounded-xl border border-white/10 bg-[#06152a]/95 px-3.5 py-2.5 shadow-[0_18px_44px_-12px_rgba(0,0,0,0.65)] backdrop-blur">
                  <Star className="h-3.5 w-3.5 fill-current text-[#facc15]" />

                  <span className="font-mono text-[9px] tracking-[0.12em] text-[#f1f5f9]/90">
                    Review replied · Google
                  </span>
                </div>
              </div>

              {/* Desktop floating badge */}
              <div className="pointer-events-none absolute -right-4 bottom-12 z-30 hidden lg:block">
                <div className="animate-floaty-slow flex items-center gap-2 rounded-xl border border-white/10 bg-[#06152a]/95 px-3.5 py-2.5 shadow-[0_18px_44px_-12px_rgba(0,0,0,0.65)] backdrop-blur">
                  <MessageCircle className="h-3.5 w-3.5 text-[#50A2FF]" />

                  <span className="font-mono text-[9px] tracking-[0.12em] text-[#f1f5f9]/90">
                    Lead captured · WhatsApp
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Subtle lower pulse */}
          <PulseLine />


        </div>

      </section>
    </>
  );
}