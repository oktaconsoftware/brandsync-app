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
  UserRound, Sparkles, Radio, Briefcase, MousePointer2, X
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

const CHANGE_REQUEST_FIELDS = [
  { id: "businessName", label: "Business Name", formKey: "businessName", placeholder: "Enter new business name" },
  { id: "shippingAddress", label: "Registered Address", formKey: "shippingAddress", placeholder: "Enter new registered address" },
  { id: "city", label: "City", formKey: "city", placeholder: "Enter new city" },
  { id: "state", label: "State", formKey: "state", placeholder: "Enter new state" },
  { id: "shippingPincode", label: "Pincode", formKey: "shippingPincode", placeholder: "Enter new pincode" },
];

function SettingsSection({ title, description, icon, badge, children, className = "" }) {
  return (
    <div className={`py-6 sm:py-7 lg:py-8 ${className}`}>
      <div className="flex items-start justify-between gap-3 mb-5">
        <div className="flex items-start gap-3 min-w-0">
          <span className="p-2.5 bg-slate-50 rounded-xl text-slate-400 border border-slate-200/50 shrink-0">{icon}</span>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 tracking-tight leading-none">{title}</h3>
            {description && <p className="text-[11px] text-slate-400 font-medium mt-1.5 leading-relaxed">{description}</p>}
          </div>
        </div>
        {badge && <div className="text-[9px] sm:text-[10px] font-bold bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full text-slate-500 shrink-0">{badge}</div>}
      </div>
      <div>
        {children}
      </div>
    </div>
  );
}

function InputBox({ label, value, onChange, type = "text", placeholder = "", disabled = false, icon, textarea = false, required = false, onDisabledClick }) {
  return (
    <div className="space-y-2 relative" onClick={disabled && onDisabledClick ? () => onDisabledClick(label) : undefined}>
      <div className="flex items-center gap-2 ml-1">
        {icon}
        <label className="text-[11px] font-bold text-slate-400 tracking-wide">
          {label}{required && <span className="text-rose-500 ml-1">*</span>}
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

function KeywordRow({ keyword, onSave, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editVal, setEditVal] = useState(keyword);

  const handleSave = () => {
    const clean = editVal.trim();
    if (!clean) return onDelete();
    onSave(clean);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100/50 hover:border-slate-300 transition-all group">
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <KeyRound size={13} className="text-slate-400 shrink-0" />
        {isEditing ? (
          <input
            type="text"
            value={editVal}
            onChange={(e) => setEditVal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") {
                setEditVal(keyword);
                setIsEditing(false);
              }
            }}
            className="flex-1 bg-white border border-slate-300 rounded px-2 py-0.5 text-xs font-semibold outline-none focus:border-slate-400"
            autoFocus
          />
        ) : (
          <span className="text-xs font-bold text-slate-700 truncate">{keyword}</span>
        )}
      </div>
      <div className="flex items-center gap-1.5 shrink-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity ml-2">
        {isEditing ? (
          <button
            type="button"
            onClick={handleSave}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
          >
            <Save size={13} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-md transition-colors"
            title="Edit keyword"
          >
            <Settings size={13} />
          </button>
        )}
        <button
          type="button"
          onClick={onDelete}
          className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
          title="Delete keyword"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}

function InfoField({ label, value, icon }) {
  return (
    <div className="flex flex-col gap-1.5 p-4 bg-slate-50/70 border border-slate-200/60 rounded-[18px] text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 tracking-wider">
        {icon || <Lock size={12} className="text-slate-300" />}
        <span>{label}</span>
      </div>
      <div className="text-[13px] font-semibold text-slate-700 truncate select-all px-0.5">
        {value || "—"}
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
  const [dbCategories, setDbCategories] = useState([]);
  const [dbSubcategories, setDbSubcategories] = useState([]);

  const [initialLogo, setInitialLogo] = useState("");
  const [logoPreview, setLogoPreview] = useState(null);
  const [newKeyword, setNewKeyword] = useState("");

  // Locked details change request state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFields, setSelectedFields] = useState({});
  const [requestedValues, setRequestedValues] = useState({});
  const [changeReason, setChangeReason] = useState("");
  const [submittingRequest, setSubmittingRequest] = useState(false);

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

  const handleLogoFile = (file) => {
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

  const handleAddKeyword = (e) => {
    if (e) e.preventDefault();
    const clean = newKeyword.trim();
    if (!clean) return;

    const keywordsToAdd = clean.split(",").map(k => k.trim()).filter(Boolean);
    let current = [...seoKeywords];
    let addedCount = 0;

    for (const keyword of keywordsToAdd) {
      if (current.length >= 10) {
        toast.error("Maximum limit of 10 keywords reached");
        break;
      }
      if (current.includes(keyword)) {
        toast.error(`"${keyword}" is already in active list`);
        continue;
      }
      current.push(keyword);
      addedCount++;
    }

    if (addedCount > 0) {
      setForm({ autoKeywords: current.join(", ") });
      setNewKeyword("");
      toast.success(addedCount === 1 ? "Keyword added" : `${addedCount} keywords added`);
    }
  };

  const handleDeleteKeyword = (keywordToDelete) => {
    const updated = seoKeywords.filter(k => k !== keywordToDelete);
    setForm({ autoKeywords: updated.join(", ") });
    toast.success("Keyword removed");
  };

  const handleSaveKeyword = (keywordToSave, keywordIndex) => {
    const updated = [...seoKeywords];
    updated[keywordIndex] = keywordToSave;
    setForm({ autoKeywords: updated.join(", ") });
    toast.success("Keyword updated");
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

  // Change Request Modal Handlers
  const handleToggleField = (fieldId) => {
    setSelectedFields((prev) => ({
      ...prev,
      [fieldId]: !prev[fieldId],
    }));
  };

  const handleRequestedValueChange = (fieldId, val) => {
    setRequestedValues((prev) => ({
      ...prev,
      [fieldId]: val,
    }));
  };

  const resetModalState = () => {
    setSelectedFields({});
    setRequestedValues({});
    setChangeReason("");
    setIsModalOpen(false);
  };

  const handleSubmitChangeRequest = async (e) => {
    e.preventDefault();

    const activeSelectedIds = Object.keys(selectedFields).filter((id) => selectedFields[id]);

    if (activeSelectedIds.length === 0) {
      toast.error("Please select at least one field to change.");
      return;
    }

    const requestedChanges = {};

    for (const fieldId of activeSelectedIds) {
      const fieldConfig = CHANGE_REQUEST_FIELDS.find((f) => f.id === fieldId);
      const currentValue = (form[fieldConfig.formKey] || "").trim();
      const requestedValue = (requestedValues[fieldId] || "").trim();

      if (!requestedValue) {
        toast.error(`Please enter a requested value for ${fieldConfig.label}.`);
        return;
      }

      if (requestedValue === currentValue) {
        toast.error(`Requested value for ${fieldConfig.label} must be different from current value.`);
        return;
      }

      requestedChanges[fieldId] = requestedValue;
    }

    if (!changeReason.trim()) {
      toast.error("Reason for change is required.");
      return;
    }

    setSubmittingRequest(true);

    try {
      const res = await fetch("/api/business/request-change", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestedChanges,
          reason: changeReason.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.status === 409) {
        toast.error("You already have an open business information change request.");
        return;
      }

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit change request");
      }

      toast.success("Your business information change request has been submitted successfully.");
      resetModalState();
    } catch (err) {
      toast.error(err.message || "Failed to submit change request");
    } finally {
      setSubmittingRequest(false);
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
      <div className="max-w-[1500px] mx-auto space-y-6 sm:space-y-8 pb-20">
        <MobileHeader />

        <header className="relative overflow-hidden bg-white border border-slate-200/70 rounded-[2rem] p-6 sm:p-8 shadow-sm">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full blur-[100px] opacity-20" style={{ backgroundColor: form.brandColor }} />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-2">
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
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 min-w-full md:min-w-0">
              <div className="w-full sm:w-36">
                <Progress label="Setup completion" value={completion} max={8} color={form.brandColor} />
              </div>
              <button
                onClick={handleUpdate}
                disabled={loading || !dirty}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-white transition-all active:scale-[0.98] shadow-md flex items-center justify-center gap-2 disabled:opacity-50 shrink-0"
                style={{ backgroundColor: form.brandColor }}
              >
                {loading ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />} Save Changes
              </button>
            </div>
          </div>
        </header>

        {/* Unified Settings Container */}
        <div className="w-full rounded-[2rem] border border-slate-200/70 bg-white p-5 sm:p-6 lg:p-8 shadow-sm divide-y divide-slate-100/80">
          
          {/* 01. Business Information */}
          <SettingsSection
            title="Business Information"
            description="Registered business details protected for identity accuracy."
            icon={<Building2 size={18} />}
            badge="Locked"
            className="pt-0"
          >
            <div className="space-y-5">
              {/* Refined Info / Action Banner */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                    <Lock size={13} className="text-slate-500" />
                    <span>🔒 Locked Details</span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-500 leading-relaxed max-w-2xl">
                    Your registered business information is protected to maintain business identity and account accuracy. If any of these details need to be corrected or updated, you can submit a change request to our support team.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="w-full md:w-auto shrink-0 px-4 py-2.5 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-100/60 text-slate-700 text-xs font-bold rounded-xl transition-all shadow-sm active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Request Changes
                </button>
              </div>

              {/* Read-Only Form Fields */}
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                <InfoField
                  label="Business Name"
                  value={form.businessName}
                  icon={<Building2 size={12} className="text-slate-400" />}
                />
                <InfoField
                  label="Registered Address"
                  value={form.shippingAddress}
                  icon={<MapPin size={12} className="text-slate-400" />}
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
                <InfoField
                  label="City"
                  value={form.city}
                />
                <InfoField
                  label="State"
                  value={form.state}
                />
                <InfoField
                  label="Pincode"
                  value={form.shippingPincode}
                />
              </div>
            </div>
          </SettingsSection>

          {/* 02. Business Profile */}
          <SettingsSection
            title="Business Profile"
            description="Manage your public business identity and customer-facing details."
            icon={<Building2 size={18} />}
            badge="Profile"
          >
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
          </SettingsSection>

          {/* 03. Business Category */}
          <SettingsSection
            title="Business Category"
            description="Organize how your business appears across the platform."
            icon={<Store size={18} />}
            badge="Category"
          >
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
          </SettingsSection>

          {/* 04 & 05. Branding & Contact grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 divide-y xl:divide-y-0 xl:divide-x divide-slate-100/80">
            {/* 04. Logo & Brand Identity */}
            <SettingsSection
              title="Logo & Brand Identity"
              description="Set your business logo and accent color used for client display."
              icon={<Palette size={18} />}
              badge="Brand"
            >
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

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 ml-1">
                      <Palette size={14} className="text-slate-400" />
                      <label className="text-[11px] font-bold text-slate-400 tracking-wide uppercase">BUSINESS LOGO *</label>
                    </div>
                    
                    <div 
                      className="relative flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 hover:bg-slate-100/50 hover:border-slate-300 transition-all cursor-pointer group"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const file = e.dataTransfer?.files?.[0];
                        if (file) handleLogoFile(file);
                      }}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleLogoFile(file);
                        }}
                      />
                      
                      <WandSparkles className="text-slate-300 group-hover:text-slate-400 mb-2 transition-colors" size={24} />
                      <p className="text-[12px] font-bold text-slate-700">Drop image file here</p>
                      <p className="text-[10px] font-medium text-slate-400">or click to browse file system</p>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium ml-1">
                      PNG, JPG, JPEG or WEBP · Maximum 40 KB
                    </p>
                  </div>

                  {(form.logoUrl || logoPreview) && (
                    <div className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-200/50 rounded-2xl mt-3 justify-center sm:justify-start">
                      {logoPreview ? (
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Current</span>
                            <div className="w-16 h-16 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                              {initialLogo ? (
                                <img src={initialLogo} alt="Current" className="w-full h-full object-contain" />
                              ) : (
                                <Building2 className="text-slate-300" size={24} />
                              )}
                            </div>
                          </div>
                          <div className="text-slate-300 font-bold text-lg px-1">→</div>
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">New</span>
                            <div className="w-16 h-16 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner ring-2 ring-slate-900 ring-offset-1">
                              <img src={logoPreview} alt="New Preview" className="w-full h-full object-contain" />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center sm:items-start gap-1">
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Current Logo</span>
                          <div className="w-16 h-16 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                            <img src={form.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                          </div>
                        </div>
                      )}
                      {logoPreview && (
                        <button
                          type="button"
                          onClick={handleCancelLogo}
                          className="ml-auto px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-500 rounded-xl transition-all shadow-sm"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </SettingsSection>

            {/* 05. Contact & Online Presence */}
            <SettingsSection
              title="Contact & Online Presence"
              description="Provide website, social handles, email, and phone contact details."
              icon={<Phone size={18} />}
              badge="Contact"
              className="pt-6 xl:pt-8 xl:pl-10 pb-6 xl:pb-8"
            >
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                <InputBox label="Business Phone" icon={<Phone size={14} />} value={form.businessPhone} onChange={(v) => setForm({ businessPhone: v })} />
                <InputBox label="Email Address" icon={<Mail size={14} />} value={form.emailAddress} onChange={(v) => setForm({ emailAddress: v })} />
                <InputBox label="Website URL" icon={<Globe size={14} />} value={form.websiteUrl} onChange={(v) => setForm({ websiteUrl: v })} />
                <InputBox label="Instagram Link" icon={<InstagramIcon size={14} />} value={form.instagramUrl} onChange={(v) => setForm({ instagramUrl: v })} />
                <div className="sm:col-span-2">
                  <InputBox label="Facebook Link" icon={<FacebookIcon size={14} />} value={form.facebookUrl} onChange={(v) => setForm({ facebookUrl: v })} />
                </div>
              </div>
            </SettingsSection>
          </div>

          <div className="border-t border-slate-100/80" />

          {/* 06 & 07. Hours & Keywords Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 divide-y xl:divide-y-0 xl:divide-x divide-slate-100/80">
            {/* 06. Business Hours */}
            <SettingsSection
              title="Business Hours"
              description="Specify the opening and closing hours for your business locations."
              icon={<Clock size={18} />}
              badge="Hours"
              className="xl:pr-5"
            >
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                <InputBox label="Open Time" type="time" value={form.openTime} onChange={(v) => setForm({ openTime: v })} />
                <InputBox label="Close Time" type="time" value={form.closeTime} onChange={(v) => setForm({ closeTime: v })} />
              </div>
            </SettingsSection>

            {/* 07. AI & Review Keywords */}
            <SettingsSection
              title="AI & Review Keywords"
              description="Controls keyword matching and automatic reply structures."
              icon={<Zap size={18} />}
              badge={
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold ${
                  seoKeywords.length === 10
                    ? "bg-rose-50 text-rose-600 border-rose-100"
                    : "bg-amber-50 text-amber-700 border-amber-100"
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    seoKeywords.length === 10 ? "bg-rose-500 animate-pulse" : "bg-amber-500"
                  }`} />
                  <span>
                    {seoKeywords.length} / 10
                  </span>
                </div>
              }
              className="pt-6 xl:pt-8 xl:pl-10 pb-0"
            >
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500/80"><KeyRound size={14} /></span>
                      <input
                        type="text"
                        placeholder="Add another local keyword..."
                        value={newKeyword}
                        onChange={(e) => setNewKeyword(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleAddKeyword(e);
                        }}
                        className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none focus:bg-white focus:border-slate-400 hover:border-slate-300 transition-all"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddKeyword}
                      className="px-5 bg-slate-900 hover:bg-slate-800 text-white rounded-[18px] text-xs font-bold transition-all shadow-sm active:scale-[0.98]"
                    >
                      + Add
                    </button>
                  </div>
                  
                  <p className="text-[11px] text-slate-400 font-medium ml-1">
                    Use a combination of your business type and location, such as:{" "}
                    <span className="font-semibold text-slate-500">
                      Best {form.businessName ? form.businessName.replace(/\s+Settings$/i, "") : "Steel Dealer"} in {form.city || "Kolhapur"}
                    </span>
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-[11px] font-bold text-slate-400 tracking-wider">YOUR ACTIVE KEYWORDS</span>
                    <span className="text-[11px] font-bold text-slate-400">{seoKeywords.length} of 10</span>
                  </div>

                  {seoKeywords.length === 0 ? (
                    <p className="text-xs text-slate-400 font-medium text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                      No active keywords. Add some search phrases above to boost your local SEO.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {seoKeywords.map((keyword, index) => (
                        <KeywordRow
                          key={keyword + index}
                          keyword={keyword}
                          onSave={(newVal) => handleSaveKeyword(newVal, index)}
                          onDelete={() => handleDeleteKeyword(keyword)}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-2xl space-y-1.5">
                  <h4 className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <Bot size={14} className="text-[#3956BC]" /> System Automation
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                    Advanced automation modes, reminder schedules, and dry-spell routing details are managed globally by the system to maintain review network stability.
                  </p>
                </div>
              </div>
            </SettingsSection>
          </div>
        </div>

        {/* Sticky save bar */}
        <div className="sticky bottom-0 z-40 bg-[#f8fafc] py-4 border-t border-slate-200/80 -mx-4 px-4 sm:-mx-6 sm:px-6 md:-mx-10 md:px-10">
          <div className="max-w-[1500px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {dirty ? (
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-semibold text-slate-700">Unsaved changes</span>
                    <span className="text-[10px] text-slate-400 font-medium">Changes will be applied to your business profile.</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-emerald-600">
                  <CheckCircle2 size={16} />
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-semibold text-slate-700">All changes saved</span>
                    <span className="text-[10px] text-emerald-500 font-medium">Settings are synchronised with server.</span>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="w-28 sm:w-36">
                <Progress label="Setup completion" value={completion} max={8} color={form.brandColor} />
              </div>
              <button
                onClick={handleUpdate}
                disabled={loading || !dirty}
                className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white transition-all active:scale-[0.98] shadow-md flex items-center justify-center gap-2 disabled:opacity-50 shrink-0"
                style={{ backgroundColor: form.brandColor }}
              >
                {loading ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />} Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* REQUEST CHANGES MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white border border-slate-200/80 rounded-[2rem] max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto my-8">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                  Request Business Information Change
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1 leading-relaxed">
                  Select the details you want to update. Your request will be reviewed by our General Support team.
                </p>
              </div>
              <button
                type="button"
                onClick={resetModalState}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmitChangeRequest} className="space-y-6">
              <div className="space-y-4">
                {CHANGE_REQUEST_FIELDS.map((field) => {
                  const isSelected = !!selectedFields[field.id];
                  const currentValue = form[field.formKey] || "—";

                  return (
                    <div
                      key={field.id}
                      className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-3 transition-all"
                    >
                      <label className="flex items-center gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleToggleField(field.id)}
                          className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 transition cursor-pointer"
                        />
                        <span className="text-xs font-bold text-slate-800">{field.label}</span>
                      </label>

                      {/* Expand requested value input when checked */}
                      {isSelected && (
                        <div className="space-y-3 pt-1 border-t border-slate-200/60 animate-fadeIn">
                          <div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                              Current Value
                            </span>
                            <div className="px-4 py-3 bg-slate-100 border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-500 select-all truncate">
                              {currentValue}
                            </div>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
                              Requested Value *
                            </span>
                            <input
                              type="text"
                              placeholder={field.placeholder}
                              value={requestedValues[field.id] || ""}
                              onChange={(e) => handleRequestedValueChange(field.id, e.target.value)}
                              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-slate-400 transition-all"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Reason For Change */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-800 block ml-1">
                  Reason for Change <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Explain why you need these details updated..."
                  value={changeReason}
                  onChange={(e) => setChangeReason(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium outline-none resize-none focus:bg-white focus:border-slate-400 transition-all"
                />
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetModalState}
                  disabled={submittingRequest}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingRequest}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {submittingRequest ? (
                    <>
                      <Loader2 className="animate-spin" size={14} /> Submitting...
                    </>
                  ) : (
                    "Submit Change Request"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}