// "use client";

// import {
//   ArrowRight,
//   Bot,
//   Check,
//   CheckCircle2,
//   CreditCard,
//   Lock,
//   MessageSquareText,
//   QrCode,
//   ShieldCheck,
//   Sparkles,
//   TrendingUp,
//   WandSparkles,
//   Zap,
// } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { useState } from "react";

// const features = [
//   {
//     icon: QrCode,
//     title: "AI Google Reviews",
//     eyebrow: "Reputation Engine",
//     description:
//       "Turn every customer interaction into a smarter review and reputation workflow.",
//     bullets: [
//       "QR & NFC Review Gateway",
//       "Reputation Shield",
//       "AI Review Writer & Replier",
//       "Multi-location Analytics",
//     ],
//     iconBg: "bg-amber-50",
//     iconColor: "text-amber-600",
//   },
//   {
//     icon: TrendingUp,
//     title: "AI Digital Business Card",
//     eyebrow: "Sales Engine",
//     description:
//       "Convert your business profile into a powerful digital experience built for leads.",
//     bullets: [
//       "Dynamic Mini Website",
//       "WhatsApp Catalog",
//       "1-Click UPI Payments",
//       "Calendly Booking",
//     ],
//     iconBg: "bg-blue-50",
//     iconColor: "text-blue-600",
//   },
//   {
//     icon: MessageSquareText,
//     title: "WhatsApp Customer Hub",
//     eyebrow: "Marketing Engine",
//     description:
//       "Centralize customer leads, follow-ups and messaging workflows in one place.",
//     bullets: [
//       "Customer CRM",
//       "Audience Management",
//       "Click-to-Send Workflows",
//       "Appointment Reminders",
//     ],
//     iconBg: "bg-emerald-50",
//     iconColor: "text-emerald-600",
//   },
//   {
//     icon: Bot,
//     title: "AI Marketing Manager",
//     eyebrow: "Strategy Engine",
//     description:
//       "Get practical daily insights and campaigns tailored to what your business sells.",
//     bullets: [
//       "Executive Briefing",
//       "Market Pulse",
//       "Campaign Generator",
//       "Growth Strategies",
//     ],
//     iconBg: "bg-violet-50",
//     iconColor: "text-violet-600",
//   },
//   {
//     icon: WandSparkles,
//     title: "AI Brand Studio",
//     eyebrow: "Content Engine",
//     description:
//       "Create polished promotional content, social posts and copy without starting from scratch.",
//     bullets: [
//       "Promotional Designs",
//       "Festival Posts",
//       "Story Templates",
//       "AI Captions & Hashtags",
//     ],
//     iconBg: "bg-fuchsia-50",
//     iconColor: "text-fuchsia-600",
//   },
// ];

// export default function UnlockClient({ businessName }) {
//   const router = useRouter();
//   const [loading, setLoading] = useState(false);

//   const handleUpgrade = () => {
//     setLoading(true);
//     router.push("/pricing");
//   };

//   return (
//     <main className="min-h-screen bg-[#f8fafc] font-['Poppins',sans-serif] text-slate-700">
//       <div className="mx-auto max-w-7xl px-5 md:px-1 space-y-4 p-4 sm:space-y-6 sm:p-6 lg:p-8">
//         {/* =====================================================
//             HERO
//         ====================================================== */}
//         <section className="relative overflow-hidden rounded-[1.5rem] border border-slate-800 bg-slate-950 p-5 text-white shadow-xl sm:rounded-[2rem] sm:p-8">
//           <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#3956BC]/25 blur-[90px]" />

//           <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-violet-500/10 blur-[90px]" />

//           <div className="relative z-10">
//             {/* Eyebrow */}
//             <div className="mb-5 flex flex-wrap items-center gap-2">
//               <span className="inline-flex items-center gap-1.5 rounded-lg bg-white
//                px-3 py-1.5 text-[10px] font-base text-slate-900 shadow-sm">
//                 <Sparkles size={11} className="text-green-600" />
//                 Welcome to BrandSync
//               </span>

//               <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/20
//                bg-amber-400/10 px-3 py-1 text-[9px] font-base  tracking-widest text-amber-300">

//                 Preview Mode
//               </span>
//             </div>

//             <div className="flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">
//               {/* Heading */}
//               <div className="max-w-3xl">
//                 <p className="mb-2 text-[9px] font-base uppercase tracking-[0.2em] text-blue-300">
//                   BrandSync Workspace
//                 </p>

//                 <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
//                   Welcome,{" "}
//                   <span className="text-blue-300">
//                     {businessName}
//                   </span>
//                   .
//                   <br />
//                   <span className="text-slate-300">
//                     Your growth workspace is ready.
//                   </span>
//                 </h1>

//                 <p className="mt-4 max-w-2xl text-xs font-medium leading-6 text-slate-400 sm:text-sm">
//                   Your business setup is complete. Activate your BrandSync
//                   subscription to unlock the complete AI-powered toolkit for
//                   reputation, customer engagement, marketing and brand growth.
//                 </p>

//                 <div className="mt-5 flex flex-wrap gap-2">
//                   <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-300">
//                     <ShieldCheck size={11} />
//                     Secure Platform
//                   </span>

//                   <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-300">
//                     <Bot size={11} />
//                     AI Powered
//                   </span>

//                   <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-300">
//                     <Zap size={11} />
//                     Automation Ready
//                   </span>
//                 </div>
//               </div>

//               {/* CTA */}
//               <div className="w-full xl:w-[290px]">
//                 <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md">
//                   <div className="flex items-center justify-between gap-3">
//                     <div>
//                       <p className="text-[9px] font-bold 
//                        tracking-widest text-slate-500">
//                         Current Access
//                       </p>

//                       <p className="mt-1 text-sm font-bold text-white">
//                         Preview Mode
//                       </p>
//                     </div>

//                     <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-400/10 text-amber-300">
//                       <CreditCard size={18} />
//                     </div>
//                   </div>

//                   <div className="my-4 h-px bg-white/10" />

//                   <p className="text-[10px] font-medium leading-5 text-slate-400">
//                     Your paid dashboard modules are locked. Activate a plan to
//                     start using your BrandSync growth tools.
//                   </p>

//                   <button
//                     type="button"
//                     onClick={handleUpgrade}
//                     disabled={loading}
//                     className="mt-4 flex w-full items-center justify-center gap-2 
//                     rounded-xl bg-[#3956BC] py-3 text-xs font-bold text-white  hover:bg-[#3049a5] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     <CreditCard size={14} />
//                     {loading ? "Opening Pricing..." : "Review & Unlock (Buy Plan)"}
//                     {!loading && <ArrowRight size={14} />}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* =====================================================
//             STATUS
//         ====================================================== */}
//         <section className="rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5">
//           <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//             <div className="flex items-center gap-3">
//               <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-600">
//                 <CreditCard size={17} />
//               </div>

//               <div>
//                 <div className="flex flex-wrap items-center gap-2">
//                   <p className="text-xs font-bold text-slate-900">
//                     Subscription not activated
//                   </p>

//                   <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 
//                   px-2 py-1 text-[8px] font-base  tracking-widest text-amber-600">
//                     Preview
//                   </span>
//                 </div>

//                 <p className="mt-1 text-[10px] font-medium leading-5 text-slate-500">
//                   {businessName} is currently viewing BrandSync in preview
//                   mode. Activate a plan to access the full dashboard.
//                 </p>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={handleUpgrade}
//               disabled={loading}
//               className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-[10px] font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50 active:scale-[0.98] disabled:opacity-60"
//             >
//               Review Plans
//               <ArrowRight size={13} />
//             </button>
//           </div>
//         </section>

//         {/* =====================================================
//             SECTION TITLE
//         ====================================================== */}
//         <div className="pt-3 pl-2">
//           <div className="mb-2 flex items-center gap-1.5 text-[10px] font-base  tracking-widest text-slate-400">
//             <Sparkles size={12} className="text-rose-500" />
//             Unlock the ecosystem
//           </div>

//           <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
//                 Everything waiting inside <span className="text-[#3049A5]">BrandSync</span>
//               </h2>

//               <p className="mt-1 max-w-2xl text-[11px] font-medium leading-5 text-slate-500">
//                 Five connected engines designed to help your business build
//                 trust, convert leads and automate everyday growth.
//               </p>
//             </div>

//             <span className="w-fit rounded-lg bg-slate-100 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-500">
//               5 Growth Engines
//             </span>
//           </div>
//         </div>

//         {/* =====================================================
//             FEATURE BENTO GRID
//         ====================================================== */}
//         <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12">
//           {features.map((feature, index) => {
//             const Icon = feature.icon;

//             return (
//               <article
//                 key={feature.title}
//                 className={`group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg sm:p-6 ${
//                   index < 2
//                     ? "xl:col-span-6"
//                     : "xl:col-span-4"
//                 }`}
//               >
//                 <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-slate-100/70 blur-3xl transition-all duration-500 group-hover:bg-blue-100/50" />

//                 <div className="relative z-10">
//                   <div className="flex items-start justify-between gap-3">
//                     <div
//                       className={`grid h-11 w-11 place-items-center rounded-2xl ${feature.iconBg} ${feature.iconColor}`}
//                     >
//                       <Icon size={19} />
//                     </div>

//                     <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-[8px] font-base  tracking-widest text-slate-400">
//                       <Lock size={10} className="text-green-500" />
//                       Locked
//                     </span>
//                   </div>

//                   <div className="mt-5">
//                     <p className="text-[9px] font-semibold  tracking-widest text-slate-400">
//                       {feature.eyebrow}
//                     </p>

//                     <h3 className="mt-1.5 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
//                       {feature.title}
//                     </h3>

//                     <p className="mt-2 text-[11px] font-medium leading-6 text-slate-500">
//                       {feature.description}
//                     </p>
//                   </div>

//                   <div className="mt-5 grid gap-2 sm:grid-cols-2">
//                     {feature.bullets.map((bullet) => (
//                       <div
//                         key={bullet}
//                         className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2.5"
//                       >
//                         <CheckCircle2
//                           size={13}
//                           className="shrink-0 text-green-700"
//                         />

//                         <span className="text-[9px] font-bold text-slate-600">
//                           {bullet}
//                         </span>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </article>
//             );
//           })}
//         </section>

//         {/* =====================================================
//             PREMIUM CTA
//         ====================================================== */}
//         <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-7">
//           <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#3956BC]/10 blur-[80px]" />

//           <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
//             <div className="max-w-2xl">
//               <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold  tracking-[0.5px] text-[#3956BC]">
//                 <Zap size={12} />
//                 Ready to grow?
//               </div>

//               <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
//                 Turn {businessName} into an automated growth engine.
//               </h2>

//               <p className="mt-2 text-[11px] font-medium leading-6 text-slate-500">
//                 Activate BrandSync to unlock reviews, CRM, WhatsApp
//                 automation, AI marketing and brand-content tools.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={handleUpgrade}
//               disabled={loading}
//               className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-xs font-bold text-white shadow-lg transition-all hover:bg-black active:scale-[0.98] disabled:opacity-60"
//             >
//               {loading ? "Opening Pricing..." : "Unlock BrandSync"}
//               {!loading && <ArrowRight size={14} />}
//             </button>
//           </div>
//         </section>

//         <div className="pb-3 text-center">
//           <p className="text-[9px] font-medium text-slate-400">
//             BrandSync · AI Brand Growth & Marketing Automation Platform
//           </p>
//         </div>
//       </div>
//     </main>
//   );
// }


"use client";

import {
  ArrowRight,
  Bot,
  CheckCircle2,
  CreditCard,
  Lock,
  LogOut,
  MessageSquareText,
  QrCode,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  WandSparkles,
  Zap,
} from "lucide-react";

import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

/* =========================================================
   FEATURES
========================================================= */

const features = [
  {
    icon: QrCode,
    title: "AI Google Reviews",
    eyebrow: "Reputation Engine",
    description:
      "Turn every customer interaction into a smarter review and reputation workflow.",
    bullets: [
      "QR & NFC Review Gateway",
      "Reputation Shield",
      "AI Review Writer & Replier",
      "Multi-location Analytics",
    ],
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },

  {
    icon: TrendingUp,
    title: "AI Digital Business Card",
    eyebrow: "Sales Engine",
    description:
      "Convert your business profile into a powerful digital experience built for leads.",
    bullets: [
      "Dynamic Mini Website",
      "WhatsApp Catalog",
      "1-Click UPI Payments",
      "Calendly Booking",
    ],
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },

  {
    icon: MessageSquareText,
    title: "WhatsApp Customer Hub",
    eyebrow: "Marketing Engine",
    description:
      "Centralize customer leads, follow-ups and messaging workflows in one place.",
    bullets: [
      "Customer CRM",
      "Audience Management",
      "Click-to-Send Workflows",
      "Appointment Reminders",
    ],
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },

  {
    icon: Bot,
    title: "AI Marketing Manager",
    eyebrow: "Strategy Engine",
    description:
      "Get practical daily insights and campaigns tailored to what your business sells.",
    bullets: [
      "Executive Briefing",
      "Market Pulse",
      "Campaign Generator",
      "Growth Strategies",
    ],
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },

  {
    icon: WandSparkles,
    title: "AI Brand Studio",
    eyebrow: "Content Engine",
    description:
      "Create polished promotional content, social posts and copy without starting from scratch.",
    bullets: [
      "Promotional Designs",
      "Festival Posts",
      "Story Templates",
      "AI Captions & Hashtags",
    ],
    iconBg: "bg-fuchsia-50",
    iconColor: "text-fuchsia-600",
  },
];

/* =========================================================
   COMPONENT
========================================================= */

export default function UnlockClient({
  businessName,
}) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [loggingOut, setLoggingOut] =
    useState(false);

  /* =======================================================
     UPGRADE
  ======================================================= */

  const handleUpgrade = () => {
    if (loading || loggingOut) return;

    setLoading(true);

    router.push("/pricing");
  };

  /* =======================================================
     LOGOUT
  ======================================================= */

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      await signOut({
        callbackUrl: "/auth",
      });
    } catch (error) {
      console.error(
        "LOGOUT_ERROR:",
        error
      );

      setLoggingOut(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8fafc] pt-[calc(1rem+var(--safe-area-top))] font-['Poppins',sans-serif] text-slate-700">
      <div className="mx-auto w-full max-w-7xl space-y-4 p-4 sm:space-y-6 sm:p-6 lg:p-8">

        {/* =====================================================
            TOP BAR
        ====================================================== */}

        <header className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-white px-4 py-3 shadow-sm sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="/whitebglogo.png"
              alt="BrandSync"
              className="h-8 w-auto object-contain sm:h-9"
            />

            <div className="hidden h-5 w-px bg-slate-200 sm:block" />

            <div className="hidden min-w-0 sm:block">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Business Workspace
              </p>

              <p className="mt-0.5 max-w-[260px] truncate text-xs font-semibold text-slate-700">
                {businessName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[10px] font-bold text-slate-700 shadow-sm transition hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
          >
            <LogOut size={14} />

            {loggingOut
              ? "Logging out..."
              : "Logout"}
          </button>
        </header>

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="relative overflow-hidden rounded-[1.5rem] border border-slate-800 bg-slate-950 p-5 text-white shadow-xl sm:rounded-[2rem] sm:p-8">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#3956BC]/25 blur-[90px]" />

          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-violet-500/10 blur-[90px]" />

          <div className="relative z-10">

            {/* =================================================
                EYEBROW
            ================================================== */}

            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-[10px] font-medium text-slate-900 shadow-sm">
                <Sparkles
                  size={11}
                  className="text-green-600"
                />

                Welcome to BrandSync
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-[9px] font-medium tracking-widest text-amber-300">
                <CreditCard size={10} />

                PAYMENT SKIPPED
              </span>
            </div>

            <div className="flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">

              {/* =================================================
                  HEADING
              ================================================== */}

              <div className="max-w-3xl">
                <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-blue-300">
                  BrandSync Workspace
                </p>

                <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Welcome,{" "}
                  <span className="text-blue-300">
                    {businessName}
                  </span>
                  .
                  <br />

                  <span className="text-slate-300">
                    Your workspace is ready.
                  </span>
                </h1>

                <p className="mt-4 max-w-2xl text-xs font-medium leading-6 text-slate-400 sm:text-sm">
                  Your business setup is complete.
                  You have skipped payment for now,
                  so your BrandSync workspace is in
                  preview mode. Activate a plan to
                  unlock the complete platform.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-300">
                    <ShieldCheck size={11} />
                    Secure Platform
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-300">
                    <Bot size={11} />
                    AI Powered
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-300">
                    <Zap size={11} />
                    Automation Ready
                  </span>
                </div>
              </div>

              {/* =================================================
                  CTA CARD
              ================================================== */}

              <div className="w-full xl:w-[290px]">
                <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-md">

                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[9px] font-bold tracking-widest text-slate-500">
                        Current Access
                      </p>

                      <p className="mt-1 text-sm font-bold text-white">
                        Preview Mode
                      </p>
                    </div>

                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-amber-400/10 text-amber-300">
                      <CreditCard size={18} />
                    </div>
                  </div>

                  <div className="my-4 h-px bg-white/10" />

                  <p className="text-[10px] font-medium leading-5 text-slate-400">
                    Payment was skipped. Your account
                    remains available in preview mode.
                    Activate a plan whenever you're ready.
                  </p>

                  <button
                    type="button"
                    onClick={handleUpgrade}
                    disabled={
                      loading ||
                      loggingOut
                    }
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#3956BC] py-3 text-xs font-bold text-white transition-all hover:bg-[#3049a5] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <CreditCard size={14} />

                    {loading
                      ? "Opening Pricing..."
                      : "Review & Unlock"}

                    {!loading && (
                      <ArrowRight size={14} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            STATUS
        ====================================================== */}

        <section className="rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-600">
                <CreditCard size={17} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs font-bold text-slate-900">
                    Payment skipped
                  </p>

                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-[8px] font-bold uppercase tracking-widest text-amber-600">
                    Preview
                  </span>
                </div>

                <p className="mt-1 text-[10px] font-medium leading-5 text-slate-500">
                  Your BrandSync account is registered,
                  but no paid subscription is active yet.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleUpgrade}
              disabled={
                loading ||
                loggingOut
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-[10px] font-bold text-slate-700 shadow-sm transition-all hover:bg-slate-50 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              Review Plans
              <ArrowRight size={13} />
            </button>
          </div>
        </section>

        {/* =====================================================
            SECTION TITLE
        ====================================================== */}

        <div className="pt-3 pl-2">
          <div className="mb-2 flex items-center gap-1.5 text-[10px] font-medium tracking-widest text-slate-400">
            <Sparkles
              size={12}
              className="text-rose-500"
            />

            Unlock the ecosystem
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Everything waiting inside{" "}
                <span className="text-[#3049A5]">
                  BrandSync
                </span>
              </h2>

              <p className="mt-1 max-w-2xl text-[11px] font-medium leading-5 text-slate-500">
                Five connected engines designed to
                help your business build trust,
                convert leads and automate everyday
                growth.
              </p>
            </div>

            <span className="w-fit rounded-lg bg-slate-100 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-slate-500">
              5 Growth Engines
            </span>
          </div>
        </div>

        {/* =====================================================
            FEATURE BENTO GRID
        ====================================================== */}

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-12">
          {features.map(
            (feature, index) => {
              const Icon =
                feature.icon;

              return (
                <article
                  key={
                    feature.title
                  }
                  className={`group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg sm:p-6 ${
                    index < 2
                      ? "xl:col-span-6"
                      : "xl:col-span-4"
                  }`}
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-slate-100/70 blur-3xl transition-all duration-500 group-hover:bg-blue-100/50" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`grid h-11 w-11 place-items-center rounded-2xl ${feature.iconBg} ${feature.iconColor}`}
                      >
                        <Icon size={19} />
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1.5 text-[8px] font-medium tracking-widest text-slate-400">
                        <Lock
                          size={10}
                          className="text-green-500"
                        />

                        Locked
                      </span>
                    </div>

                    <div className="mt-5">
                      <p className="text-[9px] font-semibold tracking-widest text-slate-400">
                        {
                          feature.eyebrow
                        }
                      </p>

                      <h3 className="mt-1.5 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                        {
                          feature.title
                        }
                      </h3>

                      <p className="mt-2 text-[11px] font-medium leading-6 text-slate-500">
                        {
                          feature.description
                        }
                      </p>
                    </div>

                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {feature.bullets.map(
                        (bullet) => (
                          <div
                            key={
                              bullet
                            }
                            className="flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2.5"
                          >
                            <CheckCircle2
                              size={13}
                              className="shrink-0 text-green-700"
                            />

                            <span className="text-[9px] font-bold text-slate-600">
                              {
                                bullet
                              }
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </article>
              );
            }
          )}
        </section>

        {/* =====================================================
            PREMIUM CTA
        ====================================================== */}

        <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-7">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#3956BC]/10 blur-[80px]" />

          <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div className="max-w-2xl">
              <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.5px] text-[#3956BC]">
                <Zap size={12} />
                Ready to grow ?
              </div>

              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Turn{" "}
                {businessName}{" "}
                into an automated growth engine.
              </h2>

              <p className="mt-2 text-[11px] font-medium leading-6 text-slate-500">
                Activate BrandSync to unlock reviews,
                CRM, WhatsApp automation, AI marketing
                and brand-content tools.
              </p>
            </div>

            <button
              type="button"
              onClick={handleUpgrade}
              disabled={
                loading ||
                loggingOut
              }
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-xs font-bold text-white shadow-lg transition-all hover:bg-black active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Opening Pricing..."
                : "Unlock BrandSync"}

              {!loading && (
                <ArrowRight size={14} />
              )}
            </button>
          </div>
        </section>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <div className="pb-3 text-center">
          <p className="text-[9px] font-medium text-slate-400">
            BrandSync · AI Brand Growth &
            Marketing Automation Platform
          </p>
        </div>
      </div>
    </main>
  );
}