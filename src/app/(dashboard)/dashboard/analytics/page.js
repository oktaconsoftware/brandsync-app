// import { db } from "@/db";
// import { businesses, reviewSignals } from "@/db/schema";
// import { eq, sql } from "drizzle-orm";
// import { auth } from "@/auth";
// import AnalyticsClientPage from "./AnalyticsClientPage";

// export const dynamic = 'force-dynamic';

// export default async function AnalyticsPage() {
//   const session = await auth();
//   if (!session?.user?.id) return null;

//   const [business] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
//   if (!business) return null;

//   // 1. Funnel Performance
//   const funnelRes = await db.execute(sql`
//     SELECT 
//       COUNT(CASE WHEN action_type = 'SCAN' THEN 1 END) as scans,
//       COUNT(CASE WHEN action_type = 'GENERATE' THEN 1 END) as drafts,
//       COUNT(CASE WHEN action_type = 'REDIRECT' THEN 1 END) as redirects
//     FROM review_signals WHERE business_id = ${business.id}
//   `);

//   // 2. 7D Historical Pulse
//   const trendRes = await db.execute(sql`
//     SELECT TO_CHAR(created_at, 'Mon DD') as day, COUNT(*) as count
//     FROM review_signals 
//     WHERE business_id = ${business.id} AND created_at >= CURRENT_DATE - INTERVAL '7 days'
//     GROUP BY day, DATE(created_at) ORDER BY DATE(created_at) ASC
//   `);

//   // 3. Hourly Heatmap
//   const hourlyRes = await db.execute(sql`
//     SELECT EXTRACT(HOUR FROM created_at) as hour, COUNT(*) as count
//     FROM review_signals WHERE business_id = ${business.id}
//     GROUP BY hour ORDER BY hour ASC
//   `);

//   // 4. Sentiment Spread
//   const sentimentRes = await db.execute(sql`
//     SELECT star_rating as rating, COUNT(*) as count
//     FROM review_signals 
//     WHERE business_id = ${business.id} AND star_rating IS NOT NULL
//     GROUP BY star_rating ORDER BY star_rating DESC
//   `);

//   return (
//     <main className="min-h-screen bg-white">
//       <AnalyticsClientPage 
//         business={business}
//         funnel={funnelRes.rows[0]}
//         trend={trendRes.rows}
//         hourly={hourlyRes.rows}
//         sentiment={sentimentRes.rows}
//       />
//     </main>
//   );
// }


export const dynamic = "force-dynamic";

import { db } from "@/db";
import { businesses, reviewSignals } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { auth } from "@/auth";
import AnalyticsClientPage from "./AnalyticsClientPage";

export default async function AnalyticsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!business) {
    return <div className="p-8 text-slate-500">Please complete your business setup first.</div>;
  }

  // 1. Fetch individual review signals/logs
  const signals = await db
    .select()
    .from(reviewSignals)
    .where(eq(reviewSignals.businessId, business.id))
    .orderBy(desc(reviewSignals.createdAt))
    .limit(50);

  // 2. Fetch Daily Aggregates for the Sparkline Chart (Last 7 Days)
  const dailyStats = await db.execute(sql`
    SELECT 
      TO_CHAR(created_at, 'Dy') as day,
      COUNT(*) as count
    FROM review_signals 
    WHERE business_id = ${business.id} 
    AND created_at >= CURRENT_DATE - INTERVAL '7 days'
    GROUP BY TO_CHAR(created_at, 'Dy'), DATE(created_at)
    ORDER BY DATE(created_at) ASC
  `);

  // 3. Overall Summary Metrics
  const summaryRes = await db.execute(sql`
    SELECT 
      COUNT(*) as total,
      COUNT(CASE WHEN action_type = 'REDIRECT' THEN 1 END) as converted,
      AVG(star_rating) as avg_vibe
    FROM review_signals WHERE business_id = ${business.id}
  `);

  const summary = summaryRes.rows[0] || { total: 0, converted: 0, avg_vibe: 0 };

  return (
    <main className="max-w-6xl mx-auto font-['Poppins',sans-serif] animate-in fade-in duration-500">
      <AnalyticsClientPage 
        signals={signals} 
        business={business} 
        summary={summary} 
        chartRows={dailyStats.rows}
      />
    </main>
  );
}