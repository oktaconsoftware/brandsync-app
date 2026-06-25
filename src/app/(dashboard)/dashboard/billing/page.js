// export const dynamic = "force-dynamic";

// import { auth } from "@/auth";
// import { db } from "@/db";
// import { userPlans } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import Link from "next/link";
// import { Check, ArrowLeft, Zap, Shield, Crown } from "lucide-react"; // Assuming lucide-react is installed

// /* ================= CONFIG ================= */

// const PLAN_ORDER = ["basic", "pro", "business"];

// const PLAN_PRICES = {
//   basic: "399",
//   pro: "799",
//   business: "1499",
// };

// const PLAN_FEATURES = {
//   basic: ["QR review page", "Manual WhatsApp trigger", "Limited requests"],
//   pro: ["Automated WhatsApp reviews", "NFC + QR", "Unlimited requests", "Review monitoring"],
//   business: ["Multi-location", "Team access", "Advanced analytics", "Priority Support"],
// };

// /* ================= PAGE ================= */

// export default async function BillingPage() {

//   const session = await auth();
//   const userId = session?.user?.id; // This will now match your dashboard logic

//   if (!userId) return center("Unauthorized - Please log in");

// const [planRow] = await db
//   .select()
//   .from(userPlans)
//   .where(eq(userPlans.userId, userId))
//   .limit(1);

//   if (!planRow) return center("No plan found for this account")

//   if (!userId) return center("Unauthorized");


//   if (!planRow) return center("No plan found");

//   const { currentPlan, nextPlan, cycleEndsAt } = planRow;

//   return (
//     <main className="min-h-screen bg-[#F8FAFC] px-4 py-16">
//       <div className="max-w-6xl mx-auto">
//         {/* HEADER */}
//         <header className="mb-16 text-center">
//           <Link
//             href="/dashboard"
//             className="group inline-flex items-center gap-2 mb-8 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
//           >
//             <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
//             Back to dashboard
//           </Link>

//           <h1 className="text-5xl font-extrabold text-slate-900 tracking-tight">
//             Plans & Billing
//           </h1>
//           <p className="mt-4 text-lg text-slate-600 max-w-xl mx-auto">
//             Choose the best plan for your business growth. 
//             Flexible billing, cancel or switch anytime.
//           </p>

//           {nextPlan && cycleEndsAt && (
//             <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-800 text-sm font-medium">
//               <span className="relative flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
//               </span>
//               Plan switching to <span className="uppercase font-bold mx-1">{nextPlan}</span> on {formatDate(cycleEndsAt)}
//             </div>
//           )}
//         </header>

//         {/* PLANS GRID */}
//         <div className="grid lg:grid-cols-3 gap-8 items-start">
//       {PLAN_ORDER.map((plan) => (
//   <PlanCard
//     key={plan}
//     plan={plan}
//     currentPlan={planRow.currentPlan}
//     nextPlan={planRow.nextPlan}
//     cycleEndsAt={planRow.cycleEndsAt} // Pass it here
//   />
// ))}
//         </div>
//       </div>
//     </main>
//   );
// }

// /* ================= PLAN CARD ================= */

// function PlanCard({ plan, currentPlan, nextPlan, cycleEndsAt }) {
//   const state = getPlanState(plan, currentPlan, nextPlan);
//   const isPro = plan === "pro";
//   const isCurrent = state === "current" || state === "current_pending_downgrade";

//   return (
//     <div
//       className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 ${
//         isPro 
//           ? "bg-white ring-4 ring-[#3957BB] ring-opacity-10 shadow-2xl scale-105 z-10" 
//           : "bg-white border border-slate-200 shadow-sm hover:shadow-md"
//       } ${isCurrent ? "border-[#3957BB]" : ""}`}
//     >
//       {isPro && (
//         <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#3957BB] text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase">
//           Most Popular
//         </div>
//       )}

//       <div className="flex justify-between items-start mb-6">
//         <div>
//           <h3 className="text-xl font-bold capitalize text-slate-900">{plan}</h3>
//           <p className="text-slate-500 text-sm mt-1">Perfect for growing teams</p>
//         </div>
//         <div className={`p-2 rounded-xl ${isPro ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-600"}`}>
//           {plan === "basic" && <Zap size={20} />}
//           {plan === "pro" && <Shield size={20} />}
//           {plan === "business" && <Crown size={20} />}
//         </div>
//       </div>

//       <div className="mb-8">
//         <div className="flex items-baseline gap-1">
//           <span className="text-sm font-bold text-slate-500">₹</span>
//           <span className="text-5xl font-black text-slate-900 tracking-tight">
//             {PLAN_PRICES[plan]}
//           </span>
//           <span className="text-slate-500 font-medium">/mo</span>
//         </div>
//       </div>

//       <ul className="space-y-4 mb-10 flex-grow">
//         {PLAN_FEATURES[plan].map((feature) => (
//           <li key={feature} className="flex items-start gap-3 text-slate-600 text-sm leading-tight">
//             <div className="mt-0.5 bg-emerald-100 rounded-full p-0.5">
//               <Check size={12} className="text-emerald-600 stroke-[3]" />
//             </div>
//             {feature}
//           </li>
//         ))}
//       </ul>

//       {/* ACTIONS */}
//       <div className="mt-auto space-y-3">
//         {state === "current" && (
//           <div className="w-full text-center py-3 rounded-xl bg-slate-50 text-slate-500 font-bold text-sm border border-slate-200">
//             Active Now
//           </div>
//         )}

//         {state === "upgrade" && (
//           <form action="/api/billing/upgrade" method="POST">
//             <input type="hidden" name="plan" value={plan} />
//             <button className={`w-full py-4 rounded-2xl font-bold text-sm transition-all active:scale-[0.98] shadow-lg shadow-blue-200 ${
//               isPro ? "bg-[#3957BB] text-white hover:bg-[#2e4696]" : "bg-slate-900 text-white hover:bg-slate-800"
//             }`}>
//               Upgrade to {capitalize(plan)}
//             </button>
//           </form>
//         )}

//         {state === "downgrade" && (
//           <form action="/api/billing/downgrade" method="POST">
//             <input type="hidden" name="plan" value={plan} />
//             <button className="w-full py-3 rounded-xl font-semibold text-sm text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors">
//               Switch to {capitalize(plan)}
//             </button>
//           </form>
//         )}

//         {state === "scheduled" && (
//           <div className="text-center p-3 rounded-xl bg-blue-50 border border-blue-100">
//             <p className="text-[11px] uppercase tracking-wider font-bold text-blue-600">Scheduled</p>
//             <p className="text-xs text-blue-500">{formatDate(cycleEndsAt)}</p>
//           </div>
//         )}

//         {state === "current_pending_downgrade" && (
//           <div className="text-center p-3 rounded-xl bg-amber-50 border border-amber-100">
//             <p className="text-[11px] uppercase tracking-wider font-bold text-amber-600">Pending Downgrade</p>
//             <p className="text-xs text-amber-500">Ends {formatDate(cycleEndsAt)}</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// /* ================= LOGIC & HELPERS ================= */

// function getPlanState(plan, currentPlan, nextPlan) {
//   if (plan === currentPlan && !nextPlan) return "current";
//   if (plan === currentPlan && nextPlan) return "current_pending_downgrade";
//   if (plan === nextPlan) return "scheduled";
//   if (PLAN_ORDER.indexOf(plan) > PLAN_ORDER.indexOf(currentPlan)) return "upgrade";
//   return "downgrade";
// }

// function formatDate(date) {
//   if (!date) return "N/A"; // Prevents the 1970 error
//   const d = new Date(date);
//   // Check if the date is actually valid
//   if (isNaN(d.getTime())) return "N/A"; 
  
//   return d.toLocaleDateString('en-IN', { 
//     day: 'numeric', 
//     month: 'short', 
//     year: 'numeric' 
//   });
// }

// function capitalize(str) {
//   return str.charAt(0).toUpperCase() + str.slice(1);
// }

// function center(text) {
//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
//       <div className="w-12 h-12 rounded-full bg-slate-200 animate-pulse" />
//       <span className="text-slate-500 font-medium tracking-wide">{text}</span>
//     </div>
//   );
// }



export const dynamic = "force-dynamic";

import { auth } from "@/auth";
import { db } from "@/db";
import { userPlans } from "@/db/schema";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { Check, ArrowLeft, Zap, Shield, Crown } from "lucide-react";

/* ================= CONFIG ================= */

const PLAN_ORDER = ["basic", "pro", "business"];

const PLAN_PRICES = {
  basic: "399",
  pro: "799",
  business: "1499",
};

const PLAN_FEATURES = {
  basic: ["QR review page", "Manual WhatsApp trigger", "Limited requests"],
  pro: ["Automated WhatsApp reviews", "NFC + QR", "Unlimited requests", "Review monitoring"],
  business: ["Multi-location", "Team access", "Advanced analytics", "Priority Support"],
};

/* ================= MAIN PAGE ================= */

export default async function BillingPage() {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return center("Unauthorized - Please log in");

  const [planRow] = await db
    .select()
    .from(userPlans)
    .where(eq(userPlans.userId, userId))
    .limit(1);

  if (!planRow) return center("No plan found for this account");

  const { currentPlan, nextPlan, cycleEndsAt } = planRow;

  return (
    <main className=" bg-[#F8FAFC] px-4 py-10 font-['Poppins',sans-serif]">
      {/* ADD SHIMMER ANIMATION STYLE */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite linear;
          background-size: 200% 100%;
        }
      `}} />

      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <header className="mb-10 text-center">
          
          <h1 className="text-4xl font-[400] font-bold text-slate-900 tracking-tighter">
            Plans & Billing
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-xl mx-auto font-medium">
            Choose the best plan for your business growth. 
            Flexible billing, cancel or switch anytime.
          </p>

          {nextPlan && cycleEndsAt && (
            <div className="mt-8 inline-flex items-center gap-2 px-6 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-800 text-sm font-bold uppercase tracking-tight">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Switching to {nextPlan} on {formatDate(cycleEndsAt)}
            </div>
          )}
        </header>

        {/* PLANS GRID */}
        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {PLAN_ORDER.map((plan) => (
            <PlanCard
              key={plan}
              plan={plan}
              currentPlan={currentPlan}
              nextPlan={nextPlan}
              cycleEndsAt={cycleEndsAt}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

/* ================= PLAN CARD COMPONENT ================= */

function PlanCard({ plan, currentPlan, nextPlan, cycleEndsAt }) {
  const state = getPlanState(plan, currentPlan, nextPlan);
  const isPro = plan === "pro";
  const isActive = state === "current" || state === "current_pending_downgrade";

  return (
    <div
      className={`relative flex flex-col p-8 rounded-[2.5rem] transition-all duration-500 bg-white ${
        isActive 
          ? "ring-4 ring-emerald-500/20 border-2 border-emerald-500 shadow-2xl shadow-emerald-100 scale-[1.03] z-10" 
          : isPro 
            ? "ring-4 ring-[#3957BB]/10 border border-[#3957BB]/20 shadow-xl" 
            : "border border-slate-200 shadow-sm hover:shadow-md"
      }`}
    >
      {/* ACTIVE BADGE */}
     

      {isPro && !isActive && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#3957BB] text-white px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase shadow-lg">
          Most Popular
        </div>
      )}

      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-2xl font-[700] capitalize text-slate-900 tracking-tight">{plan}</h3>
          <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest mt-1">
            {plan === 'basic' ? 'Starter engine' : plan === 'pro' ? 'Growth engine' : 'Enterprise power'}
          </p>
        </div>
        <div className={`p-3 rounded-2xl ${isActive ? "bg-emerald-50 text-emerald-600" : isPro ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-600"}`}>
          {plan === "basic" && <Zap size={22} />}
          {plan === "pro" && <Shield size={22} />}
          {plan === "business" && <Crown size={22} />}
        </div>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-bold text-slate-400">₹</span>
          <span className="text-5xl font-[700] text-slate-900 tracking-tighter">
            {PLAN_PRICES[plan]}
          </span>
          <span className="text-slate-400 font-bold text-xs uppercase tracking-widest ml-1">/ Month</span>
        </div>
      </div>

      <ul className="space-y-4 mb-10 flex-grow">
        {PLAN_FEATURES[plan].map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-slate-600 text-[13px] font-medium leading-tight">
            <div className={`mt-0.5 rounded-full p-0.5 ${isActive ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"}`}>
              <Check size={12} className="stroke-[4]" />
            </div>
            {feature}
          </li>
        ))}
      </ul>

      {/* ACTIONS WITH ANIMATION */}
      <div className="mt-auto space-y-3">
        {state === "current" && (
          <div className="relative overflow-hidden group rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 via-emerald-500/40 to-emerald-400/20 animate-shimmer" />
            <div className="relative w-full flex items-center justify-center gap-3 py-4 bg-emerald-50 border border-emerald-200 text-emerald-700 font-black text-[10px] uppercase tracking-[0.2em]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Active Membership
            </div>
          </div>
        )}

        {state === "upgrade" && (
          <form action="/api/billing/upgrade" method="POST">
            <input type="hidden" name="plan" value={plan} />
            <button className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all hover:translate-y-[-2px] active:scale-[0.98] shadow-xl ${
              isPro 
                ? "bg-[#3957BB] text-white shadow-blue-200 hover:bg-blue-700" 
                : "bg-slate-900 text-white shadow-slate-200 hover:bg-black"
            }`}>
              Activate {plan} Engine
            </button>
          </form>
        )}

        {state === "downgrade" && (
          <form action="/api/billing/downgrade" method="POST">
            <input type="hidden" name="plan" value={plan} />
            <button className="w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] text-slate-500 border border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-all">
              Switch to {plan}
            </button>
          </form>
        )}

        {state === "scheduled" && (
          <div className="text-center py-4 rounded-2xl bg-blue-50 border border-blue-100">
            <p className="text-[10px] uppercase tracking-widest font-black text-blue-600">Scheduled Activation</p>
            <p className="text-[11px] font-bold text-blue-400 mt-1">{formatDate(cycleEndsAt)}</p>
          </div>
        )}

        {state === "current_pending_downgrade" && (
          <div className="text-center py-4 rounded-2xl bg-amber-50 border border-amber-100">
            <p className="text-[10px] uppercase tracking-widest font-black text-amber-600 leading-none">Pending Downgrade</p>
            <p className="text-[11px] font-bold text-amber-500 mt-1 uppercase tracking-tighter">Valid until {formatDate(cycleEndsAt)}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= LOGIC & HELPERS ================= */

function getPlanState(plan, currentPlan, nextPlan) {
  if (plan === currentPlan && !nextPlan) return "current";
  if (plan === currentPlan && nextPlan) return "current_pending_downgrade";
  if (plan === nextPlan) return "scheduled";
  if (PLAN_ORDER.indexOf(plan) > PLAN_ORDER.indexOf(currentPlan)) return "upgrade";
  return "downgrade";
}

function formatDate(date) {
  if (!date) return "N/A";
  const d = new Date(date);
  if (isNaN(d.getTime())) return "N/A";
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function center(text) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white gap-6">
      <div className="w-16 h-16 border-4 border-slate-100 border-t-[#3957BB] rounded-full animate-spin" />
      <span className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">{text}</span>
      <Link href="/dashboard" className="text-[10px] font-black uppercase tracking-widest text-[#3957BB] underline underline-offset-8">Return to Dashboard</Link>
    </div>
  );
}