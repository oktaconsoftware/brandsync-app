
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
//   UserRound, Sparkles, Radio, Briefcase, MousePointer2, X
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

// const BUSINESS_TYPES = ["Service Based", "Product Based", "Both"];

// const CHANGE_REQUEST_FIELDS = [
//   { id: "businessName", label: "Business Name", formKey: "businessName", placeholder: "Enter new business name" },
//   { id: "shippingAddress", label: "Registered Address", formKey: "shippingAddress", placeholder: "Enter new registered address" },
//   { id: "city", label: "City", formKey: "city", placeholder: "Enter new city" },
//   { id: "state", label: "State", formKey: "state", placeholder: "Enter new state" },
//   { id: "shippingPincode", label: "Pincode", formKey: "shippingPincode", placeholder: "Enter new pincode" },
// ];

// function SettingsSection({ title, description, icon, badge, children, className = "" }) {
//   return (
//     <div className={`py-6 sm:py-7 lg:py-8 ${className}`}>
//       <div className="flex items-start justify-between gap-3 mb-5">
//         <div className="flex items-start gap-3 min-w-0">
//           <span className="p-2.5 bg-slate-50 rounded-xl text-slate-400 border border-slate-200/50 shrink-0">{icon}</span>
//           <div>
//             <h3 className="text-base font-extrabold text-slate-900 tracking-tight leading-none">{title}</h3>
//             {description && <p className="text-[11px] text-slate-400 font-medium mt-1.5 leading-relaxed">{description}</p>}
//           </div>
//         </div>
//         {badge && <div className="text-[9px] sm:text-[10px] font-bold bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full text-slate-500 shrink-0">{badge}</div>}
//       </div>
//       <div>
//         {children}
//       </div>
//     </div>
//   );
// }

// function InputBox({ label, value, onChange, type = "text", placeholder = "", disabled = false, icon, textarea = false, required = false, onDisabledClick }) {
//   return (
//     <div className="space-y-2 relative" onClick={disabled && onDisabledClick ? () => onDisabledClick(label) : undefined}>
//       <div className="flex items-center gap-2 ml-1">
//         {icon}
//         <label className="text-[11px] font-bold text-slate-400 tracking-wide">
//           {label}{required && <span className="text-rose-500 ml-1">*</span>}
//         </label>
//       </div>
//       {textarea ? (
//         <textarea disabled={disabled} value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} rows={3}
//           className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none resize-none transition-all ${disabled ? "opacity-50 cursor-not-allowed bg-slate-100 pointer-events-none" : "focus:bg-white focus:border-slate-400 hover:border-slate-300"}`} />
//       ) : (
//         <input disabled={disabled} type={type} value={value || ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
//           className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none transition-all ${disabled ? "opacity-50 cursor-not-allowed bg-slate-100 pointer-events-none" : "focus:bg-white focus:border-slate-400 hover:border-slate-300"}`} />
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

// function MobileHeader() {
//   return (
//     <div className="md:hidden sticky top-0 z-40 -mx-5 mb-4 px-5 py-3 bg-[#f8fafc]/90 backdrop-blur-xl border-b border-slate-200/60">
//       <div className="flex items-center gap-3">
//         <Link href="/dashboard" className="p-2 bg-white border border-slate-200 rounded-xl text-slate-500">
//           <ChevronLeft size={18} />
//         </Link>
//         <div>
//           <h1 className="text-base font-extrabold text-slate-900">Settings</h1>
//           <p className="text-[10px] font-medium text-slate-400">Business setup</p>
//         </div>
//       </div>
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

// function KeywordRow({ keyword, onSave, onDelete }) {
//   const [isEditing, setIsEditing] = useState(false);
//   const [editVal, setEditVal] = useState(keyword);

//   const handleSave = () => {
//     const clean = editVal.trim();
//     if (!clean) return onDelete();
//     onSave(clean);
//     setIsEditing(false);
//   };

//   return (
//     <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100/50 hover:border-slate-300 transition-all group">
//       <div className="flex items-center gap-2.5 min-w-0 flex-1">
//         <KeyRound size={13} className="text-slate-400 shrink-0" />
//         {isEditing ? (
//           <input
//             type="text"
//             value={editVal}
//             onChange={(e) => setEditVal(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") handleSave();
//               if (e.key === "Escape") {
//                 setEditVal(keyword);
//                 setIsEditing(false);
//               }
//             }}
//             className="flex-1 bg-white border border-slate-300 rounded px-2 py-0.5 text-xs font-semibold outline-none focus:border-slate-400"
//             autoFocus
//           />
//         ) : (
//           <span className="text-xs font-bold text-slate-700 truncate">{keyword}</span>
//         )}
//       </div>
//       <div className="flex items-center gap-1.5 shrink-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity ml-2">
//         {isEditing ? (
//           <button
//             type="button"
//             onClick={handleSave}
//             className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
//           >
//             <Save size={13} />
//           </button>
//         ) : (
//           <button
//             type="button"
//             onClick={() => setIsEditing(true)}
//             className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-md transition-colors"
//             title="Edit keyword"
//           >
//             <Settings size={13} />
//           </button>
//         )}
//         <button
//           type="button"
//           onClick={onDelete}
//           className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
//           title="Delete keyword"
//         >
//           <Trash2 size={13} />
//         </button>
//       </div>
//     </div>
//   );
// }

// function InfoField({ label, value, icon }) {
//   return (
//     <div className="flex flex-col gap-1.5 p-4 bg-slate-50/70 border border-slate-200/60 rounded-[18px] text-left">
//       <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 tracking-wider">
//         {icon || <Lock size={12} className="text-slate-300" />}
//         <span>{label}</span>
//       </div>
//       <div className="text-[13px] font-semibold text-slate-700 truncate select-all px-0.5">
//         {value || "—"}
//       </div>
//     </div>
//   );
// }

// export default function SettingsPage() {
//   const router = useRouter();
//   const [loading, setLoading] = useState(false);
//   const [fetching, setFetching] = useState(true);
//   const [plan, setPlan] = useState("Smart");
//   const [dirty, setDirty] = useState(false);

//   const [locations, setLocations] = useState([]);
//   const [dbCategories, setDbCategories] = useState([]);
//   const [dbSubcategories, setDbSubcategories] = useState([]);

//   const [initialLogo, setInitialLogo] = useState("");
//   const [logoPreview, setLogoPreview] = useState(null);
//   const [newKeyword, setNewKeyword] = useState("");

//   // Locked details change request state
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedFields, setSelectedFields] = useState({});
//   const [requestedValues, setRequestedValues] = useState({});
//   const [changeReason, setChangeReason] = useState("");
//   const [submittingRequest, setSubmittingRequest] = useState(false);

//   const [form, setFormState] = useState({
//     slug: "",
//     marketingCode: "",
//     brandColor: "#3956BC",
//     businessName: "",
//     ownerName: "",
//     categoryId: null,
//     subcategoryIds: [],
//     businessType: "Service Based",
//     description: "",
//     logoUrl: "",
//     businessPhone: "",
//     emailAddress: "",
//     instagramUrl: "",
//     facebookUrl: "",
//     websiteUrl: "",
//     shippingAddress: "",
//     city: "",
//     state: "",
//     shippingPincode: "",
//     googleMapsUrl: "",
//     googleReviewUrl: "",
//     autoKeywords: "",
//     aiKeywordSuggestions: "",
//     openTime: "10:00",
//     closeTime: "21:00"
//   });

//   const setForm = (patch) => {
//     setFormState((prev) => ({ ...prev, ...patch }));
//     setDirty(true);
//   };

//   const seoKeywords = useMemo(() => {
//     if (!form.autoKeywords) return [];
//     const raw = String(form.autoKeywords).trim();
//     if (raw.startsWith("[") && raw.endsWith("]")) {
//       try {
//         const parsed = JSON.parse(raw);
//         if (Array.isArray(parsed)) {
//           return parsed.map((k) => String(k).trim()).filter(Boolean);
//         }
//       } catch (e) {}
//     }
//     return raw
//       .split(",")
//       .map((keyword) => keyword.trim())
//       .filter(Boolean);
//   }, [form.autoKeywords]);

//   const handleLogoFile = (file) => {
//     if (!file) return;
//     if (!file.type.startsWith("image/")) {
//       toast.error("Only image files are allowed");
//       return;
//     }
//     if (file.size > 40 * 1024) {
//       toast.error("Maximum image size is 40 KB");
//       return;
//     }
//     const reader = new FileReader();
//     reader.onload = () => {
//       const base64 = reader.result;
//       setLogoPreview(base64);
//       setForm({ logoUrl: base64 });
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleCancelLogo = () => {
//     setLogoPreview(null);
//     setForm({ logoUrl: initialLogo });
//   };

//   const handleAddKeyword = (e) => {
//     if (e) e.preventDefault();
//     const clean = newKeyword.trim();
//     if (!clean) return;

//     const keywordsToAdd = clean.split(",").map(k => k.trim()).filter(Boolean);
//     let current = [...seoKeywords];
//     let addedCount = 0;

//     for (const keyword of keywordsToAdd) {
//       if (current.length >= 10) {
//         toast.error("Maximum limit of 10 keywords reached");
//         break;
//       }
//       if (current.includes(keyword)) {
//         toast.error(`"${keyword}" is already in active list`);
//         continue;
//       }
//       current.push(keyword);
//       addedCount++;
//     }

//     if (addedCount > 0) {
//       setForm({ autoKeywords: current.join(", ") });
//       setNewKeyword("");
//       toast.success(addedCount === 1 ? "Keyword added" : `${addedCount} keywords added`);
//     }
//   };

//   const handleDeleteKeyword = (keywordToDelete) => {
//     const updated = seoKeywords.filter(k => k !== keywordToDelete);
//     setForm({ autoKeywords: updated.join(", ") });
//     toast.success("Keyword removed");
//   };

//   const handleSaveKeyword = (keywordToSave, keywordIndex) => {
//     const updated = [...seoKeywords];
//     updated[keywordIndex] = keywordToSave;
//     setForm({ autoKeywords: updated.join(", ") });
//     toast.success("Keyword updated");
//   };

//   const activeSubcategories = useMemo(() => {
//     if (!form.categoryId) return [];
//     return dbSubcategories.filter((sub) => String(sub.categoryId) === String(form.categoryId));
//   }, [form.categoryId, dbSubcategories]);

//   const completion = useMemo(() => {
//     const required = [form.businessName, form.shippingAddress, form.googleReviewUrl, form.city, form.businessType, form.brandColor, form.openTime, form.closeTime];
//     return required.filter(Boolean).length;
//   }, [form]);

//   useEffect(() => {
//     async function fetchTaxonomy() {
//       try {
//         const res = await fetch("/api/categories");
//         if (res.ok) {
//           const data = await res.json();
//           if (data.categories) setDbCategories(data.categories);
//           if (data.subcategories) setDbSubcategories(data.subcategories);
//         }
//       } catch (err) {
//         console.error("Failed to load categories:", err);
//       }
//     }
//     fetchTaxonomy();
//   }, []);

//   useEffect(() => {
//     async function loadSettings() {
//       try {
//         const [bizRes, locRes] = await Promise.all([
//           fetch("/api/business/me", { cache: "no-store" }).catch(() => null),
//           fetch("/api/locations", { cache: "no-store" }).catch(() => null)
//         ]);

//         if (bizRes && bizRes.ok) {
//           const data = await bizRes.json();
//           setInitialLogo(data.logoUrl || "");
//           setFormState((prev) => ({
//             ...prev,
//             slug: data.slug || "",
//             marketingCode: data.marketingCode || "",
//             brandColor: data.brandColor || "#3956BC",
//             businessName: data.businessName || data.name || "",
//             ownerName: data.ownerName || data.managerName || "",
//             categoryId: data.categoryId || null,
//             subcategoryIds: Array.isArray(data.subcategoryIds) ? data.subcategoryIds : [],
//             businessType: data.businessType || "Service Based",
//             description: data.description || "",
//             logoUrl: data.logoUrl || "",
//             businessPhone: data.businessPhone || "",
//             emailAddress: data.emailAddress || "",
//             instagramUrl: data.instagramUrl || "",
//             facebookUrl: data.facebookUrl || "",
//             websiteUrl: data.websiteUrl || "",
//             shippingAddress: data.shippingAddress || "",
//             city: data.city || "",
//             state: data.state || "",
//             shippingPincode: data.shippingPincode || "",
//             googleMapsUrl: data.googleMapsUrl || "",
//             googleReviewUrl: data.googleReviewUrl || "",
//             autoKeywords: data.autoKeywords || "",
//             aiKeywordSuggestions: data.aiKeywordSuggestions || "",
//             openTime: data.openTime || "10:00",
//             closeTime: data.closeTime || "21:00"
//           }));
//           setPlan(data.plan || "Smart");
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

//     try {
//       const res = await fetch("/api/business/update", {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           slug: form.slug,
//           brandColor: form.brandColor,
//           businessName: form.businessName,
//           ownerName: form.ownerName,
//           categoryId: form.categoryId ? Number(form.categoryId) : null,
//           subcategoryIds: (form.subcategoryIds || []).map(Number),
//           businessType: form.businessType,
//           description: form.description,
//           logoUrl: form.logoUrl,
//           businessPhone: form.businessPhone,
//           emailAddress: form.emailAddress,
//           instagramUrl: form.instagramUrl,
//           facebookUrl: form.facebookUrl,
//           websiteUrl: form.websiteUrl,
//           shippingAddress: form.shippingAddress,
//           city: form.city,
//           state: form.state,
//           shippingPincode: form.shippingPincode,
//           googleMapsUrl: form.googleMapsUrl,
//           googleReviewUrl: form.googleReviewUrl,
//           autoKeywords: form.autoKeywords,
//           aiKeywordSuggestions: form.aiKeywordSuggestions,
//           openTime: form.openTime,
//           closeTime: form.closeTime,
//         })
//       });

//       const payload = await res.json().catch(() => ({}));
//       if (!res.ok) throw new Error(payload.error || "Protocol sync failed");

//       setFormState((prev) => ({
//         ...prev,
//         ...payload.business,
//       }));
//       setInitialLogo(payload.business?.logoUrl || "");
//       setLogoPreview(null);

//       setDirty(false);
//       toast.success("Protocol sync complete");
//       router.refresh();
//     } catch (err) {
//       toast.error(err.message || "Protocol sync failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Change Request Modal Handlers
//   const handleToggleField = (fieldId) => {
//     setSelectedFields((prev) => ({
//       ...prev,
//       [fieldId]: !prev[fieldId],
//     }));
//   };

//   const handleRequestedValueChange = (fieldId, val) => {
//     setRequestedValues((prev) => ({
//       ...prev,
//       [fieldId]: val,
//     }));
//   };

//   const resetModalState = () => {
//     setSelectedFields({});
//     setRequestedValues({});
//     setChangeReason("");
//     setIsModalOpen(false);
//   };

//   const handleSubmitChangeRequest = async (e) => {
//     e.preventDefault();

//     const activeSelectedIds = Object.keys(selectedFields).filter((id) => selectedFields[id]);

//     if (activeSelectedIds.length === 0) {
//       toast.error("Please select at least one field to change.");
//       return;
//     }

//     const requestedChanges = {};

//     for (const fieldId of activeSelectedIds) {
//       const fieldConfig = CHANGE_REQUEST_FIELDS.find((f) => f.id === fieldId);
//       const currentValue = (form[fieldConfig.formKey] || "").trim();
//       const requestedValue = (requestedValues[fieldId] || "").trim();

//       if (!requestedValue) {
//         toast.error(`Please enter a requested value for ${fieldConfig.label}.`);
//         return;
//       }

//       if (requestedValue === currentValue) {
//         toast.error(`Requested value for ${fieldConfig.label} must be different from current value.`);
//         return;
//       }

//       requestedChanges[fieldId] = requestedValue;
//     }

//     if (!changeReason.trim()) {
//       toast.error("Reason for change is required.");
//       return;
//     }

//     setSubmittingRequest(true);

//     try {
//       const res = await fetch("/api/business/request-change", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           requestedChanges,
//           reason: changeReason.trim(),
//         }),
//       });

//       const data = await res.json().catch(() => ({}));

//       if (res.status === 409) {
//         toast.error("You already have an open business information change request.");
//         return;
//       }

//       if (!res.ok) {
//         throw new Error(data.error || "Failed to submit change request");
//       }

//       toast.success("Your business information change request has been submitted successfully.");
//       resetModalState();
//     } catch (err) {
//       toast.error(err.message || "Failed to submit change request");
//     } finally {
//       setSubmittingRequest(false);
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
//       <div className="max-w-[1500px] mx-auto space-y-6 sm:space-y-8 pb-20">
//         <MobileHeader />

//         <header className="relative overflow-hidden bg-white border border-slate-200/70 rounded-[2rem] p-6 sm:p-8 shadow-sm">
//           <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full blur-[100px] opacity-20" style={{ backgroundColor: form.brandColor }} />
//           <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
//             <div className="space-y-2">
//               <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
//                 {form.businessName ? `${form.businessName} Settings` : "Business Settings"}
//               </h1>

//               {seoKeywords.length > 0 && (
//                 <div className="flex flex-wrap gap-1.5 pt-1">
//                   {seoKeywords.map((keyword, index) => (
//                     <span key={index} className="text-[10px] font-semibold bg-slate-50 text-slate-500 border border-slate-200/60 px-2.5 py-1 rounded-lg shadow-sm">
//                       {keyword}
//                     </span>
//                   ))}
//                 </div>
//               )}
//             </div>

//             <div className="flex flex-col sm:flex-row items-center gap-4 min-w-full md:min-w-0">
//               <div className="w-full sm:w-36">
//                 <Progress label="Setup completion" value={completion} max={8} color={form.brandColor} />
//               </div>
//               <button
//                 onClick={handleUpdate}
//                 disabled={loading || !dirty}
//                 className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-white transition-all active:scale-[0.98] shadow-md flex items-center justify-center gap-2 disabled:opacity-50 shrink-0"
//                 style={{ backgroundColor: form.brandColor }}
//               >
//                 {loading ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />} Save Changes
//               </button>
//             </div>
//           </div>
//         </header>

//         {/* Unified Settings Container */}
//         <div className="w-full rounded-[2rem] border border-slate-200/70 bg-white p-5 sm:p-6 lg:p-8 shadow-sm divide-y divide-slate-100/80">
          
//           {/* 01. Business Information */}
//           <SettingsSection
//             title="Business Information"
//             description="Registered business details protected for identity accuracy."
//             icon={<Building2 size={18} />}
//             badge="Locked"
//             className="pt-0"
//           >
//             <div className="space-y-5">
//               {/* Refined Info / Action Banner */}
//               <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
//                 <div className="space-y-1">
//                   <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
//                     <Lock size={13} className="text-slate-500" />
//                     <span>🔒 Locked Details</span>
//                   </div>
//                   <p className="text-[11px] font-medium text-slate-500 leading-relaxed max-w-2xl">
//                     Your registered business information is protected to maintain business identity and account accuracy. If any of these details need to be corrected or updated, you can submit a change request to our support team.
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => setIsModalOpen(true)}
//                   className="w-full md:w-auto shrink-0 px-4 py-2.5 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-100/60 text-slate-700 text-xs font-bold rounded-xl transition-all shadow-sm active:scale-[0.98] flex items-center justify-center gap-2"
//                 >
//                   Request Changes
//                 </button>
//               </div>

//               {/* Read-Only Form Fields */}
//               <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
//                 <InfoField
//                   label="Business Name"
//                   value={form.businessName}
//                   icon={<Building2 size={12} className="text-slate-400" />}
//                 />
//                 <InfoField
//                   label="Registered Address"
//                   value={form.shippingAddress}
//                   icon={<MapPin size={12} className="text-slate-400" />}
//                 />
//               </div>

//               <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
//                 <InfoField
//                   label="City"
//                   value={form.city}
//                 />
//                 <InfoField
//                   label="State"
//                   value={form.state}
//                 />
//                 <InfoField
//                   label="Pincode"
//                   value={form.shippingPincode}
//                 />
//               </div>
//             </div>
//           </SettingsSection>

//           {/* 02. Business Profile */}
//           <SettingsSection
//             title="Business Profile"
//             description="Manage your public business identity and customer-facing details."
//             icon={<Building2 size={18} />}
//             badge="Profile"
//           >
//             <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
//               <InputBox label="Owner Name" value={form.ownerName} onChange={(v) => setForm({ ownerName: v })} />
//               <SelectBox label="Business Type" value={form.businessType} onChange={(v) => setForm({ businessType: v })} options={BUSINESS_TYPES} />
//               <div className="sm:col-span-2">
//                 <InputBox label="Slug / Bio Link" value={form.slug} onChange={(v) => setForm({ slug: v.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} placeholder="my-business" />
//               </div>
//               <div className="sm:col-span-2">
//                 <InputBox textarea label="Short Business Description" value={form.description} onChange={(v) => setForm({ description: v })} placeholder="Describe what makes your business special" />
//               </div>
//             </div>
//           </SettingsSection>

//           {/* 03. Business Category */}
//           <SettingsSection
//             title="Business Category"
//             description="Organize how your business appears across the platform."
//             icon={<Store size={18} />}
//             badge="Category"
//           >
//             <div className="space-y-4">
//               <div className="space-y-2">
//                 <div className="flex items-center gap-2 ml-1">
//                   <Building2 size={14} className="text-slate-400" />
//                   <label className="text-[11px] font-bold text-slate-400 tracking-wide">Business Category</label>
//                 </div>
//                 <select
//                   value={form.categoryId || ""}
//                   onChange={(e) => setForm({ categoryId: e.target.value ? Number(e.target.value) : null, subcategoryIds: [] })}
//                   className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none focus:bg-white cursor-pointer"
//                 >
//                   <option value="">Select Category</option>
//                   {dbCategories.map((cat) => (
//                     <option key={cat.id} value={cat.id}>{cat.name}</option>
//                   ))}
//                 </select>
//               </div>
//               {form.categoryId && activeSubcategories.length > 0 && (
//                 <div className="space-y-3">
//                   <label className="text-[11px] font-bold text-slate-400 tracking-wide block ml-1">
//                     Subcategories ({form.subcategoryIds?.length || 0} selected)
//                   </label>
//                   <div className="flex flex-wrap gap-2">
//                     {activeSubcategories.map((sub) => {
//                       const isSelected = form.subcategoryIds?.includes(sub.id);
//                       return (
//                         <button
//                           key={sub.id}
//                           type="button"
//                           onClick={() => {
//                             const next = isSelected
//                               ? form.subcategoryIds.filter((id) => id !== sub.id)
//                               : [...(form.subcategoryIds || []), sub.id];
//                             setForm({ subcategoryIds: next });
//                           }}
//                           className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${isSelected
//                             ? "bg-slate-900 border-slate-900 text-white shadow-sm"
//                             : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
//                             }`}
//                         >
//                           {sub.name}
//                         </button>
//                       );
//                     })}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </SettingsSection>

//           {/* 04 & 05. Branding & Contact grid */}
//           <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 divide-y xl:divide-y-0 xl:divide-x divide-slate-100/80">
//             {/* 04. Logo & Brand Identity */}
//             <SettingsSection
//               title="Logo & Brand Identity"
//               description="Set your business logo and accent color used for client display."
//               icon={<Palette size={18} />}
//               badge="Brand"
//             >
//               <div className="space-y-5">
//                 <div className="p-5 rounded-2xl border border-slate-100 flex items-center justify-between bg-slate-50 relative group">
//                   <div className="flex items-center gap-4">
//                     <div className="w-12 h-12 rounded-xl shadow-inner border-2 border-white transition-transform group-hover:scale-110 cursor-pointer" style={{ backgroundColor: form.brandColor }} />
//                     <div className="flex flex-col">
//                       <span className="text-xs font-semibold text-slate-700">Accent Color</span>
//                       <span className="text-[10px] font-mono text-slate-400">{form.brandColor?.toUpperCase()}</span>
//                     </div>
//                   </div>
//                   <input type="color" value={form.brandColor} onChange={(e) => setForm({ brandColor: e.target.value })} className="w-10 h-10 cursor-pointer absolute right-5 opacity-0" />
//                   <MousePointer2 size={14} className="text-slate-300" />
//                 </div>

//                 <div className="space-y-4">
//                   <div className="space-y-2">
//                     <div className="flex items-center gap-2 ml-1">
//                       <Palette size={14} className="text-slate-400" />
//                       <label className="text-[11px] font-bold text-slate-400 tracking-wide uppercase">BUSINESS LOGO *</label>
//                     </div>
                    
//                     <div 
//                       className="relative flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 hover:bg-slate-100/50 hover:border-slate-300 transition-all cursor-pointer group"
//                       onDragOver={(e) => e.preventDefault()}
//                       onDrop={(e) => {
//                         e.preventDefault();
//                         const file = e.dataTransfer?.files?.[0];
//                         if (file) handleLogoFile(file);
//                       }}
//                     >
//                       <input
//                         type="file"
//                         accept="image/*"
//                         className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
//                         onChange={(e) => {
//                           const file = e.target.files?.[0];
//                           if (file) handleLogoFile(file);
//                         }}
//                       />
                      
//                       <WandSparkles className="text-slate-300 group-hover:text-slate-400 mb-2 transition-colors" size={24} />
//                       <p className="text-[12px] font-bold text-slate-700">Drop image file here</p>
//                       <p className="text-[10px] font-medium text-slate-400">or click to browse file system</p>
//                     </div>
//                     <p className="text-[10px] text-slate-400 font-medium ml-1">
//                       PNG, JPG, JPEG or WEBP · Maximum 40 KB
//                     </p>
//                   </div>

//                   {(form.logoUrl || logoPreview) && (
//                     <div className="flex items-center gap-4 p-4 bg-slate-50 border border-slate-200/50 rounded-2xl mt-3 justify-center sm:justify-start">
//                       {logoPreview ? (
//                         <div className="flex items-center gap-3">
//                           <div className="flex flex-col items-center gap-1">
//                             <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Current</span>
//                             <div className="w-16 h-16 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
//                               {initialLogo ? (
//                                 <img src={initialLogo} alt="Current" className="w-full h-full object-contain" />
//                               ) : (
//                                 <Building2 className="text-slate-300" size={24} />
//                               )}
//                             </div>
//                           </div>
//                           <div className="text-slate-300 font-bold text-lg px-1">→</div>
//                           <div className="flex flex-col items-center gap-1">
//                             <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">New</span>
//                             <div className="w-16 h-16 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner ring-2 ring-slate-900 ring-offset-1">
//                               <img src={logoPreview} alt="New Preview" className="w-full h-full object-contain" />
//                             </div>
//                           </div>
//                         </div>
//                       ) : (
//                         <div className="flex flex-col items-center sm:items-start gap-1">
//                           <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Current Logo</span>
//                           <div className="w-16 h-16 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
//                             <img src={form.logoUrl} alt="Logo" className="w-full h-full object-contain" />
//                           </div>
//                         </div>
//                       )}
//                       {logoPreview && (
//                         <button
//                           type="button"
//                           onClick={handleCancelLogo}
//                           className="ml-auto px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-[11px] font-bold text-slate-500 rounded-xl transition-all shadow-sm"
//                         >
//                           Cancel
//                         </button>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </SettingsSection>

//             {/* 05. Contact & Online Presence */}
//             <SettingsSection
//               title="Contact & Online Presence"
//               description="Provide website, social handles, email, and phone contact details."
//               icon={<Phone size={18} />}
//               badge="Contact"
//               className="pt-6 xl:pt-8 xl:pl-10 pb-6 xl:pb-8"
//             >
//               <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
//                 <InputBox label="Business Phone" icon={<Phone size={14} />} value={form.businessPhone} onChange={(v) => setForm({ businessPhone: v })} />
//                 <InputBox label="Email Address" icon={<Mail size={14} />} value={form.emailAddress} onChange={(v) => setForm({ emailAddress: v })} />
//                 <InputBox label="Website URL" icon={<Globe size={14} />} value={form.websiteUrl} onChange={(v) => setForm({ websiteUrl: v })} />
//                 <InputBox label="Instagram Link" icon={<InstagramIcon size={14} />} value={form.instagramUrl} onChange={(v) => setForm({ instagramUrl: v })} />
//                 <div className="sm:col-span-2">
//                   <InputBox label="Facebook Link" icon={<FacebookIcon size={14} />} value={form.facebookUrl} onChange={(v) => setForm({ facebookUrl: v })} />
//                 </div>
//               </div>
//             </SettingsSection>
//           </div>

//           <div className="border-t border-slate-100/80" />

//           {/* 06 & 07. Hours & Keywords Grid */}
//           <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 divide-y xl:divide-y-0 xl:divide-x divide-slate-100/80">
//             {/* 06. Business Hours */}
//             <SettingsSection
//               title="Business Hours"
//               description="Specify the opening and closing hours for your business locations."
//               icon={<Clock size={18} />}
//               badge="Hours"
//               className="xl:pr-5"
//             >
//               <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
//                 <InputBox label="Open Time" type="time" value={form.openTime} onChange={(v) => setForm({ openTime: v })} />
//                 <InputBox label="Close Time" type="time" value={form.closeTime} onChange={(v) => setForm({ closeTime: v })} />
//               </div>
//             </SettingsSection>

//             {/* 07. AI & Review Keywords */}
//             <SettingsSection
//               title="AI & Review Keywords"
//               description="Controls keyword matching and automatic reply structures."
//               icon={<Zap size={18} />}
//               badge={
//                 <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold ${
//                   seoKeywords.length === 10
//                     ? "bg-rose-50 text-rose-600 border-rose-100"
//                     : "bg-amber-50 text-amber-700 border-amber-100"
//                 }`}>
//                   <span className={`w-1.5 h-1.5 rounded-full ${
//                     seoKeywords.length === 10 ? "bg-rose-500 animate-pulse" : "bg-amber-500"
//                   }`} />
//                   <span>
//                     {seoKeywords.length} / 10
//                   </span>
//                 </div>
//               }
//               className="pt-6 xl:pt-8 xl:pl-10 pb-0"
//             >
//               <div className="space-y-6">
//                 <div className="space-y-3">
//                   <div className="flex gap-2">
//                     <div className="relative flex-1">
//                       <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500/80"><KeyRound size={14} /></span>
//                       <input
//                         type="text"
//                         placeholder="Add another local keyword..."
//                         value={newKeyword}
//                         onChange={(e) => setNewKeyword(e.target.value)}
//                         onKeyDown={(e) => {
//                           if (e.key === "Enter") handleAddKeyword(e);
//                         }}
//                         className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-medium outline-none focus:bg-white focus:border-slate-400 hover:border-slate-300 transition-all"
//                       />
//                     </div>
//                     <button
//                       type="button"
//                       onClick={handleAddKeyword}
//                       className="px-5 bg-slate-900 hover:bg-slate-800 text-white rounded-[18px] text-xs font-bold transition-all shadow-sm active:scale-[0.98]"
//                     >
//                       + Add
//                     </button>
//                   </div>
                  
//                   <p className="text-[11px] text-slate-400 font-medium ml-1">
//                     Use a combination of your business type and location, such as:{" "}
//                     <span className="font-semibold text-slate-500">
//                       Best {form.businessName ? form.businessName.replace(/\s+Settings$/i, "") : "Steel Dealer"} in {form.city || "Kolhapur"}
//                     </span>
//                   </p>
//                 </div>

//                 <div className="space-y-4">
//                   <div className="flex items-center justify-between border-b border-slate-100 pb-2">
//                     <span className="text-[11px] font-bold text-slate-400 tracking-wider">YOUR ACTIVE KEYWORDS</span>
//                     <span className="text-[11px] font-bold text-slate-400">{seoKeywords.length} of 10</span>
//                   </div>

//                   {seoKeywords.length === 0 ? (
//                     <p className="text-xs text-slate-400 font-medium text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
//                       No active keywords. Add some search phrases above to boost your local SEO.
//                     </p>
//                   ) : (
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                       {seoKeywords.map((keyword, index) => (
//                         <KeywordRow
//                           key={keyword + index}
//                           keyword={keyword}
//                           onSave={(newVal) => handleSaveKeyword(newVal, index)}
//                           onDelete={() => handleDeleteKeyword(keyword)}
//                         />
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-2xl space-y-1.5">
//                   <h4 className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
//                     <Bot size={14} className="text-[#3956BC]" /> System Automation
//                   </h4>
//                   <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
//                     Advanced automation modes, reminder schedules, and dry-spell routing details are managed globally by the system to maintain review network stability.
//                   </p>
//                 </div>
//               </div>
//             </SettingsSection>
//           </div>
//         </div>

//         {/* Sticky save bar */}
//         <div className="sticky bottom-0 z-40 bg-[#f8fafc] py-4 border-t border-slate-200/80 -mx-4 px-4 sm:-mx-6 sm:px-6 md:-mx-10 md:px-10">
//           <div className="max-w-[1500px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
//             <div className="flex items-center gap-3">
//               {dirty ? (
//                 <div className="flex items-center gap-2">
//                   <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
//                   <div className="flex flex-col text-left">
//                     <span className="text-xs font-semibold text-slate-700">Unsaved changes</span>
//                     <span className="text-[10px] text-slate-400 font-medium">Changes will be applied to your business profile.</span>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="flex items-center gap-2 text-emerald-600">
//                   <CheckCircle2 size={16} />
//                   <div className="flex flex-col text-left">
//                     <span className="text-xs font-semibold text-slate-700">All changes saved</span>
//                     <span className="text-[10px] text-emerald-500 font-medium">Settings are synchronised with server.</span>
//                   </div>
//                 </div>
//               )}
//             </div>
            
//             <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
//               <div className="w-28 sm:w-36">
//                 <Progress label="Setup completion" value={completion} max={8} color={form.brandColor} />
//               </div>
//               <button
//                 onClick={handleUpdate}
//                 disabled={loading || !dirty}
//                 className="px-6 py-2.5 rounded-xl text-xs font-semibold text-white transition-all active:scale-[0.98] shadow-md flex items-center justify-center gap-2 disabled:opacity-50 shrink-0"
//                 style={{ backgroundColor: form.brandColor }}
//               >
//                 {loading ? <Loader2 className="animate-spin" size={14} /> : <Save size={14} />} Save Changes
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* REQUEST CHANGES MODAL */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
//           <div className="bg-white border border-slate-200/80 rounded-[2rem] max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto my-8">
//             {/* Modal Header */}
//             <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
//               <div>
//                 <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
//                   Request Business Information Change
//                 </h3>
//                 <p className="text-xs text-slate-400 font-medium mt-1 leading-relaxed">
//                   Select the details you want to update. Your request will be reviewed by our General Support team.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 onClick={resetModalState}
//                 className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
//               >
//                 <X size={18} />
//               </button>
//             </div>

//             {/* Modal Form */}
//             <form onSubmit={handleSubmitChangeRequest} className="space-y-6">
//               <div className="space-y-4">
//                 {CHANGE_REQUEST_FIELDS.map((field) => {
//                   const isSelected = !!selectedFields[field.id];
//                   const currentValue = form[field.formKey] || "—";

//                   return (
//                     <div
//                       key={field.id}
//                       className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-3 transition-all"
//                     >
//                       <label className="flex items-center gap-3 cursor-pointer select-none">
//                         <input
//                           type="checkbox"
//                           checked={isSelected}
//                           onChange={() => handleToggleField(field.id)}
//                           className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 transition cursor-pointer"
//                         />
//                         <span className="text-xs font-bold text-slate-800">{field.label}</span>
//                       </label>

//                       {/* Expand requested value input when checked */}
//                       {isSelected && (
//                         <div className="space-y-3 pt-1 border-t border-slate-200/60 animate-fadeIn">
//                           <div>
//                             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
//                               Current Value
//                             </span>
//                             <div className="px-4 py-3 bg-slate-100 border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-500 select-all truncate">
//                               {currentValue}
//                             </div>
//                           </div>

//                           <div>
//                             <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
//                               Requested Value *
//                             </span>
//                             <input
//                               type="text"
//                               placeholder={field.placeholder}
//                               value={requestedValues[field.id] || ""}
//                               onChange={(e) => handleRequestedValueChange(field.id, e.target.value)}
//                               className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-slate-400 transition-all"
//                             />
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>

//               {/* Reason For Change */}
//               <div className="space-y-1.5">
//                 <label className="text-xs font-bold text-slate-800 block ml-1">
//                   Reason for Change <span className="text-rose-500">*</span>
//                 </label>
//                 <textarea
//                   required
//                   rows={3}
//                   placeholder="Explain why you need these details updated..."
//                   value={changeReason}
//                   onChange={(e) => setChangeReason(e.target.value)}
//                   className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium outline-none resize-none focus:bg-white focus:border-slate-400 transition-all"
//                 />
//               </div>

//               {/* Modal Actions */}
//               <div className="flex items-center justify-end gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={resetModalState}
//                   disabled={submittingRequest}
//                   className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-all disabled:opacity-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   disabled={submittingRequest}
//                   className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
//                 >
//                   {submittingRequest ? (
//                     <>
//                       <Loader2 className="animate-spin" size={14} /> Submitting...
//                     </>
//                   ) : (
//                     "Submit Change Request"
//                   )}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import {
  Save,
  Loader2,
  Building2,
  MapPin,
  Trash2,
  Store,
  Mail,
  Phone,
  Palette,
  Clock,
  Lock,
  ChevronLeft,
  CheckCircle2,
  Globe,
  Settings,
  KeyRound,
  Bot,
  WandSparkles,
  MousePointer2,
  X,
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

/* =========================================================
   CONSTANTS
========================================================= */

const BUSINESS_TYPES = [
  "Service Based",
  "Product Based",
  "Both",
];

const MAX_ORIGINAL_LOGO_SIZE = 10 * 1024 * 1024;
const MAX_FINAL_LOGO_SIZE = 50 * 1024;
const MAX_LOGO_DIMENSION = 500;

const CHANGE_REQUEST_FIELDS = [
  {
    id: "businessName",
    label: "Business Name",
    formKey: "businessName",
    placeholder: "Enter new business name",
  },
  {
    id: "shippingAddress",
    label: "Registered Address",
    formKey: "shippingAddress",
    placeholder: "Enter new registered address",
  },
  {
    id: "city",
    label: "City",
    formKey: "city",
    placeholder: "Enter new city",
  },
  {
    id: "state",
    label: "State",
    formKey: "state",
    placeholder: "Enter new state",
  },
  {
    id: "shippingPincode",
    label: "Pincode",
    formKey: "shippingPincode",
    placeholder: "Enter new pincode",
  },
];

/* =========================================================
   ICONS
========================================================= */

function InstagramIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
      />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line
        x1="17.5"
        y1="6.5"
        x2="17.51"
        y2="6.5"
      />
    </svg>
  );
}

function FacebookIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

/* =========================================================
   UI COMPONENTS
========================================================= */

function SettingsSection({
  title,
  description,
  icon,
  badge,
  children,
  className = "",
}) {
  return (
    <section
      className={`py-6 sm:py-7 lg:py-8 ${className}`}
    >
      <div className="flex items-start justify-between gap-3 mb-5">
        <div className="flex items-start gap-3 min-w-0">
          <span className="p-2.5 bg-slate-50 rounded-xl text-slate-400 border border-slate-200/50 shrink-0">
            {icon}
          </span>

          <div className="min-w-0">
            <h2 className="text-base font-semibold text-slate-900 tracking-tight leading-tight">
              {title}
            </h2>

            {description ? (
              <p className="text-[11px] text-slate-400 font-normal mt-1.5 leading-relaxed">
                {description}
              </p>
            ) : null}
          </div>
        </div>

        {badge ? (
          <div className="text-[9px] sm:text-[10px] font-semibold bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full text-slate-500 shrink-0">
            {badge}
          </div>
        ) : null}
      </div>

      {children}
    </section>
  );
}

function InputBox({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  disabled = false,
  icon,
  textarea = false,
  required = false,
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 ml-1">
        {icon}

        <label className="text-[11px] font-semibold text-slate-400 tracking-wide">
          {label}

          {required ? (
            <span className="text-rose-500 ml-1">
              *
            </span>
          ) : null}
        </label>
      </div>

      {textarea ? (
        <textarea
          disabled={disabled}
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(e) =>
            onChange(e.target.value)
          }
          rows={3}
          className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-normal outline-none resize-none transition-all ${
            disabled
              ? "opacity-50 cursor-not-allowed bg-slate-100"
              : "focus:bg-white focus:border-slate-400 hover:border-slate-300"
          }`}
        />
      ) : (
        <input
          disabled={disabled}
          type={type}
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(e) =>
            onChange(e.target.value)
          }
          className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-normal outline-none transition-all ${
            disabled
              ? "opacity-50 cursor-not-allowed bg-slate-100"
              : "focus:bg-white focus:border-slate-400 hover:border-slate-300"
          }`}
        />
      )}
    </div>
  );
}

function SelectBox({
  label,
  value,
  onChange,
  options,
  icon,
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 ml-1">
        {icon}

        <label className="text-[11px] font-semibold text-slate-400 tracking-wide">
          {label}
        </label>
      </div>

      <select
        value={value ?? ""}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-normal outline-none focus:bg-white cursor-pointer"
      >
        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function MobileHeader() {
  return (
    <div className="md:hidden sticky top-0 z-40 -mx-3 sm:-mx-6 mb-4 px-3 sm:px-6 py-3 bg-[#f8fafc]/90 backdrop-blur-xl border-b border-slate-200/60">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard"
          className="p-2 bg-white border border-slate-200 rounded-xl text-slate-500 shrink-0"
        >
          <ChevronLeft size={18} />
        </Link>

        <div className="min-w-0">
          <h1 className="text-base font-semibold text-slate-900">
            Settings
          </h1>

          <p className="text-[10px] font-normal text-slate-400">
            Business setup
          </p>
        </div>
      </div>
    </div>
  );
}

function Progress({
  label,
  value,
  max,
  color,
}) {
  const percentage = Math.min(
    100,
    Math.round(
      (Number(value) /
        Math.max(Number(max), 1)) *
        100
    )
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] font-semibold text-slate-500">
          {label}
        </span>

        <span className="text-[10px] font-semibold text-slate-400">
          {percentage}%
        </span>
      </div>

      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${percentage}%`,
            backgroundColor:
              color || "#3956BC",
          }}
        />
      </div>
    </div>
  );
}

function KeywordRow({
  keyword,
  onSave,
  onDelete,
}) {
  const [isEditing, setIsEditing] =
    useState(false);

  const [editValue, setEditValue] =
    useState(keyword);

  useEffect(() => {
    setEditValue(keyword);
  }, [keyword]);

  const save = () => {
    const cleaned =
      editValue.trim();

    if (!cleaned) {
      onDelete();
      return;
    }

    onSave(cleaned);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100/50 hover:border-slate-300 transition-all group">
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <KeyRound
          size={13}
          className="text-slate-400 shrink-0"
        />

        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) =>
              setEditValue(
                e.target.value
              )
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                save();
              }

              if (e.key === "Escape") {
                setEditValue(keyword);
                setIsEditing(false);
              }
            }}
            className="flex-1 bg-white border border-slate-300 rounded px-2 py-0.5 text-xs font-semibold outline-none focus:border-slate-400"
            autoFocus
          />
        ) : (
          <span className="text-xs font-semibold text-slate-700 truncate">
            {keyword}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5 shrink-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity ml-2">
        {isEditing ? (
          <button
            type="button"
            onClick={save}
            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-md transition-colors"
            title="Save keyword"
          >
            <Save size={13} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              setIsEditing(true)
            }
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

function InfoField({
  label,
  value,
  icon,
}) {
  return (
    <div className="flex flex-col gap-1.5 p-4 bg-slate-50/70 border border-slate-200/60 rounded-[18px] text-left">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 tracking-wider">
        {icon || (
          <Lock
            size={12}
            className="text-slate-300"
          />
        )}

        <span>{label}</span>
      </div>

      <div className="text-[13px] font-semibold text-slate-700 break-words select-all px-0.5">
        {value || "—"}
      </div>
    </div>
  );
}

/* =========================================================
   HELPERS
========================================================= */

function normalizeBusinessLogoUrl(url) {
  if (!url) return "";

  const value = String(url).trim();

  if (!value || value.startsWith("data:image/")) {
    return "";
  }

  try {
    const parsed = new URL(value);
    const pathname = parsed.pathname;

    /*
     * Correct R2 business-logo path:
     * /brandsync-posts/businessLogo/business-39.webp
     */
    if (
      pathname.includes(
        "/brandsync-posts/businessLogo/"
      )
    ) {
      return parsed.toString();
    }

    /*
     * Older/saved URL may contain only:
     * /businessLogo/business-39.webp
     *
     * Add the required R2 object prefix for display.
     */
    if (
      pathname.includes("/businessLogo/")
    ) {
      const logoPath =
        pathname.substring(
          pathname.indexOf(
            "/businessLogo/"
          )
        );

      parsed.pathname =
        `/brandsync-posts${logoPath}`;

      return parsed.toString();
    }

    return parsed.toString();
  } catch {
    return value;
  }
}

function appendCacheVersion(url, version) {
  if (!url) return "";

  const value = String(url).trim();

  if (!value) return "";

  try {
    const parsed = new URL(value);

    // API already returned a cache-busted URL.
    if (parsed.searchParams.has("v")) {
      return parsed.toString();
    }

    parsed.searchParams.set(
      "v",
      String(version)
    );

    return parsed.toString();
  } catch {
    const separator = value.includes("?")
      ? "&"
      : "?";

    return `${value}${separator}v=${version}`;
  }
}

function normalizeKeywordArray(
  value
) {
  if (!value) {
    return [];
  }

  const raw = String(value).trim();

  if (
    raw.startsWith("[") &&
    raw.endsWith("]")
  ) {
    try {
      const parsed =
        JSON.parse(raw);

      if (Array.isArray(parsed)) {
        return parsed
          .map((item) =>
            String(item).trim()
          )
          .filter(Boolean);
      }
    } catch {
      // Fall through to comma-separated parsing.
    }
  }

  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function formsAreDifferent(
  a,
  b
) {
  const keys = [
    "slug",
    "marketingCode",
    "brandColor",
    "businessName",
    "ownerName",
    "categoryId",
    "businessType",
    "description",
    "businessPhone",
    "emailAddress",
    "instagramUrl",
    "facebookUrl",
    "websiteUrl",
    "shippingAddress",
    "city",
    "state",
    "shippingPincode",
    "googleMapsUrl",
    "googleReviewUrl",
    "autoKeywords",
    "aiKeywordSuggestions",
    "openTime",
    "closeTime",
  ];

  for (const key of keys) {
    if (
      String(a?.[key] ?? "") !==
      String(b?.[key] ?? "")
    ) {
      return true;
    }
  }

  const firstIds = Array.isArray(
    a?.subcategoryIds
  )
    ? [...a.subcategoryIds]
        .map(Number)
        .sort((x, y) => x - y)
    : [];

  const secondIds = Array.isArray(
    b?.subcategoryIds
  )
    ? [...b.subcategoryIds]
        .map(Number)
        .sort((x, y) => x - y)
    : [];

  return (
    JSON.stringify(firstIds) !==
    JSON.stringify(secondIds)
  );
}

/* =========================================================
   PAGE
========================================================= */
function withLogoVersion(url, version) {
  if (!url) return "";

  const separator = url.includes("?")
    ? "&"
    : "?";

  return `${url}${separator}v=${version}`;
}
export default function SettingsPage() {
  const [loading, setLoading] =
    useState(false);

  const [fetching, setFetching] =
    useState(true);

  const [dirty, setDirty] =
    useState(false);

  const [dbCategories, setDbCategories] =
    useState([]);

  const [
    dbSubcategories,
    setDbSubcategories,
  ] = useState([]);

  const [initialLogo, setInitialLogo] =
    useState("");

  const [logoPreview, setLogoPreview] =
    useState(null);
    const [logoVersion, setLogoVersion] =
  useState(() => Date.now());

  const [pendingLogoData, setPendingLogoData] =
    useState(null);

  

  const [
    logoCompressing,
    setLogoCompressing,
  ] = useState(false);

  const [newKeyword, setNewKeyword] =
    useState("");

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [selectedFields, setSelectedFields] =
    useState({});

  const [requestedValues, setRequestedValues] =
    useState({});

  const [changeReason, setChangeReason] =
    useState("");

  const [
    submittingRequest,
    setSubmittingRequest,
  ] = useState(false);

  const [form, setFormState] =
    useState({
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
      closeTime: "21:00",
    });

  const saveTimerRef = useRef(null);
  const savingRef = useRef(false);
  const changeSequenceRef =
    useRef(0);

  const savedFormRef =
    useRef(form);

  /* =======================================================
     SAFE FORM UPDATE
  ======================================================= */

  const setForm = useCallback(
    (patch) => {
      setFormState((previous) => ({
        ...previous,
        ...patch,
      }));

      changeSequenceRef.current += 1;
      setDirty(true);
    },
    []
  );

  /* =======================================================
     KEYWORDS
  ======================================================= */

  const seoKeywords = useMemo(
    () =>
      normalizeKeywordArray(
        form.autoKeywords
      ),
    [form.autoKeywords]
  );

  /* =======================================================
     SUBCATEGORIES
  ======================================================= */

  const activeSubcategories =
    useMemo(() => {
      if (!form.categoryId) {
        return [];
      }

      return dbSubcategories.filter(
        (sub) =>
          String(sub.categoryId) ===
          String(form.categoryId)
      );
    }, [
      form.categoryId,
      dbSubcategories,
    ]);

  /* =======================================================
     COMPLETION
  ======================================================= */

  const completion = useMemo(() => {
    const requiredValues = [
      form.businessName,
      form.shippingAddress,
      form.googleReviewUrl,
      form.city,
      form.businessType,
      form.brandColor,
      form.openTime,
      form.closeTime,
    ];

    return requiredValues.filter(
      (value) =>
        Boolean(
          String(value ?? "").trim()
        )
    ).length;
  }, [form]);

  /* =======================================================
     LOAD TAXONOMY
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    async function loadTaxonomy() {
      try {
        const response =
          await fetch(
            "/api/categories",
            {
              cache: "no-store",
            }
          );

        if (!response.ok) {
          throw new Error(
            "Failed to load categories."
          );
        }

        const data =
          await response.json();

        if (cancelled) {
          return;
        }

        setDbCategories(
          Array.isArray(
            data?.categories
          )
            ? data.categories
            : []
        );

        setDbSubcategories(
          Array.isArray(
            data?.subcategories
          )
            ? data.subcategories
            : []
        );
      } catch (error) {
        console.error(
          "Failed to load categories:",
          error
        );
      }
    }

    loadTaxonomy();

    return () => {
      cancelled = true;
    };
  }, []);

  /* =======================================================
     LOAD BUSINESS SETTINGS
  ======================================================= */

  useEffect(() => {
    let cancelled = false;

    async function loadSettings() {
      try {
        const [
          businessResponse,
        ] = await Promise.all([
          fetch(
            "/api/business/me",
            {
              cache: "no-store",
            }
          ),
        ]);

        if (!businessResponse.ok) {
          throw new Error(
            "Failed to load business settings."
          );
        }

        const data =
          await businessResponse.json();

        if (cancelled) {
          return;
        }

        const currentLogo =
          String(
            data?.logoUrl || ""
          ).trim();

        const loadedForm = {
          slug:
            data?.slug || "",
          marketingCode:
            data?.marketingCode || "",
          brandColor:
            data?.brandColor ||
            "#3956BC",
          businessName:
            data?.businessName ||
            data?.name ||
            "",
          ownerName:
            data?.ownerName ||
            data?.managerName ||
            "",
          categoryId:
            data?.categoryId ??
            null,
          subcategoryIds:
            Array.isArray(
              data?.subcategoryIds
            )
              ? data.subcategoryIds.map(
                  Number
                )
              : [],
          businessType:
            data?.businessType ||
            "Service Based",
          description:
            data?.description || "",
          logoUrl: currentLogo,
          businessPhone:
            data?.businessPhone || "",
          emailAddress:
            data?.emailAddress || "",
          instagramUrl:
            data?.instagramUrl || "",
          facebookUrl:
            data?.facebookUrl || "",
          websiteUrl:
            data?.websiteUrl || "",
          shippingAddress:
            data?.shippingAddress || "",
          city: data?.city || "",
          state: data?.state || "",
          shippingPincode:
            data?.shippingPincode || "",
          googleMapsUrl:
            data?.googleMapsUrl || "",
          googleReviewUrl:
            data?.googleReviewUrl || "",
          autoKeywords:
            data?.autoKeywords || "",
          aiKeywordSuggestions:
            data?.aiKeywordSuggestions ||
            "",
          openTime:
            data?.openTime || "10:00",
          closeTime:
            data?.closeTime || "21:00",
        };

        setFormState(loadedForm);
        savedFormRef.current =
          loadedForm;

        setInitialLogo(currentLogo);
        setLogoPreview(null);
        setPendingLogoData(null);
        setLogoVersion(Date.now());
        setDirty(false);
      } catch (error) {
        console.error(
          "Load settings error:",
          error
        );

        toast.error(
          error?.message ||
            "Unable to load settings."
        );
      } finally {
        if (!cancelled) {
          setFetching(false);
        }
      }
    }

    loadSettings();

    return () => {
      cancelled = true;
    };
  }, []);

  /* =======================================================
     IMAGE -> WEBP <= 50 KB
  ======================================================= */

  const compressImageTo50KB =
    useCallback((file) => {
      return new Promise(
        (resolve, reject) => {
          if (
            !file ||
            !(file instanceof File)
          ) {
            reject(
              new Error(
                "Invalid image file."
              )
            );
            return;
          }

          const reader =
            new FileReader();

          reader.onerror = () => {
            reject(
              new Error(
                "Unable to read image file."
              )
            );
          };

          reader.onload = () => {
            const source =
              reader.result;

            if (
              typeof source !==
              "string"
            ) {
              reject(
                new Error(
                  "Invalid image data."
                )
              );
              return;
            }

            const image =
              new Image();

            image.onerror = () => {
              reject(
                new Error(
                  "Invalid or unsupported image."
                )
              );
            };

            image.onload = async () => {
              try {
                if (
                  !image.width ||
                  !image.height
                ) {
                  throw new Error(
                    "Unable to determine image dimensions."
                  );
                }

                let baseWidth =
                  image.width;

                let baseHeight =
                  image.height;

                if (
                  baseWidth >
                    MAX_LOGO_DIMENSION ||
                  baseHeight >
                    MAX_LOGO_DIMENSION
                ) {
                  const scale =
                    Math.min(
                      MAX_LOGO_DIMENSION /
                        baseWidth,
                      MAX_LOGO_DIMENSION /
                        baseHeight
                    );

                  baseWidth =
                    Math.max(
                      1,
                      Math.round(
                        baseWidth *
                          scale
                      )
                    );

                  baseHeight =
                    Math.max(
                      1,
                      Math.round(
                        baseHeight *
                          scale
                      )
                    );
                }

                const sizes = [
                  [baseWidth, baseHeight],
                  [450, 450],
                  [400, 400],
                  [350, 350],
                  [300, 300],
                  [250, 250],
                  [220, 220],
                  [200, 200],
                  [180, 180],
                  [160, 160],
                ];

                const qualities = [
                  0.82,
                  0.76,
                  0.70,
                  0.64,
                  0.58,
                  0.52,
                  0.46,
                  0.40,
                  0.34,
                  0.30,
                  0.26,
                  0.22,
                  0.18,
                  0.14,
                  0.10,
                ];

                const canvas =
                  document.createElement(
                    "canvas"
                  );

                const getBlob =
                  (width, height, quality) =>
                    new Promise(
                      (blobResolve) => {
                        canvas.width =
                          width;
                        canvas.height =
                          height;

                        const context =
                          canvas.getContext(
                            "2d"
                          );

                        if (!context) {
                          blobResolve(
                            null
                          );
                          return;
                        }

                        context.clearRect(
                          0,
                          0,
                          width,
                          height
                        );

                        context.drawImage(
                          image,
                          0,
                          0,
                          width,
                          height
                        );

                        canvas.toBlob(
                          (blob) =>
                            blobResolve(
                              blob
                            ),
                          "image/webp",
                          quality
                        );
                      }
                    );

                let selectedBlob =
                  null;

                for (
                  const [width, height] of sizes
                ) {
                  for (
                    const quality of qualities
                  ) {
                    const blob =
                      await getBlob(
                        width,
                        height,
                        quality
                      );

                    if (
                      blob &&
                      blob.size <=
                        MAX_FINAL_LOGO_SIZE
                    ) {
                      selectedBlob =
                        blob;
                      break;
                    }
                  }

                  if (selectedBlob) {
                    break;
                  }
                }

                if (!selectedBlob) {
                  throw new Error(
                    "Unable to compress the logo to 50 KB or smaller."
                  );
                }

                const resultReader =
                  new FileReader();

                resultReader.onerror =
                  () => {
                    reject(
                      new Error(
                        "Unable to create logo preview."
                      )
                    );
                  };

                resultReader.onload =
                  () => {
                    if (
                      typeof resultReader.result !==
                      "string"
                    ) {
                      reject(
                        new Error(
                          "Unable to create logo data."
                        )
                      );
                      return;
                    }

                    resolve({
                      blob:
                        selectedBlob,
                      dataUrl:
                        resultReader.result,
                    });
                  };

                resultReader.readAsDataURL(
                  selectedBlob
                );
              } catch (error) {
                reject(error);
              }
            };

            image.src = source;
          };

          reader.readAsDataURL(file);
        }
      );
    }, []);

  /* =======================================================
     HANDLE LOGO FILE
  ======================================================= */

  const handleLogoFile =
    useCallback(
      async (file) => {
        if (!file) {
          return;
        }

        const validMime =
          String(
            file.type || ""
          ).toLowerCase();

        if (
          !validMime.startsWith(
            "image/"
          )
        ) {
          toast.error(
            "Only image files are allowed."
          );
          return;
        }

        if (
          file.size >
          MAX_ORIGINAL_LOGO_SIZE
        ) {
          toast.error(
            "Maximum original image size is 10 MB."
          );
          return;
        }

        setLogoCompressing(true);

        try {
          const compressed =
            await compressImageTo50KB(
              file
            );

          if (
            !compressed?.dataUrl
          ) {
            throw new Error(
              "Unable to process logo."
            );
          }

          setLogoPreview(
            compressed.dataUrl
          );

          /*
           * This is what will actually be sent
           * to the PATCH API.
           *
           * It is NOT saved directly to DB.
           */
          setPendingLogoData(
            compressed.dataUrl
          );

          changeSequenceRef.current +=
            1;

          setDirty(true);
        } catch (error) {
          console.error(
            "Logo processing error:",
            error
          );

          toast.error(
            error?.message ||
              "Unable to process logo."
          );
        } finally {
          setLogoCompressing(false);
        }
      },
      [compressImageTo50KB]
    );

  /* =======================================================
     CANCEL LOGO
  ======================================================= */

  const handleCancelLogo =
    useCallback(() => {
      setLogoPreview(null);
      setPendingLogoData(null);

      const hasOtherChanges =
        formsAreDifferent(
          form,
          savedFormRef.current
        );

      setDirty(hasOtherChanges);
    }, [form]);

  /* =======================================================
     ADD KEYWORD
  ======================================================= */

  const handleAddKeyword =
    useCallback(
      (event) => {
        event?.preventDefault();

        const input =
          newKeyword.trim();

        if (!input) {
          return;
        }

        const incoming =
          input
            .split(",")
            .map((item) =>
              item.trim()
            )
            .filter(Boolean);

        if (!incoming.length) {
          return;
        }

        const current = [
          ...seoKeywords,
        ];

        let added = 0;

        for (const keyword of incoming) {
          if (current.length >= 10) {
            toast.error(
              "Maximum limit of 10 keywords reached."
            );
            break;
          }

          const duplicate =
            current.some(
              (item) =>
                item.toLowerCase() ===
                keyword.toLowerCase()
            );

          if (duplicate) {
            toast.error(
              `"${keyword}" is already in the active list.`
            );
            continue;
          }

          current.push(keyword);
          added += 1;
        }

        if (added > 0) {
          setForm({
            autoKeywords:
              current.join(", "),
          });

          setNewKeyword("");

          toast.success(
            added === 1
              ? "Keyword added."
              : `${added} keywords added.`
          );
        }
      },
      [
        newKeyword,
        seoKeywords,
        setForm,
      ]
    );

  /* =======================================================
     DELETE KEYWORD
  ======================================================= */

  const handleDeleteKeyword =
    useCallback(
      (keywordToDelete) => {
        const updated =
          seoKeywords.filter(
            (keyword) =>
              keyword !==
              keywordToDelete
          );

        setForm({
          autoKeywords:
            updated.join(", "),
        });

        toast.success(
          "Keyword removed."
        );
      },
      [seoKeywords, setForm]
    );

  /* =======================================================
     SAVE KEYWORD
  ======================================================= */

  const handleSaveKeyword =
    useCallback(
      (
        keywordToSave,
        keywordIndex
      ) => {
        const cleaned =
          keywordToSave.trim();

        if (!cleaned) {
          handleDeleteKeyword(
            seoKeywords[
              keywordIndex
            ]
          );
          return;
        }

        const updated = [
          ...seoKeywords,
        ];

        const duplicateIndex =
          updated.findIndex(
            (keyword, index) =>
              index !==
                keywordIndex &&
              keyword.toLowerCase() ===
                cleaned.toLowerCase()
          );

        if (duplicateIndex !== -1) {
          toast.error(
            "That keyword already exists."
          );
          return;
        }

        updated[keywordIndex] =
          cleaned;

        setForm({
          autoKeywords:
            updated.join(", "),
        });

        toast.success(
          "Keyword updated."
        );
      },
      [
        seoKeywords,
        setForm,
        handleDeleteKeyword,
      ]
    );

  /* =======================================================
     REQUEST CHANGE MODAL
  ======================================================= */

  const handleToggleField =
    useCallback((fieldId) => {
      setSelectedFields(
        (previous) => ({
          ...previous,
          [fieldId]:
            !previous[fieldId],
        })
      );
    }, []);

  const handleRequestedValueChange =
    useCallback(
      (fieldId, value) => {
        setRequestedValues(
          (previous) => ({
            ...previous,
            [fieldId]: value,
          })
        );
      },
      []
    );

  const resetModalState =
    useCallback(() => {
      setSelectedFields({});
      setRequestedValues({});
      setChangeReason("");
      setIsModalOpen(false);
    }, []);

  /* =======================================================
     SAVE BUSINESS SETTINGS
  ======================================================= */

  const handleUpdate = useCallback(async () => {
  if (
    fetching ||
    savingRef.current ||
    logoCompressing
  ) {
    return;
  }

  const sequenceAtStart =
    changeSequenceRef.current;

  const logoDataAtStart =
    pendingLogoData;

  savingRef.current = true;
  setLoading(true);

  try {
    const body = {
      slug:
        typeof form.slug === "string"
          ? form.slug.trim()
          : "",

      marketingCode:
        typeof form.marketingCode === "string"
          ? form.marketingCode.trim()
          : "",

      brandColor:
        form.brandColor || "#3956BC",

      businessName:
        typeof form.businessName === "string"
          ? form.businessName.trim()
          : "",

      ownerName:
        typeof form.ownerName === "string"
          ? form.ownerName.trim()
          : "",

      categoryId:
        form.categoryId === null ||
        form.categoryId === undefined ||
        form.categoryId === ""
          ? null
          : Number(form.categoryId),

      subcategoryIds:
        Array.isArray(form.subcategoryIds)
          ? Array.from(
              new Set(
                form.subcategoryIds
                  .map(Number)
                  .filter(
                    (id) =>
                      Number.isSafeInteger(id) &&
                      id > 0
                  )
              )
            )
          : [],

      businessType:
        form.businessType || "Service Based",

      description:
        typeof form.description === "string"
          ? form.description.trim()
          : "",

      businessPhone:
        typeof form.businessPhone === "string"
          ? form.businessPhone.trim()
          : "",

      emailAddress:
        typeof form.emailAddress === "string"
          ? form.emailAddress.trim()
          : "",

      instagramUrl:
        typeof form.instagramUrl === "string"
          ? form.instagramUrl.trim()
          : "",

      facebookUrl:
        typeof form.facebookUrl === "string"
          ? form.facebookUrl.trim()
          : "",

      websiteUrl:
        typeof form.websiteUrl === "string"
          ? form.websiteUrl.trim()
          : "",

      shippingAddress:
        typeof form.shippingAddress === "string"
          ? form.shippingAddress.trim()
          : "",

      city:
        typeof form.city === "string"
          ? form.city.trim()
          : "",

      state:
        typeof form.state === "string"
          ? form.state.trim()
          : "",

      shippingPincode:
        typeof form.shippingPincode === "string"
          ? form.shippingPincode.trim()
          : "",

      googleMapsUrl:
        typeof form.googleMapsUrl === "string"
          ? form.googleMapsUrl.trim()
          : "",

      googleReviewUrl:
        typeof form.googleReviewUrl === "string"
          ? form.googleReviewUrl.trim()
          : "",

      autoKeywords:
        typeof form.autoKeywords === "string"
          ? form.autoKeywords.trim()
          : "",

      aiKeywordSuggestions:
        typeof form.aiKeywordSuggestions ===
        "string"
          ? form.aiKeywordSuggestions.trim()
          : "",

      openTime:
        form.openTime || "10:00",

      closeTime:
        form.closeTime || "21:00",
    };

    /*
     * IMPORTANT:
     *
     * Never send form.logoUrl.
     *
     * Only a newly selected logo is sent through
     * logoData.
     */
    if (
      typeof logoDataAtStart === "string" &&
      logoDataAtStart.startsWith("data:image/")
    ) {
      body.logoData = logoDataAtStart;
    }

    const response = await fetch(
      "/api/business/update",
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify(body),
      }
    );

    const payload =
      await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        payload?.error ||
          payload?.message ||
          `Unable to save settings (${response.status}).`
      );
    }

    const updatedBusiness =
      payload?.business;

    if (
      !updatedBusiness ||
      typeof updatedBusiness !== "object"
    ) {
      throw new Error(
        "Server returned an invalid business response."
      );
    }

    /*
     * The request may have completed after the user
     * changed another field.
     *
     * Never overwrite newer edits with stale data.
     */
    const changedWhileSaving =
      changeSequenceRef.current !==
      sequenceAtStart;

    /*
     * The logo upload belongs to this exact request.
     */
    const uploadedNewLogo =
      Boolean(
        body.logoData &&
        typeof body.logoData === "string"
      );

    const serverLogo = String(
      updatedBusiness.logoUrl || ""
    ).trim();

    /*
     * If this request uploaded a logo, the server MUST
     * return a logo URL.
     */
    if (
      uploadedNewLogo &&
      !serverLogo
    ) {
      throw new Error(
        "Logo was uploaded but the server did not return the updated logo URL."
      );
    }

    /*
     * Always update the saved logo reference after a
     * successful logo upload, even when other fields were
     * edited while the request was running.
     */
   if (
  uploadedNewLogo &&
  serverLogo
) {
  const newLogoVersion = Date.now();

  // Immediately replace the logo URL in the live form state.
  setFormState((previous) => ({
    ...previous,
    logoUrl: serverLogo,
  }));

  // Also update the saved logo reference.
  setInitialLogo(serverLogo);

  // Force the browser to request the newly uploaded R2 object.
  setLogoVersion(newLogoVersion);

  // Clear the temporary upload state.
  setLogoPreview(null);
  setPendingLogoData(null);
}

    /*
     * No new logo was uploaded, so there is nothing to
     * change in the logo state.
     */

    if (!changedWhileSaving) {
const serverForm = {
  ...form,
  ...updatedBusiness,

  subcategoryIds:
    Array.isArray(
      updatedBusiness.subcategoryIds
    )
      ? updatedBusiness.subcategoryIds
          .map(Number)
          .filter(
            (id) =>
              Number.isSafeInteger(id) &&
              id > 0
          )
      : [],

  // Always preserve the latest server logo.
  logoUrl:
    serverLogo ||
    form.logoUrl ||
    "",
};

setFormState(serverForm);

savedFormRef.current =
  serverForm;

      /*
       * Keep the server's actual logo URL.
       */
      if (serverLogo) {
        serverForm.logoUrl =
          serverLogo;
      } else if (
        !uploadedNewLogo
      ) {
        serverForm.logoUrl =
          form.logoUrl || "";
      }

      setFormState(serverForm);

      savedFormRef.current =
        serverForm;

      if (serverLogo) {
        setInitialLogo(serverLogo);
      }

      /*
       * Clear pending logo only after the exact request
       * that uploaded it succeeds.
       */
      if (uploadedNewLogo) {
        setLogoPreview(null);
        setPendingLogoData(null);
        setLogoVersion(Date.now());
      }

      setDirty(false);
    } else {
      /*
       * There are newer edits waiting to be saved.
       * Keep dirty=true so the next debounced save handles them.
       */
      setDirty(true);
    }

    toast.success(
      uploadedNewLogo
        ? "Logo and settings saved."
        : "Settings saved automatically."
    );
  } catch (error) {
    console.error(
      "Business settings update error:",
      error
    );

    /*
     * Do NOT clear pendingLogoData on failure.
     * The user should be able to retry the same upload.
     */
    setDirty(true);

    toast.error(
      error?.message ||
        "Unable to save settings."
    );
  } finally {
    savingRef.current = false;
    setLoading(false);
  }
}, [
  fetching,
  logoCompressing,
  form,
  pendingLogoData,
]);

  /* =======================================================
     AUTO SAVE
  ======================================================= */

  useEffect(() => {
    if (
      fetching ||
      !dirty ||
      loading ||
      logoCompressing
    ) {
      return;
    }

    if (saveTimerRef.current) {
      clearTimeout(
        saveTimerRef.current
      );
    }

    saveTimerRef.current =
      setTimeout(() => {
        void handleUpdate();
      }, 900);

    return () => {
      if (
        saveTimerRef.current
      ) {
        clearTimeout(
          saveTimerRef.current
        );
      }
    };
  }, [
    fetching,
    dirty,
    loading,
    logoCompressing,
    form,
    pendingLogoData,
    handleUpdate,
  ]);

  /* =======================================================
     REQUEST CHANGE SUBMISSION
  ======================================================= */

  const handleSubmitChangeRequest =
    async (event) => {
      event.preventDefault();

      const selectedIds =
        Object.keys(
          selectedFields
        ).filter(
          (id) => selectedFields[id]
        );

      if (!selectedIds.length) {
        toast.error(
          "Please select at least one field to change."
        );
        return;
      }

      const requestedChanges =
        {};

      for (const fieldId of selectedIds) {
        const field =
          CHANGE_REQUEST_FIELDS.find(
            (item) =>
              item.id === fieldId
          );

        if (!field) {
          continue;
        }

        const currentValue =
          String(
            form[field.formKey] ||
              ""
          ).trim();

        const requestedValue =
          String(
            requestedValues[
              fieldId
            ] || ""
          ).trim();

        if (!requestedValue) {
          toast.error(
            `Please enter a requested value for ${field.label}.`
          );
          return;
        }

        if (
          requestedValue ===
          currentValue
        ) {
          toast.error(
            `Requested value for ${field.label} must be different from the current value.`
          );
          return;
        }

        requestedChanges[
          fieldId
        ] = requestedValue;
      }

      if (!changeReason.trim()) {
        toast.error(
          "Reason for change is required."
        );
        return;
      }

      setSubmittingRequest(true);

      try {
        const response =
          await fetch(
            "/api/business/request-change",
            {
              method: "POST",
              headers: {
                "Content-Type":
                  "application/json",
              },
              cache: "no-store",
              body: JSON.stringify({
                requestedChanges,
                reason:
                  changeReason.trim(),
              }),
            }
          );

        const data =
          await response
            .json()
            .catch(() => ({}));

        if (
          response.status ===
          409
        ) {
          toast.error(
            "You already have an open business information change request."
          );
          return;
        }

        if (!response.ok) {
          throw new Error(
            data?.error ||
              data?.message ||
              "Failed to submit change request."
          );
        }

        toast.success(
          "Your business information change request has been submitted successfully."
        );

        resetModalState();
      } catch (error) {
        console.error(
          "Change request error:",
          error
        );

        toast.error(
          error?.message ||
            "Failed to submit change request."
        );
      } finally {
        setSubmittingRequest(false);
      }
    };

  /* =======================================================
     LOADING STATE
  ======================================================= */

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <Loader2
          className="animate-spin text-slate-300"
          size={32}
        />
      </div>
    );
  }

  /* =======================================================
     DISPLAY LOGO URL
  ======================================================= */

 const currentLogoUrl =
  appendCacheVersion(
    form.logoUrl,
    logoVersion
  );

const initialLogoUrl =
  appendCacheVersion(
    initialLogo,
    logoVersion
  );

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-10 bg-[#f8fafc] min-h-screen text-slate-800 font-normal">
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#0f172a",
            color: "#fff",
            fontSize: "12px",
            borderRadius: "14px",
            fontWeight: 400,
          },
        }}
      />

      <div className="max-w-[1500px] mx-auto space-y-5 sm:space-y-7 pb-10 sm:pb-20">
        <MobileHeader />

        {/* ==================================================
            HEADER
        ================================================== */}

        <header className="relative overflow-hidden bg-white border border-slate-200/70 rounded-[1.5rem] sm:rounded-[2rem] p-5 sm:p-8 shadow-sm">
          <div
            className="absolute -right-24 -top-24 w-72 h-72 rounded-full blur-[100px] opacity-20"
            style={{
              backgroundColor:
                form.brandColor ||
                "#3956BC",
            }}
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 min-w-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-900 tracking-tight break-words">
                {form.businessName
                  ? `${form.businessName} Settings`
                  : "Business Settings"}
              </h1>

              {seoKeywords.length >
              0 ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {seoKeywords.map(
                    (keyword, index) => (
                      <span
                        key={`${keyword}-${index}`}
                        className="text-[10px] font-semibold bg-slate-50 text-slate-500 border border-slate-200/60 px-2.5 py-1 rounded-lg shadow-sm"
                      >
                        {keyword}
                      </span>
                    )
                  )}
                </div>
              ) : null}
            </div>

            <div className="w-full lg:w-36">
              <Progress
                label="Setup completion"
                value={
                  completion
                }
                max={8}
                color={
                  form.brandColor
                }
              />
            </div>
          </div>
        </header>

        {/* ==================================================
            SAVE STATUS
        ================================================== */}

        <div className="flex items-center justify-end px-1 min-h-5">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold">
            {loading ||
            logoCompressing ? (
              <>
                <Loader2
                  size={13}
                  className="animate-spin text-slate-400"
                />

                <span className="text-slate-500">
                  {logoCompressing
                    ? "Processing logo…"
                    : "Saving changes…"}
                </span>
              </>
            ) : dirty ? (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />

                <span className="text-slate-500">
                  Saving automatically…
                </span>
              </>
            ) : (
              <>
                <CheckCircle2
                  size={13}
                  className="text-emerald-500"
                />

                <span className="text-emerald-600">
                  All changes saved
                </span>
              </>
            )}
          </div>
        </div>

        {/* ==================================================
            MAIN CARD
        ================================================== */}

        <div className="w-full rounded-[1.5rem] sm:rounded-[2rem] border border-slate-200/70 bg-white p-4 sm:p-6 lg:p-8 shadow-sm divide-y divide-slate-100/80">
          {/* =================================================
              01. BUSINESS INFORMATION
          ================================================= */}

          <SettingsSection
            title="Business Information"
            description="Registered business details protected for identity accuracy."
            icon={
              <Building2 size={18} />
            }
            badge="Locked"
            className="pt-0"
          >
            <div className="space-y-5">
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <Lock
                      size={13}
                      className="text-slate-500"
                    />

                    <span>
                      🔒 Locked
                      Details
                    </span>
                  </div>

                  <p className="text-[11px] font-normal text-slate-500 leading-relaxed max-w-2xl">
                    Your registered business information is protected to maintain business identity and account accuracy. If any of these details need to be corrected or updated, you can submit a change request to our support team.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setIsModalOpen(
                      true
                    )
                  }
                  className="w-full md:w-auto shrink-0 px-4 py-2.5 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-100/60 text-slate-700 text-xs font-semibold rounded-xl transition-all shadow-sm active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Request Changes
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <InfoField
                  label="Business Name"
                  value={
                    form.businessName
                  }
                  icon={
                    <Building2
                      size={12}
                      className="text-slate-400"
                    />
                  }
                />

                <InfoField
                  label="Registered Address"
                  value={
                    form.shippingAddress
                  }
                  icon={
                    <MapPin
                      size={12}
                      className="text-slate-400"
                    />
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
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
                  value={
                    form.shippingPincode
                  }
                />
              </div>
            </div>
          </SettingsSection>

          {/* =================================================
              02. BUSINESS PROFILE
          ================================================= */}

          <SettingsSection
            title="Business Profile"
            description="Manage your public business identity and customer-facing details."
            icon={
              <Building2 size={18} />
            }
            badge="Profile"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <InputBox
                label="Owner Name"
                value={
                  form.ownerName
                }
                onChange={(value) =>
                  setForm({
                    ownerName: value,
                  })
                }
              />

              <SelectBox
                label="Business Type"
                value={
                  form.businessType
                }
                onChange={(value) =>
                  setForm({
                    businessType:
                      value,
                  })
                }
                options={
                  BUSINESS_TYPES
                }
              />

              <div className="sm:col-span-2">
                <InputBox
                  label="Slug / Bio Link"
                  value={form.slug}
                  onChange={(value) =>
                    setForm({
                      slug: value
                        .toLowerCase()
                        .replace(
                          /[^a-z0-9-]+/g,
                          "-"
                        )
                        .replace(
                          /^-+|-+$/g,
                          ""
                        ),
                    })
                  }
                  placeholder="my-business"
                />
              </div>

              <div className="sm:col-span-2">
                <InputBox
                  textarea
                  label="Short Business Description"
                  value={
                    form.description
                  }
                  onChange={(value) =>
                    setForm({
                      description:
                        value,
                    })
                  }
                  placeholder="Describe what makes your business special"
                />
              </div>
            </div>
          </SettingsSection>

          {/* =================================================
              03. BUSINESS CATEGORY
          ================================================= */}

          <SettingsSection
            title="Business Category"
            description="Organize how your business appears across the platform."
            icon={
              <Store size={18} />
            }
            badge="Category"
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 ml-1">
                  <Building2
                    size={14}
                    className="text-slate-400"
                  />

                  <label className="text-[11px] font-semibold text-slate-400 tracking-wide">
                    Business Category
                  </label>
                </div>

                <select
                  value={
                    form.categoryId ??
                    ""
                  }
                  onChange={(event) => {
                    const value =
                      event.target
                        .value;

                    setForm({
                      categoryId:
                        value
                          ? Number(
                              value
                            )
                          : null,
                      subcategoryIds:
                        [],
                    });
                  }}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-normal outline-none focus:bg-white cursor-pointer"
                >
                  <option value="">
                    Select Category
                  </option>

                  {dbCategories.map(
                    (category) => (
                      <option
                        key={
                          category.id
                        }
                        value={
                          category.id
                        }
                      >
                        {
                          category.name
                        }
                      </option>
                    )
                  )}
                </select>
              </div>

              {form.categoryId &&
              activeSubcategories.length >
                0 ? (
                <div className="space-y-3">
                  <label className="text-[11px] font-semibold text-slate-400 tracking-wide block ml-1">
                    Subcategories (
                    {
                      form.subcategoryIds
                        ?.length || 0
                    }{" "}
                    selected)
                  </label>

                  <div className="flex flex-wrap gap-2">
                    {activeSubcategories.map(
                      (sub) => {
                        const selected =
                          (
                            form.subcategoryIds ||
                            []
                          ).includes(
                            Number(
                              sub.id
                            )
                          );

                        return (
                          <button
                            key={
                              sub.id
                            }
                            type="button"
                            onClick={() => {
                              const current =
                                Array.isArray(
                                  form.subcategoryIds
                                )
                                  ? [
                                      ...form.subcategoryIds,
                                    ]
                                  : [];

                              const id =
                                Number(
                                  sub.id
                                );

                              const next =
                                selected
                                  ? current.filter(
                                      (
                                        currentId
                                      ) =>
                                        Number(
                                          currentId
                                        ) !==
                                        id
                                    )
                                  : [
                                      ...current,
                                      id,
                                    ];

                              setForm({
                                subcategoryIds:
                                  Array.from(
                                    new Set(
                                      next.map(
                                        Number
                                      )
                                    )
                                  ),
                              });
                            }}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
                              selected
                                ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                                : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                            }`}
                          >
                            {
                              sub.name
                            }
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </SettingsSection>

          {/* =================================================
              04 & 05
          ================================================= */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 divide-y xl:divide-y-0 xl:divide-x divide-slate-100/80">
            {/* ===============================================
                04. LOGO & BRAND
            =============================================== */}

            <SettingsSection
              title="Logo & Brand Identity"
              description="Set your business logo and accent color used for client display."
              icon={
                <Palette size={18} />
              }
              badge="Brand"
            >
              <div className="space-y-5">
                {/* Accent color */}

                <div className="p-4 sm:p-5 rounded-2xl border border-slate-100 flex items-center justify-between gap-3 bg-slate-50 relative group">
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className="w-12 h-12 rounded-xl shadow-inner border-2 border-white transition-transform group-hover:scale-110 cursor-pointer shrink-0"
                      style={{
                        backgroundColor:
                          form.brandColor ||
                          "#3956BC",
                      }}
                    />

                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-semibold text-slate-700">
                        Accent Color
                      </span>

                      <span className="text-[10px] font-normal text-slate-400 truncate">
                        {String(
                          form.brandColor ||
                            "#3956BC"
                        ).toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <input
                    type="color"
                    value={
                      form.brandColor ||
                      "#3956BC"
                    }
                    onChange={(event) =>
                      setForm({
                        brandColor:
                          event.target
                            .value,
                      })
                    }
                    aria-label="Brand color"
                    className="w-10 h-10 cursor-pointer absolute right-5 opacity-0"
                  />

                  <MousePointer2
                    size={14}
                    className="text-slate-300 shrink-0"
                  />
                </div>

                {/* Logo upload */}

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 ml-1">
                      <Palette
                        size={14}
                        className="text-slate-400"
                      />

                      <label className="text-[11px] font-semibold text-slate-400 tracking-wide uppercase">
                        Business Logo
                        {" "}
                        *
                      </label>
                    </div>

                    <div
                      className="relative flex flex-col items-center justify-center p-6 sm:p-8 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 hover:bg-slate-100/50 hover:border-slate-300 transition-all cursor-pointer group"
                      onDragOver={(event) =>
                        event.preventDefault()
                      }
                      onDrop={(event) => {
                        event.preventDefault();

                        const file =
                          event.dataTransfer
                            ?.files?.[0];

                        if (file) {
                          void handleLogoFile(
                            file
                          );
                        }
                      }}
                    >
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/jpg,image/webp,image/svg+xml"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={(
                          event
                        ) => {
                          const file =
                            event.target
                              ?.files?.[0];

                          if (file) {
                            void handleLogoFile(
                              file
                            );
                          }

                          event.target.value =
                            "";
                        }}
                      />

                      <WandSparkles
                        className="text-slate-300 group-hover:text-slate-400 mb-2 transition-colors"
                        size={24}
                      />

                      <p className="text-[12px] font-semibold text-slate-700 text-center">
                        Drop image file
                        here
                      </p>

                      <p className="text-[10px] font-normal text-slate-400 text-center">
                        or click to browse
                        file system
                      </p>
                    </div>

                    <p className="text-[10px] text-slate-400 font-normal ml-1">
                      PNG, JPG, JPEG,
                      WEBP or SVG ·
                      Maximum final
                      size 50 KB
                    </p>
                  </div>

                  {(currentLogoUrl ||
                    logoPreview) ? (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-slate-50 border border-slate-200/50 rounded-2xl mt-3">
                      {logoPreview ? (
                        <div className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 w-full sm:w-auto">
                          {/* CURRENT */}

                          <div className="flex flex-col items-center gap-1">
                            <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
                              Current
                            </span>

                            <div className="w-16 h-16 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                              {initialLogoUrl ? (
                               <img
  src={currentLogoUrl}
  alt="Business logo"
  className="w-full h-full object-contain"
  loading="lazy"
  decoding="async"
  referrerPolicy="no-referrer"
  onError={(event) => {
    console.error(
      "BUSINESS LOGO FAILED:",
      currentLogoUrl
    );

    event.currentTarget.style.display =
      "none";
  }}
/>
                              ) : (
                                <Building2
                                  className="text-slate-300"
                                  size={
                                    24
                                  }
                                />
                              )}
                            </div>
                          </div>

                          <div className="text-slate-300 font-semibold text-lg px-1">
                            →
                          </div>

                          {/* NEW */}

                          <div className="flex flex-col items-center gap-1">
                            <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
                              New
                            </span>

                            <div className="w-16 h-16 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner ring-2 ring-slate-900 ring-offset-1">
                              <img
                                src={
                                  logoPreview
                                }
                                alt="New business logo preview"
                                className="w-full h-full object-contain"
                              />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center sm:items-start gap-1 w-full sm:w-auto">
                          <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">
                            Current Logo
                          </span>

                          <div className="w-16 h-16 rounded-[14px] bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                            {currentLogoUrl ? (
                              <img
                                src={
                                  currentLogoUrl
                                }
                                alt="Business logo"
                                className="w-full h-full object-contain"
                                referrerPolicy="no-referrer"
                                onError={(
                                  event
                                ) => {
                                  event.currentTarget.style.display =
                                    "none";
                                }}
                              />
                            ) : (
                              <Building2
                                className="text-slate-300"
                                size={24}
                              />
                            )}
                          </div>
                        </div>
                      )}

                      {logoPreview ? (
                        <button
                          type="button"
                          onClick={
                            handleCancelLogo
                          }
                          disabled={
                            logoCompressing ||
                            loading
                          }
                          className="w-full sm:w-auto sm:ml-auto px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-[11px] font-semibold text-slate-500 rounded-xl transition-all shadow-sm disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>
            </SettingsSection>

            {/* ===============================================
                05. CONTACT
            =============================================== */}

            <SettingsSection
              title="Contact & Online Presence"
              description="Provide website, social handles, email, and phone contact details."
              icon={
                <Phone size={18} />
              }
              badge="Contact"
              className="pt-6 xl:pt-8 xl:pl-10 pb-6 xl:pb-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <InputBox
                  label="Business Phone"
                  icon={
                    <Phone size={14} />
                  }
                  value={
                    form.businessPhone
                  }
                  onChange={(value) =>
                    setForm({
                      businessPhone:
                        value,
                    })
                  }
                />

                <InputBox
                  label="Email Address"
                  icon={
                    <Mail size={14} />
                  }
                  value={
                    form.emailAddress
                  }
                  onChange={(value) =>
                    setForm({
                      emailAddress:
                        value,
                    })
                  }
                />

                <InputBox
                  label="Website URL"
                  icon={
                    <Globe size={14} />
                  }
                  value={
                    form.websiteUrl
                  }
                  onChange={(value) =>
                    setForm({
                      websiteUrl:
                        value,
                    })
                  }
                />

                <InputBox
                  label="Instagram Link"
                  icon={
                    <InstagramIcon size={14} />
                  }
                  value={
                    form.instagramUrl
                  }
                  onChange={(value) =>
                    setForm({
                      instagramUrl:
                        value,
                    })
                  }
                />

                <div className="sm:col-span-2">
                  <InputBox
                    label="Facebook Link"
                    icon={
                      <FacebookIcon size={14} />
                    }
                    value={
                      form.facebookUrl
                    }
                    onChange={(
                      value
                    ) =>
                      setForm({
                        facebookUrl:
                          value,
                      })
                    }
                  />
                </div>
              </div>
            </SettingsSection>
          </div>

          <div className="border-t border-slate-100/80" />

          {/* =================================================
              06 & 07
          ================================================= */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-10 divide-y xl:divide-y-0 xl:divide-x divide-slate-100/80">
            {/* HOURS */}

            <SettingsSection
              title="Business Hours"
              description="Specify the opening and closing hours for your business locations."
              icon={
                <Clock size={18} />
              }
              badge="Hours"
              className="xl:pr-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <InputBox
                  label="Open Time"
                  type="time"
                  value={
                    form.openTime
                  }
                  onChange={(value) =>
                    setForm({
                      openTime:
                        value,
                    })
                  }
                />

                <InputBox
                  label="Close Time"
                  type="time"
                  value={
                    form.closeTime
                  }
                  onChange={(value) =>
                    setForm({
                      closeTime:
                        value,
                    })
                  }
                />
              </div>
            </SettingsSection>

            {/* KEYWORDS */}

            <SettingsSection
              title="AI & Review Keywords"
              description="Controls keyword matching and automatic reply structures."
              icon={
                <KeyRound size={18} />
              }
              badge={
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    seoKeywords.length ===
                    10
                      ? "text-rose-600"
                      : "text-amber-700"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      seoKeywords.length ===
                      10
                        ? "bg-rose-500 animate-pulse"
                        : "bg-amber-500"
                    }`}
                  />

                  {seoKeywords.length} / 10
                </span>
              }
              className="pt-6 xl:pt-8 xl:pl-10 pb-0"
            >
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500/80">
                        <KeyRound
                          size={14}
                        />
                      </span>

                      <input
                        type="text"
                        placeholder="Add another local keyword..."
                        value={
                          newKeyword
                        }
                        onChange={(event) =>
                          setNewKeyword(
                            event.target
                              .value
                          )
                        }
                        onKeyDown={(event) => {
                          if (
                            event.key ===
                            "Enter"
                          ) {
                            void handleAddKeyword(
                              event
                            );
                          }
                        }}
                        className="w-full pl-10 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-[18px] text-[13px] font-normal outline-none focus:bg-white focus:border-slate-400 hover:border-slate-300 transition-all"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        void handleAddKeyword()
                      }
                      disabled={
                        seoKeywords.length >=
                        10
                      }
                      className="w-full sm:w-auto px-5 py-3.5 sm:py-0 bg-slate-900 hover:bg-slate-800 text-white rounded-[18px] text-xs font-semibold transition-all shadow-sm active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      + Add
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-400 font-normal ml-1">
                    Use a combination
                    of your business
                    type and location,
                    such as:{" "}
                    <span className="font-semibold text-slate-500">
                      Best{" "}
                      {form.businessName ||
                        "Business"}{" "}
                      in{" "}
                      {form.city ||
                        "Kolhapur"}
                    </span>
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2">
                    <span className="text-[11px] font-semibold text-slate-400 tracking-wider">
                      YOUR ACTIVE
                      KEYWORDS
                    </span>

                    <span className="text-[11px] font-semibold text-slate-400">
                      {
                        seoKeywords.length
                      }{" "}
                      of 10
                    </span>
                  </div>

                  {seoKeywords.length ===
                  0 ? (
                    <p className="text-xs text-slate-400 font-normal text-center py-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                      No active
                      keywords. Add
                      search phrases
                      above to boost
                      your local SEO.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {seoKeywords.map(
                        (
                          keyword,
                          index
                        ) => (
                          <KeywordRow
                            key={`${keyword}-${index}`}
                            keyword={
                              keyword
                            }
                            onSave={(
                              newValue
                            ) =>
                              handleSaveKeyword(
                                newValue,
                                index
                              )
                            }
                            onDelete={() =>
                              handleDeleteKeyword(
                                keyword
                              )
                            }
                          />
                        )
                      )}
                    </div>
                  )}
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-2xl space-y-1.5">
                  <h3 className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                    <Bot
                      size={14}
                      className="text-[#3956BC]"
                    />

                    System Automation
                  </h3>

                  <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                    Advanced automation
                    modes, reminder
                    schedules, and
                    routing details are
                    managed globally by
                    the system to maintain
                    review network
                    stability.
                  </p>
                </div>
              </div>
            </SettingsSection>
          </div>
        </div>
      </div>

      {/* =====================================================
          REQUEST CHANGES MODAL
      ===================================================== */}

      {isModalOpen ? (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white border border-slate-200/80 rounded-[1.5rem] sm:rounded-[2rem] max-w-lg w-full p-5 sm:p-8 shadow-2xl space-y-6 relative max-h-[92vh] overflow-y-auto my-4 sm:my-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-slate-900 tracking-tight">
                  Request Business
                  Information Change
                </h3>

                <p className="text-xs text-slate-400 font-normal mt-1 leading-relaxed">
                  Select the details you
                  want to update. Your
                  request will be reviewed
                  by our support team.
                </p>
              </div>

              <button
                type="button"
                onClick={
                  resetModalState
                }
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors shrink-0"
                title="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={
                handleSubmitChangeRequest
              }
              className="space-y-6"
            >
              <div className="space-y-4">
                {CHANGE_REQUEST_FIELDS.map(
                  (field) => {
                    const selected =
                      Boolean(
                        selectedFields[
                          field.id
                        ]
                      );

                    const currentValue =
                      String(
                        form[
                          field.formKey
                        ] || "—"
                      );

                    return (
                      <div
                        key={
                          field.id
                        }
                        className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 space-y-3 transition-all"
                      >
                        <label className="flex items-center gap-3 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={
                              selected
                            }
                            onChange={() =>
                              handleToggleField(
                                field.id
                              )
                            }
                            className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900 transition cursor-pointer"
                          />

                          <span className="text-xs font-semibold text-slate-800">
                            {
                              field.label
                            }
                          </span>
                        </label>

                        {selected ? (
                          <div className="space-y-3 pt-1 border-t border-slate-200/60">
                            <div>
                              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                                Current
                                Value
                              </span>

                              <div className="px-4 py-3 bg-slate-100 border border-slate-200/80 rounded-xl text-xs font-semibold text-slate-500 break-words select-all">
                                {
                                  currentValue
                                }
                              </div>
                            </div>

                            <div>
                              <span className="text-[10px] font-semibold text-slate-700 uppercase tracking-wider block mb-1">
                                Requested
                                Value *
                              </span>

                              <input
                                type="text"
                                placeholder={
                                  field.placeholder
                                }
                                value={
                                  requestedValues[
                                    field.id
                                  ] ||
                                  ""
                                }
                                onChange={(
                                  event
                                ) =>
                                  handleRequestedValueChange(
                                    field.id,
                                    event
                                      .target
                                      .value
                                  )
                                }
                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-normal outline-none focus:border-slate-400 transition-all"
                              />
                            </div>
                          </div>
                        ) : null}
                      </div>
                    );
                  }
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-800 block ml-1">
                  Reason for Change{" "}
                  <span className="text-rose-500">
                    *
                  </span>
                </label>

                <textarea
                  required
                  rows={3}
                  placeholder="Explain why you need these details updated..."
                  value={
                    changeReason
                  }
                  onChange={(event) =>
                    setChangeReason(
                      event.target
                        .value
                    )
                  }
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-normal outline-none resize-none focus:bg-white focus:border-slate-400 transition-all"
                />
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={
                    resetModalState
                  }
                  disabled={
                    submittingRequest
                  }
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-all disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    submittingRequest
                  }
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {submittingRequest ? (
                    <>
                      <Loader2
                        className="animate-spin"
                        size={14}
                      />
                      Submitting...
                    </>
                  ) : (
                    "Submit Change Request"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}