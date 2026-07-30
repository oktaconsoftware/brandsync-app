"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Star,
  Contact,
  Palette,
  Bot,
  MessageSquare,
} from "lucide-react";

// ================= DYNAMIC FEATURES DATA (LIGHT THEME) =================
const PLATFORM_FEATURES = [
  {
    icon: Star,
    color: "text-[#3b82f6]",
    bgColor: "bg-[#3b82f6]/10",
    borderColor: "border-[#3b82f6]/20",
    title: "AI-Powered Google Reviews",
    subtitle: "Automate online reputation",
    description: "Build unshakable local trust effortlessly with smart QR & NFC review systems, automated AI replies, and deep sentiment tracking.",
    bullets: ["QR & NFC Review System", "AI Review Writer", "Review Analytics", "Reputation Management"],
    badge: "Most Popular",
  },
  {
    icon: Contact,
    color: "text-[#eab308]",
    bgColor: "bg-[#eab308]/10",
    borderColor: "border-[#eab308]/20",
    title: "Digital Business Card",
    subtitle: "Your online mini-website",
    description: "Get your entire business online in minutes. Share contact info, catalogs, social links, and connect directly with Google Maps.",
    bullets: ["High-speed Mini Website", "Contact Information", "Product Catalog", "Maps Integration"],
    badge: "Instant Setup",
  },
  {
    icon: Palette,
    color: "text-[#ef4444]",
    bgColor: "bg-[#ef4444]/10",
    borderColor: "border-[#ef4444]/20",
    title: "Brand Design Studio",
    subtitle: "Creatives generated instantly",
    description: "Never worry about graphic design again. Instantly create professional social media posts, promotional banners, and festival creatives.",
    bullets: ["Social Media Posts", "Automated Festival Posts", "Promotional Banners", "Clean Creatives"],
    badge: "AI Studio",
  },
  {
    icon: Bot,
    color: "text-[#3b82f6]",
    bgColor: "bg-[#3b82f6]/10",
    borderColor: "border-[#3b82f6]/20",
    title: "AI Marketing Manager",
    subtitle: "Your 24/7 growth expert",
    description: "An intelligent companion that analyzes your business performance and hands you daily marketing suggestions, content ideas, and campaign plans.",
    bullets: ["Daily Suggestions", "Creative Content Ideas", "Smart Campaign Planning", "Growth Insights"],
    badge: "Autonomous",
  },
  {
    icon: MessageSquare,
    color: "text-[#eab308]",
    bgColor: "bg-[#eab308]/10",
    borderColor: "border-[#eab308]/20",
    title: "WhatsApp Connection",
    subtitle: "Engage where they chat",
    description: "Drive repeat sales with high-converting broadcast campaigns, automated review follow-ups, promotional offers, and proactive support.",
    bullets: ["Direct Messaging", "Offers & Promotions", "Automated Follow-ups", "Broadcast Campaigns"],
    badge: "High Conversion",
  },
];

// ================= ANIMATION VARIANTS =================
const EASE = [0.22, 0.61, 0.36, 1];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

// ================= COMPONENT =================
export default function LightThemeFeaturesSection() {
  const [activeCard, setActiveCard] = useState(0);

  return (
   <>
    <section id="features" className="relative overflow-hidden bg-[#f8fafc] pt-10 scroll-mt-24 border-b border-black/5">
      
      {/* Ambient Background Glows */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.04), transparent 70%)" }} 
        aria-hidden="true" 
      />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-3 md:px-12">
        
        {/* Header Section */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-2xl mb-12 md:mb-16 px-2"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1 font-mono text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3b82f6]"></span>
              </span>
              Platform features
            </span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="mt-6 font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight text-[#0f172a] mb-4"
          >
            One platform. <br className="hidden sm:block" />
            <span className="font-serif font-normal italic text-[#3b82f6]">Every growth lever.</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-[14px] sm:text-[15px] md:text-[16.5px] leading-relaxed text-[#64748b] max-w-lg"
          >
            Everything local businesses need to collect reviews, build digital presence, design creatives, and connect on WhatsApp.
          </motion.p>
        </motion.div>

        {/* ================= MOBILE: HORIZONTAL SCROLLABLE CARDS (SHADOWLESS) ================= */}
        <div className="block lg:hidden w-full overflow-x-auto pb-8 pt-2 no-scrollbar -mx-5 px-5">
          <div className="flex gap-4 w-max pr-5">
            {PLATFORM_FEATURES.map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <div 
                  key={idx}
                  className="w-[340px] bg-white/95 backdrop-blur-md border border-slate-200/60 rounded-[24px] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className={`w-12 h-12 rounded-xl ${feature.bgColor} border ${feature.borderColor} flex items-center justify-center ${feature.color}`}>
                        <IconComponent size={24} />
                      </div>
                      <span className="font-mono text-[9px] tracking-[0.14em] font-semibold uppercase px-2.5 py-1 border border-slate-200 bg-slate-50 text-[#64748b] rounded-full">
                        {feature.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-bold text-[#0f172a] tracking-tight mb-1">{feature.title}</h3>
                    <p className="font-mono text-[10px] tracking-[0.1em] text-[#3b82f6] mb-3 uppercase">{feature.subtitle}</p>
                    <p className="text-[14px] text-[#64748b] leading-relaxed mb-6">{feature.description}</p>
                    
                    <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                      {feature.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-[13px] text-[#64748b]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] mt-1.5 shrink-0" /> 
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= DESKTOP: INTERACTIVE TABBED SHOWCASE (SHADOWLESS) ================= */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="hidden lg:grid grid-cols-12 gap-10 items-start"
        >
          
          {/* Left Navigation Buttons */}
          <motion.div variants={itemVariants} className="col-span-5 flex flex-col gap-3">
            {PLATFORM_FEATURES.map((feature, idx) => {
              const IconComponent = feature.icon;
              const isActive = activeCard === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveCard(idx)}
                  className={`w-full text-left p-4 md:p-5 rounded-[20px] border transition-all duration-300 flex items-center gap-4 group outline-none ${
                    isActive 
                      ? "bg-white border-[#3b82f6]/30" 
                      : "bg-transparent border-slate-200/50 hover:bg-white/60 hover:border-slate-300"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive ? "bg-[#3b82f6] text-white" : "bg-slate-100 border border-slate-200/60 text-[#64748b] group-hover:text-[#0f172a] group-hover:bg-slate-200"
                  }`}>
                    <IconComponent size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-base font-bold font-display tracking-tight truncate ${isActive ? "text-[#0f172a]" : "text-[#64748b] group-hover:text-[#0f172a]"}`}>
                        {feature.title}
                      </h4>
                      <span className={`font-mono text-[9px] font-semibold tracking-[0.14em] uppercase px-2 py-0.5 rounded border transition-colors ${isActive ? "border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]" : "border-slate-200 bg-white text-[#64748b]"}`}>
                        {feature.badge}
                      </span>
                    </div>
                    <p className={`font-mono text-[9.5px] tracking-[0.1em] truncate mt-1 uppercase transition-colors ${isActive ? "text-[#3b82f6]/90" : "text-[#64748b]/60"}`}>
                      {feature.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </motion.div>

          {/* Right Large Active Card Preview (Shadowless) */}
          <motion.div variants={itemVariants} className="col-span-7">
            <div className="bg-white/95 backdrop-blur-xl border border-slate-200/60 rounded-[32px] p-10 relative overflow-hidden min-h-[460px] flex flex-col justify-between">
              
              {/* Dynamic Glow background based on selected feature color */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#3b82f6]/5 rounded-full blur-[100px] pointer-events-none transition-all duration-700" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCard}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <div className="flex justify-between items-center mb-8 relative z-10">
                    <div className={`w-14 h-14 rounded-2xl ${PLATFORM_FEATURES[activeCard].bgColor} border ${PLATFORM_FEATURES[activeCard].borderColor} flex items-center justify-center ${PLATFORM_FEATURES[activeCard].color}`}>
                      {React.createElement(PLATFORM_FEATURES[activeCard].icon, { size: 28 })}
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.18em] font-semibold uppercase px-3 py-1 border border-slate-200 bg-slate-50 text-[#64748b] rounded-full">
                      {PLATFORM_FEATURES[activeCard].badge}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-3xl font-display font-bold text-[#0f172a] tracking-tight mb-2">
                      {PLATFORM_FEATURES[activeCard].title}
                    </h3>
                    <p className="font-serif italic text-[#3b82f6] text-lg mb-6">
                      {PLATFORM_FEATURES[activeCard].subtitle}
                    </p>
                    <p className="text-[16.5px] text-[#64748b] leading-relaxed mb-10 max-w-xl">
                      {PLATFORM_FEATURES[activeCard].description}
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      {PLATFORM_FEATURES[activeCard].bullets.map((bullet, i) => (
                        <div key={i} className="flex items-center gap-3 bg-slate-50/80 border border-slate-200/60 px-4 py-3 rounded-xl">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] shrink-0" />
                          <span className="text-[14px] text-[#0f172a] font-medium">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Card Footer */}
              <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between relative z-10">
                <span className="font-mono text-[9px] tracking-[0.14em] text-[#64748b] uppercase">
                  Powered by BrandSync AI Engine
                </span>
                <Link 
                  href="/auth" 
                  className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-[#3b82f6] hover:text-[#2563eb] uppercase tracking-wide transition-colors group"
                >
                  Explore feature <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </div>
          </motion.div>

        </motion.div>

      </div>
          {/* STATS STRIP */}
      <div className="bg-white md:mt-10 border-b border-slate-100 py-4 px-4 flex flex-wrap justify-center gap-6 md:gap-12 text-[11px] md:text-[13px] font-medium text-slate-500">
        <span className="flex items-center gap-1.5"><strong className="text-[#0a1930] font-semibold text-[13px] md:text-[15px]">12K+</strong> Businesses</span>
        <span className="flex items-center gap-1.5"><strong className="text-[#0a1930] font-semibold text-[13px] md:text-[15px]">38M+</strong> Automations</span>
        <span className="flex items-center gap-1.5"><strong className="text-[#0a1930] font-semibold text-[13px] md:text-[15px]">4.9/5</strong> Rating</span>
      </div>
    </section>
  
   </>
  );
}