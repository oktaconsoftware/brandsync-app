import { auth } from "@/auth";
import { db } from "@/db";
import { subscriptions, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const session = await auth();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const gatewayId = "skip_" + Date.now();

    // 1. UPSERT SUBSCRIPTION: Insert if new, Update if exists
    await db.insert(subscriptions)
      .values({
        userId: userId,
        planType: "basic",       
        billingCycle: "monthly", 
        paymentGateway: "skipped",
        gatewaySubscriptionId: gatewayId,
        status: "pending", // 🔴 SKIPPED / PENDING
      })
      .onConflictDoUpdate({
        target: subscriptions.userId, 
        set: {
          paymentGateway: "skipped",
          gatewaySubscriptionId: gatewayId,
          status: "pending", // 🔴 UPDATE TO PENDING
          updatedAt: new Date(),
        }
      });

    // 2. SYNC BUSINESS TABLE: Update the business payment status
    await db.update(businesses)
      .set({ paymentStatus: "pending" })
      .where(eq(businesses.userId, userId));

    return NextResponse.json({ success: true });
    
  } catch (error) {
    console.error("SKIP_ERROR:", error);
    return NextResponse.json({ error: "Failed to skip payment" }, { status: 500 });
  }
}