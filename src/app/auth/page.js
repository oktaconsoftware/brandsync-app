// "use client";

// import React, { useState, useEffect, Suspense } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { signIn } from "next-auth/react";
// import { useRouter, useSearchParams } from "next/navigation";
// import toast, { Toaster } from "react-hot-toast";
// import { ArrowLeft, ArrowRight, Eye, EyeOff, Check, ShieldCheck, Sparkles, Star, Building2, User } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// // ================= ANIMATION VARIANTS =================
// const EASE = [0.22, 0.61, 0.36, 1];
// const containerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } };
// const itemVariants = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

// // ================= SVG ICONS =================
// const GoogleIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
//     <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
//     <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
//     <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
//     <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" />
//   </svg>
// );

// function getStrength(pw) {
//   let score = 0;
//   if (pw.length >= 8) score++;
//   if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
//   if (/\d/.test(pw)) score++;
//   return score;
// }

// function PasswordStrength({ password }) {
//   const score = getStrength(password);
//   const labels = ["Weak", "Weak", "Good", "Strong"];
//   const barColor = score < 2 ? "bg-[#ef4444]" : score < 3 ? "bg-[#eab308]" : "bg-[#3b82f6]";
  
//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 pt-1">
//       <div className="flex gap-1 flex-1">
//         {[0, 1, 2].map((i) => <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i < score ? barColor : "bg-slate-200"}`} />)}
//       </div>
//       <span className="font-mono text-[9px] uppercase tracking-widest text-[#64748b] w-12 text-right">{labels[score]}</span>
//     </motion.div>
//   );
// }

// function AuthContent() {
//   const router = useRouter(); 
//   const searchParams = useSearchParams();
//   const refCode = searchParams?.get("ref") || null;
//   const [mode, setMode] = useState("signin");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [remember, setRemember] = useState(false);
//   const [agreedToTerms, setAgreedToTerms] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // Prevent zooming entirely on mobile devices
//   useEffect(() => {
//     const meta = document.createElement('meta');
//     meta.name = 'viewport';
//     meta.content = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0';
//     document.head.appendChild(meta);
//     return () => { document.head.removeChild(meta); };
//   }, []);

//   // 🚀 RESTORE DRAFT IF USER CLICKED "BACK" FROM ONBOARDING
//   useEffect(() => {
//     try {
//       const pendingRaw = window.sessionStorage.getItem("pending_signup");
//       if (pendingRaw) {
//         const pending = JSON.parse(pendingRaw);
//         setMode("signup");
//         if (pending.email) setEmail(pending.email);
//         if (pending.password) setPassword(pending.password);
//       }
//     } catch (error) {
//       // Ignore corrupted session storage
//     }
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       if (mode === "signup") {
//         const emailLower = email.toLowerCase().trim();
//         if (!emailLower.endsWith("@gmail.com")) {
//           toast.error("Please use a @gmail.com address so Google Login works smoothly later.", { duration: 4000 });
//           setLoading(false);
//           return;
//         }

//         window.sessionStorage.setItem("pending_signup", JSON.stringify({ 
//           email: emailLower, 
//           password, 
//           marketingCode: refCode
//         }));
        
//         toast.success("Details saved. Moving to final setup...");
//         window.location.href = "/onboarding"; 
        
//       } else {
//         // --- SIGN IN MODE ---
//         // 🚀 PASSED REMEMBER STATE HERE
//         const result = await signIn("credentials", { 
//           email, 
//           password, 
//           remember: remember ? "true" : "false",
//           redirect: false 
//         });

//         if (result?.error) throw new Error("Invalid email or password.");
        
//         // 1. Wait a tiny bit for NextAuth to fully write the cookie
//         await new Promise((resolve) => setTimeout(resolve, 200));

//         // 2. Fetch the fresh session to see who just logged in
//         const res = await fetch("/api/auth/session", { cache: "no-store" });
//         const session = await res.json();
        
//         console.log("🚨 ACTIVE SESSION IN AUTH PAGE:", session);
        
//         const role = session?.user?.role;
//         const onboarded = session?.user?.onboarded;

//         // 3. Smart Routing
//         const roleRedirects = {
//           "admin": "/admin",
//           "marketing": "/marketing",
//           "m_manager": "/marketing",
//           "support": "/support",
//           "owner": "/dashboard"
//         };

//         if (!onboarded && role !== "admin" && role !== "marketing" && role !== "m_manager" && role !== "support") {
//           window.location.href = "/onboarding";
//         } else {
//           const destination = roleRedirects[role] || "/dashboard";
//           window.location.href = destination;
//         }
//       }
//     } catch (err) {
//       toast.error(err.message);
//       setLoading(false);
//     }
//   };

//   const handleSocialSignIn = (provider) => {
//     if (refCode) {
//       window.sessionStorage.setItem("pending_ref", refCode); // Save it before leaving for Google!
//     }
//     signIn(provider, { callbackUrl: "/auth/gateway" });
//   };

//   return (
//     <main className="h-[100dvh] w-full bg-[#f8fafc] flex font-['Inter',sans-serif] overflow-hidden selection:bg-[#3b82f6]/20 selection:text-[#0f172a]">
//       <Toaster position="top-center" />

//       {/* LEFT: AUTH FORM */}
//       <div className="w-full lg:w-5/12 h-full overflow-y-auto overflow-x-hidden bg-white flex flex-col relative z-20 shadow-[20px_0_60px_rgba(0,0,0,0.03)] border-r border-slate-200/60">
        
//         {/* Back Button */}
//         <div className="absolute top-4 left-4 md:static md:px-10 xl:px-14 md:pt-6 z-50 shrink-0">
//           <Link href="/" className="inline-flex items-center gap-2 text-[#64748b] hover:text-[#3b82f6] transition-colors group">
//             <div className="p-2 md:p-1.5 bg-white border border-slate-200 rounded-full md:rounded-2xl shadow-sm md:shadow-none group-hover:border-[#3b82f6]/50 group-hover:bg-[#3b82f6]/5 transition-colors">
//               <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
//             </div>
//             <span className="hidden md:inline font-mono text-[10px] tracking-[0.14em] uppercase font-semibold mt-0.5">Back</span>
//           </Link>
//         </div>

//         <div className="flex-1 flex flex-col px-6 md:px-10 xl:px-14 py-10 md:py-12">
          
//           <motion.div variants={containerVariants} initial="hidden" animate="show" className="w-full max-w-[380px] mx-auto my-auto">
//             <motion.div variants={itemVariants}>
//               <Image src="/whitebglogo.png" alt="BrandSync Logo" width={140} height={36} className="mb-6 w-[180px] md:w-[200px] object-contain" />
//             </motion.div>

//             <motion.h1 variants={itemVariants} className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0f172a] leading-[1.08] mb-2">
//               {mode === "signin" ? "Welcome back" : "Create your account"}
//             </motion.h1>
            
//             <motion.p variants={itemVariants} className="text-[13px] md:text-[14px] text-[#64748b] mb-6 leading-relaxed">
//               {mode === "signin" ? "Sign in to access your growth dashboard and AI tools." : "Start automating your marketing with AI."}
//             </motion.p>

//             <motion.div variants={itemVariants} className="flex p-1 bg-slate-100/80 border border-slate-200/60 rounded-2xl mb-6 relative">
//               {["signin", "signup"].map((tab) => (
//                 <button
//                   key={tab}
//                   type="button"
//                   onClick={() => setMode(tab)}
//                   className={`relative flex-1 py-2 text-[14px] md:text-[14px] font-semibold z-10 transition-colors ${mode === tab ? "text-[#0f172a]" : "text-[#64748b] hover:text-[#0f172a]"}`}
//                 >
//                   {tab === "signin" ? "Sign in" : "Sign up"}
//                   {mode === tab && (
//                     <motion.div layoutId="activeTab" className="absolute inset-0 bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-black/5" style={{ zIndex: -1 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} />
//                   )}
//                 </button>
//               ))}
//             </motion.div>

//             <AnimatePresence mode="popLayout">
//               {mode === "signin" && (
//                 <motion.div key="social-group" initial={{ opacity: 0, height: 0, y: -10 }} animate={{ opacity: 1, height: "auto", y: 0 }} exit={{ opacity: 0, height: 0, y: -10 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden flex flex-col">
//                   <div className="grid grid-cols-1 gap-3 mb-5 mt-1">
//                     <button type="button" onClick={() => handleSocialSignIn("google")} className="h-10 md:h-11 w-full flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-[13px] font-semibold text-[#0f172a] shadow-sm">
//                       <GoogleIcon /> Google
//                     </button>
//                   </div>
//                   <div className="flex items-center gap-3 mb-5">
//                     <div className="h-px flex-1 bg-slate-200" />
//                     <span className="font-mono text-[9px] uppercase tracking-[0.14em] font-semibold text-[#64748b] text-center">or email</span>
//                     <div className="h-px flex-1 bg-slate-200" />
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-3.5">
             

//               <div className="space-y-1">
//                 <label htmlFor="email" className="text-[12px] font-semibold text-[#0f172a] block pl-1">Email address</label>
//                 {/* 🚀 Changed to 16px base font for mobile zoom prevention */}
//                 <input 
//                   id="email" 
//                   type="email" 
//                   value={email} 
//                   onChange={(e) => setEmail(e.target.value)} 
//                   required 
//                   className={`w-full h-11 px-4 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[16px] md:text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400`} 
//                   placeholder={mode === "signup" ? "you@gmail.com" : "you@company.com"} 
//                 />
//                 {mode === "signup" && (
//                   <p className="text-[10px] text-[#64748b] ml-1 mt-1 font-medium">
//                     <span className="text-[#3b82f6]">*</span> Must be a @gmail.com address to link Google Reviews
//                   </p>
//                 )}
//               </div>

//               <div className="space-y-1">
//                 <div className="flex justify-between items-center pl-1 pr-1">
//                   <label htmlFor="password" className="text-[12px] font-semibold text-[#0f172a]">Password</label>
//                   {mode === "signin" && <Link href="/forgot-password" className="text-[11px] font-medium text-[#3b82f6] hover:text-blue-600 transition-colors">Forgot password?</Link>}
//                 </div>
//                 <div className="relative">
//                   {/* 🚀 Changed to 16px base font for mobile zoom prevention */}
//                   <input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="w-full h-11 px-4 pr-10 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[16px] md:text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400" placeholder="••••••••" />
//                   <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1">
//                     {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                   </button>
//                 </div>
//                 {mode === "signup" && password.length > 0 && <PasswordStrength password={password} />}
//               </div>

//               {mode === "signin" ? (
//                 <label key="remember-me" className="flex items-center gap-2 pt-1 cursor-pointer select-none group">
//                   <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="w-3.5 h-3.5 rounded border-slate-300 accent-[#3b82f6] cursor-pointer" />
//                   <span className="text-[13px] text-[#64748b] group-hover:text-[#0f172a] transition-colors">Remember me for 30 days</span>
//                 </label>
//               ) : (
//                 <label key="tos-agree" className="flex items-start gap-2 pt-1 cursor-pointer select-none group">
//                   <input type="checkbox" required checked={agreedToTerms} onChange={(e) => setAgreedToTerms(e.target.checked)} className="w-3.5 h-3.5 mt-[3px] rounded border-slate-300 accent-[#3b82f6] shrink-0 cursor-pointer" />
//                   <span className="text-[12px] text-[#64748b] leading-tight">
//                     I agree to the <Link href="/terms" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0f172a] hover:text-[#3b82f6] transition-colors">Terms</Link> and <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0f172a] hover:text-[#3b82f6] transition-colors">Privacy Policy</Link>
//                   </span>
//                 </label>
//               )}

//               <button disabled={loading} className="w-full h-11 md:h-12 mt-2 rounded-2xl text-[14px] font-semibold text-[#ffffff] bg-[#3b82f6] hover:bg-blue-600 transition-all shadow-sm shadow-[#3b82f6]/20 disabled:opacity-50 flex items-center justify-center gap-2 group overflow-hidden relative">
//                 <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
//                   <div className="relative h-full w-8 bg-white/20" />
//                 </div>
//                 <span className="relative z-10">{loading ? (mode === "signin" ? "Signing in…" : "Creating account…") : (mode === "signin" ? "Sign in" : "Create account")}</span>
//                 {!loading && <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />}
//               </button>
//             </motion.form>

//             <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6 pb-4">
//               <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#64748b]"><ShieldCheck size={11} className="text-[#3b82f6]" /> 256-bit encryption</span>
//               <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#64748b]"><Check size={11} className="text-[#3b82f6]" /> SOC 2 Type II</span>
//             </motion.div>
//           </motion.div>
//         </div>
//       </div>

//       {/* RIGHT: MARKETING / DASHBOARD PREVIEW */}
//       <div className="hidden lg:flex lg:w-7/12 lg:h-screen relative overflow-hidden bg-[#f8fafc]">
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
//         <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-[#3b82f6]/10 rounded-full blur-[120px] pointer-events-none" />
//         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#eab308]/5 rounded-full blur-[120px] pointer-events-none" />

//         <div className="relative z-10 flex flex-col justify-between h-full w-full px-14 xl:px-20 py-12 xl:py-14">
//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="max-w-md">
//             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 mb-5">
//               <Sparkles size={14} className="text-[#3b82f6]" />
//               <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">AI-Powered Growth</span>
//             </div>
//             <h2 className="font-display text-4xl xl:text-5xl font-bold text-[#0f172a] leading-[1.08] tracking-tight mb-3">
//               Marketing intelligence,<br /> <span className="font-serif font-normal italic text-[#3b82f6]">powered by AI.</span>
//             </h2>
//             <p className="text-[14.5px] text-[#64748b] leading-relaxed max-w-sm">
//               BrandSync unifies your campaigns, audience insights, and AI content generation into one command center.
//             </p>
//           </motion.div>

//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}>
//             <div className="grid grid-cols-3 divide-x divide-slate-200 mb-6">
//               <div className="pr-4"><div className="font-display text-2xl font-bold text-[#0f172a] tracking-tight">12,000+</div><div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Businesses</div></div>
//               <div className="px-4"><div className="font-display text-2xl font-bold text-[#0f172a] tracking-tight">38M+</div><div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Campaigns</div></div>
//               <div className="pl-4"><div className="font-display text-2xl font-bold text-[#0f172a] flex items-center gap-1.5 tracking-tight">4.9 <Star size={18} className="fill-[#eab308] text-[#eab308]" /></div><div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Avg. Rating</div></div>
//             </div>
//             <div>
//               <div className="font-mono text-[9px] text-[#64748b] tracking-[0.2em] font-semibold uppercase mb-3">Trusted by growth teams at</div>
//               <div className="flex flex-wrap items-center gap-x-8 gap-y-3 opacity-60">
//                 <span className="font-display text-lg font-bold text-[#0f172a] tracking-tight">NORTHPEAK</span>
//                 <span className="font-display text-lg font-bold text-[#0f172a] tracking-tight">VERTICE</span>
//                 <span className="font-display text-lg font-bold text-[#0f172a] tracking-tight">ORBITAL</span>
//                 <span className="font-display text-lg font-bold text-[#0f172a] tracking-tight">FORGE&nbsp;LABS</span>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </main>
//   );
// }

// // Add this at the very bottom of the file!
// export default function AuthPage() {
//   return (
//     <Suspense 
//       fallback={
//         <div className="h-[100dvh] w-full flex items-center justify-center bg-[#f8fafc]">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#3b82f6]"></div>
//         </div>
//       }
//     >
//       <AuthContent />
//     </Suspense>
//   );
// }

"use client";

import React, {
  useState,
  useEffect,
  Suspense,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { signIn } from "next-auth/react";
import {
  useRouter,
  useSearchParams,
} from "next/navigation";
import toast, {
  Toaster,
} from "react-hot-toast";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Check,
  ShieldCheck,
  Sparkles,
  Star,
  User,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";

/* =========================================================
   ANIMATION VARIANTS
========================================================= */

const EASE = [
  0.22,
  0.61,
  0.36,
  1,
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 15,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.6,
      ease: EASE,
    },
  },
};

/* =========================================================
   GOOGLE ICON
========================================================= */

const GoogleIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    aria-hidden="true"
  >
    <path
      fill="#4285F4"
      d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
    />

    <path
      fill="#34A853"
      d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"
    />

    <path
      fill="#FBBC05"
      d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z"
    />

    <path
      fill="#EA4335"
      d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z"
    />
  </svg>
);

/* =========================================================
   PASSWORD STRENGTH
========================================================= */

function getStrength(pw) {
  let score = 0;

  if (pw.length >= 8) {
    score++;
  }

  if (
    /[a-z]/.test(pw) &&
    /[A-Z]/.test(pw)
  ) {
    score++;
  }

  if (/\d/.test(pw)) {
    score++;
  }

  return score;
}

function PasswordStrength({
  password,
}) {
  const score =
    getStrength(password);

  const labels = [
    "Weak",
    "Weak",
    "Good",
    "Strong",
  ];

  const barColor =
    score < 2
      ? "bg-[#ef4444]"
      : score < 3
        ? "bg-[#eab308]"
        : "bg-[#3b82f6]";

  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      className="flex items-center gap-2 pt-1"
    >
      <div className="flex flex-1 gap-1">
        {[0, 1, 2].map(
          (i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i < score
                  ? barColor
                  : "bg-slate-200"
              }`}
            />
          )
        )}
      </div>

      <span className="w-12 text-right font-mono text-[9px] uppercase tracking-widest text-[#64748b]">
        {labels[score]}
      </span>
    </motion.div>
  );
}

/* =========================================================
   AUTH CONTENT
========================================================= */

function AuthContent() {
  const router =
    useRouter();

  const searchParams =
    useSearchParams();

  const refCode =
    searchParams?.get("ref") ||
    null;

  const [mode, setMode] =
    useState("signin");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);

  const [remember, setRemember] =
    useState(false);

  const [
    agreedToTerms,
    setAgreedToTerms,
  ] = useState(false);

  const [loading, setLoading] =
    useState(false);

  /* =========================================================
     MOBILE VIEWPORT
  ========================================================= */

  useEffect(() => {
    const meta =
      document.createElement(
        "meta"
      );

    meta.name = "viewport";

    meta.content =
      "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0";

    document.head.appendChild(
      meta
    );

    return () => {
      if (
        document.head.contains(
          meta
        )
      ) {
        document.head.removeChild(
          meta
        );
      }
    };
  }, []);

  /* =========================================================
     RESTORE SIGNUP DRAFT
  ========================================================= */

  useEffect(() => {
    try {
      const pendingRaw =
        window.sessionStorage.getItem(
          "pending_signup"
        );

      if (!pendingRaw) {
        return;
      }

      const pending =
        JSON.parse(
          pendingRaw
        );

      setMode("signup");

      if (pending?.email) {
        setEmail(
          pending.email
        );
      }

      if (pending?.password) {
        setPassword(
          pending.password
        );
      }
    } catch (error) {
      console.warn(
        "PENDING_SIGNUP_RESTORE_ERROR:",
        error
      );
    }
  }, []);

  /* =========================================================
     HANDLE GOOGLE CALLBACK RESULT
     
     Auth.js callback can redirect to:
     
     /auth?google_not_registered=1&email=...
     
     or:
     
     /auth?google_error=...
  ========================================================= */

  useEffect(() => {
    const googleNotRegistered =
      searchParams?.get(
        "google_not_registered"
      );

    const googleEmail =
      searchParams?.get(
        "email"
      );

    const googleError =
      searchParams?.get(
        "google_error"
      );

    if (
      googleNotRegistered ===
      "1"
    ) {
      /*
       * Automatically move user to signup.
       */
      setMode("signup");

      /*
       * Google returned email.
       */
      if (googleEmail) {
        setEmail(
          googleEmail
        );
      }

      /*
       * Google account is not currently
       * registered in BrandSync.
       */
      toast.error(
        "This Google email is not registered in BrandSync. Please create an account first.",
        {
          duration: 5000,
          position: "top-center",
        }
      );

      return;
    }

    if (
      googleError ===
      "login_failed"
    ) {
      toast.error(
        "Google login could not be completed. Please try again.",
        {
          duration: 4000,
          position: "top-center",
        }
      );

      return;
    }

    if (
      googleError ===
      "no_email"
    ) {
      toast.error(
        "Google did not provide an email address.",
        {
          duration: 4000,
          position: "top-center",
        }
      );

      return;
    }

    if (
      googleError ===
      "callback"
    ) {
      toast.error(
        "Google authentication could not be completed.",
        {
          duration: 4000,
          position: "top-center",
        }
      );
    }
  }, [
    searchParams,
  ]);

  /* =========================================================
     SUBMIT
  ========================================================= */

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      if (loading) {
        return;
      }

      setLoading(true);

      try {
        /* ===================================================
           SIGNUP
        =================================================== */

        if (
          mode === "signup"
        ) {
          const emailLower =
            email
              .toLowerCase()
              .trim();

          if (
            !emailLower.endsWith(
              "@gmail.com"
            )
          ) {
            toast.error(
              "Please use a @gmail.com address so Google Login works smoothly later.",
              {
                duration: 4000,
              }
            );

            setLoading(false);

            return;
          }

          if (
            password.length < 8
          ) {
            toast.error(
              "Password must be at least 8 characters.",
              {
                duration: 4000,
              }
            );

            setLoading(false);

            return;
          }

          if (
            !agreedToTerms
          ) {
            toast.error(
              "Please agree to the Terms and Privacy Policy.",
              {
                duration: 4000,
              }
            );

            setLoading(false);

            return;
          }

          /*
           * Keep the signup information locally until
           * onboarding completes the business setup.
           *
           * Business name is intentionally NOT collected
           * here.
           */
          window.sessionStorage.setItem(
            "pending_signup",
            JSON.stringify({
              email:
                emailLower,

              password,

              marketingCode:
                refCode,
            })
          );

          toast.success(
            "Details saved. Moving to final setup...",
            {
              duration: 2200,
            }
          );

          window.location.href =
            "/onboarding";

          return;
        }

        /* ===================================================
           SIGN IN
        =================================================== */

        const result =
          await signIn(
            "credentials",
            {
              email:
                email
                  .trim(),

              password,

              remember:
                remember
                  ? "true"
                  : "false",

              redirect:
                false,
            }
          );

        if (
          result?.error
        ) {
          throw new Error(
            "Invalid email or password."
          );
        }

        /*
         * Give Auth.js time to write the session
         * cookie before reading it.
         */
        await new Promise(
          (resolve) =>
            setTimeout(
              resolve,
              200
            )
        );

        const res =
          await fetch(
            "/api/auth/session",
            {
              cache:
                "no-store",
            }
          );

        if (!res.ok) {
          throw new Error(
            "Unable to load your session. Please try again."
          );
        }

        const session =
          await res.json();

        console.log(
          "🚨 ACTIVE SESSION IN AUTH PAGE:",
          session
        );

        const role =
          session?.user?.role;

        const onboarded =
          session?.user
            ?.onboarded;

        /* =================================================
           ROLE ROUTING
        ================================================= */

        const roleRedirects =
          {
            admin: "/admin",

            marketing:
              "/marketing",

            m_manager:
              "/marketing",

            support:
              "/support",

            owner:
              "/dashboard",
          };

        /*
         * Owner who hasn't completed onboarding.
         */
        if (
          !onboarded &&
          role !== "admin" &&
          role !== "marketing" &&
          role !== "m_manager" &&
          role !== "support"
        ) {
          window.location.href =
            "/onboarding";

          return;
        }

        const destination =
          roleRedirects[
            role
          ] ||
          "/dashboard";

        window.location.href =
          destination;
      } catch (err) {
        console.error(
          "AUTH_SUBMIT_ERROR:",
          err
        );

        toast.error(
          err?.message ||
            "Unable to complete authentication.",
          {
            duration: 4000,
          }
        );

        setLoading(false);
      }
    };

  /* =========================================================
     GOOGLE SIGN IN
  ========================================================= */

  const handleSocialSignIn =
    async (
      provider
    ) => {
      if (loading) {
        return;
      }

      try {
        /*
         * Preserve referral code.
         */
        if (refCode) {
          window.sessionStorage.setItem(
            "pending_ref",
            refCode
          );
        }

        setLoading(true);

        /*
         * Auth.js will use:
         *
         * /api/auth/callback/google
         *
         * The signIn callback on the server checks whether
         * the Google email already exists in the BrandSync
         * users table.
         *
         * Existing user:
         *   → /auth/gateway
         *
         * New Google email:
         *   → /auth?google_not_registered=1&email=...
         */
        await signIn(
          provider,
          {
            callbackUrl:
              "/auth/gateway",
          }
        );
      } catch (error) {
        console.error(
          "GOOGLE_SIGNIN_START_ERROR:",
          error
        );

        toast.error(
          "Unable to start Google login. Please try again.",
          {
            duration: 4000,
          }
        );

        setLoading(false);
      }
    };

  return (
    <main className="h-[100dvh] w-full overflow-hidden bg-[#f8fafc] font-['Inter',sans-serif] text-[#0f172a] selection:bg-[#3b82f6]/20 selection:text-[#0f172a]">
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            borderRadius:
              "14px",
            fontSize:
              "13px",
            fontWeight:
              600,
          },
        }}
      />

      {/* =====================================================
          LEFT: AUTH FORM
      ===================================================== */}

      <div className="relative z-20 flex h-full w-full flex-col overflow-x-hidden overflow-y-auto border-r border-slate-200/60 bg-white shadow-[20px_0_60px_rgba(0,0,0,0.03)] lg:w-5/12">

        {/* ===================================================
            BACK BUTTON
        =================================================== */}

        <div className="absolute left-4 top-4 z-50 shrink-0 md:static md:px-10 md:pt-6 xl:px-14">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-[#64748b] transition-colors hover:text-[#3b82f6]"
          >
            <div className="rounded-full border border-slate-200 bg-white p-2 shadow-sm transition-colors group-hover:border-[#3b82f6]/50 group-hover:bg-[#3b82f6]/5 md:rounded-2xl md:p-1.5 md:shadow-none">
              <ArrowLeft
                size={16}
                className="transition-transform group-hover:-translate-x-0.5"
              />
            </div>

            <span className="mt-0.5 hidden font-mono text-[10px] font-semibold uppercase tracking-[0.14em] md:inline">
              Back
            </span>
          </Link>
        </div>

        <div className="flex flex-1 flex-col px-6 py-10 md:px-10 md:py-12 xl:px-14">
          <motion.div
            variants={
              containerVariants
            }
            initial="hidden"
            animate="show"
            className="my-auto w-full max-w-[380px] mx-auto"
          >

            {/* =================================================
                LOGO
            ================================================= */}

            <motion.div
              variants={
                itemVariants
              }
            >
              <Image
                src="/whitebglogo.png"
                alt="BrandSync Logo"
                width={140}
                height={36}
                priority
                className="mb-6 w-[180px] object-contain md:w-[200px]"
              />
            </motion.div>

            {/* =================================================
                TITLE
            ================================================= */}

            <motion.h1
              variants={
                itemVariants
              }
              className="mb-2 font-display text-2xl font-bold leading-[1.08] tracking-tight text-[#0f172a] md:text-3xl"
            >
              {mode ===
              "signin"
                ? "Welcome back"
                : "Create your account"}
            </motion.h1>

            <motion.p
              variants={
                itemVariants
              }
              className="mb-6 text-[13px] leading-relaxed text-[#64748b] md:text-[14px]"
            >
              {mode ===
              "signin"
                ? "Sign in to access your growth dashboard and AI tools."
                : "Create your account and complete your business setup."}
            </motion.p>

            {/* =================================================
                SIGN IN / SIGN UP TABS
            ================================================= */}

            <motion.div
              variants={
                itemVariants
              }
              className="relative mb-6 flex rounded-2xl border border-slate-200/60 bg-slate-100/80 p-1"
            >
              {[
                "signin",
                "signup",
              ].map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() =>
                      setMode(
                        tab
                      )
                    }
                    className={`relative z-10 flex-1 py-2 text-[14px] font-semibold transition-colors ${
                      mode === tab
                        ? "text-[#0f172a]"
                        : "text-[#64748b] hover:text-[#0f172a]"
                    }`}
                  >
                    {tab ===
                    "signin"
                      ? "Sign in"
                      : "Sign up"}

                    {mode ===
                      tab && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 -z-10 rounded-2xl border border-black/5 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                        }}
                      />
                    )}
                  </button>
                )
              )}
            </motion.div>

            {/* =================================================
                GOOGLE SIGN IN
            ================================================= */}

            <AnimatePresence mode="popLayout">
              {mode ===
                "signin" && (
                <motion.div
                  key="social-group"
                  initial={{
                    opacity: 0,
                    height: 0,
                    y: -10,
                  }}
                  animate={{
                    opacity: 1,
                    height: "auto",
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                    y: -10,
                  }}
                  transition={{
                    duration: 0.3,
                    ease: EASE,
                  }}
                  className="flex flex-col overflow-hidden"
                >
                  <div className="mb-5 mt-1 grid grid-cols-1 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        handleSocialSignIn(
                          "google"
                        )
                      }
                      disabled={
                        loading
                      }
                      className="flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white text-[13px] font-semibold text-[#0f172a] shadow-sm transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 md:h-11"
                    >
                      <GoogleIcon />
                      {loading
                        ? "Opening Google..."
                        : "Google"}
                    </button>
                  </div>

                  <div className="mb-5 flex items-center gap-3">
                    <div className="h-px flex-1 bg-slate-200" />

                    <span className="text-center font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#64748b]">
                      or email
                    </span>

                    <div className="h-px flex-1 bg-slate-200" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* =================================================
                AUTH FORM
            ================================================= */}

            <motion.form
              variants={
                itemVariants
              }
              onSubmit={
                handleSubmit
              }
              className="space-y-3.5"
            >

              {/* =================================================
                  EMAIL
              ================================================= */}

              <div className="space-y-1">
                <label
                  htmlFor="email"
                  className="block pl-1 text-[12px] font-semibold text-[#0f172a]"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  required
                  autoComplete="email"
                  className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 text-[16px] text-[#0f172a] shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 md:text-[14px]"
                  placeholder={
                    mode ===
                    "signup"
                      ? "you@gmail.com"
                      : "you@company.com"
                  }
                />

                {mode ===
                  "signup" && (
                  <p className="ml-1 mt-1 text-[10px] font-medium text-[#64748b]">
                    <span className="text-[#3b82f6]">
                      *
                    </span>{" "}
                    Use a @gmail.com address to connect Google services.
                  </p>
                )}
              </div>

              {/* =================================================
                  PASSWORD
              ================================================= */}

              <div className="space-y-1">
                <div className="flex items-center justify-between pl-1 pr-1">
                  <label
                    htmlFor="password"
                    className="text-[12px] font-semibold text-[#0f172a]"
                  >
                    Password
                  </label>

                  {mode ===
                    "signin" && (
                    <Link
                      href="/forgot-password"
                      className="text-[11px] font-medium text-[#3b82f6] transition-colors hover:text-blue-600"
                    >
                      Forgot password?
                    </Link>
                  )}
                </div>

                <div className="relative">
                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={
                      password
                    }
                    onChange={(e) =>
                      setPassword(
                        e.target
                          .value
                      )
                    }
                    required
                    minLength={8}
                    autoComplete={
                      mode ===
                      "signup"
                        ? "new-password"
                        : "current-password"
                    }
                    className="h-11 w-full rounded-2xl border border-slate-200 bg-white px-4 pr-10 text-[16px] text-[#0f172a] shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 md:text-[14px]"
                    placeholder="••••••••"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (s) =>
                          !s
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff
                        size={
                          16
                        }
                      />
                    ) : (
                      <Eye
                        size={
                          16
                        }
                      />
                    )}
                  </button>
                </div>

                {mode ===
                  "signup" &&
                  password.length >
                    0 && (
                  <PasswordStrength
                    password={
                      password
                    }
                  />
                )}
              </div>

              {/* =================================================
                  REMEMBER ME / TERMS
              ================================================= */}

              {mode ===
              "signin" ? (
                <label className="group flex cursor-pointer select-none items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    checked={
                      remember
                    }
                    onChange={(e) =>
                      setRemember(
                        e.target
                          .checked
                      )
                    }
                    className="h-3.5 w-3.5 cursor-pointer rounded border-slate-300 accent-[#3b82f6]"
                  />

                  <span className="text-[13px] text-[#64748b] transition-colors group-hover:text-[#0f172a]">
                    Remember me for 30 days
                  </span>
                </label>
              ) : (
                <label className="group flex cursor-pointer select-none items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={
                      agreedToTerms
                    }
                    onChange={(e) =>
                      setAgreedToTerms(
                        e.target
                          .checked
                      )
                    }
                    className="mt-[3px] h-3.5 w-3.5 shrink-0 cursor-pointer rounded border-slate-300 accent-[#3b82f6]"
                  />

                  <span className="text-[12px] leading-tight text-[#64748b]">
                    I agree to the{" "}
                    <Link
                      href="/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0f172a] transition-colors hover:text-[#3b82f6]"
                    >
                      Terms
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0f172a] transition-colors hover:text-[#3b82f6]"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </label>
              )}

              {/* =================================================
                  SUBMIT BUTTON
              ================================================= */}

              <button
                type="submit"
                disabled={
                  loading
                }
                className="group relative mt-2 flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[#3b82f6] text-[14px] font-semibold text-white shadow-sm shadow-[#3b82f6]/20 transition-all hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50 md:h-12"
              >
                <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                  <div className="relative h-full w-8 bg-white/20" />
                </div>

                <span className="relative z-10">
                  {loading
                    ? mode ===
                      "signin"
                      ? "Signing in…"
                      : "Creating account…"
                    : mode ===
                        "signin"
                      ? "Sign in"
                      : "Create account"}
                </span>

                {!loading && (
                  <ArrowRight
                    size={16}
                    className="relative z-10 transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>
            </motion.form>

            {/* =================================================
                SECURITY
            ================================================= */}

            <motion.div
              variants={
                itemVariants
              }
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pb-4 pt-6"
            >
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#64748b]">
                <ShieldCheck
                  size={11}
                  className="text-[#3b82f6]"
                />
                256-bit encryption
              </span>

              <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#64748b]">
                <Check
                  size={11}
                  className="text-[#3b82f6]"
                />
                SOC 2 Type II
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* =====================================================
          RIGHT: MARKETING / DASHBOARD PREVIEW
      ===================================================== */}

      <div className="relative hidden h-screen w-7/12 overflow-hidden bg-[#f8fafc] lg:flex">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <div className="pointer-events-none absolute -right-32 -top-32 h-[600px] w-[600px] rounded-full bg-[#3b82f6]/10 blur-[120px]" />

        <div className="pointer-events-none absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-[#eab308]/5 blur-[120px]" />

        <div className="relative z-10 flex h-full w-full flex-col justify-between px-14 py-12 xl:px-20 xl:py-14">

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: EASE,
            }}
            className="max-w-md"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/20 bg-[#3b82f6]/10 px-3 py-1.5">
              <Sparkles
                size={14}
                className="text-[#3b82f6]"
              />

              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">
                AI-Powered Growth
              </span>
            </div>

            <h2 className="mb-3 font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0f172a] xl:text-5xl">
              Marketing
              intelligence,
              <br />
              <span className="font-serif font-normal italic text-[#3b82f6]">
                powered by AI.
              </span>
            </h2>

            <p className="max-w-sm text-[14.5px] leading-relaxed text-[#64748b]">
              BrandSync unifies your
              campaigns, audience insights,
              and AI content generation into
              one command center.
            </p>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: EASE,
              delay: 0.2,
            }}
          >
            <div className="mb-6 grid grid-cols-3 divide-x divide-slate-200">
              <div className="pr-4">
                <div className="font-display text-2xl font-bold tracking-tight text-[#0f172a]">
                  12,000+
                </div>

                <div className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#64748b]">
                  Businesses
                </div>
              </div>

              <div className="px-4">
                <div className="font-display text-2xl font-bold tracking-tight text-[#0f172a]">
                  38M+
                </div>

                <div className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#64748b]">
                  Campaigns
                </div>
              </div>

              <div className="pl-4">
                <div className="flex items-center gap-1.5 font-display text-2xl font-bold tracking-tight text-[#0f172a]">
                  4.9

                  <Star
                    size={18}
                    className="fill-[#eab308] text-[#eab308]"
                  />
                </div>

                <div className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#64748b]">
                  Avg. Rating
                </div>
              </div>
            </div>

            <div>
              <div className="mb-3 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#64748b]">
                Trusted by growth teams at
              </div>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 opacity-60">
                <span className="font-display text-lg font-bold tracking-tight text-[#0f172a]">
                  NORTHPEAK
                </span>

                <span className="font-display text-lg font-bold tracking-tight text-[#0f172a]">
                  VERTICE
                </span>

                <span className="font-display text-lg font-bold tracking-tight text-[#0f172a]">
                  ORBITAL
                </span>

                <span className="font-display text-lg font-bold tracking-tight text-[#0f172a]">
                  FORGE&nbsp;LABS
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-[100dvh] w-full items-center justify-center bg-[#f8fafc]">
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-[#3b82f6]" />
        </div>
      }
    >
      <AuthContent />
    </Suspense>
  );
}