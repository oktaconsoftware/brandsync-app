// import { auth } from "@/auth";
// import { db } from "@/db";
// import { subscriptions, payments, businesses, plans } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

//     const userId = session.user.id;
//     const body = await req.json().catch(() => ({}));
    
//     const planType = "smart"; 
//     const billingCycle = body.billingCycle || "monthly";
//     const gatewayId = "dummy_sub_" + Date.now();
//     const orderId = "dummy_order_" + Date.now();
    
//     // Fetch live price from the database
//     const [activePlan] = await db.select().from(plans).limit(1);
    
//     if (!activePlan) {
//       return NextResponse.json({ error: "Admin has not configured pricing in the database." }, { status: 500 });
//     }

//     const amount = billingCycle === "yearly" ? activePlan.yearlyPrice : activePlan.monthlyPrice;

//     await db.transaction(async (tx) => {
//       // 1. UPSERT SUBSCRIPTION
//       const [upsertedSub] = await tx.insert(subscriptions)
//         .values({
//           userId: userId, planType: planType, billingCycle: billingCycle, paymentGateway: "dummy_test",
//           gatewaySubscriptionId: gatewayId, status: "active", currentPeriodStart: new Date(),
//           currentPeriodEnd: new Date(Date.now() + (billingCycle === "yearly" ? 365 : 30) * 24 * 60 * 60 * 1000),
//         })
//         .onConflictDoUpdate({
//           target: subscriptions.userId,
//           set: {
//             planType: planType, billingCycle: billingCycle, paymentGateway: "dummy_test",
//             gatewaySubscriptionId: gatewayId, status: "active", currentPeriodStart: new Date(),
//             currentPeriodEnd: new Date(Date.now() + (billingCycle === "yearly" ? 365 : 30) * 24 * 60 * 60 * 1000), updatedAt: new Date(),
//           },
//         }).returning();

//       // 2. INSERT PAYMENT RECORD
//       await tx.insert(payments).values({
//         userId: userId, subscriptionId: upsertedSub.id, paymentGateway: "dummy_test",
//         gatewayOrderId: orderId, gatewayPaymentId: "dummy_pay_" + Date.now(),
//         amount: amount, currency: "INR", status: "success", gatewayResponse: { simulated: true },
//       });

//       // 3. SYNC BUSINESS
//       await tx.update(businesses).set({ paymentStatus: "active", updatedAt: new Date() }).where(eq(businesses.userId, userId));
//     });

//     return NextResponse.json({ success: true });
    
//   } catch (error) {
//     console.error("Payment API Error:", error);
//     return NextResponse.json({ error: "Failed to process payment" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";
import { db } from "@/db";
import { subscriptions, payments, businesses } from "@/db/schema";
import { auth } from "@/auth";
import { eq } from "drizzle-orm";
import crypto from "crypto"; // 🔥 Added native crypto for guaranteed uniqueness

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { planType, billingCycle, amount } = await req.json();

    // 1. Calculate Exact Expiration Date based on cycle
    const startDate = new Date();
    const endDate = new Date();
    
    if (billingCycle === "Monthly") {
      endDate.setMonth(startDate.getMonth() + 1);
    } else if (billingCycle === "Quarterly") {
      endDate.setMonth(startDate.getMonth() + 3);
    } else if (billingCycle === "Half-Yearly") {
      endDate.setMonth(startDate.getMonth() + 6);
    } else if (billingCycle === "Yearly") {
      endDate.setFullYear(startDate.getFullYear() + 1);
    }

    // 🔥 FIX: Use UUIDs. This guarantees zero database collisions forever.
    const uniqueId = crypto.randomUUID();
    const fakeSubId = `sub_test_${uniqueId}`;
    const fakePaymentId = `pay_test_${uniqueId}`;
    const fakeOrderId = `order_test_${uniqueId}`;

    // 2. UPSERT: Insert OR Update Subscription
    const [newSub] = await db.insert(subscriptions)
      .values({
        userId: session.user.id,
        planType: planType || "Pro",
        billingCycle: billingCycle,
        paymentGateway: "TEST_MODE",
        gatewaySubscriptionId: fakeSubId,
        status: "active",
        currentPeriodStart: startDate,
        currentPeriodEnd: endDate,
      })
      .onConflictDoUpdate({
        target: subscriptions.userId,
        set: {
          planType: planType || "Pro",
          billingCycle: billingCycle,
          paymentGateway: "TEST_MODE",
          gatewaySubscriptionId: fakeSubId,
          status: "active",
          currentPeriodStart: startDate,
          currentPeriodEnd: endDate,
          updatedAt: new Date(),
        }
      })
      .returning();

// 3. UPDATE OR INSERT PAYMENT RECORD
    const existingPayment = await db
      .select()
      .from(payments)
      .where(eq(payments.userId, session.user.id))
      .limit(1);

    if (existingPayment.length > 0) {
      // 🔥 FIX: Update ONLY the single specific payment record we found!
      await db.update(payments)
        .set({
          subscriptionId: newSub.id,
          paymentGateway: "TEST_MODE",
          gatewayOrderId: fakeOrderId, 
          gatewayPaymentId: fakePaymentId,
          amount: amount || 0,
          status: "success",
          updatedAt: new Date(),
        })
        .where(eq(payments.id, existingPayment[0].id)); // <--- CHANGED THIS LINE
    } else {
      // Insert new record with UUID
      await db.insert(payments).values({
        userId: session.user.id,
        subscriptionId: newSub.id,
        paymentGateway: "TEST_MODE",
        gatewayOrderId: fakeOrderId,
        gatewayPaymentId: fakePaymentId,
        amount: amount || 0,
        status: "success",
      });
    }

    // 4. Update Business payment status so dashboard unlocks
    await db.update(businesses)
      .set({ paymentStatus: "active" })
      .where(eq(businesses.userId, session.user.id));

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Test Payment Error:", error);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}