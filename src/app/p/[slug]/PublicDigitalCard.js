"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone, Mail, Globe, MapPin, Clock, Star, ShoppingCart,
  MessageCircle, Share2, Copy, CheckCircle2, ExternalLink,
  ChevronRight, Tag, Zap, BadgeCheck, Send, X
} from "lucide-react";

const IgIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const FbIcon = ({ size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

function Stars({ rating = 5, size = 14 }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((i) => (
        <Star key={i} size={size} className={i <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"} />
      ))}
    </div>
  );
}

function initials(name) {
  return (name || "?").split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function formatPrice(price, currency = "INR") {
  if (price == null) return null;
  return `${currency === "INR" ? "₹" : currency}${Number(price).toLocaleString("en-IN")}`;
}

/* ── WhatsApp enquiry helper ─────────────────────────────────────────────── */
function waLink(whatsapp, msg) {
  const num = (whatsapp || "").replace(/[^\d]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}

/* ── Enquiry modal (reused for product orders + service enquiries) ─────────── */
function EnquiryModal({ item, type, business, st, onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const send = () => {
    const prefix = type === "product" ? "🛒 Order Request" : "📋 Service Enquiry";
    const text = `${prefix}\n\nHi! I am ${name || "a customer"} (${phone}).\n\nI am interested in:\n*${item.name}*${item.price != null ? `\nPrice: ${formatPrice(item.price, item.currency)}` : ""}\n\nPlease share more details.`;
    window.open(waLink(business.whatsappNumber, text), "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-in slide-in-from-bottom-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-slate-900">{type === "product" ? "Order via WhatsApp" : "Send Enquiry"}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
        </div>
        <div className="bg-slate-50 rounded-2xl p-3 mb-4 flex items-center gap-3">
          {item.imageUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
          ) : (
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl" style={{ background: st.primaryColor + "18" }}>
              {type === "product" ? "🛍️" : "⚡"}
            </div>
          )}
          <div>
            <p className="text-sm font-bold text-slate-900">{item.name}</p>
            {item.price != null && <p className="text-xs font-semibold" style={{ color: st.primaryColor }}>{formatPrice(item.price, item.currency)}</p>}
          </div>
        </div>
        <div className="space-y-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your phone (optional)" type="tel"
            className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/30" />
        </div>
        <button onClick={send}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold py-3.5 rounded-2xl transition-all active:scale-95 shadow-lg shadow-emerald-500/25">
          <Send size={16} /> {type === "product" ? "Send Order on WhatsApp" : "Send Enquiry on WhatsApp"}
        </button>
      </div>
    </div>
  );
}

/* ════════════════════════════ MAIN COMPONENT ═══════════════════════════════ */
export default function PublicDigitalCard({ data }) {
  const { business: biz, settings: rawSt, products, services, reviews, stats, locations } = data;

  // Merge defaults
  const st = {
    theme: "modern",
    primaryColor: biz.brandColor || "#3956BC",
    secondaryColor: "#0f172a",
    accentColor: "#f59e0b",
    textColor: "#0f172a",
    bgColor: "#ffffff",
    headingFont: "Poppins",
    showReviews: true,
    showProducts: true,
    showServices: true,
    showContact: true,
    showHours: true,
    showMap: true,
    heroHeadline: biz.businessName,
    heroSubline: biz.description,
    ctaLabel: "Get in Touch",
    ...rawSt,
  };

  const [copied, setCopied] = useState(false);
  const [enquiry, setEnquiry] = useState(null); // { item, type }
  const [activeTab, setActiveTab] = useState(products.length ? "products" : "services");

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const copyLink = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  const mainCta = () => {
    const text = `Hi ${biz.businessName}! I found your profile online and would like to know more.`;
    window.open(waLink(biz.whatsappNumber, text), "_blank");
  };

  // Font variable
  const fontStyle = { fontFamily: `'${st.headingFont}', 'Inter', system-ui, sans-serif` };

  /* ── theme: gradient map ── */
  const HERO_GRADIENTS = {
    modern:  `linear-gradient(135deg, ${st.primaryColor} 0%, ${st.secondaryColor} 100%)`,
    minimal: `linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)`,
    bold:    `linear-gradient(135deg, ${st.primaryColor} 0%, ${st.accentColor} 100%)`,
    glass:   `linear-gradient(135deg, ${st.primaryColor}cc 0%, ${st.secondaryColor}cc 100%)`,
    nature:  `linear-gradient(135deg, #16a34a 0%, #166534 100%)`,
  };
  const heroBg = st.heroBgUrl
    ? { backgroundImage: `linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.6)), url(${st.heroBgUrl})`, backgroundSize: "cover", backgroundPosition: "center" }
    : { background: HERO_GRADIENTS[st.theme] || HERO_GRADIENTS.modern };

  const isLightHero = st.theme === "minimal";
  const heroTextColor = isLightHero ? st.textColor : "#ffffff";

  /* ── open time helper ── */
  function isOpen() {
    const now = new Date();
    const [oh, om] = (biz.openTime || "10:00").split(":").map(Number);
    const [ch, cm] = (biz.closeTime || "21:00").split(":").map(Number);
    const cur = now.getHours() * 60 + now.getMinutes();
    return cur >= oh * 60 + om && cur <= ch * 60 + cm;
  }

  return (
    <div className="min-h-screen" style={{ background: st.bgColor, color: st.textColor, ...fontStyle }}>
      {/* ── Enquiry modal ── */}
      {enquiry && (
        <EnquiryModal item={enquiry.item} type={enquiry.type} business={biz} st={st} onClose={() => setEnquiry(null)} />
      )}

      {/* ─────── HERO ────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={heroBg}>
        {/* Share + Copy bar */}
        <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
          <button onClick={copyLink}
            className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm border border-white/25 rounded-full px-3 py-1.5 text-[10px] font-bold text-white hover:bg-white/30 transition-all active:scale-95">
            {copied ? <CheckCircle2 size={12} /> : <Copy size={12} />}
            {copied ? "Copied!" : "Copy Link"}
          </button>
          <button onClick={() => navigator.share?.({ url: shareUrl, title: biz.businessName })}
            className="bg-white/20 backdrop-blur-sm border border-white/25 rounded-full p-1.5 text-white hover:bg-white/30 transition-all active:scale-95">
            <Share2 size={14} />
          </button>
        </div>

        <div className="max-w-2xl mx-auto px-5 pt-12 pb-16 text-center">
          {/* Logo */}
          {biz.logoUrl ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={biz.logoUrl} alt={biz.businessName} className="w-24 h-24 rounded-3xl object-cover mx-auto mb-4 shadow-2xl border-2 border-white/30" />
          ) : (
            <div className="w-24 h-24 rounded-3xl mx-auto mb-4 shadow-2xl flex items-center justify-center text-3xl font-extrabold border-2 border-white/30"
              style={{ background: "rgba(255,255,255,0.2)", color: heroTextColor, backdropFilter: "blur(10px)" }}>
              {(biz.businessName || "B").charAt(0)}
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2" style={{ color: heroTextColor }}>
            {st.heroHeadline || biz.businessName}
          </h1>

          {/* Category + verified */}
          <div className="flex items-center justify-center gap-2 mb-3">
            {biz.category && (
              <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white border border-white/20">
                {biz.category}
              </span>
            )}
            {biz.city && (
              <span className="flex items-center gap-1 text-[11px] font-bold text-white/80">
                <MapPin size={11} /> {biz.city}
              </span>
            )}
          </div>

          {st.heroSubline && (
            <p className="text-sm font-medium leading-relaxed mb-4 max-w-md mx-auto" style={{ color: isLightHero ? st.textColor + "cc" : "rgba(255,255,255,0.85)" }}>
              {st.heroSubline}
            </p>
          )}

          {/* Rating bar */}
          {stats.totalReviews > 0 && (
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-2 mb-5">
              <Stars rating={stats.avgRating} size={14} />
              <span className="font-extrabold text-sm text-white">{stats.avgRating}</span>
              <span className="text-white/70 text-[11px] font-semibold">({stats.totalReviews} reviews)</span>
            </div>
          )}

          {/* Main CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button onClick={mainCta}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-extrabold shadow-2xl transition-all active:scale-95 hover:scale-[1.02]"
              style={{ background: st.accentColor, color: "#0f172a" }}>
              <MessageCircle size={18} /> {st.ctaLabel}
            </button>
            {biz.businessPhone && (
              <a href={`tel:${biz.businessPhone}`}
                className="flex items-center gap-2 px-6 py-4 rounded-2xl text-sm font-bold bg-white/15 backdrop-blur-sm border border-white/25 hover:bg-white/25 transition-all active:scale-95"
                style={{ color: heroTextColor }}>
                <Phone size={16} /> Call Us
              </a>
            )}
          </div>
        </div>
      </section>

      {/* ─────── QUICK LINKS ─────────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto px-4 -mt-5 relative z-10">
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: "WhatsApp", icon: MessageCircle, color: "bg-emerald-500", action: () => window.open(waLink(biz.whatsappNumber, `Hi ${biz.businessName}!`), "_blank") },
            { label: "Call", icon: Phone, color: "bg-blue-500", action: () => window.open(`tel:${biz.businessPhone || biz.whatsappNumber}`) },
            { label: "Location", icon: MapPin, color: "bg-rose-500", action: () => biz.googleMapsUrl && window.open(biz.googleMapsUrl, "_blank") },
            { label: "Share", icon: Share2, color: "bg-violet-500", action: copyLink },
          ].map(({ label, icon: Icon, color, action }) => (
            <button key={label} onClick={action}
              className={`${color} text-white rounded-2xl py-3.5 flex flex-col items-center gap-1.5 shadow-lg shadow-black/10 hover:opacity-90 transition-all active:scale-95`}>
              <Icon size={20} />
              <span className="text-[10px] font-extrabold">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ─────── PRODUCTS & SERVICES TABS ────────────────────────────── */}
      {(products.length > 0 || services.length > 0) && (
        <section className="max-w-2xl mx-auto px-4 mt-8">
          {/* Tabs */}
          {products.length > 0 && services.length > 0 && (
            <div className="flex gap-2 mb-5 border-b border-slate-200 pb-0">
              {products.length > 0 && (
                <button onClick={() => setActiveTab("products")}
                  className={`flex items-center gap-2 pb-3 px-1 text-sm font-extrabold border-b-2 transition-all ${activeTab === "products" ? "border-current" : "border-transparent text-slate-400"}`}
                  style={{ color: activeTab === "products" ? st.primaryColor : undefined }}>
                  🛍️ Products ({products.length})
                </button>
              )}
              {services.length > 0 && (
                <button onClick={() => setActiveTab("services")}
                  className={`flex items-center gap-2 pb-3 px-1 text-sm font-extrabold border-b-2 transition-all ${activeTab === "services" ? "border-current" : "border-transparent text-slate-400"}`}
                  style={{ color: activeTab === "services" ? st.primaryColor : undefined }}>
                  ⚡ Services ({services.length})
                </button>
              )}
            </div>
          )}

          {/* Products */}
          {(activeTab === "products" || services.length === 0) && products.length > 0 && (
            <div>
              {products.length === 1 || services.length === 0 ? (
                <h2 className="text-lg font-extrabold mb-4 flex items-center gap-2">
                  🛍️ Our Products
                </h2>
              ) : null}
              <div className="grid grid-cols-2 gap-3">
                {products.map((p) => (
                  <div key={p.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all group">
                    {p.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={p.imageUrl} alt={p.name} className="w-full h-36 object-cover group-hover:scale-[1.03] transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-36 flex items-center justify-center text-4xl" style={{ background: st.primaryColor + "12" }}>🛍️</div>
                    )}
                    <div className="p-3.5">
                      {p.badge && (
                        <span className="text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1.5 inline-block"
                          style={{ background: st.accentColor + "25", color: st.accentColor }}>
                          {p.badge}
                        </span>
                      )}
                      <h4 className="font-extrabold text-sm text-slate-900 line-clamp-2 leading-tight">{p.name}</h4>
                      {p.description && <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{p.description}</p>}
                      <div className="flex items-center justify-between mt-3">
                        <span className="font-extrabold text-sm" style={{ color: st.primaryColor }}>
                          {formatPrice(p.price, p.currency)}
                        </span>
                        {!p.inStock && <span className="text-[9px] font-bold text-slate-400">Out of stock</span>}
                      </div>
                      <button
                        onClick={() => setEnquiry({ item: p, type: "product" })}
                        disabled={!p.inStock}
                        className="mt-3 w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[11px] font-extrabold text-white transition-all active:scale-95 disabled:opacity-40"
                        style={{ background: st.primaryColor }}>
                        <ShoppingCart size={13} /> Buy Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Services */}
          {(activeTab === "services" || products.length === 0) && services.length > 0 && (
            <div>
              {services.length === 1 || products.length === 0 ? (
                <h2 className="text-lg font-extrabold mb-4">⚡ Our Services</h2>
              ) : null}
              <div className="space-y-3">
                {services.map((s) => (
                  <div key={s.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4 flex gap-4 hover:shadow-md transition-all">
                    {s.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={s.imageUrl} alt={s.name} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
                    ) : (
                      <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl shrink-0 font-bold" style={{ background: st.primaryColor + "12", color: st.primaryColor }}>⚡</div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-extrabold text-sm text-slate-900 leading-tight">{s.name}</h4>
                        {s.badge && (
                          <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full shrink-0"
                            style={{ background: st.accentColor + "25", color: st.accentColor }}>{s.badge}</span>
                        )}
                      </div>
                      {s.description && <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{s.description}</p>}
                      <div className="flex items-center justify-between mt-2.5">
                        <div>
                          {s.price != null ? (
                            <span className="font-extrabold text-sm" style={{ color: st.primaryColor }}>
                              {s.priceLabel && <span className="text-[10px] font-semibold text-slate-400 mr-1">{s.priceLabel}</span>}
                              {formatPrice(s.price)}
                            </span>
                          ) : (
                            <span className="text-[11px] font-semibold text-slate-400">Call for price</span>
                          )}
                          {s.duration && <span className="ml-2 text-[10px] text-slate-400 font-semibold">· {s.duration}</span>}
                        </div>
                        <button
                          onClick={() => setEnquiry({ item: s, type: "service" })}
                          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-extrabold text-white transition-all active:scale-95"
                          style={{ background: st.primaryColor }}>
                          <MessageCircle size={12} /> Enquire
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ─────── REVIEWS ─────────────────────────────────────────────── */}
      {st.showReviews && reviews.length > 0 && (
        <section className="max-w-2xl mx-auto px-4 mt-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-extrabold">⭐ Customer Reviews</h2>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">{stats.avgRating} average · {stats.totalReviews} total</p>
            </div>
            {biz.googleReviewUrl && (
              <a href={biz.googleReviewUrl} target="_blank" rel="noreferrer"
                className="flex items-center gap-1 text-[11px] font-bold px-3 py-2 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-600 transition-all">
                <ExternalLink size={12} /> Leave a review
              </a>
            )}
          </div>
          <div className="space-y-3">
            {reviews.slice(0, 6).map((r) => (
              <div key={r.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-full text-white text-xs font-extrabold flex items-center justify-center shadow-sm shrink-0"
                    style={{ background: st.primaryColor }}>
                    {initials(r.reviewerName)}
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">{r.reviewerName}</p>
                    <Stars rating={r.rating} size={12} />
                  </div>
                </div>
                <p className="text-[12px] text-slate-600 leading-relaxed">{r.content}</p>
                {r.chips.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {r.chips.map((c, i) => (
                      <span key={i} className="text-[9px] font-bold px-1.5 py-0.5 rounded"
                        style={{ background: st.primaryColor + "12", color: st.primaryColor }}>#{c}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ─────── CONTACT ─────────────────────────────────────────────── */}
      {st.showContact && (
        <section className="max-w-2xl mx-auto px-4 mt-8">
          <h2 className="text-lg font-extrabold mb-4">📍 Contact & Info</h2>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm divide-y divide-slate-100">
            {biz.whatsappNumber && (
              <a href={waLink(biz.whatsappNumber, `Hi ${biz.businessName}!`)} target="_blank" rel="noreferrer"
                className="flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors active:scale-[0.98]">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center shrink-0"><MessageCircle size={18} className="text-emerald-600" /></div>
                <div><p className="text-xs font-extrabold text-slate-900">WhatsApp</p><p className="text-[11px] text-slate-500">{biz.whatsappNumber}</p></div>
                <ChevronRight size={16} className="ml-auto text-slate-300" />
              </a>
            )}
            {biz.emailAddress && (
              <a href={`mailto:${biz.emailAddress}`}
                className="flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors active:scale-[0.98]">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0"><Mail size={18} className="text-blue-600" /></div>
                <div><p className="text-xs font-extrabold text-slate-900">Email</p><p className="text-[11px] text-slate-500">{biz.emailAddress}</p></div>
                <ChevronRight size={16} className="ml-auto text-slate-300" />
              </a>
            )}
            {biz.shippingAddress && (
              <div className="flex items-center gap-3 p-4">
                <div className="w-10 h-10 rounded-2xl bg-rose-50 flex items-center justify-center shrink-0"><MapPin size={18} className="text-rose-600" /></div>
                <div><p className="text-xs font-extrabold text-slate-900">Address</p><p className="text-[11px] text-slate-500 leading-relaxed">{biz.shippingAddress}{biz.city ? `, ${biz.city}` : ""}</p></div>
              </div>
            )}
            {biz.openTime && st.showHours && (
              <div className="flex items-center gap-3 p-4">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center shrink-0"><Clock size={18} className="text-amber-600" /></div>
                <div className="flex-1">
                  <p className="text-xs font-extrabold text-slate-900">Hours</p>
                  <p className="text-[11px] text-slate-500">{biz.openTime} – {biz.closeTime}</p>
                </div>
                <span className={`text-[10px] font-extrabold px-2 py-1 rounded-full ${isOpen() ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>
                  {isOpen() ? "Open now" : "Closed"}
                </span>
              </div>
            )}
          </div>

          {/* Social links */}
          {(biz.instagramUrl || biz.facebookUrl || biz.websiteUrl) && (
            <div className="flex gap-3 mt-3">
              {biz.instagramUrl && (
                <a href={biz.instagramUrl} target="_blank" rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 bg-white border border-slate-100 rounded-2xl text-[11px] font-bold text-slate-700 hover:border-slate-200 transition-all active:scale-95 shadow-sm">
                  <IgIcon size={16} className="text-pink-500" /> Instagram
                </a>
              )}
              {biz.facebookUrl && (
                <a href={biz.facebookUrl} target="_blank" rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 bg-white border border-slate-100 rounded-2xl text-[11px] font-bold text-slate-700 hover:border-slate-200 transition-all active:scale-95 shadow-sm">
                  <FbIcon size={16} className="text-blue-600" /> Facebook
                </a>
              )}
              {biz.websiteUrl && (
                <a href={biz.websiteUrl} target="_blank" rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 bg-white border border-slate-100 rounded-2xl text-[11px] font-bold text-slate-700 hover:border-slate-200 transition-all active:scale-95 shadow-sm">
                  <Globe size={16} className="text-slate-500" /> Website
                </a>
              )}
            </div>
          )}

          {/* Google Maps embed */}
          {st.showMap && biz.googleMapsUrl && (
            <a href={biz.googleMapsUrl} target="_blank" rel="noreferrer"
              className="mt-3 flex items-center justify-center gap-2 p-4 bg-white border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 hover:border-slate-200 transition-all active:scale-95 shadow-sm w-full">
              <MapPin size={16} className="text-rose-500" /> View on Google Maps
            </a>
          )}
        </section>
      )}

      {/* ─────── FOOTER ──────────────────────────────────────────────── */}
      <footer className="max-w-2xl mx-auto px-4 mt-10 pb-12 text-center">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-6" />
        <p className="text-[11px] text-slate-400 font-medium">
          Powered by <span className="font-extrabold" style={{ color: st.primaryColor }}>BrandSync</span> · Smart Review & Digital Presence Platform
        </p>
        {biz.googleReviewUrl && (
          <a href={biz.googleReviewUrl} target="_blank" rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-extrabold text-white shadow-lg transition-all active:scale-95 hover:opacity-90"
            style={{ background: st.primaryColor }}>
            ⭐ Leave a Google Review
          </a>
        )}
      </footer>
    </div>
  );
}
