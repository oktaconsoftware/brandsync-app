import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export default async function PricingLayout({ children }) {
  // 1. Verify the user has a valid active session cookie
  const session = await auth();

  if (!session?.user?.id) {
    // If the session dropped during onboarding, force them back to login immediately
    redirect("/");
  }

  // 2. Check the user's business payment status in the database
  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  // 3. 🚀 THE MAGIC: If their paymentStatus is already 'active', 
  // lock them out of the pricing page and send them straight to the dashboard.
  if (business?.paymentStatus === "active") {
    redirect("/dashboard");
  }

  // 4. If they are logged in but HAVEN'T paid yet, show them the Pricing Page (page.js)
  return <>{children}</>;
}