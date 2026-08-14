// import { auth } from "@/auth";
// import { db } from "@/db";
// import { subscriptions, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export async function POST() {
//   try {
//     const session = await auth();
    
//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const userId = session.user.id;
//     const gatewayId = "skip_" + Date.now();

//     // 1. UPSERT SUBSCRIPTION: Insert if new, Update if exists
//     await db.insert(subscriptions)
//       .values({
//         userId: userId,
//         planType: "basic",       
//         billingCycle: "monthly", 
//         paymentGateway: "skipped",
//         gatewaySubscriptionId: gatewayId,
//         status: "pending", // 🔴 SKIPPED / PENDING
//       })
//       .onConflictDoUpdate({
//         target: subscriptions.userId, 
//         set: {
//           paymentGateway: "skipped",
//           gatewaySubscriptionId: gatewayId,
//           status: "pending", // 🔴 UPDATE TO PENDING
//           updatedAt: new Date(),
//         }
//       });

//     // 2. SYNC BUSINESS TABLE: Update the business payment status
//     await db.update(businesses)
//       .set({ paymentStatus: "pending" })
//       .where(eq(businesses.userId, userId));

//     return NextResponse.json({ success: true });
    
//   } catch (error) {
//     console.error("SKIP_ERROR:", error);
//     return NextResponse.json({ error: "Failed to skip payment" }, { status: 500 });
//   }
// }

import { auth } from "@/auth";
import { db } from "@/db";
import { subscriptions, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    // Check existing subscription first.
    const existingSubscriptions = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .limit(1);

    // IMPORTANT:
    // Never downgrade an already-active subscription to "pending".
    if (
      existingSubscriptions.length > 0 &&
      existingSubscriptions[0].status === "active"
    ) {
      return NextResponse.json(
        {
          error: "An active subscription already exists.",
        },
        { status: 409 }
      );
    }

    const gatewayId = `skip_${crypto.randomUUID()}`;

    await db
      .insert(subscriptions)
      .values({
        userId,
        planType: "basic",
        billingCycle: "monthly",
        paymentGateway: "skipped",
        gatewaySubscriptionId: gatewayId,
        status: "pending",
        currentPeriodStart: null,
        currentPeriodEnd: null,
        cancelAtPeriodEnd: false,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: subscriptions.userId,
        set: {
          paymentGateway: "skipped",
          gatewaySubscriptionId: gatewayId,
          status: "pending",
          currentPeriodStart: null,
          currentPeriodEnd: null,
          cancelAtPeriodEnd: false,
          updatedAt: new Date(),
        },
      });

    await db
      .update(businesses)
      .set({
        paymentStatus: "pending",
        updatedAt: new Date(),
      })
      .where(eq(businesses.userId, userId));

    return NextResponse.json({
      success: true,
      status: "pending",
      redirectTo: "/dashboard/unlock",
    });
  } catch (error) {
    console.error("SKIP_ERROR:", error);

    return NextResponse.json(
      { error: "Failed to skip payment" },
      { status: 500 }
    );
  }
}