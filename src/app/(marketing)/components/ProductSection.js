"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Bot,
  Check,
  ChevronRight,
  MessageSquare,
  Palette,
  Phone,
  RefreshCw,
  Send,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  WandSparkles,
  Zap
} from "lucide-react";

// ================= ANIMATION SYSTEM =================
const EASE = [0.22, 0.61, 0.36, 1];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.72, ease: EASE } },
};

// ================= DATA =================
const DASHBOARD_ITEMS = [
  {
    icon: Bot,
    label: "AI",
    fullLabel: "AI Manager",
    tagline: "Autonomous Workflows",
    heroLabel: "Automations run",
    heroValue: "1,284",
    heroDelta: "+22% vs last week",
    bars: [62, 74, 58, 88, 67, 92, 86, 95, 84, 100],
  },
  {
    icon: Star,
    label: "Reviews",
    fullLabel: "Reviews",
    tagline: "Smart Review Hub",
    heroLabel: "New reviews",
    heroValue: "480",
    heroDelta: "4.9 average rating",
    bars: [48, 62, 51, 73, 65, 87, 78, 98, 90, 99],
  },
  {
    icon: Palette,
    label: "Studio",
    fullLabel: "Studio",
    tagline: "Brand Customizer",
    heroLabel: "Assets generated",
    heroValue: "312",
    heroDelta: "+37% engagement",
    bars: [54, 48, 64, 73, 58, 81, 73, 89, 85, 96],
  },
  {
    icon: MessageSquare,
    label: "Chat",
    fullLabel: "WhatsApp",
    tagline: "Customer Broadcasts",
    heroLabel: "Messages sent",
    heroValue: "4.8K",
    heroDelta: "98% reply rate",
    bars: [41, 56, 60, 66, 74, 80, 89, 85, 97, 98],
  },
  {
    icon: BarChart3,
    label: "Insights",
    fullLabel: "Insights",
    tagline: "Growth Intelligence",
    heroLabel: "Growth score",
    heroValue: "92",
    heroDelta: "+18.4% monthly",
    bars: [36, 53, 49, 71, 67, 80, 86, 94, 91, 100],
  },
];

const METRICS = [
  { label: "Views", fullLabel: "Profile views", value: "12.4K", detail: "+18% this week" },
  { label: "Reviews", fullLabel: "Reviews gained", value: "480", detail: "4.9 average rating" },
  { label: "Leads", fullLabel: "WhatsApp leads", value: "4.8K", detail: "98% reply rate" },
];

const AI_PROMPTS = [
  "Respond to Rohan's 5-star review.",
  "Draft a Saturday promotion broadcast.",
  "Update my Google Profile business hours.",
];

const STUDIO_THEMES = [
  { label: "Classic", value: "#3b82f6" },
  { label: "Emerald", value: "#10b981" },
  { label: "Coral", value: "#ef4444" },
  { label: "Amber", value: "#eab308" },
];

const AUDIENCES = ["Loyal", "New", "Inactive"];
const PERIODS = ["Weekly", "Monthly", "Yearly"];

const FEED_EVENTS = [
  { tag: "AI", title: "Smart reply sent", copy: "Responded to 5-star Google review.", style: "bg-[#3b82f6]/10 text-[#3b82f6]" },
  { tag: "WA", title: "Reminder clicked", copy: "Customer tap from NFC tag.", style: "bg-[#10b981]/10 text-[#10b981]" },
  { tag: "G", title: "Rank boosted", copy: "Review velocity triggered local lift.", style: "bg-[#eab308]/10 text-[#eab308]" },
];

// ================= SHARED UI =================
function BrandMark() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-xl bg-[#3b82f6] text-white shadow-sm">
        <Sparkles size={16} strokeWidth={2.2} />
      </span>
      <span className="font-display text-[16px] font-bold tracking-tight text-[#0f172a]">
        BrandSync<span className="text-[#3b82f6]">.</span>
      </span>
    </div>
  );
}

function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3.5 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6] sm:px-4 sm:py-2 sm:text-[10px]">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3b82f6]" />
      </span>
      {children}
    </span>
  );
}

// ================= INTERACTIVE PRODUCT SIMULATOR =================
function DashboardPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = DASHBOARD_ITEMS[activeIndex];

  // Logic States
  const [aiRunning, setAiRunning] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [customName, setCustomName] = useState("");
  const [reviewStars, setReviewStars] = useState(5);
  const [simulatedReviews, setSimulatedReviews] = useState([
    { name: "Rohan K.", text: "Exceptional service and quick turnaround. Highly recommended!", stars: 5, time: "Just now" },
    { name: "Meera S.", text: "The team is extremely helpful. Loving the experience.", stars: 5, time: "18m ago" },
  ]);
  const [accentColor, setAccentColor] = useState("#3b82f6");
  const [broadcastTarget, setBroadcastTarget] = useState("Loyal");
  const [whatsappSent, setWhatsappSent] = useState(false);
  const [chartPeriod, setChartPeriod] = useState("Weekly");

  // Handlers
  const triggerAiAction = (action) => {
    setAiRunning(true);
    setAiMessage(`Processing: "${action}"`);
    setTimeout(() => {
      setAiRunning(false);
      setAiMessage(`Executed: "${action}"`);
    }, 1600);
  };

  const addSimulatedReview = (e) => {
    e.preventDefault();
    if (!customName.trim()) return;
    setSimulatedReviews((curr) => [
      { name: customName, text: "Drafted via the live interactive simulator. Looks outstanding!", stars: reviewStars, time: "Just now" },
      ...curr,
    ]);
    setCustomName("");
  };

  const sendBroadcast = () => {
    setWhatsappSent(true);
    setTimeout(() => setWhatsappSent(false), 2400);
  };

  const getModifiedBars = (baseBars) => {
    if (chartPeriod === "Monthly") return baseBars.map((bar) => Math.min(100, Math.round(bar * 0.85)));
    if (chartPeriod === "Yearly") return baseBars.map((bar) => Math.min(100, Math.round(bar * 0.95)));
    return baseBars;
  };
  const axisLabels = chartPeriod === "Weekly" ? ["Mon", "Wed", "Sun"] : chartPeriod === "Monthly" ? ["W1", "W2", "W4"] : ["Q1", "Q2", "Q4"];
  const desktopBars = getModifiedBars(activeItem.bars);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE }}
      viewport={{ once: true, margin: "-60px" }}
      className="relative mx-auto max-w-6xl"
    >
      {/* Premium Ambient Background */}
      <div 
        className="absolute -inset-10 -z-10 rounded-[50px] blur-[100px] pointer-events-none" 
        style={{ background: "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.08), transparent 60%)" }} 
      />

      {/* ============================================================
          MOBILE — APP-STYLE UI (Locked to AI View)
      ============================================================ */}
      <div className="w-full md:hidden relative">
        <div className="overflow-hidden rounded-[26px] border border-slate-200/60 bg-white/95 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md">
          
          {/* App header */}
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 bg-slate-50/50">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#3b82f6] text-white shadow-sm">
                <Zap size={18} fill="currentColor" />
              </span>
              <div>
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#3b82f6]">Workspace</p>
                <p className="font-display text-[16px] font-bold leading-tight text-[#0f172a]">BrandSync UI</p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-[#10b981]/10 px-2.5 py-1">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10b981]" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[#10b981]">Live</span>
            </span>
          </div>

          <div className="px-5 pt-5 pb-6">
            
            {/* Context Header (Hardcoded to AI Manager details for Mobile) */}
            <div className="mb-6">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0f172a] mb-1.5">{DASHBOARD_ITEMS[0].tagline}</h3>
              <p className="text-[14px] leading-relaxed text-[#64748b]">Interact with the live AI module below.</p>
            </div>

            {/* --- MOBILE: AI MANAGER FIXED VIEW --- */}
            <div className="space-y-4">
              <div className="grid gap-3">
                {AI_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => triggerAiAction(prompt)}
                    disabled={aiRunning}
                    className="flex min-h-[60px] w-full items-center gap-3 rounded-2xl border border-slate-200/60 bg-white px-4 py-3 text-left transition-all active:bg-slate-50 disabled:opacity-50 shadow-sm"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#3b82f6]/10 text-[#3b82f6]">
                      <WandSparkles size={16} />
                    </span>
                    <span className="line-clamp-2 text-[14px] font-medium leading-snug text-[#0f172a]">{prompt}</span>
                  </button>
                ))}
              </div>
              <div className="rounded-2xl border border-[#3b82f6]/20 bg-[#3b82f6]/5 p-4 mt-2">
                <div className="flex items-center gap-2 mb-2">
                  <Bot size={16} className={`text-[#3b82f6] ${aiRunning ? "animate-spin" : ""}`} />
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#3b82f6]">Console Output</span>
                </div>
                <p className="text-[13px] font-medium text-[#0f172a] min-h-[20px]">
                  {aiRunning ? (
                    <span className="flex items-center gap-2 italic text-[#64748b]">
                      <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#3b82f6]" /> {aiMessage}
                    </span>
                  ) : aiMessage ? (
                    <span className="text-[#3b82f6]">✓ {aiMessage}</span>
                  ) : (
                    <span className="text-[#64748b]">Ready. Awaiting command...</span>
                  )}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ============================================================
          DESKTOP — BROWSER MOCKUP (Interactive Tabs)
      ============================================================ */}
      <div className="hidden md:flex overflow-hidden rounded-[32px] border border-slate-200/60 bg-white/90 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-xl flex-col relative z-10 min-h-[600px]">
        
        {/* Browser chrome */}
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200/60 bg-slate-50/50 px-6">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ef4444] shadow-sm" />
            <span className="h-3 w-3 rounded-full bg-[#eab308] shadow-sm" />
            <span className="h-3 w-3 rounded-full bg-[#10b981] shadow-sm" />
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#64748b] shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
            <ShieldCheck size={13} className="text-[#10b981]" />
            <span className="text-[#64748b]">https://</span>app.brandsync.co/workspace
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1 text-[#3b82f6]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3b82f6]" />
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em]">Simulator active</span>
          </div>
        </div>

        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <aside className="w-[240px] shrink-0 border-r border-slate-200/60 bg-slate-50/30 p-6 flex flex-col overflow-y-auto">
            <div className="mb-8 px-1">
              <BrandMark />
            </div>

            <span className="px-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#64748b] mb-2">Modules</span>
            <nav className="space-y-1.5">
              {DASHBOARD_ITEMS.map((item, index) => {
                const Icon = item.icon;
                const active = index === activeIndex;
                return (
                  <button
                    key={item.fullLabel}
                    onClick={() => setActiveIndex(index)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[14px] font-semibold transition-all ${
                      active
                        ? "bg-[#3b82f6] text-white shadow-md shadow-[#3b82f6]/20"
                        : "text-[#64748b] hover:bg-white hover:text-[#0f172a] hover:shadow-sm"
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.fullLabel}</span>
                    {active && <ChevronRight size={14} className="ml-auto" />}
                  </button>
                );
              })}
            </nav>

            <div className="mt-8">
              <span className="px-3 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#64748b] mb-2 block">Settings</span>
              <div className="space-y-1">
                <div className="flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium text-[#64748b] hover:bg-white transition-colors cursor-pointer">
                  <div className="flex items-center gap-2.5">
                    <Sliders size={14} /> Mock API
                  </div>
                  <span className="rounded bg-[#10b981]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#10b981]">ON</span>
                </div>
                <div className="flex items-center justify-between rounded-xl px-3 py-2 text-[13px] font-medium text-[#64748b] hover:bg-white transition-colors cursor-pointer">
                  <div className="flex items-center gap-2.5">
                    <Users size={14} /> Team Seats
                  </div>
                  <span className="font-mono text-[11px] text-[#0f172a] font-bold">12</span>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6">
              <div className="rounded-2xl border border-[#3b82f6]/20 bg-[#3b82f6]/5 p-4">
                <div className="flex items-center gap-2 text-[#3b82f6] mb-2">
                  <Sparkles size={14} />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]">AI Status</span>
                </div>
                <p className="text-[12px] leading-relaxed text-[#64748b]">
                  Syncing with Google Business & WhatsApp.
                </p>
              </div>
            </div>
          </aside>

          {/* Main Work Area */}
          <div className="flex-1 bg-white p-8 overflow-y-auto relative">
            <div className="mb-8 flex items-center justify-between border-b border-slate-200/60 pb-6">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="inline-flex h-2 w-2 rounded-full bg-[#3b82f6]" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">Live module</span>
                </div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0f172a]">{activeItem.tagline}</h3>
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                {PERIODS.map((period) => (
                  <button
                    key={period}
                    onClick={() => setChartPeriod(period)}
                    className={`rounded-lg px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-all ${
                      chartPeriod === period ? "bg-white text-[#3b82f6] shadow-sm" : "text-[#64748b] hover:text-[#0f172a]"
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-5 mb-8">
              {METRICS.map((metric, index) => (
                <div
                  key={metric.fullLabel}
                  className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.04)] transition-all hover:border-slate-300"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748b]">{metric.fullLabel}</p>
                  <p className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0f172a]">{metric.value}</p>
                  <p className="mt-2 flex items-center gap-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-[#10b981]">
                    {index === 0 && <TrendingUp size={12} />}
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Lower Section */}
            <div className="grid grid-cols-[1fr_280px] gap-8">
              <div className="rounded-3xl border border-slate-200/60 bg-white p-7 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] min-h-[340px]">
                <AnimatePresence mode="wait">
                  
                  {/* --- DESKTOP: AI --- */}
                  {activeIndex === 0 && (
                    <motion.div key="d-ai" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-[#0f172a]">Automation Queue</h4>
                        <span className="rounded-md bg-[#3b82f6]/10 px-2.5 py-1 font-mono text-[10px] font-bold text-[#3b82f6]">3 Tasks Ready</span>
                      </div>
                      <div className="grid gap-3">
                        {AI_PROMPTS.map((prompt) => (
                          <button
                            key={prompt}
                            onClick={() => triggerAiAction(prompt)}
                            disabled={aiRunning}
                            className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/60 bg-slate-50 p-3.5 text-left transition-all hover:border-[#3b82f6]/30 hover:bg-[#3b82f6]/5 disabled:opacity-50 group"
                          >
                            <span className="flex items-center gap-3">
                              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#3b82f6]/10 text-[#3b82f6]">
                                <WandSparkles size={14} />
                              </span>
                              <span className="text-[14px] font-semibold text-[#0f172a]">{prompt}</span>
                            </span>
                            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#3b82f6] opacity-0 transition-opacity group-hover:opacity-100">Run</span>
                          </button>
                        ))}
                      </div>
                      <div className="rounded-xl border border-[#3b82f6]/20 bg-[#3b82f6]/5 p-5 mt-2">
                        <div className="flex items-center gap-2 mb-2">
                          <Bot size={16} className={`text-[#3b82f6] ${aiRunning ? "animate-spin" : ""}`} />
                          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#3b82f6]">Live Output</span>
                        </div>
                        <p className="text-[14px] font-medium text-[#0f172a]">
                          {aiRunning ? (
                            <span className="flex items-center gap-2 italic text-[#64748b]">
                              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#3b82f6]" /> {aiMessage}
                            </span>
                          ) : aiMessage ? (
                            <span className="text-[#3b82f6]">✓ {aiMessage}</span>
                          ) : (
                            <span className="text-[#64748b]">Select a task above to see live execution.</span>
                          )}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* --- DESKTOP: REVIEWS --- */}
                  {activeIndex === 1 && (
                    <motion.div key="d-rev" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-[#0f172a]">Review Engine</h4>
                        <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#eab308]">
                          <Star size={12} fill="currentColor" /> 4.9 Average
                        </span>
                      </div>
                      <form onSubmit={addSimulatedReview} className="rounded-xl border border-slate-200/60 bg-slate-50 p-4">
                        <p className="text-[13px] font-bold text-[#0f172a] mb-3">Send Review Request:</p>
                        <div className="flex gap-3">
                          <input
                            type="text"
                            required
                            value={customName}
                            onChange={(e) => setCustomName(e.target.value)}
                            placeholder="Customer name..."
                            className="h-12 min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 text-[14px] outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 placeholder:text-[#64748b]"
                          />
                          <select
                            value={reviewStars}
                            onChange={(e) => setReviewStars(Number(e.target.value))}
                            className="h-12 rounded-xl border border-slate-200 bg-white px-3 text-[14px] font-medium text-[#0f172a] outline-none focus:border-[#3b82f6]"
                          >
                            <option value={5}>5 Stars</option>
                            <option value={4}>4 Stars</option>
                            <option value={3}>3 Stars</option>
                          </select>
                          <button type="submit" className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#3b82f6] px-6 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-white hover:bg-blue-600 shadow-sm transition-colors">
                            <Send size={14} /> Send
                          </button>
                        </div>
                      </form>
                      <div className="space-y-3">
                        {simulatedReviews.slice(0, 3).map((review, index) => (
                          <div key={`${review.name}-${index}`} className="rounded-xl border border-slate-200/60 bg-white p-4 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[14px] font-bold text-[#0f172a]">{review.name}</span>
                              <span className="font-mono text-[10px] text-[#64748b]">{review.time}</span>
                            </div>
                            <div className="flex gap-1 text-[#eab308] mb-2">
                              {Array.from({ length: review.stars }).map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
                            </div>
                            <p className="text-[14px] italic text-[#64748b] leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* --- DESKTOP: STUDIO --- */}
                  {activeIndex === 2 && (
                    <motion.div key="d-studio" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                      <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-[#0f172a]">Brand Identity</h4>
                      <p className="text-[14px] text-[#64748b]">Select a palette below to dynamically update your generated NFC cards and creatives.</p>
                      
                      <div className="relative overflow-hidden rounded-2xl bg-slate-900 p-8 text-white shadow-lg">
                        <div className="absolute right-0 top-0 opacity-10" style={{ color: accentColor }}>
                          <svg width="200" height="200" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="currentColor"/></svg>
                        </div>
                        <div className="relative z-10 flex items-center gap-5">
                          <div className="h-16 w-16 rounded-2xl transition-colors duration-300 shadow-md" style={{ backgroundColor: accentColor }} />
                          <div>
                            <p className="text-[22px] font-bold tracking-tight">Dr. Aanya Sharma</p>
                            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300 mt-1">Executive Director</p>
                          </div>
                        </div>
                        <div className="relative z-10 mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                          <div className="flex items-center gap-2.5">
                            <span className="h-2.5 w-2.5 rounded-full animate-pulse transition-colors" style={{ backgroundColor: accentColor }} />
                            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white font-semibold">NFC Active</span>
                          </div>
                          <span className="rounded-lg px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors shadow-sm text-white" style={{ backgroundColor: accentColor }}>
                            Generate QR
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-2">
                        {STUDIO_THEMES.map((theme) => (
                          <button
                            key={theme.value}
                            onClick={() => setAccentColor(theme.value)}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl border p-3.5 text-[14px] font-bold transition-all ${
                              accentColor === theme.value ? "border-[#0f172a] bg-[#0f172a] text-white shadow-md" : "border-slate-200 bg-white text-[#64748b] hover:border-slate-300 hover:text-[#0f172a]"
                            }`}
                          >
                            <span className="h-4 w-4 rounded-full shadow-sm" style={{ backgroundColor: theme.value }} />
                            {theme.label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* --- DESKTOP: WHATSAPP --- */}
                  {activeIndex === 3 && (
                    <motion.div key="d-wa" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-[#0f172a]">Broadcast Studio</h4>
                        <span className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#10b981]">
                          <Check size={14} /> API Active
                        </span>
                      </div>
                      
                      <div className="flex gap-3">
                        {AUDIENCES.map((audience) => (
                          <button
                            key={audience}
                            onClick={() => setBroadcastTarget(audience)}
                            className={`flex-1 rounded-xl py-2.5 text-[14px] font-semibold transition-all ${
                              broadcastTarget === audience ? "bg-[#3b82f6] text-white shadow-sm" : "bg-white border border-slate-200 text-[#64748b] hover:bg-slate-50"
                            }`}
                          >
                            {audience}
                          </button>
                        ))}
                      </div>

                      <div className="rounded-2xl border border-slate-200/60 bg-slate-50 p-5">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#64748b] mb-3">Message Preview</p>
                        <p className="text-[15px] leading-relaxed text-[#0f172a] bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                          &ldquo;Hi! Thanks for visiting. Tap to leave a quick 5-star review: brandsync.io/r/oktacon&rdquo;
                        </p>
                      </div>

                      <button
                        onClick={sendBroadcast}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10b981] py-4 text-[15px] font-bold text-white transition-colors hover:bg-emerald-600 shadow-sm"
                      >
                        <Phone size={18} />
                        {whatsappSent ? "Broadcast Dispatched!" : "Launch Broadcast"}
                      </button>
                    </motion.div>
                  )}

                  {/* --- DESKTOP: INSIGHTS --- */}
                  {activeIndex === 4 && (
                    <motion.div key="d-ins" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-5">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold uppercase tracking-[0.1em] text-[#0f172a]">Intelligence</h4>
                        <span className="font-mono text-[10px] font-bold text-[#10b981]">+18.4% monthly</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748b]">Conversion</p>
                          <p className="mt-2 text-3xl font-display font-bold text-[#3b82f6]">14.2%</p>
                        </div>
                        <div className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm">
                          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748b]">Retention</p>
                          <p className="mt-2 text-3xl font-display font-bold text-[#10b981]">92.4%</p>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#3b82f6]/20 bg-[#3b82f6]/5 p-6">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#3b82f6] mb-3">AI Suggestion</p>
                        <p className="text-[15px] font-medium leading-relaxed text-[#0f172a]">
                          Saturday reviews convert 24% higher than average. Schedule a WhatsApp broadcast next Saturday at 2:00 PM.
                        </p>
                      </div>

                      <div className="h-28 flex items-end gap-2 border-b border-slate-200 pb-2 pt-4">
                        {desktopBars.map((height, index) => (
                          <div key={`d-${index}`} className="flex-1 flex flex-col justify-end h-full group relative">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${height}%` }}
                              transition={{ duration: 0.5, delay: index * 0.02 }}
                              className="w-full bg-gradient-to-t from-[#3b82f6] to-blue-300 rounded-t-md hover:from-blue-600 transition-colors"
                            />
                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#0f172a] text-white text-[10px] font-mono px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                              {height * 12}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Live Feed Sidebar */}
              <div className="flex flex-col gap-6">
                <div className="rounded-3xl border border-slate-200/60 bg-white p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-display text-[15px] font-bold text-[#0f172a]">Live Feed</span>
                    <RefreshCw size={14} className="text-[#64748b] hover:text-[#3b82f6] cursor-pointer transition-colors" />
                  </div>
                  <div className="space-y-4">
                    {FEED_EVENTS.map((event) => (
                      <div key={event.tag} className="flex gap-3 items-start group cursor-default">
                        <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl text-[10px] font-bold ${event.style}`}>{event.tag}</div>
                        <div>
                          <p className="text-[13px] font-bold text-[#0f172a] group-hover:text-[#3b82f6] transition-colors">{event.title}</p>
                          <p className="text-[12px] text-[#64748b] mt-0.5 leading-snug">{event.copy}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center shadow-sm">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748b]">Total Lift</p>
                  <p className="mt-2 font-display text-3xl font-bold text-[#10b981]">+42.8%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ================= PAGE =================
export default function ProductSection() {
  return (
    <div className="overflow-x-clip bg-[#f8fafc] text-[#0f172a] selection:bg-[#3b82f6]/20 selection:text-[#0f172a]">
      <main>
        {/* ================= PRODUCT ================= */}
        <section
          id="product"
          className="relative scroll-mt-20 overflow-hidden border-b border-slate-200/60 bg-[#f8fafc] py-16 sm:py-24"
        >
          {/* Ambient Light Theme Background */}
          <div 
            className="absolute inset-0 pointer-events-none" 
            style={{ background: "radial-gradient(circle at 50% 50%, rgba(59,130,246,0.04), transparent 70%)" }} 
            aria-hidden="true" 
          />
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="mx-auto mb-10 max-w-4xl text-center sm:mb-12 md:mb-16"
            >
              <motion.div variants={itemVariants}>
                <SectionBadge>Live interactive workspace</SectionBadge>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-5xl md:text-6xl"
              >
                Your entire growth stack, <br className="hidden sm:block" />
                <span className="font-serif font-normal italic text-[#3b82f6]">in one beautiful view.</span>
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mx-auto mt-6 max-w-2xl text-[14px] sm:text-[15px] md:text-[16.5px] leading-relaxed text-[#64748b]"
              >
                BrandSync links your Google reputation, WhatsApp campaigns, NFC business cards, and automated creatives in one calm cockpit. Tap through the live simulator below to try it yourself.
              </motion.p>
            </motion.div>

            <DashboardPreview />
          </div>
        </section>
      </main>
    </div>
  );
}