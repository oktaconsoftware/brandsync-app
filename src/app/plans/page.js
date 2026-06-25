import { auth } from "@/auth";
import { db } from "@/db";
import { userPlans, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import PlansClient from "./PlansClient"; // We will create this next

export default async function PlansPage() {
  const session = await auth();
  if (!session) redirect("/auth");

  const userId = session.user.id;

  // 1. Check database status (Server Side)
  const [plan] = await db.select().from(userPlans).where(eq(userPlans.userId, userId)).limit(1);
  const [business] = await db.select().from(businesses).where(eq(businesses.userId, userId)).limit(1);

  // 2. Redirect if already completed
  if (plan && business) redirect("/dashboard");
  if (plan && !business) redirect("/onboarding");

  // 3. Pass data to the Client Component
  return <PlansClient />;
}