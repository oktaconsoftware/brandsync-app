"use client";

import { formatMarketerId } from "@/lib/idFormat";
import { CheckCircle2, ShieldCheck, Mail, Phone } from "lucide-react";

export default function MemberIdCard({
  name,
  email,
  phone,
  role,
  memberId,
  profitSharingPercentage,
  cardRef,
  allMarketers = [],
}) {
  const isDirector = role === "marketing" || role === "mdirector" || role === "director";
  const isManager = role === "m_manager" || role === "manager";

  let roleBadgeText = "Marketing Executive";

  if (isDirector) {
    roleBadgeText = "Marketing Director";
  } else if (isManager) {
    roleBadgeText = "Marketing Manager";
  }

  // Format ID sequentially: BS-DIR-0001, BS-MM-0001, BS-EXE-0001
  const formattedId = formatMarketerId(
    { id: memberId, memberId, role, formattedId: memberId },
    allMarketers
  );

  // Role Color Identity (Colors Preserved Exactly):
  // Director: Light Red spectrum
  // Manager: Light Amber/Yellow spectrum
  // Executive: Light Sky/Blue spectrum
  const theme = isDirector
    ? {
        cardBg: "bg-gradient-to-b from-[#FFF5F5] via-[#FED7D7]/60 to-[#FEB2B2]/30",
        cardBorder: "border-red-200/90",
        badgeBg: "bg-red-700 text-white border-red-800 shadow-xs font-semibold",
        idContainerBg: "bg-white/95 border-red-200/80 shadow-xs",
        idLabel: "text-red-700/80 font-semibold",
        accentText: "text-red-900 font-semibold",
        topPill: "bg-red-100/90 text-red-950 border-red-200 font-semibold",
      }
    : isManager
    ? {
        cardBg: "bg-gradient-to-b from-[#FFFDF0] via-[#FEF08A]/50 to-[#FDE047]/25",
        cardBorder: "border-amber-200/90",
        badgeBg: "bg-amber-500 text-slate-950 border-amber-600 shadow-xs font-semibold",
        idContainerBg: "bg-white/95 border-amber-200/80 shadow-xs",
        idLabel: "text-amber-800/80 font-semibold",
        accentText: "text-amber-950 font-semibold",
        topPill: "bg-amber-100/90 text-amber-950 border-amber-200 font-semibold",
      }
    : {
        cardBg: "bg-gradient-to-b from-[#F0F9FF] via-[#BAE6FD]/50 to-[#7DD3FC]/25",
        cardBorder: "border-sky-200/90",
        badgeBg: "bg-blue-600 text-white border-blue-700 shadow-xs font-semibold",
        idContainerBg: "bg-white/95 border-sky-200/80 shadow-xs",
        idLabel: "text-blue-700/80 font-semibold",
        accentText: "text-blue-950 font-semibold",
        topPill: "bg-sky-100/90 text-sky-950 border-sky-200 font-semibold",
      };

  return (
    <div
      ref={cardRef}
      id="downloadable-id-card"
      className={`w-[285px] h-[430px] rounded-none border shadow-2xl flex flex-col justify-between p-5 relative overflow-hidden select-none font-sans text-slate-900 ${theme.cardBg} ${theme.cardBorder}`}
    >
      {/* Subtle Corporate Grid Watermark */}
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />

      {/* Lanyard Slot Hole Mock */}
      <div className="relative z-10 w-12 h-1.5 rounded-full bg-slate-900/10 border border-slate-900/15 mx-auto shadow-inner shrink-0" />

      {/* Top Header: Brand Logo & Verified Security Pill */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-slate-900/10 pb-3 mt-2 shrink-0">
        <div className="h-7 max-w-[130px] flex items-center">
          <img
            src="/idlogo.png"
            alt="BrandSync"
            className="h-full w-auto object-contain"
          />
        </div>

        <div
          className={`text-[8px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-2xs whitespace-nowrap flex items-center gap-1 ${theme.topPill}`}
        >
          <ShieldCheck size={10} className="shrink-0" />
          <span>OFFICIAL PASS</span>
        </div>
      </div>

      {/* Member Details: Prominent BIG Name & HIGHLIGHTED Role (Semibold & No Profile Pic) */}
      <div className="relative z-10 my-auto py-2 flex flex-col items-center text-center space-y-3">
        <div className="w-full">
          {/* BIG Member Name (Semibold, Bigger than Role) */}
          <h3 className="text-[22px] font-semibold text-slate-900 leading-[1.25] tracking-tight capitalize break-words line-clamp-2 px-1">
            {name || "Member Name"}
          </h3>

          {/* HIGHLIGHTED Role Badge (Semibold) */}
          <div className="mt-2.5 inline-flex items-center justify-center">
            <span
              className={`text-[11px] font-semibold uppercase tracking-wider px-3.5 py-1 rounded-md border ${theme.badgeBg}`}
            >
              {roleBadgeText}
            </span>
          </div>
        </div>
      </div>

      {/* Card Body: ID Container & Contact Details (Semibold Text) */}
      <div className="relative z-10 shrink-0 space-y-2.5">
        <div className={`rounded-xl p-3 border ${theme.idContainerBg}`}>
          <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-1.5">
            <span className={`text-[8.5px] font-semibold uppercase tracking-wider ${theme.idLabel}`}>
              EMPLOYEE ID
            </span>
            <span className="text-[14px] font-mono font-semibold text-slate-900 tracking-wider">
              {formattedId}
            </span>
          </div>

          <div className="space-y-1">
            {phone && (
              <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-slate-800 font-semibold">
                <Phone size={10} className="text-slate-500 shrink-0" />
                <span>+91 {phone}</span>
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

        {/* Card Footer */}
        <div className="border-t border-slate-900/10 pt-2 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-0.5 opacity-40">
            <div className="w-0.5 h-3 bg-slate-900" />
            <div className="w-1 h-3 bg-slate-900" />
            <div className="w-0.5 h-3 bg-slate-900" />
            <div className="w-1.5 h-3 bg-slate-900" />
            <div className="w-0.5 h-3 bg-slate-900" />
            <div className="w-1 h-3 bg-slate-900" />
          </div>

          <div className="text-right">
            <span className="block text-[8px] font-semibold uppercase tracking-widest text-slate-800 flex items-center gap-0.5 justify-end">
              <CheckCircle2 size={9} className="text-emerald-600" /> VERIFIED PASS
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