// "use client";

// import { useState, useEffect, useMemo } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   Save, Loader2, ShieldCheck, Zap, Cpu, Link as LinkIcon,
//   Building2, ShieldAlert, Globe2, MapPin, Languages,
//   PlusCircle, Trash2, Store, Smartphone, Mail, Phone, Palette,
//   Clock, Rocket, Lock, ChevronLeft, CheckCircle2, Globe, Settings,
//   KeyRound, Bot, Package, Truck, BadgeCheck, WandSparkles, Home,
//   Star, QrCode, MessageCircle, ExternalLink, CreditCard, Hash,
//   UserRound, Sparkles, Radio, Bell, Briefcase, MousePointer2
// } from "lucide-react";
// import toast, { Toaster } from "react-hot-toast";

// const InstagramIcon = ({ size = 14 }) => (
//   <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <rect x="2" y="2" width="20" height="20" rx="5" />
//     <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
//     <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
//   </svg>
// );

// const FacebookIcon = ({ size = 14 }) => (
//   <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
//   </svg>
// );

// const LANGS = ["English", "Hindi", "Marathi", "Hinglish"];
// const BUSINESS_TYPES = ["Service Based", "Product Based", "Both"];
// const AUTOMATION_MODES = ["manual", "assisted", "autopilot"];
// const CATEGORIES = ["Restaurant", "Clinic", "Retail", "Service", "Beauty & Wellness", "Automotive", "Food & Beverage", "Construction & Contractors", "Healthcare", "Education", "Real Estate", "Professional Services"];
// const SHIPPING_STATUS = ["in-production", "encoded", "shipped", "delivered", "paused"];
// const PAYMENT_STATUS = ["pending", "active", "failed", "cancelled", "trial"];
// const TAB_LIST = [
//   { id: "identity", label: "Identity", icon: Building2 },
//   { id: "locations", label: "Locations", icon: MapPin },
//   { id: "social", label: "Web", icon: Globe2 },
//   { id: "ai", label: "AI Engine", icon: Bot },
//   { id: "brand", label: "Brand", icon: Palette },
//   { id: "system", label: "System", icon: Cpu },
// ];

// function Pill({ children, color = "bg-slate-50 text-slate-500 border-slate-100" }) {
//   return (
//     <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold ${color}`}>
//       {children}
//     </span>
//   );
// }

// function ConfigSection({ title, icon, badge, children, hint }) {
//   return (
//     <div className="bg-white border border-slate-200/70 rounded-[2rem] p-5 sm:p-7 shadow-sm space-y-5 hover:shadow-md transition-shadow">
//       <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
//         <div className="flex items-start gap-3 text-slate-800 min-w-0">
//           <span className="p-2 bg-slate-50 rounded-xl text-slate-400 shrink-0">{icon}</span>
//           <div>
//             <h3 className="text-sm sm:text-base font-extrabold tracking-tight">{title}</h3>
//             {hint && <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium mt-0.5 leading-relaxed">{hint}</p>}
//           </div>
//         </div>
//         {badge && <div className="text-[9px] sm:text-[10px] font-bold bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full text-slate-500 shrink-0">{badge}</div>}
//       </div>
//       {children}
//     </div>
//   );
// }

// function InputBox({ label, value, onChange, type = "text", placeholder = "", disabled = false, icon, textarea = false, required = false }) {
//   return (
//     <div className="space-y-2 relative">
//       <div className="flex items-center gap-2 ml-1">
//         {icon}
//         <label className="text-[11px] font-bold text-slate-400 tracking-wide">
//           {label}{required && <span className="text-rose-500 ml-1">*</span>}
//         </label>
//       </div>
//       {textarea ? (
//         <textarea disabled={disabled} value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} rows={3}
//           className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none resize-none transition-all ${disabled ? "opacity-50 cursor-not-allowed bg-slate-100" : "focus:bg-white focus:border-slate-400 hover:border-slate-300"}`} />
//       ) : (
//         <input disabled={disabled} type={type} value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
//           className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none transition-all ${disabled ? "opacity-50 cursor-not-allowed bg-slate-100" : "focus:bg-white focus:border-slate-400 hover:border-slate-300"}`} />
//       )}
//     </div>
//   );
// }

// function SelectBox({ label, value, onChange, options, icon }) {
//   return (
//     <div className="space-y-2">
//       <div className="flex items-center gap-2 ml-1">
//         {icon}
//         <label className="text-[11px] font-bold text-slate-400 tracking-wide">{label}</label>
//       </div>
//       <select value={value || ""} onChange={(e) => onChange(e.target.value)} className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none focus:bg-white cursor-pointer">
//         {options.map((option) => <option key={option} value={option}>{option}</option>)}
//       </select>
//     </div>
//   );
// }

// function Switch({ value, onChange, color = "#3956BC" }) {
//   return (
//     <button type="button" onClick={() => onChange(!value)} className={`relative w-12 h-[26px] rounded-full transition-all cursor-pointer ${value ? "" : "bg-slate-200"}`} style={{ backgroundColor: value ? color : undefined }}>
//       <span className={`absolute top-1 w-[18px] h-[18px] bg-white rounded-full shadow transition-all ${value ? "left-[26px]" : "left-1"}`} />
//     </button>
//   );
// }

// function ToggleRow({ label, desc, value, onChange, icon, dark = false, color = "#3956BC" }) {
//   return (
//     <div className={`flex items-center justify-between gap-4 p-4 rounded-2xl border ${dark ? "bg-slate-900 border-slate-800 text-white" : "bg-slate-50 border-slate-100"}`}>
//       <div className="flex items-start gap-3 min-w-0">
//         {icon && <span className="mt-0.5 text-slate-400">{icon}</span>}
//         <div className="min-w-0">
//           <p className={`text-[12px] font-extrabold ${dark ? "text-white" : "text-slate-700"}`}>{label}</p>
//           {desc && <p className={`text-[10px] font-medium mt-0.5 leading-relaxed ${dark ? "text-slate-400" : "text-slate-400"}`}>{desc}</p>}
//         </div>
//       </div>
//       <Switch value={value} onChange={onChange} color={color} />
//     </div>
//   );
// }

// function Badge({ locked, label }) {
//   return (
//     <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full">
//       {locked && <Lock size={10} className="text-slate-400" />}
//       <span>{label}</span>
//     </div>
//   );
// }

// function LockedOverlay({ plan }) {
//   return (
//     <div className="py-12 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center space-y-3">
//       <div className="p-3 bg-white rounded-full shadow-sm"><Lock className="text-slate-400" size={20} /></div>
//       <p className="text-[11px] font-medium text-slate-400 text-center px-8 leading-relaxed">
//         Feature locked. Upgrade to <span className="text-blue-600 font-semibold">{plan} Level</span> to access expansion tools.
//       </p>
//     </div>
//   );
// }

// function MobileHeader() {
//   return (
//     <div className="md:hidden sticky top-0 z-40 -mx-5 mb-4 px-5 py-3 bg-[#f8fafc]/90 backdrop-blur-xl border-b border-slate-200/60">
//       <div className="flex items-center gap-3">
//         <Link href="/dashboard" className="p-2 bg-white border border-slate-200 rounded-xl text-slate-500">
//           <ChevronLeft size={18} />
//         </Link>
//         <div>
//           <h1 className="text-base font-extrabold text-slate-900">Settings</h1>
//           <p className="text-[10px] font-medium text-slate-400">Business and automation setup</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MiniStatus({ label, value, ok }) {
//   return (
//     <div className="bg-white/5 border border-white/10 rounded-xl p-3">
//       <div className="flex items-center gap-1.5">
//         <span className={`w-1.5 h-1.5 rounded-full ${ok ? "bg-emerald-400" : "bg-rose-400"}`} />
//         <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
//       </div>
//       <p className="text-[11px] font-bold mt-1 truncate">{value}</p>
//     </div>
//   );
// }

// function Progress({ label, value, max, color }) {
//   const pct = Math.min(100, Math.round((value / Math.max(max, 1)) * 100));
//   return (
//     <div>
//       <div className="flex items-center justify-between mb-1.5">
//         <span className="text-[10px] font-bold text-slate-500">{label}</span>
//         <span className="text-[10px] font-extrabold text-slate-400">{pct}%</span>
//       </div>
//       <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
//         <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
//       </div>
//     </div>
//   );
// }

// function RightPreview({ form }) {
//   const keywords = String(form.autoKeywords || "").replace(/^\[|\]$/g, "").split(",").map((k) => k.replace(/[\"']/g, "").trim()).filter(Boolean);

//   return (
//     <aside className="md:col-span-5 lg:col-span-4 space-y-5 md:sticky md:top-6">
//       <div className="bg-slate-950 text-white rounded-[2rem] p-6 shadow-2xl border border-slate-800 relative overflow-hidden">
//         <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full blur-3xl opacity-30" style={{ backgroundColor: form.brandColor }} />
//         <div className="relative">
//           <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-3">Live Business Preview</p>
//           <div className="flex items-center gap-3 mb-5">
//             <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black shadow-lg" style={{ backgroundColor: form.brandColor, color: "#fff" }}>
//               {(form.name || "B")[0]}
//             </div>
//             <div className="min-w-0">
//               <h3 className="text-lg font-extrabold truncate">{form.name || "Business Name"}</h3>
//               <p className="text-[11px] text-slate-400 truncate">{form.category} · {form.businessType}</p>
//             </div>
//           </div>
//           <p className="text-xs text-slate-300 leading-relaxed mb-5">
//             {form.description || "Your short business description will appear here and power the mini website / digital card."}
//           </p>
//           <div className="grid grid-cols-2 gap-2">
//             <MiniStatus label="WhatsApp" value={form.whatsappNumber ? "Ready" : "Missing"} ok={!!form.whatsappNumber} />
//             <MiniStatus label="Google Link" value={form.googleReviewUrl ? "Ready" : "Missing"} ok={!!form.googleReviewUrl} />
//             <MiniStatus label="Location" value={form.city || "Not set"} ok={!!form.city} />
//             <MiniStatus label="Brand" value={form.brandColor} ok={!!form.brandColor} />
//           </div>
//         </div>
//       </div>

//       <div className="bg-white rounded-[2rem] p-5 border border-slate-200 shadow-sm">
//         <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">SEO Keywords</h4>
//         {keywords.length ? (
//           <div className="flex flex-wrap gap-1.5">
//             {keywords.slice(0, 8).map((k) => (
//               <span key={k} className="text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100 px-2 py-1 rounded-lg">{k}</span>
//             ))}
//           </div>
//         ) : (
//           <p className="text-xs text-slate-400">Add keywords for AI review drafts and ranking.</p>
//         )}
//       </div>

//       <div className="bg-white rounded-[2rem] p-5 border border-slate-200 shadow-sm">
//         <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">Quick Links</h4>
//         <div className="grid grid-cols-2 gap-2">
//           <Link href="/dashboard/websitecard" className="py-3 rounded-xl bg-blue-50 text-blue-700 text-[11px] font-bold flex items-center justify-center gap-1">
//             <Smartphone size={13} /> Digital Card
//           </Link>
//           <Link href="/dashboard/reviews/qr-manager" className="py-3 rounded-xl bg-slate-50 text-slate-700 text-[11px] font-bold flex items-center justify-center gap-1">
//             <QrCode size={13} /> QR Studio
//           </Link>
//         </div>
//       </div>
//     </aside>
//   );
// }

// function Layout({ children }) {
//   // Configured with responsive grid-cols for tablet (md) and desktop (lg)
//   return <div className="grid md:grid-cols-12 gap-6 lg:gap-8 items-start">{children}</div>;
// }

// const BellIcon = ({ size = 15 }) => <Radio size={size} />;

// export default function SettingsPage() {
//   const router = useRouter();
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(true);
//   const [plan, setPlan] = useState("Basic");
//   const [activeTab, setActiveTab] = useState("identity");
//   const [dirty, setDirty] = useState(false);

//   const [locations, setLocations] = useState([]);
//   const [newLocName, setNewLocName] = useState("");
//   const [newLocUrl, setNewLocUrl] = useState("");
//   const [addingLoc, setAddingLoc] = useState(false);
//   const [deletingLoc, setDeletingLoc] = useState(null);

//   const [form, setFormState] = useState({
//     slug: "", marketingCode: "", name: "", legalName: "", businessName: "", ownerName: "", managerName: "", whatsappNumber: "", businessPhone: "", emailAddress: "", category: "Service", industry: "", businessType: "Service Based", description: "", instagramUrl: "", facebookUrl: "", websiteUrl: "", googleMapsUrl: "", googleReviewUrl: "", googlePlaceId: "", isVerified: false, isNewBusiness: false, shippingAddress: "", city: "", state: "", shippingPincode: "", autoKeywords: "", standTagline: "Tap to Rate our Service", brandColor: "#3956BC", logoUrl: "", openTime: "10:00", closeTime: "21:00", aiLanguage: "English", automationMode: "assisted", autoReplyMinRating: 3, revisitDays: 30, cooldownPeriod: 30, enableSmartReminders: true, enableFestivalGreetings: true, enableDrySpellProtection: true, usePersonalization: true, ownerPrivateWhatsapp: "", fullAutopilot: false, isPrinting: false, isEncoded: false, isOnboarded: false, shippingStatus: "in-production", locationTwoName: "", locationTwoUrl: "", paymentStatus: "pending",
//   });

//   const setForm = (patch) => { 
//     setFormState((prev) => ({ ...prev, ...patch })); 
//     setDirty(true); 
//   };

//   const completion = useMemo(() => {
//     const required = [form.name, form.whatsappNumber, form.shippingAddress, form.googleReviewUrl, form.city, form.category, form.businessType, form.brandColor, form.openTime, form.closeTime];
//     return required.filter(Boolean).length;
//   }, [form]);

//   useEffect(() => { 
//     async function loadSettings() { 
//       try { 
//         const [bizRes, locRes] = await Promise.all([
//           fetch("/api/business/me", { cache: "no-store" }).catch(() => null), 
//           fetch("/api/locations", { cache: "no-store" }).catch(() => null)
//         ]); 

//         console.log("Business Response:", bizRes);

//         if (bizRes && bizRes.ok) { 
//           const data = await bizRes.json(); 
//           setFormState((prev) => ({ 
//             ...prev, ...data, 
//             name: data.name || data.businessName || "", 
//             businessName: data.businessName || data.name || "", 
//             legalName: data.legalName || data.name || data.businessName || "", 
//             managerName: data.managerName || data.ownerName || "", 
//             revisitDays: data.revisitDays || 30, 
//             cooldownPeriod: data.cooldownPeriod || 30, 
//             brandColor: data.brandColor || "#3956BC", 
//             automationMode: data.automationMode || (data.fullAutopilot ? "autopilot" : "assisted"), 
//             autoReplyMinRating: data.autoReplyMinRating || 3 
//           })); 
//           setPlan(data.plan || "Basic"); 
//         } 
//         if (locRes && locRes.ok) { 
//           const locData = await locRes.json(); 
//           setLocations(Array.isArray(locData) ? locData : []); 
//         } 
//       } catch { 
//         toast.error("System node offline"); 
//       } finally { 
//         setFetching(false); 
//       } 
//     } 
//     loadSettings(); 
//   }, []);

//   const handleUpdate = async (e) => {
//     if (e) e.preventDefault(); 
//     setLoading(true); 
//     const autoVerify = Boolean(form.googleReviewUrl && form.googleReviewUrl.length > 10);

//     try { 
//       const res = await fetch("/api/business/update", { 
//         method: "PATCH", 
//         headers: { "Content-Type": "application/json" }, 
//         body: JSON.stringify({ 
//           ...form, 
//           isVerified: autoVerify, 
//           businessName: form.name || form.businessName, 
//           revisitDays: parseInt(form.revisitDays || 30, 10), 
//           cooldownPeriod: parseInt(form.cooldownPeriod || 30, 10), 
//           autoReplyMinRating: parseInt(form.autoReplyMinRating || 3, 10), 
//           fullAutopilot: form.automationMode === "autopilot" || form.fullAutopilot 
//         }) 
//       }); 

//       const payload = await res.json().catch(() => ({})); 
//       if (!res.ok) throw new Error(payload.error || "Protocol sync failed"); 

//       setFormState((prev) => ({ 
//         ...prev, ...payload.business, 
//         name: payload.business.businessName || payload.business.name || prev.name, 
//         legalName: payload.business.name || prev.legalName, 
//         isVerified: autoVerify 
//       })); 

//       setDirty(false); 
//       toast.success("Protocol sync complete"); 
//       router.refresh(); 
//     } catch (err) { 
//       toast.error(err.message || "Protocol sync failed"); 
//     } finally { 
//       setLoading(false); 
//     }
//   };

//   const handleAddLocation = async (e) => { 
//     e.preventDefault(); 
//     if (!newLocName.trim()) return toast.error("Branch name is required"); 
//     setAddingLoc(true); 

//     try { 
//       const res = await fetch("/api/locations", { 
//         method: "POST", 
//         headers: { "Content-Type": "application/json" }, 
//         body: JSON.stringify({ 
//           name: newLocName, 
//           googleReviewLink: newLocUrl || form.googleReviewUrl 
//         }) 
//       }); 

//       const payload = await res.json().catch(() => ({})); 
//       if (!res.ok) throw new Error(payload.error || "Failed to add branch"); 

//       setLocations((prev) => [...prev, payload]); 
//       setNewLocName(""); 
//       setNewLocUrl(""); 
//       toast.success("Branch added successfully"); 
//       router.refresh(); 
//     } catch (error) { 
//       toast.error(error.message || "Error adding branch"); 
//     } finally { 
//       setAddingLoc(false); 
//     } 
//   };

//   const deleteLocation = async (id) => { 
//     setDeletingLoc(id); 
//     try { 
//       const res = await fetch(`/api/locations?id=${id}`, { method: "DELETE" }); 
//       if (!res.ok) throw new Error("Failed to delete branch"); 
//       setLocations((prev) => prev.filter((l) => l.id !== id)); 
//       toast.success("Branch deleted"); 
//     } catch (error) { 
//       toast.error(error.message || "Delete failed"); 
//     } finally { 
//       setDeletingLoc(null); 
//     } 
//   };



//   if (fetching) return (
//     <div className="h-screen flex items-center justify-center bg-[#f8fafc]">
//       <Loader2 className="animate-spin text-slate-300" size={32} />
//     </div>
//   );

//   return (
//     <div className="p-4 sm:p-6 md:p-10 bg-[#f8fafc] min-h-screen text-slate-800 font-['Poppins',sans-serif]">
//       <Toaster position="top-center" toastOptions={{ style: { background: "#0f172a", color: "#fff", fontSize: "12px", borderRadius: "14px" } }} />
//       <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
//         <MobileHeader />

//         <header className="relative overflow-hidden bg-white border border-slate-200/70 rounded-[2rem] p-6 sm:p-8 shadow-sm">
//           <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full blur-[100px] opacity-20" style={{ backgroundColor: form.brandColor }} />
//           <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-5">
//             <div className="space-y-2">
//               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-700 text-slate-50 
//               text-[10px] font-base tracking-wide shadow-sm">
//                 <Cpu size={11} /> Infrastructure Console
//               </div>
//               <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Business Settings</h1>
//               <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-2xl leading-relaxed">
//                 Control identity, branches, Google review routing, automation, digital card branding, hardware state, and system protection from one place.
//               </p>
//               <div className="flex flex-wrap items-center gap-2 pt-1">
//                 <Pill color={form.isVerified ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-amber-50 text-amber-600 border-amber-100"}>
//                   {form.isVerified ? <ShieldCheck size={12} /> : <ShieldAlert size={12} />}
//                   {form.isVerified ? "Verified Node" : "Shield Active"}
//                 </Pill>
//                 <Pill color="bg-blue-50 text-[#3956BC] border-blue-100">
//                   <Store size={12} />
//                   {form.businessType || "Service Based"}
//                 </Pill>
//                 <Pill color="bg-violet-50 text-violet-600 border-violet-100">
//                   <CreditCard size={12} />
//                   {plan} Plan
//                 </Pill>
//                 {dirty && (
//                   <Pill color="bg-rose-50 text-rose-500 border-rose-100">
//                     <Radio size={12} /> Unsaved changes
//                   </Pill>
//                 )}
//               </div>
//             </div>

//             <div className="space-y-3 min-w-full md:min-w-[240px]">
//               <Progress label="Setup completion" value={completion} max={10} color={form.brandColor} />
//               <button onClick={handleUpdate} disabled={loading} className="w-full px-8 py-3.5 rounded-2xl text-sm font-extrabold text-white transition-all active:scale-[0.98] shadow-xl flex items-center justify-center gap-2.5 disabled:opacity-50" style={{ backgroundColor: form.brandColor }}>
//                 {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} Apply changes
//               </button>
//             </div>
//           </div>
//         </header>

//         <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm p-1.5 flex gap-1 overflow-x-auto">
//           {TAB_LIST.map(({ id, label, icon: Icon }) => (
//             <button key={id} onClick={() => setActiveTab(id)} className={`shrink-0 flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[11px] font-extrabold transition-all ${activeTab === id ? "bg-slate-900 text-white shadow-md" : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"}`}>
//               <Icon size={14} /> <span className="hidden sm:inline">{label}</span>
//             </button>
//           ))}
//         </div>

//         {/* Identity */}
//         {activeTab === "identity" && (
//           <Layout>
//             <div className="md:col-span-7 lg:col-span-8 space-y-6 sm:space-y-8">
//               <ConfigSection title="Digital identity" icon={<Building2 size={18} />} badge="Identity" hint="This data powers your public mini website, QR gateway, and AI replies.">
//                 <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
//                   <InputBox label="Business Name" required value={form.name} onChange={(v) => setForm({ name: v, businessName: v })} />
//                   <InputBox label="Exact Legal (Google) Name" value={form.legalName} onChange={(v) => setForm({ legalName: v })} />
//                   <InputBox label="Owner / Manager Name" value={form.managerName} onChange={(v) => setForm({ managerName: v, ownerName: v })} />
//                   <InputBox label="Logo URL" value={form.logoUrl} onChange={(v) => setForm({ logoUrl: v })} />
//                   <SelectBox label="Business Category" value={form.category} onChange={(v) => setForm({ category: v })} options={CATEGORIES} />
//                   <SelectBox label="Business Type" value={form.businessType} onChange={(v) => setForm({ businessType: v })} options={BUSINESS_TYPES} />
//                   <InputBox label="Industry" value={form.industry} onChange={(v) => setForm({ industry: v })} />
//                   <InputBox label="Slug / Bio Link" value={form.slug} onChange={(v) => setForm({ slug: v.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} placeholder="my-business" />
//                   <div className="sm:col-span-2">
//                     <InputBox textarea label="Short Business Description" value={form.description} onChange={(v) => setForm({ description: v })} placeholder="Describe what makes your business special" />
//                   </div>
//                 </div>
//               </ConfigSection>
//             </div>
//             <RightPreview form={form} />
//           </Layout>
//         )}

//         {/* Locations */}
//         {activeTab === "locations" && (
//           <Layout>
//             <div className="md:col-span-7 lg:col-span-8 space-y-6 sm:space-y-8">
//               <ConfigSection title="Routing & Sync Mode" icon={<LinkIcon size={18} />} badge="Sync" hint="Connect Google review and maps URLs used across QR, review gateway, and digital card.">
//                 <div className="space-y-5">
//                   <InputBox label="Google Review URL" value={form.googleReviewUrl} onChange={(v) => setForm({ googleReviewUrl: v })} placeholder="https://search.google.com/..." />
//                   <InputBox label="Google Maps URL" value={form.googleMapsUrl} onChange={(v) => setForm({ googleMapsUrl: v })} placeholder="https://maps.google.com/..." />
//                   <InputBox label="Google Place ID" value={form.googlePlaceId} onChange={(v) => setForm({ googlePlaceId: v })} placeholder="Optional verification ID" />
//                   <ToggleRow label="Shield Mode (New Business)" desc="Intercept low ratings before they hit Google" value={form.isNewBusiness} onChange={(v) => setForm({ isNewBusiness: v })} icon={<ShieldAlert size={15} />} color={form.brandColor} />
//                 </div>
//               </ConfigSection>

//               <ConfigSection title="Branch Locations" icon={<MapPin size={18} />} badge={`${locations.length} Active`} hint="Each branch can generate its own QR code and review gateway link.">
//                 <div className="space-y-6">
//                   <form onSubmit={handleAddLocation} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col gap-4">
//                     <div className="grid sm:grid-cols-2 gap-4">
//                       <InputBox label="Branch Name" value={newLocName} onChange={setNewLocName} placeholder="e.g. Main Branch / Store #1" />
//                       <InputBox label="Google Review URL" value={newLocUrl} onChange={setNewLocUrl} placeholder="Optional: branch-specific URL" />
//                     </div>
//                     <button type="submit" disabled={addingLoc} className="w-full py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 flex items-center justify-center gap-2 disabled:opacity-70">
//                       {addingLoc ? <Loader2 size={16} className="animate-spin" /> : <PlusCircle size={16} />} Add Branch Location
//                     </button>
//                   </form>

//                   <div className="space-y-3">
//                     {locations.length === 0 ? (
//                       <p className="text-xs font-medium text-slate-400 text-center py-4">No branches added yet.</p>
//                     ) : (
//                       locations.map((loc, idx) => (
//                         <div key={loc.id || idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm gap-4">
//                           <div className="flex items-center gap-3 min-w-0">
//                             <div className="p-2 bg-blue-50 text-[#3956BC] rounded-lg shrink-0"><MapPin size={16} /></div>
//                             <div className="min-w-0">
//                               <h4 className="text-sm font-bold text-slate-800 truncate">{loc.name}</h4>
//                               <p className="text-[11px] text-slate-400 truncate max-w-[220px] md:max-w-[360px]">{loc.googleReviewLink || "Using default link"}</p>
//                             </div>
//                           </div>
//                           <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
//                             <Link href={`/dashboard/reviews/qr-manager?location=${loc.id}`} className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">QR</Link>
//                             <button onClick={() => deleteLocation(loc.id)} disabled={deletingLoc === loc.id} className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors">
//                               {deletingLoc === loc.id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
//                             </button>
//                           </div>
//                         </div>
//                       ))
//                     )}
//                   </div>
//                 </div>
//               </ConfigSection>
//             </div>
//             <RightPreview form={form} />
//           </Layout>
//         )}

//         {/* Web / Social */}
//         {activeTab === "social" && (
//           <Layout>
//             <div className="md:col-span-7 lg:col-span-8 space-y-6 sm:space-y-8">
//               <ConfigSection title="Web presence" icon={<Globe2 size={18} />} badge="Social" hint="These links appear on your digital card and help the AI write better brand posts.">
//                 <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
//                   <InputBox label="Website URL" icon={<Globe size={14} />} value={form.websiteUrl} onChange={(v) => setForm({ websiteUrl: v })} />
//                   <InputBox label="Instagram Link" icon={<InstagramIcon size={14} />} value={form.instagramUrl} onChange={(v) => setForm({ instagramUrl: v })} />
//                   <InputBox label="Facebook Link" icon={<FacebookIcon size={14} />} value={form.facebookUrl} onChange={(v) => setForm({ facebookUrl: v })} />
//                   <InputBox label="Marketing / Referral Code" icon={<Hash size={14} />} value={form.marketingCode} onChange={(v) => setForm({ marketingCode: v })} />
//                 </div>
//               </ConfigSection>

//               <ConfigSection title="Contact Details" icon={<Phone size={18} />} badge="Contact" hint="These power call, WhatsApp, and enquiry buttons.">
//                 <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
//                   <InputBox label="Business WhatsApp" required icon={<Smartphone size={14} />} value={form.whatsappNumber} onChange={(v) => setForm({ whatsappNumber: v })} />
//                   <InputBox label="Business Phone" icon={<Phone size={14} />} value={form.businessPhone} onChange={(v) => setForm({ businessPhone: v })} />
//                   <InputBox label="Email Address" icon={<Mail size={14} />} value={form.emailAddress} onChange={(v) => setForm({ emailAddress: v })} />
//                   <InputBox label="Negative Shield WhatsApp" icon={<MessageCircle size={14} />} value={form.ownerPrivateWhatsapp} onChange={(v) => setForm({ ownerPrivateWhatsapp: v })} />
//                 </div>
//               </ConfigSection>
//             </div>
//             <RightPreview form={form} />
//           </Layout>
//         )}

//         {/* AI Engine */}
//         {activeTab === "ai" && (
//           <Layout>
//             <div className="md:col-span-7 lg:col-span-8 space-y-6 sm:space-y-8">
//               <ConfigSection title="Intelligence Engine" icon={<Zap size={18} />} badge={<Badge locked={isLocked("Pro")} label="Pro Level" />} hint="Controls how AI writes replies, follow-ups, and reputation protection.">
//                 <div className={`space-y-6 transition-opacity ${isLocked("Pro") ? "opacity-60 pointer-events-none" : "opacity-100"}`}>
//                   <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
//                     <SelectBox label="AI Language" value={form.aiLanguage} onChange={(v) => setForm({ aiLanguage: v })} options={LANGS} icon={<Languages size={14} />} />
//                     <SelectBox label="Automation Mode" value={form.automationMode} onChange={(v) => setForm({ automationMode: v, fullAutopilot: v === "autopilot" })} options={AUTOMATION_MODES} icon={<Bot size={14} />} />
//                     <SelectBox label="Auto-reply from rating" value={String(form.autoReplyMinRating)} onChange={(v) => setForm({ autoReplyMinRating: Number(v) })} options={["1", "2", "3", "4", "5"]} icon={<Star size={14} />} />
//                     <InputBox label="Revisit days" type="number" value={form.revisitDays} onChange={(v) => setForm({ revisitDays: v })} />
//                     <InputBox label="Cooldown period" type="number" value={form.cooldownPeriod} onChange={(v) => setForm({ cooldownPeriod: v })} />
//                     <InputBox label="Auto-review keywords" value={form.autoKeywords} onChange={(v) => setForm({ autoKeywords: v })} placeholder='["best oil in kolhapur", "top rated"]' />
//                   </div>

//                   <div className="grid gap-3">
//                     <ToggleRow label="Smart Reminders" desc="Automatically send review reminders after a revisit window" value={form.enableSmartReminders} onChange={(v) => setForm({ enableSmartReminders: v })} icon={<BellIcon />} color={form.brandColor} />
//                     <ToggleRow label="Festival Greetings" desc="Send seasonal greetings and soft review CTAs" value={form.enableFestivalGreetings} onChange={(v) => setForm({ enableFestivalGreetings: v })} icon={<Sparkles size={15} />} color={form.brandColor} />
//                     <ToggleRow label="Dry Spell Protection" desc="Trigger campaigns when review velocity drops" value={form.enableDrySpellProtection} onChange={(v) => setForm({ enableDrySpellProtection: v })} icon={<ShieldAlert size={15} />} color={form.brandColor} />
//                     <ToggleRow label="Personalization AI" desc="Use customer names, chips, branch and keywords" value={form.usePersonalization} onChange={(v) => setForm({ usePersonalization: v })} icon={<UserRound size={15} />} color={form.brandColor} />
//                     <ToggleRow label="Full Autopilot" desc="Let AI reply to eligible reviews automatically" value={form.fullAutopilot} onChange={(v) => setForm({ fullAutopilot: v, automationMode: v ? "autopilot" : "assisted" })} icon={<WandSparkles size={15} />} color={form.brandColor} dark />
//                   </div>
//                 </div>
//               </ConfigSection>
//             </div>
//             <RightPreview form={form} />
//           </Layout>
//         )}

//         {/* Brand */}
//         {activeTab === "brand" && (
//           <Layout>
//             <div className="md:col-span-7 lg:col-span-8 space-y-6 sm:space-y-8">
//               <ConfigSection title="Branding & Hardware" icon={<Palette size={18} />} badge="Brand" hint="Controls colors, standee copy, and business hours displayed on QR and mini website.">
//                 <div className="space-y-5">
//                   <div className="p-5 rounded-2xl border border-slate-100 flex items-center justify-between bg-slate-50 relative group">
//                     <div className="flex items-center gap-4">
//                       <div className="w-12 h-12 rounded-xl shadow-inner border-2 border-white transition-transform group-hover:scale-110 cursor-pointer" style={{ backgroundColor: form.brandColor }} />
//                       <div className="flex flex-col">
//                         <span className="text-xs font-semibold text-slate-700">Accent Color</span>
//                         <span className="text-[10px] font-mono text-slate-400">{form.brandColor?.toUpperCase()}</span>
//                       </div>
//                     </div>
//                     <input type="color" value={form.brandColor} onChange={(e) => setForm({ brandColor: e.target.value })} className="w-10 h-10 cursor-pointer absolute right-5 opacity-0" />
//                     <MousePointer2 size={14} className="text-slate-300" />
//                   </div>

//                   <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
//                     <InputBox label="Stand display tagline" value={form.standTagline} onChange={(v) => setForm({ standTagline: v })} />
//                     <InputBox label="Logo URL" value={form.logoUrl} onChange={(v) => setForm({ logoUrl: v })} />
//                     <InputBox label="Open Time" type="time" value={form.openTime} onChange={(v) => setForm({ openTime: v })} />
//                     <InputBox label="Close Time" type="time" value={form.closeTime} onChange={(v) => setForm({ closeTime: v })} />
//                   </div>

//                   <InputBox required label="Shipping Address" icon={<MapPin size={14} />} value={form.shippingAddress} onChange={(v) => setForm({ shippingAddress: v })} />

//                   <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
//                     <InputBox label="City" value={form.city} onChange={(v) => setForm({ city: v })} />
//                     <InputBox label="State" value={form.state} onChange={(v) => setForm({ state: v })} />
//                     <InputBox label="Pincode" value={form.shippingPincode} onChange={(v) => setForm({ shippingPincode: v })} />
//                   </div>
//                 </div>
//               </ConfigSection>
//             </div>
//             <RightPreview form={form} />
//           </Layout>
//         )}

//         {/* System */}
//         {activeTab === "system" && (
//           <Layout>
//             <div className="md:col-span-7 lg:col-span-8 space-y-6 sm:space-y-8">
//               <ConfigSection title="Hardware & Verification State" icon={<Cpu size={18} />} badge="System" hint="Advanced internal controls for onboarding, printing and shipping status.">
//                 <div className="grid sm:grid-cols-2 gap-4">
//                   <ToggleRow label="Is Printing" value={form.isPrinting} onChange={(v) => setForm({ isPrinting: v })} icon={<Package size={15} />} color={form.brandColor} />
//                   <ToggleRow label="Is Encoded" value={form.isEncoded} onChange={(v) => setForm({ isEncoded: v })} icon={<QrCode size={15} />} color={form.brandColor} />
//                   <ToggleRow label="Is Onboarded" value={form.isOnboarded} onChange={(v) => setForm({ isOnboarded: v })} icon={<CheckCircle2 size={15} />} color={form.brandColor} />
//                   <ToggleRow label="Google Verified" value={form.isVerified} onChange={(v) => setForm({ isVerified: v })} icon={<BadgeCheck size={15} />} color={form.brandColor} />
//                 </div>

//                 <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 pt-4">
//                   <SelectBox label="Shipping Status" value={form.shippingStatus} onChange={(v) => setForm({ shippingStatus: v })} options={SHIPPING_STATUS} icon={<Truck size={14} />} />
//                   <SelectBox label="Payment Status" value={form.paymentStatus} onChange={(v) => setForm({ paymentStatus: v })} options={PAYMENT_STATUS} icon={<CreditCard size={14} />} />
//                   <InputBox label="Second Location Name" value={form.locationTwoName} onChange={(v) => setForm({ locationTwoName: v })} />
//                   <InputBox label="Second Location URL" value={form.locationTwoUrl} onChange={(v) => setForm({ locationTwoUrl: v })} />
//                 </div>
//               </ConfigSection>
//             </div>
//             <RightPreview form={form} />
//           </Layout>
//         )}
//       </div>
//     </div>
//   );
// }


//Updated Code of settings page 
"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Save, Loader2, ShieldCheck, Zap, Cpu, Link as LinkIcon,
  Building2, ShieldAlert, Globe2, MapPin, Languages,
  PlusCircle, Trash2, Store, Smartphone, Mail, Phone, Palette,
  Clock, Rocket, Lock, ChevronLeft, CheckCircle2, Globe, Settings,
  KeyRound, Bot, Package, Truck, BadgeCheck, WandSparkles, Home,
  Star, QrCode, MessageCircle, ExternalLink, CreditCard, Hash,
  UserRound, Sparkles, Radio, Briefcase, MousePointer2
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const InstagramIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const BUSINESS_TYPES = ["Service Based", "Product Based", "Both"];

function Pill({ children, color = "bg-slate-50 text-slate-500 border-slate-100" }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold ${color}`}>
      {children}
    </span>
  );
}

function ConfigSection({ title, icon, badge, children, hint }) {
  return (
    <div className="bg-white border border-slate-200/70 rounded-[2rem] p-5 sm:p-7 shadow-sm space-y-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-start gap-3 text-slate-800 min-w-0">
          <span className="p-2 bg-slate-50 rounded-xl text-slate-400 shrink-0">{icon}</span>
          <div>
            <h3 className="text-sm sm:text-base font-extrabold tracking-tight">{title}</h3>
            {hint && <p className="text-[10px] sm:text-[11px] text-slate-400 font-medium mt-0.5 leading-relaxed">{hint}</p>}
          </div>
        </div>
        {badge && <div className="text-[9px] sm:text-[10px] font-bold bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full text-slate-500 shrink-0">{badge}</div>}
      </div>
      {children}
    </div>
  );
}

function InputBox({ label, value, onChange, type = "text", placeholder = "", disabled = false, icon, textarea = false, required = false, onDisabledClick }) {
  return (
    <div className="space-y-2 relative" onClick={disabled && onDisabledClick ? () => onDisabledClick(label) : undefined}>
      <div className="flex items-center gap-2 ml-1">
        {icon}
        <label className="text-[11px] font-bold text-slate-400 tracking-wide">
          {label}{required && <span className="text-rose-50
          0 ml-1">*</span>}
        </label>
      </div>
      {textarea ? (
        <textarea disabled={disabled} value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} rows={3}
          className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none resize-none transition-all ${disabled ? "opacity-50 cursor-not-allowed bg-slate-100 pointer-events-none" : "focus:bg-white focus:border-slate-400 hover:border-slate-300"}`} />
      ) : (
        <input disabled={disabled} type={type} value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
          className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none transition-all ${disabled ? "opacity-50 cursor-not-allowed bg-slate-100 pointer-events-none" : "focus:bg-white focus:border-slate-400 hover:border-slate-300"}`} />
      )}
    </div>
  );
}

function SelectBox({ label, value, onChange, options, icon }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 ml-1">
        {icon}
        <label className="text-[11px] font-bold text-slate-400 tracking-wide">{label}</label>
      </div>
      <select value={value || ""} onChange={(e) => onChange(e.target.value)} className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none focus:bg-white cursor-pointer">
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  );
}

function MobileHeader() {
  return (
    <div className="md:hidden sticky top-0 z-40 -mx-5 mb-4 px-5 py-3 bg-[#f8fafc]/90 backdrop-blur-xl border-b border-slate-200/60">
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="p-2 bg-white border border-slate-200 rounded-xl text-slate-500">
          <ChevronLeft size={18} />
        </Link>
        <div>
          <h1 className="text-base font-extrabold text-slate-900">Settings</h1>
          <p className="text-[10px] font-medium text-slate-400">Business setup</p>
        </div>
      </div>
    </div>
  );
}

function MiniStatus({ label, value, ok }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3">
      <div className="flex items-center gap-1.5">
        <span className={`w-1.5 h-1.5 rounded-full ${ok ? "bg-emerald-400" : "bg-rose-400"}`} />
        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
      </div>
      <p className="text-[11px] font-bold mt-1 truncate">{value}</p>
    </div>
  );
}

function Progress({ label, value, max, color }) {
  const pct = Math.min(100, Math.round((value / Math.max(max, 1)) * 100));
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] font-bold text-slate-500">{label}</span>
        <span className="text-[10px] font-extrabold text-slate-400">{pct}%</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}
export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [plan, setPlan] = useState("Basic");
  const [dirty, setDirty] = useState(false);

  const [locations, setLocations] = useState([]);
  const [newLocName, setNewLocName] = useState("");
  const [newLocUrl, setNewLocUrl] = useState("");
  const [addingLoc, setAddingLoc] = useState(false);
  const [deletingLoc, setDeletingLoc] = useState(null);

  const [dbCategories, setDbCategories] = useState([]);
  const [dbSubcategories, setDbSubcategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  const [initialLogo, setInitialLogo] = useState("");
  const [logoPreview, setLogoPreview] = useState(null);

  const [form, setFormState] = useState({
    slug: "",
    marketingCode: "",
    brandColor: "#3956BC",
    businessName: "",
    ownerName: "",
    categoryId: null,
    subcategoryIds: [],
    businessType: "Service Based",
    description: "",
    logoUrl: "",
    businessPhone: "",
    emailAddress: "",
    instagramUrl: "",
    facebookUrl: "",
    websiteUrl: "",
    shippingAddress: "",
    city: "",
    state: "",
    shippingPincode: "",
    googleMapsUrl: "",
    googleReviewUrl: "",
    autoKeywords: "",
    aiKeywordSuggestions: "",
    openTime: "10:00",
    closeTime: "21:00"
  });

  const setForm = (patch) => {
    setFormState((prev) => ({ ...prev, ...patch }));
    setDirty(true);
  };

  const seoKeywords = useMemo(() => {
    if (!form.autoKeywords) return [];
    const raw = String(form.autoKeywords).trim();
    if (raw.startsWith("[") && raw.endsWith("]")) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.map((k) => String(k).trim()).filter(Boolean);
        }
      } catch (e) {}
    }
    return raw
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean);
  }, [form.autoKeywords]);

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }

    if (file.size > 40 * 1024) {
      toast.error("Maximum image size is 40 KB");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result;
      setLogoPreview(base64);
      setForm({ logoUrl: base64 });
    };
    reader.readAsDataURL(file);
  };

  const handleCancelLogo = () => {
    setLogoPreview(null);
    setForm({ logoUrl: initialLogo });
  };

  const isLocked = (tier) => {
    if (tier === "Pro") {
      return plan === "Basic";
    }
    return false;
  };

  const handleRestrictedClick = (fieldName) => {
    toast.error(`${fieldName} is locked and cannot be changed from the settings page.`);
  };

  const activeSubcategories = useMemo(() => {
    if (!form.categoryId) return [];
    return dbSubcategories.filter((sub) => String(sub.categoryId) === String(form.categoryId));
  }, [form.categoryId, dbSubcategories]);

  const completion = useMemo(() => {
    const required = [form.businessName, form.shippingAddress, form.googleReviewUrl, form.city, form.businessType, form.brandColor, form.openTime, form.closeTime];
    return required.filter(Boolean).length;
  }, [form]);

  useEffect(() => {
    async function fetchTaxonomy() {
      try {
        const res = await fetch("/api/categories");
        if (res.ok) {
          const data = await res.json();
          if (data.categories) setDbCategories(data.categories);
          if (data.subcategories) setDbSubcategories(data.subcategories);
        }
      } catch (err) {
        console.error("Failed to load categories:", err);
      } finally {
        setLoadingCategories(false);
      }
    }
    fetchTaxonomy();
  }, []);

  useEffect(() => {
    async function loadSettings() {
      try {
        const [bizRes, locRes] = await Promise.all([
          fetch("/api/business/me", { cache: "no-store" }).catch(() => null),
          fetch("/api/locations", { cache: "no-store" }).catch(() => null)
        ]);

        if (bizRes && bizRes.ok) {
          const data = await bizRes.json();
          setInitialLogo(data.logoUrl || "");
          setFormState((prev) => ({
            ...prev,
            slug: data.slug || "",
            marketingCode: data.marketingCode || "",
            brandColor: data.brandColor || "#3956BC",
            businessName: data.businessName || data.name || "",
            ownerName: data.ownerName || data.managerName || "",
            categoryId: data.categoryId || null,
            subcategoryIds: Array.isArray(data.subcategoryIds) ? data.subcategoryIds : [],
            businessType: data.businessType || "Service Based",
            description: data.description || "",
            logoUrl: data.logoUrl || "",
            businessPhone: data.businessPhone || "",
            emailAddress: data.emailAddress || "",
            instagramUrl: data.instagramUrl || "",
            facebookUrl: data.facebookUrl || "",
            websiteUrl: data.websiteUrl || "",
            shippingAddress: data.shippingAddress || "",
            city: data.city || "",
            state: data.state || "",
            shippingPincode: data.shippingPincode || "",
            googleMapsUrl: data.googleMapsUrl || "",
            googleReviewUrl: data.googleReviewUrl || "",
            autoKeywords: data.autoKeywords || "",
            aiKeywordSuggestions: data.aiKeywordSuggestions || "",
            openTime: data.openTime || "10:00",
            closeTime: data.closeTime || "21:00"
          }));
          setPlan(data.plan || "Basic");
        }
        if (locRes && locRes.ok) {
          const locData = await locRes.json();
          setLocations(Array.isArray(locData) ? locData : []);
        }
      } catch {
        toast.error("System node offline");
      } finally {
        setFetching(false);
      }
    }
    loadSettings();
  }, []);

  const handleUpdate = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/business/update", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: form.slug,
          brandColor: form.brandColor,
          businessName: form.businessName,
          ownerName: form.ownerName,
          categoryId: form.categoryId ? Number(form.categoryId) : null,
          subcategoryIds: (form.subcategoryIds || []).map(Number),
          businessType: form.businessType,
          description: form.description,
          logoUrl: form.logoUrl,
          businessPhone: form.businessPhone,
          emailAddress: form.emailAddress,
          instagramUrl: form.instagramUrl,
          facebookUrl: form.facebookUrl,
          websiteUrl: form.websiteUrl,
          shippingAddress: form.shippingAddress,
          city: form.city,
          state: form.state,
          shippingPincode: form.shippingPincode,
          googleMapsUrl: form.googleMapsUrl,
          googleReviewUrl: form.googleReviewUrl,
          autoKeywords: form.autoKeywords,
          aiKeywordSuggestions: form.aiKeywordSuggestions,
          openTime: form.openTime,
          closeTime: form.closeTime,
        })
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || "Protocol sync failed");

      setFormState((prev) => ({
        ...prev,
        ...payload.business,
      }));
      setInitialLogo(payload.business?.logoUrl || "");
      setLogoPreview(null);

      setDirty(false);
      toast.success("Protocol sync complete");
      router.refresh();
    } catch (err) {
      toast.error(err.message || "Protocol sync failed");
    } finally {
      setLoading(false);
    }
  };

  const handleAddLocation = async (e) => {
    e.preventDefault();
    if (!newLocName.trim()) return toast.error("Branch name is required");
    setAddingLoc(true);

    try {
      const res = await fetch("/api/locations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newLocName,
          googleReviewLink: newLocUrl || form.googleReviewUrl
        })
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(payload.error || "Failed to add branch");

      setLocations((prev) => [...prev, payload]);
      setNewLocName("");
      setNewLocUrl("");
      toast.success("Branch added successfully");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Error adding branch");
    } finally {
      setAddingLoc(false);
    }
  };

  const deleteLocation = async (id) => {
    setDeletingLoc(id);
    try {
      const res = await fetch(`/api/locations?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete branch");
      setLocations((prev) => prev.filter((l) => l.id !== id));
      toast.success("Branch deleted");
    } catch (error) {
      toast.error(error.message || "Delete failed");
    } finally {
      setDeletingLoc(null);
    }
  };

  if (fetching) return (
    <div className="h-screen flex items-center justify-center bg-[#f8fafc]">
      <Loader2 className="animate-spin text-slate-300" size={32} />
    </div>
  );

  return (
    <div className="p-4 sm:p-6 md:p-10 bg-[#f8fafc] min-h-screen text-slate-800 font-['Poppins',sans-serif]">
      <Toaster position="top-center" toastOptions={{ style: { background: "#0f172a", color: "#fff", fontSize: "12px", borderRadius: "14px" } }} />
      <div className="max-w-[1400px] mx-auto space-y-4 sm:space-y-6">
        <MobileHeader />

        <header className="relative overflow-hidden bg-white border border-slate-200/70 rounded-[2rem] p-6 sm:p-8 shadow-sm">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full blur-[100px] opacity-20" style={{ backgroundColor: form.brandColor }} />
          <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-700 text-slate-50 
              text-[10px] font-base tracking-wide shadow-sm">
                <Cpu size={11} /> Infrastructure Console
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {form.businessName ? `${form.businessName} Settings` : "Business Settings"}
              </h1>

              {seoKeywords.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {seoKeywords.map((keyword, index) => (
                    <span key={index} className="text-[10px] font-semibold bg-slate-50 text-slate-500 border border-slate-200/60 px-2.5 py-1 rounded-lg shadow-sm">
                      {keyword}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Pill color="bg-blue-50 text-[#3956BC] border-blue-100">
                  <Store size={12} />
                  {form.businessType || "Service Based"}
                </Pill>
                <Pill color="bg-violet-50 text-violet-600 border-violet-100">
                  <CreditCard size={12} />
                  {plan} Plan
                </Pill>
                {dirty && (
                  <Pill color="bg-rose-50 text-rose-500 border-rose-100">
                    <Radio size={12} /> Unsaved changes
                  </Pill>
                )}
              </div>
            </div>

            <div className="space-y-3 min-w-full md:min-w-[240px]">
              <Progress label="Setup completion" value={completion} max={8} color={form.brandColor} />
              <button onClick={handleUpdate} disabled={loading} className="w-full px-8 py-3.5 rounded-2xl text-sm font-extrabold text-white transition-all active:scale-[0.98] shadow-xl flex items-center justify-center gap-2.5 disabled:opacity-50" style={{ backgroundColor: form.brandColor }}>
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} Apply changes
              </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xl:gap-5 items-start">
          {/* 2. Registered / Read-Only Business Information */}
          <div className="lg:col-span-2">
            <ConfigSection title="Business Information" icon={<Building2 size={18} />} badge="Read-Only" hint="These details are registered business information and cannot be changed here.">
              <div className="space-y-4">
                <p className="text-[11px] text-slate-400 font-medium ml-1">
                  These details are registered business information and cannot be changed here.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <InputBox
                    label="Business Name"
                    required
                    disabled
                    value={form.businessName}
                    onDisabledClick={handleRestrictedClick}
                    icon={<Lock size={12} className="text-slate-400" />}
                  />
                  <InputBox
                    required
                    disabled
                    label="Registered Address"
                    icon={<MapPin size={14} className="text-slate-400" />}
                    value={form.shippingAddress}
                    onDisabledClick={handleRestrictedClick}
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
                  <InputBox
                    label="City"
                    disabled
                    value={form.city}
                    onDisabledClick={handleRestrictedClick}
                    icon={<Lock size={12} className="text-slate-400" />}
                  />
                  <InputBox
                    label="State"
                    disabled
                    value={form.state}
                    onDisabledClick={handleRestrictedClick}
                    icon={<Lock size={12} className="text-slate-400" />}
                  />
                  <InputBox
                    label="Pincode"
                    disabled
                    value={form.shippingPincode}
                    onDisabledClick={handleRestrictedClick}
                    icon={<Lock size={12} className="text-slate-400" />}
                  />
                </div>
              </div>
            </ConfigSection>
          </div>

          {/* 3. Business Profile */}
          <ConfigSection title="Business Profile" icon={<Building2 size={18} />} badge="Profile" hint="Manage your owner name, business type, bio link and description.">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <InputBox label="Owner Name" value={form.ownerName} onChange={(v) => setForm({ ownerName: v })} />
              <SelectBox label="Business Type" value={form.businessType} onChange={(v) => setForm({ businessType: v })} options={BUSINESS_TYPES} />
              <div className="sm:col-span-2">
                <InputBox label="Slug / Bio Link" value={form.slug} onChange={(v) => setForm({ slug: v.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} placeholder="my-business" />
              </div>
              <div className="sm:col-span-2">
                <InputBox textarea label="Short Business Description" value={form.description} onChange={(v) => setForm({ description: v })} placeholder="Describe what makes your business special" />
              </div>
            </div>
          </ConfigSection>

          {/* 4. Business Category */}
          <ConfigSection title="Business Category" icon={<Store size={18} />} badge="Category" hint="Select your primary business category and subcategories to help customers find you.">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 ml-1">
                  <Building2 size={14} className="text-slate-400" />
                  <label className="text-[11px] font-bold text-slate-400 tracking-wide">Business Category</label>
                </div>
                <select
                  value={form.categoryId || ""}
                  onChange={(e) => setForm({ categoryId: e.target.value ? Number(e.target.value) : null, subcategoryIds: [] })}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none focus:bg-white cursor-pointer"
                >
                  <option value="">Select Category</option>
                  {dbCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              {form.categoryId && activeSubcategories.length > 0 && (
                <div className="space-y-3">
                  <label className="text-[11px] font-bold text-slate-400 tracking-wide block ml-1">
                    Subcategories ({form.subcategoryIds?.length || 0} selected)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {activeSubcategories.map((sub) => {
                      const isSelected = form.subcategoryIds?.includes(sub.id);
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            const next = isSelected
                              ? form.subcategoryIds.filter((id) => id !== sub.id)
                              : [...(form.subcategoryIds || []), sub.id];
                            setForm({ subcategoryIds: next });
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${isSelected
                            ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                            }`}
                        >
                          {sub.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </ConfigSection>

          {/* 5. Logo & Brand Identity */}
          <ConfigSection title="Logo & Brand Identity" icon={<Palette size={18} />} badge="Brand" hint="Set your business logo and accent color used for client display.">
            <div className="space-y-5">
              <div className="p-5 rounded-2xl border border-slate-100 flex items-center justify-between bg-slate-50 relative group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl shadow-inner border-2 border-white transition-transform group-hover:scale-110 cursor-pointer" style={{ backgroundColor: form.brandColor }} />
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-700">Accent Color</span>
                    <span className="text-[10px] font-mono text-slate-400">{form.brandColor?.toUpperCase()}</span>
                  </div>
                </div>
                <input type="color" value={form.brandColor} onChange={(e) => setForm({ brandColor: e.target.value })} className="w-10 h-10 cursor-pointer absolute right-5 opacity-0" />
                <MousePointer2 size={14} className="text-slate-300" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 ml-1">
                  <Palette size={14} className="text-slate-400" />
                  <label className="text-[11px] font-bold text-slate-400 tracking-wide">Business Logo</label>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-200 rounded-[18px]">
                  <div className="w-16 h-16 rounded-[18px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                    {form.logoUrl ? (
                      <img src={form.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                    ) : (
                      <Building2 className="text-slate-300" size={24} />
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex gap-2">
                      <label className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 text-[11px] font-bold rounded-xl cursor-pointer transition-all shadow-sm">
                        {form.logoUrl ? "Replace Logo" : "Upload Logo"}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleLogoChange}
                        />
                      </label>
                      {logoPreview && (
                        <button
                          type="button"
                          onClick={handleCancelLogo}
                          className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-500 rounded-xl transition-all"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium">
                      Max size 40 KB. Image files only.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ConfigSection>

          {/* 6. Contact & Online Presence */}
          <ConfigSection title="Contact & Online Presence" icon={<Phone size={18} />} badge="Contact" hint="Provide website, social handles, email, and phone contact details.">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <InputBox label="Business Phone" icon={<Phone size={14} />} value={form.businessPhone} onChange={(v) => setForm({ businessPhone: v })} />
              <InputBox label="Email Address" icon={<Mail size={14} />} value={form.emailAddress} onChange={(v) => setForm({ emailAddress: v })} />
              <InputBox label="Website URL" icon={<Globe size={14} />} value={form.websiteUrl} onChange={(v) => setForm({ websiteUrl: v })} />
              <InputBox label="Instagram Link" icon={<InstagramIcon size={14} />} value={form.instagramUrl} onChange={(v) => setForm({ instagramUrl: v })} />
              <div className="sm:col-span-2">
                <InputBox label="Facebook Link" icon={<FacebookIcon size={14} />} value={form.facebookUrl} onChange={(v) => setForm({ facebookUrl: v })} />
              </div>
            </div>
          </ConfigSection>

          {/* 7. Business Hours */}
          <ConfigSection title="Business Hours" icon={<Clock size={18} />} badge="Hours" hint="Specify the opening and closing hours for your business locations.">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <InputBox label="Open Time" type="time" value={form.openTime} onChange={(v) => setForm({ openTime: v })} />
              <InputBox label="Close Time" type="time" value={form.closeTime} onChange={(v) => setForm({ closeTime: v })} />
            </div>
          </ConfigSection>

          {/* 8. AI & Review Keywords */}
          <ConfigSection title="AI & Review Keywords" icon={<Zap size={18} />} badge="AI" hint="Controls how AI matches review keywords and structures suggested campaigns.">
            <div className="space-y-6">
              <div className="grid sm:grid-cols-1 gap-4 sm:gap-5">
                <InputBox label="Auto-review keywords" value={form.autoKeywords} onChange={(v) => setForm({ autoKeywords: v })} placeholder='["best oil in kolhapur", "top rated"]' />
                <InputBox textarea label="AI Keyword Suggestions" value={form.aiKeywordSuggestions} onChange={(v) => setForm({ aiKeywordSuggestions: v })} placeholder="AI suggested keywords will appear here" />
              </div>

              <div className="p-6 bg-slate-50 border border-slate-200/60 rounded-[1.5rem] space-y-2">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Bot size={14} className="text-[#3956BC]" /> System Automation
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                  Advanced automation modes, reminder schedules, and dry-spell routing details are managed globally by the system to maintain review network stability.
                </p>
              </div>
            </div>
          </ConfigSection>

          {/* 10. Existing save area */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-slate-200/70 rounded-[2rem] p-5 sm:p-7 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5 hover:shadow-md transition-shadow">
              <div className="flex-1 w-full max-w-md">
                <Progress label="Setup completion" value={completion} max={8} color={form.brandColor} />
              </div>
              <button
                onClick={handleUpdate}
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl text-sm font-extrabold text-white transition-all active:scale-[0.98] shadow-xl flex items-center justify-center gap-2.5 disabled:opacity-50 shrink-0"
                style={{ backgroundColor: form.brandColor }}
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} Apply changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}