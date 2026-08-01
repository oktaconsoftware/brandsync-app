
// "use client";

// import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
// import { signIn } from "next-auth/react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { AnimatePresence, motion } from "framer-motion";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   Loader2,
//   Zap,
//   Check,
//   ArrowRight,
//   ArrowLeft,
//   Cpu,
//   QrCode,
//   SmartphoneNfc,
//   BarChart3,
//   ShieldAlert,
//   FileText,
//   Settings2,
//   Globe,
//   Clock,
//   ImageIcon,
//   ChevronDown,
//   Shield,
//   MessageSquare,
//   Sparkles,
//   MapPin,
//   Building2,
//   User,
//   Phone,
//   Mail,
//   Briefcase,
//   AlignLeft,
//   Star,
//   Truck,
//   CheckCircle2,
//   Lock,
//   PartyPopper,
//   RotateCcw,
// } from "lucide-react";

// /* ────────────────────────────────────────────────────────────────
//    BRAND GLYPHS (lucide v1 dropped brand icons)
//    ──────────────────────────────────────────────────────────────── */
// function InstagramGlyph({ size = 14, className = "" }) {
//   return (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
//       <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
//       <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
//       <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
//     </svg>
//   );
// }
// function FacebookGlyph({ size = 14, className = "" }) {
//   return (
//     <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
//       <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
//     </svg>
//   );
// }

// /* ────────────────────────────────────────────────────────────────
//    MOTION PRIMITIVES  (design-system standard)
//    ──────────────────────────────────────────────────────────────── */
// const EASE = [0.22, 0.61, 0.36, 1];

// const containerVariants = {
//   hidden: { opacity: 0 },
//   show: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
//   exit: { opacity: 0, y: -12, transition: { duration: 0.24, ease: EASE } },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 26 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
//   exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: EASE } },
// };

// function Reveal({ children, className = "" }) {
//   return (
//     <motion.div variants={itemVariants} className={className}>
//       {children}
//     </motion.div>
//   );
// }

// /* ────────────────────────────────────────────────────────────────
//    VALIDATION BANNER (proper visible error)
//    ──────────────────────────────────────────────────────────────── */
// function ValidationBanner({ message }) {
//   if (!message) return null;
//   return (
//     <div className="mb-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-semibold text-red-700 shadow-sm">
//       <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
//         <span className="text-[11px] font-extrabold">!</span>
//       </span>
//       <span>{message}</span>
//     </div>
//   );
// }

// /* ────────────────────────────────────────────────────────────────
//    STEP CONFIG
//    ──────────────────────────────────────────────────────────────── */
// const STEPS = [
//   { num: 1, title: "Profile", subtitle: "Brand & contact" },
//   { num: 2, title: "Location", subtitle: "Address & look" },
//   { num: 3, title: "AI Setup", subtitle: "Hours & alerts" },
//   { num: 4, title: "Hardware", subtitle: "Review & ship" },
// ];

// const categoryOptions = [
//   "Automotive","Business Support & Supplies","Computers & Electronics","Construction & Contractors",
//   "Education","Entertainment","Food & Dining","Health & Medicine","Home & Garden",
//   "Legal & Financial","Manufacturing, Wholesale & Distribution","Merchants (Retail)",
//   "Miscellaneous","Personal Care & Services","Real Estate","Travel & Transportation",
// ];

// const subcategoryOptions = {
//   Automotive:["Auto Accessories","Auto Dealers – New","Auto Dealers – Used","Detail & Carwash","Gas Stations","Motorcycle Sales & Repair","Rental & Leasing","Service, Repair & Parts","Towing"],
//   "Business Support & Supplies":["Consultants","Employment Agency","Marketing & Communications","Office Supplies","Printing & Publishing"],
//   "Computers & Electronics":["Computer Programming & Support","Consumer Electronics & Accessories"],
//   "Construction & Contractors":["Architects, Landscape Architects, Engineers & Surveyors","Blasting & Demolition","Building Materials & Supplies","Construction Companies","Electricians","Engineer, Survey","Environmental Assessments","Inspectors","Plaster & Concrete","Plumbers","Roofers"],
//   Education:["Adult & Continuing Education","Early Childhood Education","Educational Resources","Other Educational"],
//   Entertainment:["Artists, Writers","Event Planners & Supplies","Golf Courses","Movies","Productions"],
//   "Food & Dining":["Desserts, Catering & Supplies","Fast Food & Carry Out","Grocery, Beverage & Tobacco","Restaurants"],
//   "Health & Medicine":["Acupuncture","Assisted Living & Home Health Care","Audiologist","Chiropractic","Clinics & Medical Centers","Dental","Diet & Nutrition","Laboratory, Imaging & Diagnostic","Massage Therapy","Mental Health","Nurse","Optical","Pharmacy, Drug & Vitamin Stores","Physical Therapy","Physicians & Assistants","Podiatry","Social Worker","Animal Hospital","Veterinary & Animal Surgeons"],
//   "Home & Garden":["Antiques & Collectibles","Cleaning","Crafts, Hobbies & Sports","Flower Shops","Home Furnishings","Home Goods","Home Improvements & Repairs","Landscape & Lawn Service","Pest Control","Pool Supplies & Service","Security System & Services"],
//   "Legal & Financial":["Accountants","Attorneys","Financial Institutions","Financial Services","Insurance","Other Legal"],
//   "Manufacturing, Wholesale & Distribution":["Distribution, Import/Export","Manufacturing","Wholesale"],
//   "Merchants (Retail)":["Cards & Gifts","Clothing & Accessories","Department Stores, Sporting Goods","General","Jewelry","Shoes"],
//   Miscellaneous:["Civic Groups","Funeral Service Providers & Cemeteries","Miscellaneous","Utility Companies"],
//   "Personal Care & Services":["Animal Care & Supplies","Barber & Beauty Salons","Beauty Supplies","Dry Cleaners & Laundromats","Exercise & Fitness","Massage & Body Works","Nail Salons","Shoe Repairs","Tailors"],
//   "Real Estate":["Agencies & Brokerage","Agents & Brokers","Apartment & Home Rental","Mortgage Broker & Lender","Property Management","Title Company"],
//   "Travel & Transportation":["Hotel, Motel & Extended Stay","Moving & Storage","Packaging & Shipping","Transportation","Travel & Tourism"],
// };

// /* ─── SIDEBAR FEATURE BRIEFS ─── */
// const STEP_FEATURES = {
//   1:[{icon:<Globe size={14}/>,title:"Social Sync",desc:"AI invites reviewers to follow your Instagram & Facebook after every visit."},{icon:<BarChart3 size={14}/>,title:"CID Mapping",desc:"Maps to a unique Google Maps CID for precise automation targeting."}],
//   2:[{icon:<MapPin size={14}/>,title:"Geo-Precision",desc:"Pincode routes hardware to your exact location, no delays."},{icon:<Sparkles size={14}/>,title:"Brand Identity",desc:"Your logo & color get printed onto your NFC stand in-house."}],
//   3:[{icon:<Clock size={14}/>,title:"Smart Messaging",desc:"Messages queue and fire only within your active hours."},{icon:<ShieldAlert size={14}/>,title:"Reputation Shield",desc:"1–2 star ratings alert you on WhatsApp before going public."}],
//   4:[{icon:<SmartphoneNfc size={14}/>,title:"NFC Stand",desc:"One NTAG215 card, tap-to-review ready out of the box."},{icon:<QrCode size={14}/>,title:"QR Stand",desc:"4×6 durable PVC stand with built-in auto-routing."}],
// };

// const DRAFT_KEY = "brandsync:onboarding:draft:v1";

// /* ────────────────────────────────────────────────────────────────
//    MAIN COMPONENT
//    ──────────────────────────────────────────────────────────────── */
// export function BusinessForm({ plan = "smart", hasGoogle = false, initialGoogleLink = "" }) {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const [loading, setLoading] = useState(false);
//   const [completed, setCompleted] = useState(null);
//   const [validationMsg, setValidationMsg] = useState("");
//   const [fieldErrors, setFieldErrors] = useState({}); // key -> boolean

//   const stepFromUrl = clampStep(searchParams.get("step"));
//   const [activeStep, setActiveStep] = useState(stepFromUrl);
//   const [lastSaved, setLastSaved] = useState("Just now");
//   const hydrated = useRef(false);

//   const [form, setForm] = useState({
//     businessName:"",ownerName:"",category:"Automotive",industry:"Auto Accessories",
//     businessType:"Service Based",description:"",logoUrl:"",instagramUrl:"",
//     facebookUrl:"",websiteUrl:"",whatsappNumber:"",businessPhone:"",
//     emailAddress:"",shippingAddress:"",city:"",state:"",
//     shippingPincode:"",

//     googleMapsUrl: initialGoogleLink || "",
//     googleReviewUrl: initialGoogleLink || "",
//     keyword1:"",keyword2:"",keyword3:"",brandColor:"#3b82f6",
//     standTagline:"Scan to Review",openTime:"10:00",closeTime:"21:00",
//     aiLanguage:"English",revisitDays:30,ownerPrivateWhatsapp:"",
//     enableSmartReminders:true,enableFestivalGreetings:true,
//     enableDrySpellProtection:true,cooldownPeriod:30,
//     usePersonalization:true,isGoogleRegistered:hasGoogle,
//   });

// const set = (key, val) => {
//     setForm((f) => ({ ...f, [key]: val }));
    
//     // 🚀 FIX: Instantly clear the error red box when the user starts typing
//     setFieldErrors((prev) => ({ ...prev, [key]: false }));
    
//     // Instantly hide the top validation banner too
//     setValidationMsg(""); 
//   };

// /* ────────────────────────────────────────────────────────────────
//      INITIAL DATA LOAD (Drafts, Session, & Google Link Merge)
//      ──────────────────────────────────────────────────────────────── */
//   useEffect(() => {
//     let mergedData = {};

//     // 1. Load Draft First
//     try {
//       const raw = window.localStorage.getItem(DRAFT_KEY);
//       if (raw) {
//         mergedData = JSON.parse(raw);
//         setLastSaved("Draft restored");
//       }
//     } catch (e) {}

//     // 2. Load Signup Data (Fills in blanks if draft is empty)
//     try {
//       const pendingRaw = window.sessionStorage.getItem("pending_signup");
//       if (pendingRaw) {
//         const pending = JSON.parse(pendingRaw);
//         if (!mergedData.ownerName) mergedData.ownerName = pending.ownerName || "";
//         if (!mergedData.businessName) mergedData.businessName = pending.businessName || "";
//         if (!mergedData.emailAddress) mergedData.emailAddress = pending.email || "";
//       }
//     } catch (e) {}

//     // 3. Apply Google Link (Overrides draft if passed from previous screen)
//     if (initialGoogleLink) {
//       mergedData.googleMapsUrl = initialGoogleLink;
//       mergedData.googleReviewUrl = initialGoogleLink;
//       mergedData.isGoogleRegistered = hasGoogle;
//     }

//     // 4. Update the form all at once
//     if (Object.keys(mergedData).length > 0) {
//       setForm((prev) => ({ ...prev, ...mergedData }));
//     }

//     hydrated.current = true;
//   }, [initialGoogleLink, hasGoogle]);

//   // ❌ MAKE SURE YOU DELETED THE OLD `/* restore draft */` useEffect! ❌

//   /* restore draft */
//   useEffect(() => {
//     try {
//       const raw = window.localStorage.getItem(DRAFT_KEY);
//       if (raw) {
//         const draft = JSON.parse(raw);
//         setForm((f) => ({ ...f, ...draft }));
//         setLastSaved("Draft restored");
//       }
//     } catch { /* ignore */ }
//     hydrated.current = true;
//   }, []);

//   /* auto-save */
//   useEffect(() => {
//     if (!hydrated.current) return;
//     setLastSaved("Saving...");
//     const timeout = setTimeout(() => {
//       try { window.localStorage.setItem(DRAFT_KEY, JSON.stringify(form)); } catch {}
//       setLastSaved("Saved just now");
//     }, 800);
//     return () => clearTimeout(timeout);
//   }, [form]);

//   /* keep sub-category valid */
//   useEffect(() => {
//     const list = subcategoryOptions[form.category] || [];
//     if (list.length && !list.includes(form.industry)) {
//       setForm((f) => ({ ...f, industry: list[0] }));
//     }
//   }, [form.category, form.industry]);

//   /* URL sync + back/forward */
//   const updateStepInUrl = useCallback((newStep) => {
//     const params = new URLSearchParams(searchParams.toString());
//     params.set("step", String(newStep));
//     router.push(`?${params.toString()}`, { scroll: false });
//     setActiveStep(newStep);
//     if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
//   }, [router, searchParams]);

//   useEffect(() => {
//     const urlStep = clampStep(searchParams.get("step"));
//     setActiveStep((curr) => (curr === urlStep ? curr : urlStep));
//   }, [searchParams]);

  

//   const validateStep = (step) => {
//     const errs = {};
    
//     // Strict Regex Patterns for Security
//     const phoneRegex = /^\+?[0-9\s-]{7,15}$/; // Standard phone formats
//     const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/i;
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (step === 1) {
//       if (!form.businessName.trim() || form.businessName.length > 150) errs.businessName = true;
//       if (!form.whatsappNumber.trim() || !phoneRegex.test(form.whatsappNumber)) errs.whatsappNumber = true;
//       if (form.businessPhone && !phoneRegex.test(form.businessPhone)) errs.businessPhone = true;
//       if (form.emailAddress && !emailRegex.test(form.emailAddress)) errs.emailAddress = true;
      
//       // Basic URL structural checks
//       if (form.websiteUrl && !urlRegex.test(form.websiteUrl)) errs.websiteUrl = true;
//       if (form.instagramUrl && !urlRegex.test(form.instagramUrl)) errs.instagramUrl = true;
//       if (form.facebookUrl && !urlRegex.test(form.facebookUrl)) errs.facebookUrl = true;
//     } 
//     else if (step === 2) {
//       if (!form.shippingAddress.trim() || form.shippingAddress.length > 300) errs.shippingAddress = true;
//       if (!form.city.trim() || form.city.length > 100) errs.city = true;
//       if (!form.state.trim() || form.state.length > 100) errs.state = true;
//       if (!/^\d{4,8}$/.test(form.shippingPincode.trim())) errs.shippingPincode = true;
//       if (form.googleMapsUrl && !urlRegex.test(form.googleMapsUrl)) errs.googleMapsUrl = true;
//     }
//     else if (step === 3) {
//       // Validate the private shield number if provided
//       if (form.ownerPrivateWhatsapp && !phoneRegex.test(form.ownerPrivateWhatsapp)) errs.ownerPrivateWhatsapp = true;
//     }

//     setFieldErrors(errs);
    
//     const first = Object.keys(errs)[0];
//     if (first === "businessName") setValidationMsg("Valid business name is required (max 150 chars).");
//     else if (first === "whatsappNumber") setValidationMsg("Enter a valid WhatsApp number.");
//     else if (first === "businessPhone") setValidationMsg("Enter a valid business phone number.");
//     else if (first === "emailAddress") setValidationMsg("Enter a valid email address.");
//     else if (["websiteUrl", "instagramUrl", "facebookUrl", "googleMapsUrl"].includes(first)) setValidationMsg("Enter a valid URL (e.g., example.com).");
//     else if (first === "shippingAddress") setValidationMsg("Valid address is required (max 300 chars).");
//     else if (first === "city") setValidationMsg("City is required.");
//     else if (first === "state") setValidationMsg("State is required.");
//     else if (first === "shippingPincode") setValidationMsg("Enter a valid pincode (4–8 digits).");
//     else if (first === "ownerPrivateWhatsapp") setValidationMsg("Enter a valid private WhatsApp number.");
//     else setValidationMsg("");
    
//     return Object.keys(errs).length > 0;
//   };

//   const nextStep = () => {
//     setValidationMsg("");
//     const hasError = validateStep(activeStep);
//     if (hasError) {
//       toast.error(validationMsg || "Please fix the errors above.");
//       return;
//     }
//     updateStepInUrl(Math.min(activeStep + 1, 4));
//   };

//   const prevStep = () => { setValidationMsg(""); updateStepInUrl(Math.max(activeStep - 1, 1)); };

//   const progressPercent = Math.round(((activeStep - 1) / 3) * 100);

//   /* auto-keyword */
//   const suggestedKeywords = useMemo(() => {
//     const baseIndustry = form.industry || form.category || "Service";
//     const baseName = form.businessName || "Business";
//     return [
//       `Best ${baseIndustry}`,
//       "Top Quality",
//       "Great Experience",
//       "Highly Recommended",
//       `${baseName} Review`,
//     ];
//   }, [form.industry, form.category, form.businessName]);

//   const handleKeywordSelect = (kw) => {
//     if (!form.keyword1) set("keyword1", kw);
//     else if (!form.keyword2) set("keyword2", kw);
//     else if (!form.keyword3) set("keyword3", kw);
//     else toast.error("All 3 keywords are full! Clear one to add more.");
//   };

// const handleFinalSubmit = async () => {
//     if (loading) return; // Prevent double-clicks
//     setValidationMsg("");
    
//     for (let s = 1; s <= 3; s++) {
//       const bad = validateStep(s);
//       if (bad) { 
//         toast.error(validationMsg || `Please fix errors on Step ${s}`, {
//           duration: 4000,
//           position: "top-center",
//         }); 
//         updateStepInUrl(s); 
//         return; 
//       }
//     }
    
//     const pendingSignupRaw = window.sessionStorage.getItem("pending_signup");
//     let pendingSignup = null;
//     try {
//       if (pendingSignupRaw) pendingSignup = JSON.parse(pendingSignupRaw);
//     } catch (e) {}

//     setLoading(true);
    
//     try {
//       const autoKeywords = [form.keyword1, form.keyword2, form.keyword3]
//         .map((k) => (k ? k.replace(/[<>]/g, '').trim() : ""))
//         .filter(Boolean)
//         .join(", ");
        
//       const { keyword1, keyword2, keyword3, ...rest } = form;

//       const sanitizeUrl = (url) => {
//         if (!url) return url;
//         const trimmed = url.trim();
//         if (/^javascript:/i.test(trimmed)) return ""; 
//         if (!/^https?:\/\//i.test(trimmed)) return `https://${trimmed}`;
//         return trimmed;
//       };
      
//       const safePayload = {
//         ...rest,
//         hasGoogle,
//         autoKeywords,
//         signupData: pendingSignup,
//         instagramUrl: sanitizeUrl(form.instagramUrl),
//         facebookUrl: sanitizeUrl(form.facebookUrl),
//         websiteUrl: sanitizeUrl(form.websiteUrl),
//         googleMapsUrl: sanitizeUrl(form.googleMapsUrl || initialGoogleLink),
//         googleReviewUrl: sanitizeUrl(form.googleReviewUrl || initialGoogleLink),
//         description: form.description ? form.description.replace(/[<>]/g, '').trim() : "", 
//         businessName: form.businessName.replace(/[<>]/g, '').trim(),
//       };

//       const res = await fetch("/api/onboarding/complete", {
//         method: "POST", 
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(safePayload),
//       });
      
//       const data = await res.json().catch(() => ({}));
      
//       if (res.ok) {
//         // Clear temporary session storage immediately
//         window.sessionStorage.removeItem("pending_signup");
//         try { window.localStorage.removeItem(DRAFT_KEY); } catch {}

//         toast.success("Setup complete! Redirecting to pricing...", { duration: 3000 });

//         if (pendingSignup) {
//           // 🚀 Fire the sign-in in the background WITHOUT 'await'
//           signIn("credentials", {
//             email: pendingSignup.email,
//             password: pendingSignup.password,
//             redirect: false,
//           }).catch(() => {});
//         }
        
//         // 🚀 FORCE HARD NAVIGATION IMMEDIATELY
//         setTimeout(() => {
//           window.location.href = "/pricing"; 
//         }, 400);
        
//         return;
//       } else {
//         // 🚀 PROPER ERROR TOAST HANDLING
//         let errorMessage = "Something went wrong. Please try again.";
        
//         // Prioritize the exact error message from the API (e.g., "Email already registered.")
//         if (data && data.error) {
//           errorMessage = data.error;
//         } else if (res.status === 400) {
//           errorMessage = "Invalid details provided. Please check your form.";
//         } else if (res.status === 401) {
//           errorMessage = "Session expired. Please log in again.";
//         } else if (res.status === 500) {
//           errorMessage = "Server error. Please try again in a moment.";
//         }

//         toast.error(errorMessage, {
//           duration: 6000, // Stays visible for 6 seconds so you can read it
//           position: "top-center",
//           style: { minWidth: "300px", fontWeight: "500" }
//         });
        
//         setLoading(false);
//       }
//     } catch (err) { 
//       // Network/Internet failure toast
//       toast.error("Network error: Please check your internet connection.", {
//         duration: 5000,
//         position: "top-center"
//       }); 
//       setLoading(false);
//     }
//   };
//   /* success panel */
//   if (completed) {
//     return (
//       <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}
//         className="mx-auto w-full max-w-3xl overflow-hidden rounded-[26px] border border-slate-200/60 bg-white/80 p-8 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md sm:p-12">
//         <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3b82f6]/10 ring-1 ring-[#3b82f6]/20">
//           <PartyPopper size={26} className="text-[#3b82f6]" />
//         </div>
//         <span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#3b82f6]">
//           <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3b82f6]" /></span>
//           Setup Complete
//         </span>
//         <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-5xl">Your review engine is <span className="font-serif font-normal italic text-[#3b82f6]">live</span></h2>
//         <p className="mx-auto mt-4 max-w-lg text-[14px] leading-relaxed text-[#64748b] sm:text-[15px] md:text-[16.5px]">{completed.businessName} is queued for hardware production. Your NFC and QR stands ship within 48 hours, and the AI starts collecting reviews the moment they land.</p>
//         <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
//           <SummaryBox label="Record ID" value={`#${completed.id}`} />
//           <SummaryBox label="Plan" value={plan === "pro" ? "Pro" : "Smart"} />
//           <SummaryBox label="Keywords" value={completed.keywords ? completed.keywords.split(", ").length : 0} active={Boolean(completed.keywords)} />
//         </div>
//         <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
//           <a href="/api/onboarding/complete" className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#3b82f6] px-6 py-3 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#2f74ea] hover:shadow-[0_16px_40px_-14px_rgba(59,130,246,0.85)] sm:w-auto">View saved records <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" /></a>
//           <button type="button" onClick={() => { setCompleted(null); setForm((f) => ({ ...f, businessName: "", whatsappNumber: "" })); updateStepInUrl(1); }} className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-[13px] font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 sm:w-auto"><RotateCcw size={15} /> Onboard another</button>
//         </div>
//       </motion.div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
//         className="mx-auto flex min-h-[640px] w-full max-w-7xl flex-col overflow-hidden rounded-[26px] border border-slate-200/60 bg-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md sm:min-h-[740px] lg:flex-row">

//         {/* ══ LEFT SIDEBAR ══ */}
//         <aside className="relative shrink-0 overflow-hidden border-b border-slate-200/60 bg-white/70 p-5 backdrop-blur-md sm:p-6 lg:w-[300px] lg:border-b-0 lg:border-r lg:p-8 xl:w-[340px]">
//           <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 0%, rgba(59,130,246,0.10), transparent 55%), radial-gradient(circle at 90% 100%, rgba(234,179,8,0.07), transparent 55%)" }} />
//           <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(circle,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:18px_18px]" />

//           <div className="relative flex h-full flex-col justify-between p-1 lg:p-8">
//             <div className="space-y-6 lg:space-y-8 relative z-10">
//               {/* Brand */}
//               <div>
//                 <img src="/whitebglogo.png" alt="BrandSync" className="h-10 md:h-12 w-auto object-contain" />
//               </div>

//               {/* Steps — modern mobile grid + desktop vertical */}
//               <nav className="relative pl-1">
//                 <div className="absolute left-[23px] top-2 bottom-2 -z-0 hidden w-px bg-slate-200 lg:block" />
//                 <div className="grid grid-cols-4 gap-2 lg:grid-cols-1 lg:gap-4 relative z-10">
//                   {STEPS.map((s) => (
//                     <StepIndicator
//                       key={s.num}
//                       num={s.num}
//                       title={s.title}
//                       subtitle={s.subtitle}
//                       active={activeStep === s.num}
//                       done={activeStep > s.num}
//                       onClick={() => updateStepInUrl(s.num)}
//                     />
//                   ))}
//                 </div>
//               </nav>

//               {/* Module Specs */}
//               <div className="hidden space-y-3 pt-6 lg:block border-t border-slate-200/60">
//                 <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#64748b]">Module Specs</p>
//                 <AnimatePresence mode="wait">
//                   <motion.div key={activeStep} variants={containerVariants} initial="hidden" animate="show" exit="exit" className="space-y-3">
//                     {STEP_FEATURES[activeStep].map((f) => (
//                       <Reveal key={f.title}><FeatureBrief icon={f.icon} title={f.title} desc={f.desc} /></Reveal>
//                     ))}
//                   </motion.div>
//                 </AnimatePresence>
//               </div>
//             </div>

//             {/* Side summary */}
//             <div className="relative mt-8 hidden space-y-4 border-t border-slate-200/60 pt-6 lg:block z-10">
//               <div className="space-y-2">
//                 <SideCheck label={hasGoogle ? "Google Connected" : "Google Pending"} />
//                 <SideCheck label="Hardware Included" />
//                 <SideCheck label="AI Ready" />
//               </div>
//               <div className="flex items-center justify-between rounded-xl border border-[#3b82f6]/20 bg-[#3b82f6]/5 p-4 shadow-sm">
//                 <div>
//                   <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#64748b]">Plan</p>
//                   <p className="mt-1 text-[13px] font-bold text-[#0f172a]">BrandSync {plan === "pro" ? "Pro" : "Smart"}</p>
//                 </div>
//                 <div className="text-right">
//                   <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#64748b]">Setup time</p>
//                   <p className="mt-1 text-[13px] font-bold text-[#3b82f6]">&lt; 2 min</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </aside>

//         {/* ══ RIGHT CONTENT ══ */}
//         <section className="relative flex min-w-0 flex-1 flex-col bg-white/95">
//           {/* Progress rail */}
//           <div className="absolute left-0 right-0 top-0 z-10 h-[3px] overflow-hidden bg-slate-100">
//             <motion.div className="h-full rounded-r-full bg-[#3b82f6] shadow-[0_0_10px_rgba(59,130,246,0.55)]" initial={false} animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.6, ease: EASE }} />
//           </div>

//           {/* Status bar */}
//           <div className="flex items-center justify-between border-b border-black/5 px-6 py-3 sm:px-8 sm:py-4">
//             <div className="flex items-center gap-2">
//               <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0f172a]">{progressPercent}% Complete</span>
//               <span className="hidden text-[11px] text-slate-300 sm:inline">·</span>
//               <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:inline">Step {activeStep} of 4</span>
//             </div>
//             <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
//               <span className="relative flex h-1.5 w-1.5">
//                 {lastSaved === "Saving..." ? <><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#eab308] opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#eab308]" /></> : <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />}
//               </span>
//               <span>{lastSaved}</span>
//             </div>
//           </div>

//           <form onSubmit={(e) => e.preventDefault()} className="flex h-full flex-col">
//             <div className="bs-scroll flex flex-1 flex-col overflow-y-auto px-4 py-6 sm:p-8 md:p-10 lg:p-12 xl:p-14">
//               {/* NO max-w on desktop — full width content */}
//               <div className="mx-auto w-full max-w-[580px] px-3 md:px-1 lg:max-w-none lg:self-stretch lg:px-0 pb-8">
//                 <AnimatePresence mode="wait">

//                   {/* ══ STEP 1 — BUSINESS PROFILE ══ */}
//                   {activeStep === 1 && (
//                     <StepShell key="step-1" eyebrow="Configuration · 01" title="Business" accent="Profile" subtitle="The essentials we need to set up your review automation.">
//                       <ValidationBanner message={validationMsg} />

//                       <Reveal><SectionLabel icon={<Building2 size={13} />} label="Business Info" badge="Required" /></Reveal>
//                       <Reveal>
//                         <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
//                           <InputField label="Business Name" leftIcon={<Building2 size={13} />} value={form.businessName} onChange={(v) => set("businessName", v)} placeholder="Name customers know" required error={!!fieldErrors.businessName} />
//                           <InputField label="Owner Name" leftIcon={<User size={13} />} value={form.ownerName} onChange={(v) => set("ownerName", v)} placeholder="Full name" />
//                           <SelectField label="Main Category" value={form.category} onChange={(v) => set("category", v)} options={categoryOptions} />
//                           <SelectField label="Sub Category" value={form.industry} onChange={(v) => set("industry", v)} options={subcategoryOptions[form.category] || []} />
//                           <SelectField label="Business Type" leftIcon={<Briefcase size={13} />} value={form.businessType} onChange={(v) => set("businessType", v)} options={["Product Based","Service Based","Product & Service Based"]} className="sm:col-span-2" />
//                         </div>
//                       </Reveal>

//                       <Reveal className="mt-3.5 sm:mt-4">
//                         <TextAreaField label="Description" value={form.description} onChange={(v) => set("description", v)} placeholder="What your business does, in a few words…" maxLength={280} />
//                       </Reveal>

//                       <Reveal>
//                         <SectionLabel icon={<Sparkles size={13} />} label="Brand Identity" badge="On your NFC stand" />
//                         <ImageUpload label="Brand Logo" value={form.logoUrl} onChange={(v) => set("logoUrl", v)} />
//                       </Reveal>

//                       <Reveal>
//                         <SectionLabel icon={<Globe size={13} />} label="Social Presence" desc="Routes customers to your social pages after they review." />
//                         <div className="space-y-3.5 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4 sm:p-5">
//                           <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
//                             <InputField label="Instagram" leftIcon={<InstagramGlyph size={13} />} value={form.instagramUrl} onChange={(v) => set("instagramUrl", v)} placeholder="instagram.com/handle" />
//                             <InputField label="Facebook" leftIcon={<FacebookGlyph size={13} />} value={form.facebookUrl} onChange={(v) => set("facebookUrl", v)} placeholder="facebook.com/page" />
//                           </div>
//                           <InputField label="Website" leftIcon={<Globe size={13} />} value={form.websiteUrl} onChange={(v) => set("websiteUrl", v)} placeholder="www.yourbusiness.com" />
//                         </div>
//                       </Reveal>

//                       <Reveal>
//                         <SectionLabel icon={<Phone size={13} />} label="Primary Contact" badge="Required" />
//                         <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
//                           <InputField label="WhatsApp Number" leftIcon={<MessageSquare size={13} />} value={form.whatsappNumber} onChange={(v) => set("whatsappNumber", v)} placeholder="+91 9119422727" required error={!!fieldErrors.whatsappNumber} />
//                           <InputField label="Business Phone" leftIcon={<Phone size={13} />} value={form.businessPhone} onChange={(v) => set("businessPhone", v)} placeholder="+91 XXXXXXXXXX" />
//                           <InputField label="Email Address" leftIcon={<Mail size={13} />} type="email" value={form.emailAddress} onChange={(v) => set("emailAddress", v)} placeholder="hello@yourbusiness.com" className="sm:col-span-2" />
//                         </div>
//                       </Reveal>
//                     </StepShell>
//                   )}

//                   {/* ══ STEP 2 — BUSINESS LOCATION ══ */}
//                   {activeStep === 2 && (
//                     <StepShell key="step-2" eyebrow="Configuration · 02" title="Business" accent="Location" subtitle="Used for hardware delivery and your stand's branding.">
//                       <ValidationBanner message={validationMsg} />

//                       <Reveal>
//                         <SectionLabel icon={<MapPin size={13} />} label="Business Address" badge="Required" />
//                         <TextAreaField label="Full Address" value={form.shippingAddress} onChange={(v) => set("shippingAddress", v)} placeholder="Building, street, area…" required maxLength={220} error={!!fieldErrors.shippingAddress} />
//                       </Reveal>

//                       <Reveal className="mt-3.5 sm:mt-4">
//                         <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
//                           <InputField label="City" value={form.city} onChange={(v) => set("city", v)} placeholder="Mumbai" required error={!!fieldErrors.city} />
//                           <InputField label="State" value={form.state} onChange={(v) => set("state", v)} placeholder="Maharashtra" required error={!!fieldErrors.state} />
//                           <InputField label="Pincode" leftIcon={<MapPin size={13} />} value={form.shippingPincode} onChange={(v) => set("shippingPincode", v)} placeholder="400001" required error={!!fieldErrors.shippingPincode} />
//                         </div>
//                       </Reveal>

// <Reveal className="mt-3.5 sm:mt-4">
//   <InputField 
//     label="Google Maps Link" 
//     leftIcon={<MapPin size={13} />} 
//     value={form.googleMapsUrl} 
//     onChange={(v) => set("googleMapsUrl", v)} 
//     placeholder="https://maps.google.com/..." 
//   />
// </Reveal>
//                       {/* AUTO-REVIEW KEYWORDS */}
//                       <Reveal>
//                         <SectionLabel icon={<Sparkles size={13} />} label="Auto-Review Keywords" desc="Add 3 keywords. Customers can tap these to auto-write their reviews." />
//                         <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
//                           <InputField label="Keyword 1" value={form.keyword1} onChange={(v) => set("keyword1", v)} placeholder="e.g. Best Service" />
//                           <InputField label="Keyword 2" value={form.keyword2} onChange={(v) => set("keyword2", v)} placeholder="e.g. Top Quality" />
//                           <InputField label="Keyword 3" value={form.keyword3} onChange={(v) => set("keyword3", v)} placeholder="e.g. Fast Delivery" />
//                         </div>
//                         <div className="mt-4 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4">
//                           <p className="mb-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">Smart Suggestions · Based on profile</p>
//                           <div className="flex flex-wrap gap-2">
//                             {suggestedKeywords.map((kw, idx) => (
//                               <button key={`${kw}-${idx}`} type="button" onClick={() => handleKeywordSelect(kw)} className="cursor-pointer rounded-lg border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1.5 text-[11px] font-semibold text-[#3b82f6] transition-all duration-200 hover:border-[#3b82f6] hover:bg-[#3b82f6] hover:text-white hover:shadow-[0_10px_24px_-12px_rgba(59,130,246,0.9)] sm:text-[12px]">+ {kw}</button>
//                             ))}
//                           </div>
//                         </div>
//                       </Reveal>

//                       {/* BRAND SETUP */}
//                       <Reveal>
//                         <SectionLabel icon={<Sparkles size={13} />} label="Brand Setup" desc="The look of your physical & digital touchpoints." />
//                         <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
//                           <div className="flex w-full flex-col gap-1.5">
//                             <FieldLabel>Brand Color</FieldLabel>
//                             <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 transition-all duration-200 focus-within:border-[#3b82f6] focus-within:ring-4 focus-within:ring-[#3b82f6]/10">
//                               <input type="color" aria-label="Brand color" value={form.brandColor} onChange={(e) => set("brandColor", e.target.value)} className="h-7 w-7 shrink-0 cursor-pointer rounded-md border-none bg-transparent p-0" />
//                               <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748b]">{form.brandColor}</span>
//                             </div>
//                           </div>
//                           <InputField label="Stand Tagline" value={form.standTagline} onChange={(v) => set("standTagline", v)} placeholder="Scan to Review" />
//                         </div>
//                       </Reveal>

//                       {/* LIVE PREVIEW */}
//                       <Reveal className="mt-5 sm:mt-6">
//                         <div className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] sm:p-5">
//                           <div className="absolute left-0 top-0 h-1.5 w-full" style={{ backgroundColor: form.brandColor }} />
//                           <div className="flex items-start justify-between gap-3 pt-1">
//                             <div className="flex min-w-0 items-center gap-3">
//                               {form.logoUrl ? <img src={form.logoUrl} className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-cover sm:h-12 sm:w-12" alt="Logo preview" /> : <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 sm:h-12 sm:w-12"><ImageIcon size={20} className="text-slate-400" /></div>}
//                               <div className="min-w-0">
//                                 <div className="mb-0.5 flex items-center gap-0.5 text-[#eab308]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={11} fill="currentColor" />)}</div>
//                                 <p className="truncate font-display text-[14px] font-bold tracking-tight text-[#0f172a]">{form.businessName || "BrandSync Demo"}</p>
//                                 <p className="truncate font-mono text-[9px] uppercase tracking-[0.18em] text-[#64748b]">{form.standTagline || "Scan to Review"}</p>
//                               </div>
//                             </div>
//                             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${form.brandColor}1A`, color: form.brandColor }}><QrCode size={18} /></div>
//                           </div>
//                           <div className="mt-4 flex flex-col gap-2 border-t border-black/5 pt-4 sm:flex-row">
//                             <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#64748b]"><Globe size={13} /> Google Rating</div>
//                             <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-200/70 bg-emerald-50 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-600"><MessageSquare size={13} /> WhatsApp</div>
//                           </div>
//                         </div>
//                       </Reveal>
//                     </StepShell>
//                   )}

//                   {/* ══ STEP 3 — AI AUTOMATION ══ */}
//                   {activeStep === 3 && (
//                     <StepShell key="step-3" eyebrow="Configuration · 03" title="AI" accent="Automation" subtitle="Hours, language, and how your reputation gets protected.">
//                       <Reveal>
//                         <SectionLabel icon={<Clock size={13} />} label="Business Hours" desc="AI never messages customers while you're closed." />
//                         <div className="rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4 sm:p-5">
//                           <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
//                             <InputField label="Opening Time" type="time" leftIcon={<Clock size={13} />} value={form.openTime} onChange={(v) => set("openTime", v)} />
//                             <InputField label="Closing Time" type="time" leftIcon={<Clock size={13} />} value={form.closeTime} onChange={(v) => set("closeTime", v)} />
//                           </div>
//                         </div>
//                       </Reveal>

//                       <Reveal>
//                         <SectionLabel icon={<Settings2 size={13} />} label="AI Preferences" badge="Editable later" />
//                         <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
//                           <SelectField label="AI Language" leftIcon={<MessageSquare size={13} />} value={form.aiLanguage} onChange={(v) => set("aiLanguage", v)} options={["English","Hindi","Hinglish"]} />
//                           <SelectField label="Reminder Interval" leftIcon={<Clock size={13} />} value={String(form.revisitDays)} onChange={(v) => set("revisitDays", Number(v))} options={["7","14","21","30","45","60"]} suffix=" days" />
//                         </div>
//                       </Reveal>

//                       <Reveal className="mt-4">
//                         <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
//                           <SummaryBox label="Language" value={form.aiLanguage} />
//                           <SummaryBox label="Revisit" value={`${form.revisitDays}d`} />
//                           <SummaryBox label="Reminders" value={form.enableSmartReminders ? "On" : "Off"} active={form.enableSmartReminders} />
//                           <SummaryBox label="Shield" value={form.ownerPrivateWhatsapp ? "On" : "Off"} active={!!form.ownerPrivateWhatsapp} />
//                         </div>
//                       </Reveal>

//                       <Reveal>
//                         <SectionLabel icon={<Shield size={13} />} label="Reputation Protection" desc="Low ratings alert this WhatsApp number before going public." />
//                         <div className="rounded-2xl border border-[#ef4444]/15 bg-[#ef4444]/[0.05] p-4 sm:p-5">
//                           <div className="mb-3 flex items-center gap-2">
//                             <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ef4444] opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#ef4444]" /></span>
//                             <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#ef4444]">1–2 Star Interception</p>
//                           </div>
//                           <InputField label="Private Alert WhatsApp" leftIcon={<ShieldAlert size={13} />} value={form.ownerPrivateWhatsapp} onChange={(v) => set("ownerPrivateWhatsapp", v)} placeholder="+91 owner number" />
//                         </div>
//                       </Reveal>

//                       <Reveal className="mt-4">
//                         <div className="space-y-2.5 sm:space-y-3">
//                           <ToggleRow label="Smart Reminders" desc="Nudges for customers who haven't reviewed yet" value={form.enableSmartReminders} onChange={(v) => set("enableSmartReminders", v)} />
//                           <ToggleRow label="Festival Greetings" desc="Seasonal messages to re-engage past customers" value={form.enableFestivalGreetings} onChange={(v) => set("enableFestivalGreetings", v)} />
//                           <ToggleRow label="Dry Spell Protection" desc="Auto-activates when review activity drops" value={form.enableDrySpellProtection} onChange={(v) => set("enableDrySpellProtection", v)} />
//                           <ToggleRow label="AI Personalization" desc="Uses the customer's name for better response rates" value={form.usePersonalization} onChange={(v) => set("usePersonalization", v)} />
//                         </div>
//                       </Reveal>
//                     </StepShell>
//                   )}

//                   {/* ══ STEP 4 — SETUP SUMMARY ══ */}
//                   {activeStep === 4 && (
//                     <StepShell key="step-4" eyebrow="Configuration · 04" title="Setup" accent="Summary" subtitle="Confirm your hardware and finish setup.">
//                       <Reveal>
//                         <SectionLabel icon={<SmartphoneNfc size={13} />} label="Included Hardware" desc="Production starts right after onboarding." />
//                         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                           <HardwareCard icon={<SmartphoneNfc size={18} className="text-[#3b82f6]" />} label="NFC Stand" value="Tap to Review" detail="NTAG215 · pre-encoded" />
//                           <HardwareCard icon={<QrCode size={18} className="text-[#3b82f6]" />} label="QR Stand" value="4×6 PVC" detail="Auto-routing enabled" />
//                           <HardwareCard icon={<Cpu size={18} className="text-[#3b82f6]" />} label="AI Engine" value="Always-on" detail={`${form.openTime} – ${form.closeTime} window`} />
//                           <HardwareCard icon={<BarChart3 size={18} className="text-[#3b82f6]" />} label="Dashboard" value="Live Analytics" detail="Ratings, taps & funnels" />
//                         </div>
//                       </Reveal>

//                       <Reveal>
//                         <SectionLabel icon={<Truck size={13} />} label="Delivery Address" />
//                         <div className="space-y-1 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4">
//                           {form.shippingAddress ? (
//                             <>
//                               <p className="text-[14px] font-medium leading-relaxed text-[#0f172a]">{form.shippingAddress}</p>
//                               {(form.city || form.state) && <p className="text-[13px] text-[#64748b]">{[form.city, form.state].filter(Boolean).join(", ")}</p>}
//                               {form.shippingPincode && <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">Pincode · {form.shippingPincode}</p>}
//                             </>
//                           ) : <p className="text-[13px] italic text-slate-400">No address yet — add it in Location.</p>}
//                         </div>
//                       </Reveal>

//                       <Reveal>
//                         <SectionLabel icon={<FileText size={13} />} label="Deployment Summary" />
//                         <div className="relative overflow-hidden rounded-2xl border border-[#3b82f6]/20 bg-white p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] sm:p-5">
//                           <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 88% 0%, rgba(59,130,246,0.10), transparent 60%)" }} />
//                           <div className="relative">
//                             <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#3b82f6]">Your Business</p>
//                             <p className="mt-2 truncate font-display text-[18px] font-bold tracking-tight text-[#0f172a]">{form.businessName || "Unnamed business"}</p>
//                             <p className="mb-4 truncate text-[13px] text-[#64748b]">{form.category} · {form.industry}</p>
//                             <div className="mb-5 grid grid-cols-2 gap-x-4 gap-y-3">
//                               {["Review Hub","AI Automation","Dashboard","NFC Hardware","QR Stand","Reputation Shield"].map((f) => (
//                                 <div key={f} className="flex items-center gap-2"><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#3b82f6]/10"><Check size={11} strokeWidth={3} className="text-[#3b82f6]" /></span><span className="text-[13px] font-medium text-[#0f172a]">{f}</span></div>
//                               ))}
//                             </div>
//                             <div className="flex items-center justify-between border-t border-black/5 pt-4">
//                               <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">Est. Activation</p>
//                               <p className="rounded-md border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#3b82f6]">30 Seconds</p>
//                             </div>
//                           </div>
//                         </div>
//                       </Reveal>

//                       <Reveal className="mt-4">
//                         <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
//                           <SummaryBox label="Plan" value={plan === "pro" ? "Pro" : "Smart"} />
//                           <SummaryBox label="Language" value={form.aiLanguage} />
//                           <SummaryBox label="Keywords" value={String([form.keyword1, form.keyword2, form.keyword3].filter(Boolean).length)} active={Boolean(form.keyword1)} />
//                           <SummaryBox label="Google" value={hasGoogle ? "Linked" : "Pending"} active={hasGoogle} />
//                         </div>
//                       </Reveal>
//                     </StepShell>
//                   )}
//                 </AnimatePresence>
//               </div>
//             </div>

//             {/* ══ FOOTER NAV ══ */}
//             <div className="flex flex-col">
//               <div className="border-t border-black/5 bg-slate-50/60 p-4 sm:p-6 md:px-10 lg:px-14">
//                 <div className="mx-auto flex max-w-[580px] items-center justify-between gap-3">
//                   <motion.div whileHover={{ x: activeStep === 1 ? 0 : -2 }} transition={{ duration: 0.2, ease: EASE }}>
//                     <button type="button" onClick={prevStep} disabled={activeStep === 1} className="group flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-0 sm:px-5 sm:py-3"><ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" /> Back</button>
//                   </motion.div>

//                   <div className="flex items-center gap-3">
//                     {activeStep < 4 ? (
//                       <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2, ease: EASE }}>
//                         <button type="button" onClick={nextStep} className="group flex cursor-pointer items-center gap-2 rounded-xl bg-[#3b82f6] px-6 py-3 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#2f74ea] hover:shadow-[0_16px_40px_-14px_rgba(59,130,246,0.85)] sm:px-7">Continue <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" /></button>
//                       </motion.div>
//                     ) : (
//                       <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2, ease: EASE }}>
//                         <button type="button" onClick={handleFinalSubmit} disabled={loading} className="group flex cursor-pointer items-center gap-2 rounded-xl bg-[#0f172a] px-6 py-3 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-[0_16px_40px_-14px_rgba(15,23,42,0.65)] disabled:cursor-not-allowed disabled:opacity-60 sm:px-9">{loading ? <><Loader2 className="animate-spin" size={16} /> Setting up…</> : <><Zap size={15} fill="currentColor" className="text-[#eab308]" /> Finish Setup</>}</button>
//                       </motion.div>
//                     )}
//                   </div>
//                 </div>
//               </div>
//               <div className="flex items-center justify-center gap-1.5 bg-slate-50/60 px-4 pb-4 text-center">
//                 <Lock size={11} className="shrink-0 text-slate-400" />
//                 <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">Encrypted &amp; stored securely</span>
//               </div>
//             </div>
//           </form>
//         </section>
//       </motion.div>
//     </div>
//   );
// }

// /* ────────────────────────────────────────────────────────────────
//    REUSABLE COMPONENTS
//    ──────────────────────────────────────────────────────────────── */
// function FieldLabel({ children }) {
//   return <label className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{children}</label>;
// }

// function SectionLabel({ icon, label, badge, desc }) {
//   return (
//     <div className="mb-3.5 mt-7 sm:mb-4 sm:mt-8">
//       <div className="flex flex-wrap items-center gap-2">
//         <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]">{icon}</span>
//         <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0f172a]">{label}</p>
//         {badge && <span className="rounded border border-[#eab308]/25 bg-[#eab308]/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#a16207]">{badge}</span>}
//       </div>
//       {desc && <p className="ml-8 mt-1.5 text-[13px] leading-relaxed text-[#64748b]">{desc}</p>}
//     </div>
//   );
// }

// function SummaryBox({ label, value, active }) {
//   return (
//     <div className="rounded-xl border border-slate-200/60 bg-white p-3 text-center shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)]">
//       <p className="mb-1 truncate font-mono text-[8px] uppercase tracking-[0.2em] text-slate-400">{label}</p>
//       <p className={`truncate text-[12px] font-bold ${active === true ? "text-emerald-600" : active === false ? "text-slate-400" : "text-[#0f172a]"}`}>{value}</p>
//     </div>
//   );
// }

// function StepShell({ eyebrow, title, accent, subtitle, children }) {
//   return (
//     <motion.div variants={containerVariants} initial="hidden" animate="show" exit="exit">
//       <Reveal><StepHeader eyebrow={eyebrow} title={title} accent={accent} subtitle={subtitle} /></Reveal>
//       <div className="mt-2">{children}</div>
//     </motion.div>
//   );
// }

// function StepHeader({ eyebrow, title, accent, subtitle }) {
//   return (
//     <div className="mb-2">
//       <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-400">{eyebrow}</p>
//       <h3 className="mt-2 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-4xl">{title}{" "}<span className="font-serif font-normal italic text-[#3b82f6]">{accent}</span></h3>
//       <div className="mb-3 mt-3 h-1 w-10 rounded-full bg-[#3b82f6]" />
//       {subtitle && <p className="text-[14px] leading-relaxed text-[#64748b] sm:text-[15px]">{subtitle}</p>}
//     </div>
//   );
// }

// /* Modern Step Counter — mobile cards + desktop vertical connector */
// function StepIndicator({ num, title, subtitle, active, done, onClick }) {
//   return (
//     <button type="button" onClick={onClick} className="relative z-10 flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-2xl p-2 text-left transition-all duration-300 hover:bg-slate-100/50 lg:flex-row lg:items-center lg:gap-3.5">
//       <div className={`flex h-8 w-8 lg:h-10 lg:w-10 shrink-0 items-center justify-center rounded-xl lg:rounded-[14px] text-[12px] lg:text-[14px] font-bold transition-all duration-300 shadow-sm ${active ? "scale-[1.05] border-transparent bg-[#3b82f6] text-white shadow-[0_4px_12px_rgba(59,130,246,0.3)]" : done ? "border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]" : "border border-slate-200/80 bg-white text-[#64748b]"}`}>
//         {done ? <Check size={16} strokeWidth={3} className="lg:w-[18px] lg:h-[18px]" /> : num}
//       </div>
//       <div className="min-w-0 text-center lg:text-left">
//         <p className={`truncate text-[11px] lg:text-[14px] font-bold tracking-tight transition-colors ${active ? "text-[#0f172a]" : "text-[#64748b]"}`}>{title}</p>
//         <p className="mt-0.5 hidden truncate font-mono text-[8px] lg:text-[9px] uppercase tracking-[0.16em] text-[#64748b] lg:block">{subtitle}</p>
//       </div>
//     </button>
//   );
// }

// function FeatureBrief({ icon, title, desc }) {
//   return (
//     <div className="rounded-xl border border-slate-200/60 bg-white/80 p-3.5 backdrop-blur-md transition-all duration-200 hover:border-[#3b82f6]/30 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
//       <div className="mb-1.5 flex items-center gap-2">
//         <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]">{icon}</span>
//         <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#0f172a]">{title}</span>
//       </div>
//       <p className="text-[12px] leading-relaxed text-[#64748b]">{desc}</p>
//     </div>
//   );
// }

// function SideCheck({ label }) {
//   return <div className="flex items-center gap-2 text-[13px] font-medium text-[#64748b]"><CheckCircle2 size={13} className="shrink-0 text-emerald-500" />{label}</div>;
// }

// export function InputField({ label, placeholder, value, onChange, type = "text", required = false, leftIcon, className = "", error = false }) {
//   return (
//     <div className={`flex w-full flex-col gap-1.5 ${className}`}>
//       {label && <FieldLabel>{label}{required && <span className="ml-1 text-[#ef4444]">*</span>}</FieldLabel>}
//       <div className="relative">
//         {leftIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{leftIcon}</span>}
//         <input type={type} value={value} required={required} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
//           className={`h-11 w-full rounded-xl border ${error ? "border-red-400 bg-red-50/40 ring-2 ring-red-100" : "border-slate-200 bg-white"} pr-4 text-[14px] font-medium text-[#0f172a] outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 ${leftIcon ? "pl-9" : "pl-4"}`} />
//       </div>
//       {error && <span className="text-[11px] font-medium text-red-600">Please enter a valid value.</span>}
//     </div>
//   );
// }

// function TextAreaField({ label, value, onChange, placeholder, required = false, maxLength = 400, error = false }) {
//   return (
//     <div className="flex flex-col gap-1.5">
//       {label && <FieldLabel>{label}{required && <span className="ml-1 text-[#ef4444]">*</span>}</FieldLabel>}
//       <textarea required={required} value={value} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
//         className={`min-h-[92px] w-full resize-none rounded-xl border ${error ? "border-red-400 bg-red-50/40 ring-2 ring-red-100" : "border-slate-200 bg-white"} p-4 text-[14px] text-[#0f172a] outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10`} />
//       <div className="flex items-center justify-between">
//         <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400"><AlignLeft size={11} /> Plain text</span>
//         <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">{(value || "").length}/{maxLength}</span>
//       </div>
//       {error && <span className="text-[11px] font-medium text-red-600">This field is required.</span>}
//     </div>
//   );
// }

// export function SelectField({ label, value, onChange, options, suffix = "", leftIcon, className = "", error = false }) {
//   return (
//     <div className={`flex w-full flex-col gap-1.5 ${className}`}>
//       {label && <FieldLabel>{label}</FieldLabel>}
//       <div className="relative">
//         {leftIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{leftIcon}</span>}
//         <select value={value} onChange={(e) => onChange(e.target.value)}
//           className={`h-11 w-full cursor-pointer appearance-none rounded-xl border ${error ? "border-red-400 bg-red-50/40 ring-2 ring-red-100" : "border-slate-200 bg-white"} pr-9 text-[14px] font-medium text-[#0f172a] outline-none transition-all duration-200 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 ${leftIcon ? "pl-9" : "pl-4"}`}>
//           {options.map((o) => <option key={o} value={o}>{o}{suffix}</option>)}
//         </select>
//         <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
//       </div>
//     </div>
//   );
// }

// export function ImageUpload({ label, value, onChange }) {
//   const handleFile = (e) => {
//     const file = e.target.files && e.target.files[0];
//     if (!file) return;
//     if (!["image/jpeg","image/png","image/jpg"].includes(file.type)) { toast.error("Format must be PNG or JPG"); return; }
//     if (file.size > 2 * 1024 * 1024) { toast.error("Logo must be under 2MB"); return; }
//     const reader = new FileReader();
//     reader.onloadend = () => onChange(reader.result);
//     reader.readAsDataURL(file);
//   };
//   return (
//     <div className="flex flex-col gap-1.5">
//       {label && <FieldLabel>{label}</FieldLabel>}
//       <label className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4 transition-all duration-200 hover:border-[#3b82f6] hover:bg-[#3b82f6]/[0.04]">
//         {value ? <img src={value} className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 object-cover shadow-sm" alt="Logo preview" /> : <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#3b82f6]/20 bg-[#3b82f6]/10"><ImageIcon size={20} className="text-[#3b82f6]" /></span>}
//         <span className="min-w-0 flex-1">
//           <span className="block truncate text-[14px] font-semibold text-[#0f172a] transition-colors group-hover:text-[#3b82f6]">{value ? "Change logo" : "Upload brand logo"}</span>
//           <span className="mt-0.5 block truncate font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">For NFC stand · PNG or JPG · Max 2MB</span>
//         </span>
//         <input type="file" accept=".jpg,.jpeg,.png" onChange={handleFile} className="hidden" />
//       </label>
//     </div>
//   );
// }

// function ToggleRow({ label, desc, value, onChange }) {
//   return (
//     <button type="button" onClick={() => onChange(!value)} className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200/60 bg-white p-4 text-left transition-all duration-200 hover:border-[#3b82f6]/30 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
//       <span className="min-w-0 flex-1 pr-4"><span className="block text-[14px] font-semibold text-[#0f172a]">{label}</span><span className="mt-0.5 block text-[12.5px] leading-snug text-[#64748b]">{desc}</span></span>
//       <span className={`relative h-6 w-11 shrink-0 rounded-full transition-all duration-200 ${value ? "bg-[#3b82f6]" : "bg-slate-200"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-200 ${value ? "left-6" : "left-1"}`} /></span>
//     </button>
//   );
// }

// function HardwareCard({ icon, label, value, detail }) {
//   return (
//     <div className="flex items-center gap-3 rounded-xl border border-slate-200/60 bg-white p-4 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.35)] transition-all duration-200 hover:border-[#3b82f6]/30">
//       <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3b82f6]/20 bg-[#3b82f6]/10">{icon}</span>
//       <span className="min-w-0"><span className="block font-mono text-[8px] uppercase tracking-[0.2em] text-slate-400">{label}</span><span className="block truncate text-[14px] font-bold text-[#0f172a]">{value}</span>{detail && <span className="mt-0.5 block truncate text-[12px] text-[#64748b]">{detail}</span>}</span>
//     </div>
//   );
// }

// function clampStep(raw) {
//   const parsed = parseInt(raw ?? "", 10);
//   if (Number.isNaN(parsed)) return 1;
//   return Math.min(Math.max(parsed, 1), 4);
// }

// function OnboardingExperience() {
//   const searchParams = useSearchParams();
//   const plan = searchParams.get("plan") === "pro" ? "pro" : "smart";
//   const hasGoogle = searchParams.get("google") === "1" || searchParams.get("google") === "true";
//   const initialGoogleLink = searchParams.get("g") || "";
//   return (
//     <>
//       <motion.header variants={containerVariants} initial="hidden" animate="show" className="mx-auto mb-10 w-full max-w-3xl text-center sm:mb-14">
//         <Reveal><span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#3b82f6]"><span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3b82f6]" /></span>Onboarding · {plan === "pro" ? "Pro" : "Smart"} Plan</span></Reveal>
//         <Reveal><h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-5xl md:text-6xl">Set up your review engine in <span className="font-serif font-normal italic text-[#3b82f6]">under two minutes</span></h1></Reveal>
//         <Reveal><p className="mx-auto mt-5 max-w-xl text-[14px] leading-relaxed text-[#64748b] sm:text-[15px] md:text-[16.5px]">Four short steps. We configure your profile, print your branded NFC &amp; QR stands, and switch on the AI that turns every visit into a five-star Google review.</p></Reveal>
//         <Reveal><div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">{[{icon:<Star size={13} fill="currentColor" />,text:"4.9 avg rating"},{icon:<Shield size={13} />,text:"Reputation shield"},{icon:<Truck size={13} />,text:"48h hardware ship"}].map((chip) => <span key={chip.text} className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500"><span className="text-[#eab308]">{chip.icon}</span>{chip.text}</span>)}</div></Reveal>
//       </motion.header>
//       <BasicForm plan={plan} hasGoogle={hasGoogle} initialGoogleLink={initialGoogleLink} />
//     </>
//   );
// }

// function ConsoleSkeleton() {
//   return (
//     <div className="mx-auto flex min-h-[520px] w-full max-w-7xl items-center justify-center rounded-[26px] border border-slate-200/60 bg-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md">
//       <div className="flex flex-col items-center gap-3"><Loader2 size={22} className="animate-spin text-[#3b82f6]" /><p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">Loading console</p></div>
//     </div>
//   );
// }

// export default function Page() {
//   return (
//     <main className="relative min-h-screen w-full overflow-x-hidden bg-[#f8fafc] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
//       <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
//         <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 12% 6%, rgba(59,130,246,0.10), transparent 55%), radial-gradient(circle at 88% 4%, rgba(234,179,8,0.06), transparent 50%), radial-gradient(circle at 50% 100%, rgba(59,130,246,0.06), transparent 60%)" }} />
//         <div className="absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
//       </div>
//       <Toaster position="top-center" toastOptions={{ style: { background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", border: "1px solid rgba(226,232,240,0.8)", color: "#0f172a", fontSize: "13px", fontWeight: 600, borderRadius: "12px", boxShadow: "0 20px 60px -15px rgba(0,0,0,0.12)" }, success: { iconTheme: { primary: "#3b82f6", secondary: "#ffffff" } }, error: { iconTheme: { primary: "#ef4444", secondary: "#ffffff" } } }} />
//       <Suspense fallback={<ConsoleSkeleton />}><OnboardingExperience /></Suspense>
//     </main>
//   );
// }


"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import {
  Loader2,
  Zap,
  Check,
  ArrowRight,
  ArrowLeft,
  QrCode,
  ShieldAlert,
  Globe,
  ImageIcon,
  ChevronDown,
  Shield,
  MessageSquare,
  Sparkles,
  MapPin,
  Building2,
  User,
  Phone,
  Mail,
  Briefcase,
  AlignLeft,
  Star,
  CheckCircle2,
  Lock,
  PartyPopper,
  RotateCcw,
} from "lucide-react";

/* ────────────────────────────────────────────────────────────────
   BRAND GLYPHS 
   ──────────────────────────────────────────────────────────────── */
function InstagramGlyph({ size = 14, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function FacebookGlyph({ size = 14, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

/* ────────────────────────────────────────────────────────────────
   MOTION PRIMITIVES
   ──────────────────────────────────────────────────────────────── */
const EASE = [0.22, 0.61, 0.36, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.24, ease: EASE } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: EASE } },
};

function Reveal({ children, className = "" }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

/* ────────────────────────────────────────────────────────────────
   VALIDATION BANNER
   ──────────────────────────────────────────────────────────────── */
function ValidationBanner({ message }) {
  if (!message) return null;
  return (
    <div className="mb-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-semibold text-red-700 shadow-sm">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
        <span className="text-[11px] font-extrabold">!</span>
      </span>
      <span>{message}</span>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   STEP CONFIG (Condensed to 2 Steps based on Features)
   ──────────────────────────────────────────────────────────────── */
const STEPS = [
  { num: 1, title: "Profile", subtitle: "Brand & contact" },
  { num: 2, title: "Location", subtitle: "Address & sync" },
];

const categoryOptions = [
  "Automotive","Business Support & Supplies","Computers & Electronics","Construction & Contractors",
  "Education","Entertainment","Food & Dining","Health & Medicine","Home & Garden",
  "Legal & Financial","Manufacturing, Wholesale & Distribution","Merchants (Retail)",
  "Miscellaneous","Personal Care & Services","Real Estate","Travel & Transportation",
];

const subcategoryOptions = {
  Automotive:["Auto Accessories","Auto Dealers – New","Auto Dealers – Used","Detail & Carwash","Gas Stations","Motorcycle Sales & Repair","Rental & Leasing","Service, Repair & Parts","Towing"],
  "Business Support & Supplies":["Consultants","Employment Agency","Marketing & Communications","Office Supplies","Printing & Publishing"],
  "Computers & Electronics":["Computer Programming & Support","Consumer Electronics & Accessories"],
  "Construction & Contractors":["Architects, Landscape Architects, Engineers & Surveyors","Blasting & Demolition","Building Materials & Supplies","Construction Companies","Electricians","Engineer, Survey","Environmental Assessments","Inspectors","Plaster & Concrete","Plumbers","Roofers"],
  Education:["Adult & Continuing Education","Early Childhood Education","Educational Resources","Other Educational"],
  Entertainment:["Artists, Writers","Event Planners & Supplies","Golf Courses","Movies","Productions"],
  "Food & Dining":["Desserts, Catering & Supplies","Fast Food & Carry Out","Grocery, Beverage & Tobacco","Restaurants"],
  "Health & Medicine":["Acupuncture","Assisted Living & Home Health Care","Audiologist","Chiropractic","Clinics & Medical Centers","Dental","Diet & Nutrition","Laboratory, Imaging & Diagnostic","Massage Therapy","Mental Health","Nurse","Optical","Pharmacy, Drug & Vitamin Stores","Physical Therapy","Physicians & Assistants","Podiatry","Social Worker","Animal Hospital","Veterinary & Animal Surgeons"],
  "Home & Garden":["Antiques & Collectibles","Cleaning","Crafts, Hobbies & Sports","Flower Shops","Home Furnishings","Home Goods","Home Improvements & Repairs","Landscape & Lawn Service","Pest Control","Pool Supplies & Service","Security System & Services"],
  "Legal & Financial":["Accountants","Attorneys","Financial Institutions","Financial Services","Insurance","Other Legal"],
  "Manufacturing, Wholesale & Distribution":["Distribution, Import/Export","Manufacturing","Wholesale"],
  "Merchants (Retail)":["Cards & Gifts","Clothing & Accessories","Department Stores, Sporting Goods","General","Jewelry","Shoes"],
  Miscellaneous:["Civic Groups","Funeral Service Providers & Cemeteries","Miscellaneous","Utility Companies"],
  "Personal Care & Services":["Animal Care & Supplies","Barber & Beauty Salons","Beauty Supplies","Dry Cleaners & Laundromats","Exercise & Fitness","Massage & Body Works","Nail Salons","Shoe Repairs","Tailors"],
  "Real Estate":["Agencies & Brokerage","Agents & Brokers","Apartment & Home Rental","Mortgage Broker & Lender","Property Management","Title Company"],
  "Travel & Transportation":["Hotel, Motel & Extended Stay","Moving & Storage","Packaging & Shipping","Transportation","Travel & Tourism"],
};

/* ─── SIDEBAR FEATURE BRIEFS ─── */
const STEP_FEATURES = {
  1:[
    {icon:<Globe size={14}/>,title:"AI Digital Card",desc:"Builds your AI mini-website instantly with your contact & social info."},
    {icon:<MessageSquare size={14}/>,title:"WhatsApp Hub",desc:"Routes customers directly to your AI-powered WhatsApp engagement center."}
  ],
  2:[
    {icon:<Star size={14}/>,title:"Google Sync",desc:"Maps your physical NFC stands directly to your Google Review page."},
    {icon:<Sparkles size={14}/>,title:"Brand Studio",desc:"Your brand colors and logos are used to generate custom marketing materials."}
  ],
};

const DRAFT_KEY = "brandsync:onboarding:draft:v1";

/* ────────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ──────────────────────────────────────────────────────────────── */
export function BusinessForm ({ plan = "smart", hasGoogle = false, initialGoogleLink = "" }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(null);
  const [validationMsg, setValidationMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const stepFromUrl = clampStep(searchParams.get("step"));
  const [activeStep, setActiveStep] = useState(stepFromUrl);
  const [lastSaved, setLastSaved] = useState("Just now");
  const hydrated = useRef(false);

  const [form, setForm] = useState({
    businessName:"",ownerName:"",category:"Automotive",industry:"Auto Accessories",
    businessType:"Service Based",description:"",logoUrl:"",instagramUrl:"",
    facebookUrl:"",websiteUrl:"",whatsappNumber:"",businessPhone:"",
    emailAddress:"",shippingAddress:"",city:"",state:"",
    shippingPincode:"",

    googleMapsUrl: initialGoogleLink || "",
    googleReviewUrl: initialGoogleLink || "",
    keyword1:"",keyword2:"",keyword3:"",brandColor:"#3b82f6",
    standTagline:"Scan to Review",
    ownerPrivateWhatsapp:"",
    
    // Default AI Values (Kept here so the database doesn't crash, but hidden from the UI)
    openTime:"10:00",closeTime:"21:00",
    aiLanguage:"English",revisitDays:30,
    enableSmartReminders:true,enableFestivalGreetings:true,
    enableDrySpellProtection:true,cooldownPeriod:30,
    usePersonalization:true,isGoogleRegistered:hasGoogle,
  });

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    // 🚀 FIX: Instantly clear the error red box when the user starts typing
    setFieldErrors((prev) => ({ ...prev, [key]: false }));
    // Instantly hide the top validation banner too
    setValidationMsg(""); 
  };

  /* ────────────────────────────────────────────────────────────────
     INITIAL DATA LOAD (Drafts, Session, & Google Link Merge)
     ──────────────────────────────────────────────────────────────── */
  useEffect(() => {
    let mergedData = {};

    // 1. Load Draft First
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) {
        mergedData = JSON.parse(raw);
        setLastSaved("Draft restored");
      }
    } catch (e) {}

    // 2. Load Signup Data (Fills in blanks if draft is empty)
    try {
      const pendingRaw = window.sessionStorage.getItem("pending_signup");
      if (pendingRaw) {
        const pending = JSON.parse(pendingRaw);
        if (!mergedData.ownerName) mergedData.ownerName = pending.ownerName || "";
        if (!mergedData.businessName) mergedData.businessName = pending.businessName || "";
        if (!mergedData.emailAddress) mergedData.emailAddress = pending.email || "";
      }
    } catch (e) {}

    // 3. Apply Google Link
    if (initialGoogleLink) {
      mergedData.googleMapsUrl = initialGoogleLink;
      mergedData.googleReviewUrl = initialGoogleLink;
      mergedData.isGoogleRegistered = hasGoogle;
    }

    // 4. Update the form all at once
    if (Object.keys(mergedData).length > 0) {
      setForm((prev) => ({ ...prev, ...mergedData }));
    }

    hydrated.current = true;
  }, [initialGoogleLink, hasGoogle]);

  /* auto-save */
  useEffect(() => {
    if (!hydrated.current) return;
    setLastSaved("Saving...");
    const timeout = setTimeout(() => {
      try { window.localStorage.setItem(DRAFT_KEY, JSON.stringify(form)); } catch {}
      setLastSaved("Saved just now");
    }, 800);
    return () => clearTimeout(timeout);
  }, [form]);

  /* keep sub-category valid */
  useEffect(() => {
    const list = subcategoryOptions[form.category] || [];
    if (list.length && !list.includes(form.industry)) {
      setForm((f) => ({ ...f, industry: list[0] }));
    }
  }, [form.category, form.industry]);

  /* URL sync + back/forward */
  const updateStepInUrl = useCallback((newStep) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("step", String(newStep));
    router.push(`?${params.toString()}`, { scroll: false });
    setActiveStep(newStep);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [router, searchParams]);

  useEffect(() => {
    const urlStep = clampStep(searchParams.get("step"));
    setActiveStep((curr) => (curr === urlStep ? curr : urlStep));
  }, [searchParams]);

  const validateStep = (step) => {
    const errs = {};
    
    // Strict Regex Patterns for Security
    const phoneRegex = /^\+?[0-9\s-]{7,15}$/; 
    const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/i;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (step === 1) {
      if (!form.businessName.trim() || form.businessName.length > 150) errs.businessName = true;
      if (!form.whatsappNumber.trim() || !phoneRegex.test(form.whatsappNumber)) errs.whatsappNumber = true;
      if (form.businessPhone && !phoneRegex.test(form.businessPhone)) errs.businessPhone = true;
      if (form.emailAddress && !emailRegex.test(form.emailAddress)) errs.emailAddress = true;
      
      // Validation for the shield number moved to step 1
      if (form.ownerPrivateWhatsapp && !phoneRegex.test(form.ownerPrivateWhatsapp)) errs.ownerPrivateWhatsapp = true;
      
      // Basic URL structural checks
      if (form.websiteUrl && !urlRegex.test(form.websiteUrl)) errs.websiteUrl = true;
      if (form.instagramUrl && !urlRegex.test(form.instagramUrl)) errs.instagramUrl = true;
      if (form.facebookUrl && !urlRegex.test(form.facebookUrl)) errs.facebookUrl = true;
    } 
    else if (step === 2) {
      if (!form.shippingAddress.trim() || form.shippingAddress.length > 300) errs.shippingAddress = true;
      if (!form.city.trim() || form.city.length > 100) errs.city = true;
      if (!form.state.trim() || form.state.length > 100) errs.state = true;
      if (!/^\d{4,8}$/.test(form.shippingPincode.trim())) errs.shippingPincode = true;
      if (form.googleMapsUrl && !urlRegex.test(form.googleMapsUrl)) errs.googleMapsUrl = true;
    }

    setFieldErrors(errs);
    
    const first = Object.keys(errs)[0];
    if (first === "businessName") setValidationMsg("Valid business name is required (max 150 chars).");
    else if (first === "whatsappNumber") setValidationMsg("Enter a valid WhatsApp number.");
    else if (first === "businessPhone") setValidationMsg("Enter a valid business phone number.");
    else if (first === "emailAddress") setValidationMsg("Enter a valid email address.");
    else if (first === "ownerPrivateWhatsapp") setValidationMsg("Enter a valid private alert WhatsApp number.");
    else if (["websiteUrl", "instagramUrl", "facebookUrl", "googleMapsUrl"].includes(first)) setValidationMsg("Enter a valid URL (e.g., example.com).");
    else if (first === "shippingAddress") setValidationMsg("Valid address is required (max 300 chars).");
    else if (first === "city") setValidationMsg("City is required.");
    else if (first === "state") setValidationMsg("State is required.");
    else if (first === "shippingPincode") setValidationMsg("Enter a valid pincode (4–8 digits).");
    else setValidationMsg("");
    
    return Object.keys(errs).length > 0;
  };

  const nextStep = () => {
    setValidationMsg("");
    const hasError = validateStep(activeStep);
    if (hasError) {
      toast.error(validationMsg || "Please fix the errors above.");
      return;
    }
    updateStepInUrl(Math.min(activeStep + 1, 2)); // Max 2 Steps
  };

  const prevStep = () => { setValidationMsg(""); updateStepInUrl(Math.max(activeStep - 1, 1)); };

  const progressPercent = activeStep === 1 ? 50 : 100; // Adjusted for 2 Steps

  /* auto-keyword */
  const suggestedKeywords = useMemo(() => {
    const baseIndustry = form.industry || form.category || "Service";
    const baseName = form.businessName || "Business";
    return [
      `Best ${baseIndustry}`,
      "Top Quality",
      "Great Experience",
      "Highly Recommended",
      `${baseName} Review`,
    ];
  }, [form.industry, form.category, form.businessName]);

  const handleKeywordSelect = (kw) => {
    if (!form.keyword1) set("keyword1", kw);
    else if (!form.keyword2) set("keyword2", kw);
    else if (!form.keyword3) set("keyword3", kw);
    else toast.error("All 3 keywords are full! Clear one to add more.");
  };

  const handleFinalSubmit = async () => {
    if (loading) return; 
    setValidationMsg("");
    
    // Only check steps 1 and 2
    for (let s = 1; s <= 2; s++) {
      const bad = validateStep(s);
      if (bad) { 
        toast.error(validationMsg || `Please fix errors on Step ${s}`, {
          duration: 4000,
          position: "top-center",
        }); 
        updateStepInUrl(s); 
        return; 
      }
    }
    
    const pendingSignupRaw = window.sessionStorage.getItem("pending_signup");
    let pendingSignup = null;
    try {
      if (pendingSignupRaw) pendingSignup = JSON.parse(pendingSignupRaw);
    } catch (e) {}

    setLoading(true);
    
    try {
      const autoKeywords = [form.keyword1, form.keyword2, form.keyword3]
        .map((k) => (k ? k.replace(/[<>]/g, '').trim() : ""))
        .filter(Boolean)
        .join(", ");
        
      const { keyword1, keyword2, keyword3, ...rest } = form;

      const sanitizeUrl = (url) => {
        if (!url) return url;
        const trimmed = url.trim();
        if (/^javascript:/i.test(trimmed)) return ""; 
        if (!/^https?:\/\//i.test(trimmed)) return `https://${trimmed}`;
        return trimmed;
      };
      
      const safePayload = {
        ...rest,
        hasGoogle,
        autoKeywords,
        signupData: pendingSignup,
        instagramUrl: sanitizeUrl(form.instagramUrl),
        facebookUrl: sanitizeUrl(form.facebookUrl),
        websiteUrl: sanitizeUrl(form.websiteUrl),
        googleMapsUrl: sanitizeUrl(form.googleMapsUrl || initialGoogleLink),
        googleReviewUrl: sanitizeUrl(form.googleReviewUrl || initialGoogleLink),
        description: form.description ? form.description.replace(/[<>]/g, '').trim() : "", 
        businessName: form.businessName.replace(/[<>]/g, '').trim(),
      };

      const res = await fetch("/api/onboarding/complete", {
        method: "POST", 
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(safePayload),
      });
      
      const data = await res.json().catch(() => ({}));
      
if (res.ok) {
        window.sessionStorage.removeItem("pending_signup");
        try { window.localStorage.removeItem(DRAFT_KEY); } catch {}

        toast.success("Setup complete! Redirecting to pricing...", { duration: 3000 });

        if (pendingSignup) {
          // 🚀 FIX: We MUST await the signIn so the session cookie is created 
          // BEFORE we navigate to the protected /pricing page.
          await signIn("credentials", {
            email: pendingSignup.email,
            password: pendingSignup.password,
            redirect: false,
          }).catch(() => {});
        }
        
        // 🚀 FIX: Removed the setTimeout. It will now only navigate exactly 
        // when the login process above is 100% finished.
        window.location.href = "/pricing"; 
        
        return;
      } else {
        let errorMessage = "Something went wrong. Please try again.";
        if (data && data.error) {
          errorMessage = data.error;
        } else if (res.status === 400) {
          errorMessage = "Invalid details provided. Please check your form.";
        } else if (res.status === 401) {
          errorMessage = "Session expired. Please log in again.";
        } else if (res.status === 500) {
          errorMessage = "Server error. Please try again in a moment.";
        }

        toast.error(errorMessage, {
          duration: 6000, 
          position: "top-center",
          style: { minWidth: "300px", fontWeight: "500" }
        });
        
        setLoading(false);
      }
    } catch (err) { 
      toast.error("Network error: Please check your internet connection.", {
        duration: 5000,
        position: "top-center"
      }); 
      setLoading(false);
    }
  };

  /* success panel - just in case redirect is slow */
  if (completed) {
    return (
      <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto w-full max-w-3xl overflow-hidden rounded-[26px] border border-slate-200/60 bg-white/80 p-8 text-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md sm:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3b82f6]/10 ring-1 ring-[#3b82f6]/20">
          <PartyPopper size={26} className="text-[#3b82f6]" />
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#3b82f6]">
          Setup Complete
        </span>
        <h2 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-5xl">Your review engine is <span className="font-serif font-normal italic text-[#3b82f6]">live</span></h2>
        <p className="mx-auto mt-4 max-w-lg text-[14px] leading-relaxed text-[#64748b] sm:text-[15px] md:text-[16.5px]">Redirecting you to complete your plan selection...</p>
      </motion.div>
    );
  }

  return (
    <div className="w-full">
      <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
        className="mx-auto flex min-h-[640px] w-full max-w-7xl flex-col overflow-hidden rounded-[26px] border border-slate-200/60 bg-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md sm:min-h-[740px] lg:flex-row">

        {/* ══ LEFT SIDEBAR ══ */}
        <aside className="relative shrink-0 overflow-hidden border-b border-slate-200/60 bg-white/70 p-5 backdrop-blur-md sm:p-6 lg:w-[300px] lg:border-b-0 lg:border-r lg:p-8 xl:w-[340px]">
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 0%, rgba(59,130,246,0.10), transparent 55%), radial-gradient(circle at 90% 100%, rgba(234,179,8,0.07), transparent 55%)" }} />
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(circle,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:18px_18px]" />

          <div className="relative flex h-full flex-col justify-between p-1 lg:p-8">
            <div className="space-y-6 lg:space-y-8 relative z-10">
              {/* Brand */}
              <div>
                <img src="/whitebglogo.png" alt="BrandSync" className="h-10 md:h-12 w-auto object-contain" />
              </div>

              {/* Steps */}
              <nav className="relative pl-1">
                <div className="absolute left-[23px] top-2 bottom-2 -z-0 hidden w-px bg-slate-200 lg:block" />
                <div className="grid grid-cols-2 gap-2 lg:grid-cols-1 lg:gap-4 relative z-10">
                  {STEPS.map((s) => (
                    <StepIndicator
                      key={s.num}
                      num={s.num}
                      title={s.title}
                      subtitle={s.subtitle}
                      active={activeStep === s.num}
                      done={activeStep > s.num}
                      onClick={() => updateStepInUrl(s.num)}
                    />
                  ))}
                </div>
              </nav>

              {/* Module Specs */}
              <div className="hidden space-y-3 pt-6 lg:block border-t border-slate-200/60">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#64748b]">Module Specs</p>
                <AnimatePresence mode="wait">
                  <motion.div key={activeStep} variants={containerVariants} initial="hidden" animate="show" exit="exit" className="space-y-3">
                    {STEP_FEATURES[activeStep]?.map((f) => (
                      <Reveal key={f.title}><FeatureBrief icon={f.icon} title={f.title} desc={f.desc} /></Reveal>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Side summary */}
            <div className="relative mt-8 hidden space-y-4 border-t border-slate-200/60 pt-6 lg:block z-10">
              <div className="space-y-2">
                <SideCheck label={hasGoogle ? "Google Connected" : "Google Pending"} />
                <SideCheck label="AI Website Included" />
                <SideCheck label="Brand Studio Ready" />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#3b82f6]/20 bg-[#3b82f6]/5 p-4 shadow-sm">
                <div>
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#64748b]">Plan</p>
                  <p className="mt-1 text-[13px] font-bold text-[#0f172a]">BrandSync {plan === "pro" ? "Pro" : "Smart"}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#64748b]">Setup time</p>
                  <p className="mt-1 text-[13px] font-bold text-[#3b82f6]">&lt; 2 min</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* ══ RIGHT CONTENT ══ */}
        <section className="relative flex min-w-0 flex-1 flex-col bg-white/95">
          {/* Progress rail */}
          <div className="absolute left-0 right-0 top-0 z-10 h-[3px] overflow-hidden bg-slate-100">
            <motion.div className="h-full rounded-r-full bg-[#3b82f6] shadow-[0_0_10px_rgba(59,130,246,0.55)]" initial={false} animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.6, ease: EASE }} />
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between border-b border-black/5 px-6 py-3 sm:px-8 sm:py-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0f172a]">{progressPercent}% Complete</span>
              <span className="hidden text-[11px] text-slate-300 sm:inline">·</span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:inline">Step {activeStep} of 2</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
              <span className="relative flex h-1.5 w-1.5">
                {lastSaved === "Saving..." ? <><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#eab308] opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#eab308]" /></> : <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />}
              </span>
              <span>{lastSaved}</span>
            </div>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="flex h-full flex-col">
            <div className="bs-scroll flex flex-1 flex-col overflow-y-auto px-4 py-6 sm:p-8 md:p-10 lg:p-12 xl:p-14">
              <div className="mx-auto w-full max-w-[580px] px-3 md:px-1 lg:max-w-none lg:self-stretch lg:px-0 pb-8">
                <AnimatePresence mode="wait">

                  {/* ══ STEP 1 — BUSINESS PROFILE ══ */}
                  {activeStep === 1 && (
                    <StepShell key="step-1" eyebrow="Configuration · 01" title="Business" accent="Profile" subtitle="The essentials we need to set up your AI Digital Card & WhatsApp Hub.">
                      <ValidationBanner message={validationMsg} />

                      <Reveal><SectionLabel icon={<Building2 size={13} />} label="Business Info" badge="Required" /></Reveal>
                      <Reveal>
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                          <InputField label="Business Name" leftIcon={<Building2 size={13} />} value={form.businessName} onChange={(v) => set("businessName", v)} placeholder="Name customers know" required error={!!fieldErrors.businessName} />
                          <InputField label="Owner Name" leftIcon={<User size={13} />} value={form.ownerName} onChange={(v) => set("ownerName", v)} placeholder="Full name" />
                          <SelectField label="Main Category" value={form.category} onChange={(v) => set("category", v)} options={categoryOptions} />
                          <SelectField label="Sub Category" value={form.industry} onChange={(v) => set("industry", v)} options={subcategoryOptions[form.category] || []} />
                          <SelectField label="Business Type" leftIcon={<Briefcase size={13} />} value={form.businessType} onChange={(v) => set("businessType", v)} options={["Product Based","Service Based","Product & Service Based"]} className="sm:col-span-2" />
                        </div>
                      </Reveal>

                      <Reveal className="mt-3.5 sm:mt-4">
                        <TextAreaField label="Description" value={form.description} onChange={(v) => set("description", v)} placeholder="What your business does, in a few words…" maxLength={280} />
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Sparkles size={13} />} label="Brand Identity" badge="Used in AI Brand Studio" />
                        <ImageUpload label="Brand Logo" value={form.logoUrl} onChange={(v) => set("logoUrl", v)} />
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Globe size={13} />} label="Social Presence" desc="Connects your AI Digital Card to your social media." />
                        <div className="space-y-3.5 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4 sm:p-5">
                          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                            <InputField label="Instagram" leftIcon={<InstagramGlyph size={13} />} value={form.instagramUrl} onChange={(v) => set("instagramUrl", v)} placeholder="instagram.com/handle" />
                            <InputField label="Facebook" leftIcon={<FacebookGlyph size={13} />} value={form.facebookUrl} onChange={(v) => set("facebookUrl", v)} placeholder="facebook.com/page" />
                          </div>
                          <InputField label="Website" leftIcon={<Globe size={13} />} value={form.websiteUrl} onChange={(v) => set("websiteUrl", v)} placeholder="www.yourbusiness.com" />
                        </div>
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Phone size={13} />} label="Primary Contact" badge="Required" />
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                          <InputField label="WhatsApp Number" leftIcon={<MessageSquare size={13} />} value={form.whatsappNumber} onChange={(v) => set("whatsappNumber", v)} placeholder="+91 9119422727" required error={!!fieldErrors.whatsappNumber} />
                          <InputField label="Business Phone" leftIcon={<Phone size={13} />} value={form.businessPhone} onChange={(v) => set("businessPhone", v)} placeholder="+91 XXXXXXXXXX" />
                          <InputField label="Email Address" leftIcon={<Mail size={13} />} type="email" value={form.emailAddress} onChange={(v) => set("emailAddress", v)} placeholder="hello@yourbusiness.com" className="sm:col-span-2" />
                        </div>
                      </Reveal>

                      <Reveal>
                        <SectionLabel icon={<Shield size={13} />} label="Reputation Protection" desc="Low ratings alert this WhatsApp number before going public." />
                        <div className="rounded-2xl border border-[#ef4444]/15 bg-[#ef4444]/[0.05] p-4 sm:p-5">
                          <div className="mb-3 flex items-center gap-2">
                            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ef4444] opacity-70" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#ef4444]" /></span>
                            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#ef4444]">1–2 Star Interception</p>
                          </div>
                          <InputField label="Private Alert WhatsApp" leftIcon={<ShieldAlert size={13} />} value={form.ownerPrivateWhatsapp} onChange={(v) => set("ownerPrivateWhatsapp", v)} placeholder="+91 owner number" error={!!fieldErrors.ownerPrivateWhatsapp} />
                        </div>
                      </Reveal>

                    </StepShell>
                  )}

                  {/* ══ STEP 2 — BUSINESS LOCATION & SYNC ══ */}
                  {activeStep === 2 && (
                    <StepShell key="step-2" eyebrow="Configuration · 02" title="Location &" accent="Sync" subtitle="Used for NFC routing and Brand Studio templates.">
                      <ValidationBanner message={validationMsg} />

                      <Reveal>
                        <SectionLabel icon={<MapPin size={13} />} label="Business Address" badge="Required" />
                        <TextAreaField label="Full Address" value={form.shippingAddress} onChange={(v) => set("shippingAddress", v)} placeholder="Building, street, area…" required maxLength={220} error={!!fieldErrors.shippingAddress} />
                      </Reveal>

                      <Reveal className="mt-3.5 sm:mt-4">
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                          <InputField label="City" value={form.city} onChange={(v) => set("city", v)} placeholder="Mumbai" required error={!!fieldErrors.city} />
                          <InputField label="State" value={form.state} onChange={(v) => set("state", v)} placeholder="Maharashtra" required error={!!fieldErrors.state} />
                          <InputField label="Pincode" leftIcon={<MapPin size={13} />} value={form.shippingPincode} onChange={(v) => set("shippingPincode", v)} placeholder="400001" required error={!!fieldErrors.shippingPincode} />
                        </div>
                      </Reveal>

                      <Reveal className="mt-3.5 sm:mt-4">
                        <InputField 
                          label="Google Maps Link" 
                          leftIcon={<MapPin size={13} />} 
                          value={form.googleMapsUrl} 
                          onChange={(v) => set("googleMapsUrl", v)} 
                          placeholder="https://maps.google.com/..." 
                        />
                      </Reveal>

                      {/* AUTO-REVIEW KEYWORDS */}
                      <Reveal>
                        <SectionLabel icon={<Sparkles size={13} />} label="Auto-Review Keywords" desc="Add 3 keywords. The AI Review Writer uses these to help customers write." />
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
                          <InputField label="Keyword 1" value={form.keyword1} onChange={(v) => set("keyword1", v)} placeholder="e.g. Best Service" />
                          <InputField label="Keyword 2" value={form.keyword2} onChange={(v) => set("keyword2", v)} placeholder="e.g. Top Quality" />
                          <InputField label="Keyword 3" value={form.keyword3} onChange={(v) => set("keyword3", v)} placeholder="e.g. Fast Delivery" />
                        </div>
                        <div className="mt-4 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4">
                          <p className="mb-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">Smart Suggestions · Based on profile</p>
                          <div className="flex flex-wrap gap-2">
                            {suggestedKeywords.map((kw, idx) => (
                              <button key={`${kw}-${idx}`} type="button" onClick={() => handleKeywordSelect(kw)} className="cursor-pointer rounded-lg border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1.5 text-[11px] font-semibold text-[#3b82f6] transition-all duration-200 hover:border-[#3b82f6] hover:bg-[#3b82f6] hover:text-white hover:shadow-[0_10px_24px_-12px_rgba(59,130,246,0.9)] sm:text-[12px]">+ {kw}</button>
                            ))}
                          </div>
                        </div>
                      </Reveal>

                      {/* BRAND SETUP */}
                      <Reveal>
                        <SectionLabel icon={<Sparkles size={13} />} label="Brand Setup" desc="Sets the color palette for your AI Digital Card & templates." />
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                          <div className="flex w-full flex-col gap-1.5">
                            <FieldLabel>Brand Color</FieldLabel>
                            <div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 transition-all duration-200 focus-within:border-[#3b82f6] focus-within:ring-4 focus-within:ring-[#3b82f6]/10">
                              <input type="color" aria-label="Brand color" value={form.brandColor} onChange={(e) => set("brandColor", e.target.value)} className="h-7 w-7 shrink-0 cursor-pointer rounded-md border-none bg-transparent p-0" />
                              <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748b]">{form.brandColor}</span>
                            </div>
                          </div>
                          <InputField label="Stand Tagline" value={form.standTagline} onChange={(v) => set("standTagline", v)} placeholder="Scan to Review" />
                        </div>
                      </Reveal>

                      {/* LIVE PREVIEW */}
                      <Reveal className="mt-5 sm:mt-6">
                        <div className="relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white p-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] sm:p-5">
                          <div className="absolute left-0 top-0 h-1.5 w-full" style={{ backgroundColor: form.brandColor }} />
                          <div className="flex items-start justify-between gap-3 pt-1">
                            <div className="flex min-w-0 items-center gap-3">
                              {form.logoUrl ? <img src={form.logoUrl} className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-cover sm:h-12 sm:w-12" alt="Logo preview" /> : <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 sm:h-12 sm:w-12"><ImageIcon size={20} className="text-slate-400" /></div>}
                              <div className="min-w-0">
                                <div className="mb-0.5 flex items-center gap-0.5 text-[#eab308]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={11} fill="currentColor" />)}</div>
                                <p className="truncate font-display text-[14px] font-bold tracking-tight text-[#0f172a]">{form.businessName || "BrandSync Demo"}</p>
                                <p className="truncate font-mono text-[9px] uppercase tracking-[0.18em] text-[#64748b]">{form.standTagline || "Scan to Review"}</p>
                              </div>
                            </div>
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${form.brandColor}1A`, color: form.brandColor }}><QrCode size={18} /></div>
                          </div>
                          <div className="mt-4 flex flex-col gap-2 border-t border-black/5 pt-4 sm:flex-row">
                            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[#64748b]"><Globe size={13} /> Digital Card</div>
                            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-200/70 bg-emerald-50 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-600"><MessageSquare size={13} /> WhatsApp</div>
                          </div>
                        </div>
                      </Reveal>
                    </StepShell>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* ══ FOOTER NAV ══ */}
            <div className="flex flex-col">
              <div className="border-t border-black/5 bg-slate-50/60 p-4 sm:p-6 md:px-10 lg:px-14">
                <div className="mx-auto flex max-w-[580px] items-center justify-between gap-3">
                  <motion.div whileHover={{ x: activeStep === 1 ? 0 : -2 }} transition={{ duration: 0.2, ease: EASE }}>
                    <button type="button" onClick={prevStep} disabled={activeStep === 1} className="group flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-[13px] font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 disabled:pointer-events-none disabled:opacity-0 sm:px-5 sm:py-3"><ArrowLeft size={15} className="transition-transform duration-200 group-hover:-translate-x-0.5" /> Back</button>
                  </motion.div>

                  <div className="flex items-center gap-3">
                    {/* 🚀 Updated conditional to handle 2 steps */}
                    {activeStep < 2 ? (
                      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2, ease: EASE }}>
                        <button type="button" onClick={nextStep} className="group flex cursor-pointer items-center gap-2 rounded-xl bg-[#3b82f6] px-6 py-3 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#2f74ea] hover:shadow-[0_16px_40px_-14px_rgba(59,130,246,0.85)] sm:px-7">Continue <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" /></button>
                      </motion.div>
                    ) : (
                      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2, ease: EASE }}>
                        <button type="button" onClick={handleFinalSubmit} disabled={loading} className="group flex cursor-pointer items-center gap-2 rounded-xl bg-[#0f172a] px-6 py-3 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:shadow-[0_16px_40px_-14px_rgba(15,23,42,0.65)] disabled:cursor-not-allowed disabled:opacity-60 sm:px-9">{loading ? <><Loader2 className="animate-spin" size={16} /> Setting up…</> : <><Zap size={15} fill="currentColor" className="text-[#eab308]" /> Finish Setup</>}</button>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-1.5 bg-slate-50/60 px-4 pb-4 text-center">
                <Lock size={11} className="shrink-0 text-slate-400" />
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">Encrypted &amp; stored securely</span>
              </div>
            </div>
          </form>
        </section>
      </motion.div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   REUSABLE COMPONENTS
   ──────────────────────────────────────────────────────────────── */
function FieldLabel({ children }) {
  return <label className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{children}</label>;
}

function SectionLabel({ icon, label, badge, desc }) {
  return (
    <div className="mb-3.5 mt-7 sm:mb-4 sm:mt-8">
      <div className="flex flex-wrap items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]">{icon}</span>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#0f172a]">{label}</p>
        {badge && <span className="rounded border border-[#eab308]/25 bg-[#eab308]/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#a16207]">{badge}</span>}
      </div>
      {desc && <p className="ml-8 mt-1.5 text-[13px] leading-relaxed text-[#64748b]">{desc}</p>}
    </div>
  );
}

function SummaryBox({ label, value, active }) {
  return (
    <div className="rounded-xl border border-slate-200/60 bg-white p-3 text-center shadow-[0_10px_30px_-18px_rgba(0,0,0,0.25)]">
      <p className="mb-1 truncate font-mono text-[8px] uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className={`truncate text-[12px] font-bold ${active === true ? "text-emerald-600" : active === false ? "text-slate-400" : "text-[#0f172a]"}`}>{value}</p>
    </div>
  );
}

function StepShell({ eyebrow, title, accent, subtitle, children }) {
  return (
    <motion.div variants={containerVariants} initial="hidden" animate="show" exit="exit">
      <Reveal><StepHeader eyebrow={eyebrow} title={title} accent={accent} subtitle={subtitle} /></Reveal>
      <div className="mt-2">{children}</div>
    </motion.div>
  );
}

function StepHeader({ eyebrow, title, accent, subtitle }) {
  return (
    <div className="mb-2">
      <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-400">{eyebrow}</p>
      <h3 className="mt-2 font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-4xl">{title}{" "}<span className="font-serif font-normal italic text-[#3b82f6]">{accent}</span></h3>
      <div className="mb-3 mt-3 h-1 w-10 rounded-full bg-[#3b82f6]" />
      {subtitle && <p className="text-[14px] leading-relaxed text-[#64748b] sm:text-[15px]">{subtitle}</p>}
    </div>
  );
}

/* Modern Step Counter */
function StepIndicator({ num, title, subtitle, active, done, onClick }) {
  return (
    <button type="button" onClick={onClick} className="relative z-10 flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-2xl p-2 text-left transition-all duration-300 hover:bg-slate-100/50 lg:flex-row lg:items-center lg:gap-3.5">
      <div className={`flex h-8 w-8 lg:h-10 lg:w-10 shrink-0 items-center justify-center rounded-xl lg:rounded-[14px] text-[12px] lg:text-[14px] font-bold transition-all duration-300 shadow-sm ${active ? "scale-[1.05] border-transparent bg-[#3b82f6] text-white shadow-[0_4px_12px_rgba(59,130,246,0.3)]" : done ? "border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]" : "border border-slate-200/80 bg-white text-[#64748b]"}`}>
        {done ? <Check size={16} strokeWidth={3} className="lg:w-[18px] lg:h-[18px]" /> : num}
      </div>
      <div className="min-w-0 text-center lg:text-left">
        <p className={`truncate text-[11px] lg:text-[14px] font-bold tracking-tight transition-colors ${active ? "text-[#0f172a]" : "text-[#64748b]"}`}>{title}</p>
        <p className="mt-0.5 hidden truncate font-mono text-[8px] lg:text-[9px] uppercase tracking-[0.16em] text-[#64748b] lg:block">{subtitle}</p>
      </div>
    </button>
  );
}

function FeatureBrief({ icon, title, desc }) {
  return (
    <div className="rounded-xl border border-slate-200/60 bg-white/80 p-3.5 backdrop-blur-md transition-all duration-200 hover:border-[#3b82f6]/30 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#3b82f6]/20 bg-[#3b82f6]/10 text-[#3b82f6]">{icon}</span>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#0f172a]">{title}</span>
      </div>
      <p className="text-[12px] leading-relaxed text-[#64748b]">{desc}</p>
    </div>
  );
}

function SideCheck({ label }) {
  return <div className="flex items-center gap-2 text-[13px] font-medium text-[#64748b]"><CheckCircle2 size={13} className="shrink-0 text-emerald-500" />{label}</div>;
}

export function InputField({ label, placeholder, value, onChange, type = "text", required = false, leftIcon, className = "", error = false }) {
  return (
    <div className={`flex w-full flex-col gap-1.5 ${className}`}>
      {label && <FieldLabel>{label}{required && <span className="ml-1 text-[#ef4444]">*</span>}</FieldLabel>}
      <div className="relative">
        {leftIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{leftIcon}</span>}
        <input type={type} value={value} required={required} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
          className={`h-11 w-full rounded-xl border ${error ? "border-red-400 bg-red-50/40 ring-2 ring-red-100" : "border-slate-200 bg-white"} pr-4 text-[14px] font-medium text-[#0f172a] outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 ${leftIcon ? "pl-9" : "pl-4"}`} />
      </div>
      {error && <span className="text-[11px] font-medium text-red-600">Please enter a valid value.</span>}
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder, required = false, maxLength = 400, error = false }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <FieldLabel>{label}{required && <span className="ml-1 text-[#ef4444]">*</span>}</FieldLabel>}
      <textarea required={required} value={value} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className={`min-h-[92px] w-full resize-none rounded-xl border ${error ? "border-red-400 bg-red-50/40 ring-2 ring-red-100" : "border-slate-200 bg-white"} p-4 text-[14px] text-[#0f172a] outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10`} />
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400"><AlignLeft size={11} /> Plain text</span>
        <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">{(value || "").length}/{maxLength}</span>
      </div>
      {error && <span className="text-[11px] font-medium text-red-600">This field is required.</span>}
    </div>
  );
}

export function SelectField({ label, value, onChange, options, suffix = "", leftIcon, className = "", error = false }) {
  return (
    <div className={`flex w-full flex-col gap-1.5 ${className}`}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <div className="relative">
        {leftIcon && <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{leftIcon}</span>}
        <select value={value} onChange={(e) => onChange(e.target.value)}
          className={`h-11 w-full cursor-pointer appearance-none rounded-xl border ${error ? "border-red-400 bg-red-50/40 ring-2 ring-red-100" : "border-slate-200 bg-white"} pr-9 text-[14px] font-medium text-[#0f172a] outline-none transition-all duration-200 focus:border-[#3b82f6] focus:ring-4 focus:ring-[#3b82f6]/10 ${leftIcon ? "pl-9" : "pl-4"}`}>
          {options.map((o) => <option key={o} value={o}>{o}{suffix}</option>)}
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
      </div>
    </div>
  );
}

export function ImageUpload({ label, value, onChange }) {
  const handleFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!["image/jpeg","image/png","image/jpg"].includes(file.type)) { toast.error("Format must be PNG or JPG"); return; }
    if (file.size > 2 * 1024 * 1024) { toast.error("Logo must be under 2MB"); return; }
    const reader = new FileReader();
    reader.onloadend = () => onChange(reader.result);
    reader.readAsDataURL(file);
  };
  return (
    <div className="flex flex-col gap-1.5">
      {label && <FieldLabel>{label}</FieldLabel>}
      <label className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4 transition-all duration-200 hover:border-[#3b82f6] hover:bg-[#3b82f6]/[0.04]">
        {value ? <img src={value} className="h-12 w-12 shrink-0 rounded-lg border border-slate-200 object-cover shadow-sm" alt="Logo preview" /> : <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#3b82f6]/20 bg-[#3b82f6]/10"><ImageIcon size={20} className="text-[#3b82f6]" /></span>}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold text-[#0f172a] transition-colors group-hover:text-[#3b82f6]">{value ? "Change logo" : "Upload brand logo"}</span>
          <span className="mt-0.5 block truncate font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">For NFC stand · PNG or JPG · Max 2MB</span>
        </span>
        <input type="file" accept=".jpg,.jpeg,.png" onChange={handleFile} className="hidden" />
      </label>
    </div>
  );
}

function clampStep(raw) {
  const parsed = parseInt(raw ?? "", 10);
  if (Number.isNaN(parsed)) return 1;
  return Math.min(Math.max(parsed, 1), 2); // 🚀 Max 2 Steps
}

function OnboardingExperience() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") === "pro" ? "pro" : "smart";
  const hasGoogle = searchParams.get("google") === "1" || searchParams.get("google") === "true";
  const initialGoogleLink = searchParams.get("g") || "";
  
  return (
    <>
      <motion.header variants={containerVariants} initial="hidden" animate="show" className="mx-auto mb-10 w-full max-w-3xl text-center sm:mb-14">
        <Reveal><span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-[#3b82f6]"><span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3b82f6] opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3b82f6]" /></span>Onboarding · {plan === "pro" ? "Pro" : "Smart"} Plan</span></Reveal>
        <Reveal><h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0f172a] sm:text-5xl md:text-6xl">Set up your review engine in <span className="font-serif font-normal italic text-[#3b82f6]">under two minutes</span></h1></Reveal>
        <Reveal><p className="mx-auto mt-5 max-w-xl text-[14px] leading-relaxed text-[#64748b] sm:text-[15px] md:text-[16.5px]">Two short steps. We configure your AI Digital Card, link your Google Reviews, and setup your WhatsApp Marketing Hub.</p></Reveal>
        <Reveal>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {[
              {icon:<Star size={13} fill="currentColor" />,text:"⭐ AI Google Reviews"},
              {icon:<Globe size={13} />,text:"💼 AI Digital Card"},
              {icon:<Sparkles size={13} />,text:"🎨 AI Brand Studio"}
            ].map((chip) => <span key={chip.text} className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500"><span className="text-[#eab308]">{chip.icon}</span>{chip.text}</span>)}
          </div>
        </Reveal>
      </motion.header>
      <BasicForm plan={plan} hasGoogle={hasGoogle} initialGoogleLink={initialGoogleLink} />
    </>
  );
}

function ConsoleSkeleton() {
  return (
    <div className="mx-auto flex min-h-[520px] w-full max-w-7xl items-center justify-center rounded-[26px] border border-slate-200/60 bg-white/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur-md">
      <div className="flex flex-col items-center gap-3"><Loader2 size={22} className="animate-spin text-[#3b82f6]" /><p className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-400">Loading console</p></div>
    </div>
  );
}

export default function Page() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#f8fafc] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 12% 6%, rgba(59,130,246,0.10), transparent 55%), radial-gradient(circle at 88% 4%, rgba(234,179,8,0.06), transparent 50%), radial-gradient(circle at 50% 100%, rgba(59,130,246,0.06), transparent 60%)" }} />
        <div className="absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />
      </div>
      <Toaster position="top-center" toastOptions={{ style: { background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", border: "1px solid rgba(226,232,240,0.8)", color: "#0f172a", fontSize: "13px", fontWeight: 600, borderRadius: "12px", boxShadow: "0 20px 60px -15px rgba(0,0,0,0.12)" }, success: { iconTheme: { primary: "#3b82f6", secondary: "#ffffff" } }, error: { iconTheme: { primary: "#ef4444", secondary: "#ffffff" } } }} />
      <Suspense fallback={<ConsoleSkeleton />}><OnboardingExperience /></Suspense>
    </main>
  );
}