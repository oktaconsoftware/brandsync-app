import { db } from "@/db";
import { businesses, userPlans } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import AutoGreetingsClient from "./AutoGreetingsClient";

export default async function AutoGreetingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const [data] = await db
    .select({
      business: businesses,
      plan: userPlans.currentPlan,
    })
    .from(businesses)
    .leftJoin(userPlans, eq(businesses.userId, userPlans.userId))
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  // Security: Only Pro users can access this logic
  if (!data || data.plan?.toLowerCase() === "basic") {
    redirect("/dashboard?error=pro_required");
  }

  return <AutoGreetingsClient business={data.business} />;
}