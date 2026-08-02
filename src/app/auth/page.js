
// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { signIn } from "next-auth/react";
// import toast, { Toaster } from "react-hot-toast";
// import {
//   ArrowLeft,
//   ArrowRight,
//   Eye,
//   EyeOff,
//   Check,
//   ShieldCheck,
//   Sparkles,
//   Star,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// // ================= ANIMATION VARIANTS =================
// const EASE = [0.22, 0.61, 0.36, 1];

// const containerVariants = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
// };

// const itemVariants = {
//   hidden: { opacity: 0, y: 15 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
// };

// // ================= SVG ICONS =================
// const GoogleIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
//     <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
//     <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
//     <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
//     <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" />
//   </svg>
// );


// // ================= PASSWORD STRENGTH =================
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
//         {[0, 1, 2].map((i) => (
//           <div
//             key={i}
//             className={`h-1 flex-1 rounded-full transition-colors ${i < score ? barColor : "bg-slate-200"}`}
//           />
//         ))}
//       </div>
//       <span className="font-mono text-[9px] uppercase tracking-widest text-[#64748b] w-12 text-right">
//         {labels[score]}
//       </span>
//     </motion.div>
//   );
// }

// // ================= COMPONENT =================
// export default function AuthPage() {
//   const [mode, setMode] = useState("signin");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [remember, setRemember] = useState(false);
//   const [agreedToTerms, setAgreedToTerms] = useState(false);
//   const [loading, setLoading] = useState(false);

// const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       if (mode === "signup") {
//         // 🚀 DEFERRED CREATION: Don't call API. Save to sessionStorage.
//         window.sessionStorage.setItem("pending_signup", JSON.stringify({ name, email, password }));
        
//         toast.success("Details saved. Moving to final setup...");
//         window.location.href = "/onboarding"; 
        
//       } else {
//         // Normal Sign In
//         const result = await signIn("credentials", {
//           email,
//           password,
//           redirect: false,
//         });

//         if (result?.error) throw new Error("Invalid email or password.");
//         window.location.href = "/dashboard";
//       }
//     } catch (err) {
//       toast.error(err.message);
//       setLoading(false);
//     }
//   };

//   const handleSocialSignIn = (provider) => {
//     signIn(provider);
//   };

//   return (
//     <main className="h-[100dvh] w-full bg-[#f8fafc] flex font-['Inter',sans-serif] overflow-hidden selection:bg-[#3b82f6]/20 selection:text-[#0f172a]">
//       <Toaster position="top-center" />

//       {/* ================= LEFT: AUTH FORM ================= */}
//       <div className="w-full lg:w-5/12 h-full overflow-y-auto sm:overflow-hidden overflow-x-hidden bg-white flex flex-col relative z-20 shadow-[20px_0_60px_rgba(0,0,0,0.03)] border-r border-slate-200/60">
        
//         {/* Floating Back Button */}
//         <div className="absolute top-4 left-4 md:static md:px-10 xl:px-14 md:pt-6 z-50">
//           <Link href="/" className="inline-flex items-center gap-2 text-[#64748b] hover:text-[#3b82f6] transition-colors group">
//             <div className="p-2 md:p-1.5 bg-white border border-slate-200 rounded-full md:rounded-2xl shadow-sm md:shadow-none group-hover:border-[#3b82f6]/50 group-hover:bg-[#3b82f6]/5 transition-colors">
//               <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
//             </div>
//             <span className="hidden md:inline font-mono text-[10px] tracking-[0.14em] uppercase font-semibold mt-0.5">Back</span>
//           </Link>
//         </div>

//         {/* Form Container (Compressed vertical spacing to avoid scroll) */}
//         <div className="flex-1 flex flex-col justify-center px-6 md:px-10 xl:px-14 py-6 md:py-2">
//           <motion.div 
//             variants={containerVariants}
//             initial="hidden"
//             animate="show"
//             className="w-full max-w-[380px] mx-auto"
//           >
//             <motion.div variants={itemVariants}>
//               <Image 
//                 src="/whitebglogo.png" 
//                 alt="BrandSync Logo" 
//                 width={140} 
//                 height={36} 
//                 className="mb-6 w-[180px] md:w-[200px] object-contain" 
//               />
//             </motion.div>

//             <motion.h1 variants={itemVariants} className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0f172a] leading-[1.08] mb-2">
//               {mode === "signin" ? "Welcome back" : "Create your account"}
//             </motion.h1>
            
//             <motion.p variants={itemVariants} className="text-[13px] md:text-[14px] text-[#64748b] mb-6 leading-relaxed">
//               {mode === "signin"
//                 ? "Sign in to access your growth dashboard and AI tools."
//                 : "Start automating your marketing with AI — free for 14 days."}
//             </motion.p>

//             {/* Segmented Control */}
//             <motion.div variants={itemVariants} className="flex p-1 bg-slate-100/80 border border-slate-200/60 rounded-2xl mb-6 relative">
//               {["signin", "signup"].map((tab) => (
//                 <button
//                   key={tab}
//                   type="button"
//                   onClick={() => setMode(tab)}
//                   className={`relative flex-1 py-2 text-[14px] md:text-[14px] font-semibold z-10 transition-colors ${
//                     mode === tab ? "text-[#0f172a]" : "text-[#64748b] hover:text-[#0f172a]"
//                   }`}
//                 >
//                   {tab === "signin" ? "Sign in" : "Sign up"}
//                   {mode === tab && (
//                     <motion.div
//                       layoutId="activeTab"
//                       className="absolute inset-0 bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-black/5"
//                       style={{ zIndex: -1 }}
//                       transition={{ type: "spring", stiffness: 400, damping: 25 }}
//                     />
//                   )}
//                 </button>
//               ))}
//             </motion.div>

//          {/* Social Buttons & Divider (Only visible on Sign In) */}
//             <AnimatePresence mode="popLayout">
//               {mode === "signin" && (
//                 <motion.div
//                   key="social-group"
//                   initial={{ opacity: 0, height: 0, y: -10 }}
//                   animate={{ opacity: 1, height: "auto", y: 0 }}
//                   exit={{ opacity: 0, height: 0, y: -10 }}
//                   transition={{ duration: 0.3, ease: EASE }}
//                   className="overflow-hidden flex flex-col"
//                 >
//                   {/* Social Buttons */}
//                   <div className="grid grid-cols-1 gap-3 mb-5 mt-1">
//                     <button
//                       type="button"
//                       onClick={() => handleSocialSignIn("google")}
//                       className="h-10 md:h-11 w-full flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-[13px] font-semibold text-[#0f172a] shadow-sm"
//                     >
//                       <GoogleIcon /> Google
//                     </button>
//                   </div>

//                   {/* Divider */}
//                   <div className="flex items-center gap-3 mb-5">
//                     <div className="h-px flex-1 bg-slate-200" />
//                     <span className="font-mono text-[9px] uppercase tracking-[0.14em] font-semibold text-[#64748b] text-center">or email</span>
//                     <div className="h-px flex-1 bg-slate-200" />
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             {/* Form */}
//             <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-3.5">
//               <AnimatePresence mode="popLayout">
//                 {mode === "signup" && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -10, height: 0 }}
//                     animate={{ opacity: 1, y: 0, height: "auto" }}
//                     exit={{ opacity: 0, y: -10, height: 0 }}
//                     className="space-y-1 overflow-hidden"
//                   >
//                     <label htmlFor="name" className="text-[12px] font-semibold text-[#0f172a] block pl-1">
//                       Full name
//                     </label>
//                     <input
//                       id="name"
//                       type="text"
//                       value={name}
//                       onChange={(e) => setName(e.target.value)}
//                       required
//                       maxLength={50}
//                       className="w-full h-11 px-4 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400"
//                       placeholder="John Doe"
//                     />
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               <div className="space-y-1">
//                 <label htmlFor="email" className="text-[12px] font-semibold text-[#0f172a] block pl-1">
//                   Email address
//                 </label>
//                 <input
//                   id="email"
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   className="w-full h-11 px-4 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400"
//                   placeholder="you@company.com"
//                 />
//               </div>

//               <div className="space-y-1">
//                 <div className="flex justify-between items-center pl-1 pr-1">
//                   <label htmlFor="password" className="text-[12px] font-semibold text-[#0f172a]">
//                     Password
//                   </label>
//                   {mode === "signin" && (
//                     <Link href="/forgot-password" className="text-[11px] font-medium text-[#3b82f6] hover:text-blue-600 transition-colors">
//                       Forgot password?
//                     </Link>
//                   )}
//                 </div>
//                 <div className="relative">
//                   <input
//                     id="password"
//                     type={showPassword ? "text" : "password"}
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                     minLength={8}
//                     className="w-full h-11 px-4 pr-10 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400"
//                     placeholder="••••••••"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword((s) => !s)}
//                     className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
//                   >
//                     {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
//                   </button>
//                 </div>
//                 {mode === "signup" && password.length > 0 && <PasswordStrength password={password} />}
//               </div>

//              {mode === "signin" ? (
//   <label key="remember-me" className="flex items-center gap-2 pt-1 cursor-pointer select-none group">
//     <input
//       type="checkbox"
//       checked={remember}
//       onChange={(e) => setRemember(e.target.checked)}
//       className="w-3.5 h-3.5 rounded border-slate-300 accent-[#3b82f6] cursor-pointer"
//     />
//     <span className="text-[13px] text-[#64748b] group-hover:text-[#0f172a] transition-colors">
//       Remember me for 30 days
//     </span>
//   </label>
// ) : (
//   <label key="tos-agree" className="flex items-start gap-2 pt-1 cursor-pointer select-none group">
//     <input
//       type="checkbox"
//       required
//       checked={agreedToTerms}
//       onChange={(e) => setAgreedToTerms(e.target.checked)}
//       className="w-3.5 h-3.5 mt-[3px] rounded border-slate-300 accent-[#3b82f6] shrink-0 cursor-pointer"
//     />
//     <span className="text-[12px] text-[#64748b] leading-tight">
//       I agree to the{" "}
//       <Link href="/terms" className="font-semibold text-[#0f172a] hover:text-[#3b82f6] transition-colors">Terms</Link>
//       {" "}and{" "}
//       <Link href="/privacy" className="font-semibold text-[#0f172a] hover:text-[#3b82f6] transition-colors">Privacy Policy</Link>
//     </span>
//   </label>
// )}

//               {/* Submit Button */}
//               <button
//                 disabled={loading}
//                 className="w-full h-11 md:h-12 mt-2 rounded-2xl text-[14px] font-semibold text-[#ffffff] bg-[#3b82f6] hover:bg-blue-600 transition-all shadow-sm shadow-[#3b82f6]/20 disabled:opacity-50 flex items-center justify-center gap-2 group overflow-hidden relative"
//               >
//                 <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
//                   <div className="relative h-full w-8 bg-white/20" />
//                 </div>
                
//                 <span className="relative z-10">
//                   {loading
//                     ? mode === "signin"
//                       ? "Signing in…"
//                       : "Creating account…"
//                     : mode === "signin"
//                     ? "Sign in"
//                     : "Create account"}
//                 </span>
//                 {!loading && <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />}
//               </button>
//             </motion.form>

//             <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6">
//               <span className="flex items-center gap-1.5 font-mono text-[10px]  font-semibold text-[#64748b]">
//                 <ShieldCheck size={11} className="text-[#3b82f6]" /> 256-bit encryption
//               </span>
//               <span className="flex items-center gap-1.5 font-mono text-[10px]  font-semibold text-[#64748b]">
//                 <Check size={11} className="text-[#3b82f6]" /> SOC 2 Type II
//               </span>
//             </motion.div>
//           </motion.div>
//         </div>
//       </div>

//       {/* ================= RIGHT: MARKETING / DASHBOARD PREVIEW ================= */}
//       <div className="hidden lg:flex lg:w-7/12 lg:h-screen relative overflow-hidden bg-[#f8fafc]">
        
//         {/* Soft Ambient Background / Grid */}
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
//         <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-[#3b82f6]/10 rounded-full blur-[120px] pointer-events-none" />
//         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#eab308]/5 rounded-full blur-[120px] pointer-events-none" />

//         <div className="relative z-10 flex flex-col justify-between h-full w-full px-14 xl:px-20 py-12 xl:py-14">
          
//           {/* Header Text */}
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, ease: EASE }}
//             className="max-w-md"
//           >
//             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 mb-5">
//               <Sparkles size={14} className="text-[#3b82f6]" />
//               <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">AI-Powered Growth</span>
//             </div>
//             <h2 className="font-display text-4xl xl:text-5xl font-bold text-[#0f172a] leading-[1.08] tracking-tight mb-3">
//               Marketing intelligence,
//               <br /> <span className="font-serif font-normal italic text-[#3b82f6]">powered by AI.</span>
//             </h2>
//             <p className="text-[14.5px] text-[#64748b] leading-relaxed max-w-sm">
//               BrandSync unifies your campaigns, audience insights, and AI content generation into one command center.
//             </p>
//           </motion.div>

       

//           {/* Footer Stats & Testimonial */}
//           <motion.div 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
//           >
//             <div className="grid grid-cols-3 divide-x divide-slate-200 mb-6">
//               <div className="pr-4">
//                 <div className="font-display text-2xl font-bold text-[#0f172a] tracking-tight">12,000+</div>
//                 <div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Businesses</div>
//               </div>
//               <div className="px-4">
//                 <div className="font-display text-2xl font-bold text-[#0f172a] tracking-tight">38M+</div>
//                 <div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Campaigns</div>
//               </div>
//               <div className="pl-4">
//                 <div className="font-display text-2xl font-bold text-[#0f172a] flex items-center gap-1.5 tracking-tight">
//                   4.9 <Star size={18} className="fill-[#eab308] text-[#eab308]" />
//                 </div>
//                 <div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Avg. Rating</div>
//               </div>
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
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation"; 
import toast, { Toaster } from "react-hot-toast";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Check, ShieldCheck, Sparkles, Star, Building2, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ================= ANIMATION VARIANTS =================
const EASE = [0.22, 0.61, 0.36, 1];
const containerVariants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } };
const itemVariants = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

// ================= SVG ICONS =================
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
    <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
    <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" />
  </svg>
);

function getStrength(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  return score;
}

function PasswordStrength({ password }) {
  const score = getStrength(password);
  const labels = ["Weak", "Weak", "Good", "Strong"];
  const barColor = score < 2 ? "bg-[#ef4444]" : score < 3 ? "bg-[#eab308]" : "bg-[#3b82f6]";
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 pt-1">
      <div className="flex gap-1 flex-1">
        {[0, 1, 2].map((i) => <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i < score ? barColor : "bg-slate-200"}`} />)}
      </div>
      <span className="font-mono text-[9px] uppercase tracking-widest text-[#64748b] w-12 text-right">{labels[score]}</span>
    </motion.div>
  );
}

export default function AuthPage() {
  const router = useRouter(); 
  const [mode, setMode] = useState("signin");
  
  const [ownerName, setOwnerName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🚀 RESTORE DRAFT IF USER CLICKED "BACK" FROM ONBOARDING
  useEffect(() => {
    try {
      const pendingRaw = window.sessionStorage.getItem("pending_signup");
      if (pendingRaw) {
        const pending = JSON.parse(pendingRaw);
        setMode("signup");
        if (pending.ownerName) setOwnerName(pending.ownerName);
        if (pending.businessName) setBusinessName(pending.businessName);
        if (pending.email) setEmail(pending.email);
        if (pending.password) setPassword(pending.password);
      }
    } catch (error) {
      // Ignore corrupted session storage
    }
  }, []);

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   try {
  //     if (mode === "signup") {
  //       const emailLower = email.toLowerCase().trim();
  //       if (!emailLower.endsWith("@gmail.com")) {
  //         toast.error("Please use a @gmail.com address so Google Login works smoothly later.", { duration: 4000 });
  //         setLoading(false);
  //         return;
  //       }

  //       window.sessionStorage.setItem("pending_signup", JSON.stringify({ 
  //         name: ownerName, 
  //         ownerName, 
  //         businessName,
  //         email: emailLower, 
  //         password 
  //       }));
        
  //       toast.success("Details saved. Moving to final setup...");
  //       window.location.href = "/onboarding"; 
        
  //     } else {
  //       const result = await signIn("credentials", { email, password, redirect: false });
  //       if (result?.error) throw new Error("Invalid email or password.");
  //       window.location.href = "/dashboard";
  //     }
  //   } catch (err) {
  //     toast.error(err.message);
  //     setLoading(false);
  //   }
  // };


const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === "signup") {
        const emailLower = email.toLowerCase().trim();
        if (!emailLower.endsWith("@gmail.com")) {
          toast.error("Please use a @gmail.com address so Google Login works smoothly later.", { duration: 4000 });
          setLoading(false);
          return;
        }

        window.sessionStorage.setItem("pending_signup", JSON.stringify({ 
          name: ownerName, 
          ownerName, 
          businessName,
          email: emailLower, 
          password 
        }));
        
        toast.success("Details saved. Moving to final setup...");
        window.location.href = "/onboarding"; 
        
      } else {
        // --- SIGN IN MODE ---
        const result = await signIn("credentials", { email, password, redirect: false });
        if (result?.error) throw new Error("Invalid email or password.");
        
        // 1. Wait a tiny bit for NextAuth to fully write the cookie
        await new Promise((resolve) => setTimeout(resolve, 200));

        // 2. Fetch the fresh session to see who just logged in
        const res = await fetch("/api/auth/session", { cache: "no-store" });
        const session = await res.json();
        
        console.log("🚨 ACTIVE SESSION IN AUTH PAGE:", session);
        
        const role = session?.user?.role;
        const onboarded = session?.user?.onboarded;

        // 3. 🚀 THE ROUTE MAP: Add future roles here easily (No .env needed!)
        const roleRedirects = {
          "admin": "/admin",
          "marketing": "/marketing-dashboard",
          "support": "/helpdesk",
          "owner": "/dashboard", 
          "user": "/dashboard"   
        };

        // 4. Smart Scalable Routing
        if (!onboarded && role !== "admin") {
          // Everyone (except admins) must finish onboarding first
          window.location.href = "/onboarding";
        } else {
          // Look up their role in the dictionary, default to /dashboard if not found
          const destination = roleRedirects[role] || "/dashboard";
          window.location.href = destination;
        }
      }
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  const handleSocialSignIn = (provider) => {
    signIn(provider, { callbackUrl: "/onboarding" });
  };

  return (
    <main className="h-[100dvh] w-full bg-[#f8fafc] flex font-['Inter',sans-serif] overflow-hidden selection:bg-[#3b82f6]/20 selection:text-[#0f172a]">
      <Toaster position="top-center" />

      {/* LEFT: AUTH FORM */}
      <div className="w-full lg:w-5/12 h-full overflow-y-auto sm:overflow-hidden overflow-x-hidden bg-white flex flex-col relative z-20 shadow-[20px_0_60px_rgba(0,0,0,0.03)] border-r border-slate-200/60">
        
        <div className="absolute top-4 left-4 md:static md:px-10 xl:px-14 md:pt-6 z-50">
          <Link href="/" className="inline-flex items-center gap-2 text-[#64748b] hover:text-[#3b82f6] transition-colors group">
            <div className="p-2 md:p-1.5 bg-white border border-slate-200 rounded-full md:rounded-2xl shadow-sm md:shadow-none group-hover:border-[#3b82f6]/50 group-hover:bg-[#3b82f6]/5 transition-colors">
              <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <span className="hidden md:inline font-mono text-[10px] tracking-[0.14em] uppercase font-semibold mt-0.5">Back</span>
          </Link>
        </div>

        <div className="flex-1 flex flex-col justify-center px-6 md:px-10 xl:px-14 py-6 md:py-2">
          <motion.div variants={containerVariants} initial="hidden" animate="show" className="w-full max-w-[380px] mx-auto">
            <motion.div variants={itemVariants}>
              <Image src="/whitebglogo.png" alt="BrandSync Logo" width={140} height={36} className="mb-6 w-[180px] md:w-[200px] object-contain" />
            </motion.div>

            <motion.h1 variants={itemVariants} className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0f172a] leading-[1.08] mb-2">
              {mode === "signin" ? "Welcome back" : "Create your account"}
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-[13px] md:text-[14px] text-[#64748b] mb-6 leading-relaxed">
              {mode === "signin" ? "Sign in to access your growth dashboard and AI tools." : "Start automating your marketing with AI — free for 14 days."}
            </motion.p>

            <motion.div variants={itemVariants} className="flex p-1 bg-slate-100/80 border border-slate-200/60 rounded-2xl mb-6 relative">
              {["signin", "signup"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMode(tab)}
                  className={`relative flex-1 py-2 text-[14px] md:text-[14px] font-semibold z-10 transition-colors ${mode === tab ? "text-[#0f172a]" : "text-[#64748b] hover:text-[#0f172a]"}`}
                >
                  {tab === "signin" ? "Sign in" : "Sign up"}
                  {mode === tab && (
                    <motion.div layoutId="activeTab" className="absolute inset-0 bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-black/5" style={{ zIndex: -1 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} />
                  )}
                </button>
              ))}
            </motion.div>

            <AnimatePresence mode="popLayout">
              {mode === "signin" && (
                <motion.div key="social-group" initial={{ opacity: 0, height: 0, y: -10 }} animate={{ opacity: 1, height: "auto", y: 0 }} exit={{ opacity: 0, height: 0, y: -10 }} transition={{ duration: 0.3, ease: EASE }} className="overflow-hidden flex flex-col">
                  <div className="grid grid-cols-1 gap-3 mb-5 mt-1">
                    <button type="button" onClick={() => handleSocialSignIn("google")} className="h-10 md:h-11 w-full flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-[13px] font-semibold text-[#0f172a] shadow-sm">
                      <GoogleIcon /> Google
                    </button>
                  </div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-px flex-1 bg-slate-200" />
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] font-semibold text-[#64748b] text-center">or email</span>
                    <div className="h-px flex-1 bg-slate-200" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-3.5">
              
              <AnimatePresence mode="popLayout">
                {mode === "signup" && (
                  <motion.div initial={{ opacity: 0, y: -10, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: -10, height: 0 }} className="space-y-3.5 overflow-hidden pb-1">
                    
                    <div className="space-y-1">
                      <label htmlFor="ownerName" className="text-[12px] font-semibold text-[#0f172a] block pl-1">Owner Name</label>
                      <div className="relative">
                        <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input id="ownerName" type="text" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} required maxLength={50} className="w-full h-11 pl-9 pr-4 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400" placeholder="John Doe" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="businessName" className="text-[12px] font-semibold text-[#0f172a] block pl-1">Business Name</label>
                      <div className="relative">
                        <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input id="businessName" type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} required maxLength={100} className="w-full h-11 pl-9 pr-4 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400" placeholder="Acme Corp" />
                      </div>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-1">
                <label htmlFor="email" className="text-[12px] font-semibold text-[#0f172a] block pl-1">Email address</label>
                <input 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                  className={`w-full h-11 px-4 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400`} 
                  placeholder={mode === "signup" ? "you@gmail.com" : "you@company.com"} 
                />
                {mode === "signup" && (
                  <p className="text-[10px] text-[#64748b] ml-1 mt-1 font-medium">
                    <span className="text-[#3b82f6]">*</span> Must be a @gmail.com address to link Google Reviews
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center pl-1 pr-1">
                  <label htmlFor="password" className="text-[12px] font-semibold text-[#0f172a]">Password</label>
                  {mode === "signin" && <Link href="/forgot-password" className="text-[11px] font-medium text-[#3b82f6] hover:text-blue-600 transition-colors">Forgot password?</Link>}
                </div>
                <div className="relative">
                  <input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="w-full h-11 px-4 pr-10 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400" placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPassword((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1">
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {mode === "signup" && password.length > 0 && <PasswordStrength password={password} />}
              </div>

              {mode === "signin" ? (
                <label key="remember-me" className="flex items-center gap-2 pt-1 cursor-pointer select-none group">
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="w-3.5 h-3.5 rounded border-slate-300 accent-[#3b82f6] cursor-pointer" />
                  <span className="text-[13px] text-[#64748b] group-hover:text-[#0f172a] transition-colors">Remember me for 30 days</span>
                </label>
              ) : (
                <label key="tos-agree" className="flex items-start gap-2 pt-1 cursor-pointer select-none group">
                  <input type="checkbox" required checked={agreedToTerms} onChange={(e) => setAgreedToTerms(e.target.checked)} className="w-3.5 h-3.5 mt-[3px] rounded border-slate-300 accent-[#3b82f6] shrink-0 cursor-pointer" />
                  <span className="text-[12px] text-[#64748b] leading-tight">
                    I agree to the <Link href="/terms" className="font-semibold text-[#0f172a] hover:text-[#3b82f6] transition-colors">Terms</Link> and <Link href="/privacy" className="font-semibold text-[#0f172a] hover:text-[#3b82f6] transition-colors">Privacy Policy</Link>
                  </span>
                </label>
              )}

              <button disabled={loading} className="w-full h-11 md:h-12 mt-2 rounded-2xl text-[14px] font-semibold text-[#ffffff] bg-[#3b82f6] hover:bg-blue-600 transition-all shadow-sm shadow-[#3b82f6]/20 disabled:opacity-50 flex items-center justify-center gap-2 group overflow-hidden relative">
                <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                  <div className="relative h-full w-8 bg-white/20" />
                </div>
                <span className="relative z-10">{loading ? (mode === "signin" ? "Signing in…" : "Creating account…") : (mode === "signin" ? "Sign in" : "Create account")}</span>
                {!loading && <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />}
              </button>
            </motion.form>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6">
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#64748b]"><ShieldCheck size={11} className="text-[#3b82f6]" /> 256-bit encryption</span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#64748b]"><Check size={11} className="text-[#3b82f6]" /> SOC 2 Type II</span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* RIGHT: MARKETING / DASHBOARD PREVIEW */}
      <div className="hidden lg:flex lg:w-7/12 lg:h-screen relative overflow-hidden bg-[#f8fafc]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-[#3b82f6]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#eab308]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 flex flex-col justify-between h-full w-full px-14 xl:px-20 py-12 xl:py-14">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="max-w-md">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 mb-5">
              <Sparkles size={14} className="text-[#3b82f6]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">AI-Powered Growth</span>
            </div>
            <h2 className="font-display text-4xl xl:text-5xl font-bold text-[#0f172a] leading-[1.08] tracking-tight mb-3">
              Marketing intelligence,<br /> <span className="font-serif font-normal italic text-[#3b82f6]">powered by AI.</span>
            </h2>
            <p className="text-[14.5px] text-[#64748b] leading-relaxed max-w-sm">
              BrandSync unifies your campaigns, audience insights, and AI content generation into one command center.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}>
            <div className="grid grid-cols-3 divide-x divide-slate-200 mb-6">
              <div className="pr-4"><div className="font-display text-2xl font-bold text-[#0f172a] tracking-tight">12,000+</div><div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Businesses</div></div>
              <div className="px-4"><div className="font-display text-2xl font-bold text-[#0f172a] tracking-tight">38M+</div><div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Campaigns</div></div>
              <div className="pl-4"><div className="font-display text-2xl font-bold text-[#0f172a] flex items-center gap-1.5 tracking-tight">4.9 <Star size={18} className="fill-[#eab308] text-[#eab308]" /></div><div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Avg. Rating</div></div>
            </div>
            <div>
              <div className="font-mono text-[9px] text-[#64748b] tracking-[0.2em] font-semibold uppercase mb-3">Trusted by growth teams at</div>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 opacity-60">
                <span className="font-display text-lg font-bold text-[#0f172a] tracking-tight">NORTHPEAK</span>
                <span className="font-display text-lg font-bold text-[#0f172a] tracking-tight">VERTICE</span>
                <span className="font-display text-lg font-bold text-[#0f172a] tracking-tight">ORBITAL</span>
                <span className="font-display text-lg font-bold text-[#0f172a] tracking-tight">FORGE&nbsp;LABS</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}