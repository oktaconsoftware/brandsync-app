
"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import {
  Loader2,
  Zap,
  Check,Youtube ,RefreshCw,Clock ,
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

import CategorySelector from "../../components/common/CategorySelector"; // Adjust path if you saved it elsewhere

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


const DRAFT_KEY = "brandsync:onboarding:draft:v1";

/* ────────────────────────────────────────────────────────────────
   MAIN COMPONENT
   ──────────────────────────────────────────────────────────────── */
export function BusinessForm ({ plan = "smart", hasGoogle = false, initialGoogleLink = "" }) {
  

  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(null);
  const [validationMsg, setValidationMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [lastSaved, setLastSaved] = useState("Just now");
  const hydrated = useRef(false);
  const [isFetchingGoogle, setIsFetchingGoogle] = useState(false);

const [form, setForm] = useState({
    // 1. Business Info
    businessName: "",
    ownerName: "",
    category: "",
    businessType: "",
    
    // 2. Brand Identity
    logoUrl: "",
    
    // 3. Social Presence
    instagramUrl: "",
    facebookUrl: "",
    youtubeUrl: "",
    websiteUrl: "",
    
    // 4. Primary Contact
    whatsappNumber: "",
    emailAddress: "",
    
    // 5. Location Details
    googleReviewUrl: initialGoogleLink || "", 
    shippingAddress: "",
    city: "",
    state: "",
    shippingPincode: "",
    
    // 6. Description & Hours
    description: "", 
    openTime: "",
    closeTime: "",
    weeklyOff: ""
  });

const lastFetchedUrl = useRef("");

useEffect(() => {
  const url = form.googleReviewUrl;
  
  // 1. Check if the URL is completely empty
  if (!url) return;

  // 2. Check if it looks like a Google link
  if (!url.includes("google") && !url.includes("g.page")) {
    console.log("⏳ Waiting for a valid Google or g.page link...");
    return;
  }

  // 3. Check if we already fetched this exact link
  if (url === lastFetchedUrl.current) {
    console.log("🛑 Already fetched this exact link, skipping.");
    return;
  }

  console.log("✅ Valid Google link detected! Starting 1-second countdown...");

  const timer = setTimeout(async () => {
    setIsFetchingGoogle(true);
    lastFetchedUrl.current = url; 
    console.log("🚀 Fetching data from API now...");

    try {
      const res = await fetch("/api/fetch-google-place", {
        method: "POST",
        body: JSON.stringify({ url })
      });
      const data = await res.json();
      
      console.log("📦 Data received from API:", data);

      if (data.success) {
        set("shippingAddress", data.address || form.shippingAddress);
        set("city", data.city || form.city);
        set("state", data.state || form.state);
        set("shippingPincode", data.pincode || form.shippingPincode);
        if (data.description) set("description", data.description); 
        
        // 🚀 UPGRADED SMART HOURS PARSER 
        if (data.hours && data.hours.length > 0) {
          let parsedOpen = "";
          let parsedClose = "";
          let closedDay = "";

          const formatTo24Hr = (time12h) => {
            const match = time12h.match(/(\d+)(?::(\d+))?\s*(AM|PM)/i);
            if (!match) return "";
            let [_, hours, minutes, period] = match;
            hours = parseInt(hours, 10);
            minutes = minutes || "00";
            if (period.toUpperCase() === "PM" && hours !== 12) hours += 12;
            if (period.toUpperCase() === "AM" && hours === 12) hours = 0;
            return `${hours.toString().padStart(2, "0")}:${minutes}`;
          };

          data.hours.forEach(dayStr => {
            const parts = dayStr.split(/:\s(.+)/); 
            if (parts.length >= 2) {
              const day = parts[0].trim();
              const timeText = parts[1].trim();
              
              if (timeText.toLowerCase() === "closed") {
                closedDay = day; 
              } else if (!parsedOpen) { 
                const times = timeText.split(/[-–—]/).map(t => t.trim()); 
                if (times.length >= 2) {
                  parsedOpen = formatTo24Hr(times[0]);
                  parsedClose = formatTo24Hr(times[1]);
                }
              }
            }
          });

          if (parsedOpen) set("openTime", parsedOpen);
          if (parsedClose) set("closeTime", parsedClose);
          if (closedDay) set("weeklyOff", closedDay);
          
          console.log("🕒 Times set:", { parsedOpen, parsedClose, closedDay });
        }
      }
    } catch (error) {
      console.error("❌ Auto-fetch error:", error);
    } finally {
      setIsFetchingGoogle(false);
    }
  }, 1000);

  return () => clearTimeout(timer); 
}, [form.googleReviewUrl]);

  const set = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }));
    // 🚀 FIX: Instantly clear the error red box when the user starts typing
    setFieldErrors((prev) => ({ ...prev, [key]: false }));
    // Instantly hide the top validation banner too
    setValidationMsg(""); 
  };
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

const handleFinalSubmit = async () => {
    if (loading) return; 
    setValidationMsg("");
    
    setLoading(true);
    
    try {
      const sanitizeUrl = (url) => {
        if (!url) return url;
        const trimmed = url.trim();
        if (/^javascript:/i.test(trimmed)) return ""; 
        if (!/^https?:\/\//i.test(trimmed)) return `https://${trimmed}`;
        return trimmed;
      };
      
      // Check session storage safely
      const pendingSignupRaw = window.sessionStorage.getItem("pending_signup");
      let pendingSignup = null;
      try {
        if (pendingSignupRaw) pendingSignup = JSON.parse(pendingSignupRaw);
      } catch (e) {}

      // Clean payload mapping strictly to your database columns
      const safePayload = {
        businessName: form.businessName ? form.businessName.replace(/[<>]/g, '').trim() : "",
        ownerName: form.ownerName || "",
        category: form.category || "Automotive",
        businessType: form.businessType || "Service Based",
        description: form.description ? form.description.replace(/[<>]/g, '').trim() : "", 
        logoUrl: form.logoUrl || "",
        
        whatsappNumber: form.whatsappNumber || "",
        emailAddress: form.emailAddress || "",
        
        instagramUrl: sanitizeUrl(form.instagramUrl),
        facebookUrl: sanitizeUrl(form.facebookUrl),
        websiteUrl: sanitizeUrl(form.websiteUrl),

        shippingAddress: form.shippingAddress || "",
        city: form.city || "",
        state: form.state || "",
        shippingPincode: form.shippingPincode || "",
        
        googleReviewUrl: sanitizeUrl(form.googleReviewUrl),
        googleMapsUrl: sanitizeUrl(form.googleReviewUrl), // Fallback map link

        openTime: form.openTime || "10:00",
        closeTime: form.closeTime || "21:00",
        
        signupData: pendingSignup,
        hasGoogle: Boolean(form.googleReviewUrl),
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
          await signIn("credentials", {
            email: pendingSignup.email,
            password: pendingSignup.password,
            redirect: false,
          }).catch(() => {});
        }
        window.location.href = "/pricing"; 
        return;
      } else {
        let errorMessage = data.error || "Authentication or setup failed. Please try logging in.";
        toast.error(errorMessage, {
          duration: 6000, 
          position: "top-center",
          style: { minWidth: "300px", fontWeight: "500" }
        });
        setLoading(false);
      }
    } catch (err) { 
      toast.error("Network error: Please check your connection.", {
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
   <div className="w-full px-2 sm:px-4 lg:px-8 py-4 lg:py-8">
      <motion.div 
        initial={{ opacity: 0, y: 26 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.7, ease: EASE }}
        className="mx-auto flex min-h-[640px] w-full max-w-[1400px] flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm sm:min-h-[740px] lg:flex-row"
      >
        {/* ══ LEFT SIDEBAR / MOBILE HEADER (Stepless) ══ */}
        <aside className="relative shrink-0 z-20 w-full lg:w-[300px] xl:w-[340px] border-b lg:border-b-0 lg:border-r border-slate-200/70 bg-slate-50/50">
          <div className="lg:sticky lg:top-0 lg:h-full flex flex-col justify-between p-4 sm:p-5 lg:p-8 overflow-hidden">
            
            {/* Premium Background Textures (Desktop) */}
            <div aria-hidden className="hidden lg:block pointer-events-none absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 0%, rgba(59,130,246,0.08), transparent 55%), radial-gradient(circle at 90% 100%, rgba(234,179,8,0.05), transparent 55%)" }} />
            <div aria-hidden className="hidden lg:block pointer-events-none absolute inset-0 opacity-[0.4] [background-image:radial-gradient(circle,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:18px_18px]" />

            <div className="relative z-10 flex flex-col h-full">
              {/* Header & Brand */}
              <div className="flex items-center justify-between lg:block">
                <img src="/whitebglogo.png" alt="BrandSync" className="h-8 md:h-10 lg:h-12 w-auto object-contain" />
                
                {/* Mobile-Only Status Badge */}
                <div className="lg:hidden inline-flex items-center px-3 py-1 bg-blue-50 text-[#3956BC] border border-blue-100 rounded-full text-[10px] font-extrabold uppercase tracking-widest">
                  Setup Mode
                </div>
              </div>

              {/* Desktop Only: Welcome Instructions */}
              <div className="hidden lg:block space-y-3 mt-8">
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Complete Profile</h2>
                <p className="text-xs font-medium text-slate-500 leading-relaxed">
                  Fill in your business details to generate your AI Website, Digital Card, and Brand Studio assets instantly.
                </p>
              </div>

              {/* Desktop Only: Bottom Summary Box */}
              <div className="hidden lg:block mt-auto pt-8">
                <div className="space-y-3 mb-5 border-t border-slate-200/70 pt-6">
                  <SideCheck label={hasGoogle ? "Google Connected" : "Google Pending"} />
                  <SideCheck label="AI Website Included" />
                  <SideCheck label="Brand Studio Ready" />
                </div>
                <div className="bg-white border border-slate-200/70 rounded-2xl p-4 flex items-center justify-between shadow-sm">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Plan</p>
                    <p className="mt-1 text-xs font-extrabold text-slate-900">BrandSync {plan === "pro" ? "Pro" : "Smart"}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Setup</p>
                    <p className="mt-1 text-xs font-extrabold text-[#3956BC]">&lt; 2 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* ══ RIGHT CONTENT ══ */}
        <section className="relative flex min-w-0 flex-1 flex-col bg-white">
     
          {/* Status bar */}
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 sm:px-8 sm:py-4 bg-white/80 backdrop-blur-md sticky top-0 z-10">
           
            <div className="flex items-center gap-1.5 font-mono text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
              <span className="relative flex h-1.5 w-1.5">
                {lastSaved === "Saving..." ? <><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-500 opacity-75" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" /></> : <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />}
              </span>
              <span>{lastSaved}</span>
            </div>
          </div>

{/* Form Scroll Area */}
          <form onSubmit={(e) => e.preventDefault()} className="flex h-full flex-col">
            <div className="flex flex-1 flex-col overflow-y-auto px-5 py-6 sm:p-8 lg:p-10 hide-scrollbar">
              <div className="w-full pb-2 space-y-8 lg:space-y-10">
                
                <ValidationBanner message={validationMsg} />

                {/* 1. BUSINESS INFO (4 Columns on Desktop) */}
                <Reveal>
                  <SectionLabel icon={<Building2 size={12} />} label="Business Info" badge="Required" />
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mt-4">
                    <InputField label="Business Name" leftIcon={<Building2 size={13} />} value={form.businessName} onChange={(v) => set("businessName", v)} placeholder="Name customers know" required error={!!fieldErrors.businessName} />
                    <InputField label="Owner Name" leftIcon={<User size={13} />} value={form.ownerName} onChange={(v) => set("ownerName", v)} placeholder="Full name" />
                    <div className="flex w-full flex-col gap-1.5">
                      <label className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 ml-1">Category</label>
                      <CategorySelector value={form.category} onChange={(v) => set("category", v)} />
                    </div>
                    {/* Added empty string so it doesn't default to a selection */}
                    <SelectField label="Business Type" leftIcon={<Briefcase size={13} />} value={form.businessType} onChange={(v) => set("businessType", v)} options={["", "Product Based","Service Based","Product & Service Based"]} />
                  </div>
                </Reveal>

                {/* 2. BRAND IDENTITY */}
                <Reveal>
                  <SectionLabel icon={<Sparkles size={12} />} label="Brand Identity" badge="Used in AI Brand Studio" />
                  <div className="mt-4">
                    <ImageUpload label="Brand Logo" value={form.logoUrl} onChange={(v) => set("logoUrl", v)} />
                  </div>
                </Reveal>

                {/* 3. SOCIAL PRESENCE (4 Columns on Desktop inside a Bento Card) */}
                <Reveal>
                  <SectionLabel icon={<Globe size={12} />} label="Social Presence" desc="Connects your AI Digital Card to your social media." />
                  <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:p-5">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                      <InputField label="Instagram" leftIcon={<InstagramGlyph size={13} />} value={form.instagramUrl} onChange={(v) => set("instagramUrl", v)} placeholder="instagram.com/handle" />
                      <InputField label="Facebook" leftIcon={<FacebookGlyph size={13} />} value={form.facebookUrl} onChange={(v) => set("facebookUrl", v)} placeholder="facebook.com/page" />
                      <InputField label="YouTube" leftIcon={<Youtube size={13} className="text-slate-500" />} value={form.youtubeUrl} onChange={(v) => set("youtubeUrl", v)} placeholder="youtube.com/@channel" />
                      <InputField label="Website" leftIcon={<Globe size={13} />} value={form.websiteUrl} onChange={(v) => set("websiteUrl", v)} placeholder="www.yourbusiness.com" />
                    </div>
                  </div>
                </Reveal>

                {/* 4. PRIMARY CONTACT (2 Columns) */}
                <Reveal>
                  <SectionLabel icon={<Phone size={12} />} label="Primary Contact" badge="Required" />
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                    <InputField label="WhatsApp Number" leftIcon={<MessageSquare size={13} />} value={form.whatsappNumber} onChange={(v) => set("whatsappNumber", v)} placeholder="+91 9119422727" required error={!!fieldErrors.whatsappNumber} />                         
                    <InputField label="Email Address" leftIcon={<Mail size={13} />} type="email" value={form.emailAddress} onChange={(v) => set("emailAddress", v)} placeholder="hello@yourbusiness.com" />
                  </div>
                </Reveal>

                {/* 5. BUSINESS ADDRESS & MAGIC LINK */}
                <Reveal>
                  <SectionLabel icon={<MapPin size={12} />} label="Location Details" badge="Required" />
                  
                  {/* Magic Auto-Fill Box */}
                  <div className="mt-4 mb-5 p-4 sm:p-5 rounded-2xl bg-blue-50/40 border border-blue-100/60 relative overflow-hidden transition-all duration-300">
                    {isFetchingGoogle && <div className="absolute top-0 left-0 h-1 bg-[#3956BC] animate-pulse w-full"></div>}
                    <InputField 
                      label="Google Review Link (Auto-Fills Details)" 
                      leftIcon={<Sparkles size={13} className={isFetchingGoogle ? "text-blue-400 animate-pulse" : "text-[#3956BC]"} />} 
                      value={form.googleReviewUrl} 
                      onChange={(v) => set("googleReviewUrl", v)} 
                      placeholder="Paste https://g.page/r/... here" 
                    />
                    <div className="mt-2 flex items-center justify-between">
                       <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#3956BC] ml-1">
                         Paste link to magically fetch your address, city, description & hours
                       </p>
                       {isFetchingGoogle && (
                         <span className="text-[9px] font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1 animate-pulse">
                            <RefreshCw size={10} className="animate-spin" /> Fetching...
                         </span>
                       )}
                    </div>
                  </div>

                  <TextAreaField label="Full Address" value={form.shippingAddress} onChange={(v) => set("shippingAddress", v)} placeholder="Building, street, area…" required maxLength={220} error={!!fieldErrors.shippingAddress} />
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
                    <InputField label="City" value={form.city} onChange={(v) => set("city", v)} placeholder="Mumbai" required error={!!fieldErrors.city} />
                    <InputField label="State" value={form.state} onChange={(v) => set("state", v)} placeholder="Maharashtra" required error={!!fieldErrors.state} />
                    <InputField label="Pincode" leftIcon={<MapPin size={13} />} value={form.shippingPincode} onChange={(v) => set("shippingPincode", v)} placeholder="400001" required error={!!fieldErrors.shippingPincode} />
                  </div>
                </Reveal>

                {/* 6. DESCRIPTION & HOURS */}
                <Reveal>
                  <TextAreaField label="Business Description" value={form.description} onChange={(v) => set("description", v)} placeholder="Tell your customers about your business..." maxLength={500} />
                  
                  <div className="mt-4 p-4 sm:p-5 rounded-2xl border border-slate-100 bg-slate-50">
                    <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-4">
                      <Clock size={12} /> Operating Hours
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      <InputField type="time" label="Opening Time" value={form.openTime || ""} onChange={(v) => set("openTime", v)} />
                      <InputField type="time" label="Closing Time" value={form.closeTime || ""} onChange={(v) => set("closeTime", v)} />
                      
                      <div className="w-full flex flex-col gap-1.5">
                        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 ml-1">
                          Weekly Off
                        </label>
                        <div className="relative">
                          <select 
                            className="w-full p-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#3956BC]/20 text-slate-700 appearance-none cursor-pointer transition-all active:scale-[0.98]"
                            value={form.weeklyOff || ""}
                            onChange={(e) => set("weeklyOff", e.target.value)}
                          >
                            <option value="">Open 7 Days</option>
                            <option value="Monday">Monday</option>
                            <option value="Tuesday">Tuesday</option>
                            <option value="Wednesday">Wednesday</option>
                            <option value="Thursday">Thursday</option>
                            <option value="Friday">Friday</option>
                            <option value="Saturday">Saturday</option>
                            <option value="Sunday">Sunday</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                            <ChevronDown size={14} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* 7. SUBMIT BUTTON SECTION */}
                <div className="pt-6 mt-4 border-t border-slate-100 flex flex-col items-center">
                  <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2, ease: EASE }}>
                    <button 
                      type="button" 
                      onClick={handleFinalSubmit} 
                      disabled={loading} 
                      className="group flex cursor-pointer items-center gap-2 rounded-xl bg-[#0f172a] px-8 py-3.5 text-xs font-bold text-white shadow-xl shadow-slate-900/20 transition-all duration-200 hover:shadow-slate-900/30 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {loading ? (
                        <><Loader2 className="animate-spin" size={16} /> Setting up…</>
                      ) : (
                        <><Zap size={15} fill="currentColor" className="text-amber-400" /> Finish Setup</>
                      )}
                    </button>
                  </motion.div>
                  <div className="flex items-center justify-center gap-1.5 mt-4 text-center">
                    <Lock size={10} className="shrink-0 text-slate-400" />
                    <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
                      Encrypted &amp; stored securely
                    </span>
                  </div>
                </div>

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


export function SectionLabel({ icon, label, badge, desc }) {
  return (
    <div className="mb-4 mt-8 sm:mt-10">
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Premium Icon Box */}
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#3956BC]/20 bg-[#3956BC]/10 text-[#3956BC]">
          {icon}
        </span>
        
        {/* Clean, Non-Uppercase Label */}
        <h3 className="text-[15px] font-extrabold text-slate-900">
          {label}
        </h3>
        
        {/* Soft Pill Badge */}
        {badge && (
          <span className="inline-flex items-center rounded-full border border-amber-200/60 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-600">
            {badge}
          </span>
        )}
      </div>
      
      {/* Subtext Description */}
      {desc && (
        <p className="ml-[38px] mt-1 text-xs font-medium leading-relaxed text-slate-500">
          {desc}
        </p>
      )}
    </div>
  );
}

export function SideCheck({ label }) {
  return (
    <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold text-slate-600">
      <CheckCircle2 size={14} className="shrink-0 text-emerald-500" />
      {label}
    </div>
  );
}

export function InputField({ label, placeholder, value, onChange, type = "text", required = false, leftIcon, className = "", error = false }) {
  return (
    <div className={`flex w-full flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 ml-1">
          {label}{required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}
      <div className="relative group">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#3956BC]">
            {leftIcon}
          </span>
        )}
        <input 
          type={type} 
          value={value} 
          required={required} 
          onChange={(e) => onChange(e.target.value)} 
          placeholder={placeholder}
          className={`w-full p-3.5 rounded-xl border ${
            error ? "border-red-400 bg-red-50/40 ring-4 ring-red-500/10" : "border-slate-200 bg-slate-50"
          } text-sm font-bold text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-[#3956BC] focus:ring-4 focus:ring-[#3956BC]/15 ${leftIcon ? "pl-10" : "pl-4"}`} 
        />
      </div>
      {error && <span className="text-[10px] font-extrabold text-red-500 ml-1 tracking-wide">Please enter a valid value.</span>}
    </div>
  );
}

export function TextAreaField({ label, value, onChange, placeholder, required = false, maxLength = 400, error = false }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 ml-1">
          {label}{required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}
      <textarea 
        required={required} 
        value={value} 
        maxLength={maxLength} 
        onChange={(e) => onChange(e.target.value)} 
        placeholder={placeholder}
        className={`min-h-[100px] w-full resize-none rounded-xl border ${
          error ? "border-red-400 bg-red-50/40 ring-4 ring-red-500/10" : "border-slate-200 bg-slate-50"
        } p-4 text-sm font-bold text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 placeholder:font-medium focus:bg-white focus:border-[#3956BC] focus:ring-4 focus:ring-[#3956BC]/15`} 
      />
      <div className="flex items-center justify-between px-1">
        <span className="flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
          <AlignLeft size={10} /> Plain text
        </span>
        <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
          {(value || "").length}/{maxLength}
        </span>
      </div>
      {error && <span className="text-[10px] font-extrabold text-red-500 ml-1 tracking-wide">This field is required.</span>}
    </div>
  );
}

export function SelectField({ label, value, onChange, options, suffix = "", leftIcon, className = "", error = false }) {
  return (
    <div className={`flex w-full flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#3956BC]">
            {leftIcon}
          </span>
        )}
        <select 
          value={value} 
          onChange={(e) => onChange(e.target.value)}
          className={`w-full p-3.5 cursor-pointer appearance-none rounded-xl border ${
            error ? "border-red-400 bg-red-50/40 ring-4 ring-red-500/10" : "border-slate-200 bg-slate-50"
          } pr-10 text-sm font-bold text-slate-900 outline-none transition-all duration-200 focus:bg-white focus:border-[#3956BC] focus:ring-4 focus:ring-[#3956BC]/15 ${leftIcon ? "pl-10" : "pl-4"}`}
        >
          {options.map((o) => <option key={o} value={o}>{o}{suffix}</option>)}
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#3956BC]" />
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
      {label && (
        <label className="block text-[10px] font-extrabold uppercase tracking-widest text-slate-500 ml-1">
          {label}
        </label>
      )}
      <label className="group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center transition-all duration-200 hover:border-[#3956BC] hover:bg-blue-50/50 active:scale-[0.98]">
        {value ? (
          <img 
            src={value} 
            className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover shadow-sm transition-transform duration-300 group-hover:scale-105" 
            alt="Logo preview" 
          />
        ) : (
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#3956BC]/20 bg-[#3956BC]/10 text-[#3956BC] transition-transform duration-300 group-hover:scale-110">
            <ImageIcon size={22} />
          </span>
        )}
        <span className="flex flex-col items-center gap-1">
          <span className="text-xs font-bold text-slate-900 transition-colors group-hover:text-[#3956BC]">
            {value ? "Click to change logo" : "Upload brand logo"}
          </span>
          <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">
            PNG or JPG · Max 2MB
          </span>
        </span>
        <input type="file" accept=".jpg,.jpeg,.png" onChange={handleFile} className="hidden" />
      </label>
    </div>
  );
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