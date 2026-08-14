import Razorpay from "razorpay";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  businesses,
  plans,
  subscriptions,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error(
      "Razorpay server credentials are not configured."
    );
  }

  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

export async function POST(request) {
  try {
    // ======================================================
    // 1. AUTHENTICATION
    // ======================================================
    const session = await auth();
const razorpay = getRazorpay();
    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    // ======================================================
    // 2. READ REQUEST
    // ======================================================
    const body = await request.json();

    const billingCycle = String(
      body?.billingCycle || ""
    ).trim();

    const allowedCycles = [
      "Monthly",
      "Half-Yearly",
      "Yearly",
    ];

    if (!allowedCycles.includes(billingCycle)) {
      return NextResponse.json(
        {
          error: "Invalid billing cycle.",
        },
        { status: 400 }
      );
    }

    // ======================================================
    // 3. GET BUSINESS
    // ======================================================
    const [business] = await db
      .select({
        id: businesses.id,
        businessName: businesses.businessName,
        name: businesses.name,
        emailAddress: businesses.emailAddress,
        whatsappNumber: businesses.whatsappNumber,
      })
      .from(businesses)
      .where(eq(businesses.userId, userId))
      .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          error:
            "Business profile not found. Please complete onboarding.",
        },
        { status: 404 }
      );
    }

    // ======================================================
    // 4. GET CURRENT ACTIVE PLAN
    // ======================================================
    // You currently sell only one plan: "smart".
    // We use the active DB row instead of hard-coding
    // "Pro".
    // ======================================================
    const [plan] = await db
      .select()
      .from(plans)
      .where(eq(plans.isActive, true))
      .limit(1);

    if (!plan) {
      return NextResponse.json(
        {
          error:
            "No active pricing plan is configured.",
        },
        { status: 404 }
      );
    }

    // ======================================================
    // 5. GET CURRENT PRICE FROM DATABASE
    // ======================================================
    // Admin can change these values at any time.
    // The current DB value is the final amount.
    // No frontend discount calculation.
    // ======================================================
    let amountInRupees;

    switch (billingCycle) {
      case "Monthly":
        amountInRupees = Number(plan.monthlyPrice);
        break;

      case "Half-Yearly":
        amountInRupees = Number(
          plan.halfyearlyPrice
        );
        break;

      case "Yearly":
        amountInRupees = Number(plan.yearlyPrice);
        break;

      default:
        return NextResponse.json(
          {
            error: "Unsupported billing cycle.",
          },
          { status: 400 }
        );
    }

    if (
      !Number.isFinite(amountInRupees) ||
      amountInRupees <= 0
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid price configured in the database.",
        },
        { status: 400 }
      );
    }

    // ======================================================
    // 6. GET RAZORPAY BILLING FREQUENCY
    // ======================================================
    //
    // Monthly      = every 1 month
    // Half-Yearly  = every 6 months
    // Yearly       = every 1 year
    //
    const razorpayBilling = {
      Monthly: {
        period: "monthly",
        interval: 1,
      },

      "Half-Yearly": {
        period: "monthly",
        interval: 6,
      },

      Yearly: {
        period: "yearly",
        interval: 1,
      },
    }[billingCycle];

    if (!razorpayBilling) {
      return NextResponse.json(
        {
          error:
            "Unable to determine billing frequency.",
        },
        { status: 400 }
      );
    }

    // ======================================================
    // 7. CHECK EXISTING SUBSCRIPTION
    // ======================================================
    const [existingSubscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .limit(1);

    // Don't create another subscription if one is already active.
    if (
      existingSubscription?.status === "active"
    ) {
      return NextResponse.json(
        {
          error:
            "You already have an active subscription.",
        },
        { status: 409 }
      );
    }

    // ======================================================
    // 8. DEBUG LOG
    // ======================================================
    console.log(
      "BRANDSYNC PAYMENT CONFIG:",
      {
        planName: plan.planName,
        billingCycle,
        amountInRupees,
        razorpayPeriod:
          razorpayBilling.period,
        razorpayInterval:
          razorpayBilling.interval,
        totalCount: 100,
      }
    );

    // ======================================================
    // 9. CREATE RAZORPAY PLAN
    // ======================================================
    //
    // Since your DB price can change dynamically,
    // create the Razorpay plan using the current DB price.
    //
    // Razorpay amount is in paise.
    //
    const razorpayPlan =
      await razorpay.plans.create({
        period: razorpayBilling.period,

        interval: razorpayBilling.interval,

        item: {
          name:
            billingCycle === "Monthly"
              ? "BrandSync Monthly"
              : billingCycle ===
                  "Half-Yearly"
                ? "BrandSync 6 Months"
                : "BrandSync Yearly",

          amount:
            Math.round(
              amountInRupees * 100
            ),

          currency: "INR",

          description:
            `BrandSync AI business growth platform - ${billingCycle} recurring subscription`,
        },
      });

    console.log(
      "RAZORPAY PLAN CREATED:",
      {
        planId: razorpayPlan.id,
        amountInRupees,
        billingCycle,
        period: razorpayBilling.period,
        interval: razorpayBilling.interval,
      }
    );

    // ======================================================
    // 10. CREATE RAZORPAY SUBSCRIPTION
    // ======================================================
    //
    // Razorpay requires total_count >= 1.
    // Maximum allowed by the API response you received = 100.
    //
    // 100 cycles means:
    // Monthly     = up to 100 months
    // Half-Yearly = up to 600 months
    // Yearly      = up to 100 years
    //
    const razorpaySubscription =
      await razorpay.subscriptions.create({
        plan_id: razorpayPlan.id,

        total_count: 100,

        customer_notify: 1,

        notes: {
          userId: String(userId),

          businessId: String(
            business.id
          ),

          businessName:
            business.businessName ||
            business.name ||
            "",

          planName: plan.planName,

          billingCycle,

          amountInRupees: String(
            amountInRupees
          ),
        },
      });

    console.log(
      "RAZORPAY SUBSCRIPTION CREATED:",
      {
        subscriptionId:
          razorpaySubscription.id,

        planId: razorpayPlan.id,

        billingCycle,

        amountInRupees,

        totalCount: 100,
      }
    );

    // ======================================================
    // 11. SAVE / UPDATE BRANDSYNC SUBSCRIPTION
    // ======================================================
    const subscriptionData = {
      userId,

      // Your actual DB plan is "smart"
      planType: plan.planName,

      billingCycle,

      paymentGateway: "razorpay",

      gatewaySubscriptionId:
        razorpaySubscription.id,

      status: "pending",

      currentPeriodStart: null,

      currentPeriodEnd: null,

      cancelAtPeriodEnd: false,

      gatewayResponse: {
        razorpayPlanId:
          razorpayPlan.id,

        razorpaySubscription:
          razorpaySubscription,

        amountInRupees,

        billingCycle,
      },

      updatedAt: new Date(),
    };

    if (existingSubscription) {
      await db
        .update(subscriptions)
        .set(subscriptionData)
        .where(
          eq(
            subscriptions.userId,
            userId
          )
        );
    } else {
      await db
        .insert(subscriptions)
        .values({
          ...subscriptionData,
          createdAt: new Date(),
        });
    }

    // ======================================================
    // 12. BUSINESS PAYMENT STATUS
    // ======================================================
    await db
      .update(businesses)
      .set({
        paymentStatus: "pending",
        updatedAt: new Date(),
      })
      .where(
        eq(
          businesses.userId,
          userId
        )
      );

    // ======================================================
    // 13. RESPONSE TO CLIENT
    // ======================================================
    return NextResponse.json({
      success: true,

      key:
        process.env.RAZORPAY_KEY_ID,

      subscriptionId:
        razorpaySubscription.id,

      razorpayPlanId:
        razorpayPlan.id,

      planName:
        plan.planName,

      billingCycle,

      amount:
        amountInRupees,

      currency: "INR",

      customer: {
        name:
          business.businessName ||
          business.name ||
          "",

        email:
          business.emailAddress ||
          "",

        contact:
          business.whatsappNumber ||
          "",
      },
    });
  } catch (error) {
    console.error(
      "RAZORPAY_CREATE_SUBSCRIPTION_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          error?.error?.description ||
          error?.message ||
          "Unable to create subscription.",
      },
      { status: 500 }
    );
  }
}