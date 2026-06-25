import { db } from "@/db";
import { businesses, userPlans } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import CampaignsClient from "./CampaignsClient";

export default async function CampaignsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  // 1. Fetch Business & Plan
  const [data] = await db
    .select({
      business: businesses,
      plan: userPlans.currentPlan,
    })
    .from(businesses)
    .leftJoin(userPlans, eq(businesses.userId, userPlans.userId))
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  // 2. Security Guard: Redirect Basic users away from this page
  if (!data || data.plan?.toLowerCase() === "basic") {
    redirect("/dashboard?error=pro_required");
  }

  return <CampaignsClient business={data.business} />;
}