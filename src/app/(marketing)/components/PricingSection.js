"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
} from "lucide-react";

// ================= RESTORED PRICING TIERS (3 TIERS) =================
const PRICING_TIERS = [
  {
    name: "Monthly Plan",
    price: "₹399",
    period: "/mo",
    description: "Perfect for getting started.",
    features: ["AI-powered Google reviews", "Digital business card & NFC", "AI brand studio", "WhatsApp customer hub"],
    cta: "Start monthly trial",
    highlighted: false,
  },
  {
    name: "Yearly Plan",
    price: "₹3,999",
    period: "/yr",
    description: "Commit to growth and save.",
    features: ["Everything in Monthly", "Save ₹789 annually", "Priority WhatsApp support", "Early access to new AI tools"],
    cta: "Get 14 days free",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For franchises & multiple locations.",
    features: ["Unlimited locations & seats", "Dedicated success manager", "White-label options", "Custom integrations"],
    cta: "Talk to sales",
    highlighted: false,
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

// ================= PREMIUM LIGHT THEME PRICING CARD =================
function PricingCard({ tier }) {
  return (
    <motion.div
      variants={itemVariants}
      className={`rounded-2xl sm:rounded-[32px] p-6 sm:p-8 flex flex-col justify-between h-full relative transition-all duration-300 ${
        tier.highlighted 
          ? "bg-white border-2 border-[#3b82f6]/30 shadow-[0_20px_60px_-15px_rgba(59,130,246,0.15)] lg:scale-[1.03] z-10" 
          : "bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:bg-white hover:border-slate-300"
      }`}
    >
      {tier.highlighted && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#3b82f6] text-[#ffffff] font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] shadow-[0_4px_12px_rgba(59,130,246,0.3)] whitespace-nowrap">
          Most Popular
        </span>
      )}
      
      <div>
        <h3 className="font-display text-[18px] sm:text-[20px] md:text-2xl font-bold tracking-tight text-[#0f172a] mb-1.5">
          {tier.name}
        </h3>
        <p className="text-[13px] sm:text-[14px] md:text-[15px] mb-6 sm:mb-8 text-[#64748b] leading-relaxed">
          {tier.description}
        </p>
        
        <div className="flex items-baseline gap-1 mb-6 sm:mb-8">
          <span className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0f172a]">
            {tier.price}
          </span>
          {tier.period && (
            <span className="text-[14px] sm:text-[15px] md:text-[16.5px] font-medium text-[#64748b]">
              {tier.period}
            </span>
          )}
        </div>
        
        <ul className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
          {tier.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-[13px] sm:text-[14.5px] md:text-[15.5px] text-[#0f172a] font-medium">
              <Check size={18} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#3b82f6]" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <Link
        href="/auth"
        className={`h-12 sm:h-14 w-full rounded-xl text-[14px] sm:text-[15px] font-semibold flex items-center justify-center gap-2 transition-all duration-200 group relative overflow-hidden ${
          tier.highlighted 
            ? "bg-[#3b82f6] text-[#ffffff] hover:bg-blue-600 shadow-sm shadow-[#3b82f6]/20" 
            : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
        }`}
      >
        {/* Sweep Hover Effect for Primary Button */}
        {tier.highlighted && (
          <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
            <div className="relative h-full w-8 bg-white/20" />
          </div>
        )}
        
        <span className="relative z-10">{tier.cta}</span>
        
        {tier.highlighted && (
          <ArrowRight size={16} className="relative z-10 transition-transform group-hover:translate-x-1" />
        )}
      </Link>
    </motion.div>
  );
}

// ================= PAGE =================
export default function PricingSection() {
  return (
    <section id="pricing" className="relative bg-[#f8fafc] py-16 md:py-24 scroll-mt-24 overflow-hidden border-b border-black/5 selection:bg-[#3b82f6]/20 selection:text-[#0f172a]">
      
      {/* Ambient Background Glow */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.06), transparent 60%)" }} 
        aria-hidden="true" 
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-12">
        
        {/* Section Header */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-2xl mx-auto text-center mb-12 md:mb-16"
        >
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3.5 py-1.5 font-mono text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3b82f6]"></span>
              </span>
              Pricing
            </span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="mt-6 font-display text-4xl sm:text-5xl font-bold leading-[1.08] tracking-tight text-[#0f172a] mb-4"
          >
            Simple pricing that <br className="hidden sm:block" />
            <span className="font-serif font-normal italic text-[#3b82f6]">scales with you.</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-[14px] sm:text-[15px] md:text-[16.5px] leading-relaxed text-[#64748b] max-w-md mx-auto"
          >
            Start free. Upgrade when your business is ready to grow faster. No hidden fees, ever.
          </motion.p>
        </motion.div>

        {/* Mobile Horizontal Scroll / Desktop 3-Column Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="w-full overflow-x-auto pb-8 pt-4 no-scrollbar lg:overflow-visible -mx-4 px-4 lg:mx-0 lg:px-0"
        >
          <div className="flex lg:grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch w-max lg:w-auto px-1">
            {PRICING_TIERS.map((tier) => (
              <div key={tier.name} className="w-[300px] sm:w-[340px] lg:w-auto shrink-0 flex flex-col">
                <PricingCard tier={tier} />
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}