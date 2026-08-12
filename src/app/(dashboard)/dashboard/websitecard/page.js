"use client";

/*
 * DIGITAL CARD EDITOR — Dashboard
 * ─────────────────────────────────────────────────────────────────────────────
 * Tabs: Theme · Products · Services · Preview | Enquiries
 * Uses user's stored design (settings) and business type to adapt layout.
 * Root page: /dashboard/websitecard
 * ├─ Products tab  → for Product Based / Both businesses
 * ├─ Services tab  → for Service Based / Both businesses
 * └─ Enquiries tab → shows WhatsApp orders/enquiries
 * Public card lives at /p/[slug]
 * API: /api/digital-card
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { useState, useEffect, useCallback } from "react";
import {
  Copy, CheckCircle2, ExternalLink, RefreshCw, AlertTriangle, Loader2,
  Plus, Trash2, Edit2, Save, X, Eye, Palette, ShoppingBag, Zap,
  Globe, Share2, ChevronRight, Inbox, Package, Star, MessageCircle,
  Clock, Check, Link as LinkIcon, Filter, Box,
} from "lucide-react";

const THEMES = [
  { id: "modern",  label: "Modern",  emoji: "✨", desc: "Rounded cards" },
  { id: "minimal", label: "Minimal", emoji: "🪶", desc: "Clean + subtle" },
  { id: "bold",    label: "Bold",    emoji: "⚡", desc: "High contrast" },
  { id: "glass",   label: "Glass",   emoji: "💎", desc: "Glassmorphism" },
  { id: "nature",  label: "Nature",  emoji: "🌿", desc: "Forest green" },
];

const FONTS = ["Poppins","Inter","Sora","Roboto","Lato","Montserrat","Nunito","DM Sans"];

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

/* ─── Live Preview Panel (reused by Theme & Preview tabs) ──────────────────
   Shows the actual public site in an iframe. Captures live settings/theme
   changes and refreshes so colour/font updates appear instantly. ────────── */
function LivePreviewPanel({ publicUrl, settings, previewKey, onRefresh, externalRef }) {
  if (!publicUrl) return (
    <div className="bg-slate-50 rounded-2xl border border-dashed border-slate-200 grid place-items-center p-10 text-center text-xs text-slate-400">
      Set a business slug in Settings to preview.
    </div>
  );

  const params = new URLSearchParams({
    theme: settings?.theme || "modern",
    p: settings?.primaryColor || "#3956BC",
    a: settings?.accentColor || "#f59e0b",
    bg: settings?.bgColor || "#ffffff",
    t: settings?.textColor || "#0f172a",
    r: previewKey || 0,
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden relative flex flex-col shadow-sm" style={{ height: "100%", minHeight: "520px" }}>
      {/* Toolbar */}
      <div className="flex items-center gap-2 bg-slate-50 border-b border-slate-200 px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-rose-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-emerald-400" />
        </div>
        <div className="flex-1 mx-2 text-center text-[10px] font-semibold text-slate-400 truncate">{publicUrl}</div>
        <button onClick={onRefresh}
          className="inline-flex items-center gap-1 text-[10px] font-bold text-[#3956BC] bg-blue-50 hover:bg-blue-100 rounded-lg px-2.5 py-1.5 transition-all active:scale-95">
          <RefreshCw size={11} /> Refresh
        </button>
        <a href={`${publicUrl}?live=1`} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-50 hover:bg-slate-100 rounded-lg px-2.5 py-1.5 transition-all active:scale-95">
          <ExternalLink size={11} /> Open
        </a>
      </div>

      {/* Full-width responsive preview — acts like viewing the real site in a browser. */}
      <div className="flex-1 bg-slate-100 p-3 sm:p-4 overflow-hidden">
        <div className="w-full h-full rounded-lg overflow-hidden border border-slate-200 shadow-inner bg-white" style={{ minHeight: "480px" }}>
          <iframe
            key={params.toString()}
            src={`${publicUrl}?live=1`}
            title="Live Preview"
            className="w-full h-full border-0"
            style={{ width: "100%", height: "100%", minHeight: "480px" }}
          />
        </div>
      </div>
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
                Price {!isProduct && "(blank = call for price)"}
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
            {form.imageUrl && <img src={form.imageUrl} alt="" className="mt-2 h-24 w-full object-cover rounded-xl" onError={(e)=>e.target.style.display='none'} />}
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
  const [livePreviewKey, setLivePreviewKey] = useState(0);

  const [tab, setTab] = useState("theme");
  const [modal, setModal] = useState(null); // { mode: "add"|"edit", type: "product"|"service", item? }

  const [settings, setSettings] = useState(null);
  const [bizType, setBizType] = useState("Service Based");

  const notify = (m) => { setToast(m); setTimeout(() => setToast(null), 2800); };

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch("/api/digital-card", { credentials: "same-origin", cache: "no-store" });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || "Failed to load");
      setData(d);
      setSettings(d.settings);
      setBizType(d.business?.businessType || "Service Based");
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

  const saveBusiness = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/digital-card", {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin",
        body: JSON.stringify({ type: "SAVE_BUSINESS", businessType: bizType }),
      });
      if (!res.ok) throw new Error("Failed");
      await load();
      notify("Business type saved ✓");
    } catch { notify("Could not save — try again"); }
    finally { setSaving(false); }
  };

  const doItemAction = async (type, payload) => {
    const res = await fetch("/api/digital-card", {
      method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin",
      body: JSON.stringify({ type, ...payload }),
    });
    if (!res.ok) throw new Error("Failed");
    await load();
  };

  const saveItem = async (itemType, item) => {
    const type = itemType === "product" ? "UPSERT_PRODUCT" : "UPSERT_SERVICE";
    const key = itemType === "product" ? "product" : "service";
    await doItemAction(type, { [key]: item });
    notify(`${itemType === "product" ? "Product" : "Service"} ${item.id ? "updated" : "added"} ✓`);
  };

  const deleteItem = async (itemType, id) => {
    await doItemAction(itemType === "product" ? "DELETE_PRODUCT" : "DELETE_SERVICE", { id });
    notify(`${itemType === "product" ? "Product" : "Service"} deleted`);
  };

  const markSeen = async (id) => {
    await doItemAction("MARK_ENQUIRY", { id, status: "seen" });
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
  const enquiries = data?.enquiries || [];
  const newEnquiries = enquiries.filter((e) => e.status === "new").length;

  // Business-type-driven layout
  const isServiceActive = ["Service Based", "Both"].includes(biz.businessType);
  const isProductActive = ["Product Based", "Both"].includes(biz.businessType);

  const TABS = [
    { id: "theme",     label: "Theme",    icon: Palette },
    ...(isProductActive ? [{ id: "products", label: "Products", icon: ShoppingBag, count: products.length }] : []),
    ...(isServiceActive ? [{ id: "services", label: "Services", icon: Zap, count: services.length }] : []),
    { id: "preview",   label: "Preview",  icon: Eye },
    { id: "enquiries", label: `Enquiries${newEnquiries ? ` (${newEnquiries})` : ""}`, icon: Inbox },
  ];

  return (
    <div className="max-w-8xl mx-auto px-4 sm:px-6 pb-16 space-y-5 animate-in fade-in duration-300">
      {toast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[300] bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 animate-in slide-in-from-top-4">
          <CheckCircle2 size={13} className="text-emerald-400" /> {toast}
          <button onClick={() => setToast(null)} className="ml-1 opacity-50 hover:opacity-100"><X size={11} /></button>
        </div>
      )}

      {modal && (   
        <ItemModal
          mode={modal.mode}
          item={modal.item}
          itemType={modal.type}
          onClose={() => setModal(null)}
          onSave={(payload) => saveItem(modal.type, payload)}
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
              {biz.businessType === "Product Based"
                ? "Mini e-commerce store — customers browse products and order via WhatsApp."
                : biz.businessType === "Both"
                ? "Products + Services in one — order products and enquire about services via WhatsApp."
                : "Showcase your services — customers send enquiries straight to WhatsApp."}
            </p>
            <div className="inline-flex items-center gap-1.5 mt-3 text-[10px] font-bold bg-white/10 border border-white/15 rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Business type:
              <span className="text-amber-300">{biz.businessType || "Service Based"}</span>
            </div>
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
              <button onClick={copyLink} className="flex-1 flex items-center justify-center gap-2 bg-white/15 border border-white/20 text-white rounded-xl py-2.5 text-[11px] font-bold hover:bg-white/25 transition-all active:scale-95">
                {copied ? <CheckCircle2 size={13} className="text-emerald-300" /> : <Share2 size={13} />}
                {copied ? "Copied" : "Copy Link"}
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="relative mt-4 flex flex-wrap gap-3">
          {[
            { label: "Products", value: products.length, icon: "🛍️", show: isProductActive },
            { label: "Services", value: services.length, icon: "⚡", show: isServiceActive },
            { label: "Reviews", value: data?.reviews?.length || 0, icon: "⭐", show: true },
            { label: "New enquiries", value: newEnquiries, icon: "🔔", show: true },
          ].filter((s) => s.show).map((s) => (
            <div key={s.label} className="bg-white/10 border border-white/10 rounded-xl px-3 py-2 flex items-center gap-2">
              <span>{s.icon}</span>
              <span className="text-[11px] font-bold text-white">{s.value}</span>
              <span className="text-[10px] text-white/60">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── TABS ─────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200/60 shadow-sm p-1.5 flex gap-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {TABS.map(({ id, label, icon: Icon, count }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`shrink-0 flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-extrabold transition-all ${tab === id ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}>
            <Icon size={14} />
            <span className="hidden sm:inline">{label}</span>
            {typeof count === "number" && count > 0 && (
              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full ${tab === id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"}`}>{count}</span>
            )}
          </button>
        ))}
      </div>

      {/* ─── TAB: THEME ──────────────────────────────────────────────── */}
      {tab === "theme" && settings && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {/* LEFT: Playground / controls */}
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

          <Section title="🏢 Business Type">
            <p className="text-[11px] font-medium text-slate-500 -mt-1 leading-relaxed">
              Determines what the website focuses on. Service → services + enquire. Product → products + buy. Both → both included.
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "Service Based", emoji: "🛠️", desc: "Services + enquire" },
                { id: "Product Based", emoji: "🛍️", desc: "Products + buy" },
                { id: "Both", emoji: "🧩", desc: "Products + services" },
              ].map((t) => (
                <button key={t.id} onClick={() => { setBizType(t.id); setSettings((s) => ({ ...s, _pendingBizType: t.id })); }}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border text-center transition-all ${bizType === t.id ? "border-[#3956BC] bg-blue-50 text-[#3956BC] shadow-sm" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}>
                  <span className="text-xl">{t.emoji}</span>
                  <span className="text-[10px] font-extrabold">{t.id}</span>
                  <span className="text-[8px] text-slate-400 leading-tight">{t.desc}</span>
                </button>
              ))}
            </div>
            <button onClick={saveBusiness} disabled={saving || bizType === data?.business?.businessType}
              className="mt-3 w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-2xl font-extrabold hover:bg-black transition-all active:scale-95 disabled:opacity-40">
              <Save size={14} /> {bizType === data?.business?.businessType ? "Current type saved ✓" : "Save Business Type"}
            </button>
          </Section>

          <button onClick={saveSettings} disabled={saving}
            className="w-full flex items-center justify-center gap-2 bg-[#3956BC] text-white py-4 rounded-2xl font-extrabold hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-blue-500/20">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? "Saving…" : "Save Theme"}
          </button>
          </div>

          {/* RIGHT: Live preview (sticky on desktop, below on mobile) */}
          <div className="lg:sticky lg:top-4 h-fit">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5 px-1">
              <Eye size={11} /> Live preview — changes apply instantly
            </p>
            <LivePreviewPanel
              publicUrl={publicUrl}
              settings={settings}
              previewKey={livePreviewKey}
              onRefresh={() => setLivePreviewKey((k) => k + 1)}
            />
          </div>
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
                  {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="w-14 h-14 rounded-xl object-cover shrink-0" /> : <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center text-2xl shrink-0">🛍️</div>}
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
                    <button onClick={() => setModal({ mode: "edit", type: "product", item: p })} className="p-2 text-slate-400 hover:text-[#3956BC] transition-colors"><Edit2 size={15} /></button>
                    <button onClick={() => deleteItem("product", p.id)} className="p-2 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 size={15} /></button>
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
                  {s.imageUrl ? <img src={s.imageUrl} alt={s.name} className="w-14 h-14 rounded-xl object-cover shrink-0" /> : <div className="w-14 h-14 rounded-xl bg-violet-50 flex items-center justify-center text-2xl shrink-0">⚡</div>}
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
                      ) : <p className="text-[11px] text-slate-400 font-semibold">Call for price</p>}
                      {s.duration && <span className="text-[10px] text-slate-400">· {s.duration}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => setModal({ mode: "edit", type: "service", item: s })} className="p-2 text-slate-400 hover:text-[#3956BC] transition-colors"><Edit2 size={15} /></button>
                    <button onClick={() => deleteItem("service", s.id)} className="p-2 text-slate-400 hover:text-rose-500 transition-colors"><Trash2 size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── TAB: PREVIEW ─────────────────────────────────────────────── */}
      {tab === "preview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {/* LEFT: quick playground (instant preview of theme changes) */}
          <div className="space-y-4">
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-5">
              <h3 className="font-extrabold text-slate-900 mb-1">Preview playground</h3>
              <p className="text-[11px] text-slate-500 mb-4">Adjust these and watch the preview on the right update instantly</p>

              <div className="space-y-4">
                <Section title="🎨 Colours (live)">
                  <div className="space-y-3">
                    <ColorInput label="Primary" value={settings?.primaryColor || "#3956BC"} onChange={(v) => setSettings((s) => ({ ...s, primaryColor: v }))} />
                    <ColorInput label="Accent" value={settings?.accentColor || "#f59e0b"} onChange={(v) => setSettings((s) => ({ ...s, accentColor: v }))} />
                    <ColorInput label="Background" value={settings?.bgColor || "#ffffff"} onChange={(v) => setSettings((s) => ({ ...s, bgColor: v }))} />
                  </div>
                </Section>

                <Section title="🖼️ Theme">
                  <div className="grid grid-cols-3 gap-2">
                    {THEMES.map((t) => (
                      <button key={t.id} onClick={() => setSettings((s) => ({ ...s, theme: t.id }))}
                        className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border text-center transition-all ${settings?.theme === t.id ? "border-[#3956BC] bg-blue-50 text-[#3956BC]" : "border-slate-200 text-slate-600"}`}>
                        <span className="text-lg">{t.emoji}</span>
                        <span className="text-[9px] font-extrabold">{t.label}</span>
                      </button>
                    ))}
                  </div>
                </Section>

                <Section title="📝 Text (live)">
                  <input value={settings?.heroHeadline || ""} onChange={(e) => setSettings((s) => ({ ...s, heroHeadline: e.target.value }))}
                    placeholder={biz.businessName} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none" />
                </Section>

                <button onClick={saveSettings} disabled={saving}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3.5 rounded-2xl font-extrabold hover:bg-black transition-all active:scale-95 disabled:opacity-50">
                  {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Live preview */}
          <div className="lg:sticky lg:top-4 h-fit">
            <LivePreviewPanel
              publicUrl={publicUrl}
              settings={settings}
              previewKey={livePreviewKey}
              onRefresh={() => setLivePreviewKey((k) => k + 1)}
            />
          </div>
        </div>
      )}

      {/* ─── TAB: ENQUIRIES ───────────────────────────────────────────── */}
      {tab === "enquiries" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-extrabold text-slate-900">Customer Enquiries &amp; Orders</h2>
              <p className="text-[11px] text-slate-500 mt-0.5">All go straight to your WhatsApp too</p>
            </div>
            {newEnquiries > 0 && <span className="text-[10px] font-black bg-rose-100 text-rose-600 border border-rose-200 px-2.5 py-1 rounded-full">{newEnquiries} new</span>}
          </div>
          {enquiries.length === 0 ? (
            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-10 text-center">
              <Inbox size={32} className="mx-auto text-slate-300 mb-3" />
              <p className="font-bold text-slate-700 mb-1">No enquiries yet</p>
              <p className="text-[11px] text-slate-400">When customers contact you via your digital card, their messages appear here.</p>
            </div>
          ) : (
            enquiries.map((e) => (
              <div key={e.id} className={`rounded-2xl p-4 border transition-all ${e.status === "new" ? "border-amber-200 bg-amber-50/60" : "border-slate-100 bg-slate-50/60"}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${e.type === "order" ? "bg-blue-100 text-blue-700" : "bg-violet-100 text-violet-700"}`}>{e.type}</span>
                      <span className="text-xs font-extrabold text-slate-900">{e.itemName}</span>
                      {e.status === "new" && <span className="text-[8px] font-black bg-rose-100 text-rose-600 rounded-full px-2 py-0.5">NEW</span>}
                    </div>
                    <p className="text-[11px] font-medium text-slate-500 mt-1">{e.customerName} · {e.customerPhone}</p>
                    {e.message && <p className="text-[12px] text-slate-600 mt-1.5 leading-relaxed">{e.message}</p>}
                  </div>
                  <div className="flex flex-col gap-1.5 shrink-0">
                    <a href={`https://wa.me/${e.customerPhone.replace(/[^\d]/g, "")}`} target="_blank" rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-500 text-white px-3 py-2 rounded-xl text-[10px] font-bold hover:bg-emerald-600 transition-all active:scale-95">
                      Reply
                    </a>
                    {e.status === "new" && (
                      <button onClick={() => markSeen(e.id)} className="text-[9px] font-bold text-slate-400 hover:text-slate-600 transition-colors">Mark seen</button>
                    )}
                  </div>
                </div>
                <p className="text-[9px] text-slate-300 font-bold mt-2">{new Date(e.createdAt).toLocaleString()}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
