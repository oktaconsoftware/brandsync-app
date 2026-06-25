import { db } from "@/db";
import { businesses, reviewSignals } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { auth } from "@/auth";
import AnalyticsClientPage from "./AnalyticsClientPage";

export const dynamic = 'force-dynamic';

export default async function AnalyticsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [business] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
  if (!business) return null;

  // 1. Funnel Performance
  const funnelRes = await db.execute(sql`
    SELECT 
      COUNT(CASE WHEN action_type = 'SCAN' THEN 1 END) as scans,
      COUNT(CASE WHEN action_type = 'GENERATE' THEN 1 END) as drafts,
      COUNT(CASE WHEN action_type = 'REDIRECT' THEN 1 END) as redirects
    FROM review_signals WHERE business_id = ${business.id}
  `);

  // 2. 7D Historical Pulse
  const trendRes = await db.execute(sql`
    SELECT TO_CHAR(created_at, 'Mon DD') as day, COUNT(*) as count
    FROM review_signals 
    WHERE business_id = ${business.id} AND created_at >= CURRENT_DATE - INTERVAL '7 days'
    GROUP BY day, DATE(created_at) ORDER BY DATE(created_at) ASC
  `);

  // 3. Hourly Heatmap
  const hourlyRes = await db.execute(sql`
    SELECT EXTRACT(HOUR FROM created_at) as hour, COUNT(*) as count
    FROM review_signals WHERE business_id = ${business.id}
    GROUP BY hour ORDER BY hour ASC
  `);

  // 4. Sentiment Spread
  const sentimentRes = await db.execute(sql`
    SELECT star_rating as rating, COUNT(*) as count
    FROM review_signals 
    WHERE business_id = ${business.id} AND star_rating IS NOT NULL
    GROUP BY star_rating ORDER BY star_rating DESC
  `);

  return (
    <main className="min-h-screen bg-white">
      <AnalyticsClientPage 
        business={business}
        funnel={funnelRes.rows[0]}
        trend={trendRes.rows}
        hourly={hourlyRes.rows}
        sentiment={sentimentRes.rows}
      />
    </main>
  );
}