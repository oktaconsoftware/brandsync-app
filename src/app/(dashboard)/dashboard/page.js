"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, ComposedChart, Line,
} from "recharts";
import { 
  Trophy, Target, Search, Crosshair, MapPin, ArrowRight, AlertTriangle, 
  ArrowUp, ArrowDown, Star, ShieldCheck, QrCode, Activity, ExternalLink,
  Smartphone, Megaphone, Users, RefreshCw, Sparkles, TrendingUp, ChevronRight,
  KeyRound, Bot, CheckCircle2, Eye, EyeOff, Clock3, AlertCircle, Settings, 
  Bell, Headphones, X, Plus, Trash2, Save, Play, Camera, Share2, Globe2, 
  Copy, Check, MessageSquareReply, TicketCheck, CalendarDays, Send, Video, 
  Gauge, Lightbulb, Timer, Smile, Frown, BrainCircuit, Building2, ArrowUpRight 
} from "lucide-react";



/* ─────────────────────────── Micro components ─────────────────────────── */

function ModuleCard({ href, icon, title, desc, color }) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col items-center sm:items-start text-center sm:text-left h-full p-2 sm:p-4 rounded-xl sm:rounded-2xl transition-all duration-300 overflow-hidden
                 bg-white/40 backdrop-blur-lg border border-white/80 shadow-[0_4px_12px_-4px_rgba(0,0,0,0.05)]
                 hover:bg-white/70 hover:shadow-[0_8px_20px_-4px_rgba(0,0,0,0.1)] hover:-translate-y-1 hover:border-white"
    >
      {/* Subtle colored background ambient glow on hover */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300 pointer-events-none" 
        style={{ backgroundColor: color }}
      ></div>

      {/* Glowing top accent line */}
      <div 
        className="absolute top-0 left-0 w-full h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
        style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }}
      ></div>

      {/* Glassy Icon Container */}
      <div 
        className="w-8 h-8 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-xl flex items-center justify-center mb-1.5 sm:mb-2.5 transition-all duration-300 group-hover:scale-110 shrink-0 bg-gradient-to-b from-white to-white/50 border border-white shadow-sm relative z-10" 
        style={{ color: color }}
      >
        <div className="scale-[0.7] sm:scale-100 flex items-center justify-center drop-shadow-sm">
          {icon}
        </div>
      </div>

      <h3 className="text-[9px] sm:text-[13px] font-extrabold text-slate-800 tracking-tight leading-tight relative z-10">
        {title}
      </h3>
      
      {/* Hides description on mobile so 4 items fit cleanly without stretching vertically */}
      <p className=" text-[10px] font-medium text-slate-500 mt-0.5 leading-snug relative z-10">
        {desc}
      </p>
    </Link>
  );
}

function StatItem({ title, value, sub, icon, color, loading }) {
  return (
    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-2.5 sm:p-4 hover:border-slate-200 hover:shadow-sm transition-all duration-200 group flex flex-col justify-between min-h-[90px] sm:min-h-[110px]">
      
      {/* Design System Rule: Section Eyebrow (Crucial for this look) */}
      <div className="text-[8px] sm:text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1 sm:gap-1.5 mb-2 overflow-hidden">
        <span 
          style={{ color }} 
          className="transition-transform duration-300 group-hover:scale-110 shrink-0"
        >
          {icon}
        </span>
        <span className="truncate">{title}</span>
      </div>

      <div className="mt-auto">
        {/* Large Typography Value */}
        <span className="text-xl sm:text-3xl font-extrabold tracking-tight text-slate-900 block mb-0.5 truncate">
          {loading ? (
            <span className="inline-block w-8 sm:w-12 h-5 sm:h-7 bg-slate-200 rounded animate-pulse" />
          ) : (
            value
          )}
        </span>
        
        {/* Design System Rule: Body / Subtext */}
        {sub && (
          <span className="text-[9px] sm:text-[11px] font-medium text-slate-500 leading-relaxed block truncate">
            {sub}
          </span>
        )}
      </div>
    </div>
  );
}

function SectionTitle({ icon, title, action }) {
  return (
    <div className="flex items-center justify-between mb-3.5">
      <div className="flex items-center gap-2">
        {icon}
        <h2 className="text-[11px] sm:text-xs font-bold text-slate-900 uppercase tracking-widest">{title}</h2>
      </div>
      {action}
    </div>
  );
}

function ChartTooltip({ active, payload, label, brandColor }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 text-white p-3.5 rounded-2xl shadow-2xl border border-slate-800 min-w-[140px]">
      <p className="font-bold text-[10px] mb-2.5 text-slate-400 uppercase tracking-widest">{label}</p>
      <div className="space-y-1.5">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }}></span>
              <span className="text-[11px] font-semibold text-slate-200 capitalize">
                {entry.dataKey === "redirects" ? "Reviews" : entry.dataKey}
              </span>
            </div>
            <span className="text-[11px] font-bold">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function timeAgo(iso) {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${Math.max(mins, 1)}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}

function activityLabel(signal) {
  if (signal.actionType === "REVIEW_SUBMIT") return "Submitted a Google review";
  if (signal.actionType === "google_review") return "Posted a Google review";
  if (signal.actionType === "RATING") return `Rated ${signal.starRating} stars`;
  if (signal.actionType === "SHIELDED") return "Private feedback intercepted";
  return "Scanned Smart Stand";
}

async function apiJson(response) {
  const type = response.headers.get("content-type") || "";
  if (!type.includes("application/json")) throw new Error("Your session expired. Please sign in again.");
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || "Something went wrong");
  return payload;
}

function Modal({ open, onClose, title, children, width = "max-w-lg" }) {
  // Lock body scroll and listen for 'Escape' key when modal is open
  useEffect(() => {
    if (!open) return;
    
    // Prevent background scrolling
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    
    // Close on Escape key
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    
    // Cleanup on close
    return () => {
      document.body.style.overflow = originalStyle;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div 
      className="fixed inset-0 z-[200] bg-slate-900/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 animate-in fade-in duration-300" 
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <div className={`w-full ${width} flex flex-col bg-white rounded-t-3xl sm:rounded-[2rem] shadow-2xl max-h-[90dvh] sm:max-h-[85dvh] overflow-hidden animate-in slide-in-from-bottom-8 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-300`}>
        
        {/* Fixed Header */}
        <div className="bg-white/95 backdrop-blur-xl border-b border-slate-100 px-5 py-4 flex items-center justify-between shrink-0 z-10">
          <h2 className="text-sm font-extrabold text-slate-900">{title}</h2>
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 grid place-items-center hover:bg-slate-200 transition-colors active:scale-95"
            aria-label="Close modal"
          >
            <X size={15} />
          </button>
        </div>
        
        {/* Scrollable Content Area */}
        <div className="overflow-y-auto overscroll-contain">
          {children}
        </div>
        
      </div>
    </div>
  );
}

function AnnouncementsBanner({ announcements = [] }) {
  const [dismissedIds, setDismissedIds] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const visible = announcements.filter((item) => !dismissedIds.includes(item.id));

  // Auto-rotate every 5 seconds
  useEffect(() => {
    if (visible.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % visible.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [visible.length]);

  if (visible.length === 0) return null;

  // Ensure index stays in bounds if items get dismissed
  const safeIndex = currentIndex % visible.length;
  const item = visible[safeIndex];
  const isAlert = item.type === "alert";

  return (
    <div className="mb-6">
      <div
        key={item.id}
        className={`relative rounded-2xl p-4 sm:p-5 border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all animate-in fade-in duration-500 ${
          isAlert
            ? "bg-rose-50/80 border-rose-200/80 text-rose-900"
            : "bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-white border-blue-200/80 text-slate-900"
        }`}
      >
        <div className="flex items-start sm:items-center gap-3 pr-6 sm:pr-0 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
              isAlert ? "bg-rose-500 text-white" : "bg-[#4285F4] text-white"
            }`}
          >
            {isAlert ? <AlertCircle size={18} /> : <Megaphone size={18} />}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-xs sm:text-sm font-bold tracking-tight truncate">
                {item.title}
              </h4>
              <span
                className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shrink-0 ${
                  isAlert
                    ? "bg-rose-100 text-rose-700"
                    : "bg-blue-100 text-[#4285F4]"
                }`}
              >
                {item.type || "Update"}
              </span>
              {visible.length > 1 && (
                <span className="text-[10px] font-extrabold opacity-40 ml-1">
                  {safeIndex + 1}/{visible.length}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 mt-0.5 font-medium leading-relaxed truncate">
              {item.message}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
          {item.ctaHref && item.ctaLabel && (
            <Link
              href={item.ctaHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-black transition-all active:scale-95 shadow-sm"
            >
              {item.ctaLabel} <ArrowRight size={13} />
            </Link>
          )}



        </div>
      </div>
    </div>
  );
}



export default  function DashboardPage() {
  const [greeting, setGreeting] = useState("Welcome");
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState(null);
  const [workspace, setWorkspace] = useState(null);
  const [error, setError] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [keywordInput, setKeywordInput] = useState("");
  const [keywordSaving, setKeywordSaving] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);
  const [supportSubmitting, setSupportSubmitting] = useState(false);
  const [supportSuccess, setSupportSuccess] = useState(null);
  const [supportForm, setSupportForm] = useState({ subject: "", category: "General", priority: "normal", message: "" });
  const [chartRange, setChartRange] = useState(14);
  const [showKeywords, setShowKeywords] = useState(false);
const [limitModalOpen, setLimitModalOpen] = useState(false);


// 🚀 FIX: Make sure this line exists in your component states
  const [insights, setInsights] = useState({ marketData: null, keywordRanks: [] });
  

  const fetchRealData = async () => {
    setLoading(true);
    try {
      setError(null);
      const options = { cache: "no-store", credentials: "same-origin", headers: { Accept: "application/json" } };
      // Load real production metrics first, then the workspace modules.
      const metricResponse = await fetch("/api/dashboard/metrics", options);
      const metricData = await apiJson(metricResponse);
      if (metricData.setupRequired) {
        setMetrics(metricData);
        setWorkspace({ keywords: [], keywordSuggestions: [], announcements: [], notifications: [], unreadCount: 0, recentTickets: [], socialProfile: { items: [], missing: [], connected: 0, total: 3 } });
        return;
      }
      const workspaceResponse = await fetch("/api/dashboard/workspace", options);
      const workspaceData = await apiJson(workspaceResponse);
      setMetrics(metricData);
      setWorkspace(workspaceData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  
// Add this new state for announcements
  const [announcements, setAnnouncements] = useState([]);

  // Add this new fetch function
  const loadAnnouncements = async () => {
    try {
      const response = await fetch("/api/dashboard/announcements", { cache: "no-store" });
      const data = await response.json();
      if (data.announcements) {
        setAnnouncements(data.announcements);
      }
    } catch (err) {
      console.error("Failed to load announcements", err);
    }
  };

  

  useEffect(() => {
    const hour = new Date().getHours();
    setGreeting(hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening");
    fetchRealData();
    loadAnnouncements()
  }, []);

const addKeyword = (value) => {
    // 🔥 NEW: Check limit and open popup if they try to add more than 10
    if ((workspace?.keywords?.length || 0) >= 10) {
      setLimitModalOpen(true);
      return;
    }

    const keyword = String(value || "").replace(/\s+/g, " ").trim();
    if (!keyword || !workspace) return;
    if ((workspace.keywords || []).some((item) => item.toLowerCase() === keyword.toLowerCase())) return;
    
    setWorkspace((previous) => ({ 
      ...previous, 
      keywords: [...(previous.keywords || []), keyword], 
      keywordSuggestions: (previous.keywordSuggestions || []).filter((item) => item.toLowerCase() !== keyword.toLowerCase()) 
    }));
    setKeywordInput("");
  };


  const removeKeyword = (keyword) => {
    setWorkspace((previous) => ({ ...previous, keywords: previous.keywords.filter((item) => item !== keyword) }));
  };

  const saveKeywords = async () => {
    setKeywordSaving(true);
    try {
      const response = await fetch("/api/dashboard/keywords", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keywords: workspace.keywords }),
      });
      const payload = await apiJson(response);
      setWorkspace((previous) => ({ ...previous, keywords: payload.keywords }));
      setMetrics((previous) => ({ ...previous, business: { ...previous.business, keywords: payload.keywords } }));
    } catch (err) {
      alert(err.message);
    } finally {
      setKeywordSaving(false);
    }
  };

  const markNotificationsRead = async () => {
    setWorkspace((previous) => ({ ...previous, unreadCount: 0, notifications: previous.notifications.map((item) => ({ ...item, unread: false })) }));
    try {
      await fetch("/api/dashboard/workspace", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "mark-notifications-read" }),
      });
    } catch {}
  };

  const openNotifications = () => {
    setNotificationsOpen(true);
    if (workspace?.unreadCount) markNotificationsRead();
  };

  const submitSupport = async (event) => {
    event.preventDefault();
    setSupportSubmitting(true);
    try {
      const response = await fetch("/api/dashboard/support", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(supportForm),
      });
      const payload = await apiJson(response);
      setSupportSuccess(payload.ticket);
      setSupportForm({ subject: "", category: "General", priority: "normal", message: "" });
      setWorkspace((previous) => ({ ...previous, recentTickets: [payload.ticket, ...previous.recentTickets].slice(0, 3) }));
    } catch (err) {
      alert(err.message);
    } finally {
      setSupportSubmitting(false);
    }
  };

  const copyDailyPost = async () => {
    if (!workspace?.dailyPost?.caption) return;
    await navigator.clipboard.writeText(workspace.dailyPost.caption);
    setCopiedPost(true);
    setTimeout(() => setCopiedPost(false), 2200);
  };

  const business = metrics?.business;
  const stats = metrics?.stats;
  const brandColor = business?.brandColor || "#3956BC";
  const businessName = business?.businessName || "Your Business";
  const planName = (business?.plan || "basic").toString();

  const chartData = metrics?.chartData || [];
  const fiveDayData = chartData.slice(-5);
  const advancedPerformance = (metrics?.performanceData || []).slice(-chartRange);

  const startDate = business?.currentPeriodStart ? new Date(business.currentPeriodStart) : null;
  const endDate = business?.currentPeriodEnd ? new Date(business.currentPeriodEnd) : null;
  const daysRemaining = endDate ? Math.ceil((endDate.getTime() - Date.now()) / 86400000) : null;
  const formatDate = (d) => (d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "");

  const maxRating = useMemo(
    () => Math.max(1, ...(metrics?.ratingDistribution || []).map((r) => r.count)),
    [metrics]
  );
  const maxKeyword = useMemo(
    () => Math.max(1, ...(metrics?.keywordUsage || []).map((k) => k.count)),
    [metrics]
  );

  const recommendations = useMemo(() => {
    if (!stats) return [];
    return [
      stats.unresolvedCount > 0 && {
        icon: AlertTriangle, tone: "text-rose-600 bg-rose-50 border-rose-100",
        title: `${stats.unresolvedCount} private complaint${stats.unresolvedCount > 1 ? "s" : ""} open`,
        copy: "Resolve these to protect retention before they escalate publicly.",
        href: "/dashboard/reviews",
      },
      stats.pendingReplies > 0 && {
        icon: Bot, tone: "text-violet-600 bg-violet-50 border-violet-100",
        title: `${stats.pendingReplies} review${stats.pendingReplies > 1 ? "s" : ""} awaiting a reply`,
        copy: "Run AI Reply All to answer every pending review in one tap.",
        href: "/dashboard/reviews",
      },
      stats.conversionRate < 30 && {
        icon: Target, tone: "text-amber-600 bg-amber-50 border-amber-100",
        title: `Scan conversion is ${stats.conversionRate}%`,
        copy: "Move standees to checkout and ask right after service completes.",
        href: "/dashboard/reviews/qr-manager",
      },
      (business?.keywords?.length ?? 0) === 0 && {
        icon: KeyRound, tone: "text-blue-600 bg-blue-50 border-blue-100",
        title: "No SEO keywords configured",
        copy: "Add keywords so every generated review boosts local search ranking.",
        href: "/dashboard/settings",
      },
    ].filter(Boolean).slice(0, 3);
  }, [stats, business]);

  if (metrics?.setupRequired) {
    return (
      <div className="min-h-[75vh] grid place-items-center p-5 bg-[#f8fafc]">
        <div className="max-w-xl w-full bg-white border border-slate-200 rounded-[2rem] p-7 sm:p-10 text-center shadow-xl shadow-slate-200/50">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3956BC] to-violet-600 text-white grid place-items-center mx-auto shadow-lg shadow-blue-500/20"><Building2 size={28} /></div>
          <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#3956BC] mt-5">Start your ranking engine</p>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-2">Complete business onboarding</h1>
          <p className="text-xs text-slate-500 font-medium leading-relaxed mt-3">Add your business identity, Google review URL, locations, and local SEO keywords. Real analytics will appear as customers scan and submit reviews.</p>
          <Link href="/dashboard/settings" className="mt-6 inline-flex items-center gap-2 bg-slate-950 text-white px-6 py-3.5 rounded-xl text-xs font-extrabold">Complete setup <ChevronRight size={14} /></Link>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[70vh] grid place-items-center px-5">
        <div className="max-w-sm w-full text-center bg-white border border-rose-100 rounded-3xl p-8 shadow-sm">
          <AlertTriangle className="mx-auto text-rose-500" size={30} />
          <h2 className="font-extrabold text-slate-900 mt-4">Dashboard unavailable</h2>
          <p className="text-xs text-slate-500 mt-2">{error}</p>
          <button onClick={fetchRealData} className="mt-5 bg-slate-900 text-white text-xs font-bold px-5 py-3 rounded-xl active:scale-95 transition-transform">
            Try again
          </button>
        </div>
      </div>
    );
  }




  return (
    <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 bg-[#f8fafc] min-h-screen text-slate-700">

<AnnouncementsBanner announcements={announcements} />

{/* ───────────── HERO ───────────── */}
      <div className="relative overflow-hidden bg-white border border-slate-200 rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-8 shadow-sm">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 rounded-full blur-[100px] opacity-20 pointer-events-none" style={{ backgroundColor: brandColor }}></div>

        <div className="relative z-10 flex flex-col gap-6 sm:gap-8">
          
          {/* --- TOP ROW: Text & Action Buttons --- */}
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-5">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-slate-900 text-white text-[9px] font-bold uppercase tracking-widest rounded-lg shadow-sm">
                  {planName} Plan
                </span>
                <span className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Live DB Sync
                </span>
                {endDate && startDate && (
                  <span className={`px-3 py-1 text-[9px] font-bold rounded-lg border shadow-sm ${
                    daysRemaining <= 5 ? "bg-red-50 text-red-600 border-red-200 animate-pulse" : "bg-white text-sky-600 border-slate-200"
                  }`}>
                    {daysRemaining <= 5 && daysRemaining > 0
                      ? `⚠️ ${daysRemaining} days to expire`
                      : daysRemaining === 0
                        ? "⚠️ Expires today"
                        : `Renews ${formatDate(endDate)}`}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {greeting}, <span style={{ color: brandColor }}>{businessName}</span>.
              </h1>
              <p className="text-xs sm:text-sm font-medium text-slate-500 mt-2 max-w-xl leading-relaxed">
                Your intelligent command center. Monitor real-time analytics, intercept negative feedback, and launch campaigns from a single dashboard.
              </p>
            </div>

            {/* Action Buttons (Wrap gracefully on mobile) */}
            <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-2.5 shrink-0 w-full xl:w-auto mt-2 xl:mt-0">
              <button
                onClick={openNotifications}
                className="relative w-11 h-11 bg-white border border-slate-200 text-slate-600 rounded-xl grid place-items-center hover:bg-slate-50 hover:border-slate-300 shadow-sm shrink-0"
                aria-label="Open notifications"
              >
                <Bell size={16} />
                {(workspace?.unreadCount || 0) > 0 && <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 bg-rose-500 text-white text-[8px] font-extrabold rounded-full grid place-items-center border-2 border-white">{Math.min(workspace.unreadCount, 99)}</span>}
              </button>
              <button
                onClick={() => { setSupportSuccess(null); setSupportOpen(true); }}
                className="w-11 h-11 bg-white border border-slate-200 text-slate-600 rounded-xl grid place-items-center hover:bg-slate-50 hover:border-slate-300 shadow-sm shrink-0"
                aria-label="Contact support"
              >
                <Headphones size={16} />
              </button>
              <button
                onClick={fetchRealData}
                disabled={loading}
                className="flex-1 sm:flex-none px-4 py-3 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <RefreshCw size={15} className={loading ? "animate-spin" : ""} /> <span className="hidden sm:inline">Sync Data</span><span className="sm:hidden">Sync</span>
              </button>
              <a
                href={`/p/${business?.slug || "card"}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-none px-4 py-3 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2 hover:opacity-90 hover:-translate-y-0.5"
                style={{ backgroundColor: brandColor }}
              >
                Live Site <ExternalLink size={15} />
              </a>
            </div>
          </div>

          {/* --- BOTTOM ROW: 4 Quick Launchpad Cards --- */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4 pt-2 border-t border-slate-100 sm:border-0 sm:pt-0">
            <ModuleCard href="/dashboard/reviews" icon={<Star size={19} />} title="AI Reviews" desc="Reputation control" color="#F59E0B" />
            <ModuleCard href="/dashboard/reviews/qr-manager" icon={<QrCode size={19} />} title="QR Studio" desc="Print smart standees" color="#8B5CF6" />
            <ModuleCard href="/dashboard/settings" icon={<Settings size={19} />} title="Setup" desc="Keywords & branches" color="#3B82F6" />
            <ModuleCard href="/dashboard/reviews" icon={<MessageSquareReply size={19} />} title="WhatsApp" desc="Broadcasts & CRM" color="#10B981" />
          </div>

        </div>
      </div>

{/* ───────────── SEO KEYWORD MANAGER (Modern Glass) ───────────── */}
      <div className="bg-white/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
        
        {/* Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4285F4] to-indigo-600 text-white grid place-items-center shadow-lg shadow-blue-500/20 shrink-0">
              <KeyRound size={18} />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 tracking-tight">Local SEO Keyword Engine</h2>
              <p className="text-[10px] font-medium text-slate-500 mt-0.5">Naturally rotated through AI review drafts.</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 shrink-0">
            {/* The Eye Button to Toggle Visibility */}
            <button 
              onClick={() => setShowKeywords(!showKeywords)} 
              className="w-10 h-10 bg-white border border-slate-200 text-slate-600 rounded-xl grid place-items-center hover:bg-slate-50 shadow-sm transition-all active:scale-95"
              title="Show/Hide Keywords"
            >
              {showKeywords ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>

            <span className={`text-[10px] font-extrabold px-3 py-2.5 rounded-xl border shadow-sm ${(workspace?.keywords?.length || 0) >= 10 ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-white text-slate-600 border-slate-200"}`}>
              {workspace?.keywords?.length || 0}/10
            </span>
            
            <button onClick={saveKeywords} disabled={keywordSaving || !workspace} className="bg-slate-900 text-white px-4 py-2.5 rounded-xl text-[10px] font-bold flex items-center gap-1.5 disabled:opacity-50 shadow-md hover:bg-black transition-all active:scale-95">
              {keywordSaving ? <RefreshCw size={14} className="animate-spin" /> : <Save size={14} />} Save
            </button>
          </div>
        </div>

      {/* Input */}
        <div className="flex gap-2 mt-5 relative z-10">
          <input
            value={keywordInput}
            onChange={(event) => setKeywordInput(event.target.value)}
            onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); addKeyword(keywordInput); } }}
            placeholder="Add a keyword, e.g. Best cafe in Kolhapur"
            className="flex-1 min-w-0 bg-white/70 backdrop-blur-sm border border-slate-200/80 shadow-inner rounded-xl px-4 py-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all disabled:opacity-50"
          />
          <button 
            onClick={() => addKeyword(keywordInput)} 
            disabled={!keywordInput.trim()} 
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 grid place-items-center disabled:opacity-40 active:scale-95 transition-transform"
          >
            <Plus size={18} />
          </button>
        </div>

        {/* Active Keywords (Toggled via Eye Button) */}
        {showKeywords && (
          <div className="mt-4 p-4 sm:p-5 bg-white/50 backdrop-blur-md rounded-2xl border border-white shadow-sm animate-in fade-in slide-in-from-top-2 relative z-10">
            <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 mb-3">Active Keywords</p>
            <div className="flex flex-wrap gap-2">
              {(workspace?.keywords || []).map((keyword) => {
                const cleanKeyword = keyword.replace(/["{\[\]\\/]/g, '').trim();
                if (!cleanKeyword) return null;

                return (
                  <span key={keyword} className="inline-flex items-center gap-1.5 bg-white shadow-sm border border-slate-200/80 text-slate-700 rounded-lg px-3 py-1.5 text-[10px] font-bold hover:border-blue-300 transition-colors">
                    {cleanKeyword}
                    <button onClick={() => removeKeyword(keyword)} className="text-slate-400 hover:text-rose-500 transition-colors"><X size={12} /></button>
                  </span>
                )
              })}
              {!loading && !(workspace?.keywords || []).length && <p className="text-[10px] text-slate-400 font-medium w-full text-center py-2">No active keywords to display.</p>}
            </div>
          </div>
        )}

        {/* Suggestions (Always visible now, triggers popup if limit is reached) */}
        {(workspace?.keywordSuggestions || []).length > 0 && (
          <div className="mt-6 pt-5 border-t border-slate-200/50 relative z-10">
            <div className="flex items-center gap-1.5 mb-3">
              <Sparkles size={14} className="text-amber-500" />
              <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500">AI Suggestions</p>
            </div>
            
            <div className="flex overflow-x-auto sm:flex-wrap gap-2 pb-3 sm:pb-0 snap-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {workspace.keywordSuggestions.slice(0, 8).map((suggestion) => {
                const cleanSuggestion = suggestion.replace(/["{\[\]\\/]/g, '').trim();
                if (!cleanSuggestion) return null;

                return (
                  <button key={suggestion} onClick={() => addKeyword(cleanSuggestion)} className="shrink-0 snap-start inline-flex items-center gap-1.5 bg-white/60 backdrop-blur-sm shadow-sm border border-white hover:border-blue-400 hover:bg-blue-50 text-slate-600 hover:text-blue-700 rounded-xl px-4 py-2.5 text-[10px] font-bold transition-all active:scale-95">
                    <Plus size={12} /> {cleanSuggestion}
                  </button>
                )
              })}
            </div>
          </div>
        )}


      </div>
 
{/* Keyword Limit Reached Modal */}
      <Modal open={limitModalOpen} onClose={() => setLimitModalOpen(false)} title="Keyword Limit Reached">
        <div className="p-6 sm:p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-500 grid place-items-center mx-auto mb-4 border border-amber-100 shadow-sm">
            <KeyRound size={26} />
          </div>
          <h3 className="text-lg font-extrabold text-slate-900 mb-2">Maximum Keywords Reached</h3>
          <p className="text-xs text-slate-500 font-medium mb-6 leading-relaxed">
            Your current plan allows up to 10 active SEO keywords. To expand your limit and capture more search terms, please contact your administrator.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={() => setLimitModalOpen(false)} className="flex-1 py-3.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition-all active:scale-95">
              Cancel
            </button>
            <button onClick={() => { setLimitModalOpen(false); setSupportSuccess(null); setSupportOpen(true); }} className="flex-1 py-3.5 bg-gradient-to-br from-[#4285F4] to-blue-600 text-white rounded-xl text-xs font-bold hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95">
              Contact Admin
            </button>
          </div>
        </div>
      </Modal>
      
{/* ───────────── CORE METRICS (Bento Box Grid) ───────────── */}
      <div className="bg-white rounded-3xl border border-slate-200/70 p-3 sm:p-5 shadow-sm mb-6">
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4">
          <StatItem loading={loading} title="Total Scans" value={stats?.totalScans ?? 0} sub="QR & NFC hits" icon={<QrCode size={12} />} color="#8B5CF6" />
          <StatItem loading={loading} title="Reviews" value={stats?.totalReviews ?? 0} sub={`Avg ${stats?.avgRating ?? "0.0"}★`} icon={<Star size={12} />} color="#F59E0B" />
          <StatItem loading={loading} title="Conversion" value={`${stats?.conversionRate ?? 0}%`} sub="Scan to review" icon={<TrendingUp size={12} />} color="#3B82F6" />
          <StatItem loading={loading} title="Audience" value={stats?.customerCount ?? 0} sub="Real contacts" icon={<Users size={12} />} color={brandColor || "#3956BC"} />
          <StatItem loading={loading} title="Shielded" value={stats?.shieldedCount ?? 0} sub={`${stats?.unresolvedCount ?? 0} open`} icon={<ShieldCheck size={12} />} color="#EF4444" />
          <StatItem loading={loading} title="AI Replies" value={stats?.repliedCount ?? 0} sub={`${stats?.pendingReplies ?? 0} pending`} icon={<Bot size={12} />} color="#6366F1" />
        </div>
      </div>


   {/* ───────────── GOOGLE RANK READINESS COCKPIT (Real-Time Engine) ───────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 mt-6 animate-fade-in">
        
        {/* LEFT: SEO Health Model (Dark Premium Panel) */}
        <div className="xl:col-span-7 bg-slate-950 rounded-3xl p-5 sm:p-7 text-white border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -top-24 w-72 h-72 bg-blue-500/15 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col sm:flex-row gap-6">
            
            {/* The Dynamic Dial */}
            <div className="shrink-0 flex sm:block items-center gap-4">
              <div 
                className="w-28 h-28 rounded-full grid place-items-center shadow-lg" 
                style={{ 
                  background: `conic-gradient(#3b82f6 ${(() => {
                    // CALCULATION ENGINE: Out of 100 (Safely using 'business' or empty object if undefined)
                    const biz = typeof business !== 'undefined' ? business : {};
                    let score = 0;
                    
                    if (biz?.businessName || biz?.name) score += 5;
                    if (biz?.whatsappNumber) score += 5;
                    if (biz?.googleReviewUrl) score += 5;
                    if (biz?.category) score += 5;
                    
                    const avg = Number(stats?.avgRating || 0);
                    if (avg >= 4.8) score += 25; else if (avg >= 4.5) score += 20; else if (avg >= 4.0) score += 10; else if (avg > 0) score += 5;
                    
                    const vol = Number(stats?.totalReviews || 0);
                    if (vol >= 100) score += 20; else if (vol >= 50) score += 15; else if (vol >= 20) score += 10; else if (vol > 0) score += 5;
                    
                    const vel = Number(stats?.reviews7d || 0);
                    if (vel >= 5) score += 15; else if (vel >= 2) score += 10; else if (vel > 0) score += 5;
                    
                    const repliedCount = Number(stats?.repliedCount || 0);
                    const totalToReply = repliedCount + Number(stats?.pendingReplies || 0);
                    if (totalToReply > 0) score += Math.round((repliedCount / totalToReply) * 10);
                    else if (vol > 0) score += 10; 
                    
                    const kws = biz?.autoKeywords ? String(biz.autoKeywords).split(',').filter(Boolean).length : 0;
                    if (kws >= 3) score += 10; else if (kws >= 1) score += 5;

                    return score;
                  })() * 3.6}deg, rgba(255,255,255,.08) 0deg)` 
                }}
              >
                <div className="w-[96px] h-[96px] rounded-full bg-slate-950 flex flex-col items-center justify-center text-center">
                  <p className="text-4xl font-black tracking-tighter leading-none">
                    {(() => {
                      const biz = typeof business !== 'undefined' ? business : {};
                      let score = 0;
                      if (biz?.businessName || biz?.name) score += 5;
                      if (biz?.whatsappNumber) score += 5;
                      if (biz?.googleReviewUrl) score += 5;
                      if (biz?.category) score += 5;
                      
                      const avg = Number(stats?.avgRating || 0);
                      if (avg >= 4.8) score += 25; else if (avg >= 4.5) score += 20; else if (avg >= 4.0) score += 10; else if (avg > 0) score += 5;
                      
                      const vol = Number(stats?.totalReviews || 0);
                      if (vol >= 100) score += 20; else if (vol >= 50) score += 15; else if (vol >= 20) score += 10; else if (vol > 0) score += 5;
                      
                      const vel = Number(stats?.reviews7d || 0);
                      if (vel >= 5) score += 15; else if (vel >= 2) score += 10; else if (vel > 0) score += 5;
                      
                      const repliedCount = Number(stats?.repliedCount || 0);
                      const totalToReply = repliedCount + Number(stats?.pendingReplies || 0);
                      if (totalToReply > 0) score += Math.round((repliedCount / totalToReply) * 10); else if (vol > 0) score += 10; 
                      
                      const kws = biz?.autoKeywords ? String(biz.autoKeywords).split(',').filter(Boolean).length : 0;
                      if (kws >= 3) score += 10; else if (kws >= 1) score += 5;
                      return score;
                    })()}
                  </p>
                  <p className="text-[8px] uppercase tracking-widest text-slate-500 font-extrabold mt-1">out of 100</p>
                </div>
              </div>
              <div className="sm:text-center sm:mt-4">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-blue-400">Rank Readiness</p>
                <p className="text-[9px] text-slate-500 font-medium mt-1 max-w-[130px] leading-relaxed">Health score based on live data metrics.</p>
              </div>
            </div>

            {/* The Dimension Progress Bars */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-sm font-extrabold text-white">Local ranking foundations</h2>
                </div>
                <Gauge size={14} className="text-blue-400 shrink-0" />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {[
                  ["Profile Build", (() => { const biz = typeof business !== 'undefined' ? business : {}; let p=0; if (biz?.businessName || biz?.name) p+=5; if(biz?.whatsappNumber) p+=5; if(biz?.googleReviewUrl) p+=5; if(biz?.category) p+=5; return p; })(), 20, "bg-blue-500"],
                  ["Rating Strength", (() => { const a=Number(stats?.avgRating||0); if(a>=4.8) return 25; if(a>=4.5) return 20; if(a>=4.0) return 10; if(a>0) return 5; return 0; })(), 25, "bg-amber-400"],
                  ["Review Volume", (() => { const v=Number(stats?.totalReviews||0); if(v>=100) return 20; if(v>=50) return 15; if(v>=20) return 10; if(v>0) return 5; return 0; })(), 20, "bg-violet-500"],
                  ["Review Velocity", (() => { const v=Number(stats?.reviews7d||0); if(v>=5) return 15; if(v>=2) return 10; if(v>0) return 5; return 0; })(), 15, "bg-emerald-500"],
                  ["Reply Coverage", (() => { const r=Number(stats?.repliedCount||0); const t=r+Number(stats?.pendingReplies||0); if(t>0) return Math.round((r/t)*10); const v=Number(stats?.totalReviews||0); return v>0?10:0; })(), 10, "bg-cyan-500"],
                  ["SEO Keywords", (() => { const biz = typeof business !== 'undefined' ? business : {}; const k=biz?.autoKeywords?String(biz.autoKeywords).split(',').filter(Boolean).length:0; if(k>=3) return 10; if(k>=1) return 5; return 0; })(), 10, "bg-rose-400"],
                ].map(([label, value, max, color]) => (
                  <div key={label}>
                    <div className="flex justify-between items-end mb-1.5">
                      <span className="text-[10px] font-bold text-slate-300">{label}</span>
                      <span className="text-[10px] font-bold text-slate-500">{value} <span className="opacity-50">/ {max}</span></span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${color} transition-all duration-1000 ease-out`} 
                        style={{ width: `${(value / max) * 100}%` }} 
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

<div className="xl:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/70 shadow-sm flex flex-col">
  <div className="flex items-center justify-between mb-5">
    <div>
      <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
        <TrendingUp size={12} /> Growth Momentum
      </div>
    </div>
    <span className="px-2 py-1 rounded-md bg-slate-100 text-[9px] font-bold text-slate-500">Last 7 Days</span>
  </div>

  <div className="grid grid-cols-2 gap-3 flex-1">
    {[
      { value: stats?.reviews7d ?? 0, label: "Reviews this week", growth: stats?.reviewGrowth },
      { value: stats?.scans7d ?? 0, label: "Scans this week", growth: stats?.scanGrowth },
      { value: stats?.forecast30d ?? 0, label: "30-Day Forecast", growth: null },
      { value: `${stats?.positiveShare ?? 0}%`, label: "Positive Sentiment", growth: null },
    ].map((item, i) => (
      <div 
        key={i} 
        className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col justify-center hover:border-slate-200 transition-all duration-200"
      >
        <div className="flex items-start justify-between mb-1">
          <p className="text-2xl font-black text-slate-900 tracking-tight">
            {loading ? (
              <span className="inline-block w-12 h-7 bg-slate-200 rounded-lg animate-pulse" />
            ) : (
              item.value
            )}
          </p>
          
          {/* Only show growth badge if NOT loading, and growth exists */}
          {!loading && typeof item.growth === 'number' && item.growth !== 0 && (
            <span className={`inline-flex items-center gap-0.5 text-[9px] font-extrabold px-1.5 py-0.5 rounded-md ${
              item.growth > 0 ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-600"
            }`}>
              {item.growth > 0 ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
              {Math.abs(item.growth)}%
            </span>
          )}
        </div>
        <p className="text-[9px] uppercase tracking-widest text-slate-400 font-extrabold mt-1 truncate">
          {item.label}
        </p>
      </div>
    ))}
  </div>
</div>
      </div>


      {/* ───────────── CHARTS + ACTIVITY ───────────── */}
      <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">

        {/* Traffic analytics */}
        <div className="lg:col-span-2 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div><h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Performance Intelligence</h2><p className="text-[11px] font-medium text-slate-500 mt-1">Scans, rating intent, and completed review handoffs.</p></div>
            <div className="flex bg-slate-100 p-1 rounded-xl w-fit">{[7,14,30].map((days) => <button key={days} onClick={() => setChartRange(days)} className={`px-3 py-1.5 rounded-lg text-[9px] font-extrabold transition-all ${chartRange===days?"bg-white text-slate-900 shadow-sm":"text-slate-400"}`}>{days}D</button>)}</div>
          </div>
          <div className="flex flex-wrap gap-4 mt-4">{[["Scans","#94a3b8"],["Rating starts","#8b5cf6"],["Reviews",brandColor]].map(([label,color]) => <div key={label} className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{backgroundColor:color}}></span><span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">{label}</span></div>)}</div>

          <div className="w-full h-[250px] sm:h-[310px] mt-3">
            {loading ? <div className="w-full h-full grid place-items-center text-xs font-semibold text-slate-400 animate-pulse">Syncing real telemetry…</div> : advancedPerformance.length ? (
              <ResponsiveContainer width="100%" height="100%"><ComposedChart data={advancedPerformance} margin={{top:10,right:8,left:-26,bottom:0}}><defs><linearGradient id="reviewBars" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={brandColor} stopOpacity={1}/><stop offset="100%" stopColor={brandColor} stopOpacity={0.55}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9"/><XAxis dataKey="name" axisLine={false} tickLine={false} interval={chartRange===30?4:chartRange===14?1:0} tick={{fill:"#94a3b8",fontSize:9,fontWeight:600}} dy={10}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#94a3b8",fontSize:10}} allowDecimals={false}/><Tooltip content={<ChartTooltip brandColor={brandColor}/>} cursor={{fill:"#f8fafc"}}/><Bar dataKey="reviews" fill="url(#reviewBars)" radius={[5,5,0,0]} maxBarSize={24}/><Line type="monotone" dataKey="scans" stroke="#94a3b8" strokeWidth={2} dot={false} activeDot={{r:4}}/><Line type="monotone" dataKey="ratings" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 4" dot={false}/></ComposedChart></ResponsiveContainer>
            ) : <div className="w-full h-full grid place-items-center text-xs font-medium text-slate-400">No real activity yet. Print a QR standee to begin.</div>}
          </div>
        </div>

        {/* Live activity */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-slate-200 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">Live Activity</h2>
            <Link href="/dashboard/reviews" className="text-[10px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View All <ChevronRight size={13} />
            </Link>
          </div>

          <div className="flex-1 space-y-2">
            {loading ? (
              <div className="text-center py-12">
                <RefreshCw size={26} className="mx-auto text-slate-200 animate-spin mb-3" />
                <p className="text-[11px] font-medium text-slate-400">Syncing database logs…</p>
              </div>
            ) : metrics?.recentActivity?.length > 0 ? (
              metrics.recentActivity.slice(0, 5).map((signal) => {
                const isReview = ["REVIEW_SUBMIT", "RATING", "google_review"].includes(signal.actionType);
                const isShield = signal.actionType === "SHIELDED";
                return (
                  <div key={signal.id} className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all group">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                      isShield ? "bg-rose-50 text-rose-500 border-rose-100"
                        : isReview ? "bg-amber-50 text-amber-500 border-amber-100"
                        : "bg-blue-50 text-blue-500 border-blue-100"
                    }`}>
                      {isShield ? <ShieldCheck size={15} /> : isReview ? <Star size={15} className="fill-current" /> : <Smartphone size={15} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold text-slate-800 truncate">{activityLabel(signal)}</p>
                      <p className="text-[9px] text-slate-500 font-medium truncate mt-0.5">
                        {signal.customerName || "Anonymous"}
                        {signal.sourceTag && <span className="text-indigo-500"> · via {signal.sourceTag}</span>}
                      </p>
                    </div>
                    <span className="text-[9px] font-bold text-slate-400 shrink-0 bg-slate-50 px-2 py-1 rounded-md">{timeAgo(signal.createdAt)}</span>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12">
                <Activity size={30} className="mx-auto text-slate-200 mb-3" />
                <p className="text-[11px] font-medium text-slate-400">No activity yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ───────────── KEYWORD + RATING + SOURCES ───────────── */}
      <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">

        {/* SEO keyword performance */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
          <SectionTitle icon={<KeyRound size={15} className="text-blue-600" />} title="Keyword Performance" />
          {loading ? (
            <div className="h-40 grid place-items-center text-[11px] text-slate-400 animate-pulse">Loading…</div>
          ) : metrics?.keywordUsage?.length > 0 ? (
            <div className="space-y-3">
              {metrics.keywordUsage.map((item) => (
                <div key={item.keyword}>
                  <div className="flex justify-between items-baseline mb-1.5 gap-2">
                    <span className="text-[10px] font-bold text-slate-700 truncate">{item.keyword}</span>
                    <span className="text-[10px] font-extrabold text-blue-600 shrink-0">{item.count}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 animate-grow-bar" style={{ width: `${Math.max(6, (item.count / maxKeyword) * 100)}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <KeyRound size={26} className="mx-auto text-slate-200 mb-2" />
              <p className="text-[10px] font-medium text-slate-400">No keyword data yet.</p>
              <p className="text-[9px] text-slate-400 mt-1">Keywords are tracked when customers post reviews.</p>
            </div>
          )}
          {business?.keywords?.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-2">Active keywords</p>
              <div className="flex flex-wrap gap-1.5">
                {business.keywords.slice(0, 4).map((k) => (
                  <span key={k} className="text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-100 px-2 py-1 rounded-lg">{k}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Rating distribution */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
          <SectionTitle icon={<Star size={15} className="text-amber-500" />} title="Rating Spread" />
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-4xl font-extrabold text-slate-900 tracking-tighter">{stats?.avgRating ?? "0.0"}</span>
            <div>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={11} className={s <= Math.round(Number(stats?.avgRating || 0)) ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"} />
                ))}
              </div>
              <p className="text-[9px] font-bold text-slate-400 mt-1">{stats?.totalRated ?? 0} rated</p>
            </div>
          </div>
          <div className="space-y-2">
            {(metrics?.ratingDistribution || []).map((row) => (
              <div key={row.stars} className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-500 w-6 shrink-0">{row.stars}★</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full animate-grow-bar ${row.stars >= 4 ? "bg-emerald-500" : row.stars === 3 ? "bg-amber-400" : "bg-rose-400"}`} style={{ width: `${Math.max(3, (row.count / maxRating) * 100)}%` }}></div>
                </div>
                <span className="text-[10px] font-bold text-slate-400 w-6 text-right shrink-0">{row.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* QR placement performance */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
          <SectionTitle icon={<MapPin size={15} className="text-violet-600" />} title="Placement ROI" />
          {loading ? (
            <div className="h-40 grid place-items-center text-[11px] text-slate-400 animate-pulse">Loading…</div>
          ) : metrics?.sourcePerformance?.length > 0 ? (
            <div className="space-y-2.5">
              {metrics.sourcePerformance.map((item) => {
                const rate = item.scans ? Math.round((item.reviews / item.scans) * 100) : 0;
                return (
                  <div key={item.tag} className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-[10px] font-extrabold text-slate-700 truncate">{item.tag}</span>
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${rate >= 30 ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>{rate}%</span>
                    </div>
                    <div className="flex gap-3 mt-1.5">
                      <span className="text-[9px] font-semibold text-slate-400">{item.scans} scans</span>
                      <span className="text-[9px] font-semibold text-blue-500">{item.reviews} reviews</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <MapPin size={26} className="mx-auto text-slate-200 mb-2" />
              <p className="text-[10px] font-medium text-slate-400">Add placement tags in QR Studio.</p>
            </div>
          )}
        </div>
      </div>

  
      {/* ───────────── DAILY GROWTH WORKSPACE ───────────── */}
      <div>
        <SectionTitle icon={<CalendarDays size={16} className="text-emerald-600" />} title="Today's Growth Workspace" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          {/* Automatic day-wise post */}
          <div className="lg:col-span-5 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className={`h-32 sm:h-40 bg-gradient-to-br ${workspace?.dailyPost?.tone || "from-blue-500 to-violet-600"} p-5 sm:p-6 text-white relative overflow-hidden`}>
              <div className="absolute -right-10 -top-12 w-40 h-40 rounded-full bg-white/10"></div><div className="absolute -left-8 -bottom-14 w-36 h-36 rounded-full bg-black/10"></div>
              <div className="relative z-10 flex justify-between items-start"><span className="inline-flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-widest bg-white/15 border border-white/20 px-2 py-1 rounded-full"><Sparkles size={9} /> Auto-generated today</span><span className="text-[9px] font-bold opacity-70">{workspace?.dailyPost ? new Date(workspace.dailyPost.date).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }) : "Today"}</span></div>
              <h3 className="relative z-10 text-xl sm:text-2xl font-extrabold mt-5">{workspace?.dailyPost?.theme || "Daily Brand Post"}</h3><p className="relative z-10 text-[10px] font-medium text-white/75 mt-1">Ready for Instagram, Facebook, or WhatsApp.</p>
            </div>
            <div className="p-5"><p className="text-[11px] text-slate-600 font-medium leading-relaxed whitespace-pre-line line-clamp-6">{workspace?.dailyPost?.caption || "Your automatic daily caption is being prepared…"}</p>{workspace?.dailyPost?.keyword && <div className="mt-3 inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-1.5 rounded-lg text-[9px] font-bold"><KeyRound size={10} />SEO phrase: {workspace.dailyPost.keyword}</div>}<div className="flex gap-2 mt-4"><button onClick={copyDailyPost} disabled={!workspace?.dailyPost} className={`flex-1 py-3 rounded-xl text-[10px] font-extrabold flex items-center justify-center gap-1.5 ${copiedPost ? "bg-emerald-500 text-white" : "bg-slate-900 text-white"}`}>{copiedPost ? <Check size={13} /> : <Copy size={13} />}{copiedPost ? "Copied" : "Copy today's post"}</button><Link href="/dashboard/brandpost" className="px-4 py-3 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-bold grid place-items-center">Edit</Link></div></div>
          </div>

          {/* How-to video */}
          <div className="lg:col-span-4 bg-slate-950 rounded-2xl sm:rounded-3xl border border-slate-800 shadow-xl p-5 sm:p-6 text-white relative overflow-hidden flex flex-col justify-between min-h-[310px]">
            <div className="absolute -right-20 -top-24 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div><div className="relative z-10"><div className="flex items-center justify-between"><span className="inline-flex items-center gap-1.5 text-[8px] font-extrabold uppercase tracking-widest text-blue-300 bg-blue-500/10 border border-blue-400/20 px-2.5 py-1 rounded-full"><Video size={10} /> Getting started</span><span className="text-[9px] font-bold text-slate-500">{workspace?.tutorial?.duration || "4 min"}</span></div><div className="mt-8 w-14 h-14 rounded-2xl bg-white text-slate-950 grid place-items-center shadow-2xl shadow-blue-500/20"><Play size={22} fill="currentColor" /></div><h3 className="text-xl font-extrabold mt-5">How to use BrandSync</h3><p className="text-[10px] text-slate-400 font-medium leading-relaxed mt-2">Learn QR placement, keyword setup, AI replies, Reputation Shield, and campaign automation in one quick walkthrough.</p></div><button onClick={() => setVideoOpen(true)} className="relative z-10 mt-5 w-full bg-white/10 border border-white/10 hover:bg-white/15 rounded-xl py-3 text-[10px] font-extrabold flex items-center justify-center gap-2"><Play size={12} />Watch tutorial</button>
          </div>

          {/* Social profile assistant */}
          <div className="lg:col-span-3 bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-6">
            <div className="flex items-center justify-between"><div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 grid place-items-center"><Megaphone size={17} /></div><span className="text-lg font-extrabold text-slate-900">{workspace?.socialProfile?.connected || 0}/{workspace?.socialProfile?.total || 3}</span></div><h3 className="text-sm font-extrabold text-slate-900 mt-4">Social Presence</h3><p className="text-[9px] font-medium text-slate-400 leading-relaxed mt-1">Connect every channel so customers can discover and trust your brand.</p>
            <div className="space-y-2 mt-4">{(workspace?.socialProfile?.items || [{ key: "instagram", label: "Instagram", connected: false }, { key: "facebook", label: "Facebook", connected: false }, { key: "website", label: "Website", connected: false }]).map((item) => { const Icon = item.key === "instagram" ? Camera : item.key === "facebook" ? Share2 : Globe2; return <div key={item.key} className={`flex items-center gap-2.5 border rounded-xl p-2.5 ${item.connected ? "bg-emerald-50/50 border-emerald-100" : "bg-amber-50/50 border-amber-100"}`}><Icon size={14} className={item.connected ? "text-emerald-600" : "text-amber-500"} /><span className="text-[10px] font-bold text-slate-700 flex-1">{item.label}</span>{item.connected ? <CheckCircle2 size={13} className="text-emerald-500" /> : <span className="text-[8px] font-extrabold text-amber-600">Missing</span>}</div>; })}</div>
            {(workspace?.socialProfile?.missing?.length || 0) > 0 ? <Link href="/dashboard/settings" className="mt-4 w-full bg-amber-500 text-white rounded-xl py-3 text-[10px] font-extrabold flex items-center justify-center gap-1.5">Complete profile <ChevronRight size={12} /></Link> : <div className="mt-4 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-xl p-3 text-[9px] font-bold text-center">All social links connected ✓</div>}
          </div>
        </div>
      </div>

      {/* ───────────── AUTOMATION + SHIELD ───────────── */}
      <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">

        {/* Automation health */}
        <div className="lg:col-span-2 bg-slate-950 rounded-2xl sm:rounded-3xl p-5 sm:p-7 text-white shadow-xl border border-slate-800 relative overflow-hidden">
          <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full bg-violet-500/20 blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-500 to-[#3956BC] grid place-items-center shadow-lg shadow-violet-500/25">
                  <BrainCircuit size={20} />
                </div>
                <div>
                  <h2 className="text-base font-extrabold">AI Automation Engine</h2>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5 capitalize">
                    Mode: {business?.automationMode || "assisted"} · {business?.aiLanguage || "English"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/[0.06] border border-white/10 px-4 py-2.5 rounded-2xl w-fit">
                <div>
                  <p className="text-2xl font-extrabold text-emerald-400 leading-none">{loading ? "–" : stats?.automationHealth ?? 0}</p>
                  <p className="text-[8px] uppercase tracking-wider text-slate-500 font-bold mt-1">health score</p>
                </div>
                <Target size={22} className="text-emerald-400" />
              </div>
            </div>

            {/* Mini trend */}
            <div className="h-[110px] -mx-2">
              {chartData.length > 0 && (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="scanGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#818cf8" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="#818cf8" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Tooltip content={<ChartTooltip brandColor={brandColor} />} cursor={{ stroke: "#475569" }} />
                    <Area type="monotone" dataKey="scans" stroke="#818cf8" strokeWidth={2} fill="url(#scanGradient)" animationDuration={1200} />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
              {[
                { label: "Auto replies", value: stats?.repliedCount ?? 0, icon: Bot },
                { label: "On Google", value: stats?.googleCount ?? 0, icon: ExternalLink },
                { label: "Intercepted", value: stats?.shieldedCount ?? 0, icon: ShieldCheck },
                { label: "Contacts", value: stats?.customerCount ?? 0, icon: Users },
              ].map((item) => (
                <div key={item.label} className="bg-white/[0.05] border border-white/10 rounded-xl p-3">
                  <item.icon size={13} className="text-slate-400" />
                  <p className="text-lg font-extrabold mt-1.5 leading-none">{loading ? "–" : item.value}</p>
                  <p className="text-[8px] uppercase tracking-wider text-slate-500 font-bold mt-1">{item.label}</p>
                </div>
              ))}
            </div>

            <Link href="/dashboard/reviews" className="inline-flex items-center gap-2 mt-5 bg-white text-slate-950 text-[11px] font-extrabold px-5 py-3 rounded-xl hover:-translate-y-0.5 transition-transform">
              Open Command Center <ChevronRight size={14} />
            </Link>
          </div>
        </div>

        {/* AI recommendations */}
        <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
          <SectionTitle icon={<Sparkles size={15} className="text-violet-600" />} title="AI Recommendations" />
          {loading ? (
            <div className="h-40 grid place-items-center text-[11px] text-slate-400 animate-pulse">Analyzing…</div>
          ) : recommendations.length > 0 ? (
            <div className="space-y-2.5">
              {recommendations.map((rec, i) => (
                <Link href={rec.href} key={i} className={`block border rounded-xl p-3 hover:shadow-sm transition-all ${rec.tone}`}>
                  <div className="flex items-start gap-2">
                    <rec.icon size={14} className="shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold leading-snug">{rec.title}</p>
                      <p className="text-[9px] font-medium opacity-80 leading-relaxed mt-1">{rec.copy}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-10">
              <CheckCircle2 size={28} className="mx-auto text-emerald-500 mb-2" />
              <p className="text-[11px] font-bold text-slate-700">Everything looks healthy</p>
              <p className="text-[9px] text-slate-400 mt-1">Your automation is running smoothly.</p>
            </div>
          )}

          {/* Branch status */}
          {metrics?.locations?.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-2">Branches</p>
              <div className="space-y-1.5">
                {metrics.locations.map((loc) => (
                  <div key={loc.id} className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold text-slate-600 truncate">{loc.name}</span>
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${loc.linked ? "bg-emerald-500" : "bg-amber-400"}`}></span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      
      {/* Persistent support launcher */}
      <button onClick={() => { setSupportSuccess(null); setSupportOpen(true); }} className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 h-12 px-4 rounded-2xl bg-slate-950 text-white shadow-2xl shadow-slate-900/30 flex items-center gap-2 text-[10px] font-extrabold hover:-translate-y-1 active:scale-95 transition-all"><Headphones size={16} className="text-emerald-400" /><span className="hidden sm:inline">BrandSync Support</span></button>

      {/* Notifications */}
      <Modal open={notificationsOpen} onClose={() => setNotificationsOpen(false)} title="Notifications">
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4"><p className="text-[10px] font-medium text-slate-400">Latest review and Smart Stand activity</p><span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-lg">All read</span></div>
          <div className="space-y-2.5">{(workspace?.notifications || []).length ? workspace.notifications.map((item) => { const Icon = item.type === "risk" ? AlertTriangle : item.type === "review" ? Star : item.type === "rating" ? TrendingUp : QrCode; const style = item.type === "risk" ? "bg-rose-50 text-rose-500" : item.type === "review" ? "bg-amber-50 text-amber-500" : "bg-blue-50 text-blue-600"; return <div key={item.id} className="flex gap-3 border border-slate-100 rounded-2xl p-3.5 hover:bg-slate-50"><div className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${style}`}><Icon size={15} /></div><div className="flex-1 min-w-0"><div className="flex justify-between gap-2"><p className="text-[11px] font-extrabold text-slate-800">{item.title}</p><span className="text-[8px] font-bold text-slate-400 shrink-0">{timeAgo(item.createdAt)}</span></div><p className="text-[9px] text-slate-500 font-medium mt-1 leading-relaxed">{item.message}</p>{item.sourceTag && <span className="inline-block text-[8px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded mt-1.5">via {item.sourceTag}</span>}</div></div>; }) : <div className="py-12 text-center"><Bell size={26} className="mx-auto text-slate-200" /><p className="text-[10px] text-slate-400 font-medium mt-2">No notifications yet.</p></div>}</div>
          <Link href="/dashboard/reviews" onClick={() => setNotificationsOpen(false)} className="mt-4 w-full bg-slate-900 text-white rounded-xl py-3 text-[10px] font-extrabold flex items-center justify-center gap-1.5">Open Review Center <ChevronRight size={12} /></Link>
        </div>
      </Modal>

      {/* Support ticket form */}
      <Modal open={supportOpen} onClose={() => setSupportOpen(false)} title="BrandSync Support">
        {supportSuccess ? (
          <div className="p-6 sm:p-8 text-center"><div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-500 grid place-items-center mx-auto"><TicketCheck size={25} /></div><h3 className="text-lg font-extrabold text-slate-900 mt-4">Ticket created</h3><p className="text-xs text-slate-500 mt-2">Our support team has received your request.</p><div className="mt-5 bg-slate-50 border border-slate-200 rounded-2xl p-4"><p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Ticket number</p><p className="text-xl font-extrabold text-[#3956BC] mt-1">{supportSuccess.ticketNumber}</p><p className="text-[9px] text-slate-400 font-medium mt-1 capitalize">{supportSuccess.priority} priority · {supportSuccess.status}</p></div><button onClick={() => setSupportOpen(false)} className="mt-5 w-full bg-slate-900 text-white rounded-xl py-3 text-[10px] font-extrabold">Done</button></div>
        ) : (
          <form onSubmit={submitSupport} className="p-5 space-y-4"><div className="bg-blue-50 border border-blue-100 rounded-2xl p-3.5 flex gap-3"><Headphones size={17} className="text-blue-600 shrink-0" /><div><p className="text-[10px] font-extrabold text-blue-800">How can we help?</p><p className="text-[9px] font-medium text-blue-600 mt-0.5">Describe the issue clearly. Typical response time is under 24 hours.</p></div></div><label className="block"><span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">Subject</span><input required minLength={5} maxLength={180} value={supportForm.subject} onChange={(event) => setSupportForm((previous) => ({ ...previous, subject: event.target.value }))} placeholder="Briefly describe your issue" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20" /></label><div className="grid grid-cols-2 gap-3"><label><span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">Category</span><select value={supportForm.category} onChange={(event) => setSupportForm((previous) => ({ ...previous, category: event.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-[10px] font-bold">{["General","Technical","Billing","QR & NFC","AI Reviews","WhatsApp"].map((item) => <option key={item}>{item}</option>)}</select></label><label><span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">Priority</span><select value={supportForm.priority} onChange={(event) => setSupportForm((previous) => ({ ...previous, priority: event.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-[10px] font-bold">{["low","normal","high","urgent"].map((item) => <option key={item} value={item}>{item.charAt(0).toUpperCase()+item.slice(1)}</option>)}</select></label></div><label className="block"><span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">Details</span><textarea required minLength={15} maxLength={4000} rows={5} value={supportForm.message} onChange={(event) => setSupportForm((previous) => ({ ...previous, message: event.target.value }))} placeholder="What happened, what did you expect, and where did it occur?" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-xs leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20" /><span className="text-[8px] text-slate-400 font-medium block text-right mt-1">{supportForm.message.length}/4000</span></label><button type="submit" disabled={supportSubmitting} className="w-full bg-[#3956BC] text-white rounded-xl py-3.5 text-[10px] font-extrabold flex items-center justify-center gap-2 disabled:opacity-60">{supportSubmitting ? <RefreshCw size={13} className="animate-spin" /> : <Send size={13} />}{supportSubmitting ? "Creating ticket…" : "Create support ticket"}</button>{(workspace?.recentTickets || []).length > 0 && <div className="pt-4 border-t border-slate-100"><p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Recent tickets</p>{workspace.recentTickets.map((ticket) => <div key={ticket.id} className="flex justify-between gap-2 py-2 border-b border-slate-50 last:border-0"><div className="min-w-0"><p className="text-[10px] font-bold text-slate-700 truncate">{ticket.subject}</p><p className="text-[8px] text-slate-400 mt-0.5">BS-{String(ticket.id).padStart(5,"0")} · {timeAgo(ticket.createdAt)}</p></div><span className="text-[8px] font-bold bg-amber-50 text-amber-600 px-2 py-1 rounded-lg h-fit capitalize">{ticket.status}</span></div>)}</div>}</form>
        )}
      </Modal>

      {/* BrandSync tutorial video */}
      <Modal open={videoOpen} onClose={() => setVideoOpen(false)} title="How to use BrandSync" width="max-w-3xl">
        <div className="p-3 sm:p-5"><div className="aspect-video w-full bg-slate-950 rounded-2xl overflow-hidden"><iframe src={workspace?.tutorial?.videoUrl} title="BrandSync tutorial" className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div><div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">{[[QrCode,"Place QR"],[KeyRound,"Add keywords"],[Bot,"Run AI replies"],[ShieldCheck,"Resolve feedback"]].map(([Icon,label],index) => <div key={label} className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center"><div className="w-6 h-6 bg-white border border-slate-200 rounded-lg grid place-items-center mx-auto text-[#3956BC]"><Icon size={12} /></div><p className="text-[9px] font-bold text-slate-600 mt-1.5">{index+1}. {label}</p></div>)}</div></div>
      </Modal>
    </div>
  );
}
