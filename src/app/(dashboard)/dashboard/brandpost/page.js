
// "use client";

// import { useState, useEffect, useMemo, useRef, useCallback } from "react";
// import {
//   Sparkles, Calendar, Gift, Lightbulb, Heart, Rocket, Copy, Download, Share2,
//   CheckCircle2, ImageDown, Wand2, Type, Palette, LayoutTemplate,
//   MessageCircle, RefreshCw, KeyRound, MapPin, Star, QrCode, Settings,
//   PartyPopper, Sun, Moon, Trophy, Crown, Flame, Zap, Check, Loader2, Sparkle,
//   ChevronRight, Search, Clock, Tag, ExternalLink, Send, Image as ImageIcon,
//   Upload, X, Sliders, Eye, EyeOff, Layers, Smartphone, Camera, Globe, Trash2, Instagram, Facebook,
// } from "lucide-react";
// import { toPng, toBlob } from "html-to-image";

// const FESTIVALS = [
//   { name: "Diwali", date: "2025-11-01", emoji: "🪔", color: "#f59e0b", greeting: "May this Diwali bring prosperity to your home and shine to your life!" },
//   { name: "Holi", date: "2026-03-03", emoji: "🎨", color: "#ec4899", greeting: "Colors of joy, trust, and pure organic care — Happy Holi!" },
//   { name: "Christmas", date: "2025-12-25", emoji: "🎄", color: "#10b981", greeting: "Merry Christmas — Gift yourself the glow you deserve!" },
//   { name: "New Year", date: "2026-01-01", emoji: "🎉", color: "#6366f1", greeting: "New Year, New Glow! Start 2026 with confident, healthy hair & skin." },
//   { name: "Dussehra", date: "2025-10-02", emoji: "🏹", color: "#f97316", greeting: "Victory of good care over harsh chemicals — Happy Dussehra!" },
//   { name: "Gudi Padwa", date: "2026-04-02", emoji: "🚩", color: "#84cc16", greeting: "Gudi Padwa Special — Begin your new year with natural beauty!" },
//   { name: "Eid", date: "2026-03-30", emoji: "🌙", color: "#059669", greeting: "Eid Mubarak — May your glow be as bright as the moon!" },
// ];

// const THEMES = [
//   { id: "royal", label: "Royal", bg: "linear-gradient(135deg,#1e1b4b,#3956BC)", text: "#ffffff", accent: "#fbbf24" },
//   { id: "sunset", label: "Sunset", bg: "linear-gradient(135deg,#ff6a00,#ee0979)", text: "#ffffff", accent: "#fffbeb" },
//   { id: "ocean", label: "Ocean", bg: "linear-gradient(135deg,#667eea,#764ba2)", text: "#ffffff", accent: "#a5f3fc" },
//   { id: "forest", label: "Forest", bg: "linear-gradient(135deg,#134e5e,#71b280)", text: "#ffffff", accent: "#dcfce7" },
//   { id: "light", label: "Clean", bg: "#ffffff", text: "#0f172a", accent: "#3956BC" },
//   { id: "dark", label: "Midnight", bg: "#0f172a", text: "#ffffff", accent: "#38bdf8" },
// ];

// const CATEGORIES = [
//   { id: "Motivational", label: "Daily Motivation", icon: Sun, color: "#f59e0b", desc: "Quote + your business" },
//   { id: "Festival", label: "Festival", icon: PartyPopper, color: "#ec4899", desc: "Auto festival wishes" },
//   { id: "Offer", label: "Offer", icon: Gift, color: "#10b981", desc: "Drive footfall" },
//   { id: "Tip", label: "Expert Tip", icon: Lightbulb, color: "#3b82f6", desc: "Value post" },
//   { id: "ThankYou", label: "Thank You", icon: Heart, color: "#ef4444", desc: "Gratitude post" },
//   { id: "Launch", label: "New Service", icon: Rocket, color: "#8b5cf6", desc: "Introduce service" },
// ];

// const TEMPLATES = {
//   Motivational: [
//     { headline: "Shine Brighter Every Day", sub: "Confidence starts with self-care. Your glow is your power.", cta: "Book Your Glow Today" },
//     { headline: "Crafted for Champions", sub: "Great care doesn't happen by chance — it happens by choice.", cta: "Start Your Ritual" },
//   ],
//   Festival: [
//     { headline: "Festival Wishes", sub: "Celebrate with us — beauty, tradition & togetherness.", cta: "Visit Us Today" },
//   ],
//   Offer: [
//     { headline: "FLAT 20% OFF", sub: "On all premium rituals — this week only!", cta: "Claim Offer Now" },
//     { headline: "Glow Combo @ Special Price", sub: "Limited slots — book before it's gone!", cta: "Book Slot" },
//   ],
//   Tip: [
//     { headline: "Did You Know?", sub: "Organic oil retains 3x more moisture than chemical oils.", cta: "Ask Our Experts" },
//   ],
//   ThankYou: [
//     { headline: "Thank You for Your Trust", sub: "Every review you leave helps our small business grow.", cta: "Grateful" },
//   ],
//   Launch: [
//     { headline: "New Ritual Launched", sub: "Introducing our latest organic ritual — 100% natural & proven.", cta: "Try It First" },
//   ],
// };

// function nextFestival() {
//   const today = new Date();
//   return [...FESTIVALS].sort((a, b) => new Date(a.date) - new Date(b.date)).find(f => new Date(f.date) >= today) || FESTIVALS[0];
// }

// function buildCaption({ category, headline, sub, businessName, keyword, festival }) {
//   const lines = [];
//   if (category === "Festival" && festival) {
//     lines.push(`${festival.emoji} ${festival.name} Wishes from ${businessName} ${festival.emoji}`);
//     lines.push("");
//     lines.push(festival.greeting);
//     if (keyword) lines.push(`Celebrate with the ${keyword} you trust.`);
//   } else {
//     lines.push(headline);
//     if (sub) lines.push("", sub);
//     if (keyword) lines.push("", `For ${keyword} in Kolhapur, we are here for you.`);
//   }
//   lines.push("", `📍 ${businessName}`);
//   return lines.filter(Boolean).join("\n");
// }

// export default function BrandPostStudio() {
//   const posterRef = useRef(null);
//   const fileInputRef = useRef(null);

//   const [business, setBusiness] = useState(null);
//   const [metrics, setMetrics] = useState(null);
//   const [category, setCategory] = useState("Motivational");
//   const [templateIdx, setTemplateIdx] = useState(0);
//   const [headline, setHeadline] = useState("Shine Brighter Every Day");
//   const [sub, setSub] = useState("Confidence starts with self-care. Your glow is your power.");
//   const [cta, setCta] = useState("Book Your Glow Today");
//   const [keywordIdx, setKeywordIdx] = useState(0);
//   const [themeId, setThemeId] = useState("royal");
//   const [size, setSize] = useState("post");
//   const [toast, setToast] = useState(null);
//   const [exporting, setExporting] = useState(false);
//   const [sharing, setSharing] = useState(null);

//   // Real photo background states — no dummy content
//   const [bgImage, setBgImage] = useState(null); // data URL
//   const [bgFile, setBgFile] = useState(null);
//   const [overlayOpacity, setOverlayOpacity] = useState(72);
//   const [isDragOver, setIsDragOver] = useState(false);

//   const keywords = useMemo(() => {
//     if (!business) return [];
//     try {
//       const raw = business.autoKeywords;
//       if (!raw) return [];
//       const parsed = JSON.parse(raw);
//       if (Array.isArray(parsed) && parsed.length) return parsed;
//       return String(raw).split(",").map(s => s.trim()).filter(Boolean);
//     } catch { return String(business.autoKeywords || "").split(",").map(s => s.trim()).filter(Boolean); }
//   }, [business]);

//   const activeKeyword = keywords.length ? keywords[keywordIdx % keywords.length] : "";
//   const theme = THEMES.find(t => t.id === themeId) || THEMES[0];
//   const templates = TEMPLATES[category] || TEMPLATES.Motivational;
//   const festival = nextFestival();

//   useEffect(() => {
//     fetch("/api/dashboard/metrics", { credentials: "same-origin" })
//       .then(r => r.json())
//       .then(d => {
//         if (d.business) setBusiness(d.business);
//         setMetrics(d);
//       })
//       .catch(() => setBusiness({ businessName: "Your Business", brandColor: "#3956BC", autoKeywords: '["top rated service in your city"]', city: "Your City" }));
//   }, []);

//   useEffect(() => {
//     if (category === "Festival") {
//       setHeadline(`${festival.emoji} Happy ${festival.name}`);
//       setSub(festival.greeting);
//       setCta("Visit Us Today");
//     } else {
//       const t = templates[templateIdx % templates.length];
//       setHeadline(t.headline);
//       setSub(t.sub);
//       setCta(t.cta);
//     }
//   }, [category, templateIdx, festival, templates]);

//   const notify = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

//   const caption = useMemo(() => buildCaption({
//     category, headline, sub, businessName: business?.businessName || "Your Business",
//     keyword: activeKeyword, festival: category === "Festival" ? festival : null,
//   }), [category, headline, sub, business, activeKeyword, festival]);

//   const handleFile = (file) => {
//     if (!file || !file.type.startsWith("image/")) { notify("Please select an image"); return; }
//     if (file.size > 10 * 1024 * 1024) { notify("Image too large — max 10MB"); return; }
//     const reader = new FileReader();
//     reader.onload = (e) => { setBgImage(e.target.result); setBgFile(file); notify("Photo added as background ✓"); };
//     reader.readAsDataURL(file);
//   };

//   const onDrop = (e) => {
//     e.preventDefault(); setIsDragOver(false);
//     const file = e.dataTransfer.files?.[0];
//     if (file) handleFile(file);
//   };

//   const getPosterFile = async () => {
//     if (!posterRef.current) throw new Error("Poster not ready");
//     await document.fonts?.ready;
//     const blob = await toBlob(posterRef.current, { cacheBust: true, pixelRatio: 3, quality: 1 });
//     if (!blob) throw new Error("Export failed");
//     return new File([blob], `brandpost-${Date.now()}.png`, { type: "image/png" });
//   };

//   const exportPng = async () => {
//     if (!posterRef.current) return;
//     setExporting(true);
//     try {
//       await document.fonts?.ready;
//       const dataUrl = await toPng(posterRef.current, { cacheBust: true, pixelRatio: 3, quality: 1 });
//       const link = document.createElement("a");
//       link.download = `${headline.replace(/[^a-z0-9]+/gi, "-").toLowerCase().slice(0, 30) || "brandpost"}-${size}.png`;
//       link.href = dataUrl;
//       link.click();
//       notify("Post downloaded as PNG ✓");
//     } catch { notify("Export failed — try again"); }
//     finally { setExporting(false); }
//   };

//   const copyCaption = async () => {
//     await navigator.clipboard.writeText(caption);
//     notify("Caption copied ✓");
//   };

//   // Direct share using Web Share API with files — real device sharing, not fake
//   const handleDirectShare = async (platform) => {
//     setSharing(platform);
//     try {
//       const file = await getPosterFile();
//       const shareData = { files: [file], title: headline, text: caption };

//       // Check if device can share files (Android, iOS 15+, modern browsers)
//       if (navigator.canShare && navigator.canShare(shareData)) {
//         await navigator.share(shareData);
//         notify(`Shared to ${platform} via system share sheet ✓`);
//       } else if (navigator.share && !shareData.files) {
//         // Fallback text-only share
//         await navigator.share({ title: headline, text: caption });
//         notify("Caption shared — add photo manually in app");
//       } else {
//         // Fallback: platform specific intents
//         if (platform === "WhatsApp") {
//           // WhatsApp status can't be posted via API — user must add manually, so we give file + caption copy
//           await exportPng();
//           window.open(`https://wa.me/?text=${encodeURIComponent(caption)}`, "_blank");
//           notify("Image downloaded — open WhatsApp Status and post it");
//         } else if (platform === "Instagram") {
//           // Instagram has no web direct post API for normal users — real flow is download + open app
//           await exportPng();
//           window.open("https://www.instagram.com/", "_blank");
//           notify("Image downloaded — share it to Instagram Feed/Story now");
//         } else if (platform === "Facebook") {
//           await exportPng();
//           window.open(`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(caption)}`, "_blank");
//           notify("Image downloaded — upload to Facebook");
//         }
//       }
//     } catch (err) {
//       if (err?.name !== "AbortError") {
//         console.error(err);
//         // Fallback to download + open
//         await exportPng();
//         notify(`Image ready — post it to ${platform} now`);
//       }
//     } finally {
//       setSharing(null);
//     }
//   };

//   const regenerate = () => {
//     setTemplateIdx(v => v + 1);
//     setKeywordIdx(v => v + 1);
//   };

//   const realStats = metrics?.stats; // only show real stats if they exist

//   return (
//     <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-0 pb-20 space-y-6 animate-fade-in">
//       {toast && <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[120] bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-400" />{toast}</div>}

//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
//         <div>
//           <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-50 text-violet-600 border border-violet-100 rounded-full text-[10px] font-extrabold uppercase tracking-widest">
//             <Sparkles size={12} /> BrandPost Studio · Real Data Only
//           </div>
//           <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-3">Post with your real photos.</h1>
//           <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2 max-w-2xl">Upload your shop photo — it becomes the post background automatically. No stock or dummy images. Direct share to WhatsApp Status, Instagram & Facebook from here.</p>
//         </div>
//         <div className="flex items-center gap-2">
//           <div className="bg-white border border-slate-200 rounded-xl px-3 py-2 flex items-center gap-2">
//             <KeyRound size={13} className="text-[#3956BC]" />
//             <span className="text-[10px] font-bold text-slate-500">Keyword:</span>
//             <span className="text-[11px] font-extrabold text-slate-900 truncate max-w-[160px]">{activeKeyword || "your specialty"}</span>
//           </div>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">

//         {/* Left Controls */}
//         <div className="xl:col-span-4 space-y-4 xl:sticky xl:top-5">

//           {/* Photo Upload — REAL BACKGROUND */}
//           <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm">
//             <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><ImageIcon size={12} /> Your photo as background</p>

//             <div
//               onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
//               onDragLeave={() => setIsDragOver(false)}
//               onDrop={onDrop}
//               onClick={() => fileInputRef.current?.click()}
//               className={`group relative rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-5 cursor-pointer transition-all ${isDragOver ? "border-[#3956BC] bg-blue-50" : bgImage ? "border-emerald-200 bg-emerald-50/30" : "border-slate-200 bg-slate-50 hover:border-slate-300"}`}
//             >
//               <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
//               {bgImage ? (
//                 <>
//                   <img src={bgImage} alt="Uploaded background" className="w-full h-32 object-cover rounded-xl mb-3" />
//                   <div className="flex items-center gap-2">
//                     <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1"><Check size={12} /> Photo applied</span>
//                     <button onClick={(e) => { e.stopPropagation(); setBgImage(null); setBgFile(null); }} className="text-[10px] font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded-lg flex items-center gap-1"><Trash2 size={10} /> Remove</button>
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   <div className="w-12 h-12 rounded-2xl bg-[#3956BC]/10 text-[#3956BC] grid place-items-center mb-3 group-hover:scale-105 transition-transform"><Upload size={20} /></div>
//                   <p className="text-xs font-bold text-slate-700">Click or drag your shop photo here</p>
//                   <p className="text-[10px] text-slate-400 mt-1 text-center">JPG, PNG — max 10MB. Your real ambiance becomes the post.</p>
//                 </>
//               )}
//             </div>

//             {bgImage && (
//               <div className="mt-4 space-y-3">
//                 <div>
//                   <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1 mb-1.5"><Sliders size={10} /> Background overlay</label>
//                   <div className="flex items-center gap-3">
//                     <input type="range" min={0} max={92} value={overlayOpacity} onChange={e => setOverlayOpacity(Number(e.target.value))} className="flex-1 accent-[#3956BC]" />
//                     <span className="text-[10px] font-bold text-slate-600 w-8">{overlayOpacity}%</span>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Categories */}
//           <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm">
//             <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><LayoutTemplate size={12} /> Category</p>
//             <div className="grid grid-cols-2 gap-2">
//               {CATEGORIES.map(cat => {
//                 const Icon = cat.icon;
//                 const active = category === cat.id;
//                 return (
//                   <button key={cat.id} onClick={() => { setCategory(cat.id); setTemplateIdx(0); }}
//                     className={`text-left p-3 rounded-2xl border transition-all active:scale-[0.98] ${active ? "bg-slate-900 text-white border-slate-900 shadow-lg" : "bg-slate-50 border-slate-100 hover:border-slate-200 text-slate-700"}`}>
//                     <Icon size={16} style={{ color: active ? "white" : cat.color }} />
//                     <p className="text-[11px] font-extrabold mt-2">{cat.label}</p>
//                     <p className={`text-[9px] font-medium mt-0.5 ${active ? "text-white/60" : "text-slate-400"}`}>{cat.desc}</p>
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Keywords */}
//           <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm">
//             <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><KeyRound size={12} /> Your SEO keywords (from DB)</p>
//             <div className="flex flex-wrap gap-1.5">
//               {(keywords.length ? keywords : ["your specialty service"]).slice(0, 10).map((k, i) => (
//                 <button key={i} onClick={() => setKeywordIdx(i)}
//                   className={`px-3 py-1.5 rounded-xl text-[10px] font-bold border transition-all ${i === keywordIdx ? "bg-[#3956BC] text-white border-[#3956BC]" : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#3956BC]/30"}`}>
//                   {k}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Content editor */}
//           <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm space-y-3">
//             <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5"><Type size={12} /> Copy</p>
//             <input value={headline} onChange={e => setHeadline(e.target.value)} placeholder="Headline" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#3956BC]/20" />
//             <textarea value={sub} onChange={e => setSub(e.target.value)} rows={3} placeholder="Message" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#3956BC]/20 resize-none" />
//             <input value={cta} onChange={e => setCta(e.target.value)} placeholder="CTA button" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#3956BC]/20" />
//             <button onClick={regenerate} className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors"><RefreshCw size={14} /> New AI Version</button>
//           </div>

//           {/* Theme + Size */}
//           <div className="bg-white rounded-3xl border border-slate-200/70 p-4 shadow-sm grid grid-cols-2 gap-4">
//             <div>
//               <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1 mb-2"><Palette size={11} /> Theme</p>
//               <div className="flex flex-wrap gap-2">
//                 {THEMES.map(t => (
//                   <button key={t.id} onClick={() => setThemeId(t.id)} title={t.label} style={{ background: t.bg }} className={`w-8 h-8 rounded-full border-2 ${themeId === t.id ? "border-[#3956BC] ring-2 ring-blue-100" : "border-white shadow-sm"}`} />
//                 ))}
//               </div>
//             </div>
//             <div>
//               <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2">Size</p>
//               <div className="flex bg-slate-100 rounded-xl p-1">
//                 <button onClick={() => setSize("post")} className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold ${size === "post" ? "bg-white shadow" : "text-slate-500"}`}>Post 1:1</button>
//                 <button onClick={() => setSize("story")} className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold ${size === "story" ? "bg-white shadow" : "text-slate-500"}`}>Story 9:16</button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Center Preview */}
//         <div className="xl:col-span-5 flex flex-col items-center">
//           <div className="w-full bg-slate-200/60 rounded-3xl border border-slate-200 p-4 sm:p-8 flex flex-col items-center min-h-[680px]">
//             <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
//               <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
//               Live preview · {size === "post" ? "1080×1080" : "1080×1920"} · Real photo
//             </div>

//             <div
//               ref={posterRef}
//               className="relative overflow-hidden shadow-2xl flex flex-col justify-between isolate"
//               style={{
//                 width: size === "post" ? 360 : 300,
//                 height: size === "post" ? 360 : 533,
//                 background: theme.bg,
//                 color: theme.text,
//                 borderRadius: 32,
//                 padding: size === "post" ? 28 : 32,
//               }}
//             >
//               {/* Real photo background */}
//               {bgImage && <img src={bgImage} alt="Background" className="absolute inset-0 w-full h-full object-cover -z-10" />}
//               {/* Overlay for readability */}
//               <div className="absolute inset-0 -z-10" style={{ background: bgImage ? `rgba(0,0,0,${overlayOpacity/100})` : theme.bg, opacity: bgImage ? 1 : 0 }}></div>
//               <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-20 blur-3xl -z-10" style={{ background: theme.accent }}></div>

//               <div className="relative z-10 flex items-start justify-between">
//                 <div>
//                   <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] opacity-80">{business?.businessName || "Your Business"}</p>
//                   <p className="text-[8px] font-semibold opacity-60 mt-1 flex items-center gap-1"><MapPin size={8} />{business?.city || "Your City"} · Real photo</p>
//                 </div>
//                 <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center text-[12px]">⭐</div>
//               </div>

//               <div className="relative z-10 text-center mt-4">
//                 {category === "Festival" && <div className="inline-flex px-3 py-1 rounded-full bg-white/20 backdrop-blur text-[9px] font-bold mb-3">{nextFestival().emoji} {nextFestival().name}</div>}
//                 <h2 className="text-[28px] leading-[1.05] font-extrabold tracking-tight whitespace-pre-wrap">{headline}</h2>
//                 <p className="text-[12px] font-medium mt-3 leading-relaxed opacity-80">{sub}</p>
//                 {activeKeyword && <p className="mt-4 inline-flex px-3 py-1 rounded-full bg-white/20 backdrop-blur text-[10px] font-bold">🔑 {activeKeyword}</p>}
//               </div>

//               <div className="relative z-10 mt-auto">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center gap-2 text-[9px] font-bold opacity-60">
//                     <div className="flex -space-x-1">
//                       {[1, 2, 3].map(i => <div key={i} className="w-5 h-5 rounded-full bg-white/30 border border-white/20"></div>)}
//                     </div>
//                     From your gallery
//                   </div>
//                   <div className="px-4 py-2 rounded-full bg-white text-slate-900 text-[10px] font-extrabold shadow-lg">{cta}</div>
//                 </div>
//               </div>
//             </div>

//             <div className="flex gap-2 mt-5 w-full max-w-[360px]">
//               <button onClick={exportPng} disabled={exporting} className="flex-1 py-3 bg-[#3956BC] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 disabled:opacity-50">
//                 {exporting ? <Loader2 size={14} className="animate-spin" /> : <ImageDown size={14} />} {exporting ? "Exporting…" : "Download PNG"}
//               </button>
//               <button onClick={regenerate} className="px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"><RefreshCw size={14} /> New</button>
//             </div>
//             <p className="text-[10px] text-slate-400 mt-3 text-center">Uses your uploaded photo — no stock, no fake images.</p>
//           </div>
//         </div>

//         {/* Right: Direct Share */}
//         <div className="xl:col-span-3 space-y-4 xl:sticky xl:top-5">

//           <div className="bg-white rounded-3xl border border-slate-200/70 p-5 shadow-sm">
//             <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><Type size={12} /> Caption (with keyword)</p>
//             <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-[11px] font-medium leading-relaxed whitespace-pre-wrap max-h-[220px] overflow-y-auto">{caption}</div>
//             <button onClick={copyCaption} className="w-full mt-3 py-2.5 bg-slate-900 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5"><Copy size={12} /> Copy Caption</button>
//           </div>

//           <div className="bg-slate-950 text-white rounded-3xl p-5 border border-slate-800 shadow-xl">
//             <p className="text-[10px] font-extrabold uppercase tracking-widest text-violet-300 flex items-center gap-1.5"><Share2 size={12} /> Direct Post — From Here</p>
//             <p className="text-[11px] text-slate-300 mt-2 leading-relaxed">Uses your phone's native share sheet. On mobile, this posts directly to Instagram, WhatsApp Status, or Facebook — with the real PNG file attached.</p>

//             <div className="grid grid-cols-1 gap-2 mt-4">
//               <button onClick={() => handleDirectShare("WhatsApp")} disabled={!!sharing} className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50">
//                 {sharing === "WhatsApp" ? <Loader2 size={14} className="animate-spin" /> : <MessageCircle size={14} />} {sharing === "WhatsApp" ? "Sharing…" : "Post to WhatsApp Status"}
//               </button>
//               <button onClick={() => handleDirectShare("Instagram")} disabled={!!sharing} className="w-full py-3.5 bg-gradient-to-br from-pink-500 to-orange-400 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50">
//                 {sharing === "Instagram" ? <Loader2 size={14} className="animate-spin" /> : <Camera size={14} />} {sharing === "Instagram" ? "Sharing…" : "Post to Instagram Feed / Story"}
//               </button>
//               <button onClick={() => handleDirectShare("Facebook")} disabled={!!sharing} className="w-full py-3.5 bg-[#1877F2] hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50">
//                 {sharing === "Facebook" ? <Loader2 size={14} className="animate-spin" /> : <Globe size={14} />} {sharing === "Facebook" ? "Sharing…" : "Post to Facebook Page"}
//               </button>
//             </div>

//             <p className="text-[9px] text-slate-500 mt-3 leading-relaxed">Instagram/Facebook don't allow invisible background posting via browser — the system exports your real photo post as PNG and opens the app's composer with the image attached. This is the official, Google-safe method.</p>
//           </div>

//           <div className="bg-white rounded-3xl border border-slate-200/70 p-5 shadow-sm">
//             <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-3"><Calendar size={12} /> Upcoming festivals (real)</p>
//             <div className="space-y-2">
//               {FESTIVALS.slice(0, 5).map(f => (
//                 <button key={f.name} onClick={() => { setCategory("Festival"); setHeadline(`${f.emoji} Happy ${f.name}`); setSub(f.greeting); }}
//                   className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#3956BC]/30 text-left transition-colors">
//                   <span className="text-lg">{f.emoji}</span>
//                   <div className="flex-1 min-w-0"><p className="text-[11px] font-bold truncate">{f.name}</p><p className="text-[9px] text-slate-400">{new Date(f.date).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}</p></div>
//                   <ChevronRight size={12} className="text-slate-300" />
//                 </button>
//               ))}
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Sparkles,
  RefreshCw,
  Upload,
  Image as ImageIcon,
  Loader2,
  Wand2,
  Save,
  Download,
  Share2,
  CheckCircle2,
  MessageCircle,
  Instagram,
  Facebook,
  MapPin,
  Phone,
  Mail,
  Globe,
  Palette,
} from "lucide-react";

import {
  toPng,
  toBlob,
} from "html-to-image";

import BrandPostFrame from "../../../(dashboard)/components/brandpost/BrandPostFrame";

/*
|--------------------------------------------------------------------------
| R2 PUBLIC URL
|--------------------------------------------------------------------------
*/



const FOOTER_STYLES = [
  {
    id: "classic",
    name: "Classic",
  },
  {
    id: "modern",
    name: "Modern",
  },
  {
    id: "compact",
    name: "Compact",
  },
  {
    id: "premium",
    name: "Premium",
  },
  {
    id: "dark",
    name: "Dark",
  },
];

export default function BrandPostPage() {
  const posterRef = useRef(null);

  const [business, setBusiness] =
    useState(null);

  const [posts, setPosts] =
    useState([]);

  const [selectedIndex, setSelectedIndex] =
    useState(0);

  const [footerStyle, setFooterStyle] =
    useState("classic");

  const [backgroundUrl, setBackgroundUrl] =
    useState("");

  const [customBackgroundKey, setCustomBackgroundKey] =
    useState("");

  const [localBackgroundUrl, setLocalBackgroundUrl] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  const [generating, setGenerating] =
    useState(false);

  const [uploading, setUploading] =
    useState(false);

  const [exporting, setExporting] =
    useState(false);

  const [backgroundLoading, setBackgroundLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const currentPost =
    posts[selectedIndex] ||
    null;



const previewContainerRef =
  useRef(null);

const [previewWidth, setPreviewWidth] =
  useState(320);
  /*
  |--------------------------------------------------------------------------
  | INITIALIZE
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    initialize();

    return () => {
      if (localBackgroundUrl) {
        URL.revokeObjectURL(
          localBackgroundUrl
        );
      }
    };
  }, []);

  /*
  |--------------------------------------------------------------------------
  | SELECTED POST
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    if (!currentPost) {
      return;
    }

    const savedFooter =
      currentPost.footerStyle ||
      currentPost.designConfig
        ?.footerStyle ||
      "classic";

    setFooterStyle(
      savedFooter
    );

    /*
     * Only load the R2 background
     * when a local uploaded preview
     * isn't currently active.
     */
    if (!localBackgroundUrl) {
      loadBackground(
        currentPost
      );
    }
  }, [
    currentPost,
    localBackgroundUrl,
  ]);

  useEffect(() => {
  const element =
    previewContainerRef.current;

  if (!element) {
    return;
  }

  const updatePreview = () => {
    const width =
      element.clientWidth;

    if (width > 0) {
      setPreviewWidth(
        Math.min(width, 620)
      );
    }
  };

  updatePreview();

  const observer =
    new ResizeObserver(
      updatePreview
    );

  observer.observe(element);

  return () => {
    observer.disconnect();
  };
}, []);

  /*
  |--------------------------------------------------------------------------
  | INITIALIZE
  |--------------------------------------------------------------------------
  */

  async function initialize() {
    try {
      setLoading(true);
      setError("");

      const response =
        await fetch(
          "/api/dashboard/metrics",
          {
            credentials:
              "same-origin",
            cache:
              "no-store",
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.business?.id
      ) {
        throw new Error(
          data?.error ||
            "Business not found."
        );
      }

      setBusiness(
        data.business
      );

      /*
       * Load existing posts only for
       * showing the most recently generated
       * post. There is NO daily limit.
       */
      const existing =
        await fetchPosts(
          data.business.id
        );

      if (existing.length) {
        setPosts(
          existing
        );

        setSelectedIndex(
          existing.length - 1
        );
      } else {
        /*
         * Do not auto-create 2 posts.
         * User explicitly clicks Generate.
         */
        setPosts([]);
      }
    } catch (err) {
      console.error(
        "BRANDPOST INIT ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to load BrandPost."
      );
    } finally {
      setLoading(false);
    }
  }

  /*
  |--------------------------------------------------------------------------
  | FETCH EXISTING POSTS
  |--------------------------------------------------------------------------
  */

  async function fetchPosts(
    businessId
  ) {
    const response =
      await fetch(
        `/api/brandpost/today?businessId=${businessId}`,
        {
          credentials:
            "same-origin",
          cache:
            "no-store",
        }
      );

    const data =
      await response.json();

    if (
      !response.ok ||
      !data?.success
    ) {
      throw new Error(
        data?.error ||
          "Unable to load posts."
      );
    }

    return (
      Array.isArray(
        data.posts
      )
        ? data.posts
        : []
    ).sort(
      (a, b) =>
        Number(
          a.postNumber || 1
        ) -
        Number(
          b.postNumber || 1
        )
    );
  }

  /*
  |--------------------------------------------------------------------------
  | REFRESH
  |--------------------------------------------------------------------------
  */

  async function refreshPosts() {
    if (!business?.id) {
      return;
    }

    try {
      setMessage("");
      setError("");

      const refreshed =
        await fetchPosts(
          business.id
        );

      setPosts(
        refreshed
      );

      if (
        refreshed.length
      ) {
        setSelectedIndex(
          refreshed.length - 1
        );
      }

      setMessage(
        "Posts refreshed."
      );
    } catch (err) {
      setError(
        err?.message ||
          "Unable to refresh posts."
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | BACKGROUND URL
  |--------------------------------------------------------------------------
  */

function buildBackgroundUrl(key) {
  if (!key) {
    return "";
  }

  if (
    /^https?:\/\//i.test(key)
  ) {
    /*
     * If an old record already contains
     * a complete R2 URL, extract the key
     * when possible.
     */
    try {
      const url =
        new URL(key);

      const pathname =
        url.pathname.replace(
          /^\/+brandsync-posts\/?/,
          ""
        );

      return `/api/brandpost/background?key=${encodeURIComponent(
        pathname
      )}`;
    } catch {
      return key;
    }
  }

  let cleanKey =
    String(key)
      .trim()
      .replace(
        /^\/+/,
        ""
      );

  if (
    cleanKey.startsWith(
      "brandsync-posts/"
    )
  ) {
    cleanKey =
      cleanKey.replace(
        /^brandsync-posts\//,
        ""
      );
  }

  return `/api/brandpost/background?key=${encodeURIComponent(
    cleanKey
  )}`;
}

  /*
  |--------------------------------------------------------------------------
  | LOAD R2 BACKGROUND
  |--------------------------------------------------------------------------
  */

function loadBackground(post) {
  if (
    !post?.backgroundR2Key
  ) {
    setBackgroundUrl("");
    return;
  }

  const url =
    buildBackgroundUrl(
      post.backgroundR2Key
    );

  console.log(
    "BRANDPOST BACKGROUND KEY:",
    post.backgroundR2Key
  );

  console.log(
    "BRANDPOST BACKGROUND PROXY:",
    url
  );

  setBackgroundLoading(true);

  setBackgroundUrl(url);
}

  /*
  |--------------------------------------------------------------------------
  | GENERATE NEW POST
  |--------------------------------------------------------------------------
  |
  | IMPORTANT:
  | backend must assign the NEXT postNumber
  | for a normal generate request.
  |
  */

  async function generateNewPost() {
    if (!business?.id) {
      return;
    }

    try {
      setGenerating(
        true
      );

      setError("");
      setMessage("");

      const response =
        await fetch(
          "/api/brandpost/generate",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            credentials:
              "same-origin",

            body: JSON.stringify({
              businessId:

                business.id,

              /*
               * ONE new post per click.
               *
               * There is no max.
               */
              postCount: 1,

              regenerate: false,

              regeneratePostNumber:
                null,

              settings: {
                footerStyle,
              },
            }),
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Post generation failed."
        );
      }

      /*
       * Reload complete list.
       * This allows unlimited posts.
       */
      const refreshed =
        await fetchPosts(
          business.id
        );

      setPosts(
        refreshed
      );

      setSelectedIndex(
        refreshed.length - 1
      );

      setLocalBackgroundUrl(
        ""
      );

      setCustomBackgroundKey(
        ""
      );

      setMessage(
        `Post ${refreshed.length} generated successfully.`
      );
    } catch (err) {
      console.error(
        "GENERATE NEW POST ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to generate post."
      );
    } finally {
      setGenerating(
        false
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | REGENERATE CURRENT POST
  |--------------------------------------------------------------------------
  */

  async function regenerateCurrent() {
    if (
      !business?.id ||
      !currentPost
    ) {
      return;
    }

    try {
      setGenerating(
        true
      );

      const response =
        await fetch(
          "/api/brandpost/generate",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            credentials:
              "same-origin",

            body: JSON.stringify({
              businessId:
                business.id,

              postCount: 1,

              regenerate: true,

              regeneratePostNumber:
                currentPost.postNumber,

              settings: {
                footerStyle,
              },
            }),
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Regeneration failed."
        );
      }

      const refreshed =
        await fetchPosts(
          business.id
        );

      setPosts(
        refreshed
      );

      const newIndex =
        refreshed.findIndex(
          (post) =>
            Number(
              post.postNumber
            ) ===
            Number(
              currentPost.postNumber
            )
        );

      if (
        newIndex >= 0
      ) {
        setSelectedIndex(
          newIndex
        );
      }

      setMessage(
        "Post regenerated successfully."
      );
    } catch (err) {
      console.error(
        "REGENERATE ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to regenerate post."
      );
    } finally {
      setGenerating(
        false
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | APPLY FOOTER
  |--------------------------------------------------------------------------
  */

  async function applyFooter() {
    if (!currentPost) {
      return;
    }

    /*
     * Footer changes are rendered immediately
     * in the preview.
     *
     * Save is done when the user clicks Save.
     */
    setMessage(
      "Footer design applied to preview."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | UPLOAD CUSTOM BACKGROUND
  |--------------------------------------------------------------------------
  */

  async function uploadBackground(
    event
  ) {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    /*
     * IMPORTANT:
     * Show image immediately on mobile/desktop.
     */
    const localUrl =
      URL.createObjectURL(
        file
      );

    if (localBackgroundUrl) {
      URL.revokeObjectURL(
        localBackgroundUrl
      );
    }

    setLocalBackgroundUrl(
      localUrl
    );

    /*
     * Clear old R2 background while
     * uploading.
     */
    setBackgroundUrl(
      localUrl
    );

    setBackgroundLoading(
      false
    );

    try {
      setUploading(
        true
      );

      setError("");
      setMessage("");

      if (
        !file.type.startsWith(
          "image/"
        )
      ) {
        throw new Error(
          "Please select an image."
        );
      }

      if (
        file.size >
        10 * 1024 * 1024
      ) {
        throw new Error(
          "Maximum image size is 10MB."
        );
      }

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      formData.append(
        "businessId",
        String(
          business.id
        )
      );

      const response =
        await fetch(
          "/api/brandpost/backgrounds/upload",
          {
            method: "POST",
            body:
              formData,
            credentials:
              "same-origin",
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Background upload failed."
        );
      }

      const key =
        data.key ||
        data.r2ObjectKey ||
        "";

      setCustomBackgroundKey(
        key
      );

      /*
       * Keep local URL for the preview.
       * It is more reliable on mobile and
       * avoids waiting for R2/public CDN.
       */

      if (
        !currentPost
      ) {
        throw new Error(
          "Generate a post before selecting a custom background."
        );
      }

      setPosts(
        (previous) =>
          previous.map(
            (post, index) =>
              index ===
              selectedIndex
                ? {
                    ...post,
                    backgroundR2Key:
                      key,
                  }
                : post
          )
      );

      setMessage(
        "Background uploaded and preview updated."
      );
    } catch (err) {
      console.error(
        "BACKGROUND UPLOAD ERROR:",
        err
      );

      /*
       * Keep the local preview even if
       * server upload fails.
       */
      setMessage(
        "Your image is visible in the preview, but the server upload failed."
      );

      setError(
        err?.message ||
          "Background upload failed."
      );
    } finally {
      setUploading(
        false
      );

      event.target.value =
        "";
    }
  }

  /*
  |--------------------------------------------------------------------------
  | SAVE FINAL PNG
  |--------------------------------------------------------------------------
  */

  async function savePng() {
    if (
      !posterRef.current ||
      !currentPost?.id
    ) {
      setError(
        "Generate a post first."
      );

      return;
    }

    try {
      setExporting(
        true
      );

      const blob =
        await toBlob(
          posterRef.current,
          {
            cacheBust: true,
            width: 1080,
            height: 1080,
            pixelRatio: 1,
            backgroundColor:
              "#ffffff",
          }
        );

      if (!blob) {
        throw new Error(
          "Unable to create PNG."
        );
      }

      const formData =
        new FormData();

      formData.append(
        "postId",
        String(
          currentPost.id
        )
      );

      formData.append(
        "file",
        new File(
          [blob],
          "brandpost.png",
          {
            type:
              "image/png",
          }
        )
      );

      const response =
        await fetch(
          "/api/brandpost/image/save",
          {
            method: "POST",
            body:
              formData,
            credentials:
              "same-origin",
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data?.success
      ) {
        throw new Error(
          data?.error ||
            "Unable to save poster."
        );
      }

      setPosts(
        (previous) =>
          previous.map(
            (post) =>
              post.id ===
              currentPost.id
                ? {
                    ...post,
                    r2ObjectKey:
                      data.key,
                  }
                : post
          )
      );

      setMessage(
        "Poster saved successfully."
      );
    } catch (err) {
      console.error(
        "SAVE POST ERROR:",
        err
      );

      setError(
        err?.message ||
          "Unable to save poster."
      );
    } finally {
      setExporting(
        false
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | DOWNLOAD PNG
  |--------------------------------------------------------------------------
  */

  async function downloadPng() {
    if (
      !posterRef.current
    ) {
      return;
    }

    try {
      setExporting(
        true
      );

      await document.fonts?.ready;

      const dataUrl =
        await toPng(
          posterRef.current,
          {
            cacheBust: true,
            width: 1080,
            height: 1080,
            pixelRatio: 1,
            backgroundColor:
              "#ffffff",
          }
        );

      const link =
        document.createElement(
          "a"
        );

      link.download =
        `brandsync-${currentPost?.postDate || "post"}-${currentPost?.postNumber || "new"}.png`;

      link.href =
        dataUrl;

      document.body.appendChild(
        link
      );

      link.click();

      link.remove();

      setMessage(
        "PNG downloaded."
      );
    } catch (err) {
      console.error(
        "DOWNLOAD PNG ERROR:",
        err
      );

      setError(
        "PNG export failed."
      );
    } finally {
      setExporting(
        false
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | SHARE
  |--------------------------------------------------------------------------
  */

  async function sharePost() {
    if (
      !posterRef.current
    ) {
      return;
    }

    try {
      const blob =
        await toBlob(
          posterRef.current,
          {
            cacheBust: true,
            width: 1080,
            height: 1080,
            pixelRatio: 1,
            backgroundColor:
              "#ffffff",
          }
        );

      if (!blob) {
        throw new Error(
          "Unable to create PNG."
        );
      }

      const file =
        new File(
          [blob],
          "brandsync-post.png",
          {
            type:
              "image/png",
          }
        );

      const caption =
        currentPost?.caption ||
        "";

      const hashtags =
        Array.isArray(
          currentPost?.hashtags
        )
          ? currentPost.hashtags.join(
              " "
            )
          : "";

      const text =
        [
          caption,
          hashtags,
        ]
          .filter(Boolean)
          .join(
            "\n\n"
          );

      if (
        navigator.canShare &&
        navigator.canShare({
          files: [file],
        })
      ) {
        await navigator.share({
          files: [file],
          title:
            "BrandSync Post",
          text,
        });

        return;
      }

      await navigator.clipboard.writeText(
        text
      );

      setMessage(
        "Caption copied. Download the PNG to share the image."
      );
    } catch (err) {
      if (
        err?.name ===
        "AbortError"
      ) {
        return;
      }

      setError(
        err?.message ||
          "Share failed."
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | COPY CAPTION
  |--------------------------------------------------------------------------
  */

  async function copyCaption() {
    try {
      const text =
        [
          currentPost?.caption ||
            "",
          Array.isArray(
            currentPost?.hashtags
          )
            ? currentPost.hashtags.join(
                " "
              )
            : "",
        ]
          .filter(Boolean)
          .join(
            "\n\n"
          );

      await navigator.clipboard.writeText(
        text
      );

      setMessage(
        "Caption copied."
      );
    } catch {
      setError(
        "Unable to copy caption."
      );
    }
  }

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (loading) {
    return (
      <main className="min-h-[500px] flex items-center justify-center">
        <Loader2
          size={34}
          className="animate-spin text-[#3182ce]"
        />
      </main>
    );
  }

  return (
    <main className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 pb-20">

      {/* HEADER */}

      <header className="pt-5 pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">

        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-50 border border-violet-100 text-violet-600 text-[10px] font-extrabold uppercase tracking-widest">
            <Sparkles size={12} />
            BrandPost Studio
          </div>

          <h1 className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">
            Create Brand Post
          </h1>

          <p className="mt-2 text-xs sm:text-sm text-slate-500">
            Your template stays unchanged. BrandSync adds the business footer.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">

          <button
            type="button"
            onClick={
              refreshPosts
            }
            className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-bold flex items-center gap-2"
          >
            <RefreshCw
              size={13}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={
              generateNewPost
            }
            disabled={
              generating
            }
            className="px-5 py-2.5 rounded-xl bg-slate-950 text-white text-xs font-bold flex items-center gap-2 disabled:opacity-50"
          >
            {generating ? (
              <Loader2
                size={14}
                className="animate-spin"
              />
            ) : (
              <Wand2
                size={14}
              />
            )}

            Generate New Post
          </button>
        </div>
      </header>

      {/* STATUS */}

      {message && (
        <div className="mb-5 rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-3 text-xs font-bold text-emerald-700 flex items-center gap-2">
          <CheckCircle2
            size={14}
          />
          {message}
        </div>
      )}

      {error && (
        <div className="mb-5 rounded-xl bg-rose-50 border border-rose-100 px-4 py-3 text-xs font-bold text-rose-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">

        {/* LEFT */}

        <section className="xl:col-span-3 space-y-4">

          {/* GENERATE */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#3182ce] grid place-items-center">
                <Wand2
                  size={17}
                />
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
                  Posts
                </p>

                <p className="text-sm font-black text-slate-900">
                  Unlimited Generation
                </p>
              </div>

            </div>

            <p className="mt-3 text-xs leading-5 text-slate-500">
              Generate a new post whenever you need one. There is no daily post limit in the UI.
            </p>

            <button
              type="button"
              onClick={
                generateNewPost
              }
              disabled={
                generating
              }
              className="w-full mt-4 py-3 rounded-xl bg-[#3182ce] text-white text-xs font-bold disabled:opacity-50"
            >
              Generate New Post
            </button>

          </div>

          {/* BACKGROUND */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <div className="flex items-center gap-2">
              <ImageIcon
                size={15}
                className="text-[#3182ce]"
              />

              <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
                Template Background
              </p>
            </div>

            <p className="mt-2 text-xs text-slate-500 leading-5">
              Choose one of your BrandSync designs or upload your own image.
            </p>

            <div className="grid grid-cols-2 gap-2 mt-4">

              <button
                type="button"
                onClick={
                  regenerateCurrent
                }
                disabled={
                  generating ||
                  !currentPost
                }
                className="py-3 rounded-xl bg-slate-950 text-white text-xs font-bold disabled:opacity-50"
              >
                Random R2
              </button>

              <label className="py-3 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer">

                <Upload
                  size={13}
                />

                {uploading
                  ? "Uploading..."
                  : "Upload Image"}

                <input
                  type="file"
                  hidden
                  accept="image/png,image/jpeg,image/webp"
                  onChange={
                    uploadBackground
                  }
                />

              </label>

            </div>

            {localBackgroundUrl && (
              <div className="mt-4 overflow-hidden">
                <img
                  src={
                    localBackgroundUrl
                  }
                  alt="Uploaded preview"
                  className="w-10 rounded-sm overflow-hidden"
                />
              </div>
            )}

          </div>

          {/* FOOTER */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <div className="flex items-center gap-2">
              <Palette
                size={15}
                className="text-[#3182ce]"
              />

              <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
                Footer Design
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">

              {FOOTER_STYLES.map(
                (style) => (
                  <button
                    key={
                      style.id
                    }
                    type="button"
                    onClick={() =>
                      setFooterStyle(
                        style.id
                      )
                    }
                    className={`py-2.5 rounded-xl text-[10px] font-bold ${
                      footerStyle ===
                      style.id
                        ? "bg-[#3182ce] text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {style.name}
                  </button>
                )
              )}

            </div>

            <button
              type="button"
              onClick={
                applyFooter
              }
              className="w-full mt-3 py-3 rounded-xl bg-[#3182ce] text-white text-xs font-bold"
            >
              Apply Footer
            </button>

          </div>

        </section>

        {/* CENTER */}

<section className="xl:col-span-6 min-w-0 w-full">
  <div className="w-full bg-slate-200/60 border border-slate-200 rounded-3xl p-2.5 sm:p-5">

    {/* HEADER */}
    <div className="flex items-center justify-between mb-3 sm:mb-4 px-1">
      <span className="text-[9px] sm:text-[10px] uppercase tracking-widest font-extrabold text-slate-500">
        Live Preview
      </span>

      <span className="text-[8px] sm:text-[9px] font-bold text-slate-400">
        1080 × 1350
      </span>
    </div>

    {/* PREVIEW */}
    <div className="w-full flex justify-center overflow-hidden">

      <div
        ref={previewContainerRef}
        className="
          relative
          w-full
          max-w-[320px]
          overflow-hidden
          bg-white
          shadow-2xl
        "
        style={{
          height: `${previewWidth * 1.25}px`,
        }}
      >
        {/* REAL 1080 × 1350 POSTER */}

        <div
          className="absolute left-0 top-0"
          style={{
            width: "1080px",
            height: "1350px",

            transform:
              `scale(${previewWidth / 1080})`,

            transformOrigin:
              "top left",
          }}
        >
          <BrandPostFrame
            ref={posterRef}
            backgroundUrl={backgroundUrl}
            business={business}
            brandColor={
              business?.brandColor ||
              "#3182ce"
            }
            footerStyle={footerStyle}
            onBackgroundLoad={() => {
              setBackgroundLoading(false);
            }}
            onBackgroundError={() => {
              setBackgroundLoading(false);

              setError(
                "The template image could not be loaded. Check the R2 public URL and CORS."
              );
            }}
          />
        </div>
      </div>

    </div>

    {/* LOADING */}

    {backgroundLoading && (
      <div className="mt-3 px-3 py-3 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold flex items-center gap-2">
        <Loader2
          size={13}
          className="animate-spin shrink-0"
        />

        Loading template...
      </div>
    )}

    {/* ACTIONS */}

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3 sm:mt-4">

      <button
        type="button"
        onClick={downloadPng}
        disabled={
          exporting ||
          !posterRef.current
        }
        className="
          min-h-[44px]
          w-full
          rounded-xl
          bg-[#3182ce]
          text-white
          text-xs
          font-bold
          flex
          items-center
          justify-center
          gap-2
          disabled:opacity-50
        "
      >
        <Download size={14} />
        Download PNG
      </button>

      <button
        type="button"
        onClick={savePng}
        disabled={
          exporting ||
          !currentPost ||
          !posterRef.current
        }
        className="
          min-h-[44px]
          w-full
          rounded-xl
          bg-slate-950
          text-white
          text-xs
          font-bold
          flex
          items-center
          justify-center
          gap-2
          disabled:opacity-50
        "
      >
        <Save size={14} />
        Save
      </button>

      <button
        type="button"
        onClick={sharePost}
        disabled={!posterRef.current}
        className="
          min-h-[44px]
          w-full
          rounded-xl
          bg-white
          border
          border-slate-200
          text-slate-700
          text-xs
          font-bold
          flex
          items-center
          justify-center
          gap-2
          disabled:opacity-50
        "
      >
        <Share2 size={14} />
        Share
      </button>

    </div>

  </div>
</section>

        {/* RIGHT */}

        <section className="xl:col-span-3 space-y-4">

          

          {/* BUSINESS */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
              Business Details
            </p>

            <h2 className="mt-3 text-base font-black text-slate-900">
              {business?.businessName ||
                business?.name ||
                "Your Business"}
            </h2>

            <div className="mt-4 space-y-3">

              <div className="flex gap-2">
                <MapPin
                  size={14}
                  className="text-slate-400 mt-0.5"
                />

                <span className="text-xs text-slate-600">
                  {business?.city ||
                    "Kolhapur"}
                </span>
              </div>

              <div className="flex gap-2">
                <Mail
                  size={14}
                  className="text-slate-400"
                />

                <span className="text-xs text-slate-600 break-all">
                  {business?.emailAddress ||
                    "contact@brandsync.com"}
                </span>
              </div>

              <div className="flex gap-2">
                <Phone
                  size={14}
                  className="text-slate-400"
                />

                <span className="text-xs text-slate-600">
                  {business?.businessPhone ||
                    business?.whatsappNumber ||
                    "+91 9119422727"}
                </span>
              </div>

              <div className="flex gap-2">
                <Globe
                  size={14}
                  className="text-slate-400"
                />

                <span className="text-xs text-slate-600 break-all">
                  {business?.websiteUrl ||
                    "https://brandsync.com"}
                </span>
              </div>

            </div>

          </div>

          {/* CAPTION */}

          <div className="bg-white border border-slate-200 rounded-3xl p-5">

            <div className="flex items-center justify-between">

              <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">
                Caption
              </p>

              <button
                type="button"
                onClick={
                  copyCaption
                }
                className="px-2.5 py-2 rounded-lg bg-slate-100 text-[10px] font-bold"
              >
                Copy
              </button>

            </div>

            <div className="mt-3 p-4 rounded-2xl bg-slate-50 text-xs leading-6 text-slate-600 whitespace-pre-wrap max-h-[320px] overflow-y-auto">
              {currentPost?.caption ||
                "Generate a post to create the caption."}
            </div>

          </div>

          {/* SHARE */}

          <div className="bg-slate-950 rounded-3xl p-5 text-white">

            <p className="text-[10px] uppercase tracking-widest font-extrabold text-violet-300">
              Share
            </p>

            <div className="mt-4 space-y-2">

              <button
                type="button"
                onClick={
                  sharePost
                }
                className="w-full py-3 rounded-xl bg-emerald-500 text-xs font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle
                  size={14}
                />
                WhatsApp
              </button>

              <button
                type="button"
                onClick={
                  sharePost
                }
                className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Instagram
                  size={14}
                />
                Instagram
              </button>

              <button
                type="button"
                onClick={
                  sharePost
                }
                className="w-full py-3 rounded-xl bg-[#1877F2] text-xs font-bold flex items-center justify-center gap-2"
              >
                <Facebook
                  size={14}
                />
                Facebook
              </button>

            </div>
          </div>

        </section>

      </div>

    </main>
  );
}