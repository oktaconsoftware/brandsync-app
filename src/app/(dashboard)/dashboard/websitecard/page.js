// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { businesses, locations, reviewSignals } from "@/db/schema";
// import { eq, and, gte, isNotNull, ne, desc } from "drizzle-orm";
// import { auth } from "@/auth";
// import { redirect } from "next/navigation";
// import DigitalCardClient from "./DigitalCardClient";

// export default async function DigitalCardPage() {
//   const session = await auth();
//   if (!session?.user?.id) redirect("/login");

//   // 1. Fetch the user's business details
//   const [userBusiness] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.userId, session.user.id))
//     .limit(1);

//   if (!userBusiness) {
//     return (
//       <div className="p-8 text-center text-slate-500 font-medium">
//         Please complete your business setup in Settings first.
//       </div>
//     );
//   }

//   // 2. Fetch the primary location to get the Location ID for the Review Button
//   const [primaryLocation] = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.businessId, userBusiness.id))
//     .limit(1);

//   // 3. FETCH REVIEWS (More than 3 stars, Name is Not Null & Not Empty)
//   let dbReviews = [];
//   try {
//     dbReviews = await db
//       .select()
//       .from(reviewSignals)
//       .where(
//         and(
//           eq(reviewSignals.businessId, userBusiness.id),
//           gte(reviewSignals.starRating, 3), // 3, 4, and 5 stars (More than 3)
//           eq(reviewSignals.actionType, "REVIEW_SUBMIT"),
//           isNotNull(reviewSignals.customerName), // Name must exist
//           ne(reviewSignals.customerName, "")     // Name must not be empty string
//         )
//       )
//       .orderBy(desc(reviewSignals.createdAt))
//       .limit(10);
//   } catch (e) {
//     console.error("Error fetching reviews:", e);
//   }

//   return (
//     <div className="animate-in fade-in duration-500">
//       <DigitalCardClient 
//         business={userBusiness} 
//         locationId={primaryLocation?.id} 
//         reviews={dbReviews} 
//       />
//     </div>
//   );
// }


"use client";

/*
 * DIGITAL CARD EDITOR — Dashboard
 * ─────────────────────────────────────────────────────────────────────────────
 * Tabs: Preview · Theme · Products · Services
 * All data comes from /api/digital-card  (GET = load, POST = save)
 * Public card lives at /p/[slug]
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState, useEffect, useCallback } from "react";
import {
  Copy, CheckCircle2, ExternalLink, RefreshCw, AlertTriangle, Loader2,
  Plus, Trash2, Edit2, Save, X, Eye, Palette, ShoppingBag, Zap,
  Globe, Smartphone, Share2, ChevronRight, Link as LinkIcon,
  Star, MessageCircle, MapPin, Clock, Check, Package
} from "lucide-react";

/* ─── Helpers ────────────────────────────────────────────────────────────── */

const THEMES = [
  { id: "modern",  label: "Modern",  emoji: "✨", desc: "Gradient hero, rounded cards" },
  { id: "minimal", label: "Minimal", emoji: "🪶", desc: "Clean white, subtle shadows" },
  { id: "bold",    label: "Bold",    emoji: "⚡", desc: "High contrast, impact style" },
  { id: "glass",   label: "Glass",   emoji: "💎", desc: "Glassmorphism aesthetic" },
  { id: "nature",  label: "Nature",  emoji: "🌿", desc: "Forest green palette" },
];

const FONTS = [
  "Poppins", "Inter", "Sora", "Roboto", "Lato", "Montserrat", "Nunito", "DM Sans",
];

function Section({ title, children }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5 space-y-4">
      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">{title}</h3>
      {children}
    </div>
  );
}

function ColorInput({ label, value, onChange }) {
  return (
    <label className="flex items-center justify-between gap-3">
      <span className="text-[11px] font-bold text-slate-600">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono text-slate-400">{value}</span>
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded-xl border-2 border-slate-200 cursor-pointer p-0.5 bg-transparent" />
      </div>
    </label>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-bold text-slate-600">{label}</span>
      <button onClick={() => onChange(!value)} className={`relative w-10 h-[22px] rounded-full transition-colors ${value ? "bg-emerald-500" : "bg-slate-200"}`}>
        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${value ? "left-[22px]" : "left-0.5"}`} />
      </button>
    </div>
  );
}

/* ─── Product / Service Modal ─────────────────────────────────────────────── */
function ItemModal({ mode, item, onSave, onClose, itemType }) {
  const isProduct = itemType === "product";
  const [form, setForm] = useState({
    name: item?.name || "",
    description: item?.description || "",
    price: item?.price != null ? String(item.price) : "",
    currency: item?.currency || "INR",
    imageUrl: item?.imageUrl || "",
    category: item?.category || "",
    badge: item?.badge || "",
    inStock: item?.inStock !== false,
    duration: item?.duration || "",
    priceLabel: item?.priceLabel || "Starting from",
    sortOrder: item?.sortOrder || 0,
    isActive: item?.isActive !== false,
    id: item?.id,
  });
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!form.name.trim()) return alert("Name is required");
    setSaving(true);
    try {
      await onSave({
        ...form,
        price: form.price.trim() ? Math.max(0, Number(form.price)) : (isProduct ? 0 : null),
        sortOrder: Number(form.sortOrder || 0),
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[200] flex items-end sm:items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in slide-in-from-bottom-4 max-h-[85vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-extrabold text-slate-900">{mode === "add" ? `Add ${isProduct ? "Product" : "Service"}` : `Edit ${isProduct ? "Product" : "Service"}`}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Name *</label>
            <input value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder={isProduct ? "e.g. Keratin Treatment Kit" : "e.g. Hair Spa Treatment"}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
          </div>

          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Description</label>
            <textarea value={form.description} onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))}
              placeholder="Short description of what's included…" rows={2}
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">
                Price {!isProduct && "(leave blank = call for price)"}
              </label>
              <input value={form.price} onChange={(e) => setForm(f => ({ ...f, price: e.target.value }))}
                type="number" placeholder="e.g. 999"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
            </div>
            {!isProduct && (
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Price label</label>
                <input value={form.priceLabel} onChange={(e) => setForm(f => ({ ...f, priceLabel: e.target.value }))}
                  placeholder="e.g. Starting from"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
              </div>
            )}
            {!isProduct && (
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Duration</label>
                <input value={form.duration} onChange={(e) => setForm(f => ({ ...f, duration: e.target.value }))}
                  placeholder="e.g. 60 min"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
              </div>
            )}
          </div>

          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Image URL</label>
            <input value={form.imageUrl} onChange={(e) => setForm(f => ({ ...f, imageUrl: e.target.value }))}
              placeholder="https://example.com/image.jpg"
              className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {isProduct && (
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Category</label>
                <input value={form.category} onChange={(e) => setForm(f => ({ ...f, category: e.target.value }))}
                  placeholder="e.g. Hair Care"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
              </div>
            )}
            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Badge</label>
              <input value={form.badge} onChange={(e) => setForm(f => ({ ...f, badge: e.target.value }))}
                placeholder="e.g. Bestseller"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
            </div>
          </div>

          {isProduct && (
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
              <span className="text-sm font-bold text-slate-700">In Stock</span>
              <button onClick={() => setForm(f => ({ ...f, inStock: !f.inStock }))}
                className={`relative w-10 h-[22px] rounded-full transition-colors ${form.inStock ? "bg-emerald-500" : "bg-slate-200"}`}>
                <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${form.inStock ? "left-[22px]" : "left-0.5"}`} />
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-5">
          <button onClick={onClose} className="flex-1 py-3 rounded-2xl border border-slate-200 text-sm font-bold text-slate-600 hover:border-slate-300 transition-all">Cancel</button>
          <button onClick={save} disabled={saving}
            className="flex-1 py-3 rounded-2xl bg-[#3956BC] text-white text-sm font-extrabold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50">
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save
          </button>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════ MAIN PAGE ═════════════════════════════════════ */

export default function WebsiteCardEditor() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [copied, setCopied] = useState(false);

  const [tab, setTab] = useState("theme");
  const [modal, setModal] = useState(null); // { mode: "add"|"edit", type: "product"|"service", item? }

  // Theme state (local, saved to server on click)
  const [settings, setSettings] = useState(null);

  const notify = (m) => { setToast(m); setTimeout(() => setToast(null), 2800); };

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/digital-card", { credentials: "same-origin", cache: "no-store" });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error);
      setData(d);
      setSettings(d.settings);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const saveSettings = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/digital-card", {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin",
        body: JSON.stringify({ type: "SAVE_SETTINGS", settings }),
      });
      if (!res.ok) throw new Error("Failed");
      await load();
      notify("Theme settings saved ✓");
    } catch { notify("Could not save — try again"); }
    finally { setSaving(false); }
  };

  const doItemAction = async (type, body) => {
    const res = await fetch("/api/digital-card", {
      method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin",
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("Failed");
    await load();
  };

  const publicUrl = data?.business?.slug
    ? `${typeof window !== "undefined" ? window.location.origin : ""}/p/${data.business.slug}`
    : "";

  const copyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
    notify("Link copied ✓");
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-4 animate-pulse">
        <div className="h-32 bg-white rounded-3xl border border-slate-200" />
        <div className="h-12 bg-white rounded-2xl border border-slate-200" />
        <div className="h-80 bg-white rounded-3xl border border-slate-200" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[60vh] grid place-items-center px-5">
        <div className="text-center">
          <AlertTriangle className="mx-auto text-rose-500 mb-4" size={30} />
          <p className="text-sm text-slate-500 mb-4">{error}</p>
          <button onClick={load} className="bg-slate-900 text-white text-sm font-bold px-5 py-3 rounded-xl">Retry</button>
        </div>
      </div>
    );
  }

  const biz = data?.business || {};
  const products = data?.products || [];
  const services = data?.services || [];

  const TABS = [
    { id: "theme",    label: "Theme",    icon: Palette,      badge: null },
    { id: "products", label: "Products", icon: ShoppingBag,  badge: products.length || null },
    { id: "services", label: "Services", icon: Zap,          badge: services.length || null },
    { id: "preview",  label: "Preview",  icon: Eye,          badge: null },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-16 space-y-5 animate-in fade-in duration-300">

      {/* Toast */}
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[300] bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-in slide-in-from-top-4">
          <CheckCircle2 size={13} className="text-emerald-400" /> {toast}
          <button onClick={() => setToast(null)} className="ml-1 opacity-50 hover:opacity-100"><X size={11} /></button>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <ItemModal
          mode={modal.mode}
          item={modal.item}
          itemType={modal.type}
          onClose={() => setModal(null)}
          onSave={async (payload) => {
            const isProduct = modal.type === "product";
            const type = payload.id
              ? (isProduct ? "UPSERT_PRODUCT" : "UPSERT_SERVICE")
              : (isProduct ? "UPSERT_PRODUCT" : "UPSERT_SERVICE");
            await doItemAction(type, { type, [isProduct ? "product" : "service"]: payload });
            notify(`${isProduct ? "Product" : "Service"} ${payload.id ? "updated" : "added"} ✓`);
          }}
        />
      )}

      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#1e2d6b] to-indigo-950 rounded-[2rem] p-6 sm:p-8 text-white shadow-2xl">
        <div className="absolute -right-16 -top-16 w-56 h-56 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest mb-3">
              <Globe size={10} /> Digital Card Studio
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Your Mini Business Website</h1>
            <p className="text-[13px] text-blue-100 font-medium mt-1.5 max-w-lg">
              Add products, services &amp; reviews. Copy the link and paste it in your Instagram bio, WhatsApp status or anywhere.
            </p>
          </div>

          {/* Live link copy */}
          <div className="shrink-0 space-y-2">
            <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-2xl px-3 py-2.5 backdrop-blur-sm max-w-[280px]">
              <LinkIcon size={13} className="text-blue-200 shrink-0" />
              <span className="text-[11px] font-bold text-blue-100 truncate flex-1">{publicUrl || "…"}</span>
              <button onClick={copyLink} className="shrink-0 text-white/70 hover:text-white transition-colors">
                {copied ? <Check size={14} className="text-emerald-300" /> : <Copy size={14} />}
              </button>
            </div>
            <div className="flex gap-2">
              <a href={publicUrl} target="_blank" rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-amber-400 text-slate-900 rounded-xl py-2.5 text-[11px] font-extrabold hover:bg-amber-300 transition-all active:scale-95">
                <Eye size={13} /> Preview
              </a>
              <button onClick={copyLink}
                className="flex-1 flex items-center justify-center gap-2 bg-white/15 border border-white/20 text-white rounded-xl py-2.5 text-[11px] font-bold hover:bg-white/25 transition-all active:scale-95">
                {copied ? <CheckCircle2 size={13} className="text-emerald-300" /> : <Share2 size={13} />}
                {copied ? "Copied" : "Copy Link"}
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        {data?.stats && (
          <div className="relative mt-4 flex flex-wrap gap-3">
            {[
              { label: "Products", value: products.length, icon: "🛍️" },
              { label: "Services", value: services.length, icon: "⚡" },
              { label: "Reviews shown", value: (data?.reviews?.length || 0), icon: "⭐" },
              { label: "Avg rating", value: data.stats.avgRating, icon: "📊" },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
                <span>{s.icon}</span>
                <span className="text-[11px] font-bold text-white">{s.value}</span>
                <span className="text-[10px] text-white/60">{s.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ─── TABS ─────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-1.5 flex gap-1">
        {TABS.map(({ id, label, icon: Icon, badge }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-extrabold transition-all ${tab === id ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}>
            <Icon size={14} />
            <span className="hidden sm:inline">{label}</span>
            {badge > 0 && (
              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full ${tab === id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"}`}>{badge}</span>
            )}
          </button>
        ))}
      </div>

      {/* ─── TAB: THEME ──────────────────────────────────────────────── */}
      {tab === "theme" && settings && (
        <div className="space-y-4">
          <Section title="🎨 Theme Style">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {THEMES.map((t) => (
                <button key={t.id} onClick={() => setSettings((s) => ({ ...s, theme: t.id }))}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border text-center transition-all ${settings.theme === t.id ? "border-[#3956BC] bg-blue-50 text-[#3956BC] shadow-sm" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}>
                  <span className="text-xl">{t.emoji}</span>
                  <span className="text-[10px] font-extrabold">{t.label}</span>
                  <span className="text-[8px] text-slate-400 leading-tight">{t.desc}</span>
                </button>
              ))}
            </div>
          </Section>

          <Section title="🎨 Colours">
            <div className="space-y-3">
              <ColorInput label="Primary / Brand" value={settings.primaryColor || "#3956BC"} onChange={(v) => setSettings((s) => ({ ...s, primaryColor: v }))} />
              <ColorInput label="Secondary / Dark" value={settings.secondaryColor || "#0f172a"} onChange={(v) => setSettings((s) => ({ ...s, secondaryColor: v }))} />
              <ColorInput label="Accent / CTA" value={settings.accentColor || "#f59e0b"} onChange={(v) => setSettings((s) => ({ ...s, accentColor: v }))} />
              <ColorInput label="Text" value={settings.textColor || "#0f172a"} onChange={(v) => setSettings((s) => ({ ...s, textColor: v }))} />
              <ColorInput label="Background" value={settings.bgColor || "#ffffff"} onChange={(v) => setSettings((s) => ({ ...s, bgColor: v }))} />
            </div>
          </Section>

          <Section title="✍️ Typography">
            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 block">Heading font</label>
              <div className="grid grid-cols-4 gap-2">
                {FONTS.map((f) => (
                  <button key={f} onClick={() => setSettings((s) => ({ ...s, headingFont: f }))}
                    style={{ fontFamily: `'${f}', sans-serif` }}
                    className={`py-2 rounded-xl border text-xs font-bold transition-all ${settings.headingFont === f ? "border-[#3956BC] bg-blue-50 text-[#3956BC]" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}>
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </Section>

          <Section title="📝 Hero Section">
            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Headline</label>
                <input value={settings.heroHeadline || ""} onChange={(e) => setSettings((s) => ({ ...s, heroHeadline: e.target.value }))}
                  placeholder={biz.businessName}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
              </div>
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Sub-line / tagline</label>
                <textarea value={settings.heroSubline || ""} onChange={(e) => setSettings((s) => ({ ...s, heroSubline: e.target.value }))}
                  placeholder={biz.description} rows={2}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
              </div>
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Hero background image URL (optional)</label>
                <input value={settings.heroBgUrl || ""} onChange={(e) => setSettings((s) => ({ ...s, heroBgUrl: e.target.value }))}
                  placeholder="https://example.com/background.jpg"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
              </div>
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1 block">Main CTA button label</label>
                <input value={settings.ctaLabel || "Get in Touch"} onChange={(e) => setSettings((s) => ({ ...s, ctaLabel: e.target.value }))}
                  placeholder="Get in Touch"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3956BC]/30" />
              </div>
            </div>
          </Section>

          <Section title="👁️ Sections visibility">
            <div className="space-y-3">
              {[
                ["showProducts",  "Products section"],
                ["showServices",  "Services section"],
                ["showReviews",   "Customer Reviews"],
                ["showContact",   "Contact details"],
                ["showHours",     "Business hours + Open/Closed"],
                ["showMap",       "Google Maps link"],
              ].map(([key, label]) => (
                <Toggle key={key} label={label} value={settings[key] !== false}
                  onChange={(v) => setSettings((s) => ({ ...s, [key]: v }))} />
              ))}
            </div>
          </Section>

          <button onClick={saveSettings} disabled={saving}
            className="w-full flex items-center justify-center gap-2 bg-[#3956BC] text-white py-4 rounded-2xl font-extrabold hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-blue-500/20">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? "Saving…" : "Save Theme"}
          </button>
        </div>
      )}

      {/* ─── TAB: PRODUCTS ───────────────────────────────────────────── */}
      {tab === "products" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold text-slate-900">Products</h2>
              <p className="text-[11px] text-slate-500 mt-0.5">Customers click "Buy Now" → order goes to your WhatsApp</p>
            </div>
            <button onClick={() => setModal({ mode: "add", type: "product" })}
              className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-extrabold hover:bg-black transition-all active:scale-95">
              <Plus size={14} /> Add Product
            </button>
          </div>

          {products.length === 0 ? (
            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-10 text-center">
              <Package size={32} className="mx-auto text-slate-300 mb-3" />
              <p className="font-bold text-slate-700 mb-1">No products yet</p>
              <p className="text-[11px] text-slate-400 mb-4">Add your first product and let customers order via WhatsApp</p>
              <button onClick={() => setModal({ mode: "add", type: "product" })}
                className="inline-flex items-center gap-2 bg-[#3956BC] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all active:scale-95">
                <Plus size={14} /> Add Product
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {products.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-4 flex items-center gap-4">
                  {p.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={p.imageUrl} alt={p.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center text-2xl shrink-0">🛍️</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-extrabold text-sm text-slate-900 truncate">{p.name}</p>
                      {p.badge && <span className="text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-100 px-1.5 py-0.5 rounded-full">{p.badge}</span>}
                      {!p.inStock && <span className="text-[9px] font-bold bg-rose-50 text-rose-500 border border-rose-100 px-1.5 py-0.5 rounded-full">Out of stock</span>}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">{p.description}</p>
                    <p className="text-sm font-extrabold text-[#3956BC] mt-1">₹{Number(p.price || 0).toLocaleString("en-IN")}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => setModal({ mode: "edit", type: "product", item: p })}
                      className="p-2 text-slate-400 hover:text-[#3956BC] transition-colors">
                      <Edit2 size={15} />
                    </button>
                    <button onClick={async () => { await doItemAction("DELETE_PRODUCT", { type: "DELETE_PRODUCT", id: p.id }); notify("Product deleted"); }}
                      className="p-2 text-slate-400 hover:text-rose-500 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── TAB: SERVICES ───────────────────────────────────────────── */}
      {tab === "services" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold text-slate-900">Services</h2>
              <p className="text-[11px] text-slate-500 mt-0.5">Customers click "Enquire" → enquiry goes to your WhatsApp</p>
            </div>
            <button onClick={() => setModal({ mode: "add", type: "service" })}
              className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-xl text-xs font-extrabold hover:bg-black transition-all active:scale-95">
              <Plus size={14} /> Add Service
            </button>
          </div>

          {services.length === 0 ? (
            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-10 text-center">
              <Zap size={32} className="mx-auto text-slate-300 mb-3" />
              <p className="font-bold text-slate-700 mb-1">No services yet</p>
              <p className="text-[11px] text-slate-400 mb-4">Add your services so customers can send an enquiry via WhatsApp</p>
              <button onClick={() => setModal({ mode: "add", type: "service" })}
                className="inline-flex items-center gap-2 bg-[#3956BC] text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all active:scale-95">
                <Plus size={14} /> Add Service
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {services.map((s) => (
                <div key={s.id} className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-4 flex items-center gap-4">
                  {s.imageUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={s.imageUrl} alt={s.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-violet-50 flex items-center justify-center text-2xl shrink-0">⚡</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-extrabold text-sm text-slate-900 truncate">{s.name}</p>
                      {s.badge && <span className="text-[9px] font-bold bg-violet-50 text-violet-700 border border-violet-100 px-1.5 py-0.5 rounded-full">{s.badge}</span>}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">{s.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {s.price != null ? (
                        <p className="text-sm font-extrabold text-[#3956BC]">
                          <span className="text-[10px] font-semibold text-slate-400 mr-1">{s.priceLabel}</span>
                          ₹{Number(s.price).toLocaleString("en-IN")}
                        </p>
                      ) : (
                        <p className="text-[11px] text-slate-400 font-semibold">Call for price</p>
                      )}
                      {s.duration && <span className="text-[10px] text-slate-400">· {s.duration}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => setModal({ mode: "edit", type: "service", item: s })}
                      className="p-2 text-slate-400 hover:text-[#3956BC] transition-colors">
                      <Edit2 size={15} />
                    </button>
                    <button onClick={async () => { await doItemAction("DELETE_SERVICE", { type: "DELETE_SERVICE", id: s.id }); notify("Service deleted"); }}
                      className="p-2 text-slate-400 hover:text-rose-500 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── TAB: PREVIEW ─────────────────────────────────────────────── */}
      {tab === "preview" && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-extrabold text-slate-900">Live preview</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">Your digital card is live at this URL</p>
              </div>
              <a href={publicUrl} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 bg-[#3956BC] text-white px-4 py-2.5 rounded-xl text-xs font-extrabold hover:bg-blue-700 transition-all active:scale-95">
                <ExternalLink size={13} /> Open Live
              </a>
            </div>

            {/* Inline iframe preview */}
            {publicUrl && (
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 shadow-inner bg-slate-100" style={{ height: "600px" }}>
                <iframe src={publicUrl} title="Digital Card Preview" className="w-full h-full border-0 rounded-2xl" />
              </div>
            )}
          </div>

          {/* Share links section */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-5 text-white border border-slate-700">
            <h3 className="font-extrabold mb-1">Share this link</h3>
            <p className="text-[11px] text-slate-400 mb-4">Paste it in your Instagram bio, send it on WhatsApp or add to any platform</p>

            <div className="flex items-center gap-2 bg-white/10 border border-white/10 rounded-2xl px-4 py-3 mb-4">
              <Globe size={14} className="text-blue-300 shrink-0" />
              <span className="text-[12px] font-bold text-white flex-1 truncate">{publicUrl}</span>
              <button onClick={copyLink} className="shrink-0 text-white/60 hover:text-white transition-colors">
                {copied ? <Check size={15} className="text-emerald-300" /> : <Copy size={15} />}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "WhatsApp Bio", icon: MessageCircle, color: "bg-emerald-500", url: `https://wa.me/?text=${encodeURIComponent(`Hi! Visit my business page: ${publicUrl}`)}` },
                { label: "Instagram Bio", icon: Globe, color: "bg-gradient-to-r from-pink-500 to-rose-500", action: copyLink, note: "Copy first →" },
                { label: "Share link", icon: Share2, color: "bg-violet-500", action: () => navigator.share?.({ url: publicUrl }) },
              ].map(({ label, icon: Icon, color, url, action, note }) => (
                <button key={label}
                  onClick={url ? () => window.open(url, "_blank") : action}
                  className={`${color} flex flex-col items-center gap-1.5 py-3 rounded-2xl text-white text-[10px] font-extrabold shadow-lg hover:opacity-90 transition-all active:scale-95`}>
                  <Icon size={18} />
                  {label}
                  {note && <span className="text-[8px] opacity-70">{note}</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
