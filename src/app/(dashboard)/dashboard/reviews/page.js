import { db } from "@/db";
import { businesses, reviewSignals } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { auth } from "@/auth";
import ReviewsClientPage from "./ReviewsClientPage";

export const dynamic = 'force-dynamic';

export default async function Page() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!business) return null;

  // 1. Fetch individual logs
  const signals = await db
    .select()
    .from(reviewSignals)
    .where(eq(reviewSignals.businessId, business.id))
    .orderBy(desc(reviewSignals.createdAt));

  // 2. Fetch Daily Aggregates for the Sparkline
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

  // 3. Overall Summary
  const summaryRes = await db.execute(sql`
    SELECT 
      COUNT(*) as total,
      COUNT(CASE WHEN action_type = 'REDIRECT' THEN 1 END) as converted,
      AVG(star_rating) as avg_vibe
    FROM review_signals WHERE business_id = ${business.id}
  `);

  return (
    <main className="min-h-screen bg-white">
      <ReviewsClientPage 
        signals={signals} 
        business={business} 
        summary={summaryRes.rows[0]} 
        chartRows={dailyStats.rows}
      />
    </main>
  );
}