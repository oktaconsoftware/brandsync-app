// "use client";

// import { useState, useEffect, useMemo, useCallback } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { motion } from 'framer-motion';
// import {
//   MapPin, ExternalLink, Palette , Zap, Sparkles, QrCode, ShieldCheck,
//   Settings, Check, ChevronDown , ChevronRight, Bot, TrendingUp, TrendingDown,
//   Minus, Star, Copy, CheckCircle2, Inbox, RefreshCw, MessageSquareReply, Clock,
//   Radio, Wand2, Brain, Activity, AlertTriangle, CircleCheck, Lightbulb, Bell,
//   PartyPopper, ShieldAlert, UserCheck, Loader2, Languages, CalendarClock, Route,
//   History, Play, Siren, FileText, MinusCircle, Search, Command, CornerDownLeft,
//   Download, Phone, RotateCcw, MessageCircleWarning, Users, Tag, Send,
// } from "lucide-react";


// function timeAgo(iso) {
//   if (!iso) return "";
//   const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
//   if (mins < 1) return "just now";
//   if (mins < 60) return `${mins}m ago`;
//   const hrs = Math.floor(mins / 60);
//   if (hrs < 24) return `${hrs}h ago`;
//   return `${Math.floor(hrs / 24)}d ago`;
// }



// function Section({ icon, iconBg, title, count, action, children }) {
//   return (
//     <section>
//       <div className="flex items-center justify-between mb-4">
//         <h2 className="font-bold text-slate-900 tracking-tight text-base sm:text-lg flex items-center gap-2">
//           <div className={`p-1.5 rounded-lg ${iconBg}`}>{icon}</div>
//           {title}
//           {count !== undefined && count > 0 && (
//             <span className="text-slate-400 text-sm font-medium">({count})</span>
//           )}
//         </h2>
//         {action}
//       </div>
//       {children}
//     </section>
//   );
// }

// function Stars({ rating, size = 13 }) {
//   return (
//     <div className="flex items-center gap-0.5">
//       {[1, 2, 3, 4, 5].map((i) => (
//         <Star key={i} size={size}
//           className={i <= rating ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"} />
//       ))}
//     </div>
//   );
// }

// /* ═════════════════════════════ 1. COMMAND PALETTE ═════════════════════════ */

// function CommandPalette({ locations, pendingCount, onRefresh }) {
//   const router = useRouter();
//   const [open, setOpen] = useState(false);
//   const [query, setQuery] = useState("");
//   const [cursor, setCursor] = useState(0);
//   const [busy, setBusy] = useState(null);

//   const run = useCallback(async (endpoint, key) => {
//     setBusy(key);
//     try { await fetch(endpoint, { method: "POST" }); await onRefresh(); setOpen(false); }
//     finally { setBusy(null); }
//   }, [onRefresh]);

//   const commands = useMemo(() => [
//     { id: "reply-all", group: "AI Actions", icon: <Sparkles size={15} />, title: "AI Reply to all pending", hint: `${pendingCount} waiting`, action: () => run("/api/reviews/reply-all", "reply-all") },
//     { id: "run-engine", group: "AI Actions", icon: <Play size={15} />, title: "Run automation engine", hint: "apply all rules", action: () => run("/api/automation/run", "run-engine") },
//     { id: "digest", group: "AI Actions", icon: <Brain size={15} />, title: "Regenerate AI report", hint: "fresh insights", action: () => run("/api/insights/digest", "digest") },
//     { id: "simulate", group: "AI Actions", icon: <Bot size={15} />, title: "Simulate incoming review", hint: "demo autopilot", action: () => run("/api/reviews/simulate", "simulate") },
//     { id: "qr", group: "Navigate", icon: <QrCode size={15} />, title: "Open Standee Studio", action: () => { router.push("/dashboard/reviews/qr-manager"); setOpen(false); } },
//     { id: "settings", group: "Navigate", icon: <Settings size={15} />, title: "Business settings", action: () => { router.push("/dashboard/settings"); setOpen(false); } },
//     ...locations.flatMap((l) => ([
//       { id: `qr-${l.id}`, group: "Locations", icon: <QrCode size={15} />, title: `QR for ${l.name}`, action: () => { router.push(`/dashboard/reviews/qr-manager?location=${l.id}`); setOpen(false); } },
//       { id: `open-${l.id}`, group: "Locations", icon: <ExternalLink size={15} />, title: `Preview gateway · ${l.name}`, action: () => { window.open(`/review/${l.id}`, "_blank"); setOpen(false); } },
//     ])),
//   ], [locations, pendingCount, router, run]);

//   const filtered = useMemo(() => {
//     if (!query.trim()) return commands;
//     const q = query.toLowerCase();
//     return commands.filter((c) => c.title.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
//   }, [commands, query]);

//   const grouped = useMemo(() => {
//     const g = {};
//     filtered.forEach((c) => { (g[c.group] = g[c.group] || []).push(c); });
//     return g;
//   }, [filtered]);

//   useEffect(() => {
//     const onKey = (e) => {
//       if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
//         e.preventDefault(); setOpen((o) => !o); setQuery(""); setCursor(0);
//       }
//       if (e.key === "Escape") setOpen(false);
//     };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   useEffect(() => {
//     if (!open) return;
//     const onNav = (e) => {
//       if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, filtered.length - 1)); }
//       if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
//       if (e.key === "Enter") { e.preventDefault(); filtered[cursor]?.action?.(); }
//     };
//     window.addEventListener("keydown", onNav);
//     return () => window.removeEventListener("keydown", onNav);
//   }, [open, filtered, cursor]);

//   let flat = -1;
//   return (
//     <>
//       <button
//         onClick={() => { setOpen(true); setQuery(""); setCursor(0); }}
//         className="w-full flex items-center gap-2.5 bg-white border border-slate-200/60 rounded-2xl px-4 py-3 text-left hover:border-[#4285F4]/40 hover:shadow-sm transition-all active:scale-[0.99] group shadow-sm"
//       >
//         <Search size={15} className="text-slate-400 group-hover:text-[#4285F4] transition-colors shrink-0" />
//         <span className="text-xs font-base text-slate-400 flex-1 truncate">
//           Search actions — reply to all, run automation, open QR studio…
//         </span>
//         <kbd className="hidden sm:flex items-center gap-0.5 text-[10px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-1.5 py-1 rounded-md shrink-0">
//           <Command size={9} />K
//         </kbd>
//       </button>

//       {open && (
//         <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-start justify-center p-4 pt-[12vh] animate-in fade-in"
//              onClick={() => setOpen(false)}>
//           <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-4"
//                onClick={(e) => e.stopPropagation()}>
//             <div className="flex items-center gap-3 px-4 border-b border-slate-100">
//               <Search size={17} className="text-slate-400 shrink-0" />
//               <input autoFocus value={query}
//                 onChange={(e) => { setQuery(e.target.value); setCursor(0); }}
//                 placeholder="Type a command…"
//                 className="flex-1 py-4 text-sm font-base text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent" />
//               <kbd className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-1 rounded shrink-0">ESC</kbd>
//             </div>
//             <div className="max-h-[52vh] overflow-y-auto py-2">
//               {filtered.length === 0 ? (
//                 <p className="text-center text-xs font-base text-slate-400 py-10">No commands match “{query}”</p>
//               ) : Object.entries(grouped).map(([group, items]) => (
//                 <div key={group} className="px-2 pb-1">
//                   <div className="text-[9px] font-base uppercase tracking-widest text-slate-400 px-3 py-2">{group}</div>
//                   {items.map((c) => {
//                     flat++; const idx = flat; const active = idx === cursor;
//                     return (
//                       <button key={c.id} onMouseEnter={() => setCursor(idx)} onClick={c.action}
//                         className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors active:scale-[0.98] ${active ? "bg-[#4285F4] text-white shadow-md" : "text-slate-700 hover:bg-slate-50"}`}>
//                         <span className={active ? "text-white" : "text-slate-400"}>
//                           {busy === c.id ? <Loader2 size={15} className="animate-spin" /> : c.icon}
//                         </span>
//                         <span className="text-xs font-bold flex-1 truncate">{c.title}</span>
//                         {c.hint && <span className={`text-[10px] font-bold ${active ? "text-white/70" : "text-slate-400"}`}>{c.hint}</span>}
//                         {active && <CornerDownLeft size={12} className="text-white/70 shrink-0" />}
//                       </button>
//                     );
//                   })}
//                 </div>
//               ))}
//             </div>
//             <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center gap-4 text-[9px] font-bold text-slate-400">
//               <span>↑↓ navigate</span>
//               <span className="flex items-center gap-1"><CornerDownLeft size={9} /> run</span>
//               <span className="ml-auto flex items-center gap-1"><MapPin size={9} /> {locations.length} locations</span>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// /* ═════════════════════════════ 2. AI INSIGHTS ═════════════════════════════ */

// function Sparkline({ trend }) {
//   const w = 260, h = 52, pad = 3;
//   const max = Math.max(...trend.map((t) => t.count), 1);
//   const step = trend.length > 1 ? (w - pad * 2) / (trend.length - 1) : 0;
//   const pts = trend.map((t, i) => [pad + i * step, h - pad - (t.count / max) * (h - pad * 2)]);
//   const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
//   return (
//     <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-14" preserveAspectRatio="none">
//       <defs>
//         <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor="#4285F4" stopOpacity="0.28" />
//           <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
//         </linearGradient>
//       </defs>
//       <path d={`${line} L${pts[pts.length - 1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`} fill="url(#sf)" />
//       <path d={line} fill="none" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//       {pts.map((p, i) => trend[i].count > 0 ? <circle key={i} cx={p[0]} cy={p[1]} r="2.5" fill="#4285F4" /> : null)}
//     </svg>
//   );
// }

// function InsightStat({
//   label,
//   value,
//   tone = "blue",
//   suffix,
// }) {
//   const styles = {
//     blue: "bg-blue-50/70 border-blue-100 text-[#3956BC]",
//     amber: "bg-amber-50/70 border-amber-100 text-amber-600",
//     green: "bg-emerald-50/70 border-emerald-100 text-emerald-600",
//     rose: "bg-rose-50/70 border-rose-100 text-rose-600",
//   };

//   return (
//     <div
//       className={`rounded-2xl border px-3 py-3 ${styles[tone]}`}
//     >
//       <div className="flex items-end gap-1">
//         <span className="text-xl font-bold tracking-tight text-slate-900">
//           {value}
//         </span>

//         {suffix}
//       </div>

//       <p className="mt-1 text-[9px] font-base  opacity-90">
//         {label}
//       </p>
//     </div>
//   );
// }

// function AiInsights({
//   reviews = [],
//   funnel = {},
//   insights = {},
//   onRefresh,
// }) {
//   const [loading, setLoading] = useState(false);

//   const safeReviews = Array.isArray(reviews) ? reviews : [];

//   /* =====================================================
//      REAL REVIEW METRICS
//   ====================================================== */

//   const now = Date.now();
//   const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;
//   const fourteenDaysAgo = now - 14 * 24 * 60 * 60 * 1000;

//   const thisWeek = safeReviews.filter((review) => {
//     const time = new Date(review.createdAt).getTime();
//     return Number.isFinite(time) && time >= sevenDaysAgo;
//   });

//   const previousWeek = safeReviews.filter((review) => {
//     const time = new Date(review.createdAt).getTime();
//     return Number.isFinite(time) && time >= fourteenDaysAgo && time < sevenDaysAgo;
//   });

//   const ratedReviews = safeReviews.filter(
//     (review) =>
//       Number(review.rating) >= 1 &&
//       Number(review.rating) <= 5 &&
//       review.status !== "shielded"
//   );

//   const previousRated = previousWeek.filter(
//     (review) =>
//       Number(review.rating) >= 1 &&
//       Number(review.rating) <= 5 &&
//       review.status !== "shielded"
//   );

//   const averageRating =
//     ratedReviews.length > 0
//       ? (
//           ratedReviews.reduce((sum, review) => sum + Number(review.rating), 0) /
//           ratedReviews.length
//         ).toFixed(1)
//       : "—";

//   const currentAverage =
//     ratedReviews.length > 0
//       ? ratedReviews.reduce((sum, review) => sum + Number(review.rating), 0) /
//         ratedReviews.length
//       : null;

//   const previousAverage =
//     previousRated.length > 0
//       ? previousRated.reduce((sum, review) => sum + Number(review.rating), 0) /
//         previousRated.length
//       : null;

//   const ratingDelta =
//     currentAverage !== null && previousAverage !== null
//       ? Number((currentAverage - previousAverage).toFixed(1))
//       : 0;

//   const pending = safeReviews.filter((review) => review.status === "pending").length;
//   const replied = safeReviews.filter((review) => review.status === "replied").length;
//   const sentToGoogle = safeReviews.filter((review) => review.status === "sent_to_google").length;
//   const shielded = safeReviews.filter((review) => review.status === "shielded").length;

//   const responseRate =
//     safeReviews.length > 0
//       ? Math.round(((replied + sentToGoogle) / safeReviews.length) * 100)
//       : 0;

//   /* =====================================================
//      RATING TREND
//   ====================================================== */

//   const TrendIcon = ratingDelta > 0 ? TrendingUp : ratingDelta < 0 ? TrendingDown : Minus;

//   const trendColor =
//     ratingDelta > 0
//       ? "text-emerald-600"
//       : ratingDelta < 0
//         ? "text-rose-600"
//         : "text-slate-500";

//   /* =====================================================
//      14 DAY REVIEW TREND
//   ====================================================== */

//   const trend = Array.from({ length: 14 }, (_, index) => {
//     const date = new Date();
//     date.setHours(0, 0, 0, 0);
//     date.setDate(date.getDate() - (13 - index));

//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, "0");
//     const day = String(date.getDate()).padStart(2, "0");
//     const dateKey = `${year}-${month}-${day}`;

//     const count = safeReviews.filter((review) => {
//       const reviewDate = new Date(review.createdAt);
//       const reviewKey = `${reviewDate.getFullYear()}-${String(
//         reviewDate.getMonth() + 1
//       ).padStart(2, "0")}-${String(reviewDate.getDate()).padStart(2, "0")}`;

//       return reviewKey === dateKey;
//     }).length;

//     return {
//       date: date.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
//       count,
//     };
//   });

//   const total14DayReviews = trend.reduce((sum, item) => sum + item.count, 0);

//   /* =====================================================
//      RATING DISTRIBUTION
//   ====================================================== */

//   const distribution = [5, 4, 3, 2, 1].map((star) => ({
//     star,
//     count: ratedReviews.filter((review) => Number(review.rating) === star).length,
//   }));

//   const maxDistribution = Math.max(...distribution.map((item) => item.count), 1);

//   /* =====================================================
//      REVIEW TOPICS
//   ====================================================== */

//   const topicMap = {};

//   safeReviews.forEach((review) => {
//     if (!Array.isArray(review.chips)) return;

//     review.chips.forEach((chip) => {
//       const topic = String(chip || "").trim();
//       if (!topic) return;
//       topicMap[topic] = (topicMap[topic] || 0) + 1;
//     });
//   });

//   const topics = Object.entries(topicMap)
//     .sort(([, a], [, b]) => b - a)
//     .slice(0, 6)
//     .map(([topic, count]) => ({ topic, count }));

//   /* =====================================================
//      ACTIONABLE INSIGHTS
//   ====================================================== */

//   const actions = [];

//   if (pending > 0) {
//     actions.push({
//       priority: "high",
//       icon: <MessageSquareReply size={16} />,
//       title: `${pending} review${pending === 1 ? "" : "s"} waiting for reply`,
//       detail: "Reply while the interaction is still fresh.",
//       action: "Open inbox",
//       href: "#review-inbox",
//     });
//   }

//   if (shielded > 0) {
//     actions.push({
//       priority: "high",
//       icon: <ShieldAlert size={16} />,
//       title: `${shielded} private issue${shielded === 1 ? "" : "s"} open`,
//       detail: "Review the feedback and resolve the underlying problem.",
//       action: "Review feedback",
//       href: "#private-feedback",
//     });
//   }

//   if (responseRate < 80 && safeReviews.length > 0) {
//     actions.push({
//       priority: "medium",
//       icon: <Clock size={16} />,
//       title: `Response rate is ${responseRate}%`,
//       detail: "You can improve the consistency of review responses.",
//       action: "Improve response",
//       href: "#review-inbox",
//     });
//   }

//   if (currentAverage !== null && currentAverage < 4) {
//     actions.push({
//       priority: "high",
//       icon: <Star size={16} className="fill-current" />,
//       title: `Average rating is ${currentAverage.toFixed(1)}★`,
//       detail: "Inspect lower-rated reviews and identify recurring problems.",
//       action: "Inspect reviews",
//       href: "#review-inbox",
//     });
//   }

//   if (ratingDelta < 0) {
//     actions.push({
//       priority: "medium",
//       icon: <TrendingDown size={16} />,
//       title: `Rating dropped ${Math.abs(ratingDelta).toFixed(1)}★`,
//       detail: "Compare the latest reviews with the previous 7-day period.",
//       action: "View trend",
//       href: "#review-inbox",
//     });
//   }

//   if (actions.length === 0) {
//     actions.push({
//       priority: "low",
//       icon: <CircleCheck size={16} />,
//       title: "Everything looks healthy",
//       detail: "No immediate review issue requires attention.",
//       action: "View inbox",
//       href: "#review-inbox",
//     });
//   }

//   /* =====================================================
//      REFRESH
//   ====================================================== */

//   const refresh = async () => {
//     setLoading(true);
//     try {
//       await onRefresh?.();
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* =====================================================
//      UI / RENDER
//   ====================================================== */

//   return (
//     <section className="relative overflow-hidden bg-white border border-slate-200 rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-8 shadow-sm mt-6">
      
//       {/* Signature Ambient Blur Accent */}
//       <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 rounded-full blur-[100px] opacity-20 pointer-events-none bg-blue-500"></div>

//       <div className="relative z-10 flex flex-col gap-6 sm:gap-8">
        
//         {/* ================= HEADER ================= */}
//         <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
//           <div className="flex min-w-0 items-start gap-4">
//             <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md">
//               <Brain size={20} />
//               <span className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
//             </div>

//             <div className="min-w-0 flex-1">
//               <div className="flex flex-wrap items-center gap-2 mb-2">
//                 <span className="px-3 py-1.5 bg-slate-900 text-white text-[9px] font-base  tracking-widest rounded-xl ">
//                   Intelligence
//                 </span>
//                 <span className="flex items-center gap-1.5 text-[9px] font-base  tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
//                   <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
//                   Live Sync
//                 </span>
//               </div>
//               <h2 className="text-2xl sm:text-3xl font-base text-slate-900 tracking-tight">
//                 Review Insights
//               </h2>
//               <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1 max-w-xl leading-relaxed">
//                 Understand your performance, spot reputation risks, and act on what matters most.
//               </p>
//             </div>
//           </div>

         
//         </div>

//         {/* ================= KPI BENTO ================= */}
//         <div className="grid grid-cols-4 gap-2 sm:gap-3">
//           <InsightStat 
//             label="7-day reviews" 
//             value={thisWeek.length} 
//             tone="blue" 
//           />
//           <InsightStat
//             label="Avg rating"
//             value={averageRating}
//             tone="amber"
//             suffix={
//               ratingDelta !== 0 ? (
//                 <span className={`flex items-center gap-0.5 text-[9px] font-base uppercase tracking-widest ${trendColor}`}>
//                   <TrendIcon size={10} />
//                   {Math.abs(ratingDelta)}
//                 </span>
//               ) : null
//             }
//           />
//           <InsightStat
//             label="Response"
//             value={`${responseRate}%`}
//             tone={responseRate >= 80 ? "green" : responseRate > 0 ? "amber" : "blue"}
//           />
//           <InsightStat
//             label="Issues"
//             value={shielded}
//             tone={shielded === 0 ? "green" : "rose"}
//           />
//         </div>

//         {/* ================= ANALYTICS BENTO ================= */}
//         <div className="grid gap-4 sm:grid-cols-2">
          
//           {/* Review activity inner card */}
//           <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm">
//             <div className="flex items-start justify-between gap-3 mb-5">
//               <div>
//                 <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
//                   Review activity
//                 </p>
//                 <p className="mt-1 text-sm font-base tracking-tight text-slate-900">
//                   Last 14 days
//                 </p>
//               </div>
//               <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-slate-500 shadow-sm">
//                 {total14DayReviews} Total
//               </span>
//             </div>

//             <div className="h-28 w-full sm:h-32">
//               <Sparkline trend={trend} />
//             </div>

//             <div className="mt-3 flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-slate-400">
//               <span>{trend[0]?.date}</span>
//               <span className="flex items-center gap-1.5 text-slate-600">
//                 <span className={`h-1.5 w-1.5 rounded-full ${ratingDelta >= 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
//                 {ratingDelta > 0 ? `+${ratingDelta}★` : ratingDelta < 0 ? `${ratingDelta}★` : "Stable"}
//               </span>
//               <span>{trend[trend.length - 1]?.date}</span>
//             </div>
//           </div>

//           {/* Rating distribution inner card */}
//           <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm">
//             <div className="flex items-start justify-between gap-3 mb-5">
//               <div>
//                 <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
//                   Rating distribution
//                 </p>
//                 <p className="mt-1 text-sm font-base tracking-tight text-slate-900">
//                   Customer response
//                 </p>
//               </div>
//               <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-slate-500 shadow-sm">
//                 {ratedReviews.length} Rated
//               </span>
//             </div>

//             <div className="space-y-3">
//               {distribution.map((item) => (
//                 <div key={item.star} className="flex items-center gap-3">
//                   <span className="flex w-8 items-center justify-between text-[10px] font-base text-slate-600">
//                     {item.star} <Star size={10} className="fill-amber-400 text-amber-400" />
//                   </span>
//                   <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/50">
//                     <motion.div
//                       initial={{ width: 0 }}
//                       animate={{ width: `${(item.count / maxDistribution) * 100}%` }}
//                       transition={{ duration: 0.7, ease: "easeOut" }}
//                       className={`h-full rounded-full ${item.star >= 4 ? "bg-[#3956BC]" : item.star === 3 ? "bg-amber-400" : "bg-rose-400"}`}
//                     />
//                   </div>
//                   <span className="w-6 text-right text-[10px] font-bold text-slate-500">
//                     {item.count}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* ================= CUSTOMER TOPICS ================= */}
//         {topics.length > 0 && (
//           <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm">
//             <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-4">
//               <div>
//                 <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
//                   Customer topics
//                 </p>
//                 <p className="mt-1 text-sm font-base tracking-tight text-slate-900">
//                   What people are talking about
//                 </p>
//               </div>
//               <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
//                 Based on tags
//               </span>
//             </div>

//             <div className="flex flex-wrap gap-2.5">
//               {topics.map((topic) => (
//                 <span
//                   key={topic.topic}
//                   className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-base uppercase tracking-widest text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-100 shadow-sm"
//                 >
//                   {topic.topic}
//                   <span className="rounded-lg bg-slate-100 px-1.5 py-0.5 text-[9px] font-base text-slate-500">
//                     {topic.count}
//                   </span>
//                 </span>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* ================= ACTION CENTER ================= */}
//         <div>
//           <div className="flex items-end justify-between gap-3 mb-4 px-1">
//             <div>
//               <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
//                 Recommended actions
//               </p>
//               <p className="mt-1 text-sm font-base tracking-tight text-slate-900">
//                 Focus on what matters
//               </p>
//             </div>
//             <Lightbulb size={18} className="text-amber-500 mb-0.5" />
//           </div>

//           <div className="grid gap-3 sm:grid-cols-2">
//             {actions.slice(0, 4).map((item, index) => {
//               const isHigh = item.priority === "high";
//               const isMedium = item.priority === "medium";

//               return (
//                 <a
//                   key={`${item.title}-${index}`}
//                   href={item.href}
//                   className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md active:scale-[0.98] hover:bg-white"
//                 >
//                   <span
//                     className={`absolute inset-y-0 left-0 w-1 ${
//                       isHigh ? "bg-rose-400" : isMedium ? "bg-amber-400" : "bg-emerald-400"
//                     }`}
//                   />
                  
//                   <div className="flex items-start gap-3.5">
//                     <div
//                       className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
//                         isHigh
//                           ? "border-rose-200 bg-rose-50 text-rose-500"
//                           : isMedium
//                             ? "border-amber-200 bg-amber-50 text-amber-500"
//                             : "border-emerald-200 bg-emerald-50 text-emerald-500"
//                       }`}
//                     >
//                       {item.icon}
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <div className="flex items-start justify-between gap-2">
//                         <p className="text-xs font-base text-slate-900 tracking-tight">
//                           {item.title}
//                         </p>
//                         <ChevronRight
//                           size={14}
//                           className="mt-0.5 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-slate-600"
//                         />
//                       </div>

//                       <p className="mt-1 text-[10px] font-medium leading-relaxed text-slate-500">
//                         {item.detail}
//                       </p>

//                       <span
//                         className={`mt-3.5 inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-widest ${
//                           isHigh
//                             ? "border border-rose-200 bg-rose-50 text-rose-600"
//                             : isMedium
//                               ? "border border-amber-200 bg-amber-50 text-amber-600"
//                               : "border border-emerald-200 bg-emerald-50 text-emerald-600"
//                         }`}
//                       >
//                         {item.action}
//                       </span>
//                     </div>
//                   </div>
//                 </a>
//               );
//             })}
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }
// /* ═══════════════════════ 3. QR SWITCHER + SCAN FUNNEL ═════════════════════ */

// function QrPerformanceCard({
//   locations = [],
//   funnel,
//   funnelByLocation = {},
// }) {
//   const [activeLocationId, setActiveLocationId] = useState(
//     locations[0]?.id ? String(locations[0].id) : ""
//   );

//   /*
//    * Keep selection valid when locations change.
//    */
//   useEffect(() => {
//     if (!locations.length) {
//       setActiveLocationId("");
//       return;
//     }

//     const exists = locations.some(
//       (location) => String(location.id) === String(activeLocationId)
//     );

//     if (!exists) {
//       setActiveLocationId(String(locations[0].id));
//     }
//   }, [locations, activeLocationId]);

//   const activeLocation =
//     locations.find(
//       (location) => String(location.id) === String(activeLocationId)
//     ) || locations[0];

//   /*
//    * If the API provides location-specific funnel data, use it.
//    * Otherwise safely fall back to the existing aggregate funnel.
//    */
//   const locationFunnel =
//     activeLocation?.id && funnelByLocation?.[String(activeLocation.id)]
//       ? funnelByLocation[String(activeLocation.id)]
//       : funnel;

//   const taps = Number(locationFunnel?.taps?.total || 0);
//   const submitted = Number(locationFunnel?.submitted?.total || 0);
//   const shielded = Number(locationFunnel?.shielded?.total || 0);

//   const tapsToday = Number(locationFunnel?.taps?.today || 0);
//   const submittedToday = Number(locationFunnel?.submitted?.today || 0);
//   const shieldedToday = Number(locationFunnel?.shielded?.today || 0);

//   const conversion =
//     taps > 0 ? Math.round((submitted / taps) * 100) : 0;

//   const insight =
//     taps === 0
//       ? "No QR activity has been recorded yet. Place your standee near checkout, billing or reception where customers naturally finish their visit."
//       : conversion < 10
//       ? "Your QR is receiving visits, but few are becoming reviews. Try a stronger placement and a clearer review request."
//       : conversion < 25
//       ? "Your QR is generating useful activity. Test another customer touchpoint to improve review conversion."
//       : "Your QR is performing well. Consider placing it at additional customer touchpoints.";

//   return (
//     <div className="relative overflow-hidden rounded-3xl border border-slate-200/60 bg-white p-4 shadow-sm transition-all duration-300 hover:shadow-md sm:p-6">
//       {/* Background accent */}
//       <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#3956BC]/5 blur-3xl" />

//       {/* =================================================
//           HEADER
//       ================================================= */}
//       <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-blue-50/50 text-[#3956BC]">
//             <QrCode size={18} />
//           </div>
//           <div className="min-w-0">
//             <h3 className="text-sm font-semibold tracking-tight text-slate-900">
//               Review QR Performance
//             </h3>
//             <p className="mt-0.5 truncate text-[10px] font-medium text-slate-500">
//               {activeLocation?.name || "All locations"}
//             </p>
//           </div>
//         </div>

//         {/* Location switcher */}
//         {locations.length > 1 && (
//           <div className="relative w-full sm:w-auto">
//             <select
//               value={activeLocationId}
//               onChange={(event) => setActiveLocationId(event.target.value)}
//               className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-9 text-[10px] font-semibold text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-[#3956BC] focus:ring-2 focus:ring-[#3956BC]/10 sm:min-w-[170px]"
//             >
//               {locations.map((location) => (
//                 <option key={location.id} value={String(location.id)}>
//                   {location.name}
//                 </option>
//               ))}
//             </select>
//             <ChevronDown
//               size={13}
//               className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
//             />
//           </div>
//         )}

//         {locations.length <= 1 && (
//           <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-2.5 py-1.5 text-[8px] font-medium text-emerald-600">
//             <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//             Active
//           </span>
//         )}
//       </div>

//       {/* =================================================
//           MAIN PERFORMANCE (Minimal 2-col on mobile)
//       ================================================= */}
//       <div className="relative z-10 mt-5 grid grid-cols-2 gap-2 sm:gap-3 sm:grid-cols-4">
        
//         {/* QR taps (1 col -> Side-by-side on mobile) */}
//         <div className="col-span-1 flex flex-col justify-center rounded-2xl border border-slate-100 bg-slate-50/50 p-3.5 sm:p-4">
//           <p className="text-[10px] font-medium text-slate-500">QR Taps</p>
//           <div className="mt-1 flex items-baseline gap-1.5">
//             <p className="text-xl font-bold tracking-tight text-slate-900">{taps}</p>
//             <span className="text-[9px] font-medium text-slate-400">+{tapsToday}</span>
//           </div>
//         </div>

//         {/* Reviews (1 col -> Side-by-side on mobile) */}
//         <div className="col-span-1 flex flex-col justify-center rounded-2xl border border-emerald-50 bg-emerald-50/30 p-3.5 sm:p-4">
//           <p className="text-[10px] font-medium text-emerald-600">Reviews</p>
//           <div className="mt-1 flex items-baseline gap-1.5">
//             <p className="text-xl font-bold tracking-tight text-emerald-700">{submitted}</p>
//             <span className="text-[9px] font-medium text-emerald-500/70">+{submittedToday}</span>
//           </div>
//         </div>

//         {/* Conversion (Full width row underneath on mobile, 2 cols on desktop) */}
//         <div className="col-span-2 flex flex-col justify-center rounded-2xl border border-slate-100 bg-white p-3.5 sm:p-4">
//           <div className="flex items-center justify-between">
//             <p className="text-[10px] font-medium text-slate-500">QR → Review Conversion</p>
//             <p className="text-[11px] font-bold text-slate-900">{conversion}%</p>
//           </div>
//           <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
//             <div
//               className="h-full rounded-full bg-[#3956BC] transition-all duration-700"
//               style={{ width: `${Math.min(conversion, 100)}%` }}
//             />
//           </div>
//         </div>
//       </div>

//       {/* =================================================
//           SHIELD (Forced to single row on mobile)
//       ================================================= */}
//       <div className="relative z-10 mt-2 flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-3.5 sm:p-4">
//         <div className="flex min-w-0 items-center gap-3">
//           <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-500">
//             <ShieldCheck size={14} />
//           </div>
//           <div className="min-w-0">
//             <p className="text-[10px] font-semibold text-slate-800">Reputation Shield</p>
//             <p className="hidden truncate text-[9px] font-medium text-slate-400 sm:block">
//               Lower-rated feedback handled privately.
//             </p>
//           </div>
//         </div>
//         <div className="shrink-0 text-right">
//           <p className="text-sm font-bold text-rose-500">{shielded}</p>
//           <p className="text-[8px] font-medium text-slate-400">+{shieldedToday} protected</p>
//         </div>
//       </div>

//       {/* =================================================
//           AI INSIGHT
//       ================================================= */}
//       <div className="relative z-10 mt-3 flex items-start gap-2.5 rounded-2xl border border-blue-100 bg-blue-50/40 p-3.5">
//         <Sparkles size={13} className="mt-0.5 shrink-0 text-[#3956BC]" />
//         <div className="min-w-0">
//           <p className="text-[9px] font-semibold text-[#3956BC]">Recommended next step</p>
//           <p className="mt-0.5 text-[9px] font-medium leading-relaxed text-slate-600">
//             {insight}
//           </p>
//         </div>
//       </div>

//       {/* =================================================
//           ACTIONS (Side-by-side single row on mobile)
//       ================================================= */}
//       <div className="relative z-10 mt-4 flex gap-2">
//         <Link
//           href={
//             activeLocation?.id
//               ? `/dashboard/reviews/qr-manager?location=${activeLocation.id}`
//               : "/dashboard/reviews/qr-manager"
//           }
//           className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-2 py-3 text-[10px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-black active:scale-[0.98]"
//         >
//           <Palette size={13} />
//           Manage Standee
//         </Link>

//         {activeLocation?.id && (
//           <a
//             href={`/review/${activeLocation.id}`}
//             target="_blank"
//             rel="noreferrer"
//             className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 py-3 text-[10px] font-semibold text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
//           >
//             <ExternalLink size={13} />
//             Test Link
//           </a>
//         )}
//       </div>
//     </div>
//   );
// }


// /* ═══════════════════════════ 4. AUTOMATION CENTER ═════════════════════════ */

// const RULES = [
//   { key: "enableSmartReminders", icon: <Bell size={17} />, tone: "bg-blue-50 text-[#4285F4] border-blue-100", title: "Smart Reminders", desc: "Nudges customers who scanned but never posted their review." },
//   { key: "enableFestivalGreetings", icon: <PartyPopper size={17} />, tone: "bg-amber-50 text-amber-600 border-amber-100", title: "Festival Greetings", desc: "Auto-sends festive wishes so your name stays top of mind." },
//   { key: "enableDrySpellProtection", icon: <ShieldAlert size={17} />, tone: "bg-rose-50 text-rose-500 border-rose-100", title: "Dry-Spell Protection", desc: "Detects a drop in new reviews and triggers a fresh request wave." },
//   { key: "usePersonalization", icon: <UserCheck size={17} />, tone: "bg-emerald-50 text-emerald-600 border-emerald-100", title: "Personalization", desc: "Uses the customer's name and their tapped tags in every reply." },
// ];

// const FLOW = [
//   { icon: <QrCode size={14} />, title: "Scan", sub: "QR standee" },
//   { icon: <Star size={14} />, title: "Rate", sub: "1 tap" },
//   { icon: <Route size={14} />, title: "Route", sub: "4–5★ Google · 1–3★ private" },
//   { icon: <Sparkles size={14} />, title: "Reply", sub: "AI + SEO keyword" },
// ];

// function ReviewInbox({
//   initialReviews = [],
//   seoPhrase,
//   locationsById = {},
//   onToast,
// }) {
//   const [reviews, setReviews] =
//     useState(initialReviews);

//   const [filter, setFilter] =
//     useState("all");

//   const [busyId, setBusyId] =
//     useState(null);

//   const [copiedId, setCopiedId] =
//     useState(null);

//   const [editingId, setEditingId] =
//     useState(null);

//   const [drafts, setDrafts] =
//     useState({});

//   const [variants, setVariants] =
//     useState({});

//   const [variantBusy, setVariantBusy] =
//     useState(null);

//   useEffect(() => {
//     setReviews(
//       initialReviews || []
//     );
//   }, [initialReviews]);



//   /*
//    * Only customer-facing reviews.
//    * Keep private/shielded feedback in the
//    * separate Private Feedback Vault.
//    */
//   const customerReviews =
//     useMemo(() => {
//       return reviews.filter(
//         (review) =>
//           review.status !==
//             "shielded"
//       );
//     }, [reviews]);

//   const stats =
//     useMemo(() => {
//       const pending =
//         customerReviews.filter(
//           (review) =>
//             review.status ===
//             "pending"
//         ).length;

//       const drafted =
//         customerReviews.filter(
//           (review) =>
//             review.replyText
//         ).length;

//       const replied =
//         customerReviews.filter(
//           (review) =>
//             review.status ===
//             "replied"
//         ).length;

//       const rated =
//         customerReviews.filter(
//           (review) =>
//             typeof review.rating ===
//               "number"
//         );

//       const avg =
//         rated.length
//           ? (
//               rated.reduce(
//                 (sum, review) =>
//                   sum +
//                   Number(
//                     review.rating ||
//                       0
//                   ),
//                 0
//               ) /
//               rated.length
//             ).toFixed(1)
//           : "—";

//       return {
//         total:
//           customerReviews.length,

//         pending,

//         drafted,

//         replied,

//         avg,
//       };
//     }, [
//       customerReviews,
//     ]);

//   const visibleReviews =
//     useMemo(() => {
//       if (
//         filter ===
//         "pending"
//       ) {
//         return customerReviews.filter(
//           (review) =>
//             review.status ===
//             "pending"
//         );
//       }

//       if (
//         filter ===
//         "replied"
//       ) {
//         return customerReviews.filter(
//           (review) =>
//             review.status ===
//             "replied"
//         );
//       }

//       if (
//         filter ===
//         "needs_reply"
//       ) {
//         return customerReviews.filter(
//           (review) =>
//             review.status ===
//               "pending" &&
//             !review.replyText
//         );
//       }

//       return customerReviews;
//     }, [
//       customerReviews,
//       filter,
//     ]);

//   /*
//    * AI reply generation.
//    */
//   const generateReply =
//     async (reviewId) => {
//       setBusyId(
//         reviewId
//       );

//       try {
//         const response =
//           await fetch(
//             "/api/reviews/reply",
//             {
//               method:
//                 "POST",

//               headers: {
//                 "Content-Type":
//                   "application/json",
//               },

//               body:
//                 JSON.stringify({
//                   reviewId,
//                 }),
//             }
//           );

//         const data =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data?.error ||
//               "Failed to generate reply."
//           );
//         }

//         setReviews(
//           (previous) =>
//             previous.map(
//               (review) =>
//                 review.id ===
//                 reviewId
//                   ? data.review
//                   : review
//             )
//         );

//         setDrafts(
//           (previous) => ({
//             ...previous,
//             [reviewId]:
//               data.review
//                 ?.replyText ||
//               "",
//           })
//         );

//         setEditingId(
//           reviewId
//         );

//         onToast?.(
//           "AI reply draft generated."
//         );
//       } catch (error) {
//         console.error(
//           "GENERATE_REPLY_ERROR",
//           error
//         );

//         onToast?.(
//           error?.message ||
//             "Unable to generate reply."
//         );
//       } finally {
//         setBusyId(null);
//       }
//     };

//   /*
//    * Open editor with existing reply.
//    */
//   const startEditing =
//     (review) => {
//       setEditingId(
//         review.id
//       );

//       setDrafts(
//         (previous) => ({
//           ...previous,
//           [review.id]:
//             previous[
//               review.id
//             ] ??
//             review.replyText ??
//             "",
//         })
//       );
//     };

//   /*
//    * Save custom reply into local state.
//    * Your current API supports /api/reviews/reply.
//    */
//   const saveCustomReply =
//     async (reviewId) => {
//       const replyText =
//         String(
//           drafts[reviewId] ||
//             ""
//         ).trim();

//       if (!replyText) {
//         onToast?.(
//           "Write a reply first."
//         );
//         return;
//       }

//       setBusyId(
//         reviewId
//       );

//       try {
//         const response =
//           await fetch(
//             "/api/reviews/reply",
//             {
//               method:
//                 "POST",

//               headers: {
//                 "Content-Type":
//                   "application/json",
//               },

//               body:
//                 JSON.stringify({
//                   reviewId,
//                   replyText,
//                 }),
//             }
//           );

//         const data =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data?.error ||
//               "Unable to save reply."
//           );
//         }

//         setReviews(
//           (previous) =>
//             previous.map(
//               (review) =>
//                 review.id ===
//                 reviewId
//                   ? data.review
//                   : review
//             )
//         );

//         setEditingId(
//           null
//         );

//         onToast?.(
//           "Reply saved."
//         );
//       } catch (error) {
//         console.error(
//           "SAVE_REPLY_ERROR",
//           error
//         );

//         onToast?.(
//           error?.message ||
//             "Unable to save reply."
//         );
//       } finally {
//         setBusyId(null);
//       }
//     };

//   /*
//    * Copy the final owner-approved reply.
//    */
//   const copyReply =
//     async (
//       reviewId,
//       replyText
//     ) => {
//       try {
//         await navigator.clipboard.writeText(
//           replyText
//         );

//         setCopiedId(
//           reviewId
//         );

//         window.setTimeout(
//           () =>
//             setCopiedId(
//               null
//             ),
//           1800
//         );

//         onToast?.(
//           "Reply copied. Paste it into Google."
//         );
//       } catch (error) {
//         console.error(
//           "COPY_REPLY_ERROR",
//           error
//         );

//         onToast?.(
//           "Unable to copy reply."
//         );
//       }
//     };

//   /*
//    * AI tone variants.
//    */
//   const loadVariants =
//     async (reviewId) => {
//       if (
//         variants[reviewId]
//       ) {
//         setVariants(
//           (previous) => ({
//             ...previous,
//             [reviewId]:
//               null,
//           })
//         );

//         return;
//       }

//       setVariantBusy(
//         reviewId
//       );

//       try {
//         const response =
//           await fetch(
//             "/api/reviews/variants",
//             {
//               method:
//                 "POST",

//               headers: {
//                 "Content-Type":
//                   "application/json",
//               },

//               body:
//                 JSON.stringify({
//                   reviewId,
//                 }),
//             }
//           );

//         const data =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data?.error ||
//               "Unable to generate variants."
//           );
//         }

//         setVariants(
//           (previous) => ({
//             ...previous,
//             [reviewId]:
//               data.variants ||
//               [],
//           })
//         );
//       } catch (error) {
//         console.error(
//           "VARIANTS_ERROR",
//           error
//         );

//         onToast?.(
//           error?.message ||
//             "Couldn't load reply tones."
//         );
//       } finally {
//         setVariantBusy(
//           null
//         );
//       }
//     };

//   /*
//    * Choose AI tone.
//    */
//   const applyVariant =
//     (
//       reviewId,
//       text
//     ) => {
//       setDrafts(
//         (previous) => ({
//           ...previous,
//           [reviewId]:
//             text,
//         })
//       );

//       setEditingId(
//         reviewId
//       );

//       setVariants(
//         (previous) => ({
//           ...previous,
//           [reviewId]:
//             null,
//         })
//       );
//     };

//   const tabs = [
//     {
//       id: "all",
//       label: "All reviews",
//       count:
//         stats.total,
//     },

//     {
//       id: "needs_reply",
//       label: "Needs reply",
//       count:
//         stats.pending,
//     },

//     {
//       id: "pending",
//       label: "Pending",
//       count:
//         stats.pending,
//     },

//     {
//       id: "replied",
//       label: "Replied",
//       count:
//         stats.replied,
//     },
//   ];

//   return (
//     <div className="overflow-hidden rounded-[1.5rem] border border-slate-200/70 bg-white shadow-sm sm:rounded-[2rem]">

//       {/* =================================================
//           HEADER
//       ================================================== */}

//       <div className="border-b border-slate-100 p-5 sm:p-6">

//         <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

//           <div className="flex items-start gap-3">

//             <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-[#4285F4]">
//               <MessageSquareReply
//                 size={19}
//               />
//             </div>

//             <div>
//               <div className="flex flex-wrap items-center gap-2">

//                 <h2 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
//                   Google review replies
//                 </h2>

//                 <span className="rounded-lg border border-blue-100 bg-blue-50 px-2 py-1 text-[8px] font-semibold text-[#4285F4]">
//                   Owner approval
//                 </span>

//               </div>

//               <p className="mt-1 max-w-2xl text-[10px] font-medium leading-relaxed text-slate-400 sm:text-[11px]">
//                 AI writes the draft. You customize it, approve it, then post it on Google.
//               </p>
//             </div>
//           </div>

//           <div className="grid grid-cols-3 gap-2 sm:min-w-[300px]">

//             <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-center">
//               <p className="text-lg font-semibold text-slate-900">
//                 {stats.avg}
//               </p>

//               <p className="text-[8px] font-medium text-slate-400">
//                 Avg rating
//               </p>
//             </div>

//             <div className="rounded-xl border border-amber-100 bg-amber-50/60 px-3 py-2.5 text-center">
//               <p className="text-lg font-semibold text-amber-600">
//                 {stats.pending}
//               </p>

//               <p className="text-[8px] font-medium text-amber-600/70">
//                 Needs reply
//               </p>
//             </div>

//             <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-3 py-2.5 text-center">
//               <p className="text-lg font-semibold text-emerald-600">
//                 {stats.replied}
//               </p>

//               <p className="text-[8px] font-medium text-emerald-600/70">
//                 Replied
//               </p>
//             </div>

//           </div>
//         </div>

//         {/* Filters */}
//         <div className="mt-5 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

//           {tabs.map(
//             (tab) => (
//               <button
//                 key={tab.id}
//                 type="button"
//                 onClick={() =>
//                   setFilter(
//                     tab.id
//                   )
//                 }
//                 className={`shrink-0 rounded-xl px-3.5 py-2 text-[9px] font-semibold transition-all active:scale-[0.98] ${
//                   filter ===
//                   tab.id
//                     ? "bg-slate-900 text-white shadow-sm"
//                     : "bg-slate-100 text-slate-500 hover:bg-slate-200"
//                 }`}
//               >
//                 {tab.label}

//                 <span
//                   className={
//                     filter ===
//                     tab.id
//                       ? "ml-1.5 text-slate-300"
//                       : "ml-1.5 text-slate-400"
//                   }
//                 >
//                   {tab.count}
//                 </span>
//               </button>
//             )
//           )}

//         </div>
//       </div>

//       {/* =================================================
//           REVIEW LIST
//       ================================================== */}

//       <div className="space-y-3 p-4 sm:p-6">

//         {visibleReviews.length ===
//         0 ? (
//           <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 py-12 text-center">

//             <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-300 shadow-sm">
//               <Inbox
//                 size={22}
//               />
//             </div>

//             <p className="mt-3 text-sm font-semibold text-slate-700">
//               No reviews in this view
//             </p>

//             <p className="mt-1 text-[10px] font-medium text-slate-400">
//               New customer reviews will appear here.
//             </p>

//           </div>
//         ) : (
//           visibleReviews.map(
//             (review) => {
//               const currentDraft =
//                 drafts[
//                   review.id
//                 ] ??
//                 review.replyText ??
//                 "";

//               const editing =
//                 editingId ===
//                 review.id;

//               const busy =
//                 busyId ===
//                 review.id;

//               return (
//                 <div
//                   key={
//                     review.id
//                   }
//                   className="rounded-2xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-sm"
//                 >

//                   {/* Review header */}
//                   <div className="p-4 sm:p-5">

//                     <div className="flex items-start gap-3">

//                       <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-semibold text-white">
//                         {String(
//                           review.reviewerName ||
//                             "Customer"
//                         )
//                           .split(
//                             " "
//                           )
//                           .map(
//                             (word) =>
//                               word[0]
//                           )
//                           .slice(
//                             0,
//                             2
//                           )
//                           .join(
//                             ""
//                           )
//                           .toUpperCase()}
//                       </div>

//                       <div className="min-w-0 flex-1">

//                         <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">

//                           <div className="min-w-0">

//                             <div className="flex flex-wrap items-center gap-2">

//                               <span className="text-xs font-semibold text-slate-900">
//                                 {review.reviewerName ||
//                                   "Customer"}
//                               </span>

//                               <span className="text-[9px] font-medium text-slate-400">
//                                 {timeAgo(
//                                   review.createdAt
//                                 )}
//                               </span>

//                               {locationsById?.[
//                                 review
//                                   .locationId
//                               ] && (
//                                 <span className="text-[9px] font-medium text-slate-400">
//                                   ·{" "}
//                                   {
//                                     locationsById[
//                                       review.locationId
//                                     ]
//                                   }
//                                 </span>
//                               )}
//                             </div>

//                             <div className="mt-1 flex items-center gap-2">
//                               <Stars
//                                 rating={
//                                   review.rating
//                                 }
//                               />

//                               <span className="text-[9px] font-medium text-slate-400">
//                                 {
//                                   review.rating
//                                 }
//                                 /5
//                               </span>
//                             </div>

//                           </div>

//                           <div className="flex items-center gap-2">

//                             <span className="inline-flex items-center gap-1 rounded-lg border border-blue-100 bg-blue-50 px-2 py-1 text-[8px] font-semibold text-[#4285F4]">
//                               <ExternalLink
//                                 size={
//                                   9
//                                 }
//                               />
//                               Google review
//                             </span>

//                           </div>

//                         </div>

//                         {/* Review content */}
//                         {review.content && (
//                           <div className="mt-3 rounded-xl bg-slate-50 px-3.5 py-3">

//                             <p className="text-[11px] font-medium leading-relaxed text-slate-700">
//                               {review.content}
//                             </p>

//                           </div>
//                         )}

//                         {/* =================================================
//                             REPLY WORKSPACE
//                         ================================================== */}

//                         <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/60">

//                           <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-3.5 py-3">

//                             <div className="flex items-center gap-2">

//                               <div className="grid h-7 w-7 place-items-center rounded-lg bg-violet-50 text-violet-600">
//                                 <Sparkles
//                                   size={
//                                     13
//                                   }
//                                 />
//                               </div>

//                               <div>
//                                 <p className="text-[10px] font-semibold text-slate-800">
//                                   Reply workspace
//                                 </p>

//                                 <p className="text-[8px] font-medium text-slate-400">
//                                   Customize before posting
//                                 </p>
//                               </div>

//                             </div>

//                             <button
//                               type="button"
//                               onClick={() =>
//                                 generateReply(
//                                   review.id
//                                 )
//                               }
//                               disabled={
//                                 busy
//                               }
//                               className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-2 text-[9px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-violet-700 active:scale-[0.98] disabled:opacity-50"
//                             >
//                               {busy ? (
//                                 <RefreshCw
//                                   size={
//                                     11
//                                   }
//                                   className="animate-spin"
//                                 />
//                               ) : (
//                                 <Sparkles
//                                   size={
//                                     11
//                                   }
//                                 />
//                               )}

//                               {busy
//                                 ? "Writing..."
//                                 : currentDraft
//                                   ? "Regenerate"
//                                   : "Generate AI reply"}
//                             </button>

//                           </div>

//                           {/* Editor */}
//                           <div className="p-3.5">

//                             <textarea
//                               value={
//                                 currentDraft
//                               }
//                               onChange={(
//                                 event
//                               ) =>
//                                 setDrafts(
//                                   (
//                                     previous
//                                   ) => ({
//                                     ...previous,
//                                     [review.id]:
//                                       event
//                                         .target
//                                         .value,
//                                   })
//                                 )
//                               }
//                               placeholder="Write a thoughtful reply to this customer..."
//                               rows={4}
//                               className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-[11px] font-medium leading-relaxed text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#3956BC] focus:ring-2 focus:ring-[#3956BC]/10"
//                             />

//                             <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

//                               <div className="flex flex-wrap gap-1.5">

//                                 {seoPhrase && (
//                                   <span className="inline-flex items-center gap-1 rounded-lg border border-amber-100 bg-amber-50 px-2 py-1 text-[8px] font-medium text-amber-700">
//                                     <Sparkles
//                                       size={
//                                         9
//                                       }
//                                     />
//                                     SEO:
//                                     {" "}
//                                     {
//                                       seoPhrase
//                                     }
//                                   </span>
//                                 )}

//                                 {currentDraft && (
//                                   <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[8px] font-medium text-slate-500">
//                                     {currentDraft.length}
//                                     {" "}
//                                     characters
//                                   </span>
//                                 )}

//                               </div>

//                               <div className="flex flex-wrap gap-2">

//                                 {currentDraft && (
//                                   <button
//                                     type="button"
//                                     onClick={() =>
//                                       copyReply(
//                                         review.id,
//                                         currentDraft
//                                       )
//                                     }
//                                     className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[9px] font-semibold text-slate-600 transition-all hover:bg-slate-50 active:scale-[0.98]"
//                                   >
//                                     {copiedId ===
//                                     review.id ? (
//                                       <CheckCircle2
//                                         size={
//                                           11
//                                         }
//                                       />
//                                     ) : (
//                                       <Copy
//                                         size={
//                                           11
//                                         }
//                                       />
//                                     )}

//                                     {copiedId ===
//                                     review.id
//                                       ? "Copied"
//                                       : "Copy reply"}
//                                   </button>
//                                 )}

//                                 {editing ||
//                                 currentDraft ? (
//                                   <button
//                                     type="button"
//                                     onClick={() =>
//                                       saveCustomReply(
//                                         review.id
//                                       )
//                                     }
//                                     disabled={
//                                       busy ||
//                                       !currentDraft.trim()
//                                     }
//                                     className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-[9px] font-semibold text-white transition-all hover:bg-black active:scale-[0.98] disabled:opacity-50"
//                                   >
//                                     {busy ? (
//                                       <RefreshCw
//                                         size={
//                                           11
//                                         }
//                                         className="animate-spin"
//                                       />
//                                     ) : (
//                                       <Check
//                                         size={
//                                           11
//                                         }
//                                       />
//                                     )}

//                                     Save reply
//                                   </button>
//                                 ) : (
//                                   <button
//                                     type="button"
//                                     onClick={() =>
//                                       startEditing(
//                                         review
//                                       )
//                                     }
//                                     className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[9px] font-semibold text-slate-600 transition-all hover:bg-slate-50 active:scale-[0.98]"
//                                   >
//                                     Customize
//                                   </button>
//                                 )}

//                               </div>
//                             </div>

//                             {/* AI tones */}
//                             <div className="mt-3">

//                               <button
//                                 type="button"
//                                 onClick={() =>
//                                   loadVariants(
//                                     review.id
//                                   )
//                                 }
//                                 disabled={
//                                   variantBusy ===
//                                   review.id
//                                 }
//                                 className="inline-flex items-center gap-1.5 text-[9px] font-semibold text-violet-600 transition-colors hover:text-violet-700 disabled:opacity-50"
//                               >
//                                 {variantBusy ===
//                                 review.id ? (
//                                   <RefreshCw
//                                     size={
//                                       11
//                                     }
//                                     className="animate-spin"
//                                   />
//                                 ) : (
//                                   <Wand2
//                                     size={
//                                       11
//                                     }
//                                   />
//                                 )}

//                                 {variants[
//                                   review.id
//                                 ]
//                                   ? "Hide reply styles"
//                                   : "Try different tones"}
//                               </button>

//                             </div>

//                             {variants[
//                               review.id
//                             ] && (
//                               <div className="mt-2 grid gap-2 sm:grid-cols-3">

//                                 {variants[
//                                   review.id
//                                 ].map(
//                                   (
//                                     variant
//                                   ) => (
//                                     <button
//                                       key={
//                                         variant.tone
//                                       }
//                                       type="button"
//                                       onClick={() =>
//                                         applyVariant(
//                                           review.id,
//                                           variant.text
//                                         )
//                                       }
//                                       className="rounded-xl border border-slate-200 bg-white p-3 text-left transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-50/40"
//                                     >
//                                       <span className="flex items-center gap-1 text-[8px] font-semibold text-violet-600">
//                                         {
//                                           variant.emoji
//                                         }
//                                         {" "}
//                                         {
//                                           variant.label
//                                         }
//                                       </span>

//                                       <span className="mt-1.5 block text-[10px] font-medium leading-relaxed text-slate-600">
//                                         {
//                                           variant.text
//                                         }
//                                       </span>
//                                     </button>
//                                   )
//                                 )}

//                               </div>
//                             )}

//                           </div>
//                         </div>

//                         {/* =================================================
//                             POST TO GOOGLE
//                         ================================================== */}

//                         {currentDraft && (
//                           <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-3.5 sm:flex-row sm:items-center sm:justify-between">

//                             <div className="flex items-start gap-2.5">

//                               <div className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white text-[#4285F4] shadow-sm">
//                                 <ExternalLink
//                                   size={
//                                     13
//                                   }
//                                 />
//                               </div>

//                               <div>
//                                 <p className="text-[10px] font-semibold text-slate-800">
//                                   Ready to post on Google
//                                 </p>

//                                 <p className="mt-0.5 text-[8px] font-medium leading-relaxed text-slate-500">
//                                   Review the reply above, then copy it and open Google Business Profile.
//                                 </p>
//                               </div>

//                             </div>

//                             <div className="flex shrink-0 flex-wrap gap-2">

//                               <button
//                                 type="button"
//                                 onClick={() =>
//                                   copyReply(
//                                     review.id,
//                                     currentDraft
//                                   )
//                                 }
//                                 className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[9px] font-semibold text-slate-700 transition-all hover:bg-slate-50 active:scale-[0.98]"
//                               >
//                                 <Copy
//                                   size={
//                                     11
//                                   }
//                                 />
//                                 Copy
//                               </button>

//                               <a
//                                 href="https://business.google.com/reviews"
//                                 target="_blank"
//                                 rel="noreferrer"
//                                 className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#4285F4] px-3.5 py-2 text-[9px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#3578e5] active:scale-[0.98]"
//                               >
//                                 Open Google
//                                 <ExternalLink
//                                   size={
//                                     11
//                                   }
//                                 />
//                               </a>

//                             </div>
//                           </div>
//                         )}

//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               );
//             }
//           )
//         )}

//       </div>
//     </div>
//   );
// }

// function AutomationCenter({
//   settings = {},
//   keywords = [],
//   shopName,
// }) {
//   const [state, setState] =
//     useState(settings || {});

//   const safeState =
//     state || {};

//   const [savingKey, setSavingKey] =
//     useState(null);

//   useEffect(() => {
//     setState(settings || {});
//   }, [settings]);

//   const save = async (
//     patch,
//     key
//   ) => {
//     setSavingKey(key);

//     const previous =
//       safeState;

//     setState((current) => ({
//       ...(current || {}),
//       ...patch,
//     }));

//     try {
//       const response =
//         await fetch(
//           "/api/business/automation",
//           {
//             method: "POST",
//             headers: {
//               "Content-Type":
//                 "application/json",
//             },
//             body:
//               JSON.stringify(
//                 patch
//               ),
//           }
//         );

//       const data =
//         await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data?.error ||
//             "Unable to save automation settings."
//         );
//       }

//       setState((current) => ({
//         ...(current || {}),
//         ...(data.settings || {}),
//       }));
//     } catch (error) {
//       console.error(
//         "AUTOMATION_SAVE_ERROR",
//         error
//       );

//       setState(previous);
//     } finally {
//       window.setTimeout(() => {
//         setSavingKey(null);
//       }, 350);
//     }
//   };

//   const activeRules =
//     [
//       "autoReply",
//       "reviewReminder",
//       "keywordInjection",
//       "sentimentRouting",
//     ].filter(
//       (key) => safeState[key]
//     ).length +
//     (safeState.fullAutopilot
//       ? 1
//       : 0);

//   return (
//     <div className="overflow-hidden rounded-[1.5rem] border border-slate-200/70 bg-white shadow-sm sm:rounded-[2rem]">

//       {/* Header */}
//       <div
//         className={`p-5 sm:p-6 ${
//           safeState.fullAutopilot
//             ? "bg-gradient-to-br from-[#4285F4] to-indigo-700"
//             : "bg-slate-900"
//         }`}
//       >
//         <div className="flex items-center justify-between gap-4">

//           <div className="flex min-w-0 items-center gap-3">

//             <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/10 text-white">
//               <Bot size={21} />
//             </div>

//             <div className="min-w-0">

//               <div className="flex flex-wrap items-center gap-2">

//                 <h3 className="text-sm font-semibold text-white">
//                   Reputation autopilot
//                 </h3>

//                 {safeState.fullAutopilot && (
//                   <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-300/30 bg-emerald-400/15 px-2 py-1 text-[8px] font-medium text-emerald-200">
//                     <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
//                     Running
//                   </span>
//                 )}

//               </div>

//               <p className="mt-1 truncate text-[10px] font-medium text-white/70">
//                 {safeState.fullAutopilot
//                   ? `Automation is active for ${shopName || "your business"}`
//                   : "Automation is paused — reviews need your approval"}
//               </p>

//             </div>
//           </div>

//           <button
//             type="button"
//             onClick={() =>
//               save(
//                 {
//                   fullAutopilot:
//                     !safeState.fullAutopilot,
//                 },
//                 "fullAutopilot"
//               )
//             }
//             aria-label="Toggle reputation autopilot"
//             className={`relative h-8 w-14 shrink-0 rounded-full transition-colors ${
//               safeState.fullAutopilot
//                 ? "bg-emerald-400"
//                 : "bg-white/20"
//             }`}
//           >
//             <span
//               className={`absolute top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md transition-all ${
//                 safeState.fullAutopilot
//                   ? "left-7"
//                   : "left-1"
//               }`}
//             >
//               {savingKey ===
//                 "fullAutopilot" && (
//                 <Loader2
//                   size={12}
//                   className="animate-spin text-slate-400"
//                 />
//               )}
//             </span>
//           </button>

//         </div>

//         <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">

//           {[
//             {
//               title: "Detect",
//               sub: "new reviews",
//               icon: <Activity size={13} />,
//             },
//             {
//               title: "Draft",
//               sub: "AI response",
//               icon: <Sparkles size={13} />,
//             },
//             {
//               title: "Customize",
//               sub: "owner review",
//               icon: <Wand2 size={13} />,
//             },
//             {
//               title: "Publish",
//               sub: "via Google",
//               icon: <ExternalLink size={13} />,
//             },
//           ].map(
//             (item) => (
//               <div
//                 key={item.title}
//                 className="rounded-xl border border-white/10 bg-white/10 px-2.5 py-2.5 text-center"
//               >
//                 <div className="mb-1 flex justify-center text-white/90">
//                   {item.icon}
//                 </div>

//                 <p className="text-[9px] font-semibold text-white">
//                   {item.title}
//                 </p>

//                 <p className="mt-0.5 text-[7px] font-medium text-white/60">
//                   {item.sub}
//                 </p>
//               </div>
//             )
//           )}

//         </div>
//       </div>

//       {/* Rules */}
//       <div className="p-5 sm:p-6">

//         <div className="mb-3 flex items-center justify-between">

//           <h4 className="flex items-center gap-1.5 text-[9px] font-medium text-slate-400">
//             <Zap size={12} />
//             Automation rules
//           </h4>

//           <span className="rounded-lg bg-slate-100 px-2 py-1 text-[8px] font-medium text-slate-500">
//             {activeRules} active
//           </span>

//         </div>

//         <div className="divide-y divide-slate-100">

//           {[
//             {
//               key: "autoReply",
//               title: "AI reply drafts",
//               desc: "Generate a suggested response for new customer reviews.",
//               icon: <Bot size={14} />,
//             },
//             {
//               key: "reviewReminder",
//               title: "Review reminders",
//               desc: "Follow up with customers after their visit.",
//               icon: <Bell size={14} />,
//             },
//             {
//               key: "keywordInjection",
//               title: "SEO phrases",
//               desc: "Use your selected business phrases in reply drafts.",
//               icon: <Sparkles size={14} />,
//             },
//             {
//               key: "sentimentRouting",
//               title: "Sentiment routing",
//               desc: "Route sensitive reviews for owner attention.",
//               icon: <ShieldAlert size={14} />,
//             },
//           ].map(
//             (rule) => (
//               <div
//                 key={rule.key}
//                 className="flex items-center gap-3 py-3"
//               >

//                 <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600">
//                   {rule.icon}
//                 </div>

//                 <div className="min-w-0 flex-1">

//                   <p className="text-xs font-semibold text-slate-800">
//                     {rule.title}
//                   </p>

//                   <p className="mt-0.5 text-[9px] font-medium leading-relaxed text-slate-400">
//                     {rule.desc}
//                   </p>

//                 </div>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     save(
//                       {
//                         [rule.key]:
//                           !safeState[
//                             rule.key
//                           ],
//                       },
//                       rule.key
//                     )
//                   }
//                   className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
//                     safeState[
//                       rule.key
//                     ]
//                       ? "bg-emerald-500"
//                       : "bg-slate-200"
//                   }`}
//                 >
//                   <span
//                     className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
//                       safeState[
//                         rule.key
//                       ]
//                         ? "left-[1.375rem]"
//                         : "left-0.5"
//                     }`}
//                   >
//                     {savingKey ===
//                       rule.key && (
//                       <span className="grid h-full w-full place-items-center">
//                         <Loader2
//                           size={10}
//                           className="animate-spin text-slate-400"
//                         />
//                       </span>
//                     )}
//                   </span>
//                 </button>

//               </div>
//             )
//           )}

//         </div>


//       </div>
//     </div>
//   );
// }
// function AutomationLog({
//   initialEvents = [],
//   onRefresh,
// }) {
//   const [events, setEvents] =
//     useState(initialEvents || []);

//   const [running, setRunning] =
//     useState(false);

//   const [summary, setSummary] =
//     useState(null);

//   useEffect(() => {
//     setEvents(
//       initialEvents || []
//     );
//   }, [initialEvents]);

//   const runEngine =
//     async () => {
//       setRunning(true);
//       setSummary(null);

//       try {
//         const response =
//           await fetch(
//             "/api/automation/run",
//             {
//               method: "POST",
//             }
//           );

//         const data =
//           await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data?.error ||
//               "Automation engine failed."
//           );
//         }

//         setEvents(
//           data.events || []
//         );

//         setSummary(
//           data.replied > 0
//             ? `Engine replied to ${
//                 data.replied
//               } review${
//                 data.replied === 1
//                   ? ""
//                   : "s"
//               } · ${
//                 data.actions || 0
//               } rules applied`
//             : `${
//                 data.actions || 0
//               } rules applied — nothing needed a reply`
//         );

//         window.setTimeout(
//           () => {
//             setSummary(null);
//           },
//           5000
//         );

//         if (onRefresh) {
//           await onRefresh();
//         }
//       } catch (error) {
//         console.error(
//           "AUTOMATION_ENGINE_ERROR:",
//           error
//         );

//         setSummary(
//           error?.message ||
//             "Unable to run automation."
//         );
//       } finally {
//         setRunning(false);
//       }
//     };

//   const TYPE_META = {
//     AI_REPLY: {
//       icon: <Bot size={14} />,
//       cls: "border-violet-100 bg-violet-50 text-violet-600",
//     },

//     REMINDER: {
//       icon: <Bell size={14} />,
//       cls: "border-blue-100 bg-blue-50 text-[#4285F4]",
//     },

//     DRY_SPELL: {
//       icon: <ShieldAlert size={14} />,
//       cls: "border-amber-100 bg-amber-50 text-amber-600",
//     },

//     FESTIVAL: {
//       icon: <PartyPopper size={14} />,
//       cls: "border-pink-100 bg-pink-50 text-pink-600",
//     },

//     SHIELD_ALERT: {
//       icon: <Siren size={14} />,
//       cls: "border-rose-100 bg-rose-50 text-rose-500",
//     },

//     DIGEST: {
//       icon: <FileText size={14} />,
//       cls: "border-slate-200 bg-slate-100 text-slate-600",
//     },
//   };

//   const STATUS_META = {
//     done: {
//       icon: <CheckCircle2 size={11} />,
//       cls: "text-emerald-600",
//       label: "done",
//     },

//     queued: {
//       icon: <Clock size={11} />,
//       cls: "text-amber-600",
//       label: "queued",
//     },

//     skipped: {
//       icon: <MinusCircle size={11} />,
//       cls: "text-slate-400",
//       label: "skipped",
//     },
//   };

//   return (
//     <div className="overflow-hidden rounded-[1.5rem] border border-slate-200/70 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">

//       {/* Header */}
//       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

//         <div className="flex min-w-0 items-center gap-3">

//           <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-slate-900 text-white">
//             <History size={19} />
//           </div>

//           <div className="min-w-0">

//             <h3 className="text-sm font-semibold tracking-tight text-slate-900">
//               Automation activity
//             </h3>

//             <p className="mt-0.5 text-[9px] font-medium text-slate-400">
//               See what BrandSync did for your reputation
//             </p>

//           </div>
//         </div>

//         <button
//           type="button"
//           onClick={runEngine}
//           disabled={running}
//           className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-[10px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-black active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
//         >
//           {running ? (
//             <RefreshCw
//               size={13}
//               className="animate-spin"
//             />
//           ) : (
//             <Play size={13} />
//           )}

//           {running
//             ? "Running..."
//             : "Run engine"}
//         </button>

//       </div>

//       {/* Summary */}
//       {summary && (
//         <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3.5 py-3 text-[9px] font-medium text-emerald-700">
//           <CheckCircle2
//             size={13}
//             className="mt-0.5 shrink-0"
//           />
//           <span>
//             {summary}
//           </span>
//         </div>
//       )}

//       {/* Empty */}
//       {events.length === 0 ? (
//         <div className="py-10 text-center">

//           <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-slate-50">
//             <Bot
//               size={20}
//               className="text-slate-300"
//             />
//           </div>

//           <p className="mt-3 text-xs font-semibold text-slate-600">
//             No automation activity yet
//           </p>

//           <p className="mt-1 text-[9px] font-medium leading-relaxed text-slate-400">
//             Run the engine to see automation activity here.
//           </p>

//         </div>
//       ) : (
//         <div className="relative mt-5">

//           {/* Timeline */}
//           <div className="absolute bottom-2 left-[15px] top-2 w-px bg-slate-100" />

//           <div className="max-h-[340px] space-y-1 overflow-y-auto pr-1">

//             {events.map(
//               (event, index) => {
//                 const meta =
//                   TYPE_META[
//                     event.type
//                   ] ||
//                   TYPE_META.DIGEST;

//                 const status =
//                   STATUS_META[
//                     event.status
//                   ] ||
//                   STATUS_META.done;

//                 return (
//                   <div
//                     key={
//                       event.id ??
//                       index
//                     }
//                     className="relative flex items-start gap-3 py-2.5"
//                   >

//                     {/* Icon */}
//                     <div
//                       className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-xl border bg-white ${meta.cls}`}
//                     >
//                       {meta.icon}
//                     </div>

//                     {/* Content */}
//                     <div className="min-w-0 flex-1 pt-0.5">

//                       <div className="flex flex-wrap items-center gap-2">

//                         <span className="text-xs font-semibold tracking-tight text-slate-900">
//                           {event.title ||
//                             "Automation action"}
//                         </span>

//                         <span
//                           className={`inline-flex items-center gap-1 text-[8px] font-medium ${status.cls}`}
//                         >
//                           {
//                             status.icon
//                           }

//                           {
//                             status.label
//                           }
//                         </span>

//                       </div>

//                       {event.detail && (
//                         <p className="mt-0.5 text-[9px] font-medium leading-relaxed text-slate-400">
//                           {
//                             event.detail
//                           }
//                         </p>
//                       )}

//                     </div>

//                     <span className="shrink-0 pt-1 text-[8px] font-medium text-slate-300">
//                       {timeAgo(
//                         event.createdAt
//                       )}
//                     </span>

//                   </div>
//                 );
//               }
//             )}

//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function PrivateFeedbackPanel({
//   initialFeedback = [],
//   locationsById = {},
// }) {
//   const [items, setItems] =
//     useState(initialFeedback || []);

//   const [busyId, setBusyId] =
//     useState(null);

//   useEffect(() => {
//     setItems(
//       initialFeedback || []
//     );
//   }, [initialFeedback]);

//   const openCount =
//     items.filter(
//       (item) => !item.resolved
//     ).length;

//   const toggleResolved =
//     async (item) => {
//       setBusyId(item.id);

//       const nextResolved =
//         !item.resolved;

//       try {
//         const response =
//           await fetch(
//             "/api/feedback/resolve",
//             {
//               method: "POST",

//               headers: {
//                 "Content-Type":
//                   "application/json",
//               },

//               body: JSON.stringify({
//                 id: item.id,
//                 resolved:
//                   nextResolved,
//               }),
//             }
//           );

//         if (!response.ok) {
//           throw new Error(
//             "Unable to update feedback."
//           );
//         }

//         setItems(
//           (previous) =>
//             previous.map(
//               (feedback) =>
//                 feedback.id ===
//                 item.id
//                   ? {
//                       ...feedback,
//                       resolved:
//                         nextResolved,
//                     }
//                   : feedback
//             )
//         );
//       } catch (error) {
//         console.error(
//           "PRIVATE_FEEDBACK_ERROR:",
//           error
//         );
//       } finally {
//         setBusyId(null);
//       }
//     };

//   return (
//     <div className="overflow-hidden rounded-[1.5rem] border border-slate-200/70 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-6">

//       {/* Header */}
//       <div className="flex items-start justify-between gap-3">

//         <div className="flex min-w-0 items-center gap-3">

//           <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-rose-100 bg-rose-50 text-rose-500">
//             <ShieldCheck
//               size={20}
//             />
//           </div>

//           <div className="min-w-0">

//             <div className="flex flex-wrap items-center gap-2">

//               <h3 className="text-sm font-semibold tracking-tight text-slate-900">
//                 Private feedback
//               </h3>

//               {openCount > 0 && (
//                 <span className="rounded-lg border border-rose-100 bg-rose-50 px-2 py-1 text-[8px] font-semibold text-rose-500">
//                   {openCount} open
//                 </span>
//               )}

//             </div>

//             <p className="mt-0.5 text-[9px] font-medium leading-relaxed text-slate-400">
//               Lower-rated feedback handled privately before it reaches Google.
//             </p>

//           </div>
//         </div>

//         <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-1 text-[8px] font-medium text-slate-400">
//           1–3★
//         </span>

//       </div>

//       {/* Empty state */}
//       {items.length === 0 ? (
//         <div className="py-10 text-center">

//           <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-50">
//             <CheckCircle2
//               size={22}
//               className="text-emerald-400"
//             />
//           </div>

//           <p className="mt-3 text-xs font-semibold text-slate-700">
//             No private complaints
//           </p>

//           <p className="mt-1 text-[9px] font-medium leading-relaxed text-slate-400">
//             Your Reputation Shield has no unresolved feedback.
//           </p>

//         </div>
//       ) : (
//         <div className="mt-5 space-y-2.5">

//           {items.map((item) => (
//             <div
//               key={item.id}
//               className={`rounded-2xl border p-4 transition-all ${
//                 item.resolved
//                   ? "border-slate-100 bg-slate-50/50 opacity-70"
//                   : "border-rose-100 bg-rose-50/40"
//               }`}
//             >

//               <div className="flex items-start gap-3">

//                 {/* Status icon */}
//                 <div
//                   className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
//                     item.resolved
//                       ? "bg-slate-200 text-slate-500"
//                       : "bg-rose-100 text-rose-500"
//                   }`}
//                 >
//                   {item.resolved ? (
//                     <CheckCircle2
//                       size={15}
//                     />
//                   ) : (
//                     <MessageCircleWarning
//                       size={15}
//                     />
//                   )}
//                 </div>

//                 {/* Content */}
//                 <div className="min-w-0 flex-1">

//                   <div className="flex flex-wrap items-center gap-2">

//                     <Stars
//                       rating={
//                         item.rating
//                       }
//                       size={11}
//                     />

//                     <span className="text-[9px] font-medium text-slate-400">
//                       {timeAgo(
//                         item.createdAt
//                       )}
//                     </span>

//                     <span className="text-[9px] font-medium text-slate-400">
//                       ·{" "}
//                       {locationsById?.[
//                         item.locationId
//                       ] ||
//                         "Branch"}
//                     </span>

//                   </div>

//                   {item.feedback && (
//                     <p className="mt-2 text-[11px] font-medium leading-relaxed text-slate-700">
//                       {item.feedback}
//                     </p>
//                   )}

//                   {/* Customer phone */}
//                   {item.customerPhone && (
//                     <a
//                       href={`https://wa.me/${String(
//                         item.customerPhone
//                       ).replace(
//                         /[^\d]/g,
//                         ""
//                       )}`}
//                       target="_blank"
//                       rel="noreferrer"
//                       className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-2.5 py-1.5 text-[9px] font-semibold text-emerald-600 transition-all hover:bg-emerald-100 active:scale-[0.98]"
//                     >
//                       <Phone
//                         size={11}
//                       />
//                       Contact customer
//                       <ExternalLink
//                         size={10}
//                       />
//                     </a>
//                   )}

//                 </div>

//                 {/* Resolve */}
//                 <button
//                   type="button"
//                   onClick={() =>
//                     toggleResolved(
//                       item
//                     )
//                   }
//                   disabled={
//                     busyId === item.id
//                   }
//                   className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[9px] font-semibold transition-all active:scale-[0.98] disabled:opacity-50 ${
//                     item.resolved
//                       ? "border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
//                       : "bg-slate-900 text-white hover:bg-black"
//                   }`}
//                 >
//                   {busyId ===
//                   item.id ? (
//                     <RefreshCw
//                       size={11}
//                       className="animate-spin"
//                     />
//                   ) : item.resolved ? (
//                     <RotateCcw
//                       size={11}
//                     />
//                   ) : (
//                     <CheckCircle2
//                       size={11}
//                     />
//                   )}

//                   {item.resolved
//                     ? "Reopen"
//                     : "Resolve"}
//                 </button>

//               </div>
//             </div>
//           ))}

//         </div>
//       )}

//     </div>
//   );
// }



// /* ══════════════════════════════ 10. SKELETON ══════════════════════════════ */

// function Skeleton() {
//   return (
//     <div className="w-full max-w-8xl mx-auto px-5 sm:px-0 space-y-6 animate-pulse font-['Poppins',sans-serif]">
//       <div className="h-12 bg-white rounded-2xl border border-slate-200" />
//       <div className="h-64 bg-white rounded-3xl border border-slate-200" />
//       <div className="h-36 bg-slate-200/70 rounded-3xl" />
//       <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
//         <div className="xl:col-span-7 h-60 bg-white rounded-3xl border border-slate-200" />
//         <div className="xl:col-span-5 h-60 bg-white rounded-3xl border border-slate-200" />
//       </div>
//       <div className="h-80 bg-white rounded-3xl border border-slate-200" />
//     </div>
//   );
// }

// /* ══════════════════════════════ 11. THE PAGE ══════════════════════════════ */

// export default function ReviewsDashboard() {
  
//   const [data, setData] = useState(null);
//   const [error, setError] = useState(null);
//   const [toast, setToast] = useState(null);

//   // ... inside your component:
//   const router = useRouter();
//   const [isAutomating, setIsAutomating] = useState(false);
//   const [setupMessage, setSetupMessage] = useState("");

//   const handleMagicSetupAndSync = async () => {
//     setIsAutomating(true);
//     setSetupMessage("Finding your Google Location...");
    
//     try {
//       // Step 1: Auto-Link the Location to the Database
//       const linkResponse = await fetch("/api/google/locations/auto-link", { method: "POST" });
//       const linkData = await linkResponse.json();

//       if (!linkResponse.ok) {
//         throw new Error(linkData.error || "Failed to auto-link location.");
//       }

//       setSetupMessage(`Linked: ${linkData.message}. Syncing reviews now...`);

//       // Step 2: Now that it's linked, instantly trigger the Review Sync!
//       const syncResponse = await fetch("/api/google/reviews/sync", { method: "POST" });
//       const syncData = await syncResponse.json();

//       if (!syncResponse.ok) {
//         throw new Error(syncData.error || "Failed to sync reviews.");
//       }

//       setSetupMessage(`Success! Synced ${syncData.newReviewsCount} new reviews.`);
      
//       // Refresh the page to show the new reviews
//       setTimeout(() => {
//         setSetupMessage("");
//         router.refresh();
//       }, 3000);

//     } catch (error) {
//       console.error("MAGIC_SETUP_ERROR:", error);
//       setSetupMessage(`❌ Error: ${error.message}`);
//     } finally {
//       setIsAutomating(false);
//     }
//   };


//   const load = useCallback(async () => {
//     try {
//       setError(null);
//       const res = await fetch("/api/dashboard", { cache: "no-store" });

//       if (res.status === 401) { window.location.href = "/"; return; }

//       const contentType = res.headers.get("content-type") || "";
//       if (!contentType.includes("application/json")) {
//         throw new Error(
//           res.status === 404
//             ? "MISSING_ROUTE"
//             : `Server returned ${res.status} (${contentType || "unknown type"}) instead of JSON.`
//         );
//       }

//       const json = await res.json();
//       if (!res.ok) throw new Error(json.error || `Request failed (${res.status})`);
//       setData(json);
//     } catch (e) {
//       setError(e.message === "Failed to fetch" ? "Can't reach the server — is it running?" : e.message);
//     }
//   }, []);

//   useEffect(() => { load(); }, [load]);

//   const showToast = useCallback((msg) => {
//     setToast(msg);
//     setTimeout(() => setToast(null), 2800);
//   }, []);

//   if (error) {
//     const missingRoute = error === "MISSING_ROUTE";

    
//     return (
//       <div className="min-h-[60vh] flex items-center justify-center px-5 py-10 font-['Poppins',sans-serif]">
//         <div className="p-7 bg-white rounded-3xl border border-slate-200/60 shadow-sm max-w-lg w-full">
//           <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-4">
//             <AlertTriangle size={26} className="text-rose-500" />
//           </div>
//           <h2 className="text-lg font-bold text-slate-900 tracking-tight mb-1.5">
//             {missingRoute ? "Missing API route" : "Couldn't load dashboard"}
//           </h2>

//           {missingRoute ? (
//             <>
//               <p className="text-sm text-slate-500 font-medium leading-relaxed">
//                 This page loads its data from <span className="font-bold text-slate-700">/api/dashboard</span>, which
//                 returned a 404. Create this file and reload:
//               </p>
//               <pre className="mt-3 bg-slate-900 text-slate-100 text-[11px] font-mono px-4 py-3 rounded-xl overflow-x-auto">

//               </pre>
//               <p className="text-[11px] text-slate-400 font-medium mt-3 leading-relaxed">
//                 It&apos;s the only file this dashboard needs besides itself — it returns the business, locations,
//                 QR codes, reviews, funnel, insights and AI digest in one JSON payload.
//               </p>
//             </>
//           ) : (
//             <p className="text-sm text-slate-500 font-medium leading-relaxed">{error}</p>
//           )}

//           <button onClick={load} className="mt-5 inline-flex items-center gap-2 bg-[#4285F4] text-white px-5 py-3 rounded-xl font-bold text-sm active:scale-95 transition-transform hover:bg-blue-600">
//             <RefreshCw size={15} /> Try again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!data) return <Skeleton />;

//   if (!data.business) {
//     return (
//       <div className="h-[60vh] flex items-center justify-center px-5 font-['Poppins',sans-serif]">
//         <div className="text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-200/60 max-w-sm w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
//           <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5"><Settings size={32} className="text-[#4285F4]" /></div>
//           <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-2">Setup Required</h2>
//           <p className="text-sm text-slate-500 mb-6 font-medium">Please complete your business setup first to unlock reviews.</p>
//           <Link href="/dashboard/settings" className="w-full flex items-center justify-center gap-2 bg-[#4285F4] text-white px-6 py-3.5 rounded-xl font-bold hover:bg-blue-600 transition-colors active:scale-95">
//             Go to Settings <ChevronRight size={18} />
//           </Link>
//         </div>
//       </div>
//     );
//   }
//   const business    = data.business    || {};
//   const locations   = Array.isArray(data.locations)   ? data.locations   : [];
//   const locationsById = data.locationsById || {};
//   const qrLocations = Array.isArray(data.locations) ? data.locations : [];
//   const reviews     = Array.isArray(data.reviews)     ? data.reviews     : [];
//   const feedback    = Array.isArray(data.feedback)    ? data.feedback    : [];
//   const crm         = Array.isArray(data.crm)         ? data.crm         : [];
//   const events      = Array.isArray(data.events)      ? data.events      : [];
//   const keywords    = Array.isArray(data.keywords)    ? data.keywords    : [];

//   const funnel = {
//     taps:      data.funnel?.taps      || { total: 0, today: 0 },
//     submitted: data.funnel?.submitted || { total: 0, today: 0 },
//     shielded:  data.funnel?.shielded  || { total: 0, today: 0 },
//   };

//   const insights = {
//     averageRating: data.insights?.averageRating ?? "—",
//     responseRate:  data.insights?.responseRate  ?? 0,
//     conversion:    data.insights?.conversion    ?? 0,
//     unresolved:    data.insights?.unresolved    ?? 0,
//     topSource:     data.insights?.topSource     ?? null,
//     placements:    Array.isArray(data.insights?.placements) ? data.insights.placements : [],
//     chips:         Array.isArray(data.insights?.chips)      ? data.insights.chips      : [],
//   };

//   // Digest must always have every field that AiInsights destructures
//   const digest = {
//     headline:       data.digest?.headline       || "Engine Ready",
//     narrative:      data.digest?.narrative      || "Autopilot is configured and ready.",
//     stats: {
//       thisWeek:     data.digest?.stats?.thisWeek     ?? 0,
//       avgNow:       data.digest?.stats?.avgNow       ?? "—",
//       ratingDelta:  data.digest?.stats?.ratingDelta  ?? 0,
//       responseRate: data.digest?.stats?.responseRate ?? 0,
//       unresolved:   data.digest?.stats?.unresolved   ?? 0,
//     },
//     sentiment: {
//       positivePct: data.digest?.sentiment?.positivePct ?? 0,
//       neutralPct:  data.digest?.sentiment?.neutralPct  ?? 0,
//       negativePct: data.digest?.sentiment?.negativePct ?? 0,
//     },
//     distribution:    Array.isArray(data.digest?.distribution)    ? data.digest.distribution    : [5,4,3,2,1].map((s) => ({ star: s, count: 0 })),
//     topics:          Array.isArray(data.digest?.topics)          ? data.digest.topics          : [],
//     trend:           Array.isArray(data.digest?.trend)           ? data.digest.trend           : ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => ({ date: d, count: 0 })),
//     recommendations: Array.isArray(data.digest?.recommendations) ? data.digest.recommendations : [],
//   };

//   const shopName    = business.businessName || "Our Business";
//   const seoPhrase   = keywords[0] || "local business";
//   const pendingCount = reviews.filter((r) => r.status === "pending").length;

//   return (
//     <div className="w-full max-w-7xl mx-auto px-5 sm:px-0 space-y-6 lg:space-y-8 animate-in fade-in duration-500 font-['Poppins',sans-serif]">

//       {/* Toast */}
//       {toast && (
//         <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[110] bg-slate-900 text-white text-xs font-base px-4 py-2.5 rounded-xl shadow-xl animate-in slide-in-from-top-4 flex items-center gap-2">
//           <CheckCircle2 size={14} className="text-emerald-400" /> {toast}
//         </div>
//       )}

//       {/* MOBILE HEADER */}
//       <div className="md:hidden sticky top-0 bg-[#f8fafc]/80 backdrop-blur-xl z-40 pb-3 pt-3 mb-4 -mx-5 px-5 border-b border-slate-200/50">
//         <h1 className="text-xl font-bold text-slate-900 tracking-tight">Command Center</h1>
//         <p className="text-xs font-medium text-slate-500 mt-0.5">Manage your reputation across platforms</p>
//       </div>

//       <CommandPalette locations={locations} pendingCount={pendingCount} onRefresh={load} />

//       <AiInsights
//   reviews={reviews}
//   funnel={funnel}
//   insights={insights}
//   onRefresh={load}
// />


// {/* =================================================
//     REVIEW QR PERFORMANCE
// ================================================== */}
// <Section
//   icon={<QrCode size={18} />}
//   iconBg="bg-slate-900 text-white"
//   title="Review QR Performance"
// >
//   <QrPerformanceCard
//     locations={qrLocations}
//     funnel={funnel}
//     funnelByLocation={
//       data.funnelByLocation || {}
//     }
//   />
// </Section>

// {/* =================================================
//           1-CLICK GOOGLE AUTOPILOT SETUP
//       ================================================== */}
//       <div className="mb-6 rounded-[1.5rem] border border-emerald-100 bg-emerald-50/30 p-5 sm:p-6">
//         <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
//               <Zap size={16} className="text-emerald-500 fill-emerald-500" />
//               1-Click Autopilot Setup
//             </h3>
//             <p className="mt-1 text-[11px] text-slate-500 max-w-md">
//               Automatically detect your Google Location ID, save it to your database, and pull in your latest reviews instantly.
//             </p>
//           </div>

//           <button
//             type="button"
//             onClick={handleMagicSetupAndSync}
//             disabled={isAutomating}
//             className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-60 shrink-0"
//           >
//             {isAutomating ? (
//               <Loader2 size={14} className="animate-spin" />
//             ) : setupMessage.includes("Success") ? (
//               <CheckCircle2 size={14} />
//             ) : (
//               <RefreshCw size={14} />
//             )}
//             {isAutomating ? "Automating..." : "Auto-Link & Sync Reviews"}
//           </button>
//         </div>

//         {/* Live Status Updates */}
//         {setupMessage && (
//           <div className={`mt-4 rounded-xl border px-4 py-3 text-xs font-medium ${
//             setupMessage.includes("❌") 
//               ? "border-rose-100 bg-rose-50 text-rose-600" 
//               : "border-emerald-200 bg-emerald-100/50 text-emerald-700"
//           }`}>
//             {setupMessage}
//           </div>
//         )}
//       </div>




// {/* =================================================
//     REPUTATION AUTOPILOT
// ================================================= */}
// <Section
//   icon={<Bot size={18} />}
//   iconBg="bg-violet-100 text-violet-600"
//   title="Reputation Autopilot"
// >
//   <div className="space-y-5">

//     {/* Automation settings */}
//     {/* <AutomationCenter
//       settings={business.settings}
//       keywords={keywords}
//       shopName={shopName}
//     /> */}

//     {/* Customer Google reviews + reply workspace */}
//     <ReviewInbox
//       initialReviews={reviews}
//       seoPhrase={seoPhrase}
//       locationsById={locationsById}
//       onToast={showToast}
//     />

//     {/* Internal automation + private feedback */}
//     <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-2">

//       {/* <AutomationLog
//         initialEvents={events}
//         onRefresh={load}
//       /> */}

//       <PrivateFeedbackPanel
//         initialFeedback={feedback}
//         locationsById={locationsById}
//       />

//     </div>

//   </div>
// </Section>


//     </div>
//   );
// }
"use client";

import {
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import {
  MapPin,
  ExternalLink,
  Sparkles,
  QrCode,
  ShieldCheck,
  Settings,
  Check,
  ChevronRight,
  Bot,
  TrendingUp,
  TrendingDown,
  Minus,
  Star,
  CheckCircle2,
  Copy,
  RefreshCw,
  MessageSquareReply,
  Clock,
  Brain,
  AlertTriangle,
  CircleCheck,
  Lightbulb,
  Inbox,
  Loader2,
  Play,
  Search,
  Command,
  CornerDownLeft,
} from "lucide-react";

/* =========================================================
   HELPERS
========================================================= */

function safeArray(value) {
  return Array.isArray(value)
    ? value
    : [];
}

function safeObject(value) {
  return value &&
    typeof value === "object" &&
    !Array.isArray(value)
    ? value
    : {};
}

function getInitial(name) {
  const value = String(
    name || "G"
  ).trim();

  return (
    value.charAt(0) ||
    "G"
  ).toUpperCase();
}

function timeAgo(value) {
  if (!value) {
    return "";
  }

  const timestamp =
    new Date(value).getTime();

  if (!Number.isFinite(timestamp)) {
    return "";
  }

  const minutes = Math.floor(
    (Date.now() - timestamp) /
      60000
  );

  if (minutes < 1) {
    return "just now";
  }

  if (minutes < 60) {
    return `${minutes}m ago`;
  }

  const hours = Math.floor(
    minutes / 60
  );

  if (hours < 24) {
    return `${hours}h ago`;
  }

  return `${Math.floor(
    hours / 24
  )}d ago`;
}

function normalizeLiveGoogleReview(
  review
) {
  if (
    !review ||
    typeof review !== "object"
  ) {
    return null;
  }

  const rating = Number(
    review?.rating ??
      review?.starRating ??
      0
  );

  const createdAt =
    review?.createdAt ||
    review?.createTime ||
    review?.updateTime ||
    new Date().toISOString();

  const replyText =
    review?.replyText ||
    review?.reply?.comment ||
    null;

  return {
    ...review,

    id:
      review?.id ||
      review?.googleReviewId ||
      review?.name ||
      `google-${createdAt}`,

    googleReviewId:
      review?.googleReviewId ||
      review?.id ||
      null,

    customerName:
      review?.customerName ||
      review?.reviewer
        ?.displayName ||
      "Google Customer",

    customerPhoto:
      review?.customerPhoto ||
      review?.reviewer
        ?.profilePhotoUrl ||
      null,

    rating:
      Number.isFinite(rating)
        ? rating
        : 0,

    text:
      review?.text ||
      review?.reviewText ||
      review?.comment ||
      "",

    reviewText:
      review?.reviewText ||
      review?.text ||
      review?.comment ||
      "",

    createdAt,

    createTime:
      review?.createTime ||
      createdAt,

    updateTime:
      review?.updateTime ||
      createdAt,

    replyText,

    status:
      review?.status ||
      (replyText
        ? "replied"
        : "pending"),

    source: "google",
  };
}

/* =========================================================
   STARS
========================================================= */

function Stars({
  rating,
  size = 13,
}) {
  const value =
    Number(rating) || 0;

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(
        (index) => (
          <Star
            key={index}
            size={size}
            className={
              index <= value
                ? "fill-amber-400 text-amber-400"
                : "fill-slate-200 text-slate-200"
            }
          />
        )
      )}
    </div>
  );
}

/* =========================================================
   SECTION
========================================================= */

function Section({
  icon,
  iconBg,
  title,
  children,
}) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
          <div
            className={`rounded-lg p-1.5 ${iconBg}`}
          >
            {icon}
          </div>

          {title}
        </h2>
      </div>

      {children}
    </section>
  );
}

/* =========================================================
   COMMAND PALETTE
========================================================= */

function CommandPalette({
  locations = [],
  pendingCount = 0,
  onRefresh,
}) {
  const router =
    useRouter();

  const [open, setOpen] =
    useState(false);

  const [query, setQuery] =
    useState("");

  const [cursor, setCursor] =
    useState(0);

  const [busy, setBusy] =
    useState(null);

  const run = useCallback(
    async (
      endpoint,
      key
    ) => {
      setBusy(key);

      try {
        const response =
          await fetch(
            endpoint,
            {
              method: "POST",
            }
          );

        if (!response.ok) {
          throw new Error(
            "Command failed."
          );
        }

        await onRefresh?.();

        setOpen(false);
      } catch (error) {
        console.error(
          "COMMAND_ERROR:",
          error
        );
      } finally {
        setBusy(null);
      }
    },
    [onRefresh]
  );

  const commands = useMemo(
    () => [
      {
        id: "reply-all",
        group: "AI Actions",
        icon: (
          <Sparkles size={15} />
        ),
        title:
          "AI Reply to all pending",
        hint: `${pendingCount} waiting`,
        action: () =>
          run(
            "/api/reviews/reply-all",
            "reply-all"
          ),
      },

      {
        id: "run-engine",
        group: "AI Actions",
        icon: (
          <Play size={15} />
        ),
        title:
          "Run automation engine",
        hint: "apply all rules",
        action: () =>
          run(
            "/api/automation/run",
            "run-engine"
          ),
      },

      {
        id: "digest",
        group: "AI Actions",
        icon: (
          <Brain size={15} />
        ),
        title:
          "Regenerate AI report",
        hint: "fresh insights",
        action: () =>
          run(
            "/api/insights/digest",
            "digest"
          ),
      },

      {
        id: "qr",
        group: "Navigate",
        icon: (
          <QrCode size={15} />
        ),
        title:
          "Open Standee Studio",
        action: () => {
          router.push(
            "/dashboard/reviews/qr-manager"
          );

          setOpen(false);
        },
      },

      {
        id: "settings",
        group: "Navigate",
        icon: (
          <Settings size={15} />
        ),
        title:
          "Business settings",
        action: () => {
          router.push(
            "/dashboard/settings"
          );

          setOpen(false);
        },
      },

      ...locations.flatMap(
        (location) => [
          {
            id: `qr-${location.id}`,
            group: "Locations",
            icon: (
              <QrCode size={15} />
            ),
            title: `QR for ${
              location.name ||
              "Location"
            }`,
            action: () => {
              router.push(
                `/dashboard/reviews/qr-manager?location=${location.id}`
              );

              setOpen(false);
            },
          },

          {
            id: `preview-${location.id}`,
            group: "Locations",
            icon: (
              <ExternalLink
                size={15}
              />
            ),
            title: `Preview gateway · ${
              location.name ||
              "Location"
            }`,
            action: () => {
              window.open(
                `/review/${location.id}`,
                "_blank"
              );

              setOpen(false);
            },
          },
        ]
      ),
    ],
    [
      locations,
      pendingCount,
      router,
      run,
    ]
  );

  const filtered =
    useMemo(() => {
      const value =
        query.trim().toLowerCase();

      if (!value) {
        return commands;
      }

      return commands.filter(
        (command) =>
          command.title
            .toLowerCase()
            .includes(value) ||
          command.group
            .toLowerCase()
            .includes(value)
      );
    }, [
      commands,
      query,
    ]);

  const grouped =
    useMemo(() => {
      const result = {};

      for (const command of filtered) {
        const group =
          command.group;

        if (!result[group]) {
          result[group] = [];
        }

        result[group].push(
          command
        );
      }

      return result;
    }, [filtered]);

  useEffect(() => {
    const handleKeyDown =
      (event) => {
        if (
          (event.metaKey ||
            event.ctrlKey) &&
          event.key.toLowerCase() ===
            "k"
        ) {
          event.preventDefault();

          setOpen(
            (previous) =>
              !previous
          );

          setQuery("");
          setCursor(0);
        }

        if (
          event.key ===
          "Escape"
        ) {
          setOpen(false);
        }
      };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleNavigation =
      (event) => {
        if (
          event.key ===
          "ArrowDown"
        ) {
          event.preventDefault();

          setCursor(
            (value) =>
              Math.min(
                value + 1,
                Math.max(
                  filtered.length -
                    1,
                  0
                )
              )
          );
        }

        if (
          event.key ===
          "ArrowUp"
        ) {
          event.preventDefault();

          setCursor(
            (value) =>
              Math.max(
                value - 1,
                0
              )
          );
        }

        if (
          event.key ===
          "Enter"
        ) {
          event.preventDefault();

          filtered[
            cursor
          ]?.action?.();
        }
      };

    window.addEventListener(
      "keydown",
      handleNavigation
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleNavigation
      );
    };
  }, [
    open,
    filtered,
    cursor,
  ]);

  let flatIndex = -1;

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setQuery("");
          setCursor(0);
        }}
        className="group flex w-full items-center gap-2.5 rounded-2xl border border-slate-200/60 bg-white px-4 py-3 text-left shadow-sm transition-all hover:border-[#4285F4]/40"
      >
        <Search
          size={15}
          className="shrink-0 text-slate-400 group-hover:text-[#4285F4]"
        />

        <span className="flex-1 truncate text-xs text-slate-400">
          Search actions — reply to all,
          run automation, open QR studio…
        </span>

        <kbd className="hidden shrink-0 items-center gap-0.5 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-1 text-[10px] font-bold text-slate-400 sm:flex">
          <Command size={9} />
          K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-900/40 p-4 pt-[12vh] backdrop-blur-sm"
          onClick={() =>
            setOpen(false)
          }
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="flex items-center gap-3 border-b border-slate-100 px-4">
              <Search
                size={17}
                className="text-slate-400"
              />

              <input
                autoFocus
                value={query}
                onChange={(event) => {
                  setQuery(
                    event.target.value
                  );
                  setCursor(0);
                }}
                placeholder="Type a command…"
                className="flex-1 bg-transparent py-4 text-sm text-slate-900 outline-none"
              />

              <kbd className="rounded bg-slate-100 px-1.5 py-1 text-[10px] font-bold text-slate-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-[52vh] overflow-y-auto py-2">
              {filtered.length ===
              0 ? (
                <p className="py-10 text-center text-xs text-slate-400">
                  No commands match
                  “{query}”
                </p>
              ) : (
                Object.entries(
                  grouped
                ).map(
                  ([
                    group,
                    items,
                  ]) => (
                    <div
                      key={group}
                      className="px-2 pb-1"
                    >
                      <div className="px-3 py-2 text-[9px] font-bold uppercase tracking-widest text-slate-400">
                        {group}
                      </div>

                      {items.map(
                        (command) => {
                          flatIndex += 1;

                          const index =
                            flatIndex;

                          const active =
                            index ===
                            cursor;

                          return (
                            <button
                              key={
                                command.id
                              }
                              type="button"
                              onMouseEnter={() =>
                                setCursor(
                                  index
                                )
                              }
                              onClick={
                                command.action
                              }
                              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left ${
                                active
                                  ? "bg-[#4285F4] text-white"
                                  : "text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <span>
                                {busy ===
                                command.id ? (
                                  <Loader2
                                    size={
                                      15
                                    }
                                    className="animate-spin"
                                  />
                                ) : (
                                  command.icon
                                )}
                              </span>

                              <span className="flex-1 truncate text-xs font-bold">
                                {
                                  command.title
                                }
                              </span>

                              {command.hint && (
                                <span className="text-[10px] opacity-60">
                                  {
                                    command.hint
                                  }
                                </span>
                              )}

                              {active && (
                                <CornerDownLeft
                                  size={
                                    12
                                  }
                                />
                              )}
                            </button>
                          );
                        }
                      )}
                    </div>
                  )
                )
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-slate-100 bg-slate-50 px-4 py-2.5 text-[9px] font-bold text-slate-400">
              <span>
                ↑↓ navigate
              </span>

              <span>
                Enter run
              </span>

              <span className="ml-auto flex items-center gap-1">
                <MapPin size={9} />
                {
                  locations.length
                }{" "}
                locations
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* =========================================================
   SPARKLINE
========================================================= */

function Sparkline({
  trend = [],
}) {
  const safeTrend =
    safeArray(trend);

  const width = 260;
  const height = 52;
  const pad = 3;

  const max = Math.max(
    ...safeTrend.map(
      (item) =>
        Number(
          item?.count
        ) || 0
    ),
    1
  );

  const step =
    safeTrend.length > 1
      ? (width -
          pad * 2) /
        (safeTrend.length -
          1)
      : 0;

  const points =
    safeTrend.length
      ? safeTrend.map(
          (item, index) => [
            pad +
              index *
                step,

            height -
              pad -
              ((Number(
                item?.count
              ) || 0) /
                max) *
                (height -
                  pad * 2),
          ]
        )
      : [
          [
            pad,
            height / 2,
          ],
          [
            width - pad,
            height / 2,
          ],
        ];

  const path =
    points
      .map(
        (point, index) =>
          `${
            index === 0
              ? "M"
              : "L"
          }${point[0].toFixed(
            1
          )},${point[1].toFixed(
            1
          )}`
      )
      .join(" ");

  const first =
    points[0];

  const last =
    points[
      points.length - 1
    ];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-14 w-full"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient
          id="review-sparkline"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#4285F4"
            stopOpacity="0.28"
          />

          <stop
            offset="100%"
            stopColor="#4285F4"
            stopOpacity="0"
          />
        </linearGradient>
      </defs>

      <path
        d={`${path} L${last[0].toFixed(
          1
        )},${height} L${first[0].toFixed(
          1
        )},${height} Z`}
        fill="url(#review-sparkline)"
      />

      <path
        d={path}
        fill="none"
        stroke="#4285F4"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {safeTrend.map(
        (item, index) =>
          Number(
            item?.count
          ) > 0 ? (
            <circle
              key={index}
              cx={
                points[index][0]
              }
              cy={
                points[index][1]
              }
              r="2.5"
              fill="#4285F4"
            />
          ) : null
      )}
    </svg>
  );
}

/* =========================================================
   INSIGHT STAT
========================================================= */

function InsightStat({
  label,
  value,
  tone = "blue",
  suffix,
}) {
  const styles = {
    blue:
      "bg-blue-50/70 border-blue-100",
    amber:
      "bg-amber-50/70 border-amber-100",
    green:
      "bg-emerald-50/70 border-emerald-100",
    rose:
      "bg-rose-50/70 border-rose-100",
  };

  return (
    <div
      className={`rounded-2xl border px-3 py-3 ${
        styles[tone] ||
        styles.blue
      }`}
    >
      <div className="flex items-end gap-1">
        <span className="text-xl font-bold tracking-tight text-slate-900">
          {value}
        </span>

        {suffix}
      </div>

      <p className="mt-1 text-[9px] font-medium text-slate-500">
        {label}
      </p>
    </div>
  );
}

/* =========================================================
   AI INSIGHTS
========================================================= */

function AiInsights({
  reviews = [],
  onRefresh,
}) {
  const [loading, setLoading] =
    useState(false);

  const safeReviews =
    safeArray(reviews);

  const now = Date.now();

  const sevenDaysAgo =
    now -
    7 *
      24 *
      60 *
      60 *
      1000;

  const fourteenDaysAgo =
    now -
    14 *
      24 *
      60 *
      60 *
      1000;

  const thisWeek =
    safeReviews.filter(
      (review) => {
        const time =
          new Date(
            review?.createdAt ||
              review?.createTime ||
              review?.date
          ).getTime();

        return (
          Number.isFinite(
            time
          ) &&
          time >=
            sevenDaysAgo
        );
      }
    );

  const previousWeek =
    safeReviews.filter(
      (review) => {
        const time =
          new Date(
            review?.createdAt ||
              review?.createTime ||
              review?.date
          ).getTime();

        return (
          Number.isFinite(
            time
          ) &&
          time >=
            fourteenDaysAgo &&
          time <
            sevenDaysAgo
        );
      }
    );

  const ratedReviews =
    safeReviews.filter(
      (review) => {
        const rating =
          Number(
            review?.rating
          );

        return (
          Number.isFinite(
            rating
          ) &&
          rating >= 1 &&
          rating <= 5
        );
      }
    );

  const previousRated =
    previousWeek.filter(
      (review) => {
        const rating =
          Number(
            review?.rating
          );

        return (
          Number.isFinite(
            rating
          ) &&
          rating >= 1 &&
          rating <= 5
        );
      }
    );

  const currentAverage =
    ratedReviews.length
      ? ratedReviews.reduce(
          (
            total,
            review
          ) =>
            total +
            Number(
              review.rating
            ),
          0
        ) /
        ratedReviews.length
      : null;

  const previousAverage =
    previousRated.length
      ? previousRated.reduce(
          (
            total,
            review
          ) =>
            total +
            Number(
              review.rating
            ),
          0
        ) /
        previousRated.length
      : null;

  const averageRating =
    currentAverage !== null
      ? currentAverage.toFixed(
          1
        )
      : "—";

  const ratingDelta =
    currentAverage !== null &&
    previousAverage !== null
      ? Number(
          (
            currentAverage -
            previousAverage
          ).toFixed(1)
        )
      : 0;

  const pending =
    safeReviews.filter(
      (review) =>
        review?.status ===
        "pending"
    ).length;

  const replied =
    safeReviews.filter(
      (review) =>
        review?.status ===
        "replied"
    ).length;

  const responseRate =
    safeReviews.length
      ? Math.round(
          (replied /
            safeReviews.length) *
            100
        )
      : 0;

  const trend =
    Array.from(
      {
        length: 14,
      },
      (_, index) => {
        const date =
          new Date();

        date.setHours(
          0,
          0,
          0,
          0
        );

        date.setDate(
          date.getDate() -
            (13 -
              index)
        );

        const count =
          safeReviews.filter(
            (review) => {
              const reviewDate =
                new Date(
                  review?.createdAt ||
                    review?.createTime ||
                    review?.date
                );

              return (
                reviewDate.toDateString() ===
                date.toDateString()
              );
            }
          ).length;

        return {
          date:
            date.toLocaleDateString(
              "en-IN",
              {
                day: "numeric",
                month: "short",
              }
            ),

          count,
        };
      }
    );

  const total14DayReviews =
    trend.reduce(
      (total, item) =>
        total +
        Number(
          item.count
        ),
      0
    );

  const distribution =
    [5, 4, 3, 2, 1].map(
      (star) => ({
        star,

        count:
          ratedReviews.filter(
            (review) =>
              Number(
                review?.rating
              ) === star
          ).length,
      })
    );

  const maxDistribution =
    Math.max(
      ...distribution.map(
        (item) =>
          item.count
      ),
      1
    );

  const actions = [];

  if (pending > 0) {
    actions.push({
      priority: "high",
      icon: (
        <MessageSquareReply
          size={16}
        />
      ),
      title: `${pending} review${
        pending === 1
          ? ""
          : "s"
      } waiting for reply`,
      detail:
        "Generate the AI reply while the interaction is still fresh.",
      action:
        "Open inbox",
      href: "#review-inbox",
    });
  }

  if (
    responseRate < 80 &&
    safeReviews.length > 0
  ) {
    actions.push({
      priority: "medium",
      icon: (
        <Clock size={16} />
      ),
      title: `Response rate is ${responseRate}%`,
      detail:
        "Improve the consistency of your review responses.",
      action:
        "Improve response",
      href: "#review-inbox",
    });
  }

  if (
    currentAverage !==
      null &&
    currentAverage < 4
  ) {
    actions.push({
      priority: "high",
      icon: (
        <Star
          size={16}
          className="fill-current"
        />
      ),
      title: `Average rating is ${currentAverage.toFixed(
        1
      )}★`,
      detail:
        "Inspect lower-rated reviews and identify recurring problems.",
      action:
        "Inspect reviews",
      href: "#review-inbox",
    });
  }

  if (ratingDelta < 0) {
    actions.push({
      priority: "medium",
      icon: (
        <TrendingDown
          size={16}
        />
      ),
      title: `Rating dropped ${Math.abs(
        ratingDelta
      ).toFixed(1)}★`,
      detail:
        "Compare recent reviews with the previous week.",
      action:
        "View trend",
      href: "#review-inbox",
    });
  }

  if (!actions.length) {
    actions.push({
      priority: "low",
      icon: (
        <CircleCheck
          size={16}
        />
      ),
      title:
        "Everything looks healthy",
      detail:
        "No immediate review action is required.",
      action:
        "View inbox",
      href: "#review-inbox",
    });
  }

  const refresh =
    async () => {
      setLoading(true);

      try {
        await onRefresh?.();
      } finally {
        setLoading(false);
      }
    };

  return (
    <section className="relative mt-6 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-8">
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-500 opacity-20 blur-[100px]" />

      <div className="relative z-10 space-y-6 sm:space-y-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md">
              <Brain size={20} />

              <span className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded-xl bg-slate-900 px-3 py-1.5 text-[9px] font-bold tracking-widest text-white">
                  Intelligence
                </span>

                <span className="flex items-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-1 text-[9px] font-bold tracking-widest text-emerald-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Live Sync
                </span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Review Insights
              </h2>

              <p className="mt-1 max-w-xl text-xs font-medium leading-relaxed text-slate-500 sm:text-sm">
                Understand performance,
                identify risks, and act on
                important review trends.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={
              refresh
            }
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 shadow-sm hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={13}
              className={
                loading
                  ? "animate-spin"
                  : ""
              }
            />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          <InsightStat
            label="7-day reviews"
            value={
              thisWeek.length
            }
            tone="blue"
          />

          <InsightStat
            label="Avg rating"
            value={
              averageRating
            }
            tone="amber"
            suffix={
              ratingDelta !==
              0 ? (
                <span
                  className={
                    ratingDelta > 0
                      ? "text-emerald-600"
                      : "text-rose-600"
                  }
                >
                  {ratingDelta >
                  0
                    ? "+"
                    : ""}
                  {ratingDelta}
                </span>
              ) : null
            }
          />

          <InsightStat
            label="Response"
            value={`${responseRate}%`}
            tone={
              responseRate >=
              80
                ? "green"
                : responseRate > 0
                  ? "amber"
                  : "blue"
            }
          />

          <InsightStat
            label="Pending"
            value={
              pending
            }
            tone={
              pending ===
              0
                ? "green"
                : "rose"
            }
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                  Review activity
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Last 14 days
                </p>
              </div>

              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-slate-500">
                {
                  total14DayReviews
                }{" "}
                Total
              </span>
            </div>

            <div className="h-28 w-full sm:h-32">
              <Sparkline
                trend={trend}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-slate-400">
              <span>
                {trend[0]?.date ||
                  ""}
              </span>

              <span>
                {ratingDelta >
                0
                  ? `+${ratingDelta}★`
                  : ratingDelta <
                      0
                    ? `${ratingDelta}★`
                    : "Stable"}
              </span>

              <span>
                {trend[
                  trend.length -
                    1
                ]?.date ||
                  ""}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                  Rating distribution
                </p>

                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Customer response
                </p>
              </div>

              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-slate-500">
                {
                  ratedReviews.length
                }{" "}
                Rated
              </span>
            </div>

            <div className="space-y-3">
              {distribution.map(
                (item) => (
                  <div
                    key={
                      item.star
                    }
                    className="flex items-center gap-3"
                  >
                    <span className="flex w-8 items-center justify-between text-[10px] text-slate-600">
                      {
                        item.star
                      }

                      <Star
                        size={10}
                        className="fill-amber-400 text-amber-400"
                      />
                    </span>

                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/50">
                      <motion.div
                        initial={{
                          width: 0,
                        }}
                        animate={{
                          width: `${
                            (item.count /
                              maxDistribution) *
                            100
                          }%`,
                        }}
                        transition={{
                          duration: 0.7,
                          ease: "easeOut",
                        }}
                        className={`h-full rounded-full ${
                          item.star >=
                          4
                            ? "bg-[#3956BC]"
                            : item.star ===
                                3
                              ? "bg-amber-400"
                              : "bg-rose-400"
                        }`}
                      />
                    </div>

                    <span className="w-6 text-right text-[10px] font-bold text-slate-500">
                      {
                        item.count
                      }
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                Recommended
                actions
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-900">
                Focus on what
                matters
              </p>
            </div>

            <Lightbulb
              size={18}
              className="text-amber-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {actions
              .slice(0, 4)
              .map(
                (
                  item,
                  index
                ) => {
                  const high =
                    item.priority ===
                    "high";

                  const medium =
                    item.priority ===
                    "medium";

                  return (
                    <a
                      key={`${item.title}-${index}`}
                      href={
                        item.href
                      }
                      className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-sm transition hover:bg-white sm:rounded-2xl sm:p-5"
                    >
                      <span
                        className={`absolute inset-y-0 left-0 w-1 ${
                          high
                            ? "bg-rose-400"
                            : medium
                              ? "bg-amber-400"
                              : "bg-emerald-400"
                        }`}
                      />

                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-3.5">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border sm:h-11 sm:w-11 sm:rounded-xl ${
                            high
                              ? "border-rose-200 bg-rose-50 text-rose-500"
                              : medium
                                ? "border-amber-200 bg-amber-50 text-amber-500"
                                : "border-emerald-200 bg-emerald-50 text-emerald-500"
                          }`}
                        >
                          {
                            item.icon
                          }
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11px] font-semibold text-slate-900 sm:text-xs">
                            {
                              item.title
                            }
                          </p>

                          <p className="mt-1 line-clamp-2 text-[9px] font-medium leading-relaxed text-slate-500 sm:text-[10px]">
                            {
                              item.detail
                            }
                          </p>

                          <span
                            className={`mt-2 inline-flex rounded-md px-2 py-1 text-[8px] font-bold uppercase tracking-widest sm:mt-3.5 ${
                              high
                                ? "border border-rose-200 bg-rose-50 text-rose-600"
                                : medium
                                  ? "border border-amber-200 bg-amber-50 text-amber-600"
                                  : "border border-emerald-200 bg-emerald-50 text-emerald-600"
                            }`}
                          >
                            {
                              item.action
                            }
                          </span>
                        </div>
                      </div>
                    </a>
                  );
                }
              )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   QR PERFORMANCE
========================================================= */

function QrPerformanceCard({
  locations = [],
  funnel = {},
  funnelByLocation = {},
}) {
  const [
    activeLocationId,
    setActiveLocationId,
  ] = useState(
    locations[0]?.id
      ? String(
          locations[0].id
        )
      : ""
  );

  useEffect(() => {
    if (!locations.length) {
      setActiveLocationId(
        ""
      );

      return;
    }

    const exists =
      locations.some(
        (location) =>
          String(
            location.id
          ) ===
          String(
            activeLocationId
          )
      );

    if (!exists) {
      setActiveLocationId(
        String(
          locations[0].id
        )
      );
    }
  }, [
    locations,
    activeLocationId,
  ]);

  const activeLocation =
    locations.find(
      (location) =>
        String(
          location.id
        ) ===
        String(
          activeLocationId
        )
    ) ||
    locations[0];

  const locationFunnel =
    activeLocation?.id &&
    funnelByLocation?.[
      String(
        activeLocation.id
      )
    ]
      ? funnelByLocation[
          String(
            activeLocation.id
          )
        ]
      : funnel;

  const taps =
    Number(
      locationFunnel
        ?.taps?.total
    ) || 0;

  const submitted =
    Number(
      locationFunnel
        ?.submitted?.total
    ) || 0;

  const shielded =
    Number(
      locationFunnel
        ?.shielded?.total
    ) || 0;

  const tapsToday =
    Number(
      locationFunnel
        ?.taps?.today
    ) || 0;

  const submittedToday =
    Number(
      locationFunnel
        ?.submitted?.today
    ) || 0;

  const shieldedToday =
    Number(
      locationFunnel
        ?.shielded?.today
    ) || 0;

  const conversion =
    taps > 0
      ? Math.round(
          (submitted /
            taps) *
            100
        )
      : 0;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200/60 bg-white p-4 shadow-sm sm:p-6">
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#3956BC]/5 blur-3xl" />

      <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-blue-50 text-[#3956BC]">
            <QrCode size={18} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Review QR
              Performance
            </h3>

            <p className="mt-0.5 truncate text-[10px] text-slate-500">
              {activeLocation?.name ||
                "All locations"}
            </p>
          </div>
        </div>

        {locations.length >
        1 ? (
          <select
            value={
              activeLocationId
            }
            onChange={(event) =>
              setActiveLocationId(
                event.target.value
              )
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-700 outline-none sm:w-auto"
          >
            {locations.map(
              (location) => (
                <option
                  key={
                    location.id
                  }
                  value={String(
                    location.id
                  )}
                >
                  {
                    location.name
                  }
                </option>
              )
            )}
          </select>
        ) : (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-emerald-100 bg-emerald-50 px-2.5 py-1.5 text-[8px] font-semibold text-emerald-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Active
          </span>
        )}
      </div>

      <div className="relative z-10 mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-3.5">
          <p className="text-[10px] text-slate-500">
            QR Taps
          </p>

          <p className="mt-1 text-xl font-bold text-slate-900">
            {taps}
          </p>

          <span className="text-[9px] text-slate-400">
            +{tapsToday}
          </span>
        </div>

        <div className="rounded-2xl border border-emerald-50 bg-emerald-50/30 p-3.5">
          <p className="text-[10px] text-emerald-600">
            Reviews
          </p>

          <p className="mt-1 text-xl font-bold text-emerald-700">
            {submitted}
          </p>

          <span className="text-[9px] text-emerald-500/70">
            +{submittedToday}
          </span>
        </div>

        <div className="col-span-2 rounded-2xl border border-slate-100 bg-white p-3.5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-slate-500">
              QR → Review
              Conversion
            </p>

            <p className="text-[11px] font-bold text-slate-900">
              {conversion}%
            </p>
          </div>

          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#3956BC]"
              style={{
                width: `${Math.min(
                  conversion,
                  100
                )}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-2 flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/50 p-3.5">
        <div className="flex items-center gap-3">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-rose-50 text-rose-500">
            <ShieldCheck size={14} />
          </div>

          <p className="text-[10px] font-semibold text-slate-800">
            Reputation Shield
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm font-bold text-rose-500">
            {shielded}
          </p>

          <p className="text-[8px] text-slate-400">
            +{shieldedToday} protected
          </p>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   REVIEW INBOX
========================================================= */

function ReviewInbox({
  initialReviews = [],
  onToast,
  businessName,
}) {
  const [reviews, setReviews] =
    useState(
      safeArray(
        initialReviews
      )
    );

  const [filter, setFilter] =
    useState("all");

  const [busyId, setBusyId] =
    useState(null);

  const [
    copiedId,
    setCopiedId,
  ] = useState(null);

  const [drafts, setDrafts] =
    useState({});

  const [
    variants,
    setVariants,
  ] = useState({});

  const [
    variantBusy,
    setVariantBusy,
  ] = useState(null);

  const [
    failedPhotos,
    setFailedPhotos,
  ] = useState({});

  useEffect(() => {
    setReviews(
      safeArray(
        initialReviews
      )
    );
  }, [initialReviews]);

  useEffect(() => {
    setFailedPhotos({});
  }, [initialReviews]);

  const customerReviews =
    useMemo(
      () =>
        reviews.filter(
          (review) =>
            review?.status !==
            "shielded"
        ),
      [reviews]
    );

  const stats = useMemo(() => {
    const pending =
      customerReviews.filter(
        (review) =>
          !review?.replyText &&
          review?.status !==
            "replied"
      ).length;

    const replied =
      customerReviews.filter(
        (review) =>
          Boolean(
            review?.replyText
          ) ||
          review?.status ===
            "replied"
      ).length;

    const rated =
      customerReviews.filter(
        (review) => {
          const rating =
            Number(
              review?.rating
            );

          return (
            Number.isFinite(
              rating
            ) &&
            rating >= 1 &&
            rating <= 5
          );
        }
      );

    const average =
      rated.length
        ? (
            rated.reduce(
              (
                total,
                review
              ) =>
                total +
                Number(
                  review.rating
                ),
              0
            ) /
            rated.length
          ).toFixed(1)
        : "—";

    return {
      total:
        customerReviews.length,
      pending,
      replied,
      average,
    };
  }, [
    customerReviews,
  ]);

  const visibleReviews =
    useMemo(() => {
      if (
        filter ===
        "pending"
      ) {
        return customerReviews.filter(
          (review) =>
            !review?.replyText &&
            review?.status !==
              "replied"
        );
      }

      if (
        filter ===
        "replied"
      ) {
        return customerReviews.filter(
          (review) =>
            Boolean(
              review?.replyText
            ) ||
            review?.status ===
              "replied"
        );
      }

      if (
        filter ===
        "needs_reply"
      ) {
        return customerReviews.filter(
          (review) =>
            !review?.replyText &&
            review?.status !==
              "replied"
        );
      }

      return customerReviews;
    }, [
      customerReviews,
      filter,
    ]);

  /* =======================================================
     GENERATE AI REPLY
  ======================================================= */

  const generateReply =
    async (review) => {
      if (!review) {
        onToast?.(
          "Review data is missing."
        );

        return;
      }

      setBusyId(
        review.id
      );

      try {
        const response =
          await fetch(
            "/api/google/business/generate-reply",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                customerName:
                  review.customerName ||
                  "Google Customer",

                rating:
                  Number(
                    review.rating
                  ) || 0,

                reviewText:
                  review.text ||
                  review.reviewText ||
                  "",

                businessName:
                  businessName ||
                  "Our Business",
              }),
            }
          );

        const data =
          await response
            .json()
            .catch(
              () => ({})
            );

        if (!response.ok) {
          throw new Error(
            data?.error ||
              "Unable to generate AI reply."
          );
        }

        const reply =
          String(
            data?.reply ||
              ""
          ).trim();

        if (!reply) {
          throw new Error(
            "AI did not return a reply."
          );
        }

        /*
         * The generated answer is immediately
         * placed in the editable textarea.
         */
        setDrafts(
          (previous) => ({
            ...previous,

            [review.id]:
              reply,
          })
        );

        onToast?.(
          "AI reply generated. Edit it directly before posting."
        );
      } catch (error) {
        console.error(
          "GENERATE_GOOGLE_REPLY_ERROR:",
          error
        );

        onToast?.(
          error?.message ||
            "Unable to generate AI reply."
        );
      } finally {
        setBusyId(
          null
        );
      }
    };

  /* =======================================================
     SAVE DRAFT
  ======================================================= */

  const saveDraft =
    (reviewId) => {
      const reply =
        String(
          drafts?.[
            reviewId
          ] || ""
        ).trim();

      if (!reply) {
        onToast?.(
          "Generate an AI reply first."
        );

        return;
      }

      onToast?.(
        "Reply draft saved."
      );
    };

  /* =======================================================
     COPY
  ======================================================= */

  const copyReply =
    async (
      reviewId,
      reply
    ) => {
      try {
        await navigator.clipboard.writeText(
          reply
        );

        setCopiedId(
          reviewId
        );

        window.setTimeout(
          () => {
            setCopiedId(
              null
            );
          },
          1800
        );

        onToast?.(
          "Reply copied."
        );
      } catch (error) {
        console.error(
          "COPY_REPLY_ERROR:",
          error
        );

        onToast?.(
          "Unable to copy reply."
        );
      }
    };

  /* =======================================================
     APPROVE & POST
  ======================================================= */

  const handleApproveAndPost =
    async (review) => {
      const reply =
        String(
          drafts?.[
            review.id
          ] ??
            review?.replyText ??
            ""
        ).trim();

      if (!reply) {
        onToast?.(
          "Generate an AI reply first."
        );

        return;
      }

      try {
        await navigator.clipboard.writeText(
          reply
        );

        setCopiedId(
          review.id
        );

        onToast?.(
          "Reply copied. Opening Google Business Profile..."
        );

        window.setTimeout(
          () => {
            window.open(
              "https://business.google.com/reviews",
              "_blank",
              "noopener,noreferrer"
            );

            setCopiedId(
              null
            );
          },
          800
        );
      } catch (error) {
        console.error(
          "APPROVE_AND_POST_ERROR:",
          error
        );

        onToast?.(
          "Failed to copy the reply."
        );
      }
    };

  /* =======================================================
     TONE VARIANTS
  ======================================================= */

  const loadVariants =
    async (
      reviewId
    ) => {
      if (
        variants?.[
          reviewId
        ]
      ) {
        setVariants(
          (previous) => ({
            ...previous,
            [reviewId]:
              null,
          })
        );

        return;
      }

      setVariantBusy(
        reviewId
      );

      try {
        const response =
          await fetch(
            "/api/reviews/variants",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                reviewId,
              }),
            }
          );

        const data =
          await response
            .json()
            .catch(
              () => ({})
            );

        if (!response.ok) {
          throw new Error(
            data?.error ||
              "Unable to generate variants."
          );
        }

        setVariants(
          (previous) => ({
            ...previous,

            [reviewId]:
              safeArray(
                data?.variants
              ),
          })
        );
      } catch (error) {
        console.error(
          "LOAD_VARIANTS_ERROR:",
          error
        );

        onToast?.(
          error?.message ||
            "Couldn't load reply tones."
        );
      } finally {
        setVariantBusy(
          null
        );
      }
    };

  const applyVariant =
    (
      reviewId,
      text
    ) => {
      setDrafts(
        (previous) => ({
          ...previous,

          [reviewId]:
            text,
        })
      );

      setVariants(
        (previous) => ({
          ...previous,

          [reviewId]:
            null,
        })
      );

      onToast?.(
        "Tone selected. Edit it directly before posting."
      );
    };

  /* =======================================================
     IMAGE FALLBACK
  ======================================================= */

  const handlePhotoError =
    (reviewId) => {
      setFailedPhotos(
        (previous) => ({
          ...previous,

          [reviewId]:
            true,
        })
      );
    };

  const tabs = [
    {
      id: "all",
      label:
        "All reviews",
      count:
        stats.total,
    },

    {
      id: "needs_reply",
      label:
        "Needs reply",
      count:
        stats.pending,
    },

    {
      id: "replied",
      label:
        "Replied",
      count:
        stats.replied,
    },
  ];

  return (
    <div
      id="review-inbox"
      className="overflow-hidden rounded-[1.5rem] border border-slate-200/70 bg-white shadow-sm sm:rounded-[2rem]"
    >
      {/* ===================================================
          HEADER
      =================================================== */}

      <div className="border-b border-slate-100 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-[#4285F4]">
              <MessageSquareReply
                size={19}
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                  Google review replies
                </h2>

                <span className="rounded-lg border border-blue-100 bg-blue-50 px-2 py-1 text-[8px] font-semibold text-[#4285F4]">
                  Owner approval
                </span>
              </div>

              <p className="mt-1 max-w-2xl text-[10px] font-medium leading-relaxed text-slate-400 sm:text-[11px]">
                Generate an AI reply,
                edit it directly, then
                approve and post it to
                Google.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:min-w-[300px]">
            <div className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-center">
              <p className="text-lg font-semibold text-slate-900">
                {
                  stats.average
                }
              </p>

              <p className="text-[8px] text-slate-400">
                Avg rating
              </p>
            </div>

            <div className="rounded-xl border border-amber-100 bg-amber-50/60 px-3 py-2.5 text-center">
              <p className="text-lg font-semibold text-amber-600">
                {
                  stats.pending
                }
              </p>

              <p className="text-[8px] text-slate-400">
                Pending
              </p>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-3 py-2.5 text-center">
              <p className="text-lg font-semibold text-emerald-600">
                {
                  stats.replied
                }
              </p>

              <p className="text-[8px] text-slate-400">
                Replied
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
          {tabs.map(
            (tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  setFilter(
                    tab.id
                  )
                }
                className={`shrink-0 rounded-xl px-3 py-2 text-[10px] font-bold ${
                  filter ===
                  tab.id
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                {
                  tab.label
                }

                <span className="ml-1 opacity-60">
                  (
                  {tab.count}
                  )
                </span>
              </button>
            )
          )}
        </div>
      </div>

      {/* ===================================================
          REVIEW LIST
      =================================================== */}

      <div className="divide-y divide-slate-100">
        {visibleReviews.length ===
        0 ? (
          <div className="px-5 py-14 text-center">
            <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400">
              <Inbox
                size={21}
              />
            </div>

            <p className="text-sm font-semibold text-slate-900">
              No reviews found
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Google reviews will
              appear here
              automatically when
              your saved Google
              Place ID is
              available.
            </p>
          </div>
        ) : (
          visibleReviews.map(
            (review) => {
              const replyText =
                drafts?.[
                  review.id
                ] ??
                review?.replyText ??
                "";

              const hasPhoto =
                Boolean(
                  review?.customerPhoto
                ) &&
                !failedPhotos[
                  review.id
                ];

              return (
                <div
                  key={
                    review.id
                  }
                  className="p-5 sm:p-6"
                >
                  <div className="flex items-start gap-3">
                    {/* =========================================
                        CUSTOMER IMAGE WITH FALLBACK
                    ========================================= */}

                    <div className="h-10 w-10 shrink-0">
                      {hasPhoto ? (
                        <img
                          src={
                            review.customerPhoto
                          }
                          alt={
                            review.customerName ||
                            "Google Customer"
                          }
                          className="h-10 w-10 rounded-full object-cover"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            handlePhotoError(
                              review.id
                            )
                          }
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-500">
                          {getInitial(
                            review.customerName
                          )}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      {/* =======================================
                          HEADER
                      ======================================= */}

                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-slate-900">
                            {
                              review.customerName
                            }
                          </p>

                          <div className="mt-1 flex items-center gap-2">
                            <Stars
                              rating={
                                review.rating
                              }
                              size={
                                12
                              }
                            />

                            <span className="text-[9px] text-slate-400">
                              {timeAgo(
                                review.createdAt ||
                                  review.createTime ||
                                  review.date
                              )}
                            </span>
                          </div>
                        </div>

                        <span className="rounded-lg bg-slate-100 px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-slate-500">
                          Google
                        </span>
                      </div>

                      {/* =======================================
                          REVIEW
                      ======================================= */}

                      <p className="mt-3 text-xs leading-6 text-slate-600">
                        {review.text ||
                          review.reviewText ||
                          review.comment ||
                          "No written review."}
                      </p>

                      {/* =======================================
                          AI REPLY NOT GENERATED YET
                      ======================================= */}

                      {!replyText && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              generateReply(
                                review
                              )
                            }
                            disabled={
                              busyId ===
                              review.id
                            }
                            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-[10px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {busyId ===
                            review.id ? (
                              <Loader2
                                size={
                                  12
                                }
                                className="animate-spin"
                              />
                            ) : (
                              <Sparkles
                                size={
                                  12
                                }
                              />
                            )}

                            Generate AI
                            reply
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              loadVariants(
                                review.id
                              )
                            }
                            disabled={
                              variantBusy ===
                              review.id
                            }
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {variantBusy ===
                            review.id ? (
                              <Loader2
                                size={
                                  12
                                }
                                className="animate-spin"
                              />
                            ) : (
                              <Sparkles
                                size={
                                  12
                                }
                              />
                            )}

                            Tone
                            variants
                          </button>
                        </div>
                      )}

                      {/* =======================================
                          AI REPLY GENERATED
                          
                          Directly editable.
                          
                          No Write Reply button.
                          No separate Edit button.
                      ======================================= */}

                      {replyText && (
                        <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/40 p-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[9px] font-bold uppercase tracking-widest text-[#4285F4]">
                              AI reply —
                              edit before
                              posting
                            </span>

                            <span className="text-[8px] font-semibold text-slate-400">
                              Draft
                            </span>
                          </div>

                          <textarea
                            value={
                              replyText
                            }
                            onChange={(
                              event
                            ) =>
                              setDrafts(
                                (
                                  previous
                                ) => ({
                                  ...previous,

                                  [review.id]:
                                    event
                                      .target
                                      .value,
                                })
                              )
                            }
                            rows={5}
                            className="mt-3 w-full rounded-xl border border-blue-100 bg-white p-3 text-xs leading-6 text-slate-700 outline-none transition focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/10"
                            placeholder="AI generated reply will appear here..."
                          />

                          <div className="mt-3 flex flex-wrap gap-2">
                            {/* SAVE DRAFT */}

                            <button
                              type="button"
                              onClick={() =>
                                saveDraft(
                                  review.id
                                )
                              }
                              disabled={
                                !replyText.trim()
                              }
                              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Check
                                size={
                                  12
                                }
                              />

                              Save draft
                            </button>

                            {/* APPROVE & POST */}

                            <button
                              type="button"
                              onClick={() =>
                                handleApproveAndPost(
                                  review
                                )
                              }
                              disabled={
                                !replyText.trim()
                              }
                              className="inline-flex items-center gap-2 rounded-xl bg-[#4285F4] px-3 py-2 text-[10px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <ExternalLink
                                size={
                                  12
                                }
                              />

                              Approve &
                              Post
                            </button>

                            {/* COPY */}

                            <button
                              type="button"
                              onClick={() =>
                                copyReply(
                                  review.id,
                                  replyText
                                )
                              }
                              disabled={
                                !replyText.trim()
                              }
                              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {copiedId ===
                              review.id ? (
                                <CheckCircle2
                                  size={
                                    12
                                  }
                                />
                              ) : (
                                <Copy
                                  size={
                                    12
                                  }
                                />
                              )}

                              {copiedId ===
                              review.id
                                ? "Copied"
                                : "Copy"}
                            </button>


                          </div>
                        </div>
                      )}

                      {/* =======================================
                          VARIANT OPTIONS
                      ======================================= */}

                      {safeArray(
                        variants?.[
                          review.id
                        ]
                      ).length >
                        0 && (
                        <div className="mt-3 grid gap-2 sm:grid-cols-3">
                          {safeArray(
                            variants[
                              review.id
                            ]
                          ).map(
                            (
                              variant,
                              index
                            ) => (
                              <button
                                key={
                                  index
                                }
                                type="button"
                                onClick={() =>
                                  applyVariant(
                                    review.id,
                                    variant
                                  )
                                }
                                className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-[10px] leading-5 text-slate-600 transition hover:bg-white"
                              >
                                {
                                  variant
                                }
                              </button>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            }
          )
        )}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN DASHBOARD
========================================================= */

export default function ReviewsDashboard() {
  const [data, setData] =
    useState(null);

  const [error, setError] =
    useState(null);

  const [toast, setToast] =
    useState(null);

  /* =========================================================
     LOAD DASHBOARD + LIVE GOOGLE REVIEWS
  ========================================================= */

  const load =
    useCallback(
      async () => {
        try {
          setError(null);

          const [
            dashboardResponse,
            googleResponse,
          ] =
            await Promise.all([
              fetch(
                "/api/dashboard",
                {
                  cache:
                    "no-store",
                }
              ),

              fetch(
                "/api/google/business",
                {
                  method:
                    "GET",
                  cache:
                    "no-store",
                }
              ),
            ]);

          if (
            dashboardResponse.status ===
              401 ||
            googleResponse.status ===
              401
          ) {
            window.location.href =
              "/auth";

            return;
          }

          const dashboardJson =
            await dashboardResponse
              .json()
              .catch(
                () => ({})
              );

          const googleJson =
            await googleResponse
              .json()
              .catch(
                () => ({})
              );

          if (
            !dashboardResponse.ok
          ) {
            throw new Error(
              dashboardJson?.error ||
                `Dashboard request failed (${dashboardResponse.status})`
            );
          }

          const liveReviews =
            googleResponse.ok
              ? safeArray(
                  googleJson?.reviews
                )
                  .map(
                    normalizeLiveGoogleReview
                  )
                  .filter(
                    Boolean
                  )
              : [];

          if (
            !googleResponse.ok
          ) {
            console.warn(
              "GOOGLE_REVIEWS_LOAD_FAILED:",
              googleJson?.error ||
                `Google reviews request failed (${googleResponse.status})`
            );
          }

          setData({
            ...safeObject(
              dashboardJson
            ),

            /*
             * /api/google/business
             * is the source of truth
             * for live Google reviews.
             */
            reviews:
              liveReviews,

            googleReviews:
              liveReviews,

            googleReviewMeta: {
              success:
                googleResponse.ok,

              businessName:
                googleJson?.businessName ||
                dashboardJson
                  ?.business
                  ?.businessName ||
                "Our Business",

              averageRating:
                Number(
                  googleJson?.averageRating
                ) || 0,

              totalRatings:
                Number(
                  googleJson?.totalRatings
                ) || 0,

              fetchedAt:
                googleJson?.fetchedAt ||
                new Date().toISOString(),

              error:
                googleResponse.ok
                  ? null
                  : googleJson?.error ||
                    "Google reviews could not be loaded.",
            },
          });
        } catch (
          loadError
        ) {
          console.error(
            "REVIEWS_DASHBOARD_LOAD_ERROR:",
            loadError
          );

          setError(
            loadError?.message ||
              "Unable to load dashboard."
          );
        }
      },
      []
    );

  /* =========================================================
     INITIAL LOAD
  ========================================================= */

  useEffect(() => {
    load();
  }, [load]);

  /* =========================================================
     AUTOMATIC REFRESH
     
     Google reviews refresh every 60 seconds.
  ========================================================= */

  useEffect(() => {
    const interval =
      window.setInterval(
        () => {
          load();
        },
        60 * 1000
      );

    return () => {
      window.clearInterval(
        interval
      );
    };
  }, [load]);

  /* =========================================================
     REFRESH WHEN RETURNING TO TAB
  ========================================================= */

  useEffect(() => {
    const refreshOnFocus =
      () => {
        if (
          document.visibilityState ===
          "visible"
        ) {
          load();
        }
      };

    document.addEventListener(
      "visibilitychange",
      refreshOnFocus
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        refreshOnFocus
      );
    };
  }, [load]);

  /* =========================================================
     TOAST
  ========================================================= */

  const showToast =
    useCallback(
      (message) => {
        setToast(
          message
        );

        window.setTimeout(
          () => {
            setToast(null);
          },
          2800
        );
      },
      []
    );

  /* =========================================================
     ERROR
  ========================================================= */

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-5 py-10">
        <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50">
            <AlertTriangle
              size={26}
              className="text-rose-500"
            />
          </div>

          <h2 className="text-lg font-bold text-slate-900">
            Couldn't load
            dashboard
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {error}
          </p>

          <button
            type="button"
            onClick={
              load
            }
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4285F4] px-5 py-3 text-sm font-bold text-white"
          >
            <RefreshCw
              size={15}
            />

            Try again
          </button>
        </div>
      </div>
    );
  }

  /* =========================================================
     LOADING
  ========================================================= */

  if (!data) {
    return (
      <div className="min-h-[60vh] p-5">
        <div className="mx-auto max-w-7xl animate-pulse space-y-5">
          <div className="h-12 rounded-2xl bg-slate-200" />

          <div className="h-40 rounded-3xl bg-slate-100" />

          <div className="h-64 rounded-3xl bg-slate-100" />
        </div>
      </div>
    );
  }

  /* =========================================================
     SAFE DATA
  ========================================================= */

  const business =
    safeObject(
      data.business
    );

  const locations =
    safeArray(
      data.locations
    );

  const reviews =
    safeArray(
      data.reviews
    );

  const funnel = {
    taps:
      data?.funnel?.taps ||
      {
        total: 0,
        today: 0,
      },

    submitted:
      data?.funnel?.submitted ||
      {
        total: 0,
        today: 0,
      },

    shielded:
      data?.funnel?.shielded ||
      {
        total: 0,
        today: 0,
      },
  };

  const insights = {
    averageRating:
      data?.insights
        ?.averageRating ??
      "—",

    responseRate:
      data?.insights
        ?.responseRate ??
      0,

    conversion:
      data?.insights
        ?.conversion ??
      0,

    unresolved:
      data?.insights
        ?.unresolved ??
      0,

    topSource:
      data?.insights
        ?.topSource ||
      null,
  };

  const businessName =
    business.businessName ||
    "Our Business";

  const pendingCount =
    reviews.filter(
      (review) =>
        !review?.replyText &&
        review?.status !==
          "replied"
    ).length;

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-5 font-['Poppins',sans-serif] sm:px-0 lg:space-y-8">
      {/* =====================================================
          TOAST
      ===================================================== */}

      {toast && (
        <div className="fixed left-1/2 top-5 z-[110] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl">
          <CheckCircle2
            size={14}
            className="text-emerald-400"
          />

          {toast}
        </div>
      )}

      {/* =====================================================
          MOBILE HEADER
      ===================================================== */}

      <div className="sticky top-0 z-40 -mx-5 mb-4 border-b border-slate-200/50 bg-[#f8fafc]/80 px-5 pb-3 pt-3 backdrop-blur-xl md:hidden">
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Command Center
        </h1>

        <p className="mt-0.5 text-xs font-medium text-slate-500">
          Manage your reputation
          across platforms
        </p>
      </div>

      {/* =====================================================
          COMMAND PALETTE
      ===================================================== */}

      <CommandPalette
        locations={
          locations
        }
        pendingCount={
          pendingCount
        }
        onRefresh={
          load
        }
      />

      {/* =====================================================
          AI INSIGHTS
      ===================================================== */}

      <AiInsights
        reviews={
          reviews
        }
        onRefresh={
          load
        }
      />

      {/* =====================================================
          QR PERFORMANCE
      ===================================================== */}

      <Section
        icon={
          <QrCode size={18} />
        }
        iconBg="bg-slate-900 text-white"
        title="Review QR Performance"
      >
        <QrPerformanceCard
          locations={
            locations
          }
          funnel={
            funnel
          }
          funnelByLocation={
            data.funnelByLocation ||
            {}
          }
        />
      </Section>

      {/* =====================================================
          REPUTATION AUTOPILOT
      ===================================================== */}

      <Section
        icon={
          <Bot size={18} />
        }
        iconBg="bg-violet-100 text-violet-600"
        title="Reputation Autopilot"
      >
        <ReviewInbox
          initialReviews={
            reviews
          }
          onToast={
            showToast
          }
          businessName={
            businessName
          }
        />
      </Section>
    </div>
  );
}