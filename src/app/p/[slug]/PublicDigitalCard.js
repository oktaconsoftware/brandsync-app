"use client";

import { useState } from "react";
import {
  Phone, MessageCircle, Globe, Mail, MapPin, Clock, Star, ShieldCheck,
  Share2, Copy, Check, ExternalLink, X, CheckCircle2,
  Home, Package, Wrench, Info, Camera, Users, Gift,
  ShoppingBag, Sparkles, Zap, ChevronRight, ChevronLeft, Eye,
  Loader2,
} from "lucide-react";

/* ═══════════════════ SVG ICONS ════════════════════════════════════════════ */

const WaIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
);

const IgIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

/* ═══════════════════ HELPERS ═════════════════════════════════════════════ */

function Stars({ count = 5, size = 12, className = "" }) {
  return (
    <div className={`flex gap-0.5 ${className}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= count ? "text-amber-400 fill-amber-400" : "text-slate-300 fill-slate-300"}
        />
      ))}
    </div>
  );
}

/* ═══════════════════ PUBLIC CARD (accepts flat props or data object) ═════ */

export default function PublicDigitalCard(props) {
  // Support both flat props and wrapped `data` object
  const {
    business: bizProp, settings: settingsProp,
    products: productsProp, services: servicesProp,
    reviews: reviewsProp, stats: statsProp,
  } = props.data || props;

  const business = bizProp || {};
  const settings = settingsProp || {};
  const products = productsProp || [];
  const services = servicesProp || [];
  const reviews  = reviewsProp || [];
  const stats    = statsProp || {};

  /* ── theme tokens ─────────────────────────────────────────────────── */
  const p      = settings.primaryColor   || business.brandColor || "#3956BC";
  const sec    = settings.secondaryColor || "#0f172a";
  const accent = settings.accentColor    || "#f59e0b";
  const text   = settings.textColor      || "#0f172a";
  const bg     = settings.bgColor        || "#ffffff";
  const theme  = settings.theme          || "modern";
  const font   = `'${settings.headingFont || "Poppins"}', sans-serif`;

  const isServiceActive = ["Service Based", "Both"].includes(business.businessType);
  const isProductActive = ["Product Based", "Both"].includes(business.businessType);

  /* ── layout tokens per theme ──────────────────────────────────────── */
  const T = {
    modern:  { r: "1.25rem", heroR: "1.5rem", heroText: "white",  btnR: "1rem",   navBg: bg,       cardShadow: "shadow-md", heroBg: `linear-gradient(135deg,${p} 0%,${sec} 100%)` },
    minimal: { r: "0.75rem", heroR: "0.75rem",heroText: "white",  btnR: "0.5rem", navBg: bg,       cardShadow: "shadow-sm", heroBg: `${p}` },
    bold:    { r: "0.5rem",  heroR: "0.5rem", heroText: "white",  btnR: "0.25rem",navBg: sec,      cardShadow: "shadow-xl", heroBg: sec },
    glass:   { r: "1.5rem",  heroR: "2rem",   heroText: "white",  btnR: "1.25rem",navBg: "rgba(255,255,255,.75)", cardShadow: "shadow-lg", heroBg: `linear-gradient(135deg,${sec} 0%,${p} 100%)` },
    nature:  { r: "1rem",    heroR: "1.25rem",heroText: "white",  btnR: "9999px", navBg: "#f0fdf4",cardShadow: "shadow-md", heroBg: "linear-gradient(135deg,#166534 0%,#14532d 100%)" },
  }[theme] || {};

  /* ── state ────────────────────────────────────────────────────────── */
  const [activeTab, setActiveTab]   = useState("home");
  const [modal, setModal]           = useState(null); // { item, isOrder }
  const [form, setForm]             = useState({ name: "", phone: "", message: "" });
  const [sending, setSending]       = useState(false);
  const [sent, setSent]             = useState(false);
  const [copied, setCopied]         = useState(false);
  const [serviceModal, setServiceModal] = useState(null);

  /* ── nav items (always reflects business type) ─────────────────────── */
  const navItems = [
    { id: "home", label: "Home", icon: Home },
    ...(isProductActive && settings.showProducts !== false && products.length ? [{ id: "products", label: "Shop", icon: ShoppingBag }] : []),
    ...(isServiceActive && settings.showServices !== false && services.length ? [{ id: "services", label: "Services", icon: Zap }] : []),
    ...(settings.showReviews !== false && reviews.length ? [{ id: "reviews", label: "Reviews", icon: Star }] : []),
    ...(settings.showContact !== false ? [{ id: "contact", label: "Contact", icon: Users }] : []),
  ];

  /* ── data helpers ──────────────────────────────────────────────────── */
  const headline = settings.heroHeadline || business.businessName;
  const subline  = settings.heroSubline || business.description || "";
  const avgRating = stats?.avgRating || (reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "5.0");
  const publicUrl = typeof window !== "undefined" ? `${window.location.origin}/p/${business.slug}` : "";

  const copyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildWaUrl = (item, isOrder) => {
    const lines = isOrder
      ? [`Hi ${business.businessName}! I'd like to order:`, `*${item.name}*`, item.price != null ? `Price: ₹${Number(item.price).toLocaleString("en-IN")}` : ""]
      : [`Hi ${business.businessName}! I'm enquiring about:`, `*${item.name}*`, item.price != null ? `Price: ₹${Number(item.price).toLocaleString("en-IN")}` : ""];
    lines.push("", `Name: ${form.name}`, `Phone: ${form.phone}`);
    if (form.message) lines.push(`Note: ${form.message}`);
    return `https://wa.me/${(business.whatsappNumber || "").replace(/[^\d]/g, "")}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`;
  };

  const submitModal = async (item, isOrder) => {
    if (!form.name.trim() || !form.phone.trim()) return;
    setSending(true);
    try {
      await fetch("/api/digital-card/enquiry", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: business.slug, itemType: item._type || (isOrder ? "product" : "service"),
          itemId: item.id, itemName: item.name,
          customerName: form.name, customerPhone: form.phone,
          message: form.message, type: isOrder ? "order" : "enquiry",
        }),
      });
      window.open(buildWaUrl(item, isOrder), "_blank");
      setSent(true);
      setTimeout(() => { setSent(false); setModal(null); setForm({ name: "", phone: "", message: "" }); }, 3200);
    } finally { setSending(false); }
  };

  const heroBg = settings.heroBgUrl
    ? `url(${settings.heroBgUrl}) center/cover`
    : T.heroBg;

  /* ═══════════════════════ RENDER ══════════════════════════════════════ */

  return (
    <div className="min-h-screen" style={{ background: bg, color: text, fontFamily: font }}>

      {/* ── TOP NAVBAR (desktop + tablet) ─────────────────────────────── */}
      <nav className="sticky top-0 z-50 backdrop-blur-2xl border-b shadow-sm pt-[var(--safe-area-top)]" style={{ backgroundColor: T.navBg + "f0", borderColor: p + "12" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
          {/* Brand */}
          <div className="flex items-center shrink-0" onClick={() => setActiveTab("home")} style={{ cursor: "pointer" }}>
            {business.logoUrl ? (
              <img src={business.logoUrl} className="h-8 sm:h-10 w-auto max-w-[150px] object-contain" alt={business.businessName} />
            ) : (
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black shadow-sm" style={{ background: `linear-gradient(135deg,${p},${p}cc)`, color: "#fff" }}>
                {business.businessName?.[0] || "B"}
              </div>
            )}
          </div>

          {/* Desktop nav pills */}
          <div className="hidden sm:flex items-center gap-1 p-1">
            {navItems.map((n) => {
              const Icon = n.icon;
              const active = activeTab === n.id;
              return (
                <button key={n.id} onClick={() => setActiveTab(n.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-[11px] font-bold transition-all ${active ? "shadow-sm" : "hover:opacity-70"}`}
                  style={{ background: active ? p : "transparent", color: active ? "#fff" : text }}>
                  {Icon && <Icon size={13} className={active ? "" : "opacity-50"} />}
                  {n.label}
                </button>
              );
            })}
          </div>

          {/* Quick actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={copyLink} className="p-2 rounded-full hover:bg-slate-100 transition-colors" title="Copy link">
              {copied ? <Check size={14} className="text-emerald-500" /> : <Share2 size={14} style={{ color: text }} />}
            </button>
            {business.whatsappNumber && (
              <a href={`https://wa.me/${business.whatsappNumber.replace(/[^\d]/g, "")}`} target="_blank" rel="noreferrer"
                className="hidden md:flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-[11px] font-extrabold shadow-md hover:-translate-y-0.5 transition-transform"
                style={{ background: p, color: "#fff" }}>
                <WaIcon size={14} /> Message Us
              </a>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-24 sm:pb-8">

        {/* ── HERO ─────────────────────────────────────────────────────── */}
        <section className={`relative overflow-hidden my-4 ${T.cardShadow} p-6 sm:p-10 flex items-center`} style={{ background: heroBg, borderRadius: T.heroR, minHeight: "240px" }}>
          <div className="absolute inset-0 bg-black/30 rounded-[inherit]" />
          <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-6 w-full">
            <div className="w-24 sm:w-36 shrink-0 flex items-center justify-center sm:justify-start">
              {business.logoUrl ? (
                <img src={business.logoUrl} className="w-full h-auto max-h-[100px] sm:max-h-[120px] object-contain drop-shadow-md" alt={business.businessName} />
              ) : (
                <span className="text-5xl sm:text-6xl font-black text-white drop-shadow-md">{business.businessName?.[0] || "B"}</span>
              )}
            </div>
            <div className="text-center sm:text-left flex-1 min-w-0">
              <h1 className="text-white font-black tracking-tight text-xl sm:text-3xl drop-shadow-lg leading-tight">{headline}</h1>
              <p className="text-white/90 font-bold text-xs sm:text-sm mt-1.5 drop-shadow-sm">
                {business.category}{business.city ? ` · ${business.city}` : ""}{business.openTime ? ` · ${business.openTime}–${business.closeTime}` : ""}
              </p>
              {subline && <p className="text-white/80 font-medium text-xs sm:text-[13px] mt-2 leading-relaxed max-w-xl drop-shadow-sm">{subline}</p>}
              {settings.showReviews !== false && reviews.length > 0 && (
                <div className="inline-flex items-center gap-2 mt-3.5 bg-black/30 border border-white/10 rounded-full px-3.5 py-1.5 backdrop-blur-md">
                  <Stars count={Math.round(Number(avgRating))} size={12} />
                  <div className="w-px h-3 bg-white/20" />
                  <span className="text-white text-[11px] font-bold">{avgRating}</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── CONTENT ──────────────────────────────────────────────────── */}
        <main className="space-y-4">

          {/* HOME */}
          {activeTab === "home" && (
            <div className="space-y-4">
              {/* Primary CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${(business.whatsappNumber || "").replace(/[^\d]/g, "")}?text=${encodeURIComponent(`Hi ${business.businessName}! I found you via your digital card.`)}`}
                  target="_blank" rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-black text-white shadow-lg active:scale-95 transition-transform"
                  style={{ background: "#25d366", borderRadius: T.btnR }}
                >
                  <WaIcon size={17} /> {settings.ctaLabel || "Get in Touch"}
                </a>
                {business.businessPhone && (
                  <a href={`tel:${business.businessPhone}`}
                    className="flex items-center justify-center gap-2 px-5 py-4 rounded-2xl text-sm font-black text-white shadow-lg active:scale-95 transition-transform"
                    style={{ background: p, borderRadius: T.btnR }}>
                    <Phone size={15} /> Call Now
                  </a>
                )}
              </div>

              {/* Social quick-links */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {business.whatsappNumber && (
                  <a href={`https://wa.me/${business.whatsappNumber.replace(/[^\d]/g, "")}`} target="_blank" rel="noreferrer"
                    className="flex flex-col items-center gap-1.5 py-4 rounded-2xl border transition-all active:scale-95"
                    style={{ borderColor: p + "30", background: p + "08", borderRadius: T.r }}>
                    <WaIcon size={16} /><span className="text-[10px] sm:text-[11px] font-bold">WhatsApp</span>
                  </a>
                )}
                {business.instagramUrl && (
                  <a href={business.instagramUrl} target="_blank" rel="noreferrer"
                    className="flex flex-col items-center gap-1.5 py-4 rounded-2xl border transition-all active:scale-95"
                    style={{ borderColor: p + "30", background: p + "08", borderRadius: T.r }}>
                    <IgIcon size={16} /><span className="text-[10px] sm:text-[11px] font-bold">Instagram</span>
                  </a>
                )}
                {business.googleReviewUrl && (
                  <a href={business.googleReviewUrl} target="_blank" rel="noreferrer"
                    className="flex flex-col items-center gap-1.5 py-4 rounded-2xl border transition-all active:scale-95"
                    style={{ borderColor: p + "30", background: p + "08", borderRadius: T.r }}>
                    <Star size={16} /><span className="text-[10px] sm:text-[11px] font-bold">Review</span>
                  </a>
                )}
              </div>

              {/* About */}
              {business.description && settings.showContact !== false && (
                <div className="p-4 sm:p-5 rounded-2xl border" style={{ borderColor: p + "25", background: p + "08", borderRadius: T.r }}>
                  <h2 className="text-sm sm:text-base font-black mb-2 flex items-center gap-2" style={{ color: p }}><Info size={15} /> About</h2>
                  <p className="text-xs sm:text-[13px] leading-relaxed opacity-80">{business.description}</p>
                </div>
              )}

              {/* Products preview */}
              {isProductActive && settings.showProducts !== false && products.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-sm sm:text-base font-black flex items-center gap-2" style={{ color: p }}><ShoppingBag size={15} /> Products</h2>
                    <button onClick={() => setActiveTab("products")} className="text-[11px] font-bold opacity-60">View all →</button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {products.slice(0, 4).map((item) => (
                      <div key={item.id} className="rounded-2xl overflow-hidden border text-left transition-all active:scale-95 hover:shadow-md"
                        style={{ borderColor: p + "25", background: bg, borderRadius: T.r }}>
                        {item.imageUrl ? (
                          <img src={item.imageUrl} className="w-full h-24 sm:h-28 object-cover" alt={item.name} />
                        ) : (
                          <div className="h-24 bg-slate-100 flex items-center justify-center"><Package size={20} className="text-slate-400" /></div>
                        )}
                        <div className="p-2.5 sm:p-3">
                          {item.badge && <span className="text-[8px] font-bold px-1.5 py-0.5 rounded-full mb-1 inline-block" style={{ background: accent, color: "#fff" }}>{item.badge}</span>}
                          <p className="text-[11px] sm:text-xs font-bold leading-tight">{item.name}</p>
                          <p className="text-[11px] sm:text-xs font-black mt-0.5" style={{ color: p }}>₹{Number(item.price || 0).toLocaleString("en-IN")}</p>
                          <button onClick={() => { setModal({ item: { _type: "product", ...item }, isOrder: true }); setSent(false); }}
                            className="mt-2 w-full py-2 rounded-xl text-[9px] font-black text-white active:scale-95 transition-transform"
                            style={{ background: "#25d366", borderRadius: T.btnR }}>
                            <ShoppingBag size={10} className="inline mr-1" /> Buy Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Services preview */}
              {isServiceActive && settings.showServices !== false && services.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-sm sm:text-base font-black flex items-center gap-2" style={{ color: p }}><Zap size={15} /> Services</h2>
                    <button onClick={() => setActiveTab("services")} className="text-[11px] font-bold opacity-60">View all →</button>
                  </div>
                  <div className="space-y-2">
                    {services.slice(0, 3).map((s) => (
                      <div key={s.id}
                        className="p-3.5 sm:p-4 rounded-2xl border flex items-center justify-between cursor-pointer active:scale-95 transition-all"
                        style={{ borderColor: p + "25", background: p + "08", borderRadius: T.r }}
                        onClick={() => setServiceModal(s)}>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-bold truncate">{s.name}</p>
                          {s.description && <p className="text-[10px] opacity-50 mt-0.5 line-clamp-1">{s.description}</p>}
                        </div>
                        <div className="text-right shrink-0 ml-3">
                          {s.price != null ? (
                            <p className="text-xs sm:text-sm font-black" style={{ color: p }}>₹{Number(s.price).toLocaleString("en-IN")}</p>
                          ) : (
                            <p className="text-[10px] opacity-50">Call for price</p>
                          )}
                          {s.duration && <p className="text-[9px] opacity-40 mt-0.5">{s.duration}</p>}
                        </div>
                        <ChevronRight size={14} className="ml-2 shrink-0 opacity-40" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reviews snippet */}
              {settings.showReviews !== false && reviews.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-sm sm:text-base font-black flex items-center gap-2" style={{ color: p }}><Star size={15} /> Reviews</h2>
                    <button onClick={() => setActiveTab("reviews")} className="text-[11px] font-bold opacity-60">All {reviews.length} →</button>
                  </div>
                  <div className="space-y-2">
                    {reviews.slice(0, 2).map((r) => (
                      <div key={r.id} className="p-3.5 rounded-2xl border" style={{ borderColor: p + "25", background: p + "08", borderRadius: T.r }}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] sm:text-xs font-bold">{r.reviewerName}</span>
                          <Stars count={r.rating} size={10} />
                        </div>
                        <p className="text-[11px] sm:text-xs leading-relaxed opacity-80">{r.content}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === "products" && (
            <div>
              <h2 className="text-base sm:text-lg font-black mb-1">Products</h2>
              <p className="text-[11px] sm:text-xs opacity-60 mb-4 flex items-center gap-1"><ShoppingBag size={12} /> Tap "Buy Now" — your order goes to our WhatsApp</p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {products.map((item) => (
                  <div key={item.id} className="rounded-2xl border overflow-hidden text-left" style={{ borderColor: p + "25", background: bg, borderRadius: T.r }}>
                    {item.imageUrl ? (
                      <img src={item.imageUrl} className="w-full h-28 sm:h-36 object-cover" alt={item.name} />
                    ) : (
                      <div className="h-28 sm:h-36 bg-slate-100 flex items-center justify-center"><Package size={24} className="text-slate-400" /></div>
                    )}
                    <div className="p-2.5 sm:p-3">
                      {item.badge && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full mb-1 inline-block" style={{ background: accent, color: "#fff" }}>{item.badge}</span>}
                      <p className="text-xs sm:text-sm font-bold">{item.name}</p>
                      {item.description && <p className="text-[10px] sm:text-[11px] opacity-60 mt-1 leading-snug">{item.description}</p>}
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="text-sm sm:text-base font-black" style={{ color: p }}>₹{Number(item.price || 0).toLocaleString("en-IN")}</span>
                        {!item.inStock && <span className="text-[9px] font-bold text-rose-500">Out of stock</span>}
                      </div>
                      <button onClick={() => { setModal({ item: { _type: "product", ...item }, isOrder: true }); setSent(false); }}
                        disabled={!item.inStock}
                        className="mt-2 w-full py-2.5 sm:py-3 rounded-xl text-[10px] sm:text-[11px] font-black text-white flex items-center justify-center gap-1.5 transition-all active:scale-95 disabled:opacity-40"
                        style={{ background: "#25d366", borderRadius: T.btnR }}>
                        <ShoppingBag size={12} /> Buy Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SERVICES TAB */}
          {activeTab === "services" && (
            <div>
              <h2 className="text-base sm:text-lg font-black mb-1">Services</h2>
              <p className="text-[11px] sm:text-xs opacity-60 mb-4 flex items-center gap-1"><MessageCircle size={12} /> Tap "Enquire" — your enquiry goes to our WhatsApp</p>
              <div className="space-y-2 sm:space-y-3">
                {services.map((s) => (
                  <div key={s.id} className="rounded-2xl border overflow-hidden" style={{ borderColor: p + "25", background: p + "08", borderRadius: T.r }}>
                    {s.imageUrl && <img src={s.imageUrl} className="w-full h-32 sm:h-40 object-cover" alt={s.name} />}
                    <div className="p-3.5 sm:p-4">
                      {s.badge && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full mb-1 inline-block" style={{ background: accent, color: "#fff" }}>{s.badge}</span>}
                      <h3 className="text-sm sm:text-base font-black">{s.name}</h3>
                      {s.description && <p className="text-xs opacity-70 mt-1 leading-relaxed">{s.description}</p>}
                      <div className="flex items-center gap-2 mt-2">
                        {s.price != null ? (
                          <span className="text-sm font-black" style={{ color: p }}>
                            <span className="text-[10px] font-semibold opacity-60 mr-1">{s.priceLabel || "Starting from"}</span>
                            ₹{Number(s.price).toLocaleString("en-IN")}
                          </span>
                        ) : <span className="text-[11px] opacity-50 font-semibold">Call for price</span>}
                        {s.duration && <span className="text-[10px] opacity-50">· {s.duration}</span>}
                      </div>
                      <button onClick={() => setServiceModal(s)}
                        className="mt-3 w-full py-3 rounded-xl text-xs font-black text-white flex items-center justify-center gap-2 transition-all active:scale-95"
                        style={{ background: p, borderRadius: T.btnR }}>
                        <MessageCircle size={14} /> Enquire Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REVIEWS TAB */}
          {activeTab === "reviews" && (
            <div>
              <div className="text-center mb-5">
                <div className="text-3xl sm:text-4xl font-black" style={{ color: p }}>{avgRating}</div>
                <Stars count={Math.round(Number(avgRating))} size={14} className="justify-center" />
                <p className="text-[11px] opacity-50 mt-1">{stats?.totalReviews || reviews.length} verified reviews</p>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {reviews.map((r) => (
                  <div key={r.id} className="p-4 sm:p-5 rounded-2xl border" style={{ borderColor: p + "25", background: bg, borderRadius: T.r }}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black" style={{ background: p, color: "#fff" }}>{r.reviewerName?.[0] || "C"}</div>
                        <span className="text-xs font-bold">{r.reviewerName}</span>
                      </div>
                      <Stars count={r.rating} size={11} />
                    </div>
                    <p className="text-xs sm:text-[13px] leading-relaxed opacity-80">{r.content}</p>
                  </div>
                ))}
              </div>
              {business.googleReviewUrl && (
                <a href={business.googleReviewUrl} target="_blank" rel="noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-black text-sm text-white shadow-lg transition-all active:scale-95"
                  style={{ background: p, borderRadius: T.r }}>
                  <Star size={15} /> Write a Review on Google
                </a>
              )}
            </div>
          )}

          {/* CONTACT TAB */}
          {activeTab === "contact" && (
            <div className="space-y-2 sm:space-y-3">
              <h2 className="text-base sm:text-lg font-black mb-1">Contact Us</h2>
              {[
                business.whatsappNumber && (
                  <a key="wa" href={`https://wa.me/${business.whatsappNumber.replace(/[^\d]/g, "")}`} target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl border transition-all active:scale-95"
                    style={{ borderColor: p + "30", background: p + "08", borderRadius: T.r }}>
                    <WaIcon size={18} />
                    <div className="flex-1"><p className="text-xs font-black">WhatsApp</p><p className="text-[11px] opacity-60">{business.whatsappNumber}</p></div>
                    <ExternalLink size={13} className="opacity-40" />
                  </a>
                ),
                business.businessPhone && (
                  <a key="ph" href={`tel:${business.businessPhone}`}
                    className="flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl border transition-all active:scale-95"
                    style={{ borderColor: p + "30", background: p + "08", borderRadius: T.r }}>
                    <Phone size={18} />
                    <div className="flex-1"><p className="text-xs font-black">Phone</p><p className="text-[11px] opacity-60">{business.businessPhone}</p></div>
                    <ExternalLink size={13} className="opacity-40" />
                  </a>
                ),
                business.emailAddress && (
                  <a key="em" href={`mailto:${business.emailAddress}`}
                    className="flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl border transition-all active:scale-95"
                    style={{ borderColor: p + "30", background: p + "08", borderRadius: T.r }}>
                    <Mail size={18} />
                    <div className="flex-1"><p className="text-xs font-black">Email</p><p className="text-[11px] opacity-60">{business.emailAddress}</p></div>
                    <ExternalLink size={13} className="opacity-40" />
                  </a>
                ),
                business.shippingAddress && (
                  <div key="addr" className="flex items-start gap-3 p-3.5 sm:p-4 rounded-2xl border"
                    style={{ borderColor: p + "30", background: p + "08", borderRadius: T.r }}>
                    <MapPin size={18} className="shrink-0 mt-0.5" />
                    <div><p className="text-xs font-black">Address</p><p className="text-[11px] opacity-60 leading-relaxed">{business.shippingAddress}</p></div>
                  </div>
                ),
                settings.showHours !== false && business.openTime && (
                  <div key="hrs" className="flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl border"
                    style={{ borderColor: p + "30", background: p + "08", borderRadius: T.r }}>
                    <Clock size={18} />
                    <div><p className="text-xs font-black">Business Hours</p><p className="text-[11px] opacity-60">{business.openTime} – {business.closeTime}</p></div>
                  </div>
                ),
                settings.showMap !== false && business.googleMapsUrl && (
                  <a key="map" href={business.googleMapsUrl} target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 rounded-2xl font-black text-sm text-white"
                    style={{ background: "#4285F4", borderRadius: T.r }}>
                    <Globe size={15} /> Open in Google Maps
                  </a>
                ),
                business.instagramUrl && (
                  <a key="ig" href={business.instagramUrl} target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 rounded-2xl font-black text-sm text-white"
                    style={{ background: "#e1306c", borderRadius: T.r }}>
                    <IgIcon size={15} /> Follow on Instagram
                  </a>
                ),
              ].filter(Boolean)}
            </div>
          )}
        </main>

        <div className="text-center mt-6 mb-2 opacity-40 text-[9px] sm:text-[10px] font-bold">
          Powered by BrandSync · {business.businessName}
        </div>
      </div>

      {/* ── BOTTOM NAV (mobile) ──────────────────────────────────────── */}
      <nav className="fixed bottom-0 inset-x-0 z-50 sm:hidden backdrop-blur-xl border-t pb-[var(--safe-area-bottom)]" style={{ backgroundColor: T.navBg + "f7", borderColor: p + "30" }}>
        <div className="grid grid-cols-5 h-14">
          {navItems.map((n) => {
            const Icon = n.icon;
            const active = activeTab === n.id;
            return (
              <button key={n.id} onClick={() => setActiveTab(n.id)}
                className="flex flex-col items-center justify-center gap-0.5 transition-all active:scale-95">
                <div className={active ? "px-3 py-1 rounded-full transition-all" : "px-2 py-1"}
                  style={active ? { background: p, color: "#fff" } : {}}>
                  <Icon size={16} strokeWidth={active ? 2.5 : 2} />
                </div>
                <span className="text-[9px] font-bold" style={{ color: active ? p : text + "99" }}>{n.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ── ENQUIRY / ORDER MODAL ─────────────────────────────────────── */}
      {modal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-end sm:items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="w-full max-w-md rounded-[2rem] p-5 sm:p-6 shadow-2xl animate-in slide-in-from-bottom-4"
            style={{ background: bg, color: text, borderRadius: T.r }} onClick={(e) => e.stopPropagation()}>
            {sent ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ background: "#25d36620" }}>
                  <CheckCircle2 size={28} className="text-emerald-500" />
                </div>
                <h3 className="text-base sm:text-lg font-black">Sent on WhatsApp!</h3>
                <p className="text-xs sm:text-sm opacity-70 mt-2">
                  Your {modal.isOrder ? "order" : "enquiry"} was sent to {business.businessName}.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider opacity-50">{modal.isOrder ? "Order" : "Enquire"}</p>
                    <h3 className="text-sm sm:text-base font-black mt-0.5">{modal.item.name}</h3>
                    {modal.item.price != null && <p className="text-sm font-black mt-0.5" style={{ color: p }}>₹{Number(modal.item.price).toLocaleString("en-IN")}</p>}
                  </div>
                  <button onClick={() => setModal(null)} className="opacity-40 hover:opacity-100"><X size={18} /></button>
                </div>
                <div className="space-y-3">
                  <input type="text" placeholder="Your name *" value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none"
                    style={{ background: p + "10", border: `1px solid ${p}35`, color: text }} />
                  <input type="tel" placeholder="WhatsApp number *" value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none"
                    style={{ background: p + "10", border: `1px solid ${p}35`, color: text }} />
                  <textarea placeholder="Any special requests? (optional)" value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl text-sm font-semibold focus:outline-none resize-none"
                    style={{ background: p + "10", border: `1px solid ${p}35`, color: text }} />
                  <button
                    onClick={() => submitModal(modal.item, modal.isOrder)}
                    disabled={sending || !form.name.trim() || !form.phone.trim()}
                    className="w-full py-3.5 rounded-xl font-black text-sm text-white flex items-center justify-center gap-2 disabled:opacity-50 transition-all active:scale-95"
                    style={{ background: "#25d366" }}>
                    {sending ? <Loader2 size={15} className="animate-spin" /> : <WaIcon size={15} />}
                    {sending ? "Sending…" : modal.isOrder ? "Order via WhatsApp" : "Send Enquiry"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── SERVICE DETAIL MODAL ──────────────────────────────────────── */}
      {serviceModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-end sm:items-center justify-center p-4" onClick={() => setServiceModal(null)}>
          <div className="w-full max-w-md rounded-[2rem] p-5 sm:p-6 shadow-2xl animate-in slide-in-from-bottom-4"
            style={{ background: bg, color: text, borderRadius: T.r }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                {serviceModal.badge && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full mb-2 inline-block" style={{ background: accent, color: "#fff" }}>{serviceModal.badge}</span>}
                <h3 className="text-base font-black">{serviceModal.name}</h3>
                {serviceModal.duration && <p className="text-[11px] opacity-50 mt-1">{serviceModal.duration}</p>}
              </div>
              <button onClick={() => setServiceModal(null)} className="opacity-40 hover:opacity-100"><X size={18} /></button>
            </div>
            {serviceModal.imageUrl && <img src={serviceModal.imageUrl} className="w-full h-40 object-cover rounded-xl mb-4" alt={serviceModal.name} />}
            {serviceModal.description && <p className="text-sm opacity-70 leading-relaxed mb-4">{serviceModal.description}</p>}
            {serviceModal.price != null && (
              <p className="text-xl font-black mb-5" style={{ color: p }}>
                <span className="text-xs font-semibold opacity-60 mr-1">{serviceModal.priceLabel || "Starting from"}</span>
                ₹{Number(serviceModal.price).toLocaleString("en-IN")}
              </p>
            )}
            <button onClick={() => { setModal({ item: { _type: "service", ...serviceModal }, isOrder: false }); setServiceModal(null); setSent(false); }}
              className="w-full py-3.5 rounded-xl text-sm font-black text-white flex items-center justify-center gap-2 transition-all active:scale-95"
              style={{ background: p, borderRadius: T.btnR }}>
              <MessageCircle size={15} /> Enquire on WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
