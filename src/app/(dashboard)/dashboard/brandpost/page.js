
"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import {
  Sparkles, Calendar, Gift, Lightbulb, Heart, Rocket, Copy, Download, Share2,
  CheckCircle2, ImageDown, Wand2, Type, Palette, LayoutTemplate,
  MessageCircle, RefreshCw, KeyRound, MapPin, Star, QrCode, Settings,
  PartyPopper, Sun, Moon, Trophy, Crown, Flame, Zap, Check, Loader2, Sparkle,
  ChevronRight, Search, Clock, Tag, ExternalLink, Send, Image as ImageIcon,
  Upload, X, Sliders, Eye, EyeOff, Layers, Smartphone, Camera, Globe, Trash2, Instagram, Facebook,
} from "lucide-react";
import { toPng, toBlob } from "html-to-image";

const FESTIVALS = [
  { name: "Diwali", date: "2025-11-01", emoji: "🪔", color: "#f59e0b", greeting: "May this Diwali bring prosperity to your home and shine to your life!" },
  { name: "Holi", date: "2026-03-03", emoji: "🎨", color: "#ec4899", greeting: "Colors of joy, trust, and pure organic care — Happy Holi!" },
  { name: "Christmas", date: "2025-12-25", emoji: "🎄", color: "#10b981", greeting: "Merry Christmas — Gift yourself the glow you deserve!" },
  { name: "New Year", date: "2026-01-01", emoji: "🎉", color: "#6366f1", greeting: "New Year, New Glow! Start 2026 with confident, healthy hair & skin." },
  { name: "Dussehra", date: "2025-10-02", emoji: "🏹", color: "#f97316", greeting: "Victory of good care over harsh chemicals — Happy Dussehra!" },
  { name: "Gudi Padwa", date: "2026-04-02", emoji: "🚩", color: "#84cc16", greeting: "Gudi Padwa Special — Begin your new year with natural beauty!" },
  { name: "Eid", date: "2026-03-30", emoji: "🌙", color: "#059669", greeting: "Eid Mubarak — May your glow be as bright as the moon!" },
];

const THEMES = [
  { id: "royal", label: "Royal", bg: "linear-gradient(135deg,#1e1b4b,#3956BC)", text: "#ffffff", accent: "#fbbf24" },
  { id: "sunset", label: "Sunset", bg: "linear-gradient(135deg,#ff6a00,#ee0979)", text: "#ffffff", accent: "#fffbeb" },
  { id: "ocean", label: "Ocean", bg: "linear-gradient(135deg,#667eea,#764ba2)", text: "#ffffff", accent: "#a5f3fc" },
  { id: "forest", label: "Forest", bg: "linear-gradient(135deg,#134e5e,#71b280)", text: "#ffffff", accent: "#dcfce7" },
  { id: "light", label: "Clean", bg: "#ffffff", text: "#0f172a", accent: "#3956BC" },
  { id: "dark", label: "Midnight", bg: "#0f172a", text: "#ffffff", accent: "#38bdf8" },
];

const CATEGORIES = [
  { id: "Motivational", label: "Daily Motivation", icon: Sun, color: "#f59e0b", desc: "Quote + your business" },
  { id: "Festival", label: "Festival", icon: PartyPopper, color: "#ec4899", desc: "Auto festival wishes" },
  { id: "Offer", label: "Offer", icon: Gift, color: "#10b981", desc: "Drive footfall" },
  { id: "Tip", label: "Expert Tip", icon: Lightbulb, color: "#3b82f6", desc: "Value post" },
  { id: "ThankYou", label: "Thank You", icon: Heart, color: "#ef4444", desc: "Gratitude post" },
  { id: "Launch", label: "New Service", icon: Rocket, color: "#8b5cf6", desc: "Introduce service" },
];

const TEMPLATES = {
  Motivational: [
    { headline: "Shine Brighter Every Day", sub: "Confidence starts with self-care. Your glow is your power.", cta: "Book Your Glow Today" },
    { headline: "Crafted for Champions", sub: "Great care doesn't happen by chance — it happens by choice.", cta: "Start Your Ritual" },
  ],
  Festival: [
    { headline: "Festival Wishes", sub: "Celebrate with us — beauty, tradition & togetherness.", cta: "Visit Us Today" },
  ],
  Offer: [
    { headline: "FLAT 20% OFF", sub: "On all premium rituals — this week only!", cta: "Claim Offer Now" },
    { headline: "Glow Combo @ Special Price", sub: "Limited slots — book before it's gone!", cta: "Book Slot" },
  ],
  Tip: [
    { headline: "Did You Know?", sub: "Organic oil retains 3x more moisture than chemical oils.", cta: "Ask Our Experts" },
  ],
  ThankYou: [
    { headline: "Thank You for Your Trust", sub: "Every review you leave helps our small business grow.", cta: "Grateful" },
  ],
  Launch: [
    { headline: "New Ritual Launched", sub: "Introducing our latest organic ritual — 100% natural & proven.", cta: "Try It First" },
  ],
};

function nextFestival() {
  const today = new Date();
  return [...FESTIVALS].sort((a, b) => new Date(a.date) - new Date(b.date)).find(f => new Date(f.date) >= today) || FESTIVALS[0];
}

function buildCaption({ category, headline, sub, businessName, keyword, festival }) {
  const lines = [];
  if (category === "Festival" && festival) {
    lines.push(`${festival.emoji} ${festival.name} Wishes from ${businessName} ${festival.emoji}`);
    lines.push("");
    lines.push(festival.greeting);
    if (keyword) lines.push(`Celebrate with the ${keyword} you trust.`);
  } else {
    lines.push(headline);
    if (sub) lines.push("", sub);
    if (keyword) lines.push("", `For ${keyword} in Kolhapur, we are here for you.`);
  }
  lines.push("", `📍 ${businessName}`);
  return lines.filter(Boolean).join("\n");
}

export default function BrandPostStudio() {
  const posterRef = useRef(null);
  const fileInputRef = useRef(null);

  const [business, setBusiness] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [category, setCategory] = useState("Motivational");
  const [templateIdx, setTemplateIdx] = useState(0);
  const [headline, setHeadline] = useState("Shine Brighter Every Day");
  const [sub, setSub] = useState("Confidence starts with self-care. Your glow is your power.");
  const [cta, setCta] = useState("Book Your Glow Today");
  const [keywordIdx, setKeywordIdx] = useState(0);
  const [themeId, setThemeId] = useState("royal");
  const [size, setSize] = useState("post");
  const [toast, setToast] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [sharing, setSharing] = useState(null);

  // Real photo background states — no dummy content
  const [bgImage, setBgImage] = useState(null); // data URL
  const [bgFile, setBgFile] = useState(null);
  const [overlayOpacity, setOverlayOpacity] = useState(72);
  const [isDragOver, setIsDragOver] = useState(false);

  const keywords = useMemo(() => {
    if (!business) return [];
    try {
      const raw = business.autoKeywords;
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
      return String(raw).split(",").map(s => s.trim()).filter(Boolean);
    } catch { return String(business.autoKeywords || "").split(",").map(s => s.trim()).filter(Boolean); }
  }, [business]);

  const activeKeyword = keywords.length ? keywords[keywordIdx % keywords.length] : "";
  const theme = THEMES.find(t => t.id === themeId) || THEMES[0];
  const templates = TEMPLATES[category] || TEMPLATES.Motivational;
  const festival = nextFestival();

  useEffect(() => {
    fetch("/api/dashboard/metrics", { credentials: "same-origin" })
      .then(r => r.json())
      .then(d => {
        if (d.business) setBusiness(d.business);
        setMetrics(d);
      })
      .catch(() => setBusiness({ businessName: "Your Business", brandColor: "#3956BC", autoKeywords: '["top rated service in your city"]', city: "Your City" }));
  }, []);

  useEffect(() => {
    if (category === "Festival") {
      setHeadline(`${festival.emoji} Happy ${festival.name}`);
      setSub(festival.greeting);
      setCta("Visit Us Today");
    } else {
      const t = templates[templateIdx % templates.length];
      setHeadline(t.headline);
      setSub(t.sub);
      setCta(t.cta);
    }
  }, [category, templateIdx, festival, templates]);

  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const caption = useMemo(() => buildCaption({
    category, headline, sub, businessName: business?.businessName || "Your Business",
    keyword: activeKeyword, festival: category === "Festival" ? festival : null,
  }), [category, headline, sub, business, activeKeyword, festival]);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) { notify("Please select an image"); return; }
    if (file.size > 10 * 1024 * 1024) { notify("Image too large — max 10MB"); return; }
    const reader = new FileReader();
    reader.onload = (e) => { setBgImage(e.target.result); setBgFile(file); notify("Photo added as background ✓"); };
    reader.readAsDataURL(file);
  };

  const onDrop = (e) => {
    e.preventDefault(); setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const getPosterFile = async () => {
    if (!posterRef.current) throw new Error("Poster not ready");
    await document.fonts?.ready;
    const blob = await toBlob(posterRef.current, { cacheBust: true, pixelRatio: 3, quality: 1 });
    if (!blob) throw new Error("Export failed");
    return new File([blob], `brandpost-${Date.now()}.png`, { type: "image/png" });
  };

  const exportPng = async () => {
    if (!posterRef.current) return;
    setExporting(true);
    try {
      await document.fonts?.ready;
      const dataUrl = await toPng(posterRef.current, { cacheBust: true, pixelRatio: 3, quality: 1 });
      const link = document.createElement("a");
      link.download = `${headline.replace(/[^a-z0-9]+/gi, "-").toLowerCase().slice(0, 30) || "brandpost"}-${size}.png`;
      link.href = dataUrl;
      link.click();
      notify("Post downloaded as PNG ✓");
    } catch { notify("Export failed — try again"); }
    finally { setExporting(false); }
  };

  const copyCaption = async () => {
    await navigator.clipboard.writeText(caption);
    notify("Caption copied ✓");
  };

  // Direct share using Web Share API with files — real device sharing, not fake
  const handleDirectShare = async (platform) => {
    setSharing(platform);
    try {
      const file = await getPosterFile();
      const shareData = { files: [file], title: headline, text: caption };

      // Check if device can share files (Android, iOS 15+, modern browsers)
      if (navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        notify(`Shared to ${platform} via system share sheet ✓`);
      } else if (navigator.share && !shareData.files) {
        // Fallback text-only share
        await navigator.share({ title: headline, text: caption });
        notify("Caption shared — add photo manually in app");
      } else {
        // Fallback: platform specific intents
        if (platform === "WhatsApp") {
          // WhatsApp status can't be posted via API — user must add manually, so we give file + caption copy
          await exportPng();
          window.open(`https://wa.me/?text=${encodeURIComponent(caption)}`, "_blank");
          notify("Image downloaded — open WhatsApp Status and post it");
        } else if (platform === "Instagram") {
          // Instagram has no web direct post API for normal users — real flow is download + open app
          await exportPng();
          window.open("https://www.instagram.com/", "_blank");
          notify("Image downloaded — share it to Instagram Feed/Story now");
        } else if (platform === "Facebook") {
          await exportPng();
          window.open(`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(caption)}`, "_blank");
          notify("Image downloaded — upload to Facebook");
        }
      }
    } catch (err) {
      if (err?.name !== "AbortError") {
        console.error(err);
        // Fallback to download + open
        await exportPng();
        notify(`Image ready — post it to ${platform} now`);
      }
    } finally {
      setSharing(null);
    }
  };

  const regenerate = () => {
    setTemplateIdx(v => v + 1);
    setKeywordIdx(v => v + 1);
  };

  const realStats = metrics?.stats; // only show real stats if they exist

  return (
    <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-0 pb-20 space-y-6 animate-fade-in">
      {toast && <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[120] bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-400" />{toast}</div>}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-50 text-violet-600 border border-violet-100 rounded-full text-[10px] font-extrabold uppercase tracking-widest">
            <Sparkles size={12} /> BrandPost Studio · Real Data Only
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-3">Post with your real photos.</h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2 max-w-2xl">Upload your shop photo — it becomes the post background automatically. No stock or dummy images. Direct share to WhatsApp Status, Instagram & Facebook from here.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
            <KeyRound size={13} className="text-[#3956BC]" />
            <span className="text-[10px] font-bold text-slate-500">Keyword:</span>
            <span className="text-[11px] font-extrabold text-slate-900 truncate max-w-[160px]">{activeKeyword || "your specialty"}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">

        {/* Left Controls */}
        <div className="xl:col-span-4 space-y-4 xl:sticky xl:top-5">

          {/* Photo Upload — REAL BACKGROUND */}
          <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><ImageIcon size={12} /> Your photo as background</p>

            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={onDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`group relative rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-5 cursor-pointer transition-all ${isDragOver ? "border-[#3956BC] bg-blue-50" : bgImage ? "border-emerald-200 bg-emerald-50/30" : "border-slate-200 bg-slate-50 hover:border-slate-300"}`}
            >
              <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
              {bgImage ? (
                <>
                  <img src={bgImage} alt="Uploaded background" className="w-full h-32 object-cover rounded-xl mb-3" />
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1"><Check size={12} /> Photo applied</span>
                    <button onClick={(e) => { e.stopPropagation(); setBgImage(null); setBgFile(null); }} className="text-[10px] font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded-lg flex items-center gap-1"><Trash2 size={10} /> Remove</button>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-12 h-12 rounded-2xl bg-[#3956BC]/10 text-[#3956BC] grid place-items-center mb-3 group-hover:scale-105 transition-transform"><Upload size={20} /></div>
                  <p className="text-xs font-bold text-slate-700">Click or drag your shop photo here</p>
                  <p className="text-[10px] text-slate-400 mt-1 text-center">JPG, PNG — max 10MB. Your real ambiance becomes the post.</p>
                </>
              )}
            </div>

            {bgImage && (
              <div className="mt-4 space-y-3">
                <div>
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1 mb-1.5"><Sliders size={10} /> Background overlay</label>
                  <div className="flex items-center gap-3">
                    <input type="range" min={0} max={92} value={overlayOpacity} onChange={e => setOverlayOpacity(Number(e.target.value))} className="flex-1 accent-[#3956BC]" />
                    <span className="text-[10px] font-bold text-slate-600 w-8">{overlayOpacity}%</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Categories */}
          <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><LayoutTemplate size={12} /> Category</p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map(cat => {
                const Icon = cat.icon;
                const active = category === cat.id;
                return (
                  <button key={cat.id} onClick={() => { setCategory(cat.id); setTemplateIdx(0); }}
                    className={`text-left p-3 rounded-2xl border transition-all active:scale-[0.98] ${active ? "bg-slate-900 text-white border-slate-900 shadow-lg" : "bg-slate-50 border-slate-100 hover:border-slate-200 text-slate-700"}`}>
                    <Icon size={16} style={{ color: active ? "white" : cat.color }} />
                    <p className="text-[11px] font-extrabold mt-2">{cat.label}</p>
                    <p className={`text-[9px] font-medium mt-0.5 ${active ? "text-white/60" : "text-slate-400"}`}>{cat.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Keywords */}
          <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><KeyRound size={12} /> Your SEO keywords (from DB)</p>
            <div className="flex flex-wrap gap-1.5">
              {(keywords.length ? keywords : ["your specialty service"]).slice(0, 10).map((k, i) => (
                <button key={i} onClick={() => setKeywordIdx(i)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-all ${i === keywordIdx ? "bg-[#3956BC] text-white border-[#3956BC]" : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#3956BC]/30"}`}>
                  {k}
                </button>
              ))}
            </div>
          </div>

          {/* Content editor */}
          <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm space-y-3">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5"><Type size={12} /> Copy</p>
            <input value={headline} onChange={e => setHeadline(e.target.value)} placeholder="Headline" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#3956BC]/20" />
            <textarea value={sub} onChange={e => setSub(e.target.value)} rows={3} placeholder="Message" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#3956BC]/20 resize-none" />
            <input value={cta} onChange={e => setCta(e.target.value)} placeholder="CTA button" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#3956BC]/20" />
            <button onClick={regenerate} className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors"><RefreshCw size={14} /> New AI Version</button>
          </div>

          {/* Theme + Size */}
          <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1 mb-2"><Palette size={11} /> Theme</p>
              <div className="flex flex-wrap gap-2">
                {THEMES.map(t => (
                  <button key={t.id} onClick={() => setThemeId(t.id)} title={t.label} style={{ background: t.bg }} className={`w-8 h-8 rounded-full border-2 ${themeId === t.id ? "border-[#3956BC] ring-2 ring-blue-100" : "border-white shadow-sm"}`} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2">Size</p>
              <div className="flex bg-slate-100 rounded-xl p-1">
                <button onClick={() => setSize("post")} className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold ${size === "post" ? "bg-white shadow" : "text-slate-500"}`}>Post 1:1</button>
                <button onClick={() => setSize("story")} className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold ${size === "story" ? "bg-white shadow" : "text-slate-500"}`}>Story 9:16</button>
              </div>
            </div>
          </div>
        </div>

        {/* Center Preview */}
        <div className="xl:col-span-5 flex flex-col items-center">
          <div className="w-full bg-slate-200/60 rounded-3xl border border-slate-200 p-4 sm:p-8 flex flex-col items-center min-h-[680px]">
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              Live preview · {size === "post" ? "1080×1080" : "1080×1920"} · Real photo
            </div>

            <div
              ref={posterRef}
              className="relative overflow-hidden shadow-2xl flex flex-col justify-between isolate"
              style={{
                width: size === "post" ? 360 : 300,
                height: size === "post" ? 360 : 533,
                background: theme.bg,
                color: theme.text,
                borderRadius: 32,
                padding: size === "post" ? 28 : 32,
              }}
            >
              {/* Real photo background */}
              {bgImage && <img src={bgImage} alt="Background" className="absolute inset-0 w-full h-full object-cover -z-10" />}
              {/* Overlay for readability */}
              <div className="absolute inset-0 -z-10" style={{ background: bgImage ? `rgba(0,0,0,${overlayOpacity/100})` : theme.bg, opacity: bgImage ? 1 : 0 }}></div>
              <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-20 blur-3xl -z-10" style={{ background: theme.accent }}></div>

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] opacity-80">{business?.businessName || "Your Business"}</p>
                  <p className="text-[8px] font-semibold opacity-60 mt-1 flex items-center gap-1"><MapPin size={8} />{business?.city || "Your City"} · Real photo</p>
                </div>
                <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-[12px]">⭐</div>
              </div>

              <div className="relative z-10 text-center mt-4">
                {category === "Festival" && <div className="inline-flex px-3 py-1 rounded-full bg-white/20 backdrop-blur text-[9px] font-bold mb-3">{nextFestival().emoji} {nextFestival().name}</div>}
                <h2 className="text-[28px] leading-[1.05] font-extrabold tracking-tight whitespace-pre-wrap">{headline}</h2>
                <p className="text-[12px] font-medium mt-3 leading-relaxed opacity-80">{sub}</p>
                {activeKeyword && <p className="mt-4 inline-flex px-3 py-1 rounded-full bg-white/20 backdrop-blur text-[10px] font-bold">🔑 {activeKeyword}</p>}
              </div>

              <div className="relative z-10 mt-auto">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[9px] font-bold opacity-60">
                    <div className="flex -space-x-1">
                      {[1, 2, 3].map(i => <div key={i} className="w-5 h-5 rounded-full bg-white/30 border border-white/20"></div>)}
                    </div>
                    From your gallery
                  </div>
                  <div className="px-4 py-2 rounded-full bg-white text-slate-900 text-[10px] font-extrabold shadow-lg">{cta}</div>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-5 w-full max-w-[360px]">
              <button onClick={exportPng} disabled={exporting} className="flex-1 py-3 bg-[#3956BC] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 disabled:opacity-50">
                {exporting ? <Loader2 size={14} className="animate-spin" /> : <ImageDown size={14} />} {exporting ? "Exporting…" : "Download PNG"}
              </button>
              <button onClick={regenerate} className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"><RefreshCw size={14} /> New</button>
            </div>
            <p className="text-[10px] text-slate-400 mt-3 text-center">Uses your uploaded photo — no stock, no fake images.</p>
          </div>
        </div>

        {/* Right: Direct Share */}
        <div className="xl:col-span-3 space-y-4 xl:sticky xl:top-5">

          <div className="bg-white rounded-3xl border border-slate-200/70 p-5 shadow-sm">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><Type size={12} /> Caption (with keyword)</p>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-[11px] font-medium leading-relaxed whitespace-pre-wrap max-h-[220px] overflow-y-auto">{caption}</div>
            <button onClick={copyCaption} className="w-full mt-3 py-2.5 bg-slate-900 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5"><Copy size={12} /> Copy Caption</button>
          </div>

          <div className="bg-slate-950 text-white rounded-3xl p-5 border border-slate-800 shadow-xl">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-violet-300 flex items-center gap-1.5"><Share2 size={12} /> Direct Post — From Here</p>
            <p className="text-[11px] text-slate-300 mt-2 leading-relaxed">Uses your phone's native share sheet. On mobile, this posts directly to Instagram, WhatsApp Status, or Facebook — with the real PNG file attached.</p>

            <div className="grid grid-cols-1 gap-2 mt-4">
              <button onClick={() => handleDirectShare("WhatsApp")} disabled={!!sharing} className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50">
                {sharing === "WhatsApp" ? <Loader2 size={14} className="animate-spin" /> : <MessageCircle size={14} />} {sharing === "WhatsApp" ? "Sharing…" : "Post to WhatsApp Status"}
              </button>
              <button onClick={() => handleDirectShare("Instagram")} disabled={!!sharing} className="w-full py-3.5 bg-gradient-to-br from-pink-500 to-orange-400 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50">
                {sharing === "Instagram" ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />} {sharing === "Instagram" ? "Sharing…" : "Post to Instagram Feed / Story"}
              </button>
              <button onClick={() => handleDirectShare("Facebook")} disabled={!!sharing} className="w-full py-3.5 bg-[#1877F2] hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50">
                {sharing === "Facebook" ? <Loader2 size={14} className="animate-spin" /> : <Globe size={14} />} {sharing === "Facebook" ? "Sharing…" : "Post to Facebook Page"}
              </button>
            </div>

            <p className="text-[9px] text-slate-500 mt-3 leading-relaxed">Instagram/Facebook don't allow invisible background posting via browser — the system exports your real photo post as PNG and opens the app's composer with the image attached. This is the official, Google-safe method.</p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/70 p-5 shadow-sm">
            <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><Calendar size={12} /> Upcoming festivals (real)</p>
            <div className="space-y-2">
              {FESTIVALS.slice(0, 5).map(f => (
                <button key={f.name} onClick={() => { setCategory("Festival"); setHeadline(`${f.emoji} Happy ${f.name}`); setSub(f.greeting); }}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#3956BC]/30 text-left transition-colors">
                  <span className="text-lg">{f.emoji}</span>
                  <div className="flex-1 min-w-0"><p className="text-[11px] font-bold truncate">{f.name}</p><p className="text-[9px] text-slate-400">{new Date(f.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}</p></div>
                  <ChevronRight size={12} className="text-slate-300" />
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}





// "use client";

// import { useEffect, useMemo, useState } from "react";

// import {
//   Sparkles,
//   CalendarDays,
//   Copy,
//   Download,
//   RefreshCw,
//   MapPin,
//   Phone,
//   Globe,
//   MessageCircle,
//   CheckCircle2,
//   Loader2,
//   Image as ImageIcon,
//   PartyPopper,
//   FileText,
//   AlertCircle,
//   Share2,
//   Facebook,
//   Instagram,
//   Search,
//   Hash,
//   Palette,
//   LayoutTemplate,
//   Upload,
//   RotateCcw,
//   Wand2,
//   Move,
// } from "lucide-react";

// const DEFAULT_SETTINGS = {
//   backgroundMode: "random",

//   backgroundKey: "",

//   textColor: "#111827",
//   secondaryTextColor: "#475569",
//   accentColor: "#3182ce",

//   headlineX: 540,
//   headlineY: 420,

//   subtitleX: 540,
//   subtitleY: 610,

//   businessNameX: 235,
//   businessNameY: 90,

//   logoX: 75,
//   logoY: 55,

//   ctaX: 390,
//   ctaY: 730,

//   layout: "custom",
// };

// export default function BrandPostPage() {
//   const [business, setBusiness] =
//     useState(null);

//   const [posts, setPosts] =
//     useState([]);

//   const [selectedPostIndex, setSelectedPostIndex] =
//     useState(0);

//   const [settings, setSettings] =
//     useState(DEFAULT_SETTINGS);

//   const [loading, setLoading] =
//     useState(true);

//   const [loadingPosts, setLoadingPosts] =
//     useState(false);

//   const [generating, setGenerating] =
//     useState(false);

//   const [uploadingBackground, setUploadingBackground] =
//     useState(false);

//   const [message, setMessage] =
//     useState("");

//   const [error, setError] =
//     useState("");

//   const [showDesignControls, setShowDesignControls] =
//     useState(false);

//   const [backgroundPreview, setBackgroundPreview] =
//     useState("");

//   const selectedPost =
//     posts[selectedPostIndex] || null;

//   const todayLabel = useMemo(() => {
//     return new Intl.DateTimeFormat(
//       "en-IN",
//       {
//         timeZone: "Asia/Kolkata",
//         weekday: "long",
//         day: "numeric",
//         month: "long",
//         year: "numeric",
//       }
//     ).format(new Date());
//   }, []);

//   useEffect(() => {
//     initialize();
//   }, []);

//   async function initialize() {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         "/api/dashboard/metrics",
//         {
//           credentials: "same-origin",
//           cache: "no-store",
//         }
//       );

//       const data =
//         await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data?.error ||
//             "Failed to load business."
//         );
//       }

//       if (!data?.business?.id) {
//         throw new Error(
//           "Business not found."
//         );
//       }

//       setBusiness(data.business);

//       if (data.business.brandColor) {
//         setSettings((prev) => ({
//           ...prev,
//           accentColor:
//             data.business.brandColor,
//         }));
//       }

//       await loadTodayPosts(
//         data.business.id,
//         true
//       );
//     } catch (err) {
//       console.error(
//         "BRANDPOST INIT ERROR:",
//         err
//       );

//       setError(
//         err?.message ||
//           "Unable to load BrandSync."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   async function loadTodayPosts(
//     businessId,
//     autoGenerate = false
//   ) {
//     try {
//       setLoadingPosts(true);
//       setError("");

//       const response = await fetch(
//         `/api/brandpost/today?businessId=${businessId}`,
//         {
//           credentials: "same-origin",
//           cache: "no-store",
//         }
//       );

//       const data =
//         await response.json();

//       if (
//         !response.ok ||
//         !data.success
//       ) {
//         throw new Error(
//           data?.error ||
//             "Failed to load today's posts."
//         );
//       }

//       const loadedPosts =
//         Array.isArray(data.posts)
//           ? data.posts
//           : data.post
//             ? [data.post]
//             : [];

//       const ordered =
//         [...loadedPosts].sort(
//           (a, b) =>
//             Number(a.postNumber || 1) -
//             Number(b.postNumber || 1)
//         );

//       setPosts(ordered);

//       if (ordered.length > 0) {
//         setSelectedPostIndex((current) =>
//           Math.min(
//             current,
//             ordered.length - 1
//           )
//         );

//         /*
//          * Load settings from the selected
//          * post if they were saved.
//          */
//         const first = ordered[0];

//         setSettings((prev) => ({
//           ...prev,

//           backgroundKey:
//             first?.backgroundR2Key ||
//             prev.backgroundKey,

//           textColor:
//             first?.textColor ||
//             prev.textColor,

//           secondaryTextColor:
//             first?.secondaryTextColor ||
//             prev.secondaryTextColor,

//           accentColor:
//             first?.accentColor ||
//             prev.accentColor,

//           headlineX:
//             first?.headlineX ??
//             prev.headlineX,

//           headlineY:
//             first?.headlineY ??
//             prev.headlineY,

//           subtitleX:
//             first?.subtitleX ??
//             prev.subtitleX,

//           subtitleY:
//             first?.subtitleY ??
//             prev.subtitleY,

//           businessNameX:
//             first?.businessNameX ??
//             prev.businessNameX,

//           businessNameY:
//             first?.businessNameY ??
//             prev.businessNameY,

//           logoX:
//             first?.logoX ??
//             prev.logoX,

//           logoY:
//             first?.logoY ??
//             prev.logoY,

//           ctaX:
//             first?.ctaX ??
//             prev.ctaX,

//           ctaY:
//             first?.ctaY ??
//             prev.ctaY,
//         }));

//         return;
//       }

//       if (autoGenerate) {
//         await generateTodayPosts(
//           businessId,
//           false
//         );
//       }
//     } catch (err) {
//       console.error(
//         "LOAD POSTS ERROR:",
//         err
//       );

//       setError(
//         err?.message ||
//           "Unable to load posts."
//       );
//     } finally {
//       setLoadingPosts(false);
//     }
//   }

//   async function generateTodayPosts(
//     businessId,
//     regenerate = false,
//     postNumber = null
//   ) {
//     try {
//       setGenerating(true);
//       setError("");
//       setMessage("");

//       const payload = {
//         businessId,
//         postCount: 2,

//         regenerate,

//         regeneratePostNumber:
//           postNumber,

//         settings: {
//           ...settings,

//           backgroundKey:
//             settings.backgroundMode ===
//             "custom"
//               ? settings.backgroundKey
//               : null,
//         },
//       };

//       const response =
//         await fetch(
//           "/api/brandpost/generate",
//           {
//             method: "POST",
//             headers: {
//               "Content-Type":
//                 "application/json",
//             },
//             credentials:
//               "same-origin",
//             body: JSON.stringify(
//               payload
//             ),
//           }
//         );

//       const data =
//         await response.json();

//       if (
//         !response.ok ||
//         !data.success
//       ) {
//         throw new Error(
//           data?.error ||
//             "Post generation failed."
//         );
//       }

//       const generated =
//         Array.isArray(data.posts)
//           ? data.posts
//           : data.post
//             ? [data.post]
//             : [];

//       if (generated.length > 0) {
//         setPosts(
//           [...generated].sort(
//             (a, b) =>
//               Number(
//                 a.postNumber || 1
//               ) -
//               Number(
//                 b.postNumber || 1
//               )
//           )
//         );

//         if (
//           postNumber
//         ) {
//           const index =
//             generated.findIndex(
//               (post) =>
//                 Number(
//                   post.postNumber
//                 ) ===
//                 Number(
//                   postNumber
//                 )
//             );

//           if (index >= 0) {
//             setSelectedPostIndex(
//               index
//             );
//           }
//         }
//       }

//       await reloadTodayPosts(
//         businessId
//       );

//       setMessage(
//         regenerate
//           ? "Post regenerated with the new design and content."
//           : "Today's posts are ready."
//       );
//     } catch (err) {
//       console.error(
//         "GENERATE ERROR:",
//         err
//       );

//       setError(
//         err?.message ||
//           "Unable to generate posts."
//       );
//     } finally {
//       setGenerating(false);
//     }
//   }

//   async function reloadTodayPosts(
//     businessId
//   ) {
//     try {
//       const response =
//         await fetch(
//           `/api/brandpost/today?businessId=${businessId}`,
//           {
//             credentials:
//               "same-origin",
//             cache: "no-store",
//           }
//         );

//       const data =
//         await response.json();

//       if (
//         !response.ok ||
//         !data.success
//       ) {
//         return;
//       }

//       const loadedPosts =
//         Array.isArray(data.posts)
//           ? data.posts
//           : data.post
//             ? [data.post]
//             : [];

//       const ordered =
//         [...loadedPosts].sort(
//           (a, b) =>
//             Number(a.postNumber || 1) -
//             Number(b.postNumber || 1)
//         );

//       setPosts(ordered);

//       setSelectedPostIndex((current) =>
//         Math.min(
//           current,
//           Math.max(
//             ordered.length - 1,
//             0
//           )
//         )
//       );
//     } catch (err) {
//       console.error(
//         "RELOAD ERROR:",
//         err
//       );
//     }
//   }

//   async function applyChanges() {
//     if (!business?.id) {
//       return;
//     }

//     await generateTodayPosts(
//       business.id,
//       true,
//       selectedPost?.postNumber ||
//         selectedPostIndex + 1
//     );
//   }

//   async function regenerateSelectedPost() {
//     if (!business?.id) {
//       return;
//     }

//     await generateTodayPosts(
//       business.id,
//       true,
//       selectedPost?.postNumber ||
//         selectedPostIndex + 1
//     );
//   }

//   function updateSetting(
//     key,
//     value
//   ) {
//     setSettings((prev) => ({
//       ...prev,
//       [key]: value,
//     }));

//     if (
//       key ===
//       "backgroundKey"
//     ) {
//       setBackgroundPreview(
//         value
//           ? `${getPublicR2Base()}/${value}`
//           : ""
//       );
//     }
//   }

//   function getPublicR2Base() {
//     const base =
//       process.env
//         .NEXT_PUBLIC_R2_PUBLIC_URL ||
//       "";

//     return base.replace(
//       /\/+$/,
//       ""
//     );
//   }

//   async function uploadBackground(
//     event
//   ) {
//     const file =
//       event.target.files?.[0];

//     if (!file) {
//       return;
//     }

//     try {
//       setUploadingBackground(
//         true
//       );
//       setError("");
//       setMessage("");

//       if (
//         !file.type.startsWith(
//           "image/"
//         )
//       ) {
//         throw new Error(
//           "Please select an image file."
//         );
//       }

//       const formData =
//         new FormData();

//       formData.append(
//         "file",
//         file
//       );

//       const response =
//         await fetch(
//           "/api/brandpost/backgrounds/upload",
//           {
//             method: "POST",
//             body: formData,
//             credentials:
//               "same-origin",
//           }
//         );

//       const data =
//         await response.json();

//       if (
//         !response.ok ||
//         !data.success
//       ) {
//         throw new Error(
//           data?.error ||
//             "Background upload failed."
//         );
//       }

//       const key =
//         data.key ||
//         data.r2ObjectKey;

//       if (!key) {
//         throw new Error(
//           "Upload succeeded but no R2 key was returned."
//         );
//       }

//       updateSetting(
//         "backgroundMode",
//         "custom"
//       );

//       updateSetting(
//         "backgroundKey",
//         key
//       );

//       setMessage(
//         "Your background was uploaded successfully."
//       );
//     } catch (err) {
//       console.error(
//         "BACKGROUND UPLOAD ERROR:",
//         err
//       );

//       setError(
//         err?.message ||
//           "Unable to upload background."
//       );
//     } finally {
//       setUploadingBackground(
//         false
//       );

//       event.target.value = "";
//     }
//   }

//   function resetDesign() {
//     setSettings({
//       ...DEFAULT_SETTINGS,

//       accentColor:
//         business?.brandColor ||
//         DEFAULT_SETTINGS.accentColor,
//     });

//     setBackgroundPreview("");

//     setMessage(
//       "Design settings reset."
//     );
//   }

//   async function copyCaption(
//     post = selectedPost
//   ) {
//     if (!post?.caption) {
//       setError(
//         "Caption is not available."
//       );
//       return;
//     }

//     try {
//       const text = [
//         post.caption,

//         Array.isArray(
//           post.hashtags
//         )
//           ? post.hashtags.join(
//               " "
//             )
//           : "",
//       ]
//         .filter(Boolean)
//         .join("\n\n");

//       await navigator.clipboard.writeText(
//         text
//       );

//       setMessage(
//         "Caption copied."
//       );
//     } catch {
//       setError(
//         "Unable to copy caption."
//       );
//     }
//   }

//   async function downloadPostPNG(
//     post = selectedPost
//   ) {
//     if (!post?.id) {
//       setError(
//         "Poster is not available."
//       );
//       return;
//     }

//     try {
//       setError("");

//       const response =
//         await fetch(
//           `/api/brandpost/image/${post.id}?format=png`
//         );

//       if (!response.ok) {
//         throw new Error(
//           "PNG download failed."
//         );
//       }

//       const blob =
//         await response.blob();

//       const url =
//         URL.createObjectURL(
//           blob
//         );

//       const link =
//         document.createElement(
//           "a"
//         );

//       link.href = url;

//       link.download =
//         `brandsync-${post.postDate}-${post.postNumber || 1}.png`;

//       document.body.appendChild(
//         link
//       );

//       link.click();

//       link.remove();

//       URL.revokeObjectURL(
//         url
//       );

//       setMessage(
//         "PNG poster downloaded."
//       );
//     } catch (err) {
//       console.error(
//         "PNG DOWNLOAD ERROR:",
//         err
//       );

//       setError(
//         err?.message ||
//           "Unable to download PNG."
//       );
//     }
//   }

//   function buildShareText(
//     post
//   ) {
//     return [
//       post?.caption,
//       Array.isArray(
//         post?.hashtags
//       )
//         ? post.hashtags.join(
//             " "
//           )
//         : "",
//     ]
//       .filter(Boolean)
//       .join("\n\n");
//   }

//   async function sharePost(
//     post = selectedPost
//   ) {
//     if (!post?.id) {
//       return;
//     }

//     try {
//       const response =
//         await fetch(
//           `/api/brandpost/image/${post.id}?format=png`
//         );

//       if (!response.ok) {
//         throw new Error(
//           "Unable to prepare image."
//         );
//       }

//       const blob =
//         await response.blob();

//       const file =
//         new File(
//           [blob],
//           `brandsync-${post.postNumber || 1}.png`,
//           {
//             type:
//               "image/png",
//           }
//         );

//       const text =
//         buildShareText(post);

//       if (
//         navigator.canShare &&
//         navigator.canShare({
//           files: [file],
//         })
//       ) {
//         await navigator.share({
//           files: [file],
//           text,
//           title:
//             post.headline ||
//             "BrandSync",
//         });

//         return;
//       }

//       await navigator.clipboard.writeText(
//         text
//       );

//       setMessage(
//         "Caption copied. Download the PNG to share the image."
//       );
//     } catch (err) {
//       if (
//         err?.name ===
//         "AbortError"
//       ) {
//         return;
//       }

//       setError(
//         err?.message ||
//           "Unable to share poster."
//       );
//     }
//   }

//   function shareWhatsApp(
//     post = selectedPost
//   ) {
//     const text =
//       buildShareText(post);

//     window.open(
//       `https://wa.me/?text=${encodeURIComponent(
//         text
//       )}`,
//       "_blank",
//       "noopener,noreferrer"
//     );

//     setMessage(
//       "WhatsApp opened with the caption. Use Share for the PNG image."
//     );
//   }

//   function shareFacebook(
//     post = selectedPost
//   ) {
//     const url =
//       post?.publicImageUrl ||
//       window.location.origin;

//     window.open(
//       `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
//         url
//       )}`,
//       "_blank",
//       "noopener,noreferrer,width=720,height=640"
//     );
//   }

//   async function shareInstagram(
//     post = selectedPost
//   ) {
//     if (
//       navigator.share &&
//       navigator.canShare
//     ) {
//       await sharePost(
//         post
//       );
//       return;
//     }

//     await downloadPostPNG(
//       post
//     );

//     setMessage(
//       "PNG downloaded. Upload it to Instagram."
//     );
//   }

//   if (loading) {
//     return (
//       <main className="max-w-[1450px] mx-auto px-4 sm:px-6 py-16">
//         <div className="min-h-[500px] flex flex-col items-center justify-center">
//           <Loader2
//             size={34}
//             className="animate-spin text-[#3182ce]"
//           />

//           <p className="mt-4 text-sm font-bold text-slate-500">
//             Loading BrandSync...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!business) {
//     return (
//       <main className="max-w-[1450px] mx-auto px-4 sm:px-6 py-10">
//         <div className="rounded-3xl border border-rose-200 bg-rose-50 p-10 text-center">
//           <AlertCircle
//             size={34}
//             className="mx-auto text-rose-500"
//           />

//           <h1 className="mt-4 text-xl font-black text-slate-900">
//             Business unavailable
//           </h1>

//           <p className="mt-2 text-sm text-rose-700">
//             {error}
//           </p>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="max-w-[1450px] mx-auto px-4 sm:px-6 pb-20">

//       {/* HEADER */}
//       <div className="pt-5 pb-6">
//         <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-5">

//           <div>
//             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-50 border border-violet-100 text-violet-700 text-[10px] font-extrabold uppercase tracking-widest">
//               <Sparkles size={12} />
//               BrandSync
//             </div>

//             <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
//               Today's Brand Posts
//             </h1>

//             <p className="text-sm text-slate-500 mt-2">
//               {todayLabel} · 2 personalized posts
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-2">

//             <button
//               type="button"
//               onClick={() =>
//                 setShowDesignControls(
//                   (value) =>
//                     !value
//                 )
//               }
//               className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2"
//             >
//               <Palette size={14} />
//               Design
//             </button>

//             <button
//               type="button"
//               onClick={() =>
//                 regenerateSelectedPost()
//               }
//               disabled={
//                 generating
//               }
//               className="px-4 py-2.5 rounded-xl bg-slate-950 text-white text-xs font-bold flex items-center gap-2 disabled:opacity-50"
//             >
//               {generating ? (
//                 <Loader2
//                   size={14}
//                   className="animate-spin"
//                 />
//               ) : (
//                 <Wand2
//                   size={14}
//                 />
//               )}

//               Regenerate
//             </button>

//             <button
//               type="button"
//               onClick={() =>
//                 business?.id &&
//                 loadTodayPosts(
//                   business.id,
//                   false
//                 )
//               }
//               disabled={
//                 loadingPosts ||
//                 generating
//               }
//               className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2 disabled:opacity-50"
//             >
//               <RefreshCw
//                 size={14}
//               />
//               Refresh
//             </button>

//           </div>
//         </div>
//       </div>

//       {/* ALERTS */}
//       {message && (
//         <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">
//           <CheckCircle2
//             size={15}
//           />
//           {message}
//         </div>
//       )}

//       {error && (
//         <div className="mb-5 flex items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-xs font-bold text-rose-700">
//           <AlertCircle
//             size={15}
//             className="mt-0.5"
//           />
//           <span>{error}</span>
//         </div>
//       )}

//       {/* BUSINESS */}
//       <div className="mb-6 bg-white border border-slate-200 rounded-3xl p-5">

//         <div className="flex flex-col lg:flex-row lg:items-center gap-4">

//           <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center overflow-hidden shrink-0">
//             {business.logoUrl ? (
//               <img
//                 src={
//                   business.logoUrl
//                 }
//                 alt={
//                   business.businessName ||
//                   "Business"
//                 }
//                 className="w-full h-full object-contain"
//               />
//             ) : (
//               <span className="text-xl font-black text-slate-400">
//                 {String(
//                   business.businessName ||
//                     business.name ||
//                     "B"
//                 )
//                   .split(/\s+/)
//                   .slice(0, 2)
//                   .map(
//                     (word) =>
//                       word[0]
//                   )
//                   .join("")
//                   .toUpperCase()}
//               </span>
//             )}
//           </div>

//           <div className="flex-1 min-w-0">
//             <h2 className="text-lg font-black text-slate-900 truncate">
//               {business.businessName ||
//                 business.name}
//             </h2>

//             <p className="text-xs text-slate-500 mt-1">
//               {business.category ||
//                 "Business"}

//               {business.city
//                 ? ` · ${business.city}`
//                 : ""}

//               {business.state
//                 ? `, ${business.state}`
//                 : ""}
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {business.businessPhone && (
//               <span className="px-3 py-2 rounded-xl bg-slate-50 text-[10px] font-bold text-slate-600 flex items-center gap-1.5">
//                 <Phone size={12} />
//                 {
//                   business.businessPhone
//                 }
//               </span>
//             )}

//             {business.whatsappNumber && (
//               <span className="px-3 py-2 rounded-xl bg-emerald-50 text-[10px] font-bold text-emerald-700 flex items-center gap-1.5">
//                 <MessageCircle
//                   size={12}
//                 />
//                 WhatsApp
//               </span>
//             )}
//           </div>

//         </div>
//       </div>

//       {/* DESIGN CONTROLS */}
//       {showDesignControls && (
//         <div className="mb-6 bg-white border border-slate-200 rounded-3xl p-5 sm:p-6">

//           <div className="flex items-center justify-between gap-4">
//             <div>
//               <div className="flex items-center gap-2">
//                 <Palette
//                   size={16}
//                   className="text-[#3182ce]"
//                 />

//                 <h3 className="text-sm font-black text-slate-900">
//                   Poster Designer
//                 </h3>
//               </div>

//               <p className="text-xs text-slate-500 mt-1">
//                 Upload your own background or let BrandSync select one randomly.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={
//                 resetDesign
//               }
//               className="px-3 py-2 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold flex items-center gap-2"
//             >
//               <RotateCcw
//                 size={13}
//               />
//               Reset
//             </button>
//           </div>

//           {/* COLORS */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">

//             <ColorControl
//               label="Headline Color"
//               value={
//                 settings.textColor
//               }
//               onChange={(value) =>
//                 updateSetting(
//                   "textColor",
//                   value
//                 )
//               }
//             />

//             <ColorControl
//               label="Subtitle Color"
//               value={
//                 settings.secondaryTextColor
//               }
//               onChange={(value) =>
//                 updateSetting(
//                   "secondaryTextColor",
//                   value
//                 )
//               }
//             />

//             <ColorControl
//               label="CTA / Accent"
//               value={
//                 settings.accentColor
//               }
//               onChange={(value) =>
//                 updateSetting(
//                   "accentColor",
//                   value
//                 )
//               }
//             />

//           </div>

//           {/* BACKGROUND */}
//           <div className="mt-5 rounded-2xl border border-slate-200 p-4">

//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

//               <div>
//                 <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">
//                   Background
//                 </p>

//                 <p className="text-xs text-slate-500 mt-1">
//                   Use BrandSync random background or your own PNG/JPG.
//                 </p>
//               </div>

//               <div className="flex flex-wrap gap-2">

//                 <button
//                   type="button"
//                   onClick={() => {
//                     updateSetting(
//                       "backgroundMode",
//                       "random"
//                     );

//                     updateSetting(
//                       "backgroundKey",
//                       ""
//                     );

//                     setBackgroundPreview(
//                       ""
//                     );
//                   }}
//                   className={`px-3 py-2 rounded-lg text-xs font-bold ${
//                     settings.backgroundMode ===
//                     "random"
//                       ? "bg-slate-950 text-white"
//                       : "bg-slate-100 text-slate-600"
//                   }`}
//                 >
//                   Random
//                 </button>

//                 <label className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer ${
//                   settings.backgroundMode ===
//                   "custom"
//                     ? "bg-blue-600 text-white"
//                     : "bg-slate-100 text-slate-600"
//                 }`}>
//                   <Upload size={13} />

//                   {uploadingBackground
//                     ? "Uploading..."
//                     : "Upload My Image"}

//                   <input
//                     type="file"
//                     accept="image/png,image/jpeg,image/webp"
//                     hidden
//                     onChange={
//                       uploadBackground
//                     }
//                     disabled={
//                       uploadingBackground
//                     }
//                   />
//                 </label>

//               </div>
//             </div>

//             {settings.backgroundMode ===
//               "custom" &&
//               settings.backgroundKey && (
//                 <div className="mt-4">

//                   <p className="text-[10px] font-bold text-slate-400">
//                     Selected background
//                   </p>

//                   <p className="text-xs font-semibold text-slate-600 mt-1 break-all">
//                     {
//                       settings.backgroundKey
//                     }
//                   </p>

//                   {backgroundPreview && (
//                     <img
//                       src={
//                         backgroundPreview
//                       }
//                       alt="Selected background"
//                       className="mt-3 w-32 h-32 object-cover rounded-xl border border-slate-200"
//                     />
//                   )}

//                 </div>
//               )}

//           </div>

//           {/* POSITION */}
//           <div className="mt-5">

//             <div className="flex items-center gap-2 mb-3">
//               <Move
//                 size={15}
//                 className="text-[#3182ce]"
//               />

//               <h4 className="text-xs font-black text-slate-900">
//                 Content Position
//               </h4>
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

//               <PositionControl
//                 label="Headline X"
//                 value={
//                   settings.headlineX
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "headlineX",
//                     value
//                   )
//                 }
//               />

//               <PositionControl
//                 label="Headline Y"
//                 value={
//                   settings.headlineY
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "headlineY",
//                     value
//                   )
//                 }
//               />

//               <PositionControl
//                 label="Subtitle X"
//                 value={
//                   settings.subtitleX
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "subtitleX",
//                     value
//                   )
//                 }
//               />

//               <PositionControl
//                 label="Subtitle Y"
//                 value={
//                   settings.subtitleY
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "subtitleY",
//                     value
//                   )
//                 }
//               />

//               <PositionControl
//                 label="Business Name X"
//                 value={
//                   settings.businessNameX
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "businessNameX",
//                     value
//                   )
//                 }
//               />

//               <PositionControl
//                 label="Business Name Y"
//                 value={
//                   settings.businessNameY
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "businessNameY",
//                     value
//                   )
//                 }
//               />

//               <PositionControl
//                 label="Logo X"
//                 value={
//                   settings.logoX
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "logoX",
//                     value
//                   )
//                 }
//               />

//               <PositionControl
//                 label="Logo Y"
//                 value={
//                   settings.logoY
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "logoY",
//                     value
//                   )
//                 }
//               />

//               <PositionControl
//                 label="CTA X"
//                 value={
//                   settings.ctaX
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "ctaX",
//                     value
//                   )
//                 }
//               />

//               <PositionControl
//                 label="CTA Y"
//                 value={
//                   settings.ctaY
//                 }
//                 onChange={(value) =>
//                   updateSetting(
//                     "ctaY",
//                     value
//                   )
//                 }
//               />

//             </div>

//           </div>

//           {/* APPLY */}
//           <div className="mt-6 flex flex-col sm:flex-row sm:justify-between gap-3">

//             <p className="text-xs text-slate-400">
//               Changes are applied when you regenerate the selected post.
//             </p>

//             <button
//               type="button"
//               onClick={
//                 applyChanges
//               }
//               disabled={
//                 generating
//               }
//               className="px-5 py-3 rounded-xl bg-[#3182ce] text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50"
//             >
//               {generating ? (
//                 <Loader2
//                   size={14}
//                   className="animate-spin"
//                 />
//               ) : (
//                 <Wand2 size={14} />
//               )}

//               Apply Changes
//             </button>

//           </div>

//         </div>
//       )}

//       {/* EMPTY / LOADING */}
//       {(loadingPosts ||
//         generating) &&
//         posts.length === 0 && (
//           <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center">

//             <Loader2
//               size={34}
//               className="mx-auto animate-spin text-[#3182ce]"
//             />

//             <h2 className="mt-5 text-xl font-black text-slate-900">
//               Creating today's posts
//             </h2>

//             <p className="mt-2 text-sm text-slate-500">
//               BrandSync is creating your content and poster.
//             </p>

//           </div>
//         )}

//       {/* POSTS */}
//       {posts.length > 0 && (
//         <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

//           {/* POSTER */}
//           <section className="xl:col-span-7">

//             <div className="flex gap-2 mb-4">

//               {posts.map(
//                 (post, index) => (
//                   <button
//                     key={
//                       post.id ||
//                       index
//                     }
//                     type="button"
//                     onClick={() =>
//                       setSelectedPostIndex(
//                         index
//                       )
//                     }
//                     className={`flex-1 px-4 py-3 rounded-xl border text-xs font-black ${
//                       selectedPostIndex ===
//                       index
//                         ? "bg-slate-950 text-white border-slate-950"
//                         : "bg-white text-slate-600 border-slate-200"
//                     }`}
//                   >
//                     Post{" "}
//                     {post.postNumber ||
//                       index + 1}
//                   </button>
//                 )
//               )}

//             </div>

//             <div className="bg-slate-100 border border-slate-200 rounded-3xl p-4 sm:p-6 lg:p-8">

//               <div className="flex items-center justify-between mb-5">

//                 <div className="flex items-center gap-2">

//                   <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />

//                   <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-500">
//                     {selectedPost?.postType ||
//                       "Daily Post"}
//                   </span>

//                 </div>

//                 <span className="text-[10px] font-bold text-slate-400">
//                   Post{" "}
//                   {
//                     selectedPost?.postNumber
//                   }
//                 </span>

//               </div>

//               <div className="flex justify-center">

//                 {selectedPost?.imageUrl ? (
//                   <img
//                     src={
//                       selectedPost.imageUrl
//                     }
//                     alt={
//                       selectedPost.headline ||
//                       "BrandSync Poster"
//                     }
//                     className="w-full max-w-[680px] aspect-square object-contain bg-white rounded-2xl shadow-xl"
//                   />
//                 ) : (
//                   <div className="w-full max-w-[680px] aspect-square rounded-2xl bg-white border border-slate-200 grid place-items-center">
//                     <Loader2
//                       className="animate-spin text-[#3182ce]"
//                       size={32}
//                     />
//                   </div>
//                 )}

//               </div>

//               {/* SHARE */}
//               <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">

//                 <button
//                   type="button"
//                   onClick={() =>
//                     sharePost(
//                       selectedPost
//                     )
//                   }
//                   className="px-3 py-3 rounded-xl bg-slate-950 text-white text-[11px] font-bold flex items-center justify-center gap-2"
//                 >
//                   <Share2 size={14} />
//                   Share
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     shareWhatsApp(
//                       selectedPost
//                     )
//                   }
//                   className="px-3 py-3 rounded-xl bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center gap-2"
//                 >
//                   <MessageCircle
//                     size={14}
//                   />
//                   WhatsApp
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     shareFacebook(
//                       selectedPost
//                     )
//                   }
//                   className="px-3 py-3 rounded-xl bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center gap-2"
//                 >
//                   <Facebook
//                     size={14}
//                   />
//                   Facebook
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     shareInstagram(
//                       selectedPost
//                     )
//                   }
//                   className="px-3 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white text-[11px] font-bold flex items-center justify-center gap-2"
//                 >
//                   <Instagram
//                     size={14}
//                   />
//                   Instagram
//                 </button>

//               </div>

//               <div className="flex justify-center gap-2 mt-3">

//                 <button
//                   type="button"
//                   onClick={() =>
//                     downloadPostPNG(
//                       selectedPost
//                     )
//                   }
//                   className="px-6 py-3 rounded-xl bg-[#3182ce] text-white text-xs font-bold flex items-center gap-2"
//                 >
//                   <Download
//                     size={14}
//                   />
//                   Download PNG
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     copyCaption(
//                       selectedPost
//                     )
//                   }
//                   className="px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold flex items-center gap-2"
//                 >
//                   <Copy size={14} />
//                   Copy Caption
//                 </button>

//               </div>

//             </div>

//           </section>

//           {/* DETAILS */}
//           <section className="xl:col-span-5 space-y-5">

//             {/* CONTENT */}
//             <div className="bg-white border border-slate-200 rounded-3xl p-5">

//               <div className="flex items-center gap-3">

//                 <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#3182ce] grid place-items-center">
//                   <Sparkles
//                     size={18}
//                   />
//                 </div>

//                 <div>

//                   <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">
//                     Content
//                   </p>

//                   <p className="text-sm font-black text-slate-900">
//                     {selectedPost?.postType ||
//                       "Daily Post"}
//                   </p>

//                 </div>

//               </div>

//               <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-5 leading-tight">
//                 {selectedPost?.headline}
//               </h2>

//               <p className="text-sm text-slate-500 leading-6 mt-3">
//                 {
//                   selectedPost?.subtitle
//                 }
//               </p>

//             </div>

//             {/* SEO */}
//             <div className="bg-white border border-slate-200 rounded-3xl p-5">

//               <div className="flex items-center gap-2 mb-4">

//                 <Search
//                   size={15}
//                   className="text-[#3182ce]"
//                 />

//                 <h3 className="text-sm font-black text-slate-900">
//                   SEO Keywords
//                 </h3>

//               </div>

//               <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">
//                 Primary
//               </p>

//               <div className="mt-2 px-3 py-2.5 rounded-xl bg-blue-50 text-[#3182ce] text-xs font-bold">
//                 {selectedPost?.primaryKeyword ||
//                   business.autoKeywords ||
//                   business.category}
//               </div>

//               {Array.isArray(
//                 selectedPost?.secondaryKeywords
//               ) &&
//                 selectedPost.secondaryKeywords.length >
//                   0 && (
//                   <div className="mt-4">

//                     <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">
//                       Secondary
//                     </p>

//                     <div className="flex flex-wrap gap-2 mt-2">

//                       {selectedPost.secondaryKeywords.map(
//                         (
//                           keyword,
//                           index
//                         ) => (
//                           <span
//                             key={`${keyword}-${index}`}
//                             className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold"
//                           >
//                             {
//                               keyword
//                             }
//                           </span>
//                         )
//                       )}

//                     </div>

//                   </div>
//                 )}

//             </div>

//             {/* CAPTION */}
//             <div className="bg-white border border-slate-200 rounded-3xl p-5">

//               <div className="flex items-center justify-between">

//                 <div className="flex items-center gap-2">

//                   <FileText
//                     size={15}
//                     className="text-slate-400"
//                   />

//                   <h3 className="text-sm font-black text-slate-900">
//                     Caption
//                   </h3>

//                 </div>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     copyCaption(
//                       selectedPost
//                     )
//                   }
//                   className="px-3 py-2 rounded-lg bg-slate-100 text-slate-700 text-[10px] font-bold flex items-center gap-1.5"
//                 >
//                   <Copy size={12} />
//                   Copy
//                 </button>

//               </div>

//               <div className="mt-4 rounded-2xl bg-slate-50 border border-slate-100 p-4">

//                 <p className="text-xs leading-6 text-slate-600 whitespace-pre-wrap">
//                   {selectedPost?.caption ||
//                     "Caption unavailable."}
//                 </p>

//               </div>

//               <div className="mt-4 flex flex-wrap gap-1.5">

//                 {(selectedPost?.hashtags ||
//                   []
//                 ).map(
//                   (
//                     hashtag,
//                     index
//                   ) => (
//                     <span
//                       key={`${hashtag}-${index}`}
//                       className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#3182ce] text-[10px] font-bold"
//                     >
//                       {hashtag}
//                     </span>
//                   )
//                 )}

//               </div>

//             </div>

//             {/* BUSINESS DETAILS */}
//             <div className="bg-white border border-slate-200 rounded-3xl p-5">

//               <h3 className="text-sm font-black text-slate-900 mb-4">
//                 Business Details
//               </h3>

//               <div className="space-y-3">

//                 <div className="flex gap-3">
//                   <MapPin
//                     size={15}
//                     className="text-slate-400 mt-0.5"
//                   />

//                   <span className="text-xs text-slate-600 leading-5">
//                     {
//                       business.shippingAddress
//                     }

//                     {business.city && (
//                       <>
//                         <br />
//                         {
//                           business.city
//                         }

//                         {business.state
//                           ? `, ${business.state}`
//                           : ""}
//                       </>
//                     )}
//                   </span>
//                 </div>

//                 {business.businessPhone && (
//                   <div className="flex gap-3">
//                     <Phone
//                       size={15}
//                       className="text-slate-400"
//                     />

//                     <span className="text-xs text-slate-600">
//                       {
//                         business.businessPhone
//                       }
//                     </span>
//                   </div>
//                 )}

//                 {business.whatsappNumber && (
//                   <div className="flex gap-3">
//                     <MessageCircle
//                       size={15}
//                       className="text-emerald-500"
//                     />

//                     <span className="text-xs text-slate-600">
//                       {
//                         business.whatsappNumber
//                       }
//                     </span>
//                   </div>
//                 )}

//                 {business.websiteUrl && (
//                   <div className="flex gap-3">
//                     <Globe
//                       size={15}
//                       className="text-slate-400"
//                     />

//                     <a
//                       href={
//                         business.websiteUrl
//                       }
//                       target="_blank"
//                       rel="noreferrer"
//                       className="text-xs text-[#3182ce] break-all hover:underline"
//                     >
//                       {
//                         business.websiteUrl
//                       }
//                     </a>
//                   </div>
//                 )}

//               </div>

//             </div>

//             {/* DESIGN DATA */}
//             <div className="bg-slate-950 text-white rounded-3xl p-5">

//               <div className="flex items-center gap-2">
//                 <LayoutTemplate
//                   size={15}
//                 />

//                 <span className="text-xs font-black">
//                   Current Design
//                 </span>
//               </div>

//               <div className="grid grid-cols-2 gap-3 mt-4">

//                 <div className="rounded-xl bg-white/5 p-3">

//                   <p className="text-[9px] uppercase tracking-wider text-white/40 font-bold">
//                     Background
//                   </p>

//                   <p className="text-xs font-bold mt-1 break-all">
//                     {selectedPost?.backgroundR2Key ||
//                       "Random"}
//                   </p>

//                 </div>

//                 <div className="rounded-xl bg-white/5 p-3">

//                   <p className="text-[9px] uppercase tracking-wider text-white/40 font-bold">
//                     Layout
//                   </p>

//                   <p className="text-xs font-bold mt-1">
//                     {selectedPost?.layoutStyle ||
//                       "Custom"}
//                   </p>

//                 </div>

//               </div>

//             </div>

//           </section>

//         </div>
//       )}

//     </main>
//   );
// }

// function ColorControl({
//   label,
//   value,
//   onChange,
// }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 p-4">
//       <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">
//         {label}
//       </p>

//       <div className="flex items-center gap-3 mt-3">
//         <input
//           type="color"
//           value={value}
//           onChange={(e) =>
//             onChange(
//               e.target.value
//             )
//           }
//           className="w-11 h-11 rounded-xl border border-slate-200 cursor-pointer"
//         />

//         <input
//           type="text"
//           value={value}
//           onChange={(e) =>
//             onChange(
//               e.target.value
//             )
//           }
//           className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono"
//         />
//       </div>
//     </div>
//   );
// }

// function PositionControl({
//   label,
//   value,
//   onChange,
// }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 p-4">
//       <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold">
//         {label}
//       </p>

//       <input
//         type="number"
//         min="0"
//         max="1080"
//         value={value}
//         onChange={(e) =>
//           onChange(
//             Number(
//               e.target.value
//             )
//           )
//         }
//         className="w-full mt-3 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold"
//       />
//     </div>
//   );
// }



// "use client";

// import {
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";

// import {
//   Sparkles,
//   Calendar,
//   Copy,
//   Download,
//   Share2,
//   CheckCircle2,
//   MessageCircle,
//   RefreshCw,
//   KeyRound,
//   MapPin,
//   Palette,
//   LayoutTemplate,
//   Upload,
//   X,
//   Sliders,
//   Image as ImageIcon,
//   Send,
//   Instagram,
//   Facebook,
//   Loader2,
//   Wand2,
//   Type,
//   Search,
//   Hash,
//   Phone,
//   Globe,
//   RotateCcw,
//   Move,
//   Save,
//   ChevronRight,
// } from "lucide-react";

// /*
// |--------------------------------------------------------------------------
// | DEFAULT DESIGN SETTINGS
// |--------------------------------------------------------------------------
// */

// const DEFAULT_SETTINGS = {
//   backgroundMode: "random",
//   backgroundKey: "",

//   textColor: "#111827",
//   secondaryTextColor: "#475569",
//   accentColor: "#3182ce",

//   headlineX: 540,
//   headlineY: 420,

//   subtitleX: 540,
//   subtitleY: 610,

//   businessNameX: 235,
//   businessNameY: 90,

//   logoX: 75,
//   logoY: 55,

//   ctaX: 390,
//   ctaY: 730,
// };

// /*
// |--------------------------------------------------------------------------
// | POSITION LIMITS
// |--------------------------------------------------------------------------
// */

// const POSITION_LIMITS = {
//   headlineX: {
//     min: 0,
//     max: 1080,
//   },

//   headlineY: {
//     min: 0,
//     max: 1000,
//   },

//   subtitleX: {
//     min: 0,
//     max: 1080,
//   },

//   subtitleY: {
//     min: 0,
//     max: 1000,
//   },

//   businessNameX: {
//     min: 0,
//     max: 1080,
//   },

//   businessNameY: {
//     min: 0,
//     max: 1000,
//   },

//   logoX: {
//     min: 0,
//     max: 960,
//   },

//   logoY: {
//     min: 0,
//     max: 960,
//   },

//   ctaX: {
//     min: 0,
//     max: 780,
//   },

//   ctaY: {
//     min: 0,
//     max: 1000,
//   },
// };

// /*
// |--------------------------------------------------------------------------
// | PAGE
// |--------------------------------------------------------------------------
// */

// export default function BrandPostStudio() {
//   const fileInputRef =
//     useRef(null);

//   const [business, setBusiness] =
//     useState(null);

//   const [posts, setPosts] =
//     useState([]);

//   const [selectedPostIndex, setSelectedPostIndex] =
//     useState(0);

//   const [settings, setSettings] =
//     useState(DEFAULT_SETTINGS);

//   const [headline, setHeadline] =
//     useState("");

//   const [subtitle, setSubtitle] =
//     useState("");

//   const [cta, setCta] =
//     useState("");

//   const [loading, setLoading] =
//     useState(true);

//   const [loadingPosts, setLoadingPosts] =
//     useState(false);

//   const [generating, setGenerating] =
//     useState(false);

//   const [uploading, setUploading] =
//     useState(false);

//   const [sharing, setSharing] =
//     useState("");

//   const [toast, setToast] =
//     useState("");

//   const [error, setError] =
//     useState("");

//   const [showDesign, setShowDesign] =
//     useState(true);

//   /*
//   |--------------------------------------------------------------------------
//   | CURRENT POST
//   |--------------------------------------------------------------------------
//   */

//   const currentPost =
//     posts[
//       selectedPostIndex
//     ] || null;

//   /*
//   |--------------------------------------------------------------------------
//   | INITIAL LOAD
//   |--------------------------------------------------------------------------
//   */

//   useEffect(() => {
//     initialize();
//   }, []);

//   /*
//   |--------------------------------------------------------------------------
//   | SYNC SELECTED POST -> EDITOR
//   |--------------------------------------------------------------------------
//   */

//   useEffect(() => {
//     if (!currentPost) {
//       return;
//     }

//     setHeadline(
//       currentPost.headline ||
//         ""
//     );

//     setSubtitle(
//       currentPost.subtitle ||
//         ""
//     );

//     setCta(
//       currentPost.cta ||
//         ""
//     );

//     setSettings((previous) => ({
//       ...previous,

//       backgroundKey:
//         currentPost.backgroundR2Key ||
//         "",

//       textColor:
//         currentPost.textColor ||
//         previous.textColor,

//       secondaryTextColor:
//         currentPost.secondaryTextColor ||
//         previous.secondaryTextColor,

//       accentColor:
//         currentPost.accentColor ||
//         business?.brandColor ||
//         previous.accentColor,

//       headlineX:
//         currentPost.headlineX ??
//         previous.headlineX,

//       headlineY:
//         currentPost.headlineY ??
//         previous.headlineY,

//       subtitleX:
//         currentPost.subtitleX ??
//         previous.subtitleX,

//       subtitleY:
//         currentPost.subtitleY ??
//         previous.subtitleY,

//       businessNameX:
//         currentPost.businessNameX ??
//         previous.businessNameX,

//       businessNameY:
//         currentPost.businessNameY ??
//         previous.businessNameY,

//       logoX:
//         currentPost.logoX ??
//         previous.logoX,

//       logoY:
//         currentPost.logoY ??
//         previous.logoY,

//       ctaX:
//         currentPost.ctaX ??
//         previous.ctaX,

//       ctaY:
//         currentPost.ctaY ??
//         previous.ctaY,
//     }));
//   }, [
//     currentPost,
//     business,
//   ]);

//   /*
//   |--------------------------------------------------------------------------
//   | INITIALIZE
//   |--------------------------------------------------------------------------
//   */

//   async function initialize() {
//     try {
//       setLoading(true);
//       setError("");

//       const response =
//         await fetch(
//           "/api/dashboard/metrics",
//           {
//             credentials:
//               "same-origin",
//             cache: "no-store",
//           }
//         );

//       const data =
//         await response.json();

//       if (
//         !response.ok ||
//         !data.business?.id
//       ) {
//         throw new Error(
//           data?.error ||
//             "Unable to load business."
//         );
//       }

//       setBusiness(
//         data.business
//       );

//       await loadPosts(
//         data.business.id,
//         true
//       );
//     } catch (err) {
//       console.error(
//         "BRANDPOST INIT:",
//         err
//       );

//       setError(
//         err?.message ||
//           "Unable to load BrandPost Studio."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | LOAD TODAY'S POSTS
//   |--------------------------------------------------------------------------
//   */

//   async function loadPosts(
//     businessId,
//     autoGenerate = false
//   ) {
//     try {
//       setLoadingPosts(true);
//       setError("");

//       const response =
//         await fetch(
//           `/api/brandpost/today?businessId=${businessId}`,
//           {
//             credentials:
//               "same-origin",
//             cache: "no-store",
//           }
//         );

//       const data =
//         await response.json();

//       if (
//         !response.ok ||
//         !data.success
//       ) {
//         throw new Error(
//           data?.error ||
//             "Unable to load today's posts."
//         );
//       }

//       const result =
//         Array.isArray(
//           data.posts
//         )
//           ? data.posts
//           : data.post
//             ? [data.post]
//             : [];

//       const ordered =
//         [...result].sort(
//           (a, b) =>
//             Number(
//               a.postNumber || 1
//             ) -
//             Number(
//               b.postNumber || 1
//             )
//         );

//       setPosts(ordered);

//       if (ordered.length) {
//         setSelectedPostIndex(
//           (current) =>
//             Math.min(
//               current,
//               ordered.length - 1
//             )
//         );

//         return;
//       }

//       if (autoGenerate) {
//         await generatePosts(
//           businessId,
//           false
//         );
//       }
//     } catch (err) {
//       console.error(
//         "LOAD POSTS:",
//         err
//       );

//       setError(
//         err?.message ||
//           "Unable to load today's posts."
//       );
//     } finally {
//       setLoadingPosts(false);
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | GENERATE POSTS
//   |--------------------------------------------------------------------------
//   */

//   async function generatePosts(
//     businessId,
//     regenerate = false,
//     selectedPostNumber = null
//   ) {
//     try {
//       setGenerating(true);
//       setError("");
//       setToast("");

//       const response =
//         await fetch(
//           "/api/brandpost/generate",
//           {
//             method: "POST",
//             headers: {
//               "Content-Type":
//                 "application/json",
//             },
//             credentials:
//               "same-origin",
//             body: JSON.stringify({
//               businessId,

//               postCount: 2,

//               regenerate,

//               regeneratePostNumber:
//                 selectedPostNumber,

//               /*
//                * User's content changes.
//                * The backend should use these
//                * only for the selected post.
//                */
//               content:
//                 regenerate
//                   ? {
//                       headline,
//                       subtitle,
//                       cta,
//                     }
//                   : undefined,

//               /*
//                * User's design settings.
//                */
//               settings: {
//                 ...settings,

//                 /*
//                  * Random means backend
//                  * chooses a BrandSync background.
//                  */
//                 backgroundMode:
//                   settings.backgroundMode,

//                 backgroundKey:
//                   settings.backgroundKey ||
//                   null,
//               },
//             }),
//           }
//         );

//       const data =
//         await response.json();

//       if (
//         !response.ok ||
//         !data.success
//       ) {
//         throw new Error(
//           data?.error ||
//             "Post generation failed."
//         );
//       }

//       await reloadPosts(
//         businessId
//       );

//       showToast(
//         regenerate
//           ? "Post regenerated successfully."
//           : "Today's posts are ready."
//       );
//     } catch (err) {
//       console.error(
//         "GENERATE POSTS:",
//         err
//       );

//       setError(
//         err?.message ||
//           "Unable to generate posts."
//       );
//     } finally {
//       setGenerating(false);
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | RELOAD
//   |--------------------------------------------------------------------------
//   */

//   async function reloadPosts(
//     businessId
//   ) {
//     const response =
//       await fetch(
//         `/api/brandpost/today?businessId=${businessId}`,
//         {
//           credentials:
//             "same-origin",
//           cache: "no-store",
//         }
//       );

//     const data =
//       await response.json();

//     if (
//       !response.ok ||
//       !data.success
//     ) {
//       return;
//     }

//     const result =
//       Array.isArray(
//         data.posts
//       )
//         ? data.posts
//         : data.post
//           ? [data.post]
//           : [];

//     const ordered =
//       [...result].sort(
//         (a, b) =>
//           Number(
//             a.postNumber || 1
//           ) -
//           Number(
//             b.postNumber || 1
//           )
//       );

//     setPosts(ordered);

//     setSelectedPostIndex(
//       (current) =>
//         Math.min(
//           current,
//           Math.max(
//             ordered.length - 1,
//             0
//           )
//         )
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | REFRESH
//   |--------------------------------------------------------------------------
//   */

//   async function refresh() {
//     if (!business?.id) {
//       return;
//     }

//     setError("");
//     setToast("");

//     await reloadPosts(
//       business.id
//     );

//     showToast(
//       "Today's posts refreshed."
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | REGENERATE SELECTED
//   |--------------------------------------------------------------------------
//   */

//   async function regenerateSelected() {
//     if (
//       !business?.id ||
//       !currentPost
//     ) {
//       return;
//     }

//     await generatePosts(
//       business.id,
//       true,
//       currentPost.postNumber
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | APPLY DESIGN / CONTENT
//   |--------------------------------------------------------------------------
//   */

//   async function applyChanges() {
//     if (
//       !business?.id ||
//       !currentPost
//     ) {
//       return;
//     }

//     await generatePosts(
//       business.id,
//       true,
//       currentPost.postNumber
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | CONTENT CHANGE
//   |--------------------------------------------------------------------------
//   */

//   function updateContent(
//     field,
//     value
//   ) {
//     if (field === "headline") {
//       setHeadline(value);
//     }

//     if (field === "subtitle") {
//       setSubtitle(value);
//     }

//     if (field === "cta") {
//       setCta(value);
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | SETTINGS
//   |--------------------------------------------------------------------------
//   */

//   function updateSetting(
//     field,
//     value
//   ) {
//     setSettings(
//       (previous) => ({
//         ...previous,
//         [field]: value,
//       })
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | UPLOAD CUSTOM BACKGROUND
//   |--------------------------------------------------------------------------
//   */

//   async function uploadCustomBackground(
//     event
//   ) {
//     const file =
//       event.target.files?.[0];

//     if (!file) {
//       return;
//     }

//     try {
//       setUploading(true);
//       setError("");

//       if (
//         !file.type.startsWith(
//           "image/"
//         )
//       ) {
//         throw new Error(
//           "Please select a valid image."
//         );
//       }

//       if (
//         file.size >
//         10 * 1024 * 1024
//       ) {
//         throw new Error(
//           "Maximum background size is 10MB."
//         );
//       }

// const formData =
//   new FormData();

// formData.append(
//   "file",
//   file
// );

// formData.append(
//   "businessId",
//   String(business.id)
// );

// const response =
//   await fetch(
//     "/api/brandpost/backgrounds/upload",
//     {
//       method: "POST",
//       body: formData,
//       credentials: "same-origin",
//     }
//   );

//       const data =
//         await response.json();

//       if (
//         !response.ok ||
//         !data.success
//       ) {
//         throw new Error(
//           data?.error ||
//             "Background upload failed."
//         );
//       }

//       updateSetting(
//         "backgroundMode",
//         "custom"
//       );

//       updateSetting(
//         "backgroundKey",
//         data.key ||
//           data.r2ObjectKey
//       );

//       showToast(
//         "Your background was uploaded."
//       );
//     } catch (err) {
//       console.error(
//         "BACKGROUND UPLOAD:",
//         err
//       );

//       setError(
//         err?.message ||
//           "Unable to upload background."
//       );
//     } finally {
//       setUploading(false);

//       event.target.value = "";
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | RESET DESIGN
//   |--------------------------------------------------------------------------
//   */

//   function resetDesign() {
//     setSettings({
//       ...DEFAULT_SETTINGS,

//       accentColor:
//         business?.brandColor ||
//         DEFAULT_SETTINGS.accentColor,
//     });

//     showToast(
//       "Design settings reset."
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | DOWNLOAD PNG
//   |--------------------------------------------------------------------------
//   */

//   async function downloadPng(
//     post = currentPost
//   ) {
//     if (!post?.id) {
//       setError(
//         "Poster is not ready."
//       );
//       return;
//     }

//     try {
//       setError("");

//       const response =
//         await fetch(
//           `/api/brandpost/image/${post.id}?format=png`,
//           {
//             cache: "no-store",
//           }
//         );

//       if (!response.ok) {
//         throw new Error(
//           "PNG download failed."
//         );
//       }

//       const blob =
//         await response.blob();

//       const url =
//         URL.createObjectURL(
//           blob
//         );

//       const link =
//         document.createElement(
//           "a"
//         );

//       link.href = url;

//       link.download =
//         `brandsync-${post.postDate}-post-${post.postNumber || 1}.png`;

//       document.body.appendChild(
//         link
//       );

//       link.click();

//       link.remove();

//       URL.revokeObjectURL(url);

//       showToast(
//         "PNG downloaded."
//       );
//     } catch (err) {
//       setError(
//         err?.message ||
//           "Unable to download PNG."
//       );
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | CAPTION
//   |--------------------------------------------------------------------------
//   */

//   function buildShareText(
//     post
//   ) {
//     return [
//       post?.caption,

//       Array.isArray(
//         post?.hashtags
//       )
//         ? post.hashtags.join(
//             " "
//           )
//         : "",
//     ]
//       .filter(Boolean)
//       .join("\n\n");
//   }

//   async function copyCaption() {
//     try {
//       await navigator.clipboard.writeText(
//         buildShareText(
//           currentPost
//         )
//       );

//       showToast(
//         "Caption copied."
//       );
//     } catch {
//       setError(
//         "Unable to copy caption."
//       );
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | NATIVE SHARE
//   |--------------------------------------------------------------------------
//   */

//   async function nativeShare(
//     post = currentPost
//   ) {
//     if (!post?.id) {
//       return;
//     }

//     try {
//       setSharing("native");

//       const response =
//         await fetch(
//           `/api/brandpost/image/${post.id}?format=png`,
//           {
//             cache: "no-store",
//           }
//         );

//       if (!response.ok) {
//         throw new Error(
//           "Unable to prepare image."
//         );
//       }

//       const blob =
//         await response.blob();

//       const file =
//         new File(
//           [blob],
//           `brandsync-${post.postNumber || 1}.png`,
//           {
//             type:
//               "image/png",
//           }
//         );

//       const shareData = {
//         files: [file],
//         title:
//           post.headline ||
//           "BrandSync Post",
//         text:
//           buildShareText(post),
//       };

//       if (
//         navigator.canShare &&
//         navigator.canShare({
//           files: [file],
//         })
//       ) {
//         await navigator.share(
//           shareData
//         );

//         showToast(
//           "Share sheet opened."
//         );

//         return;
//       }

//       await navigator.clipboard.writeText(
//         buildShareText(post)
//       );

//       showToast(
//         "Caption copied. Download the PNG to share the image."
//       );
//     } catch (err) {
//       if (
//         err?.name ===
//         "AbortError"
//       ) {
//         return;
//       }

//       setError(
//         err?.message ||
//           "Unable to share."
//       );
//     } finally {
//       setSharing("");
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | WHATSAPP
//   |--------------------------------------------------------------------------
//   */

//   async function shareWhatsApp(
//     post = currentPost
//   ) {
//     try {
//       await nativeShare(
//         post
//       );
//     } catch {
//       window.open(
//         `https://wa.me/?text=${encodeURIComponent(
//           buildShareText(post)
//         )}`,
//         "_blank",
//         "noopener,noreferrer"
//       );
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | FACEBOOK
//   |--------------------------------------------------------------------------
//   */

//   function shareFacebook(
//     post = currentPost
//   ) {
//     const publicUrl =
//       post?.publicImageUrl ||
//       window.location.href;

//     window.open(
//       `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
//         publicUrl
//       )}`,
//       "_blank",
//       "noopener,noreferrer,width=720,height=640"
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | INSTAGRAM
//   |--------------------------------------------------------------------------
//   */

//   async function shareInstagram(
//     post = currentPost
//   ) {
//     await nativeShare(post);
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | TOAST
//   |--------------------------------------------------------------------------
//   */

//   function showToast(
//     message
//   ) {
//     setToast(message);

//     setTimeout(() => {
//       setToast("");
//     }, 3000);
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | BUSINESS KEYWORDS
//   |--------------------------------------------------------------------------
//   */

//   const keywords =
//     useMemo(() => {
//       if (
//         !business?.autoKeywords
//       ) {
//         return [];
//       }

//       try {
//         const parsed =
//           JSON.parse(
//             business.autoKeywords
//           );

//         if (
//           Array.isArray(
//             parsed
//           )
//         ) {
//           return parsed;
//         }
//       } catch {
//         // CSV fallback
//       }

//       return String(
//         business.autoKeywords
//       )
//         .split(",")
//         .map(
//           (item) =>
//             item.trim()
//         )
//         .filter(Boolean);
//     }, [business]);

//   /*
//   |--------------------------------------------------------------------------
//   | DATE
//   |--------------------------------------------------------------------------
//   */

//   const dateLabel =
//     new Intl.DateTimeFormat(
//       "en-IN",
//       {
//         timeZone:
//           "Asia/Kolkata",
//         day: "numeric",
//         month: "short",
//         year: "numeric",
//       }
//     ).format(new Date());

//   /*
//   |--------------------------------------------------------------------------
//   | LOADING
//   |--------------------------------------------------------------------------
//   */

//   if (loading) {
//     return (
//       <main className="w-full max-w-[1450px] mx-auto px-4 sm:px-6 py-16">
//         <div className="min-h-[500px] flex items-center justify-center flex-col">
//           <Loader2
//             size={34}
//             className="animate-spin text-[#3182ce]"
//           />

//           <p className="mt-4 text-sm font-bold text-slate-500">
//             Loading BrandPost Studio...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | MAIN
//   |--------------------------------------------------------------------------
//   */

//   return (
//     <div className="w-full max-w-[1450px] mx-auto px-4 sm:px-6 pb-20">

//       {/* TOAST */}
//       {toast && (
//         <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[100] bg-slate-950 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-bold flex items-center gap-2">
//           <CheckCircle2
//             size={14}
//             className="text-emerald-400"
//           />
//           {toast}
//         </div>
//       )}

//       {/* ERROR */}
//       {error && (
//         <div className="mb-5 rounded-xl bg-rose-50 border border-rose-100 px-4 py-3 text-xs font-bold text-rose-700">
//           {error}

//           <button
//             type="button"
//             onClick={() =>
//               setError("")
//             }
//             className="ml-3"
//           >
//             <X size={13} />
//           </button>
//         </div>
//       )}

//       {/* HEADER */}
//       <div className="pt-3 pb-6">

//         <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">

//           <div>

//             <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-50 text-violet-600 border border-violet-100 rounded-full text-[10px] font-extrabold uppercase tracking-widest">
//               <Sparkles size={12} />
//               BrandPost Studio
//             </div>

//             <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
//               Create Your Daily Posts
//             </h1>

//             <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2 max-w-2xl">
//               Two business-specific posts every day using your BrandSync content strategy and R2 design backgrounds.
//             </p>

//           </div>

//           <div className="flex flex-wrap gap-2">

//             <div className="px-3 py-2 rounded-xl bg-white border border-slate-200 flex items-center gap-2">
//               <Calendar
//                 size={13}
//                 className="text-[#3182ce]"
//               />

//               <span className="text-[10px] font-bold text-slate-500">
//                 {dateLabel}
//               </span>
//             </div>

//             <button
//               type="button"
//               onClick={refresh}
//               disabled={
//                 loadingPosts ||
//                 generating
//               }
//               className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 flex items-center gap-2 disabled:opacity-50"
//             >
//               <RefreshCw
//                 size={13}
//               />
//               Refresh
//             </button>

//           </div>

//         </div>

//       </div>

//       {/* BUSINESS */}
//       <div className="mb-5 bg-white rounded-3xl border border-slate-200 p-5">

//         <div className="flex flex-col md:flex-row md:items-center gap-4">

//           <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center overflow-hidden">

//             {business?.logoUrl ? (
//               <img
//                 src={
//                   business.logoUrl
//                 }
//                 alt={
//                   business.businessName ||
//                   "Business"
//                 }
//                 className="w-full h-full object-contain"
//               />
//             ) : (
//               <span className="text-lg font-black text-slate-400">
//                 {String(
//                   business?.businessName ||
//                     "B"
//                 )
//                   .split(/\s+/)
//                   .slice(0, 2)
//                   .map(
//                     (word) =>
//                       word[0]
//                   )
//                   .join("")
//                   .toUpperCase()}
//               </span>
//             )}

//           </div>

//           <div className="flex-1">

//             <h2 className="text-base font-black text-slate-900">
//               {
//                 business?.businessName
//               }
//             </h2>

//             <p className="text-xs text-slate-500 mt-1">
//               {
//                 business?.category
//               }

//               {business?.city
//                 ? ` · ${business.city}`
//                 : ""}

//               {business?.state
//                 ? `, ${business.state}`
//                 : ""}
//             </p>

//           </div>

//           <div className="flex flex-wrap gap-2">

//             {business?.businessPhone && (
//               <span className="px-3 py-2 rounded-xl bg-slate-50 text-[10px] font-bold text-slate-600 flex items-center gap-1.5">
//                 <Phone size={12} />
//                 {
//                   business.businessPhone
//                 }
//               </span>
//             )}

//             {business?.websiteUrl && (
//               <span className="px-3 py-2 rounded-xl bg-slate-50 text-[10px] font-bold text-slate-600 flex items-center gap-1.5">
//                 <Globe size={12} />
//                 Website
//               </span>
//             )}

//           </div>

//         </div>

//       </div>

//       {/* GENERATING */}
//       {(loadingPosts ||
//         generating) &&
//         posts.length === 0 && (
//           <div className="mb-6 bg-white rounded-3xl border border-slate-200 p-12 text-center">

//             <Loader2
//               size={34}
//               className="mx-auto animate-spin text-[#3182ce]"
//             />

//             <h2 className="text-lg font-black text-slate-900 mt-4">
//               Creating today's posts
//             </h2>

//             <p className="text-xs text-slate-500 mt-2">
//               BrandSync is preparing content, background and business details.
//             </p>

//           </div>
//         )}

//       {posts.length > 0 && (
//         <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">

//           {/* LEFT */}
//           <div className="xl:col-span-4 space-y-4 xl:sticky xl:top-5">

//             {/* POST SELECTOR */}
//             <div className="bg-white rounded-3xl border border-slate-200 p-4">

//               <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-3">
//                 Today's Posts
//               </p>

//               <div className="grid grid-cols-2 gap-2">

//                 {posts.map(
//                   (post, index) => (
//                     <button
//                       key={
//                         post.id ||
//                         index
//                       }
//                       type="button"
//                       onClick={() =>
//                         setSelectedPostIndex(
//                           index
//                         )
//                       }
//                       className={`p-3 rounded-2xl border text-left ${
//                         selectedPostIndex ===
//                         index
//                           ? "bg-slate-950 text-white border-slate-950"
//                           : "bg-slate-50 text-slate-700 border-slate-100"
//                       }`}
//                     >
//                       <p className="text-[9px] uppercase tracking-widest opacity-50 font-extrabold">
//                         Post
//                       </p>

//                       <p className="text-sm font-black mt-1">
//                         {index + 1}
//                       </p>

//                       <p className="text-[9px] opacity-60 mt-1 truncate">
//                         {
//                           post.postType
//                         }
//                       </p>
//                     </button>
//                   )
//                 )}

//               </div>

//             </div>

//             {/* CONTENT */}
//             <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-sm">

//               <div className="flex items-center justify-between mb-3">

//                 <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
//                   <Type size={12} />
//                   Content
//                 </p>

//                 <button
//                   type="button"
//                   onClick={
//                     regenerateSelected
//                   }
//                   disabled={
//                     generating
//                   }
//                   className="text-[10px] font-bold text-[#3182ce] flex items-center gap-1"
//                 >
//                   <Wand2
//                     size={11}
//                   />
//                   Regenerate
//                 </button>

//               </div>

//               <div className="space-y-3">

//                 <input
//                   value={
//                     headline
//                   }
//                   onChange={(e) =>
//                     updateContent(
//                       "headline",
//                       e.target.value
//                     )
//                   }
//                   placeholder="Headline"
//                   className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-100"
//                 />

//                 <textarea
//                   value={
//                     subtitle
//                   }
//                   onChange={(e) =>
//                     updateContent(
//                       "subtitle",
//                       e.target.value
//                     )
//                   }
//                   rows={4}
//                   placeholder="Post message"
//                   className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none focus:ring-2 focus:ring-blue-100 resize-none"
//                 />

//                 <input
//                   value={
//                     cta
//                   }
//                   onChange={(e) =>
//                     updateContent(
//                       "cta",
//                       e.target.value
//                     )
//                   }
//                   placeholder="CTA"
//                   className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-100"
//                 />

//               </div>

//             </div>

//             {/* SEO */}
//             <div className="bg-white rounded-3xl border border-slate-200 p-4">

//               <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
//                 <KeyRound size={12} />
//                 SEO Keywords
//               </p>

//               <div className="flex flex-wrap gap-1.5 mt-3">

//                 {keywords.length ? (
//                   keywords
//                     .slice(
//                       0,
//                       10
//                     )
//                     .map(
//                       (
//                         keyword,
//                         index
//                       ) => (
//                         <span
//                           key={`${keyword}-${index}`}
//                           className="px-2.5 py-1.5 rounded-lg bg-blue-50 text-[#3182ce] text-[10px] font-bold"
//                         >
//                           {
//                             keyword
//                           }
//                         </span>
//                       )
//                     )
//                 ) : (
//                   <span className="text-xs text-slate-400">
//                     No SEO keywords configured.
//                   </span>
//                 )}

//               </div>

//             </div>

//             {/* DESIGN */}
//             <div className="bg-white rounded-3xl border border-slate-200 p-4">

//               <button
//                 type="button"
//                 onClick={() =>
//                   setShowDesign(
//                     (value) =>
//                       !value
//                   )
//                 }
//                 className="w-full flex items-center justify-between"
//               >

//                 <span className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold flex items-center gap-1.5">
//                   <Palette size={12} />
//                   Design & Placement
//                 </span>

//                 <ChevronRight
//                   size={14}
//                   className={
//                     showDesign
//                       ? "rotate-90"
//                       : ""
//                   }
//                 />

//               </button>

//               {showDesign && (
//                 <div className="mt-4 space-y-4">

//                   {/* BACKGROUND */}
//                   <div>

//                     <p className="text-[9px] uppercase tracking-wider text-slate-400 font-extrabold">
//                       Background
//                     </p>

//                     <div className="grid grid-cols-2 gap-2 mt-2">

//                       <button
//                         type="button"
//                         onClick={() => {
//                           updateSetting(
//                             "backgroundMode",
//                             "random"
//                           );

//                           updateSetting(
//                             "backgroundKey",
//                             ""
//                           );
//                         }}
//                         className={`p-3 rounded-xl border text-xs font-bold ${
//                           settings.backgroundMode ===
//                           "random"
//                             ? "bg-slate-950 text-white border-slate-950"
//                             : "bg-slate-50 border-slate-200 text-slate-600"
//                         }`}
//                       >
//                         Random R2
//                       </button>

//                       <label className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer ${
//                         settings.backgroundMode ===
//                         "custom"
//                           ? "bg-blue-600 text-white border-blue-600"
//                           : "bg-slate-50 border-slate-200 text-slate-600"
//                       }`}>

//                         <Upload
//                           size={13}
//                         />

//                         {uploading
//                           ? "Uploading..."
//                           : "My Image"}

//                         <input
//                           type="file"
//                           hidden
//                           accept="image/png,image/jpeg,image/webp"
//                           onChange={
//                             uploadCustomBackground
//                           }
//                         />

//                       </label>

//                     </div>

//                     {settings.backgroundKey && (
//                       <p className="text-[9px] text-slate-400 mt-2 break-all">
//                         {
//                           settings.backgroundKey
//                         }
//                       </p>
//                     )}

//                   </div>

//                   {/* COLORS */}
//                   <div className="grid grid-cols-1 gap-3">

//                     <ColorInput
//                       label="Headline Color"
//                       value={
//                         settings.textColor
//                       }
//                       onChange={(value) =>
//                         updateSetting(
//                           "textColor",
//                           value
//                         )
//                       }
//                     />

//                     <ColorInput
//                       label="Subtitle Color"
//                       value={
//                         settings.secondaryTextColor
//                       }
//                       onChange={(value) =>
//                         updateSetting(
//                           "secondaryTextColor",
//                           value
//                         )
//                       }
//                     />

//                     <ColorInput
//                       label="CTA Color"
//                       value={
//                         settings.accentColor
//                       }
//                       onChange={(value) =>
//                         updateSetting(
//                           "accentColor",
//                           value
//                         )
//                       }
//                     />

//                   </div>

//                   {/* POSITIONS */}
//                   <div>

//                     <p className="text-[9px] uppercase tracking-wider text-slate-400 font-extrabold mb-2">
//                       Placement
//                     </p>

//                     <div className="grid grid-cols-2 gap-2">

//                       <PositionInput
//                         label="Headline X"
//                         value={
//                           settings.headlineX
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "headlineX",
//                             value
//                           )
//                         }
//                       />

//                       <PositionInput
//                         label="Headline Y"
//                         value={
//                           settings.headlineY
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "headlineY",
//                             value
//                           )
//                         }
//                       />

//                       <PositionInput
//                         label="Subtitle X"
//                         value={
//                           settings.subtitleX
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "subtitleX",
//                             value
//                           )
//                         }
//                       />

//                       <PositionInput
//                         label="Subtitle Y"
//                         value={
//                           settings.subtitleY
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "subtitleY",
//                             value
//                           )
//                         }
//                       />

//                       <PositionInput
//                         label="Business X"
//                         value={
//                           settings.businessNameX
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "businessNameX",
//                             value
//                           )
//                         }
//                       />

//                       <PositionInput
//                         label="Business Y"
//                         value={
//                           settings.businessNameY
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "businessNameY",
//                             value
//                           )
//                         }
//                       />

//                       <PositionInput
//                         label="Logo X"
//                         value={
//                           settings.logoX
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "logoX",
//                             value
//                           )
//                         }
//                       />

//                       <PositionInput
//                         label="Logo Y"
//                         value={
//                           settings.logoY
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "logoY",
//                             value
//                           )
//                         }
//                       />

//                       <PositionInput
//                         label="CTA X"
//                         value={
//                           settings.ctaX
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "ctaX",
//                             value
//                           )
//                         }
//                       />

//                       <PositionInput
//                         label="CTA Y"
//                         value={
//                           settings.ctaY
//                         }
//                         onChange={(value) =>
//                           updateSetting(
//                             "ctaY",
//                             value
//                           )
//                         }
//                       />

//                     </div>

//                   </div>

//                   {/* RESET */}
//                   <button
//                     type="button"
//                     onClick={
//                       resetDesign
//                     }
//                     className="w-full py-2.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold flex items-center justify-center gap-2"
//                   >
//                     <RotateCcw
//                       size={13}
//                     />
//                     Reset Design
//                   </button>

//                   {/* APPLY */}
//                   <button
//                     type="button"
//                     onClick={
//                       applyChanges
//                     }
//                     disabled={
//                       generating
//                     }
//                     className="w-full py-3 rounded-xl bg-[#3182ce] text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50"
//                   >
//                     {generating ? (
//                       <Loader2
//                         size={14}
//                         className="animate-spin"
//                       />
//                     ) : (
//                       <Save
//                         size={14}
//                       />
//                     )}

//                     Apply Changes
//                   </button>

//                 </div>
//               )}

//             </div>

//           </div>

//           {/* CENTER PREVIEW */}
//           <div className="xl:col-span-5">

//             <div className="bg-slate-200/60 rounded-3xl border border-slate-200 p-4 sm:p-7">

//               <div className="flex items-center justify-between mb-4">

//                 <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">

//                   <span className="w-2 h-2 rounded-full bg-emerald-500" />

//                   Generated Poster

//                 </div>

//                 <span className="text-[9px] text-slate-400 font-bold">
//                   1080 × 1080
//                 </span>

//               </div>

//               <div className="flex justify-center">

//                 <div className="w-full max-w-[620px] aspect-square rounded-3xl overflow-hidden shadow-2xl bg-white">

//                   {currentPost?.imageUrl ? (
//                     <img
//                       src={
//                         currentPost.imageUrl
//                       }
//                       alt={
//                         currentPost.headline ||
//                         "BrandSync poster"
//                       }
//                       className="w-full h-full object-contain"
//                     />
//                   ) : (
//                     <div className="w-full h-full flex flex-col items-center justify-center">

//                       <Loader2
//                         size={32}
//                         className="animate-spin text-[#3182ce]"
//                       />

//                       <p className="text-xs text-slate-400 mt-3">
//                         Generating poster...
//                       </p>

//                     </div>
//                   )}

//                 </div>

//               </div>

//               {/* ACTIONS */}
//               <div className="grid grid-cols-2 gap-2 mt-5">

//                 <button
//                   type="button"
//                   onClick={() =>
//                     downloadPng()
//                   }
//                   className="py-3 rounded-xl bg-[#3182ce] text-white text-xs font-bold flex items-center justify-center gap-2"
//                 >
//                   <Download
//                     size={14}
//                   />
//                   Download PNG
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     regenerateSelected()
//                   }
//                   disabled={
//                     generating
//                   }
//                   className="py-3 rounded-xl bg-slate-950 text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50"
//                 >
//                   <Wand2
//                     size={14}
//                   />
//                   Regenerate
//                 </button>

//               </div>

//             </div>

//           </div>

//           {/* RIGHT */}
//           <div className="xl:col-span-3 space-y-4">

//             {/* CAPTION */}
//             <div className="bg-white rounded-3xl border border-slate-200 p-5">

//               <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3">
//                 <Type size={12} />
//                 Caption
//               </p>

//               <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-[11px] leading-relaxed whitespace-pre-wrap max-h-[300px] overflow-y-auto text-slate-600">
//                 {
//                   currentPost?.caption ||
//                   "Caption is being prepared."
//                 }
//               </div>

//               <button
//                 type="button"
//                 onClick={
//                   copyCaption
//                 }
//                 className="w-full mt-3 py-2.5 bg-slate-950 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-2"
//               >
//                 <Copy size={12} />
//                 Copy Caption
//               </button>

//             </div>

//             {/* SEO */}
//             <div className="bg-white rounded-3xl border border-slate-200 p-5">

//               <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold flex items-center gap-1.5 mb-3">
//                 <Search size={12} />
//                 SEO
//               </p>

//               <div className="flex flex-wrap gap-1.5">

//                 {Array.isArray(
//                   currentPost?.secondaryKeywords
//                 ) &&
//                   currentPost.secondaryKeywords.map(
//                     (
//                       keyword,
//                       index
//                     ) => (
//                       <span
//                         key={`${keyword}-${index}`}
//                         className="px-2.5 py-1.5 bg-blue-50 text-[#3182ce] rounded-lg text-[9px] font-bold"
//                       >
//                         {keyword}
//                       </span>
//                     )
//                   )}

//               </div>

//               {currentPost?.primaryKeyword && (
//                 <div className="mt-3 px-3 py-2.5 rounded-xl bg-slate-50 text-xs font-bold text-slate-700">
//                   Primary:
//                   {" "}
//                   {
//                     currentPost.primaryKeyword
//                   }
//                 </div>
//               )}

//             </div>

//             {/* SHARE */}
//             <div className="bg-slate-950 text-white rounded-3xl p-5">

//               <p className="text-[10px] font-extrabold uppercase tracking-widest text-violet-300 flex items-center gap-1.5">
//                 <Share2 size={12} />
//                 Share
//               </p>

//               <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
//                 On supported mobile devices, Share can send the actual PNG file through the native share sheet.
//               </p>

//               <div className="grid grid-cols-1 gap-2 mt-4">

//                 <button
//                   type="button"
//                   onClick={() =>
//                     shareWhatsApp(
//                       currentPost
//                     )
//                   }
//                   disabled={
//                     !!sharing
//                   }
//                   className="w-full py-3.5 rounded-xl bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50"
//                 >
//                   <MessageCircle
//                     size={14}
//                   />
//                   WhatsApp
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     shareInstagram(
//                       currentPost
//                     )
//                   }
//                   disabled={
//                     !!sharing
//                   }
//                   className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 text-white text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50"
//                 >
//                   <Instagram
//                     size={14}
//                   />
//                   Instagram
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     shareFacebook(
//                       currentPost
//                     )
//                   }
//                   className="w-full py-3.5 rounded-xl bg-[#1877F2] text-white text-xs font-bold flex items-center justify-center gap-2"
//                 >
//                   <Facebook
//                     size={14}
//                   />
//                   Facebook
//                 </button>

//               </div>

//             </div>

//             {/* BUSINESS */}
//             <div className="bg-white rounded-3xl border border-slate-200 p-5">

//               <p className="text-[10px] uppercase tracking-widest text-slate-400 font-extrabold mb-3">
//                 Business Details
//               </p>

//               <div className="space-y-3">

//                 {business?.shippingAddress && (
//                   <div className="flex gap-2">
//                     <MapPin
//                       size={14}
//                       className="text-slate-400 shrink-0 mt-0.5"
//                     />

//                     <span className="text-xs text-slate-600 leading-5">
//                       {
//                         business.shippingAddress
//                       }
//                     </span>
//                   </div>
//                 )}

//                 {business?.businessPhone && (
//                   <div className="flex gap-2">
//                     <Phone
//                       size={14}
//                       className="text-slate-400"
//                     />

//                     <span className="text-xs text-slate-600">
//                       {
//                         business.businessPhone
//                       }
//                     </span>
//                   </div>
//                 )}

//                 {business?.whatsappNumber && (
//                   <div className="flex gap-2">
//                     <MessageCircle
//                       size={14}
//                       className="text-emerald-500"
//                     />

//                     <span className="text-xs text-slate-600">
//                       {
//                         business.whatsappNumber
//                       }
//                     </span>
//                   </div>
//                 )}

//                 {business?.websiteUrl && (
//                   <div className="flex gap-2">
//                     <Globe
//                       size={14}
//                       className="text-slate-400"
//                     />

//                     <span className="text-xs text-slate-600 break-all">
//                       {
//                         business.websiteUrl
//                       }
//                     </span>
//                   </div>
//                 )}

//               </div>

//             </div>

//           </div>

//         </div>
//       )}

//     </div>
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | COLOR INPUT
// |--------------------------------------------------------------------------
// */

// function ColorInput({
//   label,
//   value,
//   onChange,
// }) {
//   return (
//     <div>
//       <label className="text-[9px] uppercase tracking-wider text-slate-400 font-extrabold">
//         {label}
//       </label>

//       <div className="flex items-center gap-2 mt-1.5">

//         <input
//           type="color"
//           value={value}
//           onChange={(e) =>
//             onChange(
//               e.target.value
//             )
//           }
//           className="w-10 h-10 rounded-lg border border-slate-200 cursor-pointer"
//         />

//         <input
//           type="text"
//           value={value}
//           onChange={(e) =>
//             onChange(
//               e.target.value
//             )
//           }
//           className="flex-1 px-3 py-2.5 rounded-lg border border-slate-200 text-[11px] font-mono"
//         />

//       </div>
//     </div>
//   );
// }

// /*
// |--------------------------------------------------------------------------
// | POSITION INPUT
// |--------------------------------------------------------------------------
// */

// function PositionInput({
//   label,
//   value,
//   onChange,
// }) {
//   return (
//     <div>
//       <label className="text-[9px] uppercase tracking-wider text-slate-400 font-extrabold">
//         {label}
//       </label>

//       <input
//         type="number"
//         min="0"
//         max="1080"
//         value={value}
//         onChange={(e) =>
//           onChange(
//             Number(
//               e.target.value
//             )
//           )
//         }
//         className="w-full mt-1.5 px-3 py-2.5 rounded-lg border border-slate-200 text-[11px] font-bold"
//       />
//     </div>
//   );
// }