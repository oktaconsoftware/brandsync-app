

// import { db } from "@/db";
// import { businesses, reviewSignals   } from "@/db/schema";
// import { eq, and, gte, count, avg, sql, desc } from "drizzle-orm";
// import { auth } from "@/auth";
// import BoosterDashboard from "./BoosterDashboard";

// export const dynamic = 'force-dynamic';

// export default async function Page() {
//   const session = await auth();
//   if (!session?.user?.id) return null;

// // 1. Updated fetch to include the Plan from userPlans table
// const [data] = await db
//   .select({
//     business: businesses,       // All columns from businesse
//   })
//   .from(businesses)
//   .where(eq(businesses.userId, session.user.id))
//   .limit(1);

// if (!data?.business) return null;

// // 2. Flatten the object so 'plan' is inside the business object
// const business = {
//   ...data.business,
//   plan: data.plan || "basic" // Default to basic if no plan record exists
// };

//   // --- STATS LOGIC ---
//   const totalReviewsRes = await db
//     .select({ value: count() })
//     .from(reviewSignals)
//     .where(and(eq(reviewSignals.businessId, business.id), eq(reviewSignals.actionType, "REDIRECT")));

//   const vibeRes = await db
//     .select({ value: avg(reviewSignals.starRating) })
//     .from(reviewSignals)
//     .where(eq(reviewSignals.businessId, business.id));

//   const weekAgo = new Date();
//   weekAgo.setDate(weekAgo.getDate() - 7);
  
//   const currentWeek = await db
//     .select({ value: count() })
//     .from(reviewSignals)
//     .where(and(eq(reviewSignals.businessId, business.id), eq(reviewSignals.actionType, "REDIRECT"), gte(reviewSignals.createdAt, weekAgo)));

//   const stats = {
//     totalReviews: totalReviewsRes[0]?.value.toString() || "0",
//     velocity: currentWeek[0]?.value > 0 ? `+${currentWeek[0].value} New` : "0 New",
//     sentiment: vibeRes[0]?.value ? `${Number(vibeRes[0].value).toFixed(1)} / 5` : "n/a"
//   };

//   // --- GRAPH TELEMETRY LOGIC ---
//   // Using TO_CHAR to force DB into YYYY-MM-DD string immediately
//   const graphRes = await db.execute(sql`
//     SELECT 
//       TO_CHAR(created_at, 'YYYY-MM-DD') as db_date,
//       COUNT(CASE WHEN action_type = 'SCAN' THEN 1 END) as scans,
//       COUNT(CASE WHEN action_type = 'REDIRECT' THEN 1 END) as redirects
//     FROM review_signals 
//     WHERE business_id = ${business.id}
//     AND created_at >= CURRENT_DATE - INTERVAL '7 days'
//     GROUP BY db_date 
//     ORDER BY db_date ASC
//   `);

//   console.log("🚩 DB RAW ROWS:", graphRes.rows); // <--- Checkpoint 1 (Terminal)

//   // Create 7-day template strings
//   const dateTemplate = [...Array(7)].map((_, i) => {
//     const d = new Date();
//     d.setDate(d.getDate() - i);
//     return d.toISOString().split('T')[0];
//   }).reverse();

//   const chartData = dateTemplate.map(tempDate => {
//     const dbRow = graphRes.rows.find(row => row.db_date === tempDate);
    
//     return {
//       name: new Date(tempDate).toLocaleDateString('en-US', { weekday: 'short' }),
//       scans: Number(dbRow?.scans || 0),
//       redirects: Number(dbRow?.redirects || 0),
//     };
//   });

//   console.log("🚩 FINAL CHART DATA:", chartData); // <--- Checkpoint 2 (Terminal)

//   // --- RECENT FEEDBACK ---
//   const recentSignals = await db
//     .select()
//     .from(reviewSignals)
//     .where(eq(reviewSignals.businessId, business.id))
//     .orderBy(desc(reviewSignals.createdAt))
//     .limit(5);

//   // --- MARKET BENCHMARK ---
//   const userRateRes = await db.execute(sql`
//     SELECT (COUNT(CASE WHEN action_type = 'REDIRECT' THEN 1 END) * 100.0 / NULLIF(COUNT(CASE WHEN action_type = 'SCAN' THEN 1 END), 0)) as rate
//     FROM review_signals WHERE business_id = ${business.id}
//   `);

//   const industryRateRes = await db.execute(sql`
//     SELECT (COUNT(CASE WHEN action_type = 'REDIRECT' THEN 1 END) * 100.0 / NULLIF(COUNT(CASE WHEN action_type = 'SCAN' THEN 1 END), 0)) as avg_rate
//     FROM review_signals rs JOIN businesses b ON rs.business_id = b.id
//     WHERE b.category = ${business.category} AND b.id != ${business.id}
//   `);

//   const benchmark = {
//     userRate: Math.round(userRateRes.rows[0]?.rate || 0),
//     industryRate: Math.round(industryRateRes.rows[0]?.avg_rate || 25),
//     category: business.category
//   };

//   return (
//     <BoosterDashboard 
//       business={business} 
//       stats={stats} 
//       graphData={chartData} 
//       recentSignals={recentSignals}
//       benchmark={benchmark}
//     />
//   );
// }

export const dynamic = 'force-dynamic';

import { db } from "@/db";
import { businesses, subscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import BoosterDashboard from "./BoosterDashboard";
import Link from "next/link";
import { AlertTriangle, CreditCard } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  // 1. Fetch Business
  const [businessData] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!businessData) return null;

  // 2. Fetch the User's unique subscription
  const [userSub] = await db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.userId, session.user.id))
    .limit(1);

  // 3. EXPIRED LOGIC CHECK
  const isExpired = userSub && new Date() > new Date(userSub.currentPeriodEnd);
  const noSubscription = !userSub || userSub.status !== "active";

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

  // IF ACTIVE -> MERGE PLAN AND RENDER NORMAL DASHBOARD
  const business = {
    ...businessData,
    plan: userSub.planType ,
    currentPeriodStart: userSub.currentPeriodStart,
    currentPeriodEnd: userSub.currentPeriodEnd
  };

  return <BoosterDashboard business={business} />;
}