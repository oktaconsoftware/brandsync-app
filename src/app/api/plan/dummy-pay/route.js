import { auth } from "@/auth";
import { db } from "@/db";
import { subscriptions, payments, businesses, plans } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const userId = session.user.id;
    const body = await req.json().catch(() => ({}));
    
    const planType = "smart"; 
    const billingCycle = body.billingCycle || "monthly";
    const gatewayId = "dummy_sub_" + Date.now();
    const orderId = "dummy_order_" + Date.now();
    
    // Fetch live price from the database
    const [activePlan] = await db.select().from(plans).limit(1);
    
    if (!activePlan) {
      return NextResponse.json({ error: "Admin has not configured pricing in the database." }, { status: 500 });
    }

    const amount = billingCycle === "yearly" ? activePlan.yearlyPrice : activePlan.monthlyPrice;

    await db.transaction(async (tx) => {
      // 1. UPSERT SUBSCRIPTION
      const [upsertedSub] = await tx.insert(subscriptions)
        .values({
          userId: userId, planType: planType, billingCycle: billingCycle, paymentGateway: "dummy_test",
          gatewaySubscriptionId: gatewayId, status: "active", currentPeriodStart: new Date(),
          currentPeriodEnd: new Date(Date.now() + (billingCycle === "yearly" ? 365 : 30) * 24 * 60 * 60 * 1000),
        })
        .onConflictDoUpdate({
          target: subscriptions.userId,
          set: {
            planType: planType, billingCycle: billingCycle, paymentGateway: "dummy_test",
            gatewaySubscriptionId: gatewayId, status: "active", currentPeriodStart: new Date(),
            currentPeriodEnd: new Date(Date.now() + (billingCycle === "yearly" ? 365 : 30) * 24 * 60 * 60 * 1000), updatedAt: new Date(),
          },
        }).returning();

      // 2. INSERT PAYMENT RECORD
      await tx.insert(payments).values({
        userId: userId, subscriptionId: upsertedSub.id, paymentGateway: "dummy_test",
        gatewayOrderId: orderId, gatewayPaymentId: "dummy_pay_" + Date.now(),
        amount: amount, currency: "INR", status: "success", gatewayResponse: { simulated: true },
      });

      // 3. SYNC BUSINESS
      await tx.update(businesses).set({ paymentStatus: "active", updatedAt: new Date() }).where(eq(businesses.userId, userId));
    });

    return NextResponse.json({ success: true });
    
  } catch (error) {
    console.error("Payment API Error:", error);
    return NextResponse.json({ error: "Failed to process payment" }, { status: 500 });
  }
}