
// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { auth } from "@/auth";
// import QRManagerClient from "./QRManagerClient";
// import { MapPin } from "lucide-react";
// import Link from "next/link";

// export default async function QRManagerPage({ searchParams }) {
//   const session = await auth();
//   if (!session?.user?.id) return null;

//   // Wait for searchParams (Next.js 15 requirement)
//   const resolvedParams = await searchParams;
//   const initialLocationId = resolvedParams?.location || null;

//   const [userBusiness] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.userId, session.user.id))
//     .limit(1);

//   if (!userBusiness) {
//     return <div className="p-8 text-slate-500">Please complete your business setup first.</div>;
//   }

//   const businessLocations = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.businessId, userBusiness.id));

//   if (businessLocations.length === 0) {
//     return (
//       <div className="max-w-4xl mx-auto p-10 text-center bg-white rounded-2xl border border-slate-200 shadow-sm mt-10">
//         <MapPin size={48} className="mx-auto text-slate-300 mb-4" />
//         <h2 className="text-xl font-bold text-slate-900 mb-2">No Locations Found</h2>
//         <p className="text-sm text-slate-500 mb-6">You need to add at least one location before generating QR codes.</p>
//         <Link 
//           href="/dashboard/reviews" 
//           className="px-6 py-3 bg-[#3956BC] text-white font-bold rounded-xl hover:bg-slate-800 transition-colors"
//         >
//           Go to Dashboard to Add Location
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="max-w-6xl mx-auto font-['Poppins',sans-serif] animate-in fade-in duration-500">
//       <QRManagerClient 
//         locations={businessLocations} 
//         initialLocationId={initialLocationId} 
//         businessName={userBusiness.businessName}
//       />
//     </div>
//   );
// }
"use client";

/* ============================================================================
   STANDEE STUDIO — single-file page
   Design a print-ready Google review standee and export the ENTIRE poster
   as a 300dpi PNG (not just the QR).
   ========================================================================== */

import { useState, useEffect, useRef, useCallback, forwardRef } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { toPng } from "html-to-image";
import {
  QrCode, Download, Link as LinkIcon, CheckCircle2, MapPin, Printer, Settings2,
  Type, LayoutTemplate, Palette, Gift, Sparkles, Loader2, FileImage, ChevronLeft,
} from "lucide-react";

/* ═════════════════════════ print sizes & themes ═══════════════════════════ */

const SIZES = {
  tent:    { label: "Table Tent · A6",  w: 420, h: 594 },
  a5:      { label: "Standee · A5",     w: 500, h: 707 },
  a4:      { label: "Poster · A4",      w: 595, h: 842 },
  sticker: { label: "Sticker · Square", w: 500, h: 500 },
};

const THEMES = {
  light:    { label: "Clean White", bg: "#FFFFFF", text: "#0F172A", sub: "#64748B", line: "#E2E8F0", panel: "#F8FAFC", qrFrame: "#FFFFFF" },
  midnight: { label: "Midnight",    bg: "#0F172A", text: "#FFFFFF", sub: "#94A3B8", line: "#334155", panel: "#1E293B", qrFrame: "#FFFFFF" },
  brand:    { label: "Brand Tint",  bg: "#F5F8FF", text: "#0F172A", sub: "#64748B", line: "#DBE4FF", panel: "#FFFFFF", qrFrame: "#FFFFFF" },
};

const GOOGLE_DOTS = ["#4285F4", "#EA4335", "#FBBC04", "#34A853"];

const ACCENTS = [
  { hex: "#3956BC", label: "Brand Blue" },
  { hex: "#4285F4", label: "Google Blue" },
  { hex: "#0F172A", label: "Ink Black" },
  { hex: "#34A853", label: "Google Green" },
  { hex: "#EA4335", label: "Signal Red" },
];

const HEADLINES = [
  "Review us on Google",
  "Loved your visit?",
  "Rate us in 10 seconds",
  "Your review makes our day",
];

/* ═══════════════════════════ the standee artwork ══════════════════════════ */

function StarGlyph({ size, color }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{ display: "block" }}>
      <path d="M12 17.27l5.18 3.13-1.37-5.89L20.36 9.6l-6.02-.52L12 3.5 9.66 9.08 3.64 9.6l4.55 4.91-1.37 5.89L12 17.27z" />
    </svg>
  );
}

/** Exported to PNG exactly as rendered — every colour is inline on purpose. */
const StandeeCanvas = forwardRef(function StandeeCanvas(
  { size, theme, accent, headline, subline, businessName, tagline, qrDataUrl, showSteps, showIncentive, incentiveText, showBadge },
  ref
) {
  const S = SIZES[size] || SIZES.tent;
  const T = THEMES[theme] || THEMES.light;
  const isSquare = size === "sticker";
  const k = S.w / 420;
  const px = (n) => `${Math.round(n * k)}px`;
  const qrBox = Math.round(isSquare ? S.w * 0.46 : S.w * 0.56);

  return (
    <div
      ref={ref}
      style={{
        width: `${S.w}px`, height: `${S.h}px`,
        background: theme === "brand" ? `linear-gradient(160deg, ${T.bg} 0%, #FFFFFF 55%)` : T.bg,
        borderRadius: px(28), overflow: "hidden", position: "relative",
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: isSquare ? "center" : "flex-start",
        padding: `${px(isSquare ? 26 : 34)} ${px(28)}`, boxSizing: "border-box",
        fontFamily: "Manrope, Inter, system-ui, sans-serif",
        border: `1px solid ${T.line}`,
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: px(7),
        background: "linear-gradient(90deg, #4285F4 0%, #EA4335 33%, #FBBC04 66%, #34A853 100%)" }} />

      <div style={{ display: "flex", gap: px(6), marginTop: px(isSquare ? 0 : 10), marginBottom: px(14) }}>
        {GOOGLE_DOTS.map((c) => <div key={c} style={{ width: px(9), height: px(9), borderRadius: "50%", background: c }} />)}
      </div>

      <div style={{ fontSize: px(isSquare ? 26 : 30), lineHeight: 1.15, fontWeight: 800, color: T.text,
        textAlign: "center", letterSpacing: "-0.02em", maxWidth: "94%" }}>
        {headline}
      </div>

      <div style={{ display: "flex", gap: px(4), marginTop: px(12), marginBottom: px(isSquare ? 12 : 10) }}>
        {[0, 1, 2, 3, 4].map((i) => <StarGlyph key={i} size={px(isSquare ? 20 : 24)} color="#FBBC04" />)}
      </div>

      {subline && !isSquare && (
        <div style={{ fontSize: px(13), lineHeight: 1.45, fontWeight: 500, color: T.sub,
          textAlign: "center", maxWidth: "88%", marginBottom: px(16) }}>
          {subline}
        </div>
      )}

      <div style={{ background: T.qrFrame, padding: px(12), borderRadius: px(20), border: `1px solid ${T.line}`,
        boxShadow: theme === "midnight" ? "none" : "0 8px 24px rgba(15,23,42,0.08)",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        {qrDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={qrDataUrl} alt="Review QR code" width={qrBox} height={qrBox}
            style={{ display: "block", width: `${qrBox}px`, height: `${qrBox}px` }} />
        ) : (
          <div style={{ width: `${qrBox}px`, height: `${qrBox}px`, background: "#F1F5F9", borderRadius: px(10) }} />
        )}
      </div>

      <div style={{ marginTop: px(14), background: accent, color: "#FFFFFF", fontSize: px(12), fontWeight: 800,
        letterSpacing: "0.08em", textTransform: "uppercase", padding: `${px(9)} ${px(18)}`,
        borderRadius: px(999), display: "flex", alignItems: "center", gap: px(7) }}>
        <svg width={px(13)} height={px(13)} viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
        </svg>
        {tagline}
      </div>

      {showSteps && !isSquare && (
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", gap: px(6), marginTop: px(18), width: "100%" }}>
          {[{ n: "1", t: "Scan" }, { n: "2", t: "Rate" }, { n: "3", t: "Post" }].map((s, i) => (
            <div key={s.n} style={{ display: "flex", alignItems: "center", gap: px(6) }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: px(4) }}>
                <div style={{ width: px(22), height: px(22), borderRadius: "50%",
                  background: theme === "midnight" ? T.panel : "#EEF2FF", color: accent,
                  fontSize: px(11), fontWeight: 800, display: "flex", alignItems: "center",
                  justifyContent: "center", border: `1px solid ${T.line}` }}>
                  {s.n}
                </div>
                <div style={{ fontSize: px(10), fontWeight: 700, color: T.sub, letterSpacing: "0.04em" }}>{s.t}</div>
              </div>
              {i < 2 && <div style={{ width: px(18), height: "1px", background: T.line, marginBottom: px(14) }} />}
            </div>
          ))}
        </div>
      )}

      {showIncentive && !isSquare && (
        <div style={{ marginTop: px(14), width: "100%",
          background: theme === "midnight" ? T.panel : "#FFFBEB",
          border: `1px dashed ${theme === "midnight" ? T.line : "#FCD34D"}`,
          color: theme === "midnight" ? "#FCD34D" : "#92400E",
          borderRadius: px(12), padding: `${px(9)} ${px(12)}`, fontSize: px(11),
          fontWeight: 700, textAlign: "center", lineHeight: 1.35 }}>
          🎁 {incentiveText}
        </div>
      )}

      <div style={{ marginTop: "auto", width: "100%", textAlign: "center", paddingTop: px(14) }}>
        <div style={{ height: "1px", background: T.line, marginBottom: px(12) }} />
        <div style={{ fontSize: px(isSquare ? 14 : 16), fontWeight: 800, color: T.text,
          letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {businessName}
        </div>
        {showBadge && (
          <div style={{ fontSize: px(9), fontWeight: 700, color: T.sub, letterSpacing: "0.14em", textTransform: "uppercase", marginTop: px(5) }}>
            Verified Google Business
          </div>
        )}
      </div>
    </div>
  );
});

/* ══════════════════════════════ the studio ════════════════════════════════ */

function Toggle({ on, onClick, label }) {
  return (
    <button onClick={onClick} className="flex items-center justify-between w-full py-2 group">
      <span className="text-xs font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">{label}</span>
      <span className={`relative w-9 h-5 rounded-full transition-colors shrink-0 ${on ? "bg-emerald-500" : "bg-slate-200"}`}>
        <span className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all"
          style={{ left: on ? "1.125rem" : "0.125rem" }} />
      </span>
    </button>
  );
}

export default function StandeeStudioPage() {
  const [data, setData] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [selectedLocId, setSelectedLocId] = useState(null);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  // design state
  const [accent, setAccent] = useState("#3956BC");
  const [qrDark, setQrDark] = useState("#0F172A");
  const [theme, setTheme] = useState("light");
  const [size, setSize] = useState("tent");
  const [sourceTag, setSourceTag] = useState("");
  const [customName, setCustomName] = useState("Our Business");
  const [headline, setHeadline] = useState("Review us on Google");
  const [subline, setSubline] = useState("Your feedback helps our small business grow");
  const [tagline, setTagline] = useState("Scan with your camera");
  const [showSteps, setShowSteps] = useState(true);
  const [showBadge, setShowBadge] = useState(true);
  const [showIncentive, setShowIncentive] = useState(false);
  const [incentiveText, setIncentiveText] = useState("Show your review at the counter for 10% off");

  const standeeRef = useRef(null);

  // Load business + locations
  useEffect(() => {
    (async () => {
      const res = await fetch("/api/dashboard", { cache: "no-store" });
      if (res.status === 401) { window.location.href = "/login"; return; }

      // Guard against an HTML 404/500 page being parsed as JSON
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        setLoadError(res.status === 404
          ? "Missing API route — create src/app/api/dashboard/route.js"
          : `Server returned ${res.status} instead of JSON.`);
        return;
      }

      const json = await res.json();
      if (json.error) { setLoadError(json.error); return; }
      setData(json);
      if (json.business) {
        setCustomName(json.business.businessName || "Our Business");
        if (json.business.standTagline) setTagline(json.business.standTagline);
        if (json.business.brandColor) setAccent(json.business.brandColor);
      }
      const params = new URLSearchParams(window.location.search);
      const wanted = params.get("location");
      const first = json.locations?.[0]?.id ?? null;
      setSelectedLocId(json.locations?.some((l) => l.id === wanted) ? wanted : first);
    })();
  }, []);

  const locations = data?.locations || [];
  const activeLocation = locations.find((l) => l.id === selectedLocId) || locations[0];
  const baseUrl = data?.baseUrl || "";

  const gatewayUrl = activeLocation
    ? `${baseUrl}/review/${activeLocation.id}${sourceTag ? `?src=${encodeURIComponent(sourceTag.toLowerCase().replace(/\s+/g, "-"))}` : ""}`
    : "";

  // Generate the QR locally → keeps the PNG export CORS-clean
  useEffect(() => {
    if (!gatewayUrl) return;
    let cancelled = false;
    QRCode.toDataURL(gatewayUrl, { width: 900, margin: 1, errorCorrectionLevel: "H", color: { dark: qrDark, light: "#FFFFFF" } })
      .then((url) => { if (!cancelled) setQrDataUrl(url); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [gatewayUrl, qrDark]);

  const renderPng = useCallback(async () => {
    const node = standeeRef.current;
    if (!node) return null;
    const opts = { pixelRatio: 3, cacheBust: true, backgroundColor: THEMES[theme]?.bg || "#FFFFFF" };
    try { await toPng(node, { ...opts, pixelRatio: 1 }); } catch {}
    try { return await toPng(node, { ...opts, skipFonts: false }); }
    catch { return await toPng(node, { ...opts, skipFonts: true }); }
  }, [theme]);

  const downloadStandee = async () => {
    setIsBusy(true);
    try {
      const url = await renderPng();
      if (!url) return;
      const a = document.createElement("a");
      a.href = url;
      a.download = `${customName.replace(/\s+/g, "_")}_${size}_standee.png`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch { alert("Could not export the standee. Please try again."); }
    finally { setIsBusy(false); }
  };

  const printStandee = async () => {
    setIsBusy(true);
    try {
      const url = await renderPng();
      if (!url) return;
      const w = window.open("", "_blank");
      if (!w) return;
      w.document.write(`<html><head><title>${customName} — Review Standee</title><style>@page{margin:12mm}body{margin:0;display:flex;align-items:center;justify-content:center;height:100vh}img{max-width:100%;max-height:100%}</style></head><body><img src="${url}" onload="window.focus();window.print();"/></body></html>`);
      w.document.close();
    } finally { setIsBusy(false); }
  };

  /* ── loading / empty states ── */
  if (loadError) {
    return (
      <div className="max-w-lg mx-auto mt-10 p-7 bg-white rounded-3xl border border-slate-200 shadow-sm">
        <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-4">
          <Printer size={24} className="text-rose-500" />
        </div>
        <h2 className="text-lg font-extrabold text-slate-900 mb-1.5">Couldn&apos;t load the studio</h2>
        <p className="text-sm text-slate-500 font-medium leading-relaxed">{loadError}</p>
        <Link href="/dashboard/reviews" className="mt-5 inline-flex items-center gap-1.5 bg-[#3956BC] text-white px-5 py-3 rounded-xl font-bold text-sm active:scale-95 transition-transform">
          <ChevronLeft size={15} /> Back to Command Center
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-6xl mx-auto animate-pulse space-y-6">
        <div className="h-10 w-64 bg-white rounded-xl border border-slate-200" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 h-[600px] bg-white rounded-2xl border border-slate-200" />
          <div className="lg:col-span-7 h-[600px] bg-slate-100 rounded-2xl border border-slate-200" />
        </div>
      </div>
    );
  }

  if (!data.business) {
    return <div className="p-8 text-slate-500">Please complete your business setup first.</div>;
  }

  if (locations.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-10 text-center bg-white rounded-2xl border border-slate-200 shadow-sm mt-10">
        <MapPin size={48} className="mx-auto text-slate-300 mb-4" />
        <h2 className="text-xl font-bold text-slate-900 mb-2">No Locations Found</h2>
        <p className="text-sm text-slate-500 mb-6">You need at least one location before generating QR codes.</p>
        <Link href="/dashboard/reviews" className="px-6 py-3 bg-[#3956BC] text-white font-bold rounded-xl hover:bg-slate-800 transition-colors">
          Go to Dashboard to Add Location
        </Link>
      </div>
    );
  }

  const swatches = [{ hex: accent, label: "Brand" }, ...ACCENTS]
    .filter((s, i, arr) => arr.findIndex((x) => x.hex.toLowerCase() === s.hex.toLowerCase()) === i)
    .slice(0, 5);

  return (
    <div className="max-w-6xl mx-auto space-y-6 md:space-y-8 pb-10 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <Link href="/dashboard/reviews" className="inline-flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-[#3956BC] transition-colors mb-3">
          <ChevronLeft size={14} /> Back to Command Center
        </Link>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold uppercase tracking-wider mb-2 md:mb-3 ml-0 md:ml-3">
          <QrCode size={14} /> Smart QR System
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-slate-900">Standee Studio</h1>
        <p className="text-sm md:text-base text-slate-500 mt-1">
          Design a print-ready Google review standee — download the <span className="font-semibold text-slate-700">whole poster</span> as PNG and stick it on your wall.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        {/* Controls */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
            <div>
              <label className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2"><MapPin size={16} className="text-[#3956BC]" /> Location</label>
              <select value={selectedLocId || ""} onChange={(e) => setSelectedLocId(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#3956BC]">
                {locations.map((loc) => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
              </select>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-2">
                <LinkIcon size={13} /> Placement Tag <span className="text-slate-400 font-medium">(tracks which standee wins)</span>
              </span>
              <input type="text" value={sourceTag} onChange={(e) => setSourceTag(e.target.value)} placeholder='e.g. "table-4" or "counter"'
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#3956BC]" />
            </div>

            <div className="pt-4 border-t border-slate-100">
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-2"><FileImage size={13} /> Print Size</span>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(SIZES).map(([key, s]) => (
                  <button key={key} onClick={() => setSize(key)}
                    className={`py-2 px-2 rounded-lg text-[11px] font-bold border transition-all active:scale-95 ${size === key ? "bg-[#3956BC] text-white border-[#3956BC] shadow-md shadow-blue-500/20" : "bg-white text-slate-600 border-slate-200 hover:border-[#3956BC]/50"}`}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-2"><LayoutTemplate size={13} /> Theme</span>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(THEMES).map(([key, t]) => (
                  <button key={key} onClick={() => setTheme(key)}
                    className={`py-2 rounded-lg text-[11px] font-bold border transition-all active:scale-95 ${theme === key ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"}`}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-2"><Palette size={13} /> Accent</span>
                <div className="flex gap-2 flex-wrap">
                  {swatches.map((c) => (
                    <button key={c.hex} onClick={() => setAccent(c.hex)} style={{ backgroundColor: c.hex }} title={c.label}
                      className={`w-7 h-7 rounded-full transition-all ${accent === c.hex ? "ring-2 ring-offset-2 ring-slate-400" : "hover:scale-110"}`} />
                  ))}
                </div>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-500 mb-2 block">QR Color</span>
                <div className="flex gap-2 flex-wrap">
                  {["#0F172A", "#3956BC", "#4285F4", "#34A853"].map((c) => (
                    <button key={c} onClick={() => setQrDark(c)} style={{ backgroundColor: c }}
                      className={`w-7 h-7 rounded-full transition-all ${qrDark === c ? "ring-2 ring-offset-2 ring-slate-400" : "hover:scale-110"}`} />
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-3">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-2"><Settings2 size={16} className="text-slate-500" /> Standee Content</label>

              <div>
                <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1.5"><Sparkles size={13} /> Headline</span>
                <input value={headline} onChange={(e) => setHeadline(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#3956BC]" />
                <div className="flex gap-1.5 flex-wrap mt-2">
                  {HEADLINES.map((h) => (
                    <button key={h} onClick={() => setHeadline(h)}
                      className={`px-2 py-1 rounded-md text-[10px] font-bold border transition-colors ${headline === h ? "bg-blue-50 text-[#3956BC] border-blue-200" : "bg-white text-slate-500 border-slate-200 hover:border-slate-300"}`}>
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-500 mb-1.5 block">Sub-headline</span>
                <input value={subline} onChange={(e) => setSubline(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#3956BC]" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1.5"><Type size={13} /> Business Name</span>
                  <input value={customName} onChange={(e) => setCustomName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#3956BC]" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-500 mb-1.5 block">Scan CTA</span>
                  <input value={tagline} onChange={(e) => setTagline(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#3956BC]" />
                </div>
              </div>

              <div className="pt-1 divide-y divide-slate-100">
                <Toggle on={showSteps} onClick={() => setShowSteps(!showSteps)} label="Show 1-2-3 how-to steps" />
                <Toggle on={showBadge} onClick={() => setShowBadge(!showBadge)} label='Show "Verified Google Business"' />
                <Toggle on={showIncentive} onClick={() => setShowIncentive(!showIncentive)} label="Show reward strip" />
              </div>

              {showIncentive && (
                <div className="animate-fade-up">
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-1.5"><Gift size={13} /> Reward Text</span>
                  <input value={incentiveText} onChange={(e) => setIncentiveText(e.target.value)}
                    className="w-full p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-sm font-medium text-amber-900 focus:outline-none focus:ring-1 focus:ring-amber-400" />
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100">
              <label className="text-xs font-semibold text-slate-500 mb-2 block">Direct Gateway Link</label>
              <div className="flex items-center gap-2">
                <div className="flex-1 truncate bg-slate-50 border border-slate-200 px-3 py-2.5 rounded-lg text-xs font-medium text-slate-600">{gatewayUrl}</div>
                <button onClick={() => { navigator.clipboard.writeText(gatewayUrl); setCopied(true); setTimeout(() => setCopied(false), 3000); }}
                  className="p-2.5 bg-slate-900 text-white rounded-lg hover:bg-[#3956BC] transition-colors shrink-0">
                  {copied ? <CheckCircle2 size={16} className="text-emerald-400" /> : <LinkIcon size={16} />}
                </button>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <button onClick={downloadStandee} disabled={isBusy}
                className="w-full py-3.5 bg-[#3956BC] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 hover:bg-[#2f489d] active:scale-[0.98] transition-all disabled:opacity-70">
                {isBusy ? <><Loader2 size={18} className="animate-spin" /> Rendering…</> : <><Download size={18} /> Download Full Standee (PNG)</>}
              </button>
              <button onClick={printStandee} disabled={isBusy}
                className="w-full py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:border-[#3956BC] hover:text-[#3956BC] active:scale-[0.98] transition-all disabled:opacity-70">
                <Printer size={17} /> Print Now
              </button>
              <p className="text-[10px] text-center text-slate-400 font-medium pt-1">Exports at 3× resolution (~300dpi) — crisp on paper.</p>
            </div>
          </div>
        </div>

        {/* Live preview */}
        <div className="lg:col-span-7">
          <div className="bg-slate-100/60 p-5 md:p-8 rounded-2xl border border-slate-200 h-full min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-4 left-4 flex items-center gap-2 text-slate-400 text-[10px] md:text-xs font-bold uppercase tracking-widest">
              <Printer size={14} /> Live Print Preview
            </div>
            <div className="absolute top-4 right-4 text-[10px] font-bold text-slate-400 bg-white border border-slate-200 px-2.5 py-1 rounded-md">
              {SIZES[size].w} × {SIZES[size].h}
            </div>
            <div className="mt-8 flex items-center justify-center w-full overflow-hidden">
              <div style={{ transform: `scale(${size === "a4" ? 0.62 : size === "a5" ? 0.7 : 0.82})`, transformOrigin: "center" }}
                className="shadow-2xl shadow-slate-400/30 rounded-[28px] transition-transform duration-300">
                <StandeeCanvas
                  ref={standeeRef}
                  size={size} theme={theme} accent={accent}
                  headline={headline} subline={subline}
                  businessName={customName} tagline={tagline}
                  qrDataUrl={qrDataUrl} showSteps={showSteps}
                  showIncentive={showIncentive} incentiveText={incentiveText}
                  showBadge={showBadge}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
