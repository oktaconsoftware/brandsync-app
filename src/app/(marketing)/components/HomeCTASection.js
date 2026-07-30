"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
} from "lucide-react";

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

export default function HomeCTASection() {
  return (
    <section className="relative overflow-hidden bg-[#f8fafc] py-20 md:py-32 w-full border-t border-b border-black/5 my-0 selection:bg-[#3b82f6]/20 selection:text-[#0f172a]">
      
      {/* ================= AMBIENT BACKGROUND EFFECTS ================= */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_60%,transparent_100%)]" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full blur-[140px] pointer-events-none" 
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.06), transparent 60%)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-6 text-center">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center"
        >
          
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3.5 py-1.5 font-mono text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6] mb-6 md:mb-8">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3b82f6]"></span>
              </span>
              Get Started Today
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2 
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.08] tracking-tight text-[#0f172a] mb-6"
          >
            Ready to grow your <br className="hidden sm:block" />
            <span className="font-serif font-normal italic text-[#3b82f6]">local business faster?</span>
          </motion.h2>

          {/* Subheading */}
          <motion.p 
            variants={itemVariants}
            className="text-[14px] sm:text-[15px] md:text-[16.5px] leading-relaxed text-[#64748b] mb-10 max-w-xl mx-auto"
          >
            Join forward-thinking businesses using BrandSync by Oktacon Softwares to automate reviews, design creatives, and scale smarter.
          </motion.p>

          {/* CTA Button */}
          <motion.div variants={itemVariants} className="w-full sm:w-auto">
            <Link
              href="/auth"
              className="group relative inline-flex w-full sm:w-auto items-center justify-center overflow-hidden rounded-xl bg-[#3b82f6] px-8 py-4 text-[14.5px] font-semibold text-[#ffffff] transition-all hover:bg-blue-600 shadow-sm shadow-[#3b82f6]/20"
            >
              {/* Sweep effect */}
              <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                <div className="relative h-full w-8 bg-white/20" />
              </div>
              Start your free trial 
              <ArrowRight size={18} className="ml-2 relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Micro Social Proof / Guarantees */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 font-mono text-[9px] md:text-[10px] tracking-[0.2em] text-[#64748b] mt-8 md:mt-10"
          >
            <span className="flex items-center gap-1.5 uppercase font-semibold">
              <Check size={14} className="text-[#3b82f6]" strokeWidth={2.5} /> 
              No credit card required
            </span>
            <span className="hidden sm:block h-1 w-1 rounded-full bg-slate-300" />
            <span className="flex items-center gap-1.5 uppercase font-semibold">
              <Check size={14} className="text-[#3b82f6]" strokeWidth={2.5} /> 
              14-day full access
            </span>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}