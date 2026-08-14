import crypto from "crypto";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  businesses,
  payments,
  subscriptions,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function verifyRazorpaySignature({
  paymentId,
  subscriptionId,
  signature,
}) {
  const secret =
    process.env.RAZORPAY_KEY_SECRET;

  if (!secret) {
    throw new Error(
      "RAZORPAY_KEY_SECRET is not configured."
    );
  }

  const payload = `${paymentId}|${subscriptionId}`;

  const expectedSignature =
    crypto
      .createHmac(
        "sha256",
        secret
      )
      .update(payload)
      .digest("hex");

  return crypto.timingSafeEqual(
    Buffer.from(expectedSignature),
    Buffer.from(signature)
  );
}

export async function POST(request) {
  try {
    // ======================================================
    // 1. AUTH
    // ======================================================
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const userId = session.user.id;

    // ======================================================
    // 2. REQUEST
    // ======================================================
    const body = await request.json();

    const {
      razorpaySubscriptionId,
      razorpayPaymentId,
      razorpaySignature,
      planType,
      billingCycle,
    } = body || {};

    if (
      !razorpaySubscriptionId ||
      !razorpayPaymentId ||
      !razorpaySignature
    ) {
      return NextResponse.json(
        {
          error:
            "Missing Razorpay verification data.",
        },
        {
          status: 400,
        }
      );
    }

    // ======================================================
    // 3. FIND OUR SUBSCRIPTION
    // ======================================================
    const [subscription] =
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

    if (!subscription) {
      return NextResponse.json(
        {
          error:
            "Subscription record not found.",
        },
        {
          status: 404,
        }
      );
    }

    // Prevent using another user's subscription ID.
    if (
      subscription.gatewaySubscriptionId !==
      razorpaySubscriptionId
    ) {
      return NextResponse.json(
        {
          error:
            "Subscription verification mismatch.",
        },
        {
          status: 400,
        }
      );
    }

    // ======================================================
    // 4. VERIFY SIGNATURE
    // ======================================================
    let signatureValid = false;

    try {
      signatureValid =
        verifyRazorpaySignature({
          paymentId:
            razorpayPaymentId,
          subscriptionId:
            razorpaySubscriptionId,
          signature:
            razorpaySignature,
        });
    } catch (error) {
      console.error(
        "RAZORPAY_SIGNATURE_ERROR:",
        error
      );

      return NextResponse.json(
        {
          error:
            "Payment verification configuration error.",
        },
        {
          status: 500,
        }
      );
    }

    if (!signatureValid) {
      return NextResponse.json(
        {
          error:
            "Invalid Razorpay payment signature.",
        },
        {
          status: 400,
        }
      );
    }

    // ======================================================
    // 5. READ EXISTING PAYMENT
    // ======================================================
    const [existingPayment] =
      await db
        .select()
        .from(payments)
        .where(
          eq(
            payments.gatewayPaymentId,
            razorpayPaymentId
          )
        )
        .limit(1);

    // ======================================================
    // 6. GET BUSINESS
    // ======================================================
    const [business] =
      await db
        .select()
        .from(businesses)
        .where(
          eq(
            businesses.userId,
            userId
          )
        )
        .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          error:
            "Business profile not found.",
        },
        {
          status: 404,
        }
      );
    }

    // ======================================================
    // 7. CREATE PAYMENT RECORD
    // ======================================================
    //
    // The exact amount should eventually come from
    // your DB / Razorpay webhook. Here we use the plan
    // selection supplied to the already-authenticated
    // subscription flow.
    //
    // We intentionally do NOT trust a browser amount.
    //
    if (!existingPayment) {
      await db
        .insert(payments)
        .values({
          userId,

          subscriptionId:
            subscription.id,

          paymentGateway:
            "razorpay",

          gatewayOrderId: null,

          gatewayPaymentId:
            razorpayPaymentId,

          gatewaySignature:
            razorpaySignature,

          gatewayResponse: {
            razorpaySubscriptionId,
            razorpayPaymentId,
            planType:
              planType ||
              subscription.planType,
            billingCycle:
              billingCycle ||
              subscription.billingCycle,
          },

          amount: 0,

          currency: "INR",

          status: "captured",

          createdAt: new Date(),

          updatedAt: new Date(),
        });
    }

    // ======================================================
    // 8. ACTIVATE SUBSCRIPTION
    // ======================================================
    //
    // We know the checkout signature is valid.
    //
    // Current period values should ideally be updated
    // by the webhook using Razorpay's subscription data.
    //
    await db
      .update(subscriptions)
      .set({
        status: "active",

        planType:
          planType ||
          subscription.planType,

        billingCycle:
          billingCycle ||
          subscription.billingCycle,

        paymentGateway:
          "razorpay",

        gatewaySubscriptionId:
          razorpaySubscriptionId,

        gatewayResponse: {
          ...(subscription.gatewayResponse ||
            {}),
          lastPaymentId:
            razorpayPaymentId,
          lastSignature:
            razorpaySignature,
        },

        updatedAt: new Date(),
      })
      .where(
        eq(
          subscriptions.userId,
          userId
        )
      );

    // ======================================================
    // 9. ACTIVATE BUSINESS
    // ======================================================
    await db
      .update(businesses)
      .set({
        paymentStatus: "active",
        updatedAt: new Date(),
      })
      .where(
        eq(
          businesses.userId,
          userId
        )
      );

    // ======================================================
    // 10. RESPONSE
    // ======================================================
    return NextResponse.json({
      success: true,
      message:
        "Payment verified and subscription activated.",
      subscriptionId:
        razorpaySubscriptionId,
      paymentId:
        razorpayPaymentId,
      status: "active",
    });
  } catch (error) {
    console.error(
      "RAZORPAY_VERIFY_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          error?.message ||
          "Unable to verify payment.",
      },
      {
        status: 500,
      }
    );
  }
}