
// import { auth } from "@/auth";
// import { db } from "@/db";
// import { subscriptions, businesses } from "@/db/schema";
// import { eq, and } from "drizzle-orm";
// import { NextResponse } from "next/server";
// import crypto from "crypto";

// export async function POST() {
//   try {
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const userId = session.user.id;

//     // Check existing subscription first.
//     const existingSubscriptions = await db
//       .select()
//       .from(subscriptions)
//       .where(eq(subscriptions.userId, userId))
//       .limit(1);

//     // IMPORTANT:
//     // Never downgrade an already-active subscription to "pending".
//     if (
//       existingSubscriptions.length > 0 &&
//       existingSubscriptions[0].status === "active"
//     ) {
//       return NextResponse.json(
//         {
//           error: "An active subscription already exists.",
//         },
//         { status: 409 }
//       );
//     }

//     const gatewayId = `skip_${crypto.randomUUID()}`;

//     await db
//       .insert(subscriptions)
//       .values({
//         userId,
//         planType: "Smart",
//         billingCycle: "monthly",
//         paymentGateway: "skipped",
//         gatewaySubscriptionId: gatewayId,
//         status: "pending",
//         currentPeriodStart: null,
//         currentPeriodEnd: null,
//         cancelAtPeriodEnd: false,
//         updatedAt: new Date(),
//       })
//       .onConflictDoUpdate({
//         target: subscriptions.userId,
//         set: {
//           paymentGateway: "skipped",
//           gatewaySubscriptionId: gatewayId,
//           status: "pending",
//           currentPeriodStart: null,
//           currentPeriodEnd: null,
//           cancelAtPeriodEnd: false,
//           updatedAt: new Date(),
//         },
//       });

//     await db
//       .update(businesses)
//       .set({
//         paymentStatus: "pending",
//         updatedAt: new Date(),
//       })
//       .where(eq(businesses.userId, userId));

//     return NextResponse.json({
//       success: true,
//       status: "pending",
//       redirectTo: "/dashboard/unlock",
//     });
//   } catch (error) {
//     console.error("SKIP_ERROR:", error);

//     return NextResponse.json(
//       { error: "Failed to skip payment" },
//       { status: 500 }
//     );
//   }
// }

import { auth } from "@/auth";
import { db } from "@/db";
import {
  subscriptions,
  businesses,
} from "@/db/schema";
import {
  eq,
} from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST() {
  try {
    /* =====================================================
       1. AUTH
    ===================================================== */

    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const userId = session.user.id;

    /* =====================================================
       2. FIND EXISTING SUBSCRIPTION
    ===================================================== */

    const [existingSubscription] =
      await db
        .select()
        .from(subscriptions)
        .where(
          eq(
            subscriptions.userId,
            userId
          )
        )
        .limit(1);

    /* =====================================================
       3. NEVER OVERWRITE AN ACTIVE SUBSCRIPTION
    ===================================================== */

    if (
      existingSubscription?.status ===
      "active"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "An active subscription already exists.",
        },
        {
          status: 409,
        }
      );
    }

    const now = new Date();

    /* =====================================================
       4. UPDATE EXISTING SUBSCRIPTION
       OR CREATE SKIPPED SUBSCRIPTION
    ===================================================== */

    if (existingSubscription) {
      /*
       * Existing row:
       * Keep the same subscription ID.
       *
       * IMPORTANT:
       * Do NOT touch gatewaySubscriptionId.
       *
       * This is especially important because your
       * current schema has gatewaySubscriptionId NOT NULL.
       */

      await db
        .update(subscriptions)
        .set({
          planType: "Smart",

          billingCycle:
            "skipped",

          paymentGateway:
            "skipped",

          status:
            "skipped",

          currentPeriodStart:
            null,

          currentPeriodEnd:
            null,

          cancelAtPeriodEnd:
            false,

          gatewayResponse: {
            source:
              "Pricing Page Skip Payment",

            mode:
              "skipped",

            skippedAt:
              now.toISOString(),
          },

          updatedAt:
            now,

          /*
           * DO NOT UPDATE:
           *
           * gatewaySubscriptionId
           */
        })
        .where(
          eq(
            subscriptions.id,
            existingSubscription.id
          )
        );
    } else {
      /*
       * New skipped subscription.
       *
       * Your current schema requires gatewaySubscriptionId.
       * Therefore, until that column is made nullable,
       * we need a non-gateway internal ID.
       *
       * This is NOT a Razorpay ID.
       */
      const internalSkipId =
        `SKIPPED_${userId}_${Date.now()}`;

      await db
        .insert(subscriptions)
        .values({
          userId,

          planType:
            "Smart",

          billingCycle:
            "skipped",

          paymentGateway:
            "skipped",

          gatewaySubscriptionId:
            internalSkipId,

          status:
            "skipped",

          currentPeriodStart:
            null,

          currentPeriodEnd:
            null,

          cancelAtPeriodEnd:
            false,

          gatewayResponse: {
            source:
              "Pricing Page Skip Payment",

            mode:
              "skipped",

            skippedAt:
              now.toISOString(),
          },

          createdAt:
            now,

          updatedAt:
            now,
        });
    }

    /* =====================================================
       5. BUSINESS STATUS
    ===================================================== */

    await db
      .update(businesses)
      .set({
        paymentStatus:
          "pending",

        updatedAt:
          now,
      })
      .where(
        eq(
          businesses.userId,
          userId
        )
      );

    /* =====================================================
       6. RESPONSE
    ===================================================== */

    return NextResponse.json(
      {
        success: true,

        status:
          "skipped",

        redirectTo:
          "/dashboard/unlock",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "SKIP_PAYMENT_ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Failed to skip payment.",
      },
      {
        status: 500,
      }
    );
  }
}