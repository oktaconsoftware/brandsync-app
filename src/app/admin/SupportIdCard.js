"use client";

import { formatSupportId } from "@/lib/idFormat";
import { MessageSquare, Phone, Mail, ShieldCheck, CheckCircle2, Lock, Cpu, CreditCard } from "lucide-react";

// ==========================================
// 1. GENERAL SUPPORT CARD (Warm Soft Orange - Colors Preserved)
// ==========================================
function GeneralSupportCard({ name, email, mobileNo, formattedId, cardRef }) {
  return (
    <div
      ref={cardRef}
      id="downloadable-support-card"
      className="w-[285px] h-[430px] rounded-none border border-orange-200 shadow-2xl flex flex-col justify-between p-5 relative overflow-hidden select-none font-sans bg-gradient-to-b from-[#FFFDF9] via-[#FFF6EE] to-[#FFEFE4] text-slate-900"
    >
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

      {/* Lanyard Slot Hole Mock */}
      <div className="relative z-10 w-12 h-1.5 rounded-full bg-slate-900/10 border border-slate-900/15 mx-auto shadow-inner shrink-0" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-orange-200/80 pb-3 mt-2 shrink-0">
        <img
          src="/idlogo.png"
          alt="BrandSync"
          className="h-7 w-auto object-contain"
        />
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-100/90 text-orange-950 border border-orange-200 text-[8px] font-semibold uppercase tracking-wider">
          <ShieldCheck size={10} className="text-orange-600 shrink-0" />
          <span>OFFICIAL PASS</span>
        </div>
      </div>

      {/* Member Details: BIG Name & HIGHLIGHTED Role (Semibold & No Profile Pic) */}
      <div className="relative z-10 my-auto py-2 flex flex-col items-center text-center space-y-3">
        <div className="w-full">
          <h3 className="text-[22px] font-semibold text-slate-900 leading-[1.25] tracking-tight capitalize break-words line-clamp-2 px-1">
            {name || "Support Representative"}
          </h3>
          <div className="mt-2.5 inline-flex items-center justify-center">
            <span className="text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1 rounded-md bg-orange-600 text-white border border-orange-700 shadow-xs">
              General Support
            </span>
          </div>
        </div>
      </div>

      {/* ID Container & Contact Details (Semibold) */}
      <div className="relative z-10 shrink-0 space-y-2.5">
        <div className="bg-white/95 border border-orange-200 rounded-xl p-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-orange-100 pb-1.5 mb-1.5">
            <span className="text-[8.5px] font-semibold uppercase tracking-wider text-orange-700/80">
              EMPLOYEE ID
            </span>
            <span className="text-[14px] font-mono font-semibold text-slate-900 tracking-wider">
              {formattedId}
            </span>
          </div>

          <div className="space-y-1">
            {mobileNo && (
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-slate-800 font-semibold">
                <Phone size={10} className="text-orange-600 shrink-0" />
                <span>+91 {mobileNo}</span>
              </div>
            )}
            {email && (
              <div className="flex items-center gap-1.5 text-[10px] text-slate-600 font-semibold truncate">
                <Mail size={10} className="text-slate-400 shrink-0" />
                <span className="truncate">{email}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-orange-200/80 pt-2 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-0.5 opacity-40">
            <div className="w-0.5 h-3 bg-slate-900" />
            <div className="w-1 h-3 bg-slate-900" />
            <div className="w-0.5 h-3 bg-slate-900" />
            <div className="w-1.5 h-3 bg-slate-900" />
            <div className="w-0.5 h-3 bg-slate-900" />
            <div className="w-1 h-3 bg-slate-900" />
          </div>

          <div className="text-right">
            <span className="block text-[8px] font-semibold uppercase tracking-widest text-orange-900 flex items-center gap-0.5 justify-end">
              <CheckCircle2 size={9} className="text-orange-600" /> VERIFIED PASS
            </span>
            <span className="block text-[7px] font-semibold text-slate-400 uppercase tracking-wider">
              BRANDSYNC TECHNOLOGIES
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. SOFTWARE SUPPORT CARD (Dark Navy - Colors Preserved)
// ==========================================
function SoftwareSupportCard({ name, email, mobileNo, formattedId, cardRef }) {
  return (
    <div
      ref={cardRef}
      id="downloadable-support-card"
      className="w-[285px] h-[430px] rounded-none border border-blue-900/60 shadow-2xl flex flex-col justify-between p-5 relative overflow-hidden select-none font-sans bg-[#0B0F19] text-white"
    >
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none" />

      {/* Lanyard Slot Hole Mock */}
      <div className="relative z-10 w-12 h-1.5 rounded-full bg-white/10 border border-white/15 mx-auto shadow-inner shrink-0" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-3 mt-2 shrink-0">
        <img
          src="/blackbglog.png"
          alt="BrandSync"
          className="h-7 w-auto object-contain"
        />
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-950/80 border border-sky-800/60 text-sky-300 text-[8px] font-semibold uppercase tracking-wider">
          <ShieldCheck size={10} className="text-sky-400 shrink-0" />
          <span>OFFICIAL PASS</span>
        </div>
      </div>

      {/* Member Details: BIG Name & HIGHLIGHTED Role (Semibold & No Profile Pic) */}
      <div className="relative z-10 my-auto py-2 flex flex-col items-center text-center space-y-3">
        <div className="w-full">
          <h3 className="text-[22px] font-semibold text-white leading-[1.25] tracking-tight capitalize break-words line-clamp-2 px-1">
            {name || "Software Engineer"}
          </h3>
          <div className="mt-2.5 inline-flex items-center justify-center">
            <span className="text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1 rounded-md bg-sky-500 text-slate-950 border border-sky-400 shadow-xs">
              Software Support
            </span>
          </div>
        </div>
      </div>

      {/* ID Container & Contact Details (Semibold) */}
      <div className="relative z-10 shrink-0 space-y-2.5">
        <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-1.5">
            <span className="text-[8.5px] font-semibold uppercase tracking-wider text-sky-400/80">
              EMPLOYEE ID
            </span>
            <span className="text-[14px] font-mono font-semibold text-sky-400 tracking-wider">
              {formattedId}
            </span>
          </div>

          <div className="space-y-1">
            {mobileNo && (
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-slate-200 font-semibold">
                <Phone size={10} className="text-sky-400 shrink-0" />
                <span>+91 {mobileNo}</span>
              </div>
            )}
            {email && (
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-semibold truncate">
                <Mail size={10} className="text-slate-500 shrink-0" />
                <span className="truncate">{email}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-800/80 pt-2 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-0.5 opacity-40">
            <div className="w-0.5 h-3 bg-white" />
            <div className="w-1 h-3 bg-white" />
            <div className="w-0.5 h-3 bg-white" />
            <div className="w-1.5 h-3 bg-white" />
            <div className="w-0.5 h-3 bg-white" />
            <div className="w-1 h-3 bg-white" />
          </div>

          <div className="text-right">
            <span className="block text-[8px] font-semibold uppercase tracking-widest text-sky-400 flex items-center gap-0.5 justify-end">
              <CheckCircle2 size={9} className="text-sky-400" /> VERIFIED PASS
            </span>
            <span className="block text-[7px] font-semibold text-slate-500 uppercase tracking-wider">
              BRANDSYNC TECHNOLOGIES
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. TECHNICAL SUPPORT CARD (Dark Graphite - Colors Preserved)
// ==========================================
function TechnicalSupportCard({ name, email, mobileNo, formattedId, cardRef }) {
  return (
    <div
      ref={cardRef}
      id="downloadable-support-card"
      className="w-[285px] h-[430px] rounded-none border border-[#262D35] shadow-2xl flex flex-col justify-between p-5 relative overflow-hidden select-none font-sans bg-[#101318] text-white"
    >
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Lanyard Slot Hole Mock */}
      <div className="relative z-10 w-12 h-1.5 rounded-full bg-white/10 border border-white/15 mx-auto shadow-inner shrink-0" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#262D35] pb-3 mt-2 shrink-0">
        <img
          src="/blackbglog.png"
          alt="BrandSync"
          className="h-7 w-auto object-contain"
        />
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#171C22] border border-[#262D35] text-[#AAB4C0] text-[8px] font-semibold uppercase tracking-wider">
          <ShieldCheck size={10} className="text-slate-300 shrink-0" />
          <span>OFFICIAL PASS</span>
        </div>
      </div>

      {/* Member Details: BIG Name & HIGHLIGHTED Role (Semibold & No Profile Pic) */}
      <div className="relative z-10 my-auto py-2 flex flex-col items-center text-center space-y-3">
        <div className="w-full">
          <h3 className="text-[22px] font-semibold text-white leading-[1.25] tracking-tight capitalize break-words line-clamp-2 px-1">
            {name || "Technical Specialist"}
          </h3>
          <div className="mt-2.5 inline-flex items-center justify-center">
            <span className="text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1 rounded-md bg-slate-200 text-slate-950 border border-slate-300 shadow-xs">
              Technical Support
            </span>
          </div>
        </div>
      </div>

      {/* ID Container & Contact Details (Semibold) */}
      <div className="relative z-10 shrink-0 space-y-2.5">
        <div className="bg-[#171C22] border border-[#262D35] rounded-xl p-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-[#262D35] pb-1.5 mb-1.5">
            <span className="text-[8.5px] font-semibold uppercase tracking-wider text-[#8B95A5]">
              EMPLOYEE ID
            </span>
            <span className="text-[14px] font-mono font-semibold text-white tracking-wider">
              {formattedId}
            </span>
          </div>

          <div className="space-y-1">
            {mobileNo && (
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-slate-200 font-semibold">
                <Phone size={10} className="text-slate-400 shrink-0" />
                <span>+91 {mobileNo}</span>
              </div>
            )}
            {email && (
              <div className="flex items-center gap-1.5 text-[10px] text-[#AAB4C0] font-semibold truncate">
                <Mail size={10} className="text-slate-500 shrink-0" />
                <span className="truncate">{email}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#262D35] pt-2 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-0.5 opacity-40">
            <div className="w-0.5 h-3 bg-white" />
            <div className="w-1 h-3 bg-white" />
            <div className="w-0.5 h-3 bg-white" />
            <div className="w-1.5 h-3 bg-white" />
            <div className="w-0.5 h-3 bg-white" />
            <div className="w-1 h-3 bg-white" />
          </div>

          <div className="text-right">
            <span className="block text-[8px] font-semibold uppercase tracking-widest text-white flex items-center gap-0.5 justify-end">
              <CheckCircle2 size={9} className="text-emerald-400" /> VERIFIED PASS
            </span>
            <span className="block text-[7px] font-semibold text-[#8B95A5] uppercase tracking-wider">
              BRANDSYNC TECHNOLOGIES
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. FINANCE SUPPORT CARD (Platinum Silver - Colors Preserved)
// ==========================================
function FinanceSupportCard({ name, email, mobileNo, formattedId, cardRef }) {
  return (
    <div
      ref={cardRef}
      id="downloadable-support-card"
      className="w-[285px] h-[430px] rounded-none border border-slate-300 shadow-2xl flex flex-col justify-between p-5 relative overflow-hidden select-none font-sans bg-gradient-to-b from-[#FFFFFF] via-[#F3F6FA] to-[#E2E8F0] text-slate-900"
    >
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

      {/* Lanyard Slot Hole Mock */}
      <div className="relative z-10 w-12 h-1.5 rounded-full bg-slate-900/10 border border-slate-900/15 mx-auto shadow-inner shrink-0" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-slate-250 pb-3 mt-2 shrink-0">
        <img
          src="/idlogo.png"
          alt="BrandSync"
          className="h-7 w-auto object-contain"
        />
        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-[8px] font-semibold uppercase tracking-wider">
          <ShieldCheck size={10} className="text-slate-300 shrink-0" />
          <span>OFFICIAL PASS</span>
        </div>
      </div>

      {/* Member Details: BIG Name & HIGHLIGHTED Role (Semibold & No Profile Pic) */}
      <div className="relative z-10 my-auto py-2 flex flex-col items-center text-center space-y-3">
        <div className="w-full">
          <h3 className="text-[22px] font-semibold text-slate-900 leading-[1.25] tracking-tight capitalize break-words line-clamp-2 px-1">
            {name || "Finance Executive"}
          </h3>
          <div className="mt-2.5 inline-flex items-center justify-center">
            <span className="text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1 rounded-md bg-slate-900 text-white border border-slate-800 shadow-xs">
              Finance Support
            </span>
          </div>
        </div>
      </div>

      {/* ID Container & Contact Details (Semibold) */}
      <div className="relative z-10 shrink-0 space-y-2.5">
        <div className="bg-white/95 border border-slate-250 rounded-xl p-3 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-1.5">
            <span className="text-[8.5px] font-semibold uppercase tracking-wider text-slate-500">
              EMPLOYEE ID
            </span>
            <span className="text-[14px] font-mono font-semibold text-slate-900 tracking-wider">
              {formattedId}
            </span>
          </div>

          <div className="space-y-1">
            {mobileNo && (
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-slate-800 font-semibold">
                <Phone size={10} className="text-slate-600 shrink-0" />
                <span>+91 {mobileNo}</span>
              </div>
            )}
            {email && (
              <div className="flex items-center gap-1.5 text-[10px] text-slate-600 font-semibold truncate">
                <Mail size={10} className="text-slate-400 shrink-0" />
                <span className="truncate">{email}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-250 pt-2 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-0.5 opacity-40">
            <div className="w-0.5 h-3 bg-slate-900" />
            <div className="w-1 h-3 bg-slate-900" />
            <div className="w-0.5 h-3 bg-slate-900" />
            <div className="w-1.5 h-3 bg-slate-900" />
            <div className="w-0.5 h-3 bg-slate-900" />
            <div className="w-1 h-3 bg-slate-900" />
          </div>

          <div className="text-right">
            <span className="block text-[8px] font-semibold uppercase tracking-widest text-slate-900 flex items-center gap-0.5 justify-end">
              <CheckCircle2 size={9} className="text-slate-900" /> VERIFIED PASS
            </span>
            <span className="block text-[7px] font-semibold text-slate-400 uppercase tracking-wider">
              BRANDSYNC TECHNOLOGIES
            </span>
          </div>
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
  email,
  mobileNo,
  designation,
  id,
  cardRef,
  allSupport = [],
}) {
  const cleanDesignation = (designation || "").toLowerCase().trim();
  const cleanPhone = mobileNo ? mobileNo.replace(/\D/g, "").slice(-10) : "";

  // Compute sequential formatted ID (BS-GEN-0001, BS-TEC-0001, BS-SFT-0001, BS-FIN-0001)
  const formattedId = formatSupportId(
    { id, designation, formattedId: id },
    allSupport
  );

  // 1. Software Support
  if (cleanDesignation.includes("software")) {
    return (
      <SoftwareSupportCard
        name={name}
        email={email}
        mobileNo={cleanPhone}
        formattedId={formattedId}
        cardRef={cardRef}
      />
    );
  }

  // 2. Technical Support
  if (cleanDesignation.includes("technical")) {
    return (
      <TechnicalSupportCard
        name={name}
        email={email}
        mobileNo={cleanPhone}
        formattedId={formattedId}
        cardRef={cardRef}
      />
    );
  }

  // 3. Finance Support
  if (cleanDesignation.includes("finance")) {
    return (
      <FinanceSupportCard
        name={name}
        email={email}
        mobileNo={cleanPhone}
        formattedId={formattedId}
        cardRef={cardRef}
      />
    );
  }

  // 4. General Support (Default)
  return (
    <GeneralSupportCard
      name={name}
      email={email}
      mobileNo={cleanPhone}
      formattedId={formattedId}
      cardRef={cardRef}
    />
  );
}
