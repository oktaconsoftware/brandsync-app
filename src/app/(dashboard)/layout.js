// export const dynamic = "force-dynamic";

// import { auth } from "@/auth";
// import { redirect } from "next/navigation";
// import { db } from "@/db";
// import { businesses, userPlans } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import Sidebar from "./Sidebar"; 
// import ProfileDropdown from "./dashboard/ProfileDropdown";
// import Link from "next/link";
// import { Globe, Crown, Zap, Building2, ShieldAlert, ArrowRight, ShieldCheck } from "lucide-react"; 

// export default async function DashboardLayout({ children }) {
//   const session = await auth();
//   if (!session?.user?.id) redirect("/auth");

//   const [business] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
//   const [planRecord] = await db.select().from(userPlans).where(eq(userPlans.userId, session.user.id)).limit(1);

//   if (!business) redirect("/onboarding");

//   // Logic Constants
//   const isUnverified = !business.isVerified;
//   const brandColor = business.brandColor || "#3957BB";
//   const activePlan = planRecord?.currentPlan?.toLowerCase() || "basic";

//   const planStyles = {
//     basic: {
//       label: "Basic",
//       icon: <Zap size={14} />,
//       colorClass: "bg-blue-50/50 border-blue-100 text-blue-600",
//     },
//     pro: {
//       label: "Pro",
//       icon: <Crown size={14} />,
//       colorClass: "bg-emerald-50/50 border-emerald-100 text-emerald-600",
//     },
//     business: {
//       label: "Empire",
//       icon: <Building2 size={14} />,
//       colorClass: "bg-slate-900 border-slate-800 text-white shadow-md",
//     }
//   };

//   const style = planStyles[activePlan] || planStyles.basic;

//   return (
//     <div 
//      // className="min-h-screen flex bg-[#F8FAFC] font-['Poppins',sans-serif] selection:bg-blue-100"
//     className="flexmin-h-screen  overflow-hidden bg-slate-50 flex flex-col md:flex-row"
//      style={{ "--brand": brandColor }}
//     >
//       <Sidebar 
//         brandColor={brandColor} 
//         businessName={business.legalName || business.name} 
//         logoUrl={business.logoUrl} 
//         plan={activePlan} // 👈 ENSURE THIS IS PASSED
//       />

//       <div className="flex-1 flex flex-col min-w-0 h-ful overflow-auto ">
        



//         {/* MODERN SHIELD BANNER */}
//         {isUnverified && (
//           <div className="bg-slate-900 text-white py-3.5 px-8 flex items-center justify-between z-[40] animate-in slide-in-from-top duration-500">
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-amber-500 rounded-xl shadow-lg shadow-amber-500/20">
//                 <ShieldAlert size={14} className="text-slate-900" />
//               </div>
//               <div className="flex flex-col">
//                 <p className="text-[12px] font-semibold tracking-tight">
//                   Infrastructure in Shield Mode
//                 </p>
//                 <p className="text-[10px] text-slate-400 font-medium">
//                   Connect your Google Business link to activate hardware sync
//                 </p>
//               </div>
//             </div>
//             <Link 
//               href="/dashboard/settings" 
//               className="group flex items-center gap-2 bg-white/10 hover:bg-white text-white hover:text-slate-900 px-5 py-2 rounded-xl border border-white/10 transition-all duration-300 cursor-pointer"
//             >
//               <span className="text-[11px] font-semibold">Connect Google</span>
//               <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
//             </Link>
//           </div>
//         )}

//         {/* HEADER */}
//         <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-8 flex items-center justify-end gap-5 sticky top-0 z-30 shrink-0">
          
//           {/* VERIFICATION BADGE */}
//           {!isUnverified && (
//             <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600">
//               <ShieldCheck size={13} />
//               <span className="text-[10px] font-bold uppercase tracking-wider">Node Active</span>
//             </div>
//           )}

//           <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${style.colorClass}`}>
//             {style.icon}
//             <span className="text-[11px] font-semibold tracking-tight">
//               {style.label} System
//             </span>
//           </div>

//           <div className="h-4 w-px bg-slate-200" />

//           <Link href="/" className="flex items-center gap-2 text-slate-400 transition-all duration-300 hover:scale-105 group cursor-pointer">
//             <Globe size={16} className="group-hover:text-[var(--brand)] transition-colors" />
//             <span className="text-[12px] font-medium group-hover:text-slate-900 transition-colors">Home</span>
//           </Link>

//           <div className="h-8 w-px bg-slate-200" />

//           <ProfileDropdown 
//             businessName={business.name} 
//             email={session.user.email} 
//             whatsapp={business.whatsappNumber}
//             googleUrl={business.googleReviewUrl}
//             brandColor={brandColor} 
//           />
//         </header>



//         {/* MAIN CONTENT AREA */}
//         <main className="flex-1  w-full min-w-0 p-4 md:p-8  bg-[#F8FAFC]">
//           <div className="max-w-[1600px] mx-auto p-4 md:p-0">
//             {children}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }


// export const dynamic = "force-dynamic";

// import { auth } from "@/auth";
// import { redirect } from "next/navigation";
// import { db } from "@/db";
// import { businesses, userPlans } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import Sidebar from "./Sidebar"; 
// import ProfileDropdown from "./dashboard/ProfileDropdown";
// import Link from "next/link";
// import { Globe, Crown, Zap, Building2, ShieldAlert, ArrowRight, ShieldCheck } from "lucide-react"; 

// export default async function DashboardLayout({ children }) {
//   const session = await auth();
//   if (!session?.user?.id) redirect("/auth");

//   const [business] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
//   const [planRecord] = await db.select().from(userPlans).where(eq(userPlans.userId, session.user.id)).limit(1);

//   if (!business) redirect("/onboarding");

//   // Logic Constants
//   const isUnverified = !business.isVerified;
//   const brandColor = business.brandColor || "#3957BB";
//   const activePlan = planRecord?.currentPlan?.toLowerCase() || "basic";

//   const planStyles = {
//     basic: {
//       label: "Basic",
//       icon: <Zap size={14} />,
//       colorClass: "bg-blue-50/50 border-blue-100 text-blue-600",
//     },
//     pro: {
//       label: "Pro",
//       icon: <Crown size={14} />,
//       colorClass: "bg-emerald-50/50 border-emerald-100 text-emerald-600",
//     },
//     business: {
//       label: "Empire",
//       icon: <Building2 size={14} />,
//       colorClass: "bg-slate-900 border-slate-800 text-white shadow-md",
//     }
//   };

//   const style = planStyles[activePlan] || planStyles.basic;

//   return (
//     <div 
//       className="flex min-h-screen w-full overflow-hidden bg-slate-50 flex-col md:flex-row"
//       style={{ "--brand": brandColor }}
//     >
//       {/* SIDEBAR NAVIGATION CONTROL */}
//       <Sidebar 
//         brandColor={brandColor} 
//         businessName={business.legalName || business.name} 
//         logoUrl={business.logoUrl} 
//         plan={activePlan}
//       />

//       {/* CORE INTERFACE WRAPPER */}
//       <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto overflow-x-hidden">
        
//         {/* MODERN SHIELD BANNER */}
//         {isUnverified && (
//           <div className="bg-slate-900 text-white py-3.5 px-4 sm:px-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between z-[40] animate-in slide-in-from-top duration-500 w-full shrink-0">
//             <div className="flex items-start sm:items-center gap-3 min-w-0">
//               <div className="p-2 bg-amber-500 rounded-xl shadow-lg shadow-amber-500/20 shrink-0 mt-0.5 sm:mt-0">
//                 <ShieldAlert size={14} className="text-slate-900" />
//               </div>
//               <div className="flex flex-col min-w-0">
//                 <p className="text-[12px] font-semibold tracking-tight leading-snug">
//                   Infrastructure in Shield Mode
//                 </p>
//                 <p className="text-[10px] text-slate-400 font-medium leading-normal mt-0.5 sm:mt-0">
//                   Connect your Google Business link to activate hardware sync
//                 </p>
//               </div>
//             </div>
//             <Link 
//               href="/dashboard/settings" 
//               className="group flex items-center justify-center gap-2 bg-white/10 hover:bg-white text-white hover:text-slate-900 px-4 sm:px-5 py-2 w-full sm:w-auto rounded-xl border border-white/10 transition-all duration-300 cursor-pointer shrink-0 text-center"
//             >
//               <span className="text-[11px] font-semibold">Connect Google</span>
//               <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform shrink-0" />
//             </Link>
//           </div>
//         )}

//         {/* HEADER CONTROL BAR */}
//         <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-5 sticky top-0 z-30 shrink-0 w-full">
          
//           {/* LEFT HEADER: NAVIGATION & STATUS CHIPS */}
//           <div className="flex items-center gap-3 sm:gap-4 min-w-0">
           
//            {/* HOME DOMAIN LINK */}
// <Link href="/" className="flex items-center gap-2 text-slate-500 transition-all duration-300 hover:scale-105 group cursor-pointer shrink-0 p-1">
//   <Globe size={16} className="group-hover:text-[var(--brand)] transition-colors shrink-0" />
//   <span className="text-[12px] font-semibold text-slate-700 group-hover:text-slate-900 transition-colors">
//     {business.name}
//   </span>
// </Link>

//             <div className="h-4 w-px bg-slate-200 hidden sm:block shrink-0" />

//             {/* APPLICATION INFRASTRUCTURE BADGE */}
//             <div className={`flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-xl border transition-all shrink-0 ${style.colorClass}`}>
//               <span className="shrink-0">{style.icon}</span>
//               <span className="text-[11px] font-bold tracking-tight uppercase sm:normal-case sm:font-semibold">
//                 {style.label}<span className="hidden sm:inline"> System</span>
//               </span>
//             </div>

//             {/* VERIFICATION BADGE */}
//             {!isUnverified && (
//               <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 shrink-0">
//                 <ShieldCheck size={13} className="shrink-0" />
//                 <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider hidden xs:inline-block">Node Active</span>
//               </div>
//             )}
//           </div>

//           {/* RIGHT HEADER: PROFILE DROP-DOWN WINDOW */}
//           <div className="flex items-center gap-3 shrink-0">
//             <div className="h-8 w-px bg-slate-200 hidden xs:block shrink-0" />
//             <div className="shrink-0">
//               <ProfileDropdown 
//                 businessName={business.name} 
//                 email={session.user.email} 
//                 whatsapp={business.whatsappNumber}
//                 googleUrl={business.googleReviewUrl}
//                 brandColor={brandColor} 
//               />
//             </div>
//           </div>
//         </header>

//         {/* MAIN VIEWPANEL INTERFACE AREA */}
//         <main className="flex-1 w-full min-w-0 p-3 sm:p-6 md:p-8 bg-[#F8FAFC]">
//           <div className="max-w-[1600px] mx-auto w-full">
//             {children}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }

// //This Code Is Commented by Aditya Salokhe
// export const dynamic = "force-dynamic";

// import { auth } from "@/auth";
// import { redirect } from "next/navigation";
// import { db } from "@/db";
// import { businesses, userPlans, subscriptions} from "@/db/schema";
// import { eq } from "drizzle-orm";
// import Sidebar from "./Sidebar"; 
// import ProfileDropdown from "./dashboard/ProfileDropdown";
// import Link from "next/link";
// import { Globe, Crown, Zap, Building2, ShieldAlert, ArrowRight, ShieldCheck, CreditCard, Lock } from "lucide-react"; 

// export default async function DashboardLayout({ children }) {
//   const session = await auth();
  
//   // 1. Check if logged in
//   if (!session?.user?.id) redirect("/auth");

//   // 2. CHECK ONBOARDING STATUS (If false, kick them to onboarding)
//   if (session.user.onboarded === false) {
//     redirect("/onboarding");
//   }

//   // 3. Fetch Business & Plan Data 
//   const [business] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
//   const [planRecord] = await db.select().from(userPlans).where(eq(userPlans.userId, session.user.id)).limit(1);
//   const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.userId, session.user.id)).limit(1);

//   // Fallback catch
//   if (!business) redirect("/onboarding");

//   // Logic Constants
//   const isPaymentActive = subscription?.status === "active"; 
//   const isUnverified = !business.isVerified;
  
//   // Banner Priority Logic
//   const showPaymentBanner = !isPaymentActive;
//   const showGoogleBanner = isPaymentActive && isUnverified;
//   const showAnyBanner = showPaymentBanner || showGoogleBanner;

//   const brandColor = business.brandColor || "#3957BB";
  
//   const activePlan = planRecord?.currentPlan?.toLowerCase() || "basic";
//   const planStyles = {
//     basic: {
//       label: "Basic",
//       icon: <Zap size={14} />,
//       colorClass: "bg-blue-50/50 border-blue-100 text-blue-600",
//     },
//     pro: {
//       label: "Pro",
//       icon: <Crown size={14} />,
//       colorClass: "bg-emerald-50/50 border-emerald-100 text-emerald-600",
//     },
//     business: {
//       label: "Empire",
//       icon: <Building2 size={14} />,
//       colorClass: "bg-slate-900 border-slate-800 text-white shadow-md",
//     }
//   };

//   const style = planStyles[activePlan] || planStyles.basic;

//   return (
//     <div 
//       className={`flex w-full bg-slate-50 flex-col md:flex-row  ${
//         !isPaymentActive ? "h-[100dvh] overflow-hidden" : "min-h-screen overflow-hidden"
//       }`}
//       style={{ "--brand": brandColor }}
//     >
//       {/* SIDEBAR NAVIGATION CONTROL */}
//       <Sidebar 
//         brandColor={brandColor} 
//         businessName={business.legalName || business.name} 
//         logoUrl={business.logoUrl} 
//         plan={activePlan}
//       />

//       {/* CORE INTERFACE WRAPPER */}
//       <div 
//         className={`flex-1 flex flex-col min-w-0 overflow-x-hidden ${
//           !isPaymentActive ? "h-full overflow-hidden" : "h-[100dvh] md:h-screen overflow-y-auto"
//         }`}
//       >
        
   

//         {/* HEADER CONTROL BAR */}
//         <header className="h-16 sm:h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-5 sticky top-0 z-30 shrink-0 w-full">
          
//           {/* LEFT HEADER: NAVIGATION & STATUS CHIPS */}
//           <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            
//             <Link href="/" className="flex items-center gap-1.5 sm:gap-2 text-slate-500 transition-all duration-300 hover:scale-105 group cursor-pointer shrink-0 p-1">
//               <Globe size={14} className="sm:w-4 sm:h-4 group-hover:text-[var(--brand)] transition-colors shrink-0" />
//               <span className="text-[11px] sm:text-[12px] font-semibold text-slate-700 group-hover:text-slate-900 transition-colors truncate max-w-[90px] sm:max-w-none">
//                 {business.name}
//               </span>
//             </Link>

//             <div className="h-4 w-px bg-slate-200 hidden sm:block shrink-0" />

//             {/* APPLICATION INFRASTRUCTURE BADGE */}
//             <div className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl border transition-all shrink-0 ${style.colorClass}`}>
//               <span className="shrink-0 scale-90 sm:scale-100">{style.icon}</span>
//               <span className="text-[9px] sm:text-[11px] font-bold tracking-tight uppercase sm:normal-case sm:font-semibold">
//                 {style.label}<span className="hidden sm:inline"> System</span>
//               </span>
//             </div>

//             {/* VERIFICATION BADGE */}
//             {!isUnverified && (
//               <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 shrink-0 hidden xs:flex">
//                 <ShieldCheck size={12} className="sm:w-[13px] sm:h-[13px] shrink-0" />
//                 <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-wider hidden md:inline-block">Node Active</span>
//               </div>
//             )}
//           </div>

//           {/* RIGHT HEADER: PROFILE DROP-DOWN WINDOW */}
//           <div className="flex items-center gap-2 sm:gap-3 shrink-0">
//             <div className="h-6 sm:h-8 w-px bg-slate-200 hidden xs:block shrink-0" />
//             <div className="shrink-0 scale-95 sm:scale-100">
//               <ProfileDropdown 
//                 businessName={business.name} 
//                 email={session.user.email} 
//                 whatsapp={business.whatsappNumber}
//                 googleUrl={business.googleReviewUrl}
//                 brandColor={brandColor} 
//               />
//             </div>
//           </div>
//         </header>

//         {/* MAIN VIEWPANEL INTERFACE AREA */}
//         <main 
//           className={`flex-1 w-full min-w-0 p-3 sm:p-6 md:p-8 bg-[#F8FAFC] relative ${
//             !isPaymentActive ? "h-full overflow-hidden" : ""
//           }`}
//         >
          
//           {/* THE BLUR WRAPPER */}
//           <div 
//             className={`h-full transition-all duration-500 ${
//               !isPaymentActive 
//                 ? "blur-md opacity-40 pointer-events-none select-none touch-none" 
//                 : "blur-0 opacity-100"
//             }`}
//           >
//             <div className="max-w-[1600px] mx-auto w-full">
//               {children}
//             </div>
//           </div>

//           {/* THE LOCK OVERLAY - Changed from z-50 to z-10 so it stays strictly behind the mobile menu */}
//           {!isPaymentActive && (
//             <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50/30 backdrop-blur-[2px] p-4 sm:p-6">
//               <div className="bg-white p-6 sm:p-8 w-full max-w-sm rounded-3xl shadow-2xl border border-slate-200 flex flex-col items-center text-center animate-in fade-in zoom-in-95 duration-300">
                
//                 <div className="w-14 h-14 sm:w-16 sm:h-16 bg-slate-50 rounded-full flex items-center justify-center mb-3 sm:mb-4 border border-slate-100 shadow-inner">
//                   <Lock size={24} className="sm:w-7 sm:h-7 text-[#3956BC]" />
//                 </div>
                
//                 <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
//                   System Locked
//                 </h2>
                
//                 <p className="text-xs sm:text-sm text-slate-500 mb-5 sm:mb-6">
//                   Your AI Engine and infrastructure nodes are currently paused. Please complete your setup to unlock full access.
//                 </p>
                
//                 <Link 
//                   href="/pricing"
//                   className="w-full py-3 sm:py-3.5 px-4 bg-[#3956BC] hover:bg-[#2d4499] text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-blue-900/20"
//                 >
//                   Unlock Dashboard
//                 </Link>
//               </div>
//             </div>
//           )}
          
//         </main>
//       </div>
//     </div>
//   );
// }
// This Code Is Commented by Aditya Salokhe

// export const dynamic = "force-dynamic";

// import { auth } from "@/auth";
// import { redirect } from "next/navigation";
// import { db } from "@/db";
// import { businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import Sidebar from "./Sidebar";

// export default async function DashboardLayout({ children }) {
//   const session = await auth();

//   if (!session?.user?.id) redirect("/auth");

//   if (session.user.onboarded === false) {
//     redirect("/onboarding");
//   }

//   const [[business]] = await Promise.all([
//     db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1),
//   ]);

//   if (!business) redirect("/onboarding");

//   const brandColor = business.brandColor || "#3b82f6";
//   const businessName = business.legalName || business.name || "Business";

//   return (
//     <div
//       className="relative flex min-h-[100dvh] w-full flex-col bg-[#f8fafc] text-[#0f172a] md:h-[100dvh]
//        md:flex-row md:overflow-hidden"
//       style={{ "--brand": brandColor }}
//     >
//       {/* Soft premium app background */}
//       <div className="pointer-events-none fixed inset-0 -z-10">
//         <div className="absolute -left-28 -top-32 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.12),transparent_64%)] blur-2xl" />
//         <div className="absolute right-[-120px] top-[20%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(234,179,8,0.10),transparent_64%)] blur-2xl" />
//         <div className="absolute bottom-[-160px] left-[35%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.07),transparent_66%)] blur-2xl" />
//       </div>

//       <Sidebar
//         brandColor={brandColor}
//         businessName={businessName}
//         logoUrl={business.logoUrl}
//       />

//       <div className="relative flex min-w-0 flex-1 flex-col md:h-[100dvh]">
//         <main className="relative min-h-0 flex-1 overflow-y-auto bg-[#f8fafc] px-1 pb-[calc(env(safe-area-inset-bottom)+88px)] pt-3 sm:px-6 sm:pt-6 md:px-8 md:pb-8 md:pt-8">
//           <div className="mx-auto w-full max-w-[1600px]">{children}</div>
//         </main>
//       </div>
//     </div>
//   );
// }

export const dynamic = "force-dynamic";

import { auth } from "@/auth"; // Removed signOut from here
import { redirect } from "next/navigation";
import { db } from "@/db";
import { businesses , subscriptions} from "@/db/schema";
import { eq } from "drizzle-orm";
import Sidebar from "./Sidebar";
import { AlertTriangle, CreditCard } from "lucide-react";

export default async function DashboardLayout({ children }) {
  const session = await auth();

  if (!session?.user?.id) redirect("/auth");

  if (session.user.onboarded === false) {
    redirect("/onboarding");
  }

  // 🔥 PERFORMANCE FIX: Fetch Business AND Subscription at the exact same time!
  const [businessResult, subResult] = await Promise.all([
    db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1),
    db.select().from(subscriptions).where(eq(subscriptions.userId, session.user.id)).limit(1)
  ]);

  const business = businessResult[0];
  const userSub = subResult[0];

  if (!business) redirect("/onboarding");

  const brandColor = business.brandColor || "#3b82f6";
  const businessName = business.legalName || business.name || "Business";

// 3. EXPIRED LOGIC CHECK (Bulletproof)
  const isExpired = userSub && userSub.currentPeriodEnd && (new Date() > new Date(userSub.currentPeriodEnd));
  const noSubscription = !userSub || userSub.status !== "active";

  // 🔥 TEMPORARY DEBUG: Look in your VS Code terminal to see exactly what dates the server sees!
  console.log("--- EXPIRATION CHECK ---");
  console.log("Today's Date:", new Date());
  console.log("DB Expiry Date:", userSub?.currentPeriodEnd);
  console.log("Is Expired?", isExpired);
  console.log("------------------------");
  
  // IF EXPIRED OR NEVER SUBSCRIBED -> SHOW LOCKOUT SCREEN
  if (isExpired || noSubscription) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 font-['Poppins',sans-serif]">
        <div className="bg-white max-w-md w-full rounded-3xl p-8 text-center shadow-2xl">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle size={40} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Payment Pending</h2>
          <p className="text-sm font-medium text-slate-500 mb-8 leading-relaxed">
            {isExpired 
              ? "Your subscription period has ended. Please renew your plan to regain access to your dashboard and automations." 
              : "You do not have an active plan. Please subscribe to activate your dashboard."}
          </p>
            
          <a 
            href="/upgrade"
            className="w-full py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg"
          >
            <CreditCard size={18}/> Proceed to Payment
          </a>
            
        </div>
      </div>
    );
  }
  
  return (
    <div
      className="relative flex min-h-[100dvh] w-full flex-col bg-[#f8fafc] text-[#0f172a] md:h-[100dvh]
        md:flex-row md:overflow-hidden"
      style={{ "--brand": brandColor }}
    >
      {/* Soft premium app background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-28 -top-32 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.12),transparent_64%)] blur-2xl" />
        <div className="absolute right-[-120px] top-[20%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(234,179,8,0.10),transparent_64%)] blur-2xl" />
        <div className="absolute bottom-[-160px] left-[35%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.07),transparent_66%)] blur-2xl" />
      </div>

      <Sidebar
        brandColor={brandColor}
        businessName={businessName}
        logoUrl={business.logoUrl}
      />

      <div className="relative flex min-w-0 flex-1 flex-col md:h-[100dvh]">
        <main className="relative min-h-0 flex-1 overflow-y-auto bg-[#f8fafc] px-1 pb-[calc(env(safe-area-inset-bottom)+88px)] pt-3 sm:px-6 sm:pt-6 md:px-8 md:pb-8 md:pt-8">
          <div className="mx-auto w-full max-w-[1600px]">{children}</div>
        </main>
      </div>
    </div>
  );
}