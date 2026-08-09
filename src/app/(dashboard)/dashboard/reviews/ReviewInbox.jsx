"use client";

import { useState, useMemo } from "react";
import {
  Star, Sparkles, Copy, CheckCircle2, ExternalLink, Bot,
  ShieldCheck, Inbox, RefreshCw, MessageSquareReply, Clock,
  ThumbsUp, AlertCircle, MapPin, ChevronDown
} from "lucide-react";

// --- UTILS ---
function timeAgo(iso) {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${Math.max(mins, 1)}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={13}
          className={i <= rating ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}
        />
      ))}
    </div>
  );
}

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
      <mark className="bg-amber-100 text-amber-800 font-semibold rounded px-0.5">{text.slice(idx, idx + seoPhrase.length)}</mark>
      {text.slice(idx + seoPhrase.length)}
    </p>
  );
}

const AVATAR_COLORS = ["bg-blue-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500", "bg-indigo-500", "bg-teal-500"];

export default function ReviewInbox({ initialReviews = [], shopName, seoPhrase, locationsById, activeLocationName }) {
  
  // 🔥 NO MORE FAKE DEMO DATA! Only using what comes from the database.
  const [reviews, setReviews] = useState(initialReviews);
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [bulkBusy, setBulkBusy] = useState(false);
  
  // 🔥 PAGINATION STATE (Start with 4 reviews)
  const [displayLimit, setDisplayLimit] = useState(4); 

  const [copiedId, setCopiedId] = useState(null); 
  const [copiedTemplateId, setCopiedTemplateId] = useState(null); 
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const stats = useMemo(() => {
    const total = reviews.length;
    const pending = reviews.filter((r) => r.status === "pending").length;
    const replied = reviews.filter((r) => r.status === "replied").length;
    const shielded = reviews.filter((r) => r.status === "shielded").length;
    const rated = reviews.filter((r) => r.status !== "shielded");
    const avg = rated.length ? (rated.reduce((s, r) => s + (r.starRating || 0), 0) / rated.length).toFixed(1) : "—";
    return { total, pending, replied, shielded, avg };
  }, [reviews]);

  const visible = useMemo(() => {
    if (filter === "all") return reviews;
    if (filter === "pending") return reviews.filter((r) => r.status === "pending");
    if (filter === "replied") return reviews.filter((r) => r.status === "replied");
    return reviews.filter((r) => r.status === "shielded");
  }, [reviews, filter]);

  // 🔥 Slice the visible array so it only shows up to the displayLimit
  const displayedReviews = visible.slice(0, displayLimit);

  // When changing tabs, reset the view limit back to 4
  const handleTabChange = (id) => {
    setFilter(id);
    setDisplayLimit(4);
  };

  const tabs = [
    { id: "all", label: "All", count: stats.total },
    { id: "pending", label: "Pending", count: stats.pending },
    { id: "replied", label: "Replied", count: stats.replied },
    { id: "shielded", label: "Shielded", count: stats.shielded },
  ];

  // --- MANUAL TEMPLATES LOGIC ---
  const replyTemplates = [
    {
      id: "t1",
      icon: <Sparkles size={14} className="text-amber-500" />,
      tag: "5-Star (Enthusiastic)",
      bg: "bg-gradient-to-br from-amber-50 to-orange-50",
      border: "border-amber-100",
      text: `Thanks for the 5 stars! We love providing the best service as your go-to ${seoPhrase}. Hope to see you at ${shopName || "our shop"} again soon!`,
      color: "text-amber-700"
    },
    {
      id: "t2",
      icon: <ThumbsUp size={14} className="text-emerald-500" />,
      tag: "5-Star (Short)",
      bg: "bg-gradient-to-br from-emerald-50 to-green-50",
      border: "border-emerald-100",
      text: `Thank you! We're thrilled you enjoyed your visit to ${shopName || "our business"}. We always appreciate the support for our ${seoPhrase}!`,
      color: "text-emerald-700"
    },
    {
      id: "t3",
      icon: <ThumbsUp size={14} className="text-[#4285F4]" />,
      tag: "4-Star (Appreciative)",
      bg: "bg-gradient-to-br from-blue-50 to-indigo-50",
      border: "border-blue-100",
      text: `Thanks for the review! We are always improving to be the ultimate ${seoPhrase} for you. Hope to earn that 5th star on your next visit!`,
      color: "text-blue-700"
    },
    {
      id: "t4",
      icon: <AlertCircle size={14} className="text-red-500" />,
      tag: "1-3 Star (Polite)",
      bg: "bg-gradient-to-br from-red-50 to-pink-50",
      border: "border-red-100",
      text: `Thank you for your feedback. We apologize your experience fell short. Please contact management directly so we can make this right.`,
      color: "text-red-700"
    }
  ];

  const copyTemplate = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedTemplateId(id);
    setTimeout(() => setCopiedTemplateId(null), 3000);
    showToast("Template copied! Opening Google...");
    setTimeout(() => {
      window.open("https://business.google.com/reviews", "_blank");
    }, 600);
  };

// --- REAL AI INBOX LOGIC ---
  const generateReply = async (reviewId) => {
    setBusyId(reviewId);
    try {
      const generatedReply = `Thank you! We're glad you enjoyed your experience. We love being your favorite ${seoPhrase}!`;
      
      // 🔥 SAVE TO POSTGRES DATABASE
      await fetch("/api/reviews/reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId, replyText: generatedReply, status: "replied" })
      });

      // Update UI
      setReviews((prev) => prev.map((r) => (r.id === reviewId ? { ...r, status: "replied", replyText: generatedReply } : r)));
      showToast("AI reply saved to database ✓");
    } catch (e) {
      showToast("Something went wrong — try again");
    } finally {
      setBusyId(null);
    }
  };

  const replyAll = async () => {
    setBulkBusy(true);
    try {
      const generatedReply = `Thank you! We're glad you enjoyed your experience. We love being your favorite ${seoPhrase}!`;
      
      // Update UI first for speed
      const pendingReviews = reviews.filter(r => r.status === "pending");
      
      // 🔥 SAVE ALL TO DATABASE
      await Promise.all(pendingReviews.map(r => 
        fetch("/api/reviews/reply", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reviewId: r.id, replyText: generatedReply, status: "replied" })
        })
      ));

      setReviews(reviews.map(r => r.status === "pending" ? { ...r, status: "replied", replyText: generatedReply } : r));
      showToast(`Saved replies for ${pendingReviews.length} reviews ✓`);
    } catch (e) {
      showToast("Something went wrong — try again");
    } finally {
      setBulkBusy(false);
    }
  };



  const copyReply = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
    showToast("Reply copied — paste it on Google ✓");
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-xl animate-fade-up flex items-center gap-2">
          <CheckCircle2 size={14} className="text-emerald-400" /> {toast}
        </div>
      )}

      {/* SECTION 1: Manual SEO Quick Replies (Templates) */}
      <div className="bg-white border border-slate-200/60 rounded-3xl p-5 sm:p-6 shadow-sm font-['Poppins',sans-serif]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-5">
          <div>
            <h2 className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
              <div className="p-1.5 bg-blue-100 text-[#4285F4] rounded-lg">
                <MessageSquareReply size={16} />
              </div>
              SEO Quick Replies
            </h2>
            <p className="text-[11px] text-slate-500 mt-1 font-medium">
              Copy pre-written responses packed with your SEO keywords.
            </p>
          </div>
          
          {activeLocationName && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-100">
              <MapPin size={12} className="text-slate-500" />
              <span className="text-[10px] font-medium text-slate-700 truncate max-w-[120px]">
                {activeLocationName}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {replyTemplates.map((template) => (
            <div key={template.id} className={`p-4 border ${template.border} rounded-2xl flex flex-col justify-between transition-all hover:shadow-md ${template.bg}`}>
              <div>
                <div className="flex items-center gap-1.5 font-bold text-[10px] text-slate-700 mb-2 bg-white/80 w-fit px-2.5 py-1 rounded-lg shadow-sm border border-white/50">
                  {template.icon} {template.tag}
                </div>
                <p className="text-[11px] text-slate-800 leading-relaxed italic font-medium">
                  "{template.text}"
                </p>
              </div>

              <button
                onClick={() => copyTemplate(template.id, template.text)}
                className={`w-full mt-4 py-2.5 rounded-xl font-bold text-[11px] flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-sm ${
                  copiedTemplateId === template.id
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                    : `bg-white text-slate-700 border border-slate-200 hover:border-[#4285F4] hover:text-[#4285F4]`
                }`}
              >
                {copiedTemplateId === template.id ? (
                  <><CheckCircle2 size={14} className="text-emerald-400" /> Copied! Opening Google...</>
                ) : (
                  <><Copy size={14} /> Copy & Reply <ExternalLink size={12} className="opacity-70" /></>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: AI Review Inbox */}
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden font-['Poppins',sans-serif]">
        <div className="p-5 sm:p-6 pb-0">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-5">
            <div>
              <h2 className="font-bold text-slate-900 text-base sm:text-lg flex items-center gap-2">
                <div className="p-1.5 bg-emerald-100 text-emerald-600 rounded-lg">
                  <Inbox size={18} />
                </div>
                Live Review Inbox
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1.5">
                Manage all incoming reviews. Let AI reply to the good ones instantly.
              </p>
            </div>

            <button
              onClick={replyAll}
              disabled={bulkBusy || stats.pending === 0}
              className="shrink-0 inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-2xl text-xs font-bold hover:bg-black hover:shadow-lg hover:shadow-slate-900/20 transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
            >
              {bulkBusy ? <RefreshCw size={16} className="animate-spin" /> : <Sparkles size={16} className="text-amber-300" />}
              {bulkBusy ? "Replying…" : `AI Reply All (${stats.pending})`}
            </button>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 mb-5">
            {[
              { label: "Avg Rating", value: stats.avg, icon: <Star size={13} className="text-amber-400 fill-amber-400" /> },
              { label: "Pending", value: stats.pending, icon: <Clock size={13} className="text-amber-500" /> },
              { label: "AI Replied", value: stats.replied, icon: <Bot size={13} className="text-emerald-500" /> },
              { label: "Shielded", value: stats.shielded, icon: <ShieldCheck size={13} className="text-rose-500" /> },
            ].map((s) => (
              <div key={s.label} className="bg-slate-50 border border-slate-100 rounded-2xl px-2 py-3 text-center">
                <div className="flex items-center justify-center gap-1 text-base sm:text-lg font-extrabold text-slate-900">
                  {s.icon} {s.value}
                </div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Filter tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => handleTabChange(t.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[11px] font-bold transition-all active:scale-95 ${
                  filter === t.id
                    ? "bg-slate-900 text-white shadow-md"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                }`}
              >
                {t.label} <span className={filter === t.id ? "text-slate-300" : "text-slate-400"}>{t.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Review list */}
        <div className="px-5 sm:px-6 pb-6 space-y-3">
          {displayedReviews.length === 0 ? (
            <div className="text-center py-10 border border-slate-100 bg-slate-50/50 rounded-2xl">
              <div className="w-14 h-14 bg-white border border-slate-200 rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm">
                <Inbox size={24} className="text-slate-300" />
              </div>
              <p className="text-sm font-bold text-slate-700">All clear here 🎉</p>
              <p className="text-xs text-slate-400 font-medium mt-1">No reviews have been recorded in your database yet.</p>
            </div>
          ) : (
            displayedReviews.map((review) => {
              const displayCustomerName = review.customerName || "Anonymous";
              
              return (
                <div key={review.id} className="border border-slate-100 bg-slate-50/60 rounded-2xl p-4 hover:border-slate-200 hover:bg-white transition-all duration-300 animate-fade-up">
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-full ${AVATAR_COLORS[displayCustomerName.length % AVATAR_COLORS.length]} text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-sm`}>
                      {displayCustomerName.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div>
                          <span className="text-xs font-bold text-slate-900">{displayCustomerName}</span>
                          <span className="text-[10px] font-medium text-slate-400 ml-2">{timeAgo(review.createdAt)}</span>
                          {locationsById?.[review.locationId] && (
                            <span className="hidden sm:inline text-[10px] font-medium text-slate-400 ml-2">· {locationsById[review.locationId]}</span>
                          )}
                        </div>
                        <StatusBadge status={review.status} />
                      </div>

                      <div className="flex items-center gap-2 mt-1">
                        <Stars rating={review.starRating || 0} />
                        <span className="text-[10px] font-bold text-slate-400">{review.starRating || 0}.0</span>
                      </div>

                      {review.reviewText && (
                        <p className="text-xs text-slate-600 font-medium leading-relaxed mt-2">"{review.reviewText}"</p>
                      )}

                      {/* Generated reply block */}
                      {review.replyText && (
                        <div className="mt-3 bg-white border border-emerald-100 rounded-xl p-3 relative">
                          <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-600 mb-1.5">
                            <Bot size={11} /> AI Draft Reply {review.status === "shielded" && "· Private"}
                          </div>
                          <HighlightedReply text={review.replyText} seoPhrase={seoPhrase} />
                          {review.status === "replied" && (
                            <div className="flex gap-1.5 mt-2.5">
                              <button
                                onClick={() => copyReply(review.id, review.replyText)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all active:scale-95 ${
                                  copiedId === review.id ? "bg-emerald-500 text-white" : "bg-slate-900 text-white hover:bg-black"
                                }`}
                              >
                                {copiedId === review.id ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                                {copiedId === review.id ? "Copied!" : "Copy Reply"}
                              </button>
                              <a
                                href="https://business.google.com/reviews"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold bg-white border border-slate-200 text-slate-600 hover:border-[#4285F4] hover:text-[#4285F4] transition-all active:scale-95"
                              >
                                Open Google <ExternalLink size={11} />
                              </a>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pending action */}
                  {review.status === "pending" && (
                    <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                        <Sparkles size={11} className="text-amber-400" /> SEO Keyword: <span className="text-slate-600 truncate max-w-[140px] sm:max-w-none">"{seoPhrase}"</span>
                      </span>
                      <button
                        onClick={() => generateReply(review.id)}
                        disabled={busyId === review.id}
                        className="shrink-0 inline-flex items-center gap-1.5 bg-[#4285F4] text-white px-4 py-2 rounded-xl text-[11px] font-bold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/25 transition-all active:scale-95 disabled:opacity-50"
                      >
                        {busyId === review.id ? <RefreshCw size={13} className="animate-spin" /> : <Bot size={13} />}
                        {busyId === review.id ? "Writing…" : "AI Reply"}
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}

          {/* 🔥 LOAD MORE BUTTON */}
          {visible.length > displayLimit && (
            <div className="pt-4 pb-2 text-center">
              <button
                onClick={() => setDisplayLimit(prev => prev + 4)}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 transition-all active:scale-95 shadow-sm"
              >
                Load More Reviews <ChevronDown size={14} />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}