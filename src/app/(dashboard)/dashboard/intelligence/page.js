import { db } from "@/db";
import { reviewSignals, businesses } from "@/db/schema";
import { eq, sql, desc } from "drizzle-orm";
import { auth } from "@/auth";
import IntelligenceClientPage from "./IntelligenceClientPage";

export const dynamic = 'force-dynamic';

export default async function IntelligencePage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!business) return null;

  // Aggregate signals to identify unique customers and their behavioral traits
  const customerIdentities = await db.execute(sql`
    SELECT 
      customer_name,
      COUNT(*) as total_signals,
      AVG(star_rating) as avg_sentiment,
      MAX(created_at) as last_seen,
      MODE() WITHIN GROUP (ORDER BY action_type) as primary_protocol
    FROM review_signals 
    WHERE business_id = ${business.id} 
    AND customer_name IS NOT NULL
    GROUP BY customer_name
    ORDER BY total_signals DESC
    LIMIT 20
  `);

  return (
    <main className="min-h-screen bg-[#FAFAFB]">
      <IntelligenceClientPage 
        identities={customerIdentities.rows} 
        business={business} 
      />
    </main>
  );
}