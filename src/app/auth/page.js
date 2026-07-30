
// "use client";
// import { useState } from "react";
// import Image from "next/image";
// import Link from "next/link"; 
// import { signIn } from "next-auth/react";
// import toast, { Toaster } from "react-hot-toast";
// import { ArrowLeft } from "lucide-react"; 

// export default function AuthPage() {
//   const [mode, setMode] = useState("signin");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleGoogleLogin = async () => {
//     setLoading(true);
//     await signIn("google", { callbackUrl: "/dashboard" }); // Ensures Google login hits the dashboard gate
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       if (mode === "signup") {
//         const res = await fetch("/api/signup", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ name, email, password }),
//         });

//         const data = await res.json();
//         if (!res.ok) throw new Error(data.error || "Signup failed");
        
//         toast.success("Identity established. Redirecting...");

//         const result = await signIn("credentials", {
//           email,
//           password,
//           redirect: false,
//         });

//         if (result?.error) throw new Error("Automatic login failed");
//         window.location.href = "/dashboard"; // Changed to dashboard

//       } else {
//         const result = await signIn("credentials", {
//           email,
//           password,
//           redirect: false,
//         });

//         if (result?.error) throw new Error("Invalid credentials");
//         window.location.href = "/dashboard"; // Changed to dashboard
//       }
//     } catch (err) {
//       toast.error(err.message);
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-8 font-['Poppins',sans-serif] relative overflow-hidden">
//       <Toaster position="top-right" />
      
//       {/* Background Pattern */}
//       <div className="absolute top-0 left-0 w-full h-full z-0 opacity-[0.03] pointer-events-none" 
//            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='28' height='49' viewBox='0 0 28 49' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.47v12.81l11 6.35 11-6.35V17.47L14 11.11 3 17.47z' fill='%233956BC'/%3E%3C/svg%3E")` }} />

//       {/* Main Card Wrapper */}
//       <div className="w-full max-w-6xl flex flex-col lg:grid lg:grid-cols-12   overflow-hidden relative z-10 ">

//         {/* Left Side: Branding */}
//         <div className="lg:col-span-5 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-slate-100 bg-slate-50/50 hidden lg:flex flex-col justify-between relative">
//           <div>
//             <Image 
//               src="/assets/logobrandsync.png" 
//               alt="BrandSync" 
//               width={200} 
//               height={90} 
//               className="mb-7" 
//             />
            
//             <div className="space-y-6">
//               <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 leading-tight">
//                 {mode === "signup" 
//                   ? "Scale your reputation on autopilot." 
//                   : "System Access: Authorized Entry Only."}
//               </h1>
              
//               <div className="space-y-4">
//                 <p className="text-slate-500 font-medium text-sm leading-relaxed">
//                   {mode === "signup" 
//                     ? "Deploying specialized AI infrastructure to intercept feedback, automate reviews, and build local market dominance." 
//                     : "Re-establishing connection to your growth nodes and reputation analytics dashboard."}
//                 </p>

//                 {/* Technical Feature list for high-end feel */}
//                 <div className="pt-2 space-y-3">
//                   <div className="flex items-center gap-3 text-[14px] font-base text-slate-400">
//                     <div className="w-1.5 h-1.5 rounded-full bg-[#3956BC]" />
//                     Negative Feedback Shield
//                   </div>
//                   <div className="flex items-center gap-3 text-[14px] font-base text-slate-400">
//                     <div className="w-1.5 h-1.5 rounded-full bg-[#3956BC]" />
//                     AI-Driven Customer Nudges
//                   </div>
//                   <div className="flex items-center gap-3 text-[14px] font-base text-slate-400">
//                     <div className="w-1.5 h-1.5 rounded-full bg-[#3956BC]" />
//                     Enterprise Hardware Sync
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="flex flex-col gap-6 pt-6">
//             <Link 
//               href="/" 
//               className="flex items-center gap-3 mt-4 text-sky-400 hover:text-[#3956BC] transition-all group w-fit"
//             >
//               <div className="p-1 bg-white rounded-2xl border border-slate-200 shadow-sm group-hover:border-[#3956BC] group-hover:shadow-md transition-all">
//                 <ArrowLeft size={13} />
//               </div>
//               <span className="text-[14px] font-base">Back To Home</span>
//             </Link>

//             <div className="text-[12px] font-base text-slate-200">
//               © {new Date().getFullYear()} BrandSync Architecture
//             </div>
//           </div>
//         </div>

//         {/* Right Side: Form */}
//         <div className="lg:col-span-7 p-5 sm:p-8 md:p-12   flex items-center justify-center">
//           <div className="max-w-sm mx-auto w-full">
            
//             <div className="block lg:hidden text-center mb-6">
//               <img 
//                 src="/assets/logobrandsync.png" 
//                 alt="BrandSync" 
//                 className="h-15 mx-auto mb-3 object-contain"
//               />
//               <h1 className="text-lg font-semibold text-slate-900 px-2">
//                 {mode === "signup" ? "Scale your reputation." : "System Access Entry"}
//               </h1>
//             </div>

//             <button 
//               onClick={handleGoogleLogin} 
//               disabled={loading}
//               className="w-full flex items-center justify-center gap-3   py-3 md:py-3.5 rounded-2xl hover:bg-slate-50 transition-all active:scale-[0.98] disabled:opacity-50"
//             >
//               <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
//               <span className="text-[14px] font-[600] text-slate-700">Continue with Google</span>
//             </button>

//             <div className="relative my-6 md:my-8">
//               <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
//               <div className="relative flex justify-center text-[13px] md:text-[14px] font-base"><span className="bg-white px-4 text-slate-300">Or use email empire</span></div>
//             </div>

//             <div className="flex gap-6 mb-5 md:mb-6 border-b border-slate-50">
//               {["signin", "signup"].map(m => (
//                 <button key={m} onClick={() => setMode(m)}
//                   className={`text-[14px] font-[500] cursor-pointer transition-all pb-2 ${mode === m ? "text-[#3956BC] border-b-2 border-[#3956BC]" : "text-slate-400"}`}>
//                   {m === "signin" ? "Sign In" : "Register"}
//                 </button>
//               ))}
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
//               {mode === "signup" && (
//                 <div className="space-y-1">
//                   <label className="text-[13px] font-[450] text-slate-400">Full Name</label>
//                   <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-3.5 md:px-5 md:py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="John Doe" />
//                 </div>
//               )}

//               <div className="space-y-1">
//                 <label className="text-[13px] font-[450] text-slate-400">Email Address</label>
//                 <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3.5 md:px-5 md:py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="ceo@company.com" />
//               </div>

//               <div className="space-y-1">
//                 <label className="text-[13px] font-[450] text-slate-400">Password</label>
//                 <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3.5 md:px-5 md:py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-[#3956BC] transition-all text-sm font-base" placeholder="••••••••" />
//               </div>

//               <button 
//                 disabled={loading} 
//                 className="w-full py-3.5 md:py-4 mt-2 rounded-2xl text-[14px] font-[500] text-white bg-[#3956BC] shadow-xl shadow-blue-900/10 hover:bg-black cursor-pointer transition-all active:scale-[0.98] disabled:opacity-50"
//               >
//                 {loading ? "Synchronizing..." : mode === 'signin' ? "Enter Console" : "Establish Identity"}
//               </button>
//             </form>

//             <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100 lg:hidden">
//               <Link href="/" className="flex items-center gap-2 text-sky-400 text-xs">
//                 <ArrowLeft size={11} /> Back Home
//               </Link>
//               <span className="text-[11px] text-slate-300">
//                 © {new Date().getFullYear()} BrandSync
//               </span>
//             </div>

//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }



// "use client";
// import { useState } from "react";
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
//   Activity,
//   Cpu,
//   Sparkles,
//   Star,
// } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// const GoogleIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
//     <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
//     <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
//     <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
//     <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" />
//   </svg>
// );

// const MicrosoftIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 21 21" aria-hidden="true">
//     <rect x="1" y="1" width="9" height="9" fill="#f25022" />
//     <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
//     <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
//     <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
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
//   const barColor = score < 2 ? "bg-red-400" : score < 3 ? "bg-amber-400" : "bg-[#00c2cc]";
//   return (
//     <div className="flex items-center gap-2 pt-1">
//       <div className="flex gap-1 flex-1">
//         {[0, 1, 2].map((i) => (
//           <div
//             key={i}
//             className={`h-1 flex-1 rounded-full transition-colors ${i < score ? barColor : "bg-slate-200"}`}
//           />
//         ))}
//       </div>
//       <span className="text-xs md:text-sm text-slate-400 w-10 md:w-12 text-right">{labels[score]}</span>
//     </div>
//   );
// }

// export default function AuthPage() {
//   const [mode, setMode] = useState("signin");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [remember, setRemember] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       if (mode === "signup") {
//         const res = await fetch("/api/signup", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ name, email, password }),
//         });

//         const data = await res.json();
//         if (!res.ok) throw new Error(data.error || "Registration failed. Please try again.");

//         toast.success("Account created. Signing you in...");

//         const result = await signIn("credentials", {
//           email,
//           password,
//           redirect: false,
//         });

//         if (result?.error) throw new Error("Automatic sign-in failed. Please sign in manually.");
//         window.location.href = "/plans";
//       } else {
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
//     // Uses 100dvh for perfect app-like height on mobile
//     <main className="h-[100dvh] w-full bg-white flex font-['Poppins',sans-serif] overflow-hidden">
//       <Toaster position="top-center" />

//       {/* ================= LEFT: AUTH FORM ================= */}
//       <div className="w-full lg:w-5/12 h-full overflow-y-auto overflow-x-hidden bg-white flex flex-col relative">
        
//         {/* Floating App-like Back Button for Mobile */}
//         <div className="absolute top-4 left-4 md:static md:px-12 xl:px-16 md:pt-8 z-50">
//           <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-[#00c2cc] transition-colors group">
//             <div className="p-2 md:p-1.5 bg-slate-50 border border-slate-200 rounded-full md:rounded-lg shadow-sm md:shadow-none group-hover:border-[#00c2cc] transition-colors">
//               <ArrowLeft size={16} />
//             </div>
//             <span className="hidden md:inline text-base tracking-normal">Back to website</span>
//           </Link>
//         </div>

//         <div className="flex-1 flex items-center justify-center px-5 md:px-12 xl:px-16 py-12 md:py-10">
//           <div className="w-full max-w-[400px]">
//             <Image 
//               src="/1.png" 
//               alt="BrandSync Logo" 
//               width={130} 
//               height={36} 
//               className="mb-6 md:mb-8 md:w-[150px] object-contain" 
//             />

//             <h1 className="text-2xl md:text-4xl text-[#0a1930] leading-tight mb-2">
//               {mode === "signin" ? "Welcome back" : "Create your account"}
//             </h1>
//             <p className="text-[13px] md:text-base text-slate-500 mb-6 md:mb-7 leading-relaxed">
//               {mode === "signin"
//                 ? "Sign in to access your growth dashboard and AI tools."
//                 : "Start automating your marketing with AI — free for 14 days."}
//             </p>

//             {/* Native App-Style Segmented Control */}
//             <div className="flex p-1 bg-slate-100/80 rounded-[18px] md:rounded-2xl mb-6 relative">
//               {["signin", "signup"].map((tab) => (
//                 <button
//                   key={tab}
//                   type="button"
//                   onClick={() => setMode(tab)}
//                   className={`relative flex-1 py-2 md:py-2.5 text-sm md:text-base z-10 transition-colors ${
//                     mode === tab ? "text-[#0a1930]" : "text-slate-400 hover:text-slate-600"
//                   }`}
//                 >
//                   {tab === "signin" ? "Sign in" : "Sign up"}
//                   {mode === tab && (
//                     <motion.div
//                       layoutId="activeTab"
//                       className="absolute inset-0 bg-white rounded-2xl md:rounded-lg shadow-sm"
//                       style={{ zIndex: -1 }}
//                       transition={{ type: "spring", stiffness: 400, damping: 25 }}
//                     />
//                   )}
//                 </button>
//               ))}
//             </div>

//             <div className="grid grid-cols-2 gap-3 mb-5">
//               <button
//                 type="button"
//                 onClick={() => handleSocialSignIn("google")}
//                 className="h-12 flex items-center justify-center gap-2 rounded-2xl md:rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-[13px] md:text-base text-[#0a1930]"
//               >
//                 <GoogleIcon />
//                 Google
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleSocialSignIn("microsoft")}
//                 className="h-12 flex items-center justify-center gap-2 rounded-2xl md:rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-[13px] md:text-base text-[#0a1930]"
//               >
//                 <MicrosoftIcon />
//                 Microsoft
//               </button>
//             </div>

//             <div className="flex items-center gap-3 mb-5">
//               <div className="h-px flex-1 bg-slate-100" />
//               <span className="text-xs md:text-sm text-slate-400 text-center">or continue with email</span>
//               <div className="h-px flex-1 bg-slate-100" />
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-3.5 md:space-y-4">
//               <AnimatePresence mode="popLayout">
//                 {mode === "signup" && (
//                   <motion.div
//                     initial={{ opacity: 0, y: -10, height: 0 }}
//                     animate={{ opacity: 1, y: 0, height: "auto" }}
//                     exit={{ opacity: 0, y: -10, height: 0 }}
//                     className="space-y-1 md:space-y-1.5 overflow-hidden"
//                   >
//                     <label htmlFor="name" className="text-xs md:text-base text-slate-600 block pl-1">
//                       Full name
//                     </label>
//                     <input
//                       id="name"
//                       type="text"
//                       value={name}
//                       onChange={(e) => setName(e.target.value)}
//                       required
//                       maxLength={50}
//                       /* App-like input: soft background, locks text at 16px to prevent iOS zoom */
//                       className="w-full h-12 md:h-14 px-4 rounded-2xl bg-slate-50 border border-transparent outline-none focus:bg-white focus:border-[#00c2cc] focus:ring-4 focus:ring-[#00c2cc]/10 text-[16px] text-[#0a1930] transition-all placeholder:text-slate-300"
//                       placeholder="John Doe"
//                     />
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               <div className="space-y-1 md:space-y-1.5">
//                 <label htmlFor="email" className="text-xs md:text-base text-slate-600 block pl-1">
//                   Email address
//                 </label>
//                 <input
//                   id="email"
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   className="w-full h-12 md:h-14 px-4 rounded-2xl bg-slate-50 border border-transparent outline-none focus:bg-white focus:border-[#00c2cc] focus:ring-4 focus:ring-[#00c2cc]/10 text-[16px] text-[#0a1930] transition-all placeholder:text-slate-300"
//                   placeholder="you@company.com"
//                 />
//               </div>

//               <div className="space-y-1 md:space-y-1.5">
//                 <div className="flex justify-between items-center pl-1 pr-1">
//                   <label htmlFor="password" className="text-xs md:text-base text-slate-600">
//                     Password
//                   </label>
//                   {mode === "signin" && (
//                     <Link href="/forgot-password" className="text-[11px] md:text-sm text-[#00c2cc] hover:text-[#009ba3]">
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
//                     pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
//                     title="Must contain at least one number, one uppercase and lowercase letter, and at least 8 characters"
//                     className="w-full h-12 md:h-14 px-4 pr-12 rounded-2xl bg-slate-50 border border-transparent outline-none focus:bg-white focus:border-[#00c2cc] focus:ring-4 focus:ring-[#00c2cc]/10 text-[16px] text-[#0a1930] transition-all placeholder:text-slate-300"
//                     placeholder="••••••••"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setShowPassword((s) => !s)}
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                     className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
//                   >
//                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//                   </button>
//                 </div>
//                 {mode === "signup" && password.length > 0 && <PasswordStrength password={password} />}
//               </div>

//               {mode === "signin" ? (
//                 <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
//                   <input
//                     type="checkbox"
//                     checked={remember}
//                     onChange={(e) => setRemember(e.target.checked)}
//                     className="w-4 h-4 rounded border-slate-300 accent-[#00c2cc]"
//                   />
//                   <span className="text-[13px] md:text-base text-slate-600">Remember me for 30 days</span>
//                 </label>
//               ) : (
//                 <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
//                   <input
//                     type="checkbox"
//                     required
//                     className="w-4 h-4 mt-0.5 rounded border-slate-300 accent-[#00c2cc] shrink-0"
//                   />
//                   <span className="text-[13px] md:text-base text-slate-600 leading-snug">
//                     I agree to the{" "}
//                     <Link href="/terms" className="text-[#0a1930] hover:text-[#00c2cc]">
//                       Terms of Service
//                     </Link>{" "}
//                     and{" "}
//                     <Link href="/privacy" className="text-[#0a1930] hover:text-[#00c2cc]">
//                       Privacy Policy
//                     </Link>
//                   </span>
//                 </label>
//               )}

//               <button
//                 disabled={loading}
//                 className="w-full h-12 md:h-14 mt-4 rounded-2xl text-[14px] md:text-base text-white bg-[#0a1930] hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 group overflow-hidden relative"
//               >
//                 <motion.div
//                   animate={{ x: ["-100%", "200%"] }}
//                   transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
//                   className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
//                 />
//                 <span className="relative z-10">
//                   {loading
//                     ? mode === "signin"
//                       ? "Signing in…"
//                       : "Creating account…"
//                     : mode === "signin"
//                     ? "Sign in"
//                     : "Create account"}
//                 </span>
//                 {!loading && <ArrowRight size={16} className="relative z-10 group-hover:translate-x-0.5 transition-transform" />}
//               </button>
//             </form>

//             <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-6">
//               <span className="flex items-center gap-1.5 text-[11px] md:text-[13px] text-slate-400">
//                 <ShieldCheck size={14} className="text-[#00c2cc]" /> 256-bit encryption
//               </span>
//               <span className="flex items-center gap-1.5 text-[11px] md:text-[13px] text-slate-400">
//                 <Check size={14} className="text-[#00c2cc]" /> SOC 2 Type II
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ================= RIGHT: MARKETING / DASHBOARD PREVIEW ================= */}
//       <div className="hidden lg:flex lg:w-7/12 lg:h-screen relative overflow-hidden bg-gradient-to-br from-[#0a1930] via-[#0d2044] to-[#081527]">
//         <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />
//         <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-[#00c2cc]/10 rounded-full blur-[120px] pointer-events-none" />

//         <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" viewBox="0 0 1000 1000">
//           <path d="M 0,500 L 300,500 L 400,300 L 700,300 L 800,600 L 1000,600" fill="none" stroke="#00c2cc" strokeWidth="2" />
//           <path d="M 200,1000 L 200,700 L 500,600 L 500,200" fill="none" stroke="white" strokeOpacity="0.15" strokeWidth="2" strokeDasharray="8 8" />
//         </svg>

//         <div className="relative z-10 flex flex-col justify-between h-full w-full px-14 xl:px-20 py-14 xl:py-16">
//           <div className="max-w-md">
//             <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00c2cc]/10 border border-[#00c2cc]/20 mb-6">
//               <Sparkles size={16} className="text-[#00c2cc]" />
//               <span className="text-sm text-[#00c2cc] tracking-wide">AI-Powered Growth Platform</span>
//             </div>
//             <h2 className="text-3xl xl:text-4xl text-white leading-tight tracking-tight mb-4">
//               Marketing intelligence,
//               <br /> powered by AI.
//             </h2>
//             <p className="text-base text-slate-400 leading-relaxed max-w-sm">
//               BrandSync unifies your campaigns, audience insights, and AI content generation into one command center.
//             </p>
//           </div>

//           <div className="relative flex-1 flex items-center justify-center min-h-[280px] my-6">
//             <div className="relative w-full max-w-md aspect-square">
//               <motion.div
//                 animate={{ y: [-10, 10, -10] }}
//                 transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
//                 className="absolute z-30 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-3xl flex flex-col items-center justify-center gap-2 shadow-2xl"
//               >
//                 <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center">
//                   <Cpu size={24} className="text-emerald-500" />
//                 </div>
//                 <span className="text-sm text-[#0a1930] tracking-wider">AI Core</span>
//               </motion.div>

//               <motion.div
//                 animate={{ y: [15, -15, 15] }}
//                 transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
//                 className="absolute top-4 right-0 z-20 w-64 bg-white rounded-2xl p-5 flex flex-col gap-4 shadow-2xl ring-1 ring-black/5"
//               >
//                 <div className="flex items-center justify-between border-b border-slate-100 pb-3">
//                   <span className="text-sm text-[#0a1930] tracking-wide">Growth Insights</span>
//                   <Activity size={16} className="text-[#00c2cc]" />
//                 </div>
//                 <div className="flex items-end gap-2 h-16 border-b border-l border-slate-100 pb-1 pl-1">
//                   <div className="w-1/4 bg-slate-200 rounded-t-sm h-[40%]" />
//                   <div className="w-1/4 bg-slate-200 rounded-t-sm h-[60%]" />
//                   <div className="w-1/4 bg-slate-200 rounded-t-sm h-[50%]" />
//                   <div className="w-1/4 bg-[#00c2cc] rounded-t-sm h-[90%] relative">
//                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#0a1930] text-white text-sm px-2 py-1 rounded">
//                       +84%
//                     </div>
//                   </div>
//                 </div>
//               </motion.div>

//               <motion.div
//                 animate={{ y: [-15, 15, -15] }}
//                 transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
//                 className="absolute bottom-6 left-0 z-20 w-60 bg-white rounded-2xl p-4 flex items-center gap-4 shadow-2xl ring-1 ring-black/5"
//               >
//                 <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0">
//                   <ShieldCheck size={20} className="text-indigo-500" />
//                 </div>
//                 <div className="flex flex-col">
//                   <span className="text-xs text-slate-400 tracking-wide">Network Status</span>
//                   <span className="text-base text-[#0a1930]">Fully Encrypted</span>
//                 </div>
//               </motion.div>

//               <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-[#00c2cc] rounded-full ring-4 ring-[#00c2cc]/20 animate-pulse" />
//               <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-white rounded-full ring-4 ring-white/10 animate-pulse delay-700" />
//             </div>
//           </div>

//           <div>
//             <div className="grid grid-cols-3 divide-x divide-white/10 mb-7">
//               <div className="pr-4">
//                 <div className="text-2xl text-white">12,000+</div>
//                 <div className="text-sm text-slate-400 mt-1">Businesses</div>
//               </div>
//               <div className="px-4">
//                 <div className="text-2xl text-white">38M+</div>
//                 <div className="text-sm text-slate-400 mt-1">Campaigns run</div>
//               </div>
//               <div className="pl-4">
//                 <div className="text-2xl text-white flex items-center gap-1">
//                   4.9 <Star size={16} className="fill-amber-400 text-amber-400" />
//                 </div>
//                 <div className="text-sm text-slate-400 mt-1">Avg. rating</div>
//               </div>
//             </div>

//             <div className="bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-2xl p-5 mb-7">
//               <div className="flex gap-1 mb-3">
//                 {[0, 1, 2, 3, 4].map((i) => (
//                   <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
//                 ))}
//               </div>
//               <p className="text-base text-slate-200 leading-relaxed mb-4">
//                 “BrandSync replaced four tools on our stack. Our team ships campaigns twice as fast now.”
//               </p>
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00c2cc] to-[#0a1930] flex items-center justify-center text-white text-base shrink-0">
//                   MA
//                 </div>
//                 <div>
//                   <div className="text-base text-white">Meera Anand</div>
//                   <div className="text-sm text-slate-400">VP of Growth, Fintra</div>
//                 </div>
//               </div>
//             </div>

//             <div>
//               <div className="text-sm text-slate-500 mb-3">Trusted by growth teams at</div>
//               <div className="flex flex-wrap items-center gap-x-6 gap-y-3 opacity-60">
//                 <span className="text-base text-slate-300 tracking-wide">NORTHPEAK</span>
//                 <span className="text-base text-slate-300 tracking-wide">VERTICE</span>
//                 <span className="text-base text-slate-300 tracking-wide">ORBITAL</span>
//                 <span className="text-base text-slate-300 tracking-wide">FORGE&nbsp;LABS</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }



"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { signIn } from "next-auth/react";
import toast, { Toaster } from "react-hot-toast";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Check,
  ShieldCheck,
  Activity,
  Cpu,
  Sparkles,
  Star,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ================= ANIMATION VARIANTS =================
const EASE = [0.22, 0.61, 0.36, 1];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

// ================= SVG ICONS =================
const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" />
    <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" />
    <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
    <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.962L3.964 7.294C4.672 5.167 6.656 3.58 9 3.58z" />
  </svg>
);

const MicrosoftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 21 21" aria-hidden="true">
    <rect x="1" y="1" width="9" height="9" fill="#f25022" />
    <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
    <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
    <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
  </svg>
);

// ================= PASSWORD STRENGTH =================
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
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${i < score ? barColor : "bg-slate-200"}`}
          />
        ))}
      </div>
      <span className="font-mono text-[9px] uppercase tracking-widest text-[#64748b] w-12 text-right">
        {labels[score]}
      </span>
    </motion.div>
  );
}

// ================= COMPONENT =================
export default function AuthPage() {
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === "signup") {
        const res = await fetch("/api/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Registration failed. Please try again.");

        toast.success("Account created. Signing you in...");

        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (result?.error) throw new Error("Automatic sign-in failed. Please sign in manually.");
        window.location.href = "/plans";
      } else {
        const result = await signIn("credentials", {
          email,
          password,
          redirect: false,
        });

        if (result?.error) throw new Error("Invalid email or password.");
        window.location.href = "/dashboard";
      }
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  const handleSocialSignIn = (provider) => {
    signIn(provider);
  };

  return (
    <main className="h-[100dvh] w-full bg-[#f8fafc] flex font-['Inter',sans-serif] overflow-hidden selection:bg-[#3b82f6]/20 selection:text-[#0f172a]">
      <Toaster position="top-center" />

      {/* ================= LEFT: AUTH FORM ================= */}
      <div className="w-full lg:w-5/12 h-full overflow-y-auto sm:overflow-hidden overflow-x-hidden bg-white flex flex-col relative z-20 shadow-[20px_0_60px_rgba(0,0,0,0.03)] border-r border-slate-200/60">
        
        {/* Floating Back Button */}
        <div className="absolute top-4 left-4 md:static md:px-10 xl:px-14 md:pt-6 z-50">
          <Link href="/" className="inline-flex items-center gap-2 text-[#64748b] hover:text-[#3b82f6] transition-colors group">
            <div className="p-2 md:p-1.5 bg-white border border-slate-200 rounded-full md:rounded-2xl shadow-sm md:shadow-none group-hover:border-[#3b82f6]/50 group-hover:bg-[#3b82f6]/5 transition-colors">
              <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            </div>
            <span className="hidden md:inline font-mono text-[10px] tracking-[0.14em] uppercase font-semibold mt-0.5">Back</span>
          </Link>
        </div>

        {/* Form Container (Compressed vertical spacing to avoid scroll) */}
        <div className="flex-1 flex flex-col justify-center px-6 md:px-10 xl:px-14 py-6 md:py-2">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="w-full max-w-[380px] mx-auto"
          >
            <motion.div variants={itemVariants}>
              <Image 
                src="/whitebglogo.png" 
                alt="BrandSync Logo" 
                width={140} 
                height={36} 
                className="mb-6 w-[180px] md:w-[200px] object-contain" 
              />
            </motion.div>

            <motion.h1 variants={itemVariants} className="font-display text-2xl md:text-3xl font-bold tracking-tight text-[#0f172a] leading-[1.08] mb-2">
              {mode === "signin" ? "Welcome back" : "Create your account"}
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-[13px] md:text-[14px] text-[#64748b] mb-6 leading-relaxed">
              {mode === "signin"
                ? "Sign in to access your growth dashboard and AI tools."
                : "Start automating your marketing with AI — free for 14 days."}
            </motion.p>

            {/* Segmented Control */}
            <motion.div variants={itemVariants} className="flex p-1 bg-slate-100/80 border border-slate-200/60 rounded-2xl mb-6 relative">
              {["signin", "signup"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMode(tab)}
                  className={`relative flex-1 py-2 text-[14px] md:text-[14px] font-semibold z-10 transition-colors ${
                    mode === tab ? "text-[#0f172a]" : "text-[#64748b] hover:text-[#0f172a]"
                  }`}
                >
                  {tab === "signin" ? "Sign in" : "Sign up"}
                  {mode === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-black/5"
                      style={{ zIndex: -1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    />
                  )}
                </button>
              ))}
            </motion.div>

            {/* Social Buttons */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 gap-3 mb-5">
              <button
                type="button"
                onClick={() => handleSocialSignIn("google")}
                className="h-10 md:h-11 flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors text-[13px] font-semibold text-[#0f172a] shadow-sm"
              >
                <GoogleIcon /> Google
              </button>
          
            </motion.div>

            {/* Divider */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-5">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] font-semibold text-[#64748b] text-center">or email</span>
              <div className="h-px flex-1 bg-slate-200" />
            </motion.div>

            {/* Form */}
            <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-3.5">
              <AnimatePresence mode="popLayout">
                {mode === "signup" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="space-y-1 overflow-hidden"
                  >
                    <label htmlFor="name" className="text-[12px] font-semibold text-[#0f172a] block pl-1">
                      Full name
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      maxLength={50}
                      className="w-full h-11 px-4 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400"
                      placeholder="John Doe"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-1">
                <label htmlFor="email" className="text-[12px] font-semibold text-[#0f172a] block pl-1">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-11 px-4 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400"
                  placeholder="you@company.com"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center pl-1 pr-1">
                  <label htmlFor="password" className="text-[12px] font-semibold text-[#0f172a]">
                    Password
                  </label>
                  {mode === "signin" && (
                    <Link href="/forgot-password" className="text-[11px] font-medium text-[#3b82f6] hover:text-blue-600 transition-colors">
                      Forgot password?
                    </Link>
                  )}
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full h-11 px-4 pr-10 rounded-2xl bg-white border border-slate-200 shadow-sm outline-none focus:border-[#3b82f6] focus:ring-2 focus:ring-[#3b82f6]/20 text-[14px] text-[#0f172a] transition-all placeholder:text-slate-400"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {mode === "signup" && password.length > 0 && <PasswordStrength password={password} />}
              </div>

             {mode === "signin" ? (
  <label key="remember-me" className="flex items-center gap-2 pt-1 cursor-pointer select-none group">
    <input
      type="checkbox"
      checked={remember}
      onChange={(e) => setRemember(e.target.checked)}
      className="w-3.5 h-3.5 rounded border-slate-300 accent-[#3b82f6] cursor-pointer"
    />
    <span className="text-[13px] text-[#64748b] group-hover:text-[#0f172a] transition-colors">
      Remember me for 30 days
    </span>
  </label>
) : (
  <label key="tos-agree" className="flex items-start gap-2 pt-1 cursor-pointer select-none group">
    <input
      type="checkbox"
      required
      checked={agreedToTerms}
      onChange={(e) => setAgreedToTerms(e.target.checked)}
      className="w-3.5 h-3.5 mt-[3px] rounded border-slate-300 accent-[#3b82f6] shrink-0 cursor-pointer"
    />
    <span className="text-[12px] text-[#64748b] leading-tight">
      I agree to the{" "}
      <Link href="/terms" className="font-semibold text-[#0f172a] hover:text-[#3b82f6] transition-colors">Terms</Link>
      {" "}and{" "}
      <Link href="/privacy" className="font-semibold text-[#0f172a] hover:text-[#3b82f6] transition-colors">Privacy Policy</Link>
    </span>
  </label>
)}

              {/* Submit Button */}
              <button
                disabled={loading}
                className="w-full h-11 md:h-12 mt-2 rounded-2xl text-[14px] font-semibold text-[#ffffff] bg-[#3b82f6] hover:bg-blue-600 transition-all shadow-sm shadow-[#3b82f6]/20 disabled:opacity-50 flex items-center justify-center gap-2 group overflow-hidden relative"
              >
                <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(150%)]">
                  <div className="relative h-full w-8 bg-white/20" />
                </div>
                
                <span className="relative z-10">
                  {loading
                    ? mode === "signin"
                      ? "Signing in…"
                      : "Creating account…"
                    : mode === "signin"
                    ? "Sign in"
                    : "Create account"}
                </span>
                {!loading && <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />}
              </button>
            </motion.form>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-6">
              <span className="flex items-center gap-1.5 font-mono text-[10px]  font-semibold text-[#64748b]">
                <ShieldCheck size={11} className="text-[#3b82f6]" /> 256-bit encryption
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px]  font-semibold text-[#64748b]">
                <Check size={11} className="text-[#3b82f6]" /> SOC 2 Type II
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ================= RIGHT: MARKETING / DASHBOARD PREVIEW ================= */}
      <div className="hidden lg:flex lg:w-7/12 lg:h-screen relative overflow-hidden bg-[#f8fafc]">
        
        {/* Soft Ambient Background / Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-[#3b82f6]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#eab308]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 flex flex-col justify-between h-full w-full px-14 xl:px-20 py-12 xl:py-14">
          
          {/* Header Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="max-w-md"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#3b82f6]/10 border border-[#3b82f6]/20 mb-5">
              <Sparkles size={14} className="text-[#3b82f6]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3b82f6]">AI-Powered Growth</span>
            </div>
            <h2 className="font-display text-4xl xl:text-5xl font-bold text-[#0f172a] leading-[1.08] tracking-tight mb-3">
              Marketing intelligence,
              <br /> <span className="font-serif font-normal italic text-[#3b82f6]">powered by AI.</span>
            </h2>
            <p className="text-[14.5px] text-[#64748b] leading-relaxed max-w-sm">
              BrandSync unifies your campaigns, audience insights, and AI content generation into one command center.
            </p>
          </motion.div>

       

          {/* Footer Stats & Testimonial */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          >
            <div className="grid grid-cols-3 divide-x divide-slate-200 mb-6">
              <div className="pr-4">
                <div className="font-display text-2xl font-bold text-[#0f172a] tracking-tight">12,000+</div>
                <div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Businesses</div>
              </div>
              <div className="px-4">
                <div className="font-display text-2xl font-bold text-[#0f172a] tracking-tight">38M+</div>
                <div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Campaigns</div>
              </div>
              <div className="pl-4">
                <div className="font-display text-2xl font-bold text-[#0f172a] flex items-center gap-1.5 tracking-tight">
                  4.9 <Star size={18} className="fill-[#eab308] text-[#eab308]" />
                </div>
                <div className="font-mono text-[9px] text-[#64748b] tracking-widest uppercase mt-1">Avg. Rating</div>
              </div>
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