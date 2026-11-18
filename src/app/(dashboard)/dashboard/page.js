"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import Ads from "@/app/(dashboard)/components/Ads";
import ReputationAutopilotSection, {
  normalizeLiveGoogleReview,
  safeArray,
} from "@/app/(dashboard)/components/ReputationAutopilot";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, ComposedChart, Line,
} from "recharts";
import {
  ShieldAlert, Target, Search, Phone, MapPin, ArrowRight, AlertTriangle,
  ArrowUp, Globe, Star, ShieldCheck, QrCode, Activity, ExternalLink,
  Smartphone, Megaphone, Users, RefreshCw, Sparkles, TrendingUp, ChevronRight,
  KeyRound, Bot, CheckCircle2, Eye, Loader2, Clock3, AlertCircle, Settings,
  Bell, Headphones, X, Plus, Trash2, Save, Play, Camera, Share2, Globe2,
  Copy, Check, MessageSquareReply, TicketCheck, CalendarDays, Send, Video,
  Gauge, Lightbulb, Smile, Frown, BrainCircuit, Building2, ArrowUpRight
} from "lucide-react";

import { motion } from 'framer-motion'

function MiniMetric({
  label,
  value,
  color,
}) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5">
      <div className="flex items-center gap-1.5">
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{
            backgroundColor: color,
          }}
        />

        <span className="truncate text-[8px] font-bold uppercase tracking-wider text-slate-400">
          {label}
        </span>
      </div>

      <p className="mt-1 truncate text-lg font-black tracking-tight text-slate-900">
        {value}
      </p>
    </div>
  );
}
function HealthSignal({
  label,
  value,
  good,
  icon,
}) {
  return (
    <div
      className={`rounded-2xl border p-3 ${good
        ? "border-emerald-100 bg-emerald-50/50"
        : "border-amber-100 bg-amber-50/50"
        }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={
            good
              ? "text-emerald-600"
              : "text-amber-600"
          }
        >
          {icon}
        </span>

        <span
          className={`h-1.5 w-1.5 rounded-full ${good
            ? "bg-emerald-500"
            : "bg-amber-500"
            }`}
        />
      </div>

      <p className="mt-3 text-lg font-black tracking-tight text-slate-900">
        {value}
      </p>

      <p className="mt-0.5 text-[8px] font-bold text-slate-400">
        {label}
      </p>
    </div>
  );
}
function formatCompactLocal(value) {
  const number =
    Number(value ?? 0) || 0;

  if (number < 1000) {
    return String(number);
  }

  if (number < 100000) {
    return `${Number(
      (number / 1000).toFixed(1)
    )}k`;
  }

  if (number < 10000000) {
    return `${Number(
      (number / 100000).toFixed(2)
    )}L`;
  }

  return `${Number(
    (number / 10000000).toFixed(2)
  )}Cr`;
}

function PerformanceTooltip({
  active,
  payload,
  brandColor,
}) {
  if (!active || !payload?.length) {
    return null;
  }

  const data =
    payload[0]?.payload;

  return (
    <div className="min-w-[170px] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
      <p className="mb-3 text-[10px] font-extrabold text-slate-900">
        {data?.date
          ? new Date(
            `${data.date}T00:00:00`
          ).toLocaleDateString(
            "en-IN",
            {
              weekday: "short",
              day: "numeric",
              month: "short",
              year: "numeric",
            }
          )
          : ""}
      </p>

      <div className="space-y-2">
        <TooltipRow
          label="Scans"
          value={data?.scans ?? 0}
          color="#94A3B8"
        />

        <TooltipRow
          label="Reviews"
          value={data?.reviews ?? 0}
          color={brandColor}
        />

        <TooltipRow
          label="Ratings"
          value={data?.ratings ?? 0}
          color="#8B5CF6"
        />
      </div>
    </div>
  );
}
function TooltipRow({
  label,
  value,
  color,
}) {
  return (
    <div className="flex items-center justify-between gap-5">
      <div className="flex items-center gap-2">
        <span
          className="h-2 w-2 rounded-full"
          style={{
            backgroundColor: color,
          }}
        />

        <span className="text-[9px] font-medium text-slate-500">
          {label}
        </span>
      </div>

      <span className="text-[10px] font-extrabold text-slate-900">
        {value}
      </span>
    </div>
  );
}

function ChartLegend({
  label,
  color,
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span
        className="h-2 w-2 rounded-full"
        style={{
          backgroundColor: color,
        }}
      />

      <span className="text-[9px] font-semibold text-slate-500">
        {label}
      </span>
    </div>
  );
}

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

function StatItem({
  title,
  value,
  sub,
  icon,
  color,
  loading,
}) {
  return (
    <div className="group relative min-w-0 border-b  border-slate-200/70 bg-white px-3 py-3 transition-all duration-200 hover:bg-slate-50/70 sm:px-4 sm:py-3.5">
      {/* Top row */}
      <div className="flex min-w-0 items-center gap-2">
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg"
          style={{
            color,
            backgroundColor: `${color}10`,
          }}
        >
          {icon}
        </span>

        <span className="min-w-0 truncate text-[9px] font-bold text-slate-400 sm:text-[10px]">
          {title}
        </span>
      </div>

      {/* Value */}
      <div className="mt-1.5 flex min-w-0 items-end justify-between gap-2">
        {loading ? (
          <>
            <div className="h-6 w-14 animate-pulse rounded-md bg-slate-100 sm:h-7 sm:w-16" />

            <div className="h-2.5 w-10 animate-pulse rounded bg-slate-100" />
          </>
        ) : (
          <>
            <span className="min-w-0 truncate text-[22px] font-black leading-none tracking-[-0.04em] text-slate-950 sm:text-[28px]">
              {value}
            </span>

            {sub && (
              <span className="max-w-[72px] shrink-0 truncate pb-0.5 text-right text-[8px] font-medium leading-tight text-slate-400 sm:max-w-[100px] sm:text-[9px]">
                {sub}
              </span>
            )}
          </>
        )}
      </div>

      {/* Accent */}
      {!loading && (
        <span
          className="absolute bottom-0 left-0 h-[2px] w-7 rounded-r-full transition-all duration-300 group-hover:w-12"
          style={{
            backgroundColor: color,
          }}
        />
      )}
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
        className={`relative rounded-2xl p-4 sm:p-5 border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all animate-in fade-in duration-500 ${isAlert
          ? "bg-rose-50/80 border-rose-200/80 text-rose-900"
          : "bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-white border-blue-200/80 text-slate-900"
          }`}
      >
        <div className="flex items-start sm:items-center gap-3 pr-6 sm:pr-0 min-w-0">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${isAlert ? "bg-rose-500 text-white" : "bg-[#4285F4] text-white"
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
                className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md shrink-0 ${isAlert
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



export default function DashboardPage() {
  const [activityModalOpen, setActivityModalOpen] = useState(false);
  const [greeting, setGreeting] = useState("Welcome");
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState(null);
  const [workspace, setWorkspace] = useState(null);
  const [error, setError] = useState(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [keywordInput, setKeywordInput] = useState("");
  const [editingKeyword, setEditingKeyword] = useState(null);
  const [editingValue, setEditingValue] = useState("");
  const [keywordSaving, setKeywordSaving] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);
  const [supportSubmitting, setSupportSubmitting] = useState(false);
  const [supportSuccess, setSupportSuccess] = useState(null);
  const [supportForm, setSupportForm] = useState({ subject: "", category: "General", priority: "normal", message: "" });
  const [chartRange, setChartRange] = useState(14);
  const [showKeywords, setShowKeywords] = useState(false);
  const [limitModalOpen, setLimitModalOpen] = useState(false);
  const [aiGeneratedKeywords, setAiGeneratedKeywords] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const [insights, setInsights] = useState({ marketData: null, keywordRanks: [] });
  const [googleReviews, setGoogleReviews] = useState([]);
  const [googleReviewsLoading, setGoogleReviewsLoading] = useState(false);
  const [autopilotToast, setAutopilotToast] = useState(null);

  const showAutopilotToast = useCallback((message) => {
    setAutopilotToast(message);
    window.setTimeout(() => {
      setAutopilotToast(null);
    }, 2800);
  }, []);

  const loadGoogleReviews = useCallback(async () => {
    try {
      setGoogleReviewsLoading(true);
      const res = await fetch("/api/google/business", {
        method: "GET",
        cache: "no-store",
      });
      if (res.ok) {
        const json = await res.json().catch(() => ({}));
        const normalized = safeArray(json?.reviews)
          .map(normalizeLiveGoogleReview)
          .filter(Boolean);
        setGoogleReviews(normalized);
      }
    } catch (err) {
      console.warn("Failed to load Google reviews for Overview:", err);
    } finally {
      setGoogleReviewsLoading(false);
    }
  }, []);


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
    loadAnnouncements();
    loadGoogleReviews();
  }, [loadGoogleReviews]);



  const normalizeKeyword = (value) =>
    String(value || "")
      .replace(/["{}\[\]\\/]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const getKeywordKey = (value) =>
    normalizeKeyword(value).toLowerCase();


  // ============================================================
  // ADD ACTIVE KEYWORD
  // ============================================================

  const addKeyword = async (value) => {
    const keyword =
      normalizeKeyword(value);

    if (!keyword) {
      return;
    }

    if (
      (workspace?.keywords?.length || 0) >=
      10
    ) {
      setLimitModalOpen(true);
      return;
    }

    const duplicate =
      (workspace?.keywords || [])
        .some(
          (item) =>
            getKeywordKey(item) ===
            getKeywordKey(keyword)
        );

    if (duplicate) {
      toast.error(
        "This keyword is already active."
      );
      return;
    }

    try {
      const response =
        await fetch(
          "/api/dashboard/keywords",
          {
            method: "POST",
            credentials:
              "same-origin",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              keyword,
            }),
          }
        );

      const data =
        await apiJson(response);

      setWorkspace(
        (previous) => ({
          ...previous,

          keywords:
            Array.isArray(
              data?.keywords
            )
              ? data.keywords
              : previous.keywords || [],

          keywordSuggestions:
            (
              previous.keywordSuggestions ||
              []
            ).filter(
              (item) =>
                getKeywordKey(item) !==
                getKeywordKey(keyword)
            ),
        })
      );

      setKeywordInput("");

      setShowKeywords(true);
    } catch (error) {
      toast.error(
        error?.message ||
        "Unable to add keyword."
      );
    }
  };


  // ============================================================
  // REMOVE
  // ============================================================

  const removeKeyword = async (
    keyword
  ) => {
    try {
      const response =
        await fetch(
          "/api/dashboard/keywords",
          {
            method: "DELETE",
            credentials:
              "same-origin",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              keyword,
            }),
          }
        );

      const data =
        await apiJson(response);

      setWorkspace(
        (previous) => ({
          ...previous,

          keywords:
            Array.isArray(
              data?.keywords
            )
              ? data.keywords
              : [],
        })
      );
    } catch (error) {
      toast.error(
        error?.message ||
        "Unable to remove keyword."
      );
    }
  };


  // ============================================================
  // EDIT
  // ============================================================

  const startEditKeyword = (
    keyword
  ) => {
    setEditingKeyword(keyword);
    setEditingValue(keyword);
  };


  const cancelEditKeyword = () => {
    setEditingKeyword(null);
    setEditingValue("");
  };


  const saveEditedKeyword = async () => {
    const oldKeyword =
      normalizeKeyword(
        editingKeyword
      );

    const newKeyword =
      normalizeKeyword(
        editingValue
      );

    if (!newKeyword) {
      toast.error(
        "Keyword cannot be empty."
      );
      return;
    }

    if (
      getKeywordKey(oldKeyword) ===
      getKeywordKey(newKeyword)
    ) {
      cancelEditKeyword();
      return;
    }

    try {
      const response =
        await fetch(
          "/api/dashboard/keywords",
          {
            method: "PATCH",
            credentials:
              "same-origin",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              oldKeyword,
              newKeyword,
            }),
          }
        );

      const data =
        await apiJson(response);

      setWorkspace(
        (previous) => ({
          ...previous,

          keywords:
            Array.isArray(
              data?.keywords
            )
              ? data.keywords
              : [],
        })
      );

      setEditingKeyword(null);
      setEditingValue("");
    } catch (error) {
      toast.error(
        error?.message ||
        "Unable to edit keyword."
      );
    }
  };


  const generateAIKeywords = async () => {
    if (isGenerating) {
      return;
    }

    try {
      setIsGenerating(true);

      console.log(
        "Starting AI keyword generation..."
      );

      const response = await fetch(
        "/api/dashboard/keywords/generate",
        {
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          cache: "no-store",
        }
      );

      const data = await response.json();

      console.log(
        "AI keyword API response:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data?.error ||
          "Unable to generate AI keywords."
        );
      }

      const generated =
        Array.isArray(data?.keywords)
          ? data.keywords
            .map((item) =>
              normalizeKeyword(item)
            )
            .filter(Boolean)
          : [];

      console.log(
        "AI GENERATED KEYWORDS:",
        generated
      );

      setAiGeneratedKeywords(
        generated
      );

      if (data?.business) {
        setWorkspace((previous) => ({
          ...previous,
          business: {
            ...(previous?.business || {}),
            ...data.business,
          },
        }));
      }
    } catch (error) {
      console.error(
        "AI KEYWORD GENERATION ERROR:",
        error
      );

      toast.error(
        error?.message ||
        "Unable to generate AI keywords."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (!workspace) {
      return;
    }

    if (aiGeneratedKeywords.length > 0) {
      return;
    }

    generateAIKeywords();
  }, [
    workspace,
    aiGeneratedKeywords.length,
  ]);

  const markNotificationsRead = async () => {
    setWorkspace((previous) => ({ ...previous, unreadCount: 0, notifications: previous.notifications.map((item) => ({ ...item, unread: false })) }));
    try {
      await fetch("/api/dashboard/workspace", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "mark-notifications-read" }),
      });
    } catch { }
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
  const businessName = business?.businessName || "Sync";
  const planName = (business?.plan || "smart").toString();
  const chartData =
    metrics?.chartData || [];

  const advancedPerformance = (
    metrics?.chartData || []
  ).slice(-chartRange);


  const startDate = business?.currentPeriodStart ? new Date(business.currentPeriodStart) : null;
  const endDate = business?.currentPeriodEnd ? new Date(business.currentPeriodEnd) : null;
  const daysRemaining = endDate ? Math.ceil((endDate.getTime() - Date.now()) / 86400000) : null;
  const formatDate = (d) => (d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "");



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
  const keywordCount =
    workspace?.keywords?.length || 0;

  const keywordStatus =
    keywordCount === 0
      ? {
        label: "Add keywords",
        description:
          "Add at least one keyword to start your local SEO setup.",
        cardBorder: "border-rose-200",
        cardBg: "bg-white",
        badgeBg: "bg-rose-50",
        badgeBorder: "border-rose-200",
        badgeText: "text-rose-600",
        dot: "bg-rose-500",
        iconBg: "bg-rose-50",
        iconText: "text-rose-600",
        helperBg: "bg-rose-50/60",
        helperBorder: "border-rose-200",
        helperText: "text-rose-700",
        addBorder:
          "border-rose-200 focus-within:border-rose-300",
      }
      : keywordCount < 3
        ? {
          label: "Needs more keywords",
          description:
            `Add ${3 - keywordCount} more ${3 - keywordCount === 1
              ? "keyword"
              : "keywords"
            } to strengthen your local SEO setup.`,
          cardBorder: "border-amber-200",
          cardBg: "bg-white",
          badgeBg: "bg-amber-50",
          badgeBorder: "border-amber-200",
          badgeText: "text-amber-700",
          dot: "bg-amber-500",
          iconBg: "bg-amber-50",
          iconText: "text-amber-600",
          helperBg: "bg-amber-50/60",
          helperBorder: "border-amber-200",
          helperText: "text-amber-700",
          addBorder:
            "border-amber-200 focus-within:border-amber-300",
        }
        : {
          label: "SEO ready",
          description:
            "Your local SEO keyword setup is in good shape.",
          cardBorder: "border-emerald-200",
          cardBg: "bg-white",
          badgeBg: "bg-emerald-50",
          badgeBorder: "border-emerald-200",
          badgeText: "text-emerald-700",
          dot: "bg-emerald-500",
          iconBg: "bg-emerald-50",
          iconText: "text-emerald-600",
          helperBg: "bg-emerald-50/60",
          helperBorder: "border-emerald-200",
          helperText: "text-emerald-700",
          addBorder:
            "border-slate-200 focus-within:border-blue-300",
        };

  const cleanActiveKeywords = (
    workspace?.keywords || []
  )
    .map((keyword) =>
      normalizeKeyword(keyword)
    )
    .filter(Boolean);

  const hasSeoKeywords = cleanActiveKeywords.length > 0;






  return (
    <>
      {autopilotToast && (
        <div className="fixed left-1/2 top-5 z-[110] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl">
          <CheckCircle2 size={14} className="text-emerald-400" />
          {autopilotToast}
        </div>
      )}
      <div className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 bg-[#f8fafc] min-h-screen text-slate-700">

        <AnnouncementsBanner announcements={announcements} />

        <Ads />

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
                    <span className={`px-3 py-1 text-[9px] font-bold rounded-lg border shadow-sm ${daysRemaining <= 5 ? "bg-red-50 text-red-600 border-red-200 animate-pulse" : "bg-white text-sky-600 border-slate-200"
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
                  onClick={() => {
                    fetchRealData();
                    loadGoogleReviews();
                  }}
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

        {/* ───────────── REPUTATION AUTOPILOT (CONDITION A: KEYWORDS AVAILABLE) ───────────── */}
        {hasSeoKeywords && (
          <ReputationAutopilotSection
            reviews={googleReviews}
            onToast={showAutopilotToast}
            businessName={businessName}
            loading={googleReviewsLoading}
          />
        )}

        {/* ───────────── SEO KEYWORD MANAGER ───────────── */}
        <div
          className={`relative overflow-hidden rounded-2xl border ${keywordStatus.cardBorder} ${keywordStatus.cardBg} p-5 shadow-sm transition-all duration-300 sm:rounded-3xl sm:p-6`}
        >
          {/* =====================================================
            HEADER
        ====================================================== */}
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${keywordStatus.iconBg} ${keywordStatus.iconText} shadow-sm`}
              >
                <KeyRound size={18} />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-extrabold tracking-tight text-slate-900">
                    Local SEO keywords
                  </h2>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border ${keywordStatus.badgeBorder} ${keywordStatus.badgeBg} px-2.5 py-1 text-[8px] font-extrabold ${keywordStatus.badgeText}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${keywordStatus.dot}`}
                    />
                    {keywordStatus.label}
                  </span>
                </div>

                <p className="mt-1 max-w-xl text-[10px] font-medium leading-relaxed text-slate-500">
                  Add search phrases your customers use to find your business locally.
                </p>
              </div>
            </div>

            {/* =====================================================
              COUNTER + SAVE
          ====================================================== */}
            <div className="flex shrink-0 items-center gap-2">
              <div
                className={`inline-flex h-10 items-center gap-2 rounded-xl border ${keywordStatus.badgeBorder} ${keywordStatus.badgeBg} px-3`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${keywordStatus.dot}`}
                />
                <span
                  className={`text-[10px] font-extrabold ${keywordStatus.badgeText}`}
                >
                  {keywordCount}/10
                </span>
              </div>
            </div>
          </div>



          {/* =====================================================
            ADD KEYWORD
        ====================================================== */}
          <div className="relative z-10 mt-4">
            <div
              className={`flex gap-2 rounded-2xl border p-2 transition-all ${keywordCount === 0
                ? "border-rose-200 bg-rose-50/40"
                : keywordCount < 3
                  ? "border-amber-200 bg-amber-50/40"
                  : "border-slate-200 bg-slate-50/60"
                }`}
            >
              <div className="relative min-w-0 flex-1">
                <KeyRound
                  size={14}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={keywordInput}
                  onChange={(event) => setKeywordInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addKeyword(keywordInput);
                    }
                  }}
                  placeholder={
                    keywordCount === 0
                      ? "Add your first keyword..."
                      : keywordCount < 3
                        ? "Add another local keyword..."
                        : keywordCount >= 10
                          ? "Keyword limit reached"
                          : "Add another keyword..."
                  }
                  disabled={keywordCount >= 10}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-xs font-semibold text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-blue-300 focus:ring-2 focus:ring-[#3956BC]/20 disabled:cursor-not-allowed disabled:bg-slate-100"
                />
              </div>

              <button
                type="button"
                onClick={() => addKeyword(keywordInput)}
                disabled={!keywordInput.trim() || keywordCount >= 10}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#3956BC] text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-[#3049a5] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Add keyword"
              >
                <Plus size={18} />
              </button>
            </div>

            <p className="mt-2 px-1 text-[9px] font-medium text-slate-400">
              Use a combination of your business type and location, such as:
              <span className="ml-1 font-semibold text-slate-500 capitalize">
                {/* --- FIXED: Prioritizing Subcategory for SEO example --- */}
                Best{" "}
                {business?.subcategoryNames?.length > 0
                  ? `${business.subcategoryNames[0].toLowerCase()} in ${business?.city || "your city"}`
                  : business?.categoryName
                    ? `${business.categoryName.toLowerCase()} in ${business?.city || "your city"}`
                    : business?.category // Fallback just in case
                      ? `${business.category.toLowerCase()} in ${business?.city || "your city"}`
                      : "your service in your city"}
              </span>
            </p>
          </div>

          {/* =====================================================
            ACTIVE KEYWORDS
        ====================================================== */}
          <div className="relative z-10 mt-5">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-emerald-500" />
                <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                  Your active keywords
                </p>
              </div>
              <span className={`text-[9px] font-bold ${keywordStatus.badgeText}`}>
                {keywordCount} of 10
              </span>
            </div>

            {cleanActiveKeywords.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-5 text-center">
                <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-300 shadow-sm">
                  <KeyRound size={16} />
                </div>
                <p className="mt-2 text-[10px] font-bold text-slate-500">
                  No keywords added yet
                </p>
                <p className="mt-1 text-[9px] font-medium leading-relaxed text-slate-400">
                  Add a keyword above or choose one of the suggestions below.
                </p>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 ${cleanActiveKeywords.length > 6 ? "max-h-[190px]" : ""
                  }`}
              >
                {cleanActiveKeywords.map((keyword) => {
                  const isEditing =
                    editingKeyword &&
                    getKeywordKey(editingKeyword) === getKeywordKey(keyword);

                  if (isEditing) {
                    return (
                      <div
                        key={keyword}
                        className="flex min-w-0 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/60 p-2"
                      >
                        <input
                          autoFocus
                          value={editingValue}
                          onChange={(event) => setEditingValue(event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === "Enter") {
                              event.preventDefault();
                              saveEditedKeyword();
                            }
                            if (event.key === "Escape") {
                              cancelEditKeyword();
                            }
                          }}
                          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-800 outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-500/20"
                        />
                        <button
                          type="button"
                          onClick={saveEditedKeyword}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white transition-all hover:bg-emerald-600 active:scale-95"
                          title="Save keyword"
                        >
                          <Check size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={cancelEditKeyword}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 transition-all hover:bg-slate-100 active:scale-95"
                          title="Cancel editing"
                        >
                          <X size={13} />
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={keyword}
                      className="group flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
                    >
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        <KeyRound size={12} />
                      </div>
                      <span className="min-w-0 flex-1 break-words text-[10px] font-bold leading-relaxed text-slate-700">
                        {keyword}
                      </span>
                      <button
                        type="button"
                        onClick={() => startEditKeyword(keyword)}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-all hover:bg-blue-50 hover:text-blue-600 active:scale-95"
                        title="Edit keyword"
                      >
                        <Settings size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeKeyword(keyword)}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-all hover:bg-rose-50 hover:text-rose-500 active:scale-95"
                        title="Delete keyword"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* =====================================================
            AI SUGGESTIONS
        ====================================================== */}
          {isGenerating && (
            <div className="relative z-10 mt-6 border-t border-slate-200/70 pt-5">
              <div className="flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50/50 px-3 py-3">
                <Loader2
                  size={14}
                  className="animate-spin text-violet-500"
                />

                <p className="text-[10px] font-semibold text-violet-700">
                  Generating keywords for{" "}
                  {workspace?.business?.subcategoryNames?.[0] ||
                    "your services"}
                  {workspace?.business?.city
                    ? ` in ${workspace.business.city}`
                    : ""}
                  ...
                </p>
              </div>
            </div>
          )}
          {aiGeneratedKeywords.length > 0 && (
            <div className="relative z-10 mt-6 border-t border-slate-200/70 pt-5">
              <div className="mb-3">
                <div className="flex items-center gap-1.5">
                  <Sparkles
                    size={14}
                    className="text-violet-500"
                  />

                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500">
                    AI suggestions
                  </p>
                </div>

                <p className="mt-1 text-[9px] font-medium leading-relaxed text-slate-400">
                  AI-generated keywords based on your
                  actual subcategories and local area.
                  Tap a suggestion to add it instantly.
                </p>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0">
                {aiGeneratedKeywords
                  .filter((suggestion, index, array) => {
                    const key =
                      getKeywordKey(suggestion);

                    return (
                      array.findIndex(
                        (item) =>
                          getKeywordKey(item) === key
                      ) === index
                    );
                  })
                  .filter((suggestion) => {
                    return !(
                      workspace?.keywords || []
                    ).some(
                      (activeKeyword) =>
                        getKeywordKey(
                          activeKeyword
                        ) ===
                        getKeywordKey(
                          suggestion
                        )
                    );
                  })
                  .map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() =>
                        addKeyword(suggestion)
                      }
                      disabled={
                        keywordCount >= 10
                      }
                      className="group inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[10px] font-bold text-slate-600 shadow-sm transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus
                        size={12}
                        className="text-[#3956BC] transition-transform group-hover:rotate-90"
                      />

                      {suggestion}
                    </button>
                  ))}
              </div>
            </div>
          )}
          {/* =====================================================
            LIMIT MESSAGE
        ====================================================== */}
          {keywordCount >= 10 && (
            <div className="relative z-10 mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5">
              <CheckCircle2 size={14} className="shrink-0 text-emerald-600" />
              <p className="text-[10px] font-semibold text-emerald-700">
                You have reached the maximum of 10 active keywords.
              </p>
            </div>
          )}
        </div>

        {/* ───────────── REPUTATION AUTOPILOT (CONDITION B: NO KEYWORDS AVAILABLE) ───────────── */}
        {!hasSeoKeywords && (
          <ReputationAutopilotSection
            reviews={googleReviews}
            onToast={showAutopilotToast}
            businessName={businessName}
            loading={googleReviewsLoading}
          />
        )}

        {/* ───────────── CORE METRICS — COMPACT MATRIX ───────────── */}
        <div className="mb-6 p-5 overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] border border-slate-200/70 bg-white shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            <StatItem
              loading={loading}
              title="Total scans"
              value={stats?.display?.totalScans ?? "0"}
              sub="QR & NFC"
              icon={<QrCode size={14} />}
              color="#8B5CF6"
            />

            <StatItem
              loading={loading}
              title="Reviews"
              value={stats?.display?.totalReviews ?? "0"}
              sub={`Avg ${stats?.avgRating ?? "0.0"}★`}
              icon={<Star size={14} />}
              color="#F59E0B"
            />

            <StatItem
              loading={loading}
              title="Conversion"
              value={`${stats?.conversionRate ?? 0}%`}
              sub="Scan → review"
              icon={<TrendingUp size={14} />}
              color="#3B82F6"
            />

            <StatItem
              loading={loading}
              title="Shielded"
              value={stats?.display?.shieldedCount ?? "0"}
              sub={`${stats?.unresolvedCount ?? 0} open`}
              icon={<ShieldCheck size={14} />}
              color="#EF4444"
            />

            <StatItem
              loading={loading}
              title="AI replies"
              value={stats?.display?.repliedCount ?? "0"}
              sub={`${stats?.pendingReplies ?? 0} pending`}
              icon={<Bot size={14} />}
              color="#6366F1"
            />
          </div>
        </div>


        {/* ───────────── CHARTS + ACTIVITY ───────────── */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">

          {/* =====================================================
    ADVANCED PERFORMANCE GRAPH
===================================================== */}
          <div className="lg:col-span-2 overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm">

            {/* Header */}
            <div className="border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex flex-col gap-4">

                {/* Title */}
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#3956BC]">
                        <TrendingUp size={15} />
                      </div>

                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
                          Performance intelligence
                        </h2>

                        <p className="mt-0.5 truncate text-[9px] font-medium text-slate-400 sm:text-[10px]">
                          Your real daily customer activity
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Range selector */}
                  <div className="flex shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-1">
                    {[7, 14, 30].map((days) => (
                      <button
                        key={days}
                        type="button"
                        onClick={() =>
                          setChartRange(days)
                        }
                        className={`min-w-[38px] rounded-lg px-2 py-1.5 text-[9px] font-extrabold transition-all active:scale-[0.98] sm:min-w-[42px] ${chartRange === days
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-400 hover:text-slate-600"
                          }`}
                      >
                        {days}D
                      </button>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-3 sm:gap-3">

                  {/* Scans */}
                  <MiniMetric
                    label="Scans"
                    value={formatCompactLocal(
                      advancedPerformance.reduce(
                        (sum, item) =>
                          sum + Number(item.scans || 0),
                        0
                      )
                    )}
                    color="#94A3B8"
                  />

                  {/* Reviews */}
                  <MiniMetric
                    label="Reviews"
                    value={formatCompactLocal(
                      advancedPerformance.reduce(
                        (sum, item) =>
                          sum + Number(item.reviews || 0),
                        0
                      )
                    )}
                    color={brandColor}
                  />

                  {/* Ratings */}
                  <MiniMetric
                    label="Ratings"
                    value={formatCompactLocal(
                      advancedPerformance.reduce(
                        (sum, item) =>
                          sum + Number(item.ratings || 0),
                        0
                      )
                    )}
                    color="#8B5CF6"
                  />
                </div>

                {/* Legend */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <ChartLegend
                    label="Scans"
                    color="#94A3B8"
                  />

                  <ChartLegend
                    label="Reviews"
                    color={brandColor}
                  />

                  <ChartLegend
                    label="Ratings"
                    color="#8B5CF6"
                  />
                </div>
              </div>
            </div>

            {/* Graph */}
            <div className="px-2 py-4 sm:px-5 sm:py-5">
              {loading ? (
                <div className="flex h-[260px] items-center justify-center sm:h-[340px]">
                  <div className="text-center">
                    <RefreshCw
                      size={24}
                      className="mx-auto animate-spin text-slate-300"
                    />

                    <p className="mt-3 text-[10px] font-semibold text-slate-400">
                      Loading performance...
                    </p>
                  </div>
                </div>
              ) : advancedPerformance.length > 0 ? (
                <div className="h-[260px] w-full sm:h-[340px]">
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <ComposedChart
                      data={advancedPerformance}
                      margin={{
                        top: 8,
                        right: 4,
                        left: -20,
                        bottom: 0,
                      }}
                    >
                      <defs>
                        <linearGradient
                          id="reviewGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor={brandColor}
                            stopOpacity={0.9}
                          />

                          <stop
                            offset="100%"
                            stopColor={brandColor}
                            stopOpacity={0.18}
                          />
                        </linearGradient>

                        <linearGradient
                          id="scanArea"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#94A3B8"
                            stopOpacity={0.18}
                          />

                          <stop
                            offset="100%"
                            stopColor="#94A3B8"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>

                      <CartesianGrid
                        stroke="#F1F5F9"
                        strokeDasharray="3 3"
                        vertical={false}
                      />

                      <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tickMargin={8}
                        interval={
                          chartRange === 30
                            ? 4
                            : chartRange === 14
                              ? 1
                              : 0
                        }
                        tick={{
                          fill: "#94A3B8",
                          fontSize: 9,
                          fontWeight: 600,
                        }}
                        tickFormatter={(value) =>
                          new Date(
                            `${value}T00:00:00`
                          ).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                            }
                          )
                        }
                      />

                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        width={32}
                        allowDecimals={false}
                        tick={{
                          fill: "#94A3B8",
                          fontSize: 9,
                          fontWeight: 600,
                        }}
                      />

                      <Tooltip
                        content={
                          <PerformanceTooltip
                            brandColor={brandColor}
                          />
                        }
                        cursor={{
                          fill: "#F8FAFC",
                        }}
                      />

                      {/* Soft scan area */}
                      <Area
                        type="monotone"
                        dataKey="scans"
                        stroke="#94A3B8"
                        strokeWidth={1.5}
                        fill="url(#scanArea)"
                        fillOpacity={1}
                        dot={false}
                        activeDot={{
                          r: 4,
                        }}
                      />

                      {/* Review bars */}
                      <Bar
                        dataKey="reviews"
                        name="Reviews"
                        fill="url(#reviewGradient)"
                        radius={[5, 5, 0, 0]}
                        maxBarSize={
                          chartRange === 30
                            ? 12
                            : 20
                        }
                      />

                      {/* Ratings line */}
                      <Line
                        type="monotone"
                        dataKey="ratings"
                        stroke="#8B5CF6"
                        strokeWidth={2}
                        strokeDasharray="5 4"
                        dot={false}
                        activeDot={{
                          r: 4,
                          strokeWidth: 2,
                          stroke: "#fff",
                        }}
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="flex h-[260px] items-center justify-center sm:h-[340px]">
                  <div className="max-w-[280px] text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">
                      <TrendingUp size={19} />
                    </div>

                    <p className="mt-3 text-xs font-extrabold text-slate-700">
                      No activity yet
                    </p>

                    <p className="mt-1 text-[10px] font-medium leading-relaxed text-slate-400">
                      Your scans, reviews and ratings will appear here
                      as customers interact with your BrandSync experience.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 bg-slate-50/50 px-4 py-3 sm:px-5">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[9px] font-medium text-slate-400">
                  Data refreshes automatically
                </p>

                <p className="text-[9px] font-semibold text-slate-500">
                  {chartRange} day view
                </p>
              </div>
            </div>
          </div>
          {/* =====================================================
    LIVE ACTIVITY
===================================================== */}
          <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm">

            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Activity size={15} />

                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-sm font-extrabold tracking-tight text-slate-900">
                    Live activity
                  </h2>

                  <p className="mt-0.5 truncate text-[9px] font-medium text-slate-400">
                    Latest customer interactions
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  console.log("Opening activity modal");
                  setActivityModalOpen(true);
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl px-2.5 py-2 text-[9px] font-extrabold text-[#3956BC] transition-all hover:bg-blue-50 active:scale-[0.98]"
              >
                View all
                <ChevronRight size={13} />
              </button>
            </div>

            {/* Only 4 latest activities */}
            <div className="px-4 sm:px-5">
              {loading ? (
                <div className="flex items-center justify-center py-10">
                  <div className="text-center">
                    <RefreshCw
                      size={21}
                      className="mx-auto animate-spin text-slate-200"
                    />

                    <p className="mt-2 text-[10px] font-semibold text-slate-400">
                      Syncing activity...
                    </p>
                  </div>
                </div>
              ) : metrics?.recentActivity?.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {metrics.recentActivity
                    .slice(0, 4)
                    .map((signal) => {
                      const isReview = [
                        "REVIEW_SUBMIT",
                        "RATING",
                        "google_review",
                      ].includes(signal.actionType);

                      const isShield =
                        signal.actionType === "SHIELDED";

                      return (
                        <div
                          key={signal.id}
                          className="flex items-center gap-3 py-3"
                        >
                          {/* Icon */}
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${isShield
                              ? "border-rose-100 bg-rose-50 text-rose-500"
                              : isReview
                                ? "border-amber-100 bg-amber-50 text-amber-500"
                                : "border-blue-100 bg-blue-50 text-blue-500"
                              }`}
                          >
                            {isShield ? (
                              <ShieldCheck size={14} />
                            ) : isReview ? (
                              <Star
                                size={14}
                                className="fill-current"
                              />
                            ) : (
                              <Smartphone size={14} />
                            )}
                          </div>

                          {/* Activity */}
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[10px] font-bold text-slate-800">
                              {activityLabel(signal)}
                            </p>

                            <p className="mt-0.5 truncate text-[9px] font-medium text-slate-400">
                              {signal.customerName || "Anonymous"}

                              {signal.sourceTag && (
                                <span className="text-indigo-500">
                                  {" "}
                                  · via {signal.sourceTag}
                                </span>
                              )}
                            </p>
                          </div>

                          {/* Time */}
                          <span className="shrink-0 text-[8px] font-bold text-slate-400">
                            {timeAgo(signal.createdAt)}
                          </span>
                        </div>
                      );
                    })}
                </div>
              ) : (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-300">
                    <Activity size={18} />
                  </div>

                  <p className="mt-3 text-xs font-bold text-slate-600">
                    No activity yet
                  </p>

                  <p className="mt-1 text-[10px] font-medium text-slate-400">
                    Customer interactions will appear here.
                  </p>
                </div>
              )}
            </div>

            {/* Compact footer */}
            {!loading &&
              (metrics?.recentActivity?.length || 0) > 4 && (
                <div className="border-t border-slate-100 px-4 py-3 sm:px-5">
                  <button
                    type="button"
                    onClick={() => {
                      console.log("Opening activity modal from footer");
                      setActivityModalOpen(true);
                    }}
                    className="w-full text-center text-[9px] font-extrabold text-[#3956BC] transition-all hover:text-[#3049a5] active:scale-[0.98]"
                  >
                    View all {metrics.recentActivity.length} activities
                  </button>
                </div>
              )}
          </div>
        </div>


        {/* =====================================================
    DAILY GROWTH WORKSPACE — AI COMMAND CENTER
===================================================== */}
        <section className="relative">

          {/* Section heading */}
          <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
            <SectionTitle
              icon={
                <Sparkles
                  size={16}
                  className="text-emerald-500"
                />
              }
              title="Today's growth workspace"
            />

            <div className="hidden items-center gap-2 sm:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>

              <span className="text-[9px] font-bold text-slate-400">
                AI workspace active
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">

            {/* =================================================
        DAILY AI POST — HERO MODULE
    ================================================= */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="group relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)] lg:col-span-7"
            >

              {/* Animated ambient background */}
              <motion.div
                animate={{
                  x: [0, 30, 0],
                  y: [0, -20, 0],
                  scale: [1, 1.12, 1],
                }}
                transition={{
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
              />

              <motion.div
                animate={{
                  x: [0, -20, 0],
                  y: [0, 25, 0],
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 11,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl"
              />

              {/* Top preview */}
              <div className="relative min-h-[240px] overflow-hidden bg-[#071425] p-5 text-white sm:min-h-[270px] sm:p-7">

                {/* moving grid */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.035]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                {/* Header */}
                <div className="relative z-10 flex items-center justify-between gap-3">

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 backdrop-blur-md">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </span>

                    <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-slate-300">
                      AI generated today
                    </span>
                  </div>

                  <span className="text-[9px] font-semibold text-slate-500">
                    {workspace?.dailyPost?.date
                      ? new Date(
                        workspace.dailyPost.date
                      ).toLocaleDateString("en-IN", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })
                      : "Today"}
                  </span>
                </div>

                {/* Main content */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15,
                    duration: 0.45,
                  }}
                  className="relative z-10 mt-10 max-w-xl"
                >
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    Today's content
                  </p>

                  <h3 className="mt-2 text-2xl font-black leading-tight tracking-[-0.04em] text-white sm:text-3xl">
                    {workspace?.dailyPost?.theme ||
                      "Your brand should be seen today."}
                  </h3>

                  <p className="mt-3 max-w-lg text-[10px] font-medium leading-6 text-slate-400 sm:text-[11px]">
                    {workspace?.dailyPost?.caption ||
                      "Your AI-generated post is being prepared for today's audience."}
                  </p>
                </motion.div>

                {/* Floating AI indicator */}
                <motion.div
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-5 right-5 z-20 hidden rounded-2xl border border-white/10 bg-white/[0.07] px-3 py-2 backdrop-blur-md sm:block"
                >
                  <div className="flex items-center gap-2">
                    <Sparkles
                      size={12}
                      className="text-violet-300"
                    />

                    <span className="text-[8px] font-bold text-slate-300">
                      AI ready
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Content controls */}
              <div className="relative z-10 p-5 sm:p-6">

                {/* Caption preview */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[8px] font-extrabold uppercase tracking-wider text-slate-400">
                      Caption preview
                    </span>

                    <span className="text-[8px] font-semibold text-slate-300">
                      AI copy
                    </span>
                  </div>

                  <p className="line-clamp-4 whitespace-pre-line text-[10px] font-medium leading-6 text-slate-600 sm:text-[11px]">
                    {workspace?.dailyPost?.caption ||
                      "Your automatic daily caption is being prepared…"}
                  </p>
                </div>

                {/* SEO phrase */}
                {workspace?.dailyPost?.keyword && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-3 flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50/70 px-3 py-2.5"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
                      <KeyRound size={11} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[8px] font-bold uppercase tracking-wider text-blue-400">
                        Local SEO phrase
                      </p>

                      <p className="truncate text-[10px] font-extrabold text-blue-700">
                        {workspace.dailyPost.keyword}
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Actions */}
                <div className="mt-4 flex gap-2">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={copyDailyPost}
                    disabled={!workspace?.dailyPost}
                    className={`flex-1 rounded-xl px-4 py-3 text-[10px] font-extrabold ${copiedPost
                      ? "bg-emerald-500 text-white"
                      : "bg-slate-950 text-white hover:bg-slate-800"
                      }`}
                  >
                    <span className="flex items-center justify-center gap-1.5">
                      {copiedPost ? (
                        <Check size={13} />
                      ) : (
                        <Copy size={13} />
                      )}

                      {copiedPost
                        ? "Copied"
                        : "Copy today's post"}
                    </span>
                  </motion.button>

                  <Link
                    href="/dashboard/brandpost"
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-[10px] font-extrabold text-slate-600 transition-all hover:bg-slate-50"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* =================================================
        SIDE MODULES
    ================================================= */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">

              {/* =================================================
          AI TUTORIAL MODULE
      ================================================= */}
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="group relative overflow-hidden rounded-[2rem] border border-slate-800 bg-[#071425] p-5 text-white shadow-[0_12px_40px_rgba(15,23,42,0.12)] sm:p-6"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.12, 1],
                    opacity: [0.18, 0.28, 0.18],
                  }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl"
                />

                <div className="relative z-10 flex h-full flex-col">

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-400/10 px-2.5 py-1 text-[8px] font-bold text-blue-300">
                      <Video size={10} />
                      Quick start
                    </span>

                    <span className="text-[8px] font-bold text-slate-500">
                      {workspace?.tutorial?.duration ||
                        "4 min"}
                    </span>
                  </div>

                  <div className="mt-8">
                    <motion.div
                      animate={{
                        boxShadow: [
                          "0 0 0 0 rgba(80,162,255,0.0)",
                          "0 0 0 12px rgba(80,162,255,0.08)",
                          "0 0 0 0 rgba(80,162,255,0.0)",
                        ],
                      }}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                      }}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-950"
                    >
                      <Play
                        size={18}
                        fill="currentColor"
                      />
                    </motion.div>

                    <h3 className="mt-5 text-lg font-extrabold tracking-tight">
                      Learn BrandSync
                    </h3>

                    <p className="mt-2 text-[10px] font-medium leading-5 text-slate-400">
                      QR setup, AI replies, keyword strategy,
                      Reputation Shield and campaigns.
                    </p>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() =>
                      setVideoOpen(true)
                    }
                    className="mt-auto pt-6"
                  >
                    <span className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-[10px] font-extrabold transition-all group-hover:bg-white/[0.14]">
                      <Play size={12} />
                      Watch tutorial
                    </span>
                  </motion.button>
                </div>
              </motion.div>


            </div>
          </div>
        </section>

        {/* ───────────── REPUTATION + GROWTH HEALTH ───────────── */}
        <section>
          <SectionTitle
            icon={
              <ShieldCheck
                size={16}
                className="text-emerald-600"
              />
            }
            title="Reputation & growth health"
          />

          <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm">

            {/* =====================================================
        TOP — HEALTH OVERVIEW
    ====================================================== */}
            <div className="relative overflow-hidden border-b border-slate-100 p-5 sm:p-6">

              <div
                className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl ${(stats?.health ?? 0) >= 80
                  ? "bg-emerald-400/10"
                  : (stats?.health ?? 0) >= 60
                    ? "bg-amber-400/10"
                    : "bg-rose-400/10"
                  }`}
              />

              <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                {/* Health identity */}
                <div className="flex min-w-0 items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${(stats?.health ?? 0) >= 80
                      ? "bg-emerald-50 text-emerald-600"
                      : (stats?.health ?? 0) >= 60
                        ? "bg-amber-50 text-amber-600"
                        : "bg-rose-50 text-rose-600"
                      }`}
                  >
                    {(stats?.health ?? 0) >= 80 ? (
                      <CheckCircle2 size={19} />
                    ) : (
                      <ShieldAlert size={19} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
                        Reputation & growth health
                      </h2>

                      <span
                        className={`rounded-full border px-2.5 py-1 text-[8px] font-extrabold ${(stats?.health ?? 0) >= 80
                          ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                          : (stats?.health ?? 0) >= 60
                            ? "border-amber-100 bg-amber-50 text-amber-700"
                            : "border-rose-100 bg-rose-50 text-rose-700"
                          }`}
                      >
                        {(stats?.health ?? 0) >= 80
                          ? "Healthy"
                          : (stats?.health ?? 0) >= 60
                            ? "Needs attention"
                            : "At risk"}
                      </span>
                    </div>

                    <p className="mt-1 max-w-2xl text-[10px] font-medium leading-relaxed text-slate-400">
                      A single view of your reputation, customer
                      experience, automation and local growth signals.
                    </p>
                  </div>
                </div>

                {/* Health score */}
                <div className="flex shrink-0 items-center gap-4">
                  <div className="text-right">
                    <p className="text-[8px] font-bold uppercase tracking-wider text-slate-400">
                      Health score
                    </p>

                    <p className="mt-0.5 text-3xl font-black tracking-[-0.05em] text-slate-900">
                      {stats?.health ?? 0}
                      <span className="text-sm font-bold text-slate-300">
                        /100
                      </span>
                    </p>
                  </div>

                  <div className="relative h-14 w-14">
                    <svg
                      viewBox="0 0 42 42"
                      className="h-full w-full -rotate-90"
                    >
                      <circle
                        cx="21"
                        cy="21"
                        r="17"
                        fill="none"
                        stroke="#F1F5F9"
                        strokeWidth="4"
                      />

                      <circle
                        cx="21"
                        cy="21"
                        r="17"
                        fill="none"
                        stroke={
                          (stats?.health ?? 0) >= 80
                            ? "#10B981"
                            : (stats?.health ?? 0) >= 60
                              ? "#F59E0B"
                              : "#EF4444"
                        }
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${(stats?.health ?? 0) * 1.068
                          } 108`}
                      />
                    </svg>

                    <div className="absolute inset-0 grid place-items-center">
                      <ShieldCheck
                        size={15}
                        className={
                          (stats?.health ?? 0) >= 80
                            ? "text-emerald-500"
                            : (stats?.health ?? 0) >= 60
                              ? "text-amber-500"
                              : "text-rose-500"
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* =====================================================
        MIDDLE — INSIGHTS + SIGNALS
    ====================================================== */}
            <div className="grid gap-5 border-b border-slate-100 p-5 sm:p-6 lg:grid-cols-5">

              {/* ===================================================
          INSIGHTS / ACTIONS
      ==================================================== */}
              <div className="lg:col-span-3">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                      What needs attention
                    </p>

                    <p className="mt-0.5 text-[9px] font-medium text-slate-400">
                      Recommended actions for your business
                    </p>
                  </div>

                  <Sparkles
                    size={14}
                    className="text-violet-500"
                  />
                </div>

                {loading ? (
                  <div className="space-y-2.5">
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="animate-pulse rounded-2xl border border-slate-100 bg-slate-50 p-4"
                      >
                        <div className="h-3 w-40 rounded bg-slate-200" />
                        <div className="mt-2 h-2.5 w-3/4 rounded bg-slate-200" />
                        <div className="mt-2 h-2.5 w-1/2 rounded bg-slate-200" />
                      </div>
                    ))}
                  </div>
                ) : recommendations.length > 0 ? (
                  <div className="space-y-2.5">
                    {recommendations.map(
                      (rec, index) => {
                        const RecIcon = rec.icon;

                        return (
                          <Link
                            key={`${rec.title}-${index}`}
                            href={rec.href}
                            className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-slate-300 hover:bg-slate-50/60 hover:shadow-sm active:scale-[0.99]"
                          >
                            <div
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${rec.tone}`}
                            >
                              <RecIcon size={14} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="text-[10px] font-extrabold text-slate-800 sm:text-[11px]">
                                  {rec.title}
                                </p>

                                {index === 0 && (
                                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[7px] font-extrabold uppercase tracking-wider text-slate-500">
                                    Priority
                                  </span>
                                )}
                              </div>

                              <p className="mt-1 text-[9px] font-medium leading-relaxed text-slate-400 sm:text-[10px]">
                                {rec.copy}
                              </p>

                              <span className="mt-2 inline-flex items-center gap-1 text-[8px] font-extrabold text-[#3956BC]">
                                Take action
                                <ChevronRight
                                  size={11}
                                  className="transition-transform group-hover:translate-x-0.5"
                                />
                              </span>
                            </div>
                          </Link>
                        );
                      }
                    )}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                        <CheckCircle2 size={16} />
                      </div>

                      <div>
                        <p className="text-[11px] font-extrabold text-emerald-800">
                          Everything looks healthy
                        </p>

                        <p className="mt-1 text-[9px] font-medium leading-relaxed text-emerald-700/70">
                          No high-priority issues were detected from your
                          current business activity.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ===================================================
          CURRENT SIGNALS
      ==================================================== */}
              <div className="lg:col-span-2">
                <div className="mb-3">
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                    Current signals
                  </p>

                  <p className="mt-0.5 text-[9px] font-medium text-slate-400">
                    Key reputation indicators
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <HealthSignal
                    label="Rating"
                    value={`${stats?.avgRating ?? "0.0"}★`}
                    good={
                      Number(
                        stats?.avgRating ?? 0
                      ) >= 4
                    }
                    icon={<Star size={13} />}
                  />

                  <HealthSignal
                    label="Conversion"
                    value={`${stats?.conversionRate ?? 0}%`}
                    good={
                      Number(
                        stats?.conversionRate ?? 0
                      ) >= 30
                    }
                    icon={<TrendingUp size={13} />}
                  />

                  <HealthSignal
                    label="Open complaints"
                    value={
                      stats?.unresolvedCount ?? 0
                    }
                    good={
                      Number(
                        stats?.unresolvedCount ?? 0
                      ) === 0
                    }
                    icon={
                      <ShieldAlert size={13} />
                    }
                  />

                  <HealthSignal
                    label="Pending replies"
                    value={
                      stats?.pendingReplies ?? 0
                    }
                    good={
                      Number(
                        stats?.pendingReplies ?? 0
                      ) === 0
                    }
                    icon={<Bot size={13} />}
                  />
                </div>
              </div>
            </div>

            {/* =====================================================
        BOTTOM — SOCIAL + BRANCHES
    ====================================================== */}
            <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-5">

              {/* ===================================================
          SOCIAL PRESENCE
      ==================================================== */}
              <div className="lg:col-span-3">

                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <motion.div
                      animate={{
                        rotate: [0, -4, 4, 0],
                      }}
                      transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-pink-600"
                    >
                      <Megaphone size={14} />
                    </motion.div>

                    <div className="min-w-0">
                      <h3 className="text-[10px] font-extrabold text-slate-800 sm:text-[11px]">
                        Social presence
                      </h3>

                      <p className="mt-0.5 text-[8px] font-medium text-slate-400">
                        Customer-facing channels
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-sm font-black text-slate-900">
                      {workspace?.socialProfile?.connected || 0}
                      <span className="text-[10px] font-semibold text-slate-300">
                        /
                        {workspace?.socialProfile?.total || 3}
                      </span>
                    </span>

                    {(workspace?.socialProfile?.missing
                      ?.length || 0) > 0 ? (
                      <span className="rounded-full bg-amber-50 px-2 py-1 text-[7px] font-extrabold text-amber-600">
                        Needs setup
                      </span>
                    ) : (
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-[7px] font-extrabold text-emerald-600">
                        Connected
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(
                    workspace?.socialProfile?.items || [
                      {
                        key: "instagram",
                        label: "Instagram",
                        connected: false,
                      },
                      {
                        key: "facebook",
                        label: "Facebook",
                        connected: false,
                      },
                      {
                        key: "website",
                        label: "Website",
                        connected: false,
                      },
                    ]
                  ).map((socialItem) => {
                    const Icon =
                      socialItem.key === "instagram"
                        ? Camera
                        : socialItem.key === "facebook"
                          ? Share2
                          : Globe2;

                    return (
                      <motion.div
                        key={socialItem.key}
                        initial={{
                          opacity: 0,
                          y: 4,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.25,
                        }}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 ${socialItem.connected
                          ? "border-emerald-100 bg-emerald-50/50"
                          : "border-amber-100 bg-amber-50/50"
                          }`}
                      >
                        <div
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white ${socialItem.connected
                            ? "text-emerald-600"
                            : "text-amber-500"
                            }`}
                        >
                          <Icon size={12} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[9px] font-bold text-slate-700">
                            {socialItem.label}
                          </p>

                          <p
                            className={`mt-0.5 text-[7px] font-semibold ${socialItem.connected
                              ? "text-emerald-600"
                              : "text-amber-600"
                              }`}
                          >
                            {socialItem.connected
                              ? "Connected"
                              : "Not connected"}
                          </p>
                        </div>

                        {socialItem.connected ? (
                          <CheckCircle2
                            size={13}
                            className="shrink-0 text-emerald-500"
                          />
                        ) : (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        )}
                      </motion.div>
                    );
                  })}
                </div>

                {(workspace?.socialProfile?.missing
                  ?.length || 0) > 0 ? (
                  <Link
                    href="/dashboard/settings"
                    className="mt-3 inline-flex items-center gap-1.5 text-[8px] font-extrabold text-[#3956BC]"
                  >
                    Complete social profile
                    <ChevronRight size={11} />
                  </Link>
                ) : (
                  <div className="mt-3 flex items-center gap-1.5 text-[8px] font-bold text-emerald-600">
                    <CheckCircle2 size={11} />
                    All customer-facing channels connected
                  </div>
                )}
              </div>

              {/* ===================================================
          BRANCH HEALTH
      ==================================================== */}
              <div className="lg:col-span-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-[#3956BC]">
                      <MapPin size={14} />
                    </div>

                    <div>
                      <h3 className="text-[10px] font-extrabold text-slate-800 sm:text-[11px]">
                        Branch health
                      </h3>

                      <p className="mt-0.5 text-[8px] font-medium text-slate-400">
                        Location connections
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-slate-50 px-2 py-1 text-[7px] font-extrabold text-slate-500">
                    {metrics?.locations?.length || 0} locations
                  </span>
                </div>

                {metrics?.locations?.length > 0 ? (
                  <div className="mt-3 space-y-2">
                    {metrics.locations.map(
                      (location) => (
                        <div
                          key={location.id}
                          className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 px-3 py-2.5"
                        >
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${location.linked
                              ? "bg-emerald-500"
                              : "bg-amber-400"
                              }`}
                          />

                          <span className="min-w-0 flex-1 truncate text-[9px] font-bold text-slate-700">
                            {location.name}
                          </span>

                          <span
                            className={`shrink-0 text-[7px] font-extrabold ${location.linked
                              ? "text-emerald-600"
                              : "text-amber-600"
                              }`}
                          >
                            {location.linked
                              ? "Connected"
                              : "Missing"}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <div className="mt-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-4 text-center">
                    <p className="text-[9px] font-bold text-slate-500">
                      No branches configured
                    </p>
                  </div>
                )}

                <Link
                  href="/dashboard/settings"
                  className="mt-3 inline-flex items-center gap-1.5 text-[8px] font-extrabold text-[#3956BC]"
                >
                  Manage locations
                  <ChevronRight size={11} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/*Helpdesk Direct Access From Dashboard disabled by Aditya Salokhe*/}    
        {/* Persistent support launcher
        <button onClick={() => { setSupportSuccess(null); setSupportOpen(true); }} className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 h-12 px-4 rounded-2xl bg-slate-950 text-white shadow-2xl shadow-slate-900/30 flex items-center gap-2 text-[10px] font-extrabold hover:-translate-y-1 active:scale-95 transition-all"><Headphones size={16} className="text-emerald-400" /><span className="hidden sm:inline">BrandSync Support</span></button>
                . */}
        {/* Notifications */}
        {/* <Modal open={notificationsOpen} onClose={() => setNotificationsOpen(false)} title="Notifications">
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between mb-4"><p className="text-[10px] font-medium text-slate-400">Latest review and Smart Stand activity</p><span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-lg">All read</span></div>
            <div className="space-y-2.5">{(workspace?.notifications || []).length ? workspace.notifications.map((item) => { const Icon = item.type === "risk" ? AlertTriangle : item.type === "review" ? Star : item.type === "rating" ? TrendingUp : QrCode; const style = item.type === "risk" ? "bg-rose-50 text-rose-500" : item.type === "review" ? "bg-amber-50 text-amber-500" : "bg-blue-50 text-blue-600"; return <div key={item.id} className="flex gap-3 border border-slate-100 rounded-2xl p-3.5 hover:bg-slate-50"><div className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${style}`}><Icon size={15} /></div><div className="flex-1 min-w-0"><div className="flex justify-between gap-2"><p className="text-[11px] font-extrabold text-slate-800">{item.title}</p><span className="text-[8px] font-bold text-slate-400 shrink-0">{timeAgo(item.createdAt)}</span></div><p className="text-[9px] text-slate-500 font-medium mt-1 leading-relaxed">{item.message}</p>{item.sourceTag && <span className="inline-block text-[8px] text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded mt-1.5">via {item.sourceTag}</span>}</div></div>; }) : <div className="py-12 text-center"><Bell size={26} className="mx-auto text-slate-200" /><p className="text-[10px] text-slate-400 font-medium mt-2">No notifications yet.</p></div>}</div>
            <Link href="/dashboard/reviews" onClick={() => setNotificationsOpen(false)} className="mt-4 w-full bg-slate-900 text-white rounded-xl py-3 text-[10px] font-extrabold flex items-center justify-center gap-1.5">Open Review Center <ChevronRight size={12} /></Link>
          </div>
        </Modal> */}

        {/* Support ticket form */}
        {/* <Modal open={supportOpen} onClose={() => setSupportOpen(false)} title="BrandSync Support">
          {supportSuccess ? (
            <div className="p-6 sm:p-8 text-center"><div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-500 grid place-items-center mx-auto"><TicketCheck size={25} /></div><h3 className="text-lg font-extrabold text-slate-900 mt-4">Ticket created</h3><p className="text-xs text-slate-500 mt-2">Our support team has received your request.</p><div className="mt-5 bg-slate-50 border border-slate-200 rounded-2xl p-4"><p className="text-[9px] uppercase tracking-wider font-bold text-slate-400">Ticket number</p><p className="text-xl font-extrabold text-[#3956BC] mt-1">{supportSuccess.ticketNumber}</p><p className="text-[9px] text-slate-400 font-medium mt-1 capitalize">{supportSuccess.priority} priority · {supportSuccess.status}</p></div><button onClick={() => setSupportOpen(false)} className="mt-5 w-full bg-slate-900 text-white rounded-xl py-3 text-[10px] font-extrabold">Done</button></div>
          ) : (
            <form onSubmit={submitSupport} className="p-5 space-y-4"><div className="bg-blue-50 border border-blue-100 rounded-2xl p-3.5 flex gap-3"><Headphones size={17} className="text-blue-600 shrink-0" /><div><p className="text-[10px] font-extrabold text-blue-800">How can we help?</p><p className="text-[9px] font-medium text-blue-600 mt-0.5">Describe the issue clearly. Typical response time is under 24 hours.</p></div></div><label className="block"><span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">Subject</span><input required minLength={5} maxLength={180} value={supportForm.subject} onChange={(event) => setSupportForm((previous) => ({ ...previous, subject: event.target.value }))} placeholder="Briefly describe your issue" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20" /></label><div className="grid grid-cols-2 gap-3"><label><span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">Category</span><select value={supportForm.category} onChange={(event) => setSupportForm((previous) => ({ ...previous, category: event.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-[10px] font-bold">{["General", "Technical", "Billing", "QR & NFC", "AI Reviews", "WhatsApp"].map((item) => <option key={item}>{item}</option>)}</select></label><label><span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">Priority</span><select value={supportForm.priority} onChange={(event) => setSupportForm((previous) => ({ ...previous, priority: event.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-[10px] font-bold">{["low", "normal", "high", "urgent"].map((item) => <option key={item} value={item}>{item.charAt(0).toUpperCase() + item.slice(1)}</option>)}</select></label></div><label className="block"><span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block mb-1.5">Details</span><textarea required minLength={15} maxLength={4000} rows={5} value={supportForm.message} onChange={(event) => setSupportForm((previous) => ({ ...previous, message: event.target.value }))} placeholder="What happened, what did you expect, and where did it occur?" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-xs leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/20" /><span className="text-[8px] text-slate-400 font-medium block text-right mt-1">{supportForm.message.length}/4000</span></label><button type="submit" disabled={supportSubmitting} className="w-full bg-[#3956BC] text-white rounded-xl py-3.5 text-[10px] font-extrabold flex items-center justify-center gap-2 disabled:opacity-60">{supportSubmitting ? <RefreshCw size={13} className="animate-spin" /> : <Send size={13} />}{supportSubmitting ? "Creating ticket…" : "Create support ticket"}</button>{(workspace?.recentTickets || []).length > 0 && <div className="pt-4 border-t border-slate-100"><p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Recent tickets</p>{workspace.recentTickets.map((ticket) => <div key={ticket.id} className="flex justify-between gap-2 py-2 border-b border-slate-50 last:border-0"><div className="min-w-0"><p className="text-[10px] font-bold text-slate-700 truncate">{ticket.subject}</p><p className="text-[8px] text-slate-400 mt-0.5">BS-{String(ticket.id).padStart(5, "0")} · {timeAgo(ticket.createdAt)}</p></div><span className="text-[8px] font-bold bg-amber-50 text-amber-600 px-2 py-1 rounded-lg h-fit capitalize">{ticket.status}</span></div>)}</div>}</form>
          )}
        </Modal> */}

        {/* BrandSync tutorial video */}
        {/* <Modal open={videoOpen} onClose={() => setVideoOpen(false)} title="How to use BrandSync" width="max-w-3xl">
          <div className="p-3 sm:p-5"><div className="aspect-video w-full bg-slate-950 rounded-2xl overflow-hidden"><iframe src={workspace?.tutorial?.videoUrl} title="BrandSync tutorial" className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div><div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">{[[QrCode, "Place QR"], [KeyRound, "Add keywords"], [Bot, "Run AI replies"], [ShieldCheck, "Resolve feedback"]].map(([Icon, label], index) => <div key={label} className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center"><div className="w-6 h-6 bg-white border border-slate-200 rounded-lg grid place-items-center mx-auto text-[#3956BC]"><Icon size={12} /></div><p className="text-[9px] font-bold text-slate-600 mt-1.5">{index + 1}. {label}</p></div>)}</div></div>
        </Modal> */}
        {/*Helpdesk Direct Access From Dashboard disabled by Aditya Salokhe*/}   
      </div>
      {/* =====================================================
    ALL ACTIVITY MODAL
===================================================== */}
      {activityModalOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setActivityModalOpen(false);
            }
          }}
        >
          <div className="flex h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:h-[80vh] sm:rounded-3xl">

            {/* ================= MODAL HEADER ================= */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Activity size={16} />

                  <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-extrabold text-slate-900">
                    Activity history
                  </h3>

                  <p className="mt-0.5 truncate text-[9px] font-medium text-slate-400">
                    Latest customer interactions
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setActivityModalOpen(false)
                }
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500 transition-all hover:bg-slate-100 active:scale-95"
                aria-label="Close activity history"
              >
                <X size={16} />
              </button>
            </div>

            {/* ================= SCROLLABLE ACTIVITY LIST ================= */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {metrics?.recentActivity?.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {metrics.recentActivity.map(
                    (signal) => {
                      const isReview = [
                        "REVIEW_SUBMIT",
                        "RATING",
                        "google_review",
                      ].includes(
                        signal.actionType
                      );

                      const isShield =
                        signal.actionType ===
                        "SHIELDED";

                      return (
                        <div
                          key={signal.id}
                          className="flex items-start gap-3 px-4 py-4 sm:px-5"
                        >
                          {/* Icon */}
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${isShield
                              ? "border-rose-100 bg-rose-50 text-rose-500"
                              : isReview
                                ? "border-amber-100 bg-amber-50 text-amber-500"
                                : "border-blue-100 bg-blue-50 text-blue-500"
                              }`}
                          >
                            {isShield ? (
                              <ShieldCheck size={15} />
                            ) : isReview ? (
                              <Star
                                size={15}
                                className="fill-current"
                              />
                            ) : (
                              <Smartphone size={15} />
                            )}
                          </div>

                          {/* Content */}
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                              <p className="text-[11px] font-extrabold text-slate-800">
                                {activityLabel(
                                  signal
                                )}
                              </p>

                              <span className="w-fit rounded-md bg-slate-50 px-2 py-1 text-[8px] font-bold text-slate-400">
                                {timeAgo(
                                  signal.createdAt
                                )}
                              </span>
                            </div>

                            <p className="mt-1 text-[10px] font-medium text-slate-500">
                              {signal.customerName ||
                                "Anonymous"}

                              {signal.sourceTag && (
                                <span className="text-indigo-500">
                                  {" "}
                                  · via{" "}
                                  {signal.sourceTag}
                                </span>
                              )}
                            </p>

                            {signal.starRating && (
                              <div className="mt-2 flex items-center gap-1">
                                {Array.from({
                                  length: 5,
                                }).map(
                                  (_, index) => (
                                    <Star
                                      key={index}
                                      size={10}
                                      className={
                                        index <
                                          signal.starRating
                                          ? "fill-amber-400 text-amber-400"
                                          : "text-slate-200"
                                      }
                                    />
                                  )
                                )}
                              </div>
                            )}

                            {signal.keywordUsed && (
                              <div className="mt-2 max-w-full">
                                <span className="inline-flex max-w-full rounded-lg bg-slate-50 px-2 py-1 text-[8px] font-semibold text-slate-500">
                                  <span className="truncate">
                                    Keyword:{" "}
                                    {signal.keywordUsed}
                                  </span>
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              ) : (
                <div className="flex h-full min-h-[300px] items-center justify-center px-5">
                  <div className="text-center">
                    <Activity
                      size={24}
                      className="mx-auto text-slate-200"
                    />

                    <p className="mt-3 text-xs font-bold text-slate-600">
                      No activity available
                    </p>

                    <p className="mt-1 text-[10px] font-medium text-slate-400">
                      New customer interactions will appear here.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* ================= MODAL FOOTER ================= */}
            <div className="flex shrink-0 items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
              <span className="text-[9px] font-medium text-slate-400">
                {metrics?.recentActivity?.length || 0} activities
              </span>

              <button
                type="button"
                onClick={() =>
                  setActivityModalOpen(false)
                }
                className="rounded-xl bg-slate-900 px-4 py-2 text-[9px] font-bold text-white transition-all hover:bg-black active:scale-95"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>

  );


}
