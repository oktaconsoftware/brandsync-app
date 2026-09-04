import { auth } from "@/auth";
import { db } from "@/db";
import {
  businesses,
  plans,
  subscriptions,
  payments,
} from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   BILLING CONFIGURATION
========================================================= */

const BILLING_CONFIG = {
  "Half-Yearly": {
    planField: "halfyearlyPrice",
    months: 6,
    label: "6 Months",
  },

  Yearly: {
    planField: "yearlyPrice",
    months: 12,
    label: "1 Year",
  },

  "Two-Year": {
    planField: "biennialPrice",
    months: 24,
    label: "2 Years",
  },

  "Three-Year": {
    planField: "triennialPrice",
    months: 36,
    label: "3 Years",
  },
};

/* =========================================================
   HELPERS
========================================================= */

function addMonths(date, months) {
  const result = new Date(date);

  const originalDay = result.getDate();

  result.setMonth(
    result.getMonth() + months
  );

  /*
   * Handles dates such as Jan 31 -> Jul 31 / etc.
   * If the target month has fewer days, move to the
   * last valid day of that month.
   */
  if (result.getDate() !== originalDay) {
    result.setDate(0);
  }

  return result;
}

function getPriceFromPlan(plan, billingCycle) {
  const billing = BILLING_CONFIG[billingCycle];

  if (!billing) {
    throw new Error(
      "Invalid billing cycle."
    );
  }

  const amount = Number(
    plan[billing.planField]
  );

  if (
    !Number.isSafeInteger(amount) ||
    amount <= 0
  ) {
    throw new Error(
      `Invalid price configured for ${billingCycle}.`
    );
  }

  return amount;
}

/* =========================================================
   POST /api/payment/create-cash
========================================================= */

export async function POST(request) {
  try {
    /* =====================================================
       1. AUTHENTICATE ADMIN
    ===================================================== */

    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Unauthorized. Please log in again.",
        },
        {
          status: 401,
        }
      );
    }

    /*
     * Only admin users can create manual cash
     * subscriptions.
     */
    if (
      String(session.user.role || "").toLowerCase() !==
      "admin"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Admin access is required.",
        },
        {
          status: 403,
        }
      );
    }

    const adminUserId =
      String(
        session.user.id
      ).trim();

    /* =====================================================
       2. READ REQUEST
    ===================================================== */

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid request body.",
        },
        {
          status: 400,
        }
      );
    }

    const {
      businessId,
      planId,
      billingCycle,
      startDate,
      note,
    } = body || {};

    /* =====================================================
       3. VALIDATE INPUT
    ===================================================== */

    const normalizedBusinessId =
      Number(businessId);

    const normalizedPlanId =
      Number(planId);

    const normalizedBillingCycle =
      String(
        billingCycle || ""
      ).trim();

    if (
      !Number.isSafeInteger(
        normalizedBusinessId
      ) ||
      normalizedBusinessId <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid business ID.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !Number.isSafeInteger(
        normalizedPlanId
      ) ||
      normalizedPlanId <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid plan ID.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !BILLING_CONFIG[
        normalizedBillingCycle
      ]
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid billing cycle.",
        },
        {
          status: 400,
        }
      );
    }

    /* =====================================================
       4. GET BUSINESS
    ===================================================== */

    const [business] =
      await db
        .select({
          id: businesses.id,
          userId: businesses.userId,
          businessName:
            businesses.businessName,
          paymentStatus:
            businesses.paymentStatus,
        })
        .from(businesses)
        .where(
          eq(
            businesses.id,
            normalizedBusinessId
          )
        )
        .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Business not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       5. GET ACTIVE PLAN
    ===================================================== */

    const [plan] =
      await db
        .select()
        .from(plans)
        .where(
          and(
            eq(
              plans.id,
              normalizedPlanId
            ),
            eq(
              plans.isActive,
              true
            )
          )
        )
        .limit(1);

    if (!plan) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Selected plan was not found or is inactive.",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       6. GET CURRENT PRICE FROM DATABASE
    ===================================================== */

    const billing =
      BILLING_CONFIG[
        normalizedBillingCycle
      ];

    const amountInRupees =
      getPriceFromPlan(
        plan,
        normalizedBillingCycle
      );

    /*
     * IMPORTANT:
     * Cash payment is stored in RUPEES in payments.amount.
     *
     * Example:
     * ₹1     -> 1
     * ₹2994  -> 2994
     */
    const amountInPaise =
      amountInRupees * 100;

    /* =====================================================
       7. START / END DATE
    ===================================================== */

    let currentPeriodStart;

    if (startDate) {
      const parsedStartDate =
        new Date(startDate);

      if (
        Number.isNaN(
          parsedStartDate.getTime()
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Invalid start date.",
          },
          {
            status: 400,
          }
        );
      }

      currentPeriodStart =
        parsedStartDate;
    } else {
      currentPeriodStart =
        new Date();
    }

    const currentPeriodEnd =
      addMonths(
        currentPeriodStart,
        billing.months
      );

    /* =====================================================
       8. FIND EXISTING SUBSCRIPTION
    ===================================================== */

    const [
      existingSubscription,
    ] =
      await db
        .select()
        .from(subscriptions)
        .where(
          eq(
            subscriptions.userId,
            business.userId
          )
        )
        .limit(1);

    /*
     * Do not accidentally replace an already-active
     * subscription.
     *
     * Admin should explicitly handle renewal/cancellation
     * through the appropriate subscription flow.
     */
    if (
      existingSubscription?.status ===
        "active" &&
      existingSubscription.currentPeriodEnd &&
      new Date(
        existingSubscription.currentPeriodEnd
      ).getTime() >
        Date.now()
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "This business already has an active subscription.",
          existingSubscription: {
            id:
              existingSubscription.id,
            planType:
              existingSubscription.planType,
            billingCycle:
              existingSubscription.billingCycle,
            currentPeriodEnd:
              existingSubscription.currentPeriodEnd,
          },
        },
        {
          status: 409,
        }
      );
    }

    /* =====================================================
       9. CREATE / UPDATE BRANDSYNC RECORDS
    ===================================================== */

    const result =
      await db.transaction(
        async (tx) => {
          let savedSubscription;

          /* -----------------------------------------------
             SUBSCRIPTION
          ----------------------------------------------- */

          const subscriptionData = {
            userId:
              business.userId,

            planType:
              String(
                plan.planName
              ).trim(),

            billingCycle:
              normalizedBillingCycle,

            paymentGateway:
              "cash",

            /*
             * Cash has no Razorpay subscription.
             */
            gatewaySubscriptionId:
              null,

            status:
              "active",

            currentPeriodStart,

            currentPeriodEnd,

            cancelAtPeriodEnd:
              false,

            gatewayResponse: {
              paymentMethod:
                "cash",

              adminUserId,

              businessId:
                business.id,

              businessName:
                business.businessName,

              planId:
                plan.id,

              planName:
                plan.planName,

              billingCycle:
                normalizedBillingCycle,

              billingLabel:
                billing.label,

              amountInRupees,

              amountInPaise,

              currency:
                "INR",

              currentPeriodStart:
                currentPeriodStart.toISOString(),

              currentPeriodEnd:
                currentPeriodEnd.toISOString(),

              note:
                note
                  ? String(note).trim()
                  : null,

              createdFrom:
                "Admin Cash Payment",

              createdAt:
                new Date().toISOString(),
            },

            updatedAt:
              new Date(),
          };

          if (
            existingSubscription
          ) {
            const updated =
              await tx
                .update(
                  subscriptions
                )
                .set(
                  subscriptionData
                )
                .where(
                  eq(
                    subscriptions.userId,
                    business.userId
                  )
                )
                .returning();

            savedSubscription =
              updated[0];
          } else {
            const inserted =
              await tx
                .insert(
                  subscriptions
                )
                .values({
                  ...subscriptionData,

                  createdAt:
                    new Date(),
                })
                .returning();

            savedSubscription =
              inserted[0];
          }

          if (
            !savedSubscription
          ) {
            throw new Error(
              "Cash subscription could not be saved."
            );
          }

          /* -----------------------------------------------
             PAYMENT
          ----------------------------------------------- */

          const insertedPayment =
            await tx
              .insert(payments)
              .values({
                userId:
                  business.userId,

                subscriptionId:
                  savedSubscription.id,

                paymentGateway:
                  "cash",

                gatewayOrderId:
                  null,

                gatewayPaymentId:
                  null,

                gatewaySignature:
                  null,

                gatewayResponse: {
                  paymentMethod:
                    "cash",

                  adminUserId,

                  businessId:
                    business.id,

                  businessName:
                    business.businessName,

                  planId:
                    plan.id,

                  planName:
                    plan.planName,

                  billingCycle:
                    normalizedBillingCycle,

                  amountInRupees,

                  amountInPaise,

                  currency:
                    "INR",

                  paymentStatus:
                    "cash_received",

                  note:
                    note
                      ? String(
                          note
                        ).trim()
                      : null,

                  paidAt:
                    new Date().toISOString(),

                  currentPeriodStart:
                    currentPeriodStart.toISOString(),

                  currentPeriodEnd:
                    currentPeriodEnd.toISOString(),
                },

                /*
                 * YOUR REQUIREMENT:
                 * Store actual CASH amount in INR.
                 *
                 * ₹1    -> 1
                 * ₹2994 -> 2994
                 */
                amount:
                  amountInRupees,

                currency:
                  "INR",

                status:
                  "captured",

                createdAt:
                  new Date(),

                updatedAt:
                  new Date(),
              })
              .returning();

          const savedPayment =
            insertedPayment[0];

          if (!savedPayment) {
            throw new Error(
              "Cash payment could not be saved."
            );
          }

          /* -----------------------------------------------
             ACTIVATE BUSINESS
          ----------------------------------------------- */

          const updatedBusiness =
            await tx
              .update(
                businesses
              )
              .set({
                paymentStatus:
                  "active",

                updatedAt:
                  new Date(),
              })
              .where(
                eq(
                  businesses.id,
                  business.id
                )
              )
              .returning({
                id:
                  businesses.id,
                paymentStatus:
                  businesses.paymentStatus,
              });

          return {
            subscription:
              savedSubscription,

            payment:
              savedPayment,

            business:
              updatedBusiness[0],
          };
        }
      );

    /* =====================================================
       10. FINAL LOG
    ===================================================== */

    console.log(
      "=================================================="
    );

    console.log(
      "BRANDSYNC CASH SUBSCRIPTION CREATED"
    );

    console.log({
      adminUserId,

      businessId:
        business.id,

      businessName:
        business.businessName,

      userId:
        business.userId,

      planId:
        plan.id,

      planName:
        plan.planName,

      billingCycle:
        normalizedBillingCycle,

      amountInRupees,

      amountInPaise,

      paymentMethod:
        "cash",

      brandSyncSubscriptionId:
        result.subscription.id,

      brandSyncPaymentId:
        result.payment.id,

      currentPeriodStart:
        currentPeriodStart.toISOString(),

      currentPeriodEnd:
        currentPeriodEnd.toISOString(),

      status:
        "active",
    });

    console.log(
      "=================================================="
    );

    /* =====================================================
       11. RESPONSE
    ===================================================== */

    return NextResponse.json(
      {
        success: true,

        message:
          "Cash payment recorded and subscription activated.",

        subscription: {
          id:
            result.subscription.id,

          planType:
            result.subscription.planType,

          billingCycle:
            result.subscription.billingCycle,

          paymentGateway:
            "cash",

          gatewaySubscriptionId:
            null,

          status:
            "active",

          currentPeriodStart:
            currentPeriodStart,

          currentPeriodEnd:
            currentPeriodEnd,

          cancelAtPeriodEnd:
            false,
        },

        payment: {
          id:
            result.payment.id,

          paymentGateway:
            "cash",

          amount:
            amountInRupees,

          currency:
            "INR",

          status:
            "captured",
        },

        business: {
          id:
            business.id,

          paymentStatus:
            "active",
        },

        plan: {
          id:
            plan.id,

          name:
            plan.planName,

          billingCycle:
            normalizedBillingCycle,

          amount:
            amountInRupees,
        },
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "=================================================="
    );

    console.error(
      "CREATE CASH SUBSCRIPTION ERROR"
    );

    console.error(
      "MESSAGE:",
      error?.message
    );

    console.error(
      "STACK:",
      error?.stack
    );

    console.error(
      "=================================================="
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Unable to create cash subscription.",
      },
      {
        status: 500,
      }
    );
  }
}