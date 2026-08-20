"use client";

import {
  MessageSquare,
  Phone,
  Code2,
  Terminal,
  Server,
  Cpu,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  Lock,
} from "lucide-react";

// ==========================================
// 1. GENERAL SUPPORT CARD (Human & Conversation)
// ==========================================
function GeneralSupportCard({ name, mobileNo, formattedId, cardRef }) {
  return (
    <div
      ref={cardRef}
      id="downloadable-support-card"
      className="w-[285px] h-[430px] rounded-[28px] border border-orange-200 shadow-2xl flex flex-col justify-between p-5 relative overflow-hidden select-none font-sans bg-gradient-to-b from-[#FFFDF9] via-[#FFF6EE] to-[#FFEFE4] text-slate-900"
    >
      {/* Background Dots Pattern */}
      <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

      {/* Top Header: Centered BrandSync Logo & Tagline */}
      <div className="relative z-10 flex flex-col items-center text-center pt-1 shrink-0">
        <img
          src="/idlogo.png"
          alt="BrandSync"
          className="h-7 w-auto object-contain"
        />
        <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-orange-100/90 text-orange-900 border border-orange-200 text-[8.5px] font-bold uppercase tracking-wider">
          <MessageSquare size={10} className="text-orange-600 shrink-0" />
          <span>General Support</span>
        </div>
      </div>

      {/* Middle: Abstract Conversational Shape Layer */}
      <div className="relative z-10 my-auto py-2 flex flex-col items-center">
        {/* Layered Speech Bubbles Graphic */}
        <div className="relative w-40 h-24 mb-3 flex items-center justify-center">
          {/* Back Bubble */}
          <div className="absolute left-3 top-1 w-28 h-16 rounded-[22px] rounded-bl-sm bg-gradient-to-br from-orange-400 to-amber-500 opacity-90 shadow-md transform -rotate-6" />
          {/* Front Bubble */}
          <div className="absolute right-3 bottom-0 w-28 h-16 rounded-[22px] rounded-br-sm bg-white border border-orange-200 shadow-lg p-2.5 flex flex-col justify-center transform rotate-3">
            <div className="w-14 h-1.5 rounded-full bg-orange-400/80 mb-1.5" />
            <div className="w-20 h-1.5 rounded-full bg-orange-200" />
          </div>
          {/* Heart/Smile indicator */}
          <div className="absolute z-20 w-7 h-7 rounded-full bg-orange-600 text-white flex items-center justify-center shadow-md -bottom-1 left-7">
            <CheckCircle2 size={15} />
          </div>
        </div>

        {/* Employee Name & Title */}
        <h3 className="text-[17px] font-bold text-slate-900 text-center tracking-tight capitalize break-words line-clamp-2 max-w-[230px] leading-snug">
          {name || "Support Representative"}
        </h3>
        <p className="text-[11.5px] font-semibold text-orange-700 mt-0.5 text-center">
          Customer Assistance & Care
        </p>
      </div>

      {/* Lower Section: Contact & ID */}
      <div className="relative z-10 pt-2 shrink-0 space-y-2">
        <div className="bg-white/80 backdrop-blur-xs border border-orange-100 rounded-xl p-2.5 flex items-center justify-between shadow-2xs">
          <div>
            <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-bold">
              Employee ID
            </span>
            <span className="text-[11px] font-mono font-bold text-slate-900">
              {formattedId}
            </span>
          </div>
          {mobileNo && (
            <div className="text-right">
              <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-bold">
                Direct Line
              </span>
              <span className="text-[10px] font-mono font-semibold text-slate-800 flex items-center gap-1 justify-end">
                <Phone size={10} className="text-orange-600" /> +91 {mobileNo}
              </span>
            </div>
          )}
        </div>

        {/* Card Footer */}
        <div className="border-t border-orange-200/60 pt-2 flex items-center justify-between text-[8px] uppercase tracking-widest text-slate-400 font-bold">
          <span>Human-First Support</span>
          <span className="text-orange-600">Verified Pass</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. SOFTWARE SUPPORT CARD (Dark Mode / Digital Code)
// ==========================================
function SoftwareSupportCard({ name, mobileNo, formattedId, cardRef }) {
  return (
    <div
      ref={cardRef}
      id="downloadable-support-card"
      className="w-[285px] h-[430px] rounded-[28px] border border-blue-900/60 shadow-2xl flex flex-col justify-between p-5 relative overflow-hidden select-none font-sans bg-[#0B0F19] text-white"
    >
      {/* Background Code Grid Accent */}
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none" />

      {/* Decorative Cyan Circuit Trace */}
      <div className="absolute -right-10 top-12 w-44 h-44 rounded-full border border-sky-500/20 pointer-events-none" />
      <div className="absolute -right-6 top-16 w-36 h-36 rounded-full border border-sky-500/30 border-dashed pointer-events-none" />

      {/* Top Header: Asymmetric Dark Layout */}
      <div className="relative z-10 flex items-center justify-between border-b border-slate-800/80 pb-3 shrink-0">
        <div className="h-7 max-w-[130px] flex items-center bg-white/90 px-2 py-1 rounded-lg">
          <img
            src="/idlogo.png"
            alt="BrandSync"
            className="h-full w-auto object-contain"
          />
        </div>
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-sky-950/80 border border-sky-800/60 text-sky-300 font-mono text-[8.5px] font-bold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>DEV // OPS</span>
        </div>
      </div>

      {/* Middle: Software Title, Code Brackets & Employee Info */}
      <div className="relative z-10 my-auto py-2">
        {/* Large Stacked Typography */}
        <div className="flex items-baseline justify-between mb-2">
          <div>
            <p className="text-[10px] font-mono text-sky-400 tracking-wider uppercase font-semibold">
              // Core Engine
            </p>
            <h2 className="text-[20px] font-black tracking-tight text-white leading-none mt-0.5">
              SOFTWARE <span className="text-sky-400">SUPPORT</span>
            </h2>
          </div>
          <div className="text-slate-500 font-mono text-xs opacity-60">
            &lt;/&gt;
          </div>
        </div>

        {/* Abstract Terminal Box */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 my-2 shadow-inner">
          <div className="flex items-center gap-1.5 mb-2 opacity-50 border-b border-slate-800 pb-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="w-2 h-2 rounded-full bg-amber-500" />
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[7.5px] font-mono text-slate-400 pl-1">
              app.brandsync.io
            </span>
          </div>

          <h3 className="text-[16px] font-bold text-white tracking-tight capitalize break-words line-clamp-1">
            {name || "Software Engineer"}
          </h3>
          <p className="text-[10.5px] font-mono text-sky-400 mt-0.5">
            Full-Stack &amp; Application Specialist
          </p>
        </div>
      </div>

      {/* Lower Section: Monospace ID & Contact */}
      <div className="relative z-10 pt-2 shrink-0 space-y-2">
        <div className="bg-slate-950/90 border border-slate-800/80 rounded-xl p-2.5 flex items-center justify-between">
          <div>
            <span className="block text-[7.5px] font-mono text-slate-500 uppercase tracking-wider">
              MEMBER_ID
            </span>
            <span className="text-[11px] font-mono font-bold text-sky-400">
              {formattedId}
            </span>
          </div>
          {mobileNo && (
            <div className="text-right font-mono">
              <span className="block text-[7.5px] text-slate-500 uppercase tracking-wider">
                PHONE_NODE
              </span>
              <span className="text-[10px] text-slate-300 font-bold">
                +91 {mobileNo}
              </span>
            </div>
          )}
        </div>

        {/* Card Footer */}
        <div className="border-t border-slate-800/80 pt-2 flex items-center justify-between text-[7.5px] font-mono text-slate-500 uppercase tracking-widest">
          <span>SECURE_DIGITAL_PASS</span>
          <span className="text-sky-400">VERIFIED</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. TECHNICAL SUPPORT CARD (Command Center / Dark Graphite & Silver)
// ==========================================
function TechnicalSupportCard({ name, mobileNo, formattedId, cardRef }) {
  return (
    <div
      ref={cardRef}
      id="downloadable-support-card"
      className="w-[285px] h-[430px] rounded-[28px] border border-[#262D35] shadow-2xl flex flex-col justify-between p-5 relative overflow-hidden select-none font-sans bg-[#101318] text-white"
    >
      {/* Subtle Engineering Grid Background */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Top Header: Asymmetric Layout with Clean White BrandSync Logo */}
      <div className="relative z-10 shrink-0">
        <div className="flex items-center justify-between">
          <div className="h-6 max-w-[120px] flex items-center">
            <img
              src="/blackbglog.png"
              alt="BrandSync"
              className="h-full w-auto object-contain brightness-0 invert"
            />
          </div>
          <span className="text-[8px] font-mono text-[#AAB4C0] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-[#171C22] border border-[#262D35]">
            SYS // 04 • OPS
          </span>
        </div>

        {/* Vertically Stacked Large Title */}
        <div className="mt-3.5 pb-2.5 border-b border-[#262D35]">
          <h2 className="text-[19px] font-extrabold tracking-tight leading-none text-white uppercase">
            TECHNICAL
          </h2>
          <h2 className="text-[17px] font-bold tracking-tight leading-none text-[#AAB4C0] uppercase mt-0.5">
            SUPPORT
          </h2>
        </div>
      </div>

      {/* Middle: Infrastructure Command Center Module */}
      <div className="relative z-10 my-auto py-1 space-y-2.5">
        {/* Abstract Infrastructure Dashboard Stack */}
        <div className="bg-[#171C22] border border-[#262D35] rounded-xl p-3 shadow-inner">
          <div className="flex items-center justify-between pb-2 border-b border-[#262D35] text-[7.5px] font-mono text-[#8B95A5] uppercase font-semibold">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>COMMAND STATUS // ONLINE</span>
            </div>
            <span>STABLE</span>
          </div>

          {/* Module Diagnostics Stack */}
          <div className="mt-2 space-y-1.5 text-[8px] font-mono">
            <div className="flex items-center justify-between text-[#AAB4C0]">
              <span>[S-1] CORE INFRA</span>
              <div className="flex gap-0.5">
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
              </div>
            </div>
            <div className="flex items-center justify-between text-[#AAB4C0]">
              <span>[S-2] SYSTEMS &amp; GW</span>
              <div className="flex gap-0.5">
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
                <span className="w-2.5 h-1 rounded-2xs bg-slate-600" />
              </div>
            </div>
            <div className="flex items-center justify-between text-[#AAB4C0]">
              <span>[S-3] NETWORK REL</span>
              <div className="flex gap-0.5">
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
                <span className="w-2.5 h-1 rounded-2xs bg-slate-300" />
              </div>
            </div>
          </div>
        </div>

        {/* Employee Info Header */}
        <div className="px-1">
          <h3 className="text-[17px] font-bold text-white tracking-tight capitalize break-words line-clamp-1 leading-snug">
            {name || "Technical Specialist"}
          </h3>
          <p className="text-[11px] font-medium text-[#AAB4C0]">
            Infrastructure &amp; Systems Engineer
          </p>
        </div>
      </div>

      {/* Lower Section: Rectangular Technical ID & Phone Container */}
      <div className="relative z-10 pt-1 shrink-0 space-y-2">
        <div className="bg-[#171C22] border border-[#262D35] rounded-lg p-2.5 flex items-center justify-between">
          <div>
            <span className="block text-[7.5px] font-mono uppercase tracking-wider text-[#8B95A5] font-semibold">
              EMPLOYEE ID
            </span>
            <span className="text-[11.5px] font-mono font-bold text-white tracking-wider">
              {formattedId}
            </span>
          </div>
          {mobileNo && (
            <div className="text-right font-mono">
              <span className="block text-[7.5px] uppercase tracking-wider text-[#8B95A5] font-semibold">
                DIRECT LINE
              </span>
              <span className="text-[10px] text-[#AAB4C0] font-bold flex items-center justify-end gap-1">
                <Phone size={9} className="text-slate-400" /> +91 {mobileNo}
              </span>
            </div>
          )}
        </div>

        {/* Card Footer */}
        <div className="border-t border-[#262D35] pt-2 flex items-center justify-between text-[7.5px] font-mono text-[#8B95A5] uppercase tracking-widest font-semibold">
          <span>BRANDSYNC SUPPORT SYSTEM</span>
          <span className="text-white font-bold">TECH // VERIFIED</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. FINANCE SUPPORT CARD (Luxury Fintech / Security & Trust)
// ==========================================
function FinanceSupportCard({ name, mobileNo, formattedId, cardRef }) {
  return (
    <div
      ref={cardRef}
      id="downloadable-support-card"
      className="w-[285px] h-[430px] rounded-[28px] border border-emerald-500/30 shadow-2xl flex flex-col justify-between p-5 relative overflow-hidden select-none font-sans bg-gradient-to-b from-[#064E3B] via-[#043D2F] to-[#02281F] text-white"
    >
      {/* Decorative Guilloche Curve Pattern */}
      <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full border-[20px] border-emerald-500/10 pointer-events-none" />
      <div className="absolute -left-16 top-28 w-48 h-48 rounded-full border-[15px] border-amber-500/10 pointer-events-none" />

      {/* Top Header: Centered Luxury Fintech Lockup */}
      <div className="relative z-10 flex flex-col items-center text-center shrink-0 border-b border-emerald-500/20 pb-3">
        <div className="h-7 max-w-[130px] flex items-center bg-white/95 px-2.5 py-1 rounded-lg shadow-sm">
          <img
            src="/idlogo.png"
            alt="BrandSync"
            className="h-full w-auto object-contain"
          />
        </div>
        <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-900/80 text-emerald-200 border border-emerald-500/40 text-[8px] font-bold uppercase tracking-widest">
          <ShieldCheck size={11} className="text-emerald-400" />
          <span>Finance &amp; Accounts</span>
        </div>
      </div>

      {/* Middle: Financial Trust Statement & Employee Profile */}
      <div className="relative z-10 my-auto py-2 text-center">
        {/* Luxury Gold/Emerald Seal Badge */}
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400/20 via-emerald-400/20 to-transparent border border-emerald-400/40 mx-auto mb-2.5 flex items-center justify-center shadow-inner">
          <CreditCard size={20} className="text-emerald-300" />
        </div>

        <h3 className="text-[18px] font-bold text-white tracking-tight capitalize break-words line-clamp-2 max-w-[230px] mx-auto leading-snug">
          {name || "Finance Executive"}
        </h3>
        <p className="text-[11px] font-medium text-emerald-300/90 mt-0.5">
          Billing, Payments &amp; Settlement
        </p>
      </div>

      {/* Lower Section: Secure Financial ID Block */}
      <div className="relative z-10 pt-2 shrink-0 space-y-2">
        <div className="bg-[#021f18]/90 border border-emerald-500/30 rounded-xl p-2.5 flex items-center justify-between shadow-md">
          <div className="text-left">
            <span className="block text-[7.5px] uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1">
              <Lock size={9} /> Verified Pass ID
            </span>
            <span className="text-[11px] font-mono font-bold text-white">
              {formattedId}
            </span>
          </div>
          {mobileNo && (
            <div className="text-right">
              <span className="block text-[7.5px] uppercase tracking-wider text-emerald-400 font-bold">
                Secure Contact
              </span>
              <span className="text-[10px] font-mono font-semibold text-emerald-100">
                +91 {mobileNo}
              </span>
            </div>
          )}
        </div>

        {/* Card Footer */}
        <div className="border-t border-emerald-500/20 pt-2 flex items-center justify-between text-[8px] uppercase tracking-widest text-emerald-400/80 font-semibold">
          <span>BrandSync Treasury</span>
          <span className="text-emerald-300 font-bold">Encrypted Pass</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN COMPONENT DISPATCHER
// ==========================================
export default function SupportIdCard({
  name,
  mobileNo,
  designation,
  id,
  cardRef,
}) {
  const cleanDesignation = (designation || "").toLowerCase().trim();
  const cleanPhone = mobileNo ? mobileNo.replace(/\D/g, "").slice(-10) : "";

  // 1. Software Support
  if (cleanDesignation.includes("software")) {
    const formattedId = id
      ? `BS-SFT-${id.substring(0, 8).toUpperCase()}`
      : "BS-SFT-PREVIEW";
    return (
      <SoftwareSupportCard
        name={name}
        mobileNo={cleanPhone}
        formattedId={formattedId}
        cardRef={cardRef}
      />
    );
  }

  // 2. Technical Support
  if (cleanDesignation.includes("technical")) {
    const formattedId = id
      ? `BS-TEC-${id.substring(0, 8).toUpperCase()}`
      : "BS-TEC-PREVIEW";
    return (
      <TechnicalSupportCard
        name={name}
        mobileNo={cleanPhone}
        formattedId={formattedId}
        cardRef={cardRef}
      />
    );
  }

  // 3. Finance Support
  if (cleanDesignation.includes("finance")) {
    const formattedId = id
      ? `BS-FIN-${id.substring(0, 8).toUpperCase()}`
      : "BS-FIN-PREVIEW";
    return (
      <FinanceSupportCard
        name={name}
        mobileNo={cleanPhone}
        formattedId={formattedId}
        cardRef={cardRef}
      />
    );
  }

  // 4. General Support (Default)
  const formattedId = id
    ? `BS-GEN-${id.substring(0, 8).toUpperCase()}`
    : "BS-GEN-PREVIEW";
  return (
    <GeneralSupportCard
      name={name}
      mobileNo={cleanPhone}
      formattedId={formattedId}
      cardRef={cardRef}
    />
  );
}
