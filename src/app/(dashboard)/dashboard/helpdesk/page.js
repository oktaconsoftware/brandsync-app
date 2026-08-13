"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  LifeBuoy, Send, MessageSquare, BookOpen, Video, HelpCircle,
  Star, CheckCircle2, Loader2, AlertCircle, Plus, Search, ChevronDown,
  ChevronUp, ArrowRight, Check, BookMarked, Clock3, AlertTriangle
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const SECTIONS = [
  { id: "overview", label: "Overview", icon: LifeBuoy },
  { id: "tickets", label: "My Tickets", icon: MessageSquare },
  { id: "articles", label: "Articles", icon: BookOpen },
  { id: "videos", label: "Videos", icon: Video },
  { id: "faq", label: "FAQs", icon: HelpCircle },
  { id: "feedback", label: "Feedback", icon: Star },
];

const SAMPLE_ARTICLES = [
  { id: 1, title: "Getting Started: Set Up Your Business Profile", category: "Setup", readTime: "3 min", content: "Learn how to complete your business profile, add locations, and configure your public card for the first time. Make sure your business name, contact info, and Google Review URL are properly set up to maximize your review collection.", tags: ["setup", "getting-started"] },
  { id: 2, title: "How to Create and Download Review Standees", category: "QR Codes", readTime: "5 min", content: "This guide shows you how to design, customize, and download print-ready QR standees. You can customize colors, taglines, and even your brand logo. Standees are available in A5 and A4 sizes.", tags: ["qr", "standee", "print"] },
  { id: 3, title: "Configuring AI Auto-Reply and Automation", category: "Automation", readTime: "4 min", content: "Learn how to configure the AI Intelligence Engine to automatically respond to incoming reviews. Set your automation mode, AI language, revisit days, cooldown period, and enable features like Smart Reminders and Festival Greetings.", tags: ["ai", "automation", "auto-reply"] },
  { id: 4, title: "Managing Support Tickets and Getting Help", category: "Support", readTime: "2 min", content: "If you need help, you can create a support ticket directly from the Help Desk. You can also leave feedback to help us improve the platform. Our team reviews all tickets within 24 hours.", tags: ["support", "tickets"] },
];

const SAMPLE_VIDEOS = [
  { id: 1, title: "Quick Start: Set Up in 5 Minutes", duration: "5:12", thumbnail: "setup" },
  { id: 2, title: "How to Create Review Standees", duration: "3:45", thumbnail: "standees" },
  { id: 3, title: "AI Auto-Reply Setup Guide", duration: "4:30", thumbnail: "ai" },
  { id: 4, title: "Managing Support and Feedback", duration: "3:10", thumbnail: "support" },
];

const FAQS = [
  { q: "How do I create a review standee?", a: "Go to the QR Manager tab from the QR Studio page. You can customize the standee design, colors, and tagline, then download it as a print-ready PNG file in A4 or A5 format." },
  { q: "How does AI auto-reply work?", a: "The AI Intelligence Engine automatically generates and posts replies to incoming reviews based on your settings. You can set the automation mode, AI language, and enable features like Smart Reminders and Festival Greetings." },
  { q: "How do I create a support ticket?", a: "Go to the My Tickets section in the Help Desk. Click the New Ticket button, fill in your subject and message, and submit. Our team reviews all tickets within 24 hours." },
  { q: "Can I customize my public card?", a: "Yes! You can customize your public card theme, colors, branding, and more from the Digital Card settings in the dashboard. You can also add a custom slug to create a shareable URL." },
  { q: "How do I get help or give feedback?", a: "You can create a support ticket or leave feedback from the Help Desk page. We also have articles and videos to help you get started with the platform." },
];

function TicketForm({ onSubmit, loading }) {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("General");
  const [priority, setPriority] = useState("normal");
  const [message, setMessage] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return toast.error("Subject and message required");
    onSubmit({ type: "ticket", subject, category, priority, message });
    setSubject("");
    setCategory("General");
    setPriority("normal");
    setMessage("");
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2">
          <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Ticket subject..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30" />
        </div>
        <div>
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/30">
            {["low", "normal", "high", "urgent"].map((p) => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-3">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500/30">
            {["General", "Technical", "Billing", "QR & NFC", "AI Reviews", "WhatsApp"].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Describe your issue or request in detail..." rows={5} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 resize-none" />
      <button type="submit" disabled={loading} className="w-full py-3 bg-slate-900 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50">{loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Create Ticket</button>
    </form>
  );
}

function FeedbackForm({ onSubmit, loading }) {
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ type: "feedback", rating, feedback });
    setFeedback("");
  };
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-2">{[1,2,3,4,5].map((s) => <button key={s} type="button" onClick={() => setRating(s)} className={`text-2xl transition-all ${s <= rating ? "text-amber-400" : "text-slate-200"}`}>★</button>)}</div>
      <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="Share your thoughts, suggestions, or bugs..." rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 resize-none" />
      <button type="submit" disabled={loading} className="w-full py-3 bg-slate-900 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50">{loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Send Feedback</button>
    </form>
  );
}

export default function HelpDeskPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [tickets, setTickets] = useState([]);
  const [articles] = useState(SAMPLE_ARTICLES);
  const [faqOpen, setFaqOpen] = useState(null);
  const [ticketLoading, setTicketLoading] = useState(false);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/helpdesk", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setTickets(data.tickets || []);
        }
      } catch {} finally { setFetching(false); }
    }
    loadData();
  }, []);

  const handleCreateTicket = async (payload) => {
    setTicketLoading(true);
    try {
      const res = await fetch("/api/helpdesk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error("Failed to create ticket");
      toast.success("Ticket created ✓");
      const updated = await fetch("/api/helpdesk?section=tickets", { cache: "no-store" });
      if (updated.ok) { const data = await updated.json(); setTickets(data.tickets || []); }
    } catch (err) { toast.error(err.message); }
    finally { setTicketLoading(false); }
  };

  const handleFeedback = async (payload) => {
    setFeedbackLoading(true);
    try {
      const res = await fetch("/api/helpdesk", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error("Failed to send feedback");
      toast.success("Feedback submitted ✓");
    } catch (err) { toast.error(err.message); }
    finally { setFeedbackLoading(false); }
  };

  if (fetching) return <div className="min-h-screen grid place-items-center"><Loader2 className="animate-spin text-slate-300" size={32} /></div>;

  return (
    <div className="p-4 sm:p-6 md:p-10 bg-[#f8fafc] min-h-screen font-['Poppins',sans-serif]">
      <Toaster position="top-center" toastOptions={{ style: { background: "#0f172a", color: "#fff", fontSize: "12px", borderRadius: "14px" } }} />
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#1e2d6b] to-indigo-950 text-white rounded-[2rem] p-6 sm:p-8 shadow-2xl">
          <div className="relative flex items-center gap-4"><div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center"><LifeBuoy size={22} /></div><div><h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Help Desk</h1><p className="text-xs sm:text-sm text-slate-400 mt-1">Get help, read guides, watch tutorials, and submit feedback.</p></div></div>
        </div>

        {/* Section Tabs */}
        <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm p-1.5 flex gap-1 overflow-x-auto">{SECTIONS.map(({ id, label, icon: Icon }) => <button key={id} onClick={() => setActiveSection(id)} className={`shrink-0 flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-extrabold transition-all ${activeSection === id ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}><Icon size={14} /> <span className="hidden sm:inline">{label}</span></button>)}</div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm p-6 min-h-[400px]">
          {/* Overview */}
          {activeSection === "overview" && <div className="space-y-8"><div className="grid md:grid-cols-3 gap-6">{[
            { icon: MessageSquare, label: "Support Tickets", desc: "Create and track your support requests", link: "tickets", count: tickets.length },
            { icon: BookOpen, label: "Help Articles", desc: "Guides and tutorials for getting started", link: "articles", count: articles.length },
            { icon: Video, label: "Video Guides", desc: "Visual walkthroughs and tutorials", link: "videos", count: SAMPLE_VIDEOS.length },
          ].map((card) => <button key={card.label} onClick={() => setActiveSection(card.link)} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left hover:shadow-md transition-shadow"><div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-3 text-[#3956BC]"><card.icon size={18} /></div><h3 className="text-sm font-bold">{card.label}</h3><p className="text-[11px] text-slate-400 mt-1">{card.desc}</p>{card.count !== undefined && <span className="inline-block mt-2 text-[9px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{card.count}</span>}</button>)}</div></div>}

          {/* Tickets */}
          {activeSection === "tickets" && <div className="grid lg:grid-cols-2 gap-8"><div><h2 className="text-lg font-extrabold mb-4">Create a Support Ticket</h2><TicketForm onSubmit={handleCreateTicket} loading={ticketLoading} /></div><div><h2 className="text-lg font-extrabold mb-4">Your Tickets ({tickets.length})</h2>{tickets.length === 0 ? <p className="text-sm text-slate-400">No tickets yet.</p> : <div className="space-y-3">{tickets.map((t) => <div key={t.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4"><div className="flex items-center justify-between mb-1"><h3 className="text-sm font-bold">{t.subject}</h3><div className="flex items-center gap-2"><span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${t.status === "open" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>{t.status}</span><span className={`text-[8px] font-bold px-2 py-0.5 rounded-full ${t.priority === "urgent" ? "bg-red-50 text-red-600" : t.priority === "high" ? "bg-orange-50 text-orange-600" : "bg-slate-100 text-slate-600"}`}>{t.priority}</span></div></div><div className="flex justify-between gap-2 mt-1"><span className="text-[9px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{t.category}</span><span className="text-[8px] text-slate-400 flex items-center gap-1"><Clock3 size={10} /> {t.createdAt ? new Date(t.createdAt).toLocaleDateString() : ''}</span></div></div>)}</div>}</div></div>}

          {/* Articles */}
          {activeSection === "articles" && <div className="space-y-6"><h2 className="text-lg font-extrabold">Help Articles</h2><div className="grid md:grid-cols-2 gap-4">{articles.map((article) => <div key={article.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-5"><div className="flex items-center justify-between mb-2"><span className="text-[9px] font-bold bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{article.category}</span><span className="text-[9px] text-slate-400">{article.readTime} read</span></div><h3 className="text-sm font-bold mb-2">{article.title}</h3><p className="text-[11px] text-slate-400 leading-relaxed">{article.content.slice(0, 150)}...</p><button className="mt-3 text-xs font-bold text-[#3956BC] flex items-center gap-1">Read More <ArrowRight size={12} /></button></div>)}</div></div>}

          {/* Videos */}
          {activeSection === "videos" && <div className="space-y-6"><h2 className="text-lg font-extrabold">Video Guides</h2><div className="grid md:grid-cols-2 gap-4">{SAMPLE_VIDEOS.map((v) => <div key={v.id} className="bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden"><div className="h-36 bg-slate-200 flex items-center justify-center text-slate-400"><div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg"><Video size={22} className="text-slate-400" /></div></div><div className="p-4"><div className="flex items-center justify-between mb-1"><h3 className="text-sm font-bold">{v.title}</h3><span className="text-[9px] text-slate-400">{v.duration}</span></div></div></div>)}</div></div>}

          {/* FAQs */}
          {activeSection === "faq" && <div className="space-y-6"><h2 className="text-lg font-extrabold">Frequently Asked Questions</h2><div className="space-y-3">{FAQS.map((faq, i) => <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden"><button onClick={() => setFaqOpen(faqOpen === i ? null : i)} className="w-full flex items-center justify-between p-4 text-left"><span className="text-sm font-bold pr-3">{faq.q}</span>{faqOpen === i ? <ChevronUp size={16} className="text-slate-400 shrink-0" /> : <ChevronDown size={16} className="text-slate-400 shrink-0" />}</button>{faqOpen === i && <div className="px-4 pb-4 text-[11px] text-slate-400 leading-relaxed">{faq.a}</div>}</div>)}</div></div>}

          {/* Feedback */}
          {activeSection === "feedback" && <div className="max-w-xl mx-auto space-y-6"><div className="text-center"><h2 className="text-lg font-extrabold">Share Your Feedback</h2><p className="text-xs text-slate-400 mt-1">Help us improve the platform by sharing your thoughts, suggestions, or reporting bugs.</p></div><FeedbackForm onSubmit={handleFeedback} loading={feedbackLoading} /></div>}
        </div>
      </div>
    </div>
  );
}
