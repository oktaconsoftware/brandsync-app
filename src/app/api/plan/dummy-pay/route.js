import { auth } from "@/auth";
import { db } from "@/db";
import { subscriptions, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await auth();
    const body = await req.json();
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const planType = body.planType || "basic";
    const billingCycle = body.billingCycle || "monthly";
    const gatewayId = "dummy_" + Date.now();

    // 1. UPSERT SUBSCRIPTION: Insert if new, Update if exists
    await db.insert(subscriptions)
      .values({
        userId: userId,
        planType: planType,
        billingCycle: billingCycle,
        paymentGateway: "dummy_test",
        gatewaySubscriptionId: gatewayId,
        status: "active", // ✅ PAID
      })
      .onConflictDoUpdate({
        target: subscriptions.userId, // The unique column that triggers the conflict
        set: {
          planType: planType,
          billingCycle: billingCycle,
          paymentGateway: "dummy_test",
          gatewaySubscriptionId: gatewayId,
          status: "active", // ✅ UPDATE TO PAID
          updatedAt: new Date(),
        }
      });

    // 2. SYNC BUSINESS TABLE: Update the business payment status
    await db.update(businesses)
      .set({ paymentStatus: "active" })
      .where(eq(businesses.userId, userId));

    return NextResponse.json({ success: true });
    
  } catch (error) {
    console.error("DUMMY_PAY_ERROR:", error);
    return NextResponse.json({ error: "Failed to process payment" }, { status: 500 });
  }
}