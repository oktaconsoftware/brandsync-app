"use client";

export default function MemberIdCard({
  name,
  email,
  phone,
  role,
  memberId,
  profitSharingPercentage,
  cardRef,
}) {
  const isDirector = role === "marketing" || role === "mdirector";
  const isManager = role === "m_manager";

  let roleCode = "EXE";
  let roleTitle = "Marketing Executive";
  let roleBadge = "Executive";

  if (isDirector) {
    roleCode = "DIR";
    roleTitle = "Marketing Director";
    roleBadge = "Director";
  } else if (isManager) {
    roleCode = "MGR";
    roleTitle = "Marketing Manager";
    roleBadge = "Manager";
  }

  const formattedId = memberId
    ? `BS-${roleCode}-${memberId.substring(0, 8).toUpperCase()}`
    : `BS-${roleCode}-PREVIEW`;

  // Role Themes:
  // Director: Light Red (Pure Red spectrum)
  // Manager: Light Yellow / Amber
  // Executive: Light Blue / Sky
  const theme = isDirector
    ? {
        cardBg: "bg-gradient-to-b from-[#fff6f6] via-[#fecaca]/70 to-[#fca5a5]/35",
        cardBorder: "border-red-300",
        arcBorder: "border-red-600/90",
        badgeBg: "bg-red-100 text-red-950 border-red-300",
        idBg: "bg-red-50/95 text-red-950 border-red-200",
        roleText: "text-red-700",
      }
    : isManager
    ? {
        cardBg: "bg-gradient-to-b from-[#fffdf0] via-[#fef9c3]/40 to-[#fef08a]/30",
        cardBorder: "border-amber-200",
        arcBorder: "border-amber-400/85",
        badgeBg: "bg-amber-100 text-amber-900 border-amber-300/80",
        idBg: "bg-amber-50/90 text-amber-950 border-amber-200",
        roleText: "text-amber-800",
      }
    : {
        cardBg: "bg-gradient-to-b from-[#f0f9ff] via-[#e0f2fe]/60 to-[#bae6fd]/30",
        cardBorder: "border-sky-200",
        arcBorder: "border-blue-500/85",
        badgeBg: "bg-blue-100 text-blue-900 border-blue-300/80",
        idBg: "bg-blue-50/90 text-blue-950 border-blue-200",
        roleText: "text-blue-800",
      };

  return (
    <div
      ref={cardRef}
      id="downloadable-id-card"
      className={`w-[285px] h-[430px] rounded-[28px] border shadow-2xl flex flex-col justify-between p-6 relative overflow-hidden select-none font-sans text-slate-900 ${theme.cardBg} ${theme.cardBorder}`}
    >
      {/* Decorative Brand Arc on the Right */}
      <div
        className={`absolute -right-20 top-24 w-52 h-52 rounded-full border-[22px] ${theme.arcBorder} pointer-events-none opacity-90`}
      />

      {/* Top Header: Brand Logo & Role Badge */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-slate-900/5 pb-3 shrink-0">
        <div className="h-8 max-w-[140px] flex items-center">
          <img
            src="/idlogo.png"
            alt="BrandSync"
            className="h-full w-auto object-contain"
          />
        </div>

        <div
          className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-2xs whitespace-nowrap ${theme.badgeBg}`}
        >
          {roleBadge}
        </div>
      </div>

      {/* Member Details: Multi-line Wrapping Name & Role */}
      <div className="relative z-10 mt-2 pr-6">
        <h3 className="text-[17px] font-bold text-slate-900 leading-[1.25] tracking-tight capitalize break-words line-clamp-2 max-w-[210px]">
          {name || "Member Name"}
        </h3>
        <p className={`text-[12px] font-semibold mt-1 ${theme.roleText}`}>
          {roleTitle}
        </p>
      </div>

      {/* Hero Headline & Member ID */}
      <div className="relative z-10 my-auto py-1">
        <h2 className="text-[23px] font-extrabold text-slate-900 leading-[1.15] tracking-tight max-w-[200px]">
          Brand Growth, Simplified
        </h2>

        <div className="mt-3 space-y-1">
          <div
            className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg w-fit border ${theme.idBg}`}
          >
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-sans font-semibold">
              ID:
            </span>
            {formattedId}
          </div>
          {phone && (
            <p className="text-[10px] text-slate-500 font-mono tracking-tight pl-0.5">
              +91 {phone}
            </p>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="relative z-10 border-t border-slate-900/10 pt-3 flex items-center justify-between shrink-0">
        <span className="text-[10px] font-semibold tracking-wide text-slate-700">
          Official Partner Network
        </span>
        <span className="text-[8px] font-bold uppercase tracking-widest text-slate-400">
          Verified Pass
        </span>
      </div>
    </div>
  );
}