"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from 'framer-motion';
import {
  MapPin, ExternalLink, MessageCircle, Zap, Sparkles, QrCode, ShieldCheck,
  Settings, Share2, Smartphone, ChevronRight, Bot, TrendingUp, TrendingDown,
  Minus, Star, Copy, CheckCircle2, Inbox, RefreshCw, MessageSquareReply, Clock,
  Radio, Wand2, Brain, Activity, AlertTriangle, CircleCheck, Lightbulb, Bell,
  PartyPopper, ShieldAlert, UserCheck, Loader2, Languages, CalendarClock, Route,
  History, Play, Siren, FileText, MinusCircle, Search, Command, CornerDownLeft,
  Download, Phone, RotateCcw, MessageCircleWarning, Users, Tag, Send,
} from "lucide-react";

/* ═══════════════════════════════ helpers ══════════════════════════════════ */

const LANGUAGES = ["English", "Hindi", "Marathi", "Hinglish"];

function timeAgo(iso) {
  if (!iso) return "";
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function ReviewMetric({
  label,
  value,
  sub,
  danger = false,
  trendIcon,
}) {
  return (
    <div className="px-3 py-4 text-center sm:px-4">
      <div
        className={`flex items-center justify-center gap-1.5 text-lg font-bold tracking-tight ${
          danger
            ? "text-rose-500"
            : "text-slate-900"
        }`}
      >
        {value}
        {trendIcon}
      </div>

      <p className="mt-0.5 text-[8px] font-base uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p
        className={`mt-0.5 text-[8px] font-bold ${
          danger
            ? "text-rose-400"
            : "text-slate-300"
        }`}
      >
        {sub}
      </p>
    </div>
  );
}

function Section({ icon, iconBg, title, count, action, children }) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-slate-900 tracking-tight text-base sm:text-lg flex items-center gap-2">
          <div className={`p-1.5 rounded-lg ${iconBg}`}>{icon}</div>
          {title}
          {count !== undefined && count > 0 && (
            <span className="text-slate-400 text-sm font-medium">({count})</span>
          )}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Stars({ rating, size = 13 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size}
          className={i <= rating ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"} />
      ))}
    </div>
  );
}

/* ═════════════════════════════ 1. COMMAND PALETTE ═════════════════════════ */

function CommandPalette({ locations, pendingCount, onRefresh }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [busy, setBusy] = useState(null);

  const run = useCallback(async (endpoint, key) => {
    setBusy(key);
    try { await fetch(endpoint, { method: "POST" }); await onRefresh(); setOpen(false); }
    finally { setBusy(null); }
  }, [onRefresh]);

  const commands = useMemo(() => [
    { id: "reply-all", group: "AI Actions", icon: <Sparkles size={15} />, title: "AI Reply to all pending", hint: `${pendingCount} waiting`, action: () => run("/api/reviews/reply-all", "reply-all") },
    { id: "run-engine", group: "AI Actions", icon: <Play size={15} />, title: "Run automation engine", hint: "apply all rules", action: () => run("/api/automation/run", "run-engine") },
    { id: "digest", group: "AI Actions", icon: <Brain size={15} />, title: "Regenerate AI report", hint: "fresh insights", action: () => run("/api/insights/digest", "digest") },
    { id: "simulate", group: "AI Actions", icon: <Bot size={15} />, title: "Simulate incoming review", hint: "demo autopilot", action: () => run("/api/reviews/simulate", "simulate") },
    { id: "qr", group: "Navigate", icon: <QrCode size={15} />, title: "Open Standee Studio", action: () => { router.push("/dashboard/reviews/qr-manager"); setOpen(false); } },
    { id: "settings", group: "Navigate", icon: <Settings size={15} />, title: "Business settings", action: () => { router.push("/dashboard/settings"); setOpen(false); } },
    ...locations.flatMap((l) => ([
      { id: `qr-${l.id}`, group: "Locations", icon: <QrCode size={15} />, title: `QR for ${l.name}`, action: () => { router.push(`/dashboard/reviews/qr-manager?location=${l.id}`); setOpen(false); } },
      { id: `open-${l.id}`, group: "Locations", icon: <ExternalLink size={15} />, title: `Preview gateway · ${l.name}`, action: () => { window.open(`/review/${l.id}`, "_blank"); setOpen(false); } },
    ])),
  ], [locations, pendingCount, router, run]);

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter((c) => c.title.toLowerCase().includes(q) || c.group.toLowerCase().includes(q));
  }, [commands, query]);

  const grouped = useMemo(() => {
    const g = {};
    filtered.forEach((c) => { (g[c.group] = g[c.group] || []).push(c); });
    return g;
  }, [filtered]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); setOpen((o) => !o); setQuery(""); setCursor(0);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onNav = (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); setCursor((c) => Math.min(c + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
      if (e.key === "Enter") { e.preventDefault(); filtered[cursor]?.action?.(); }
    };
    window.addEventListener("keydown", onNav);
    return () => window.removeEventListener("keydown", onNav);
  }, [open, filtered, cursor]);

  let flat = -1;
  return (
    <>
      <button
        onClick={() => { setOpen(true); setQuery(""); setCursor(0); }}
        className="w-full flex items-center gap-2.5 bg-white border border-slate-200/60 rounded-2xl px-4 py-3 text-left hover:border-[#4285F4]/40 hover:shadow-sm transition-all active:scale-[0.99] group shadow-sm"
      >
        <Search size={15} className="text-slate-400 group-hover:text-[#4285F4] transition-colors shrink-0" />
        <span className="text-xs font-base text-slate-400 flex-1 truncate">
          Search actions — reply to all, run automation, open QR studio…
        </span>
        <kbd className="hidden sm:flex items-center gap-0.5 text-[10px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-1.5 py-1 rounded-md shrink-0">
          <Command size={9} />K
        </kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-start justify-center p-4 pt-[12vh] animate-in fade-in"
             onClick={() => setOpen(false)}>
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-4"
               onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 px-4 border-b border-slate-100">
              <Search size={17} className="text-slate-400 shrink-0" />
              <input autoFocus value={query}
                onChange={(e) => { setQuery(e.target.value); setCursor(0); }}
                placeholder="Type a command…"
                className="flex-1 py-4 text-sm font-base text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent" />
              <kbd className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-1 rounded shrink-0">ESC</kbd>
            </div>
            <div className="max-h-[52vh] overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <p className="text-center text-xs font-base text-slate-400 py-10">No commands match “{query}”</p>
              ) : Object.entries(grouped).map(([group, items]) => (
                <div key={group} className="px-2 pb-1">
                  <div className="text-[9px] font-base uppercase tracking-widest text-slate-400 px-3 py-2">{group}</div>
                  {items.map((c) => {
                    flat++; const idx = flat; const active = idx === cursor;
                    return (
                      <button key={c.id} onMouseEnter={() => setCursor(idx)} onClick={c.action}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors active:scale-[0.98] ${active ? "bg-[#4285F4] text-white shadow-md" : "text-slate-700 hover:bg-slate-50"}`}>
                        <span className={active ? "text-white" : "text-slate-400"}>
                          {busy === c.id ? <Loader2 size={15} className="animate-spin" /> : c.icon}
                        </span>
                        <span className="text-xs font-bold flex-1 truncate">{c.title}</span>
                        {c.hint && <span className={`text-[10px] font-bold ${active ? "text-white/70" : "text-slate-400"}`}>{c.hint}</span>}
                        {active && <CornerDownLeft size={12} className="text-white/70 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center gap-4 text-[9px] font-bold text-slate-400">
              <span>↑↓ navigate</span>
              <span className="flex items-center gap-1"><CornerDownLeft size={9} /> run</span>
              <span className="ml-auto flex items-center gap-1"><MapPin size={9} /> {locations.length} locations</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ═════════════════════════════ 2. AI INSIGHTS ═════════════════════════════ */

function Sparkline({ trend }) {
  const w = 260, h = 52, pad = 3;
  const max = Math.max(...trend.map((t) => t.count), 1);
  const step = trend.length > 1 ? (w - pad * 2) / (trend.length - 1) : 0;
  const pts = trend.map((t, i) => [pad + i * step, h - pad - (t.count / max) * (h - pad * 2)]);
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-14" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4285F4" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#4285F4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${pts[pts.length - 1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`} fill="url(#sf)" />
      <path d={line} fill="none" stroke="#4285F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => trend[i].count > 0 ? <circle key={i} cx={p[0]} cy={p[1]} r="2.5" fill="#4285F4" /> : null)}
    </svg>
  );
}

function InsightStat({
  label,
  value,
  tone = "blue",
  suffix,
}) {
  const styles = {
    blue: "bg-blue-50/70 border-blue-100 text-[#3956BC]",
    amber: "bg-amber-50/70 border-amber-100 text-amber-600",
    green: "bg-emerald-50/70 border-emerald-100 text-emerald-600",
    rose: "bg-rose-50/70 border-rose-100 text-rose-600",
  };

  return (
    <div
      className={`rounded-2xl border px-3 py-3 ${styles[tone]}`}
    >
      <div className="flex items-end gap-1">
        <span className="text-xl font-bold tracking-tight text-slate-900">
          {value}
        </span>

        {suffix}
      </div>

      <p className="mt-1 text-[9px] font-base  opacity-90">
        {label}
      </p>
    </div>
  );
}

function AiInsights({
  reviews = [],
  funnel = {},
  insights = {},
  onRefresh,
}) {
  const [loading, setLoading] = useState(false);

  const safeReviews = Array.isArray(reviews) ? reviews : [];

  /* =====================================================
     REAL REVIEW METRICS
  ====================================================== */

  const now = Date.now();
  const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;
  const fourteenDaysAgo = now - 14 * 24 * 60 * 60 * 1000;

  const thisWeek = safeReviews.filter((review) => {
    const time = new Date(review.createdAt).getTime();
    return Number.isFinite(time) && time >= sevenDaysAgo;
  });

  const previousWeek = safeReviews.filter((review) => {
    const time = new Date(review.createdAt).getTime();
    return Number.isFinite(time) && time >= fourteenDaysAgo && time < sevenDaysAgo;
  });

  const ratedReviews = safeReviews.filter(
    (review) =>
      Number(review.rating) >= 1 &&
      Number(review.rating) <= 5 &&
      review.status !== "shielded"
  );

  const previousRated = previousWeek.filter(
    (review) =>
      Number(review.rating) >= 1 &&
      Number(review.rating) <= 5 &&
      review.status !== "shielded"
  );

  const averageRating =
    ratedReviews.length > 0
      ? (
          ratedReviews.reduce((sum, review) => sum + Number(review.rating), 0) /
          ratedReviews.length
        ).toFixed(1)
      : "—";

  const currentAverage =
    ratedReviews.length > 0
      ? ratedReviews.reduce((sum, review) => sum + Number(review.rating), 0) /
        ratedReviews.length
      : null;

  const previousAverage =
    previousRated.length > 0
      ? previousRated.reduce((sum, review) => sum + Number(review.rating), 0) /
        previousRated.length
      : null;

  const ratingDelta =
    currentAverage !== null && previousAverage !== null
      ? Number((currentAverage - previousAverage).toFixed(1))
      : 0;

  const pending = safeReviews.filter((review) => review.status === "pending").length;
  const replied = safeReviews.filter((review) => review.status === "replied").length;
  const sentToGoogle = safeReviews.filter((review) => review.status === "sent_to_google").length;
  const shielded = safeReviews.filter((review) => review.status === "shielded").length;

  const responseRate =
    safeReviews.length > 0
      ? Math.round(((replied + sentToGoogle) / safeReviews.length) * 100)
      : 0;

  /* =====================================================
     RATING TREND
  ====================================================== */

  const TrendIcon = ratingDelta > 0 ? TrendingUp : ratingDelta < 0 ? TrendingDown : Minus;

  const trendColor =
    ratingDelta > 0
      ? "text-emerald-600"
      : ratingDelta < 0
        ? "text-rose-600"
        : "text-slate-500";

  /* =====================================================
     14 DAY REVIEW TREND
  ====================================================== */

  const trend = Array.from({ length: 14 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (13 - index));

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const dateKey = `${year}-${month}-${day}`;

    const count = safeReviews.filter((review) => {
      const reviewDate = new Date(review.createdAt);
      const reviewKey = `${reviewDate.getFullYear()}-${String(
        reviewDate.getMonth() + 1
      ).padStart(2, "0")}-${String(reviewDate.getDate()).padStart(2, "0")}`;

      return reviewKey === dateKey;
    }).length;

    return {
      date: date.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      count,
    };
  });

  const total14DayReviews = trend.reduce((sum, item) => sum + item.count, 0);

  /* =====================================================
     RATING DISTRIBUTION
  ====================================================== */

  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: ratedReviews.filter((review) => Number(review.rating) === star).length,
  }));

  const maxDistribution = Math.max(...distribution.map((item) => item.count), 1);

  /* =====================================================
     REVIEW TOPICS
  ====================================================== */

  const topicMap = {};

  safeReviews.forEach((review) => {
    if (!Array.isArray(review.chips)) return;

    review.chips.forEach((chip) => {
      const topic = String(chip || "").trim();
      if (!topic) return;
      topicMap[topic] = (topicMap[topic] || 0) + 1;
    });
  });

  const topics = Object.entries(topicMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([topic, count]) => ({ topic, count }));

  /* =====================================================
     ACTIONABLE INSIGHTS
  ====================================================== */

  const actions = [];

  if (pending > 0) {
    actions.push({
      priority: "high",
      icon: <MessageSquareReply size={16} />,
      title: `${pending} review${pending === 1 ? "" : "s"} waiting for reply`,
      detail: "Reply while the interaction is still fresh.",
      action: "Open inbox",
      href: "#review-inbox",
    });
  }

  if (shielded > 0) {
    actions.push({
      priority: "high",
      icon: <ShieldAlert size={16} />,
      title: `${shielded} private issue${shielded === 1 ? "" : "s"} open`,
      detail: "Review the feedback and resolve the underlying problem.",
      action: "Review feedback",
      href: "#private-feedback",
    });
  }

  if (responseRate < 80 && safeReviews.length > 0) {
    actions.push({
      priority: "medium",
      icon: <Clock size={16} />,
      title: `Response rate is ${responseRate}%`,
      detail: "You can improve the consistency of review responses.",
      action: "Improve response",
      href: "#review-inbox",
    });
  }

  if (currentAverage !== null && currentAverage < 4) {
    actions.push({
      priority: "high",
      icon: <Star size={16} className="fill-current" />,
      title: `Average rating is ${currentAverage.toFixed(1)}★`,
      detail: "Inspect lower-rated reviews and identify recurring problems.",
      action: "Inspect reviews",
      href: "#review-inbox",
    });
  }

  if (ratingDelta < 0) {
    actions.push({
      priority: "medium",
      icon: <TrendingDown size={16} />,
      title: `Rating dropped ${Math.abs(ratingDelta).toFixed(1)}★`,
      detail: "Compare the latest reviews with the previous 7-day period.",
      action: "View trend",
      href: "#review-inbox",
    });
  }

  if (actions.length === 0) {
    actions.push({
      priority: "low",
      icon: <CircleCheck size={16} />,
      title: "Everything looks healthy",
      detail: "No immediate review issue requires attention.",
      action: "View inbox",
      href: "#review-inbox",
    });
  }

  /* =====================================================
     REFRESH
  ====================================================== */

  const refresh = async () => {
    setLoading(true);
    try {
      await onRefresh?.();
    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     UI / RENDER
  ====================================================== */

  return (
    <section className="relative overflow-hidden bg-white border border-slate-200 rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-8 shadow-sm mt-6">
      
      {/* Signature Ambient Blur Accent */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 rounded-full blur-[100px] opacity-20 pointer-events-none bg-blue-500"></div>

      <div className="relative z-10 flex flex-col gap-6 sm:gap-8">
        
        {/* ================= HEADER ================= */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
          <div className="flex min-w-0 items-start gap-4">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md">
              <Brain size={20} />
              <span className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1.5 bg-slate-900 text-white text-[9px] font-base  tracking-widest rounded-xl ">
                  Intelligence
                </span>
                <span className="flex items-center gap-1.5 text-[9px] font-base  tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Sync
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-base text-slate-900 tracking-tight">
                Review Insights
              </h2>
              <p className="text-xs sm:text-sm font-medium text-slate-500 mt-1 max-w-xl leading-relaxed">
                Understand your performance, spot reputation risks, and act on what matters most.
              </p>
            </div>
          </div>

         
        </div>

        {/* ================= KPI BENTO ================= */}
        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          <InsightStat 
            label="7-day reviews" 
            value={thisWeek.length} 
            tone="blue" 
          />
          <InsightStat
            label="Avg rating"
            value={averageRating}
            tone="amber"
            suffix={
              ratingDelta !== 0 ? (
                <span className={`flex items-center gap-0.5 text-[9px] font-base uppercase tracking-widest ${trendColor}`}>
                  <TrendIcon size={10} />
                  {Math.abs(ratingDelta)}
                </span>
              ) : null
            }
          />
          <InsightStat
            label="Response"
            value={`${responseRate}%`}
            tone={responseRate >= 80 ? "green" : responseRate > 0 ? "amber" : "blue"}
          />
          <InsightStat
            label="Issues"
            value={shielded}
            tone={shielded === 0 ? "green" : "rose"}
          />
        </div>

        {/* ================= ANALYTICS BENTO ================= */}
        <div className="grid gap-4 sm:grid-cols-2">
          
          {/* Review activity inner card */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                  Review activity
                </p>
                <p className="mt-1 text-sm font-base tracking-tight text-slate-900">
                  Last 14 days
                </p>
              </div>
              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-slate-500 shadow-sm">
                {total14DayReviews} Total
              </span>
            </div>

            <div className="h-28 w-full sm:h-32">
              <Sparkline trend={trend} />
            </div>

            <div className="mt-3 flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-slate-400">
              <span>{trend[0]?.date}</span>
              <span className="flex items-center gap-1.5 text-slate-600">
                <span className={`h-1.5 w-1.5 rounded-full ${ratingDelta >= 0 ? "bg-emerald-500" : "bg-rose-500"}`} />
                {ratingDelta > 0 ? `+${ratingDelta}★` : ratingDelta < 0 ? `${ratingDelta}★` : "Stable"}
              </span>
              <span>{trend[trend.length - 1]?.date}</span>
            </div>
          </div>

          {/* Rating distribution inner card */}
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                  Rating distribution
                </p>
                <p className="mt-1 text-sm font-base tracking-tight text-slate-900">
                  Customer response
                </p>
              </div>
              <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-slate-500 shadow-sm">
                {ratedReviews.length} Rated
              </span>
            </div>

            <div className="space-y-3">
              {distribution.map((item) => (
                <div key={item.star} className="flex items-center gap-3">
                  <span className="flex w-8 items-center justify-between text-[10px] font-base text-slate-600">
                    {item.star} <Star size={10} className="fill-amber-400 text-amber-400" />
                  </span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-200/50">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.count / maxDistribution) * 100}%` }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className={`h-full rounded-full ${item.star >= 4 ? "bg-[#3956BC]" : item.star === 3 ? "bg-amber-400" : "bg-rose-400"}`}
                    />
                  </div>
                  <span className="w-6 text-right text-[10px] font-bold text-slate-500">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ================= CUSTOMER TOPICS ================= */}
        {topics.length > 0 && (
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                  Customer topics
                </p>
                <p className="mt-1 text-sm font-base tracking-tight text-slate-900">
                  What people are talking about
                </p>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                Based on tags
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {topics.map((topic) => (
                <span
                  key={topic.topic}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-base uppercase tracking-widest text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-100 shadow-sm"
                >
                  {topic.topic}
                  <span className="rounded-lg bg-slate-100 px-1.5 py-0.5 text-[9px] font-base text-slate-500">
                    {topic.count}
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* ================= ACTION CENTER ================= */}
        <div>
          <div className="flex items-end justify-between gap-3 mb-4 px-1">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                Recommended actions
              </p>
              <p className="mt-1 text-sm font-base tracking-tight text-slate-900">
                Focus on what matters
              </p>
            </div>
            <Lightbulb size={18} className="text-amber-500 mb-0.5" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {actions.slice(0, 4).map((item, index) => {
              const isHigh = item.priority === "high";
              const isMedium = item.priority === "medium";

              return (
                <a
                  key={`${item.title}-${index}`}
                  href={item.href}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md active:scale-[0.98] hover:bg-white"
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-1 ${
                      isHigh ? "bg-rose-400" : isMedium ? "bg-amber-400" : "bg-emerald-400"
                    }`}
                  />
                  
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isHigh
                          ? "border-rose-200 bg-rose-50 text-rose-500"
                          : isMedium
                            ? "border-amber-200 bg-amber-50 text-amber-500"
                            : "border-emerald-200 bg-emerald-50 text-emerald-500"
                      }`}
                    >
                      {item.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-base text-slate-900 tracking-tight">
                          {item.title}
                        </p>
                        <ChevronRight
                          size={14}
                          className="mt-0.5 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-slate-600"
                        />
                      </div>

                      <p className="mt-1 text-[10px] font-medium leading-relaxed text-slate-500">
                        {item.detail}
                      </p>

                      <span
                        className={`mt-3.5 inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-widest ${
                          isHigh
                            ? "border border-rose-200 bg-rose-50 text-rose-600"
                            : isMedium
                              ? "border border-amber-200 bg-amber-50 text-amber-600"
                              : "border border-emerald-200 bg-emerald-50 text-emerald-600"
                        }`}
                      >
                        {item.action}
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
/* ═══════════════════════ 3. QR SWITCHER + SCAN FUNNEL ═════════════════════ */

function QrSwitcher({ locations, standTagline }) {
  const [activeId, setActiveId] = useState(locations[0]?.id ?? null);
  const [copied, setCopied] = useState(false);
  const active = locations.find((l) => l.id === activeId) || locations[0];
  if (!active) return null;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex gap-2 overflow-x-auto pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {locations.map((loc) => (
          <button key={loc.id} onClick={() => setActiveId(loc.id)}
            className={`shrink-0 snap-center px-4 py-2 rounded-xl text-[11px] font-bold transition-all active:scale-95 ${loc.id === activeId ? "bg-[#4285F4] text-white shadow-lg shadow-blue-500/25" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
            {loc.name}
          </button>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <div className="relative shrink-0 group">
          <div className="absolute -inset-1.5 bg-gradient-to-br from-[#4285F4] to-indigo-500 rounded-3xl opacity-20 blur-md group-hover:opacity-40 transition-opacity duration-500"></div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
<img 
  key={active.id} 
  src={`https://quickchart.io/qr?text=${encodeURIComponent(active.reviewUrl || `/review/${active.id}`)}&size=400&margin=1`} 
  alt={`QR for ${active.name}`}
  className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg animate-fade-up" 
/>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md whitespace-nowrap">
            {standTagline || "Scan → Review"}
          </div>
        </div>
        <div className="flex-1 w-full text-center sm:text-left">
          <h3 className="font-bold text-slate-900 text-sm tracking-tight">{active.name}</h3>
          <p className="text-[11px] font-medium text-slate-400 mt-1 break-all">{active.reviewUrl}</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-4">
            <Link href={`/dashboard/reviews/qr-manager?location=${active.id}`}
              className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-[11px] font-bold hover:bg-black transition-all active:scale-95">
              <Download size={14} /> Standee Studio
            </Link>
            <a href={`/review/${active.id}`} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#4285F4] text-white px-4 py-2.5 rounded-xl text-[11px] font-bold hover:bg-blue-600 transition-all active:scale-95">
              <ExternalLink size={14} /> Test Page
            </a>
           <button
  onClick={() => {
    navigator.clipboard.writeText(`${window.location.origin}/review/${active.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }}
  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[11px] font-bold border transition-all active:scale-95 ${copied ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-white text-slate-600 border-slate-200 hover:border-[#4285F4]"}`}
>
  {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}{copied ? "Copied!" : "Copy Link"}
</button>
          </div>
          <p className="text-[10px] font-medium text-slate-400 mt-4 leading-relaxed">
            4–5★ flow straight to Google · 1–3★ are captured privately by your Reputation Shield.
          </p>
        </div>
      </div>
    </div>
  );
}

function ScanFunnel({ funnel }) {
  const stages = [
    { key: "taps", label: "QR Taps", sub: "ratings started", ...funnel.taps, bar: "bg-[#4285F4]", text: "text-[#4285F4]", chip: "bg-blue-50 text-[#4285F4] border-blue-100" },
    { key: "submitted", label: "Reviews Captured", sub: "copied → Google", ...funnel.submitted, bar: "bg-emerald-500", text: "text-emerald-600", chip: "bg-emerald-50 text-emerald-600 border-emerald-100" },
    { key: "shielded", label: "Shielded", sub: "kept off Google", ...funnel.shielded, bar: "bg-rose-500", text: "text-rose-500", chip: "bg-rose-50 text-rose-500 border-rose-100" },
  ];
  const max = Math.max(funnel.taps.total, funnel.submitted.total, funnel.shielded.total, 1);
  const conv = funnel.taps.total > 0 ? Math.round((funnel.submitted.total / funnel.taps.total) * 100) : 0;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="font-bold text-slate-900 tracking-tight text-sm flex items-center gap-2">
            Scan Performance
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </h3>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">Every standee tap, measured live</p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xl font-bold tracking-tight text-slate-900">{conv}%</div>
          <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">tap → review</div>
        </div>
      </div>
      <div className="space-y-4">
        {stages.map((s, i) => (
          <div key={s.key}>
            <div className="flex items-baseline justify-between mb-1.5">
              <div className="flex items-baseline gap-2">
                <span className={`text-lg font-bold tracking-tight ${s.text}`}>{s.total}</span>
                <span className="text-xs font-bold text-slate-700">{s.label}</span>
                <span className="text-[10px] font-medium text-slate-400 hidden sm:inline">{s.sub}</span>
              </div>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md border ${s.chip}`}>today +{s.today}</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${s.bar} animate-grow-bar`}
                style={{ width: `${Math.max((s.total / max) * 100, 3)}%`, animationDelay: `${i * 120}ms` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════ 4. AUTOMATION CENTER ═════════════════════════ */

const RULES = [
  { key: "enableSmartReminders", icon: <Bell size={17} />, tone: "bg-blue-50 text-[#4285F4] border-blue-100", title: "Smart Reminders", desc: "Nudges customers who scanned but never posted their review." },
  { key: "enableFestivalGreetings", icon: <PartyPopper size={17} />, tone: "bg-amber-50 text-amber-600 border-amber-100", title: "Festival Greetings", desc: "Auto-sends festive wishes so your name stays top of mind." },
  { key: "enableDrySpellProtection", icon: <ShieldAlert size={17} />, tone: "bg-rose-50 text-rose-500 border-rose-100", title: "Dry-Spell Protection", desc: "Detects a drop in new reviews and triggers a fresh request wave." },
  { key: "usePersonalization", icon: <UserCheck size={17} />, tone: "bg-emerald-50 text-emerald-600 border-emerald-100", title: "Personalization", desc: "Uses the customer's name and their tapped tags in every reply." },
];

const FLOW = [
  { icon: <QrCode size={14} />, title: "Scan", sub: "QR standee" },
  { icon: <Star size={14} />, title: "Rate", sub: "1 tap" },
  { icon: <Route size={14} />, title: "Route", sub: "4–5★ Google · 1–3★ private" },
  { icon: <Sparkles size={14} />, title: "Reply", sub: "AI + SEO keyword" },
];

function AutomationCenter({ settings = {}, keywords = [], shopName }) {
  // 🔥 FIX: Default to {} if settings is null/undefined
  const [state, setState] = useState(settings || {});
  const safeState = state || {};
  const [savingKey, setSavingKey] = useState(null);

  const save = async (patch, key) => {
    setSavingKey(key);
    const prev = safeState;
    setState((s) => ({ ...(s || {}), ...patch }));
    try {
      const res = await fetch("/api/business/automation", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setState((s) => ({ ...(s || {}), ...(data.settings || {}) }));
    } catch { setState(prev); }
    finally { setTimeout(() => setSavingKey(null), 350); }
  };

  // 🔥 FIX: Read from safeState instead of state so it never crashes
  const active = RULES.filter((r) => safeState[r.key]).length + (safeState.fullAutopilot ? 1 : 0);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className={`p-5 sm:p-6 transition-colors duration-500 ${safeState.fullAutopilot ? "bg-gradient-to-br from-[#4285F4] to-indigo-700" : "bg-slate-900"}`}>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur border border-white/20 flex items-center justify-center text-white shrink-0 group">
              <div className="group-hover:scale-110 transition-transform duration-300"><Bot size={22} /></div>
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-white tracking-tight text-sm flex items-center gap-2">
                Full Autopilot
                {safeState.fullAutopilot && (
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-emerald-300 bg-emerald-400/15 border border-emerald-300/30 px-2 py-0.5 rounded-md">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-300"></span>
                    </span>Running
                  </span>
                )}
              </h3>
              <p className="text-[11px] font-medium text-white/70 mt-0.5 truncate">
                {safeState.fullAutopilot ? `Replying for ${shopName} without you lifting a finger` : "Paused — reviews wait for your manual reply"}
              </p>
            </div>
          </div>
          <button onClick={() => save({ fullAutopilot: !safeState.fullAutopilot }, "fullAutopilot")} aria-label="Toggle autopilot"
            className={`relative w-14 h-8 rounded-full transition-colors duration-300 shrink-0 ${safeState.fullAutopilot ? "bg-emerald-400" : "bg-white/20"}`}>
            <span className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 flex items-center justify-center ${safeState.fullAutopilot ? "left-7" : "left-1"}`}>
              {savingKey === "fullAutopilot" && <Loader2 size={12} className="animate-spin text-slate-400" />}
            </span>
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2 mt-5">
          {FLOW.map((f, i) => (
            <div key={i} className="bg-white/10 backdrop-blur border border-white/10 rounded-xl px-2 py-2.5 text-center">
              <div className="text-white/90 flex justify-center mb-1">{f.icon}</div>
              <div className="text-[10px] font-bold text-white">{f.title}</div>
              <div className="text-[8px] font-medium text-white/60 leading-tight mt-0.5">{f.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-1">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Zap size={13} /> Automation Rules</h4>
          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">{active}/5 active</span>
        </div>
        <div className="divide-y divide-slate-100">
          {RULES.map((rule) => (
            <div key={rule.key} className="flex items-center gap-3 py-3">
              <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${rule.tone}`}>{rule.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold tracking-tight text-slate-900">{rule.title}</div>
                <div className="text-[10px] font-medium text-slate-400 leading-snug">{rule.desc}</div>
              </div>
              <button onClick={() => save({ [rule.key]: !safeState[rule.key] }, rule.key)}
                className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${safeState[rule.key] ? "bg-emerald-500" : "bg-slate-200"}`}>
                <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all flex items-center justify-center ${safeState[rule.key] ? "left-[1.375rem]" : "left-0.5"}`}>
                  {savingKey === rule.key && <Loader2 size={10} className="animate-spin text-slate-400" />}
                </span>
              </button>
            </div>
          ))}
        </div>

        <div className="pt-4 mt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-1.5"><Languages size={11} /> Reply Language</span>
            <select value={safeState.aiLanguage || "English"} onChange={(e) => save({ aiLanguage: e.target.value }, "aiLanguage")}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#4285F4]">
              {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          {[{ k: "revisitDays", label: "Revisit After" }, { k: "cooldownPeriod", label: "Cooldown" }].map((f) => (
            <div key={f.k}>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 mb-1.5"><CalendarClock size={11} /> {f.label}</span>
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                <input type="number" min="1" value={safeState[f.k] ?? 30}
                  onChange={(e) => setState((s) => ({ ...(s || {}), [f.k]: e.target.value }))}
                  onBlur={(e) => save({ [f.k]: e.target.value }, f.k)}
                  className="w-full bg-transparent text-xs font-bold text-slate-700 focus:outline-none" />
                <span className="text-[10px] font-bold text-slate-400 shrink-0">days</span>
              </div>
            </div>
          ))}
        </div>

        {(keywords || []).length > 0 && (
          <div className="pt-4 mt-2 border-t border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 block">SEO keywords injected into every reply</span>
            <div className="flex flex-wrap gap-1.5">
              {(keywords || []).map((k, i) => (
                <span key={i} className={`text-[11px] font-bold px-3 py-1.5 rounded-lg border ${i === 0 ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-slate-50 text-slate-600 border-slate-200"}`}>
                  {i === 0 && <Sparkles size={10} className="inline mr-1 -mt-0.5" />}{k}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═════════════════════════════ 5. REVIEW INBOX ════════════════════════════ */

function StatusBadge({ status }) {
  const map = {
    pending: { label: "Needs Reply", cls: "bg-amber-50 text-amber-600 border-amber-100", icon: <Clock size={10} /> },
    replied: { label: "AI Replied", cls: "bg-emerald-50 text-emerald-600 border-emerald-100", icon: <Bot size={10} /> },
    shielded: { label: "Shielded · Private", cls: "bg-rose-50 text-rose-500 border-rose-100", icon: <ShieldCheck size={10} /> },
    sent_to_google: { label: "On Google", cls: "bg-blue-50 text-[#4285F4] border-blue-100", icon: <ExternalLink size={10} /> },
  };
  const s = map[status] || map.pending;
  return (
    <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${s.cls}`}>
      {s.icon} {s.label}
    </span>
  );
}

function HighlightedReply({ text, seoPhrase }) {
  if (!seoPhrase) return <p className="text-xs text-slate-700 leading-relaxed">{text}</p>;
  const idx = text.toLowerCase().indexOf(seoPhrase.toLowerCase());
  if (idx === -1) return <p className="text-xs text-slate-700 leading-relaxed">{text}</p>;
  return (
    <p className="text-xs text-slate-700 leading-relaxed">
      {text.slice(0, idx)}
      <mark className="bg-amber-100 text-amber-800 font-base rounded px-0.5">{text.slice(idx, idx + seoPhrase.length)}</mark>
      {text.slice(idx + seoPhrase.length)}
    </p>
  );
}

const AVATARS = ["bg-blue-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-indigo-500", "bg-teal-500"];

function ReviewInbox({ initialReviews, seoPhrase, locationsById, onToast }) {
  const [reviews, setReviews] = useState(initialReviews);
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [simBusy, setSimBusy] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [variants, setVariants] = useState({});
  const [variantBusy, setVariantBusy] = useState(null);

  useEffect(() => { setReviews(initialReviews); }, [initialReviews]);

  const stats = useMemo(() => {
    const pending = reviews.filter((r) => r.status === "pending").length;
    const replied = reviews.filter((r) => r.status === "replied").length;
    const shielded = reviews.filter((r) => r.status === "shielded").length;
    const rated = reviews.filter((r) => r.status !== "shielded" && r.status !== "sent_to_google");
    const avg = rated.length ? (rated.reduce((s, r) => s + r.rating, 0) / rated.length).toFixed(1) : "—";
    return { total: reviews.length, pending, replied, shielded, avg };
  }, [reviews]);

  const visible = useMemo(() => {
    if (filter === "all") return reviews;
    return reviews.filter((r) => r.status === filter);
  }, [reviews, filter]);

  const generateReply = async (reviewId) => {
    setBusyId(reviewId);
    try {
      const res = await fetch("/api/reviews/reply", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reviewId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? data.review : r)));
      onToast("AI reply generated ✓");
    } catch { onToast("Something went wrong — try again"); }
    finally { setBusyId(null); }
  };

  const replyAll = async () => {
    setBulkBusy(true);
    try {
      const res = await fetch("/api/reviews/reply-all", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setReviews(data.reviews);
      onToast(`AI replied to ${data.count} review${data.count === 1 ? "" : "s"} ✓`);
    } catch { onToast("Something went wrong — try again"); }
    finally { setBulkBusy(false); }
  };

  const simulate = async () => {
    setSimBusy(true);
    try {
      const res = await fetch("/api/reviews/simulate", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setReviews((prev) => [data.review, ...prev]);
      onToast(data.autoReplied ? "New Google review — AI replied automatically ✓" : "New Google review landed (autopilot off)");
    } catch { onToast("Something went wrong — try again"); }
    finally { setSimBusy(false); }
  };

  const loadVariants = async (reviewId) => {
    if (variants[reviewId]) { setVariants((v) => ({ ...v, [reviewId]: null })); return; }
    setVariantBusy(reviewId);
    try {
      const res = await fetch("/api/reviews/variants", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reviewId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setVariants((v) => ({ ...v, [reviewId]: data.variants }));
    } catch { onToast("Couldn't load variants"); }
    finally { setVariantBusy(null); }
  };

  const applyVariant = async (reviewId, text) => {
    setBusyId(reviewId);
    try {
      const res = await fetch("/api/reviews/reply", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId, replyText: text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error();
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? data.review : r)));
      setVariants((v) => ({ ...v, [reviewId]: null }));
      onToast("Reply applied ✓");
    } catch { onToast("Something went wrong — try again"); }
    finally { setBusyId(null); }
  };

  const copyReply = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
    onToast("Reply copied — paste it on Google ✓");
  };

  const tabs = [
    { id: "all", label: "All", count: stats.total },
    { id: "pending", label: "Pending", count: stats.pending },
    { id: "replied", label: "Replied", count: stats.replied },
    { id: "shielded", label: "Shielded", count: stats.shielded },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="p-5 sm:p-6 pb-0">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5">
          <div>
            <h2 className="font-bold text-slate-900 tracking-tight text-base sm:text-lg flex items-center gap-2">
              <div className="p-1.5 bg-violet-100 text-violet-600 rounded-lg"><MessageSquareReply size={18} /></div>
              AI Reply Center
            </h2>
            <p className="text-xs text-slate-500 font-medium mt-1.5">Every review answered with your SEO keywords — in one tap.</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={simulate} disabled={simBusy}
              className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-3 rounded-2xl text-xs font-bold hover:border-[#4285F4] hover:text-[#4285F4] transition-all active:scale-95 disabled:opacity-40">
              {simBusy ? <RefreshCw size={15} className="animate-spin" /> : <Radio size={15} />} Simulate
            </button>
            <button onClick={replyAll} disabled={bulkBusy || stats.pending === 0}
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-2xl text-xs font-bold hover:bg-black transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed">
              {bulkBusy ? <RefreshCw size={16} className="animate-spin" /> : <Sparkles size={16} className="text-amber-300" />}
              {bulkBusy ? "Replying…" : `AI Reply All (${stats.pending})`}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-5">
          {[
            { label: "Avg Rating", value: stats.avg, icon: <Star size={13} className="text-amber-400 fill-amber-400" /> },
            { label: "Pending", value: stats.pending, icon: <Clock size={13} className="text-amber-500" /> },
            { label: "AI Replied", value: stats.replied, icon: <Bot size={13} className="text-emerald-500" /> },
            { label: "Shielded", value: stats.shielded, icon: <ShieldCheck size={13} className="text-rose-500" /> },
          ].map((s) => (
            <div key={s.label} className="bg-slate-50 border border-slate-100 rounded-2xl px-2 py-3 text-center">
              <div className="flex items-center justify-center gap-1 text-base sm:text-lg font-base text-slate-900">{s.icon} {s.value}</div>
              <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Swipeable Tabs for Mobile */}
        <div className="flex gap-2 overflow-x-auto pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setFilter(t.id)}
              className={`shrink-0 snap-center px-4 py-2 rounded-xl text-[11px] font-bold transition-all active:scale-95 ${filter === t.id ? "bg-slate-900 text-white shadow-md" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
              {t.label} <span className={filter === t.id ? "text-slate-300" : "text-slate-400"}>{t.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-6 space-y-3">
        {visible.length === 0 ? (
          <div className="text-center py-10">
            <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3"><Inbox size={24} className="text-slate-300" /></div>
            <p className="text-sm font-bold text-slate-700">All clear here 🎉</p>
            <p className="text-xs text-slate-400 font-medium mt-1">No reviews in this bucket right now.</p>
          </div>
        ) : visible.map((review) => (
          <div key={review.id} className="border border-slate-100 bg-slate-50/60 rounded-2xl p-4 hover:border-slate-200 hover:bg-white transition-all duration-300 animate-fade-up">
            <div className="flex items-start gap-3">
              <div className={`w-9 h-9 rounded-full ${AVATARS[review.reviewerName.length % AVATARS.length]} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}>
                {review.reviewerName.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center flex-wrap gap-y-1">
                    <span className="text-xs font-bold text-slate-900">{review.reviewerName}</span>
                    <span className="text-[10px] font-medium text-slate-400 ml-2">{timeAgo(review.createdAt)}</span>
                    {locationsById?.[review.locationId] && (
                      <span className="hidden sm:inline text-[10px] font-medium text-slate-400 ml-2">· {locationsById[review.locationId]}</span>
                    )}
                    {review.sourceTag && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded ml-2">via {review.sourceTag}</span>
                    )}
                  </div>
                  <StatusBadge status={review.status} />
                </div>

                <div className="flex items-center gap-2 mt-1">
                  <Stars rating={review.rating} />
                  <span className="text-[10px] font-bold text-slate-400">{review.rating}.0</span>
                </div>

                {review.content && <p className="text-xs text-slate-600 leading-relaxed mt-2">{review.content}</p>}

                {review.chips?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {review.chips.map((chip, i) => (
                      <span key={i} className="text-[9px] font-bold text-slate-500 bg-white border border-slate-200 rounded-md px-1.5 py-0.5">#{chip}</span>
                    ))}
                  </div>
                )}

                {review.replyText && (
                  <div className="mt-3 bg-white border border-emerald-100 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-600 mb-1.5">
                      <Bot size={11} /> AI Draft Reply {review.status === "shielded" && "· Private"}
                    </div>
                    <HighlightedReply text={review.replyText} seoPhrase={seoPhrase} />

                    {(review.status === "replied" || (review.status === "shielded" && review.replyText)) && (
                      <div className="flex gap-1.5 mt-2.5 flex-wrap">
                        <button onClick={() => copyReply(review.id, review.replyText)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all active:scale-95 ${copiedId === review.id ? "bg-emerald-500 text-white" : "bg-slate-900 text-white hover:bg-black"}`}>
                          {copiedId === review.id ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                          {copiedId === review.id ? "Copied!" : "Copy Reply"}
                        </button>
                        {review.status === "shielded" ? (
                          <a href={`https://wa.me/?text=${encodeURIComponent(review.replyText)}`} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold bg-white border border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-all active:scale-95">
                            Send on WhatsApp <ExternalLink size={11} />
                          </a>
                        ) : (
                          <a href="https://business.google.com/reviews" target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold bg-white border border-slate-200 text-slate-600 hover:border-[#4285F4] hover:text-[#4285F4] transition-all active:scale-95">
                            Open Google <ExternalLink size={11} />
                          </a>
                        )}
                        <button onClick={() => loadVariants(review.id)} disabled={variantBusy === review.id}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold bg-white border border-violet-200 text-violet-600 hover:bg-violet-50 transition-all active:scale-95 disabled:opacity-50">
                          {variantBusy === review.id ? <RefreshCw size={11} className="animate-spin" /> : <Wand2 size={11} />}
                          {variants[review.id] ? "Hide tones" : "Rewrite"}
                        </button>
                      </div>
                    )}

                    {variants[review.id] && (
                      <div className="mt-2.5 space-y-1.5 animate-fade-up">
                        <span className="text-[9px] font-base uppercase tracking-wider text-violet-500">Pick a tone</span>
                        {variants[review.id].map((v) => (
                          <button key={v.tone} onClick={() => applyVariant(review.id, v.text)} disabled={busyId === review.id}
                            className="w-full text-left p-2.5 rounded-xl border border-slate-200 bg-white hover:border-violet-400 hover:bg-violet-50/40 transition-all active:scale-[0.99] disabled:opacity-50">
                            <span className="text-[9px] font-base uppercase tracking-wider text-violet-600 flex items-center gap-1 mb-1">{v.emoji} {v.label}</span>
                            <span className="text-[11px] text-slate-600 leading-snug block">{v.text}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {review.status === "pending" && (
              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[10px] font-base text-slate-400 flex items-center gap-1">
                  <Sparkles size={11} className="text-amber-400" /> Uses keyword:
                  <span className="text-slate-600 truncate max-w-[140px] sm:max-w-none">&ldquo;{seoPhrase}&rdquo;</span>
                </span>
                <button onClick={() => generateReply(review.id)} disabled={busyId === review.id}
                  className="shrink-0 inline-flex items-center gap-1.5 bg-[#4285F4] text-white px-4 py-2 rounded-xl text-[11px] font-bold hover:bg-blue-600 transition-all active:scale-95 disabled:opacity-50">
                  {busyId === review.id ? <RefreshCw size={13} className="animate-spin" /> : <Bot size={13} />}
                  {busyId === review.id ? "Writing…" : "AI Reply"}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════ 6. AUTOMATION LOG ═════════════════════════════ */

const TYPE_META = {
  AI_REPLY: { icon: <Bot size={14} />, cls: "bg-violet-50 text-violet-600 border-violet-100" },
  REMINDER: { icon: <Bell size={14} />, cls: "bg-blue-50 text-[#4285F4] border-blue-100" },
  DRY_SPELL: { icon: <ShieldAlert size={14} />, cls: "bg-amber-50 text-amber-600 border-amber-100" },
  FESTIVAL: { icon: <PartyPopper size={14} />, cls: "bg-pink-50 text-pink-600 border-pink-100" },
  SHIELD_ALERT: { icon: <Siren size={14} />, cls: "bg-rose-50 text-rose-500 border-rose-100" },
  DIGEST: { icon: <FileText size={14} />, cls: "bg-slate-100 text-slate-600 border-slate-200" },
};
const STATUS_META = {
  done: { icon: <CheckCircle2 size={11} />, cls: "text-emerald-600", label: "done" },
  queued: { icon: <Clock size={11} />, cls: "text-amber-600", label: "queued" },
  skipped: { icon: <MinusCircle size={11} />, cls: "text-slate-400", label: "skipped" },
};

function AutomationLog({ initialEvents, onRefresh }) {
  const [events, setEvents] = useState(initialEvents);
  const [running, setRunning] = useState(false);
  const [summary, setSummary] = useState(null);

  useEffect(() => { setEvents(initialEvents); }, [initialEvents]);

  const runEngine = async () => {
    setRunning(true); setSummary(null);
    try {
      const res = await fetch("/api/automation/run", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setEvents(data.events);
        setSummary(data.replied > 0
          ? `Engine replied to ${data.replied} review${data.replied === 1 ? "" : "s"} · ${data.actions} rules applied`
          : `${data.actions} rules applied — nothing needed a reply`);
        setTimeout(() => setSummary(null), 5000);
        await onRefresh();
      }
    } finally { setRunning(false); }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 group">
            <div className="group-hover:scale-110 transition-transform duration-300"><History size={19} /></div>
          </div>
          <div className="min-w-0">
            <h3 className="font-bold text-slate-900 tracking-tight text-sm">Automation Activity</h3>
            <p className="text-[11px] font-medium text-slate-400 mt-0.5">Everything the engine did for you</p>
          </div>
        </div>
        <button onClick={runEngine} disabled={running}
          className="shrink-0 inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-2xl text-xs font-bold hover:bg-black transition-all active:scale-95 disabled:opacity-50">
          {running ? <RefreshCw size={14} className="animate-spin" /> : <Play size={14} />}{running ? "Running…" : "Run Engine"}
        </button>
      </div>

      {summary && (
        <div className="mb-3 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[11px] font-bold px-3.5 py-2.5 rounded-xl flex items-center gap-2 animate-fade-up">
          <CheckCircle2 size={13} /> {summary}
        </div>
      )}

      {events.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3"><Bot size={20} className="text-slate-300" /></div>
          <p className="text-xs font-bold text-slate-600">No activity yet</p>
          <p className="text-[11px] font-medium text-slate-400 mt-1">Hit <span className="font-bold text-slate-600">Run Engine</span> to see automation work.</p>
        </div>
      ) : (
        <div className="relative">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-slate-100" />
          <div className="space-y-1 max-h-[340px] overflow-y-auto pr-1">
            {events.map((e, i) => {
              const meta = TYPE_META[e.type] || TYPE_META.DIGEST;
              const st = STATUS_META[e.status] || STATUS_META.done;
              return (
                <div key={e.id ?? i} className="relative flex items-start gap-3 py-2.5 animate-fade-up" style={{ animationDelay: `${Math.min(i * 40, 300)}ms` }}>
                  <div className={`relative z-10 w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 bg-white ${meta.cls}`}>{meta.icon}</div>
                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold tracking-tight text-slate-900">{e.title}</span>
                      <span className={`inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider ${st.cls}`}>{st.icon} {st.label}</span>
                    </div>
                    {e.detail && <p className="text-[11px] font-medium text-slate-400 leading-snug mt-0.5">{e.detail}</p>}
                  </div>
                  <span className="text-[9px] font-bold text-slate-300 shrink-0 pt-1">{timeAgo(e.createdAt)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════ 7. PRIVATE FEEDBACK VAULT ════════════════════════ */

function PrivateFeedbackPanel({ initialFeedback, locationsById }) {
  const [items, setItems] = useState(initialFeedback);
  const [busyId, setBusyId] = useState(null);
  useEffect(() => { setItems(initialFeedback); }, [initialFeedback]);

  const openCount = items.filter((f) => !f.resolved).length;

  const toggle = async (item) => {
    setBusyId(item.id);
    const next = !item.resolved;
    try {
      const res = await fetch("/api/feedback/resolve", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, resolved: next }),
      });
      if (!res.ok) throw new Error();
      setItems((prev) => prev.map((f) => (f.id === item.id ? { ...f, resolved: next } : f)));
    } catch {} finally { setBusyId(null); }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 sm:p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-500 flex items-center justify-center shrink-0 group">
          <div className="group-hover:scale-110 transition-transform duration-300"><ShieldCheck size={20} /></div>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 tracking-tight text-sm flex items-center gap-2">
            Private Feedback Vault
            {openCount > 0 && (
              <span className="text-[9px] font-bold uppercase tracking-wider text-rose-500 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-md">{openCount} open</span>
            )}
          </h3>
          <p className="text-[11px] font-medium text-slate-400 mt-0.5">1–3★ complaints intercepted before Google</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3"><Inbox size={20} className="text-slate-300" /></div>
          <p className="text-xs font-bold text-slate-600">No private complaints 🛡️</p>
          <p className="text-[11px] font-medium text-slate-400 mt-1">Your shield is up and nothing slipped through.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((f) => (
            <div key={f.id} className={`border rounded-2xl p-4 transition-all duration-300 animate-fade-up ${f.resolved ? "border-slate-100 bg-slate-50/50 opacity-70" : "border-rose-100 bg-rose-50/40"}`}>
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${f.resolved ? "bg-slate-200 text-slate-500" : "bg-rose-100 text-rose-500"}`}>
                  {f.resolved ? <CheckCircle2 size={15} /> : <MessageCircleWarning size={15} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Stars rating={f.rating} size={11} />
                    <span className="text-[10px] font-bold text-slate-400">{timeAgo(f.createdAt)}</span>
                    <span className="text-[10px] font-base text-slate-400 truncate">· {locationsById[f.locationId] || "Branch"}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed mt-1.5">{f.feedback}</p>
                  {f.customerPhone && (
                    <a href={`https://wa.me/${f.customerPhone.replace(/[^\d]/g, "")}`} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-lg hover:bg-emerald-100 transition-colors active:scale-95">
                      <Phone size={11} /> {f.customerPhone}
                    </a>
                  )}
                </div>
                <button onClick={() => toggle(f)} disabled={busyId === f.id}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-bold transition-all active:scale-95 disabled:opacity-50 ${f.resolved ? "bg-white border border-slate-200 text-slate-500" : "bg-slate-900 text-white hover:bg-black"}`}>
                  {f.resolved ? <><RotateCcw size={12} /> Reopen</> : <><CheckCircle2 size={12} /> Resolve</>}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}





/* ══════════════════════════════ 10. SKELETON ══════════════════════════════ */

function Skeleton() {
  return (
    <div className="w-full max-w-8xl mx-auto px-5 sm:px-0 space-y-6 animate-pulse font-['Poppins',sans-serif]">
      <div className="h-12 bg-white rounded-2xl border border-slate-200" />
      <div className="h-64 bg-white rounded-3xl border border-slate-200" />
      <div className="h-36 bg-slate-200/70 rounded-3xl" />
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7 h-60 bg-white rounded-3xl border border-slate-200" />
        <div className="xl:col-span-5 h-60 bg-white rounded-3xl border border-slate-200" />
      </div>
      <div className="h-80 bg-white rounded-3xl border border-slate-200" />
    </div>
  );
}

/* ══════════════════════════════ 11. THE PAGE ══════════════════════════════ */

export default function ReviewsDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const load = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch("/api/dashboard", { cache: "no-store" });

      if (res.status === 401) { window.location.href = "/"; return; }

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          res.status === 404
            ? "MISSING_ROUTE"
            : `Server returned ${res.status} (${contentType || "unknown type"}) instead of JSON.`
        );
      }

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || `Request failed (${res.status})`);
      setData(json);
    } catch (e) {
      setError(e.message === "Failed to fetch" ? "Can't reach the server — is it running?" : e.message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  }, []);

  if (error) {
    const missingRoute = error === "MISSING_ROUTE";
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-5 py-10 font-['Poppins',sans-serif]">
        <div className="p-7 bg-white rounded-3xl border border-slate-200/60 shadow-sm max-w-lg w-full">
          <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-4">
            <AlertTriangle size={26} className="text-rose-500" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight mb-1.5">
            {missingRoute ? "Missing API route" : "Couldn't load dashboard"}
          </h2>

          {missingRoute ? (
            <>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">
                This page loads its data from <span className="font-bold text-slate-700">/api/dashboard</span>, which
                returned a 404. Create this file and reload:
              </p>
              <pre className="mt-3 bg-slate-900 text-slate-100 text-[11px] font-mono px-4 py-3 rounded-xl overflow-x-auto">

              </pre>
              <p className="text-[11px] text-slate-400 font-medium mt-3 leading-relaxed">
                It&apos;s the only file this dashboard needs besides itself — it returns the business, locations,
                QR codes, reviews, funnel, insights and AI digest in one JSON payload.
              </p>
            </>
          ) : (
            <p className="text-sm text-slate-500 font-medium leading-relaxed">{error}</p>
          )}

          <button onClick={load} className="mt-5 inline-flex items-center gap-2 bg-[#4285F4] text-white px-5 py-3 rounded-xl font-bold text-sm active:scale-95 transition-transform hover:bg-blue-600">
            <RefreshCw size={15} /> Try again
          </button>
        </div>
      </div>
    );
  }

  if (!data) return <Skeleton />;

  if (!data.business) {
    return (
      <div className="h-[60vh] flex items-center justify-center px-5 font-['Poppins',sans-serif]">
        <div className="text-center p-8 bg-white rounded-3xl shadow-sm border border-slate-200/60 max-w-sm w-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5"><Settings size={32} className="text-[#4285F4]" /></div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight mb-2">Setup Required</h2>
          <p className="text-sm text-slate-500 mb-6 font-medium">Please complete your business setup first to unlock reviews.</p>
          <Link href="/dashboard/settings" className="w-full flex items-center justify-center gap-2 bg-[#4285F4] text-white px-6 py-3.5 rounded-xl font-bold hover:bg-blue-600 transition-colors active:scale-95">
            Go to Settings <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    );
  }
  const business    = data.business    || {};
  const locations   = Array.isArray(data.locations)   ? data.locations   : [];
  const locationsById = data.locationsById || {};
  const qrLocations = Array.isArray(data.locations) ? data.locations : [];
  const reviews     = Array.isArray(data.reviews)     ? data.reviews     : [];
  const feedback    = Array.isArray(data.feedback)    ? data.feedback    : [];
  const crm         = Array.isArray(data.crm)         ? data.crm         : [];
  const events      = Array.isArray(data.events)      ? data.events      : [];
  const keywords    = Array.isArray(data.keywords)    ? data.keywords    : [];

  const funnel = {
    taps:      data.funnel?.taps      || { total: 0, today: 0 },
    submitted: data.funnel?.submitted || { total: 0, today: 0 },
    shielded:  data.funnel?.shielded  || { total: 0, today: 0 },
  };

  const insights = {
    averageRating: data.insights?.averageRating ?? "—",
    responseRate:  data.insights?.responseRate  ?? 0,
    conversion:    data.insights?.conversion    ?? 0,
    unresolved:    data.insights?.unresolved    ?? 0,
    topSource:     data.insights?.topSource     ?? null,
    placements:    Array.isArray(data.insights?.placements) ? data.insights.placements : [],
    chips:         Array.isArray(data.insights?.chips)      ? data.insights.chips      : [],
  };

  // Digest must always have every field that AiInsights destructures
  const digest = {
    headline:       data.digest?.headline       || "Engine Ready",
    narrative:      data.digest?.narrative      || "Autopilot is configured and ready.",
    stats: {
      thisWeek:     data.digest?.stats?.thisWeek     ?? 0,
      avgNow:       data.digest?.stats?.avgNow       ?? "—",
      ratingDelta:  data.digest?.stats?.ratingDelta  ?? 0,
      responseRate: data.digest?.stats?.responseRate ?? 0,
      unresolved:   data.digest?.stats?.unresolved   ?? 0,
    },
    sentiment: {
      positivePct: data.digest?.sentiment?.positivePct ?? 0,
      neutralPct:  data.digest?.sentiment?.neutralPct  ?? 0,
      negativePct: data.digest?.sentiment?.negativePct ?? 0,
    },
    distribution:    Array.isArray(data.digest?.distribution)    ? data.digest.distribution    : [5,4,3,2,1].map((s) => ({ star: s, count: 0 })),
    topics:          Array.isArray(data.digest?.topics)          ? data.digest.topics          : [],
    trend:           Array.isArray(data.digest?.trend)           ? data.digest.trend           : ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => ({ date: d, count: 0 })),
    recommendations: Array.isArray(data.digest?.recommendations) ? data.digest.recommendations : [],
  };

  const shopName    = business.businessName || "Our Business";
  const seoPhrase   = keywords[0] || "local business";
  const pendingCount = reviews.filter((r) => r.status === "pending").length;

  return (
    <div className="w-full max-w-7xl mx-auto px-5 sm:px-0 space-y-6 lg:space-y-8 animate-in fade-in duration-500 font-['Poppins',sans-serif]">

      {/* Toast */}
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[110] bg-slate-900 text-white text-xs font-base px-4 py-2.5 rounded-xl shadow-xl animate-in slide-in-from-top-4 flex items-center gap-2">
          <CheckCircle2 size={14} className="text-emerald-400" /> {toast}
        </div>
      )}

      {/* MOBILE HEADER */}
      <div className="md:hidden sticky top-0 bg-[#f8fafc]/80 backdrop-blur-xl z-40 pb-3 pt-3 mb-4 -mx-5 px-5 border-b border-slate-200/50">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Command Center</h1>
        <p className="text-xs font-medium text-slate-500 mt-0.5">Manage your reputation across platforms</p>
      </div>

      <CommandPalette locations={locations} pendingCount={pendingCount} onRefresh={load} />

      <AiInsights
  reviews={reviews}
  funnel={funnel}
  insights={insights}
  onRefresh={load}
/>

        <Section icon={<QrCode size={18} />} iconBg="bg-slate-900 text-white" title="Tap-to-Review QR">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
            <div className="xl:col-span-7"><QrSwitcher locations={qrLocations} standTagline={business.standTagline} /></div>
            <div className="xl:col-span-5"><ScanFunnel funnel={funnel} /></div>
          </div>
        </Section>



      {/* Autopilot */}
      <Section icon={<Bot size={18} />} iconBg="bg-violet-100 text-violet-600" title="Reputation Autopilot">
        <div className="space-y-4">
          <AutomationCenter settings={business.settings} keywords={keywords} shopName={shopName} />
          <ReviewInbox initialReviews={reviews} seoPhrase={seoPhrase} locationsById={locationsById} onToast={showToast} />
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-start">
            <AutomationLog initialEvents={events} onRefresh={load} />
            <PrivateFeedbackPanel initialFeedback={feedback} locationsById={locationsById} />
          </div>
        </div>
      </Section>


    </div>
  );
}
