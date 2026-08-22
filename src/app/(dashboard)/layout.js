
// export const dynamic = "force-dynamic";

// import { auth } from "@/auth"; // Removed signOut from here
// import { redirect } from "next/navigation";
// import { db } from "@/db";
// import { businesses , subscriptions} from "@/db/schema";
// import { eq } from "drizzle-orm";
// import Sidebar from "./Sidebar";
// import { AlertTriangle, CreditCard } from "lucide-react";

// export default async function DashboardLayout({ children }) {
//   const session = await auth();

//   if (!session?.user?.id) redirect("/auth");

//   if (session.user.onboarded === false) {
//     redirect("/onboarding");
//   }

//   // 🔥 PERFORMANCE FIX: Fetch Business AND Subscription at the exact same time!
//   const [businessResult, subResult] = await Promise.all([
//     db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1),
//     db.select().from(subscriptions).where(eq(subscriptions.userId, session.user.id)).limit(1)
//   ]);

//   const business = businessResult[0];
//   const userSub = subResult[0];

//   if (!business) redirect("/onboarding");

//   const brandColor = business.brandColor || "#3b82f6";
//   const businessName = business.legalName || business.name || "Business";

// // 3. EXPIRED LOGIC CHECK (Bulletproof)
//   const isExpired = userSub && userSub.currentPeriodEnd && (new Date() > new Date(userSub.currentPeriodEnd));
//   const noSubscription = !userSub || userSub.status !== "active";

//   console.log("DB Expiry Date:", userSub?.currentPeriodEnd);
//   console.log("Is Expired?", isExpired);

  
//   // IF EXPIRED OR NEVER SUBSCRIBED -> SHOW LOCKOUT SCREEN
//   if (isExpired || noSubscription) {
//     return (
//       <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 font-['Poppins',sans-serif]">
//         <div className="bg-white max-w-md w-full rounded-3xl p-8 text-center shadow-2xl">
//           <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
//             <AlertTriangle size={40} />
//           </div>
//           <h2 className="text-2xl font-bold text-slate-900 mb-2">Payment Pending</h2>
//           <p className="text-sm font-medium text-slate-500 mb-8 leading-relaxed">
//             {isExpired 
//               ? "Your subscription period has ended. Please renew your plan to regain access to your dashboard and automations." 
//               : "You do not have an active plan. Please subscribe to activate your dashboard."}
//           </p>
            
//           <a 
//             href="/upgrade"
//             className="w-full py-4 bg-slate-900 hover:bg-black text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg"
//           >
//             <CreditCard size={18}/> Proceed to Payment
//           </a>
            
//         </div>
//       </div>
//     );
//   }
  
//   return (
//     <div
//       className="relative flex min-h-[100dvh] w-full flex-col bg-[#f8fafc] text-[#0f172a] md:h-[100dvh]
//         md:flex-row md:overflow-hidden"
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

// export const dynamic = "force-dynamic";

// import { auth } from "@/auth";
// import { redirect } from "next/navigation";
// import { db } from "@/db";
// import {
//   businesses,
//   subscriptions,
// } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import Sidebar from "./Sidebar";
// import DashboardAccessGuard from "./dashboard/DashboardAccessGuard";

// export default async function DashboardLayout({
//   children,
// }) {
//   const session = await auth();

//   // =========================
//   // 1. AUTHENTICATION
//   // =========================
//   if (!session?.user?.id) {
//     redirect("/auth");
//   }

//   // Logged-in BrandSync email
//   const userEmail =
//     session.user.email || "";

//   // =========================
//   // 2. ONBOARDING
//   // =========================
//   if (session.user.onboarded === false) {
//     redirect("/onboarding");
//   }

//   // =========================
//   // 3. FETCH BUSINESS + SUBSCRIPTION
//   // =========================
//   const [
//     businessResult,
//     subscriptionResult,
//   ] = await Promise.all([
//     db
//       .select()
//       .from(businesses)
//       .where(
//         eq(
//           businesses.userId,
//           session.user.id
//         )
//       )
//       .limit(1),

//     db
//       .select()
//       .from(subscriptions)
//       .where(
//         eq(
//           subscriptions.userId,
//           session.user.id
//         )
//       )
//       .limit(1),
//   ]);

//   const business =
//     businessResult[0];

//   const userSub =
//     subscriptionResult[0];

//   if (!business) {
//     redirect("/onboarding");
//   }

//   // =========================
//   // 4. SUBSCRIPTION STATUS
//   // =========================
//   const now = new Date();

//   const isExpired =
//     userSub?.status ===
//       "active" &&
//     userSub?.currentPeriodEnd &&
//     new Date(
//       userSub.currentPeriodEnd
//     ) <= now;

//   const isActive =
//     userSub?.status ===
//       "active" &&
//     !isExpired;

//   const isPending =
//     userSub?.status ===
//     "pending";

//   console.log(
//     "================================="
//   );

//   console.log(
//     "USER:",
//     session.user.id
//   );

//   console.log(
//     "EMAIL:",
//     userEmail
//   );

//   console.log(
//     "SUBSCRIPTION:",
//     userSub
//   );

//   console.log(
//     "IS ACTIVE:",
//     isActive
//   );

//   console.log(
//     "IS PENDING:",
//     isPending
//   );

//   console.log(
//     "IS EXPIRED:",
//     isExpired
//   );

//   console.log(
//     "================================="
//   );

//   // =========================
//   // 5. BUSINESS BRANDING
//   // =========================
//   const brandColor =
//     business.brandColor ||
//     "#3b82f6";

//   const businessName =
//     business.businessName ||
//     business.name ||
//     "Business";

//   // =========================
//   // 6. ACCESS GUARD
//   // =========================
//   return (
//     <DashboardAccessGuard
//       isActive={isActive}
//       businessName={businessName}
//     >
//       {isActive ? (
//         <div
//           className="relative flex min-h-[100dvh] w-full flex-col bg-[#f8fafc] text-[#0f172a] md:h-[100dvh] md:flex-row md:overflow-hidden"
//           style={{
//             "--brand": brandColor,
//           }}
//         >
//           {/* Premium App Background */}
//           <div className="pointer-events-none fixed inset-0 -z-10">
//             <div className="absolute -left-28 -top-32 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.12),transparent_64%)] blur-2xl" />

//             <div className="absolute right-[-120px] top-[20%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(234,179,8,0.10),transparent_64%)] blur-2xl" />

//             <div className="absolute bottom-[-160px] left-[35%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.07),transparent_66%)] blur-2xl" />
//           </div>

//           {/* Sidebar */}
//           <Sidebar
//             brandColor={brandColor}
//             businessName={businessName}
//             logoUrl={business.logoUrl}
//             userEmail={userEmail}
//           />

//           {/* Main Application */}
//           <div className="relative flex min-w-0 flex-1 flex-col md:h-[100dvh]">
//             <main className="relative min-h-0 flex-1 overflow-y-auto bg-[#f8fafc] px-1 pb-[calc(env(safe-area-inset-bottom)+88px)] pt-3 sm:px-6 sm:pt-6 md:px-8 md:pb-8 md:pt-8">
//               <div className="mx-auto w-full max-w-[1600px]">
//                 {children}
//               </div>
//             </main>
//           </div>
//         </div>
//       ) : (
//         <div className="min-h-screen bg-slate-50">
//           {children}
//         </div>
//       )}
//     </DashboardAccessGuard>
//   );
// }

export const dynamic = "force-dynamic";

import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { db } from "@/db";
import {
  businesses,
  subscriptions,
  categories, // <-- ADDED
  subcategories, // <-- ADDED
} from "@/db/schema";
import { eq, inArray } from "drizzle-orm"; // <-- ADDED inArray
import Sidebar from "./Sidebar";
import DashboardAccessGuard from "./dashboard/DashboardAccessGuard";

export default async function DashboardLayout({ children }) {
  const session = await auth();

  // =========================
  // 1. AUTHENTICATION
  // =========================
  if (!session?.user?.id) {
    redirect("/auth");
  }

  const userEmail = session.user.email || "";

  // =========================
  // 2. ONBOARDING CHECK
  // =========================
  if (session.user.onboarded === false) {
    redirect("/onboarding");
  }

  // =========================
  // 3. FETCH BUSINESS + SUBSCRIPTION
  // =========================
  const [businessResult, subscriptionResult] = await Promise.all([
    db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1),

    db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, session.user.id))
      .limit(1),
  ]);

  let business = businessResult[0];
  const userSub = subscriptionResult[0];

  if (!business) {
    redirect("/onboarding");
  }


  // =========================
  // 4. FETCH CATEGORY & SUBCATEGORY NAMES
  // =========================
  let categoryName = ""; // Default if no categoryId exists
  let subcategoryNames = [];

  // Strictly fetch Main Category Name from the 'categories' table
  if (business.categoryId) {
    const catResult = await db
      .select({ name: categories.name })
      .from(categories)
      .where(eq(categories.id, business.categoryId))
      .limit(1);

    if (catResult.length > 0) {
      categoryName = catResult[0].name;
    }
  }

  // Strictly fetch Subcategory Names from the 'subcategories' table
  if (business.subcategoryIds && business.subcategoryIds.length > 0) {
    const subResult = await db
      .select({ name: subcategories.name })
      .from(subcategories)
      .where(inArray(subcategories.id, business.subcategoryIds));

    subcategoryNames = subResult.map((sub) => sub.name);
  }

  // Attach them to the business object
  business = {
    ...business,
    categoryName,
    subcategoryNames,
  };

  // =========================
  // 5. SUBSCRIPTION STATUS
  // =========================
  const now = new Date();

  const isExpired =
    userSub?.status === "active" &&
    userSub?.currentPeriodEnd &&
    new Date(userSub.currentPeriodEnd) <= now;

  const isActive = userSub?.status === "active" && !isExpired;
  const isPending = userSub?.status === "pending";

  console.log("=================================");
  console.log("USER:", session.user.id);
  console.log("BUSINESS CATEGORY:", business.categoryName);
  console.log("BUSINESS SUBCATEGORIES:", business.subcategoryNames);
  console.log("=================================");

  // =========================
  // 6. BUSINESS BRANDING
  // =========================
  const brandColor = business.brandColor || "#3b82f6";
  const businessName = business.businessName || business.name || "Business";

  // =========================
  // 7. ACCESS GUARD & UI
  // =========================
  return (
    <DashboardAccessGuard isActive={isActive} businessName={businessName}>
      {isActive ? (
        <div
          className="relative flex min-h-[100dvh] w-full flex-col bg-[#f8fafc] text-[#0f172a] md:h-[100dvh] md:flex-row md:overflow-hidden"
          style={{ "--brand": brandColor }}
        >
          {/* Premium App Background */}
          <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute -left-28 -top-32 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.12),transparent_64%)] blur-2xl" />
            <div className="absolute right-[-120px] top-[20%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(234,179,8,0.10),transparent_64%)] blur-2xl" />
            <div className="absolute bottom-[-160px] left-[35%] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.07),transparent_66%)] blur-2xl" />
          </div>

          {/* Sidebar */}
          <Sidebar
            brandColor={brandColor}
            businessName={businessName}
            logoUrl={business.logoUrl}
            userEmail={userEmail}
            categoryName={business.categoryName} // <-- You can now pass this to Sidebar if you want!
          />

          {/* Main Application */}
          <div className="relative flex min-w-0 flex-1 flex-col md:h-[100dvh]">
            <main className="relative min-h-0 flex-1 overflow-y-auto bg-[#f8fafc] px-1 pb-[calc(env(safe-area-inset-bottom)+88px)] pt-3 sm:px-6 sm:pt-6 md:px-8 md:pb-8 md:pt-8">
              <div className="mx-auto w-full max-w-[1600px]">{children}</div>
            </main>
          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-slate-50">{children}</div>
      )}
    </DashboardAccessGuard>
  );
}