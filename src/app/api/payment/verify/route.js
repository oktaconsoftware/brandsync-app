// import crypto from "crypto";
// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   payments,
//   subscriptions,
// } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";

// function verifyRazorpaySignature({
//   paymentId,
//   subscriptionId,
//   signature,
// }) {
//   const secret =
//     process.env.RAZORPAY_KEY_SECRET;

//   if (!secret) {
//     throw new Error(
//       "RAZORPAY_KEY_SECRET is not configured."
//     );
//   }

//   const payload = `${paymentId}|${subscriptionId}`;

//   const expectedSignature =
//     crypto
//       .createHmac(
//         "sha256",
//         secret
//       )
//       .update(payload)
//       .digest("hex");

//   return crypto.timingSafeEqual(
//     Buffer.from(expectedSignature),
//     Buffer.from(signature)
//   );
// }

// export async function POST(request) {
//   try {
//     // ======================================================
//     // 1. AUTH
//     // ======================================================
//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         {
//           error: "Unauthorized",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     const userId = session.user.id;

//     // ======================================================
//     // 2. REQUEST
//     // ======================================================
//     const body = await request.json();

//     const {
//       razorpaySubscriptionId,
//       razorpayPaymentId,
//       razorpaySignature,
//       planType,
//       billingCycle,
//     } = body || {};

//     if (
//       !razorpaySubscriptionId ||
//       !razorpayPaymentId ||
//       !razorpaySignature
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Missing Razorpay verification data.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     // ======================================================
//     // 3. FIND OUR SUBSCRIPTION
//     // ======================================================
//     const [subscription] =
//       await db
//         .select()
//         .from(subscriptions)
//         .where(
//           eq(
//             subscriptions.userId,
//             userId
//           )
//         )
//         .limit(1);

//     if (!subscription) {
//       return NextResponse.json(
//         {
//           error:
//             "Subscription record not found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     // Prevent using another user's subscription ID.
//     if (
//       subscription.gatewaySubscriptionId !==
//       razorpaySubscriptionId
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Subscription verification mismatch.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     // ======================================================
//     // 4. VERIFY SIGNATURE
//     // ======================================================
//     let signatureValid = false;

//     try {
//       signatureValid =
//         verifyRazorpaySignature({
//           paymentId:
//             razorpayPaymentId,
//           subscriptionId:
//             razorpaySubscriptionId,
//           signature:
//             razorpaySignature,
//         });
//     } catch (error) {
//       console.error(
//         "RAZORPAY_SIGNATURE_ERROR:",
//         error
//       );

//       return NextResponse.json(
//         {
//           error:
//             "Payment verification configuration error.",
//         },
//         {
//           status: 500,
//         }
//       );
//     }

//     if (!signatureValid) {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid Razorpay payment signature.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     // ======================================================
//     // 5. READ EXISTING PAYMENT
//     // ======================================================
//     const [existingPayment] =
//       await db
//         .select()
//         .from(payments)
//         .where(
//           eq(
//             payments.gatewayPaymentId,
//             razorpayPaymentId
//           )
//         )
//         .limit(1);

//     // ======================================================
//     // 6. GET BUSINESS
//     // ======================================================
//     const [business] =
//       await db
//         .select()
//         .from(businesses)
//         .where(
//           eq(
//             businesses.userId,
//             userId
//           )
//         )
//         .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         {
//           error:
//             "Business profile not found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     // ======================================================
//     // 7. CREATE PAYMENT RECORD
//     // ======================================================
//     //
//     // The exact amount should eventually come from
//     // your DB / Razorpay webhook. Here we use the plan
//     // selection supplied to the already-authenticated
//     // subscription flow.
//     //
//     // We intentionally do NOT trust a browser amount.
//     //
//     if (!existingPayment) {
//       await db
//         .insert(payments)
//         .values({
//           userId,

//           subscriptionId:
//             subscription.id,

//           paymentGateway:
//             "razorpay",

//           gatewayOrderId: null,

//           gatewayPaymentId:
//             razorpayPaymentId,

//           gatewaySignature:
//             razorpaySignature,

//           gatewayResponse: {
//             razorpaySubscriptionId,
//             razorpayPaymentId,
//             planType:
//               planType ||
//               subscription.planType,
//             billingCycle:
//               billingCycle ||
//               subscription.billingCycle,
//           },

//           amount: 0,

//           currency: "INR",

//           status: "captured",

//           createdAt: new Date(),

//           updatedAt: new Date(),
//         });
//     }

//     // ======================================================
//     // 8. ACTIVATE SUBSCRIPTION
//     // ======================================================
//     //
//     // We know the checkout signature is valid.
//     //
//     // Current period values should ideally be updated
//     // by the webhook using Razorpay's subscription data.
//     //
//     await db
//       .update(subscriptions)
//       .set({
//         status: "active",

//         planType:
//           planType ||
//           subscription.planType,

//         billingCycle:
//           billingCycle ||
//           subscription.billingCycle,

//         paymentGateway:
//           "razorpay",

//         gatewaySubscriptionId:
//           razorpaySubscriptionId,

//         gatewayResponse: {
//           ...(subscription.gatewayResponse ||
//             {}),
//           lastPaymentId:
//             razorpayPaymentId,
//           lastSignature:
//             razorpaySignature,
//         },

//         updatedAt: new Date(),
//       })
//       .where(
//         eq(
//           subscriptions.userId,
//           userId
//         )
//       );

//     // ======================================================
//     // 9. ACTIVATE BUSINESS
//     // ======================================================
//     await db
//       .update(businesses)
//       .set({
//         paymentStatus: "active",
//         updatedAt: new Date(),
//       })
//       .where(
//         eq(
//           businesses.userId,
//           userId
//         )
//       );

//     // ======================================================
//     // 10. RESPONSE
//     // ======================================================
//     return NextResponse.json({
//       success: true,
//       message:
//         "Payment verified and subscription activated.",
//       subscriptionId:
//         razorpaySubscriptionId,
//       paymentId:
//         razorpayPaymentId,
//       status: "active",
//     });
//   } catch (error) {
//     console.error(
//       "RAZORPAY_VERIFY_ERROR:",
//       error
//     );

//     return NextResponse.json(
//       {
//         error:
//           error?.message ||
//           "Unable to verify payment.",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }


import crypto from "crypto";
import { auth } from "@/auth";
import { db } from "@/db";
import {
  businesses,
  payments,
  subscriptions,
} from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   RAZORPAY SIGNATURE VERIFICATION
========================================================= */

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

  const payload =
    `${paymentId}|${subscriptionId}`;

  const expectedSignature =
    crypto
      .createHmac(
        "sha256",
        secret
      )
      .update(payload)
      .digest("hex");

  const receivedSignature =
    String(signature || "").trim();

  if (
    !receivedSignature ||
    receivedSignature.length !==
      expectedSignature.length
  ) {
    return false;
  }

  return crypto.timingSafeEqual(
    Buffer.from(
      expectedSignature,
      "utf8"
    ),
    Buffer.from(
      receivedSignature,
      "utf8"
    )
  );
}

/* =========================================================
   POST /api/payment/verify
========================================================= */

export async function POST(request) {
  try {
    /* =====================================================
       1. AUTHENTICATION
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

    const userId =
      String(
        session.user.id
      ).trim();

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid user session.",
        },
        {
          status: 401,
        }
      );
    }

    /* =====================================================
       2. READ REQUEST
    ===================================================== */

    let body;

    try {
      body =
        await request.json();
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
          success: false,
          error:
            "Missing Razorpay verification data.",
        },
        {
          status: 400,
        }
      );
    }

    const normalizedSubscriptionId =
      String(
        razorpaySubscriptionId
      ).trim();

    const normalizedPaymentId =
      String(
        razorpayPaymentId
      ).trim();

    const normalizedSignature =
      String(
        razorpaySignature
      ).trim();

    /* =====================================================
       3. FIND BRANDSYNC SUBSCRIPTION
    ===================================================== */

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
          success: false,
          error:
            "Subscription record not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       4. VERIFY SUBSCRIPTION OWNERSHIP
    ===================================================== */

    if (
      String(
        subscription.gatewaySubscriptionId
      ).trim() !==
      normalizedSubscriptionId
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Subscription verification mismatch.",
        },
        {
          status: 400,
        }
      );
    }

    /* =====================================================
       5. VERIFY RAZORPAY SIGNATURE
    ===================================================== */

    let signatureValid = false;

    try {
      signatureValid =
        verifyRazorpaySignature({
          paymentId:
            normalizedPaymentId,

          subscriptionId:
            normalizedSubscriptionId,

          signature:
            normalizedSignature,
        });
    } catch (error) {
      console.error(
        "RAZORPAY_SIGNATURE_ERROR:",
        error
      );

      return NextResponse.json(
        {
          success: false,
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
          success: false,
          error:
            "Invalid Razorpay payment signature.",
        },
        {
          status: 400,
        }
      );
    }

    /* =====================================================
       6. GET BUSINESS
    ===================================================== */

    const [business] =
      await db
        .select({
          id:
            businesses.id,

          businessName:
            businesses.businessName,

          paymentStatus:
            businesses.paymentStatus,
        })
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
          success: false,
          error:
            "Business profile not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       7. FIND PENDING BRANDSYNC PAYMENT

       create-subscription already created this
       with the ORIGINAL DB amount.

       We must update it instead of inserting
       another payment with amount = 0.
    ===================================================== */

    let [payment] =
      await db
        .select()
        .from(payments)
        .where(
          and(
            eq(
              payments.userId,
              userId
            ),
            eq(
              payments.subscriptionId,
              subscription.id
            )
          )
        )
        .orderBy(
          payments.createdAt
        )
        .limit(1);

    /* =====================================================
       8. FALLBACK: FIND BY RAZORPAY PAYMENT ID

       Useful for retries / duplicate verification.
    ===================================================== */

    if (!payment) {
      const [paymentByGatewayId] =
        await db
          .select()
          .from(payments)
          .where(
            eq(
              payments.gatewayPaymentId,
              normalizedPaymentId
            )
          )
          .limit(1);

      payment =
        paymentByGatewayId;
    }

    /* =====================================================
       9. PAYMENT AMOUNT

       IMPORTANT:
       We DO NOT trust amount from the browser.

       The create-subscription API stored
       the authoritative DB amount in the
       pending payment record.
    ===================================================== */

    let paymentAmountInPaise = 0;

    if (payment) {
      paymentAmountInPaise =
        Number(
          payment.amount
        );
    }

    if (
      !Number.isSafeInteger(
        paymentAmountInPaise
      ) ||
      paymentAmountInPaise <= 0
    ) {
      /*
       * Recover amount from subscription gatewayResponse
       * when available.
       */
      const gatewayResponse =
        subscription.gatewayResponse;

      const storedAmount =
        Number(
          gatewayResponse?.amountInPaise
        );

      if (
        Number.isSafeInteger(
          storedAmount
        ) &&
        storedAmount > 0
      ) {
        paymentAmountInPaise =
          storedAmount;
      }
    }

    if (
      !Number.isSafeInteger(
        paymentAmountInPaise
      ) ||
      paymentAmountInPaise <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Unable to determine the original payment amount.",
        },
        {
          status: 500,
        }
      );
    }

    const paymentAmountInRupees =
      paymentAmountInPaise / 100;

    /* =====================================================
       10. UPDATE PAYMENT RECORD
    ===================================================== */

    const updatedPayment =
      payment
        ? (
            await db
              .update(payments)
              .set({
                subscriptionId:
                  subscription.id,

                paymentGateway:
                  "razorpay",

                gatewayPaymentId:
                  normalizedPaymentId,

                gatewaySignature:
                  normalizedSignature,

                gatewayResponse: {
                  ...(
                    payment.gatewayResponse ||
                    {}
                  ),

                  razorpaySubscriptionId:
                    normalizedSubscriptionId,

                  razorpayPaymentId:
                    normalizedPaymentId,

                  razorpaySignature:
                    normalizedSignature,

                  planType:
                    planType ||
                    subscription.planType,

                  billingCycle:
                    billingCycle ||
                    subscription.billingCycle,

                  amountInRupees:
                    paymentAmountInRupees,

                  amountInPaise:
                    paymentAmountInPaise,

                  verifiedAt:
                    new Date().toISOString(),
                },

                amount:
                  paymentAmountInPaise,

                currency:
                  "INR",

                status:
                  "captured",

                updatedAt:
                  new Date(),
              })
              .where(
                eq(
                  payments.id,
                  payment.id
                )
              )
              .returning()
          )[0]
        : (
            await db
              .insert(payments)
              .values({
                userId,

                subscriptionId:
                  subscription.id,

                paymentGateway:
                  "razorpay",

                gatewayOrderId:
                  null,

                gatewayPaymentId:
                  normalizedPaymentId,

                gatewaySignature:
                  normalizedSignature,

                gatewayResponse: {
                  razorpaySubscriptionId:
                    normalizedSubscriptionId,

                  razorpayPaymentId:
                    normalizedPaymentId,

                  razorpaySignature:
                    normalizedSignature,

                  planType:
                    planType ||
                    subscription.planType,

                  billingCycle:
                    billingCycle ||
                    subscription.billingCycle,

                  amountInRupees:
                    paymentAmountInRupees,

                  amountInPaise:
                    paymentAmountInPaise,

                  verifiedAt:
                    new Date().toISOString(),
                },

                amount:
                  paymentAmountInPaise,

                currency:
                  "INR",

                status:
                  "captured",

                createdAt:
                  new Date(),

                updatedAt:
                  new Date(),
              })
              .returning()
          )[0];

    if (!updatedPayment) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Payment could not be recorded.",
        },
        {
          status: 500,
        }
      );
    }

    /* =====================================================
       11. ACTIVATE SUBSCRIPTION
    ===================================================== */

    const updatedSubscription =
      (
        await db
          .update(subscriptions)
          .set({
            status:
              "active",

            planType:
              planType ||
              subscription.planType,

            billingCycle:
              billingCycle ||
              subscription.billingCycle,

            paymentGateway:
              "razorpay",

            gatewaySubscriptionId:
              normalizedSubscriptionId,

            gatewayResponse: {
              ...(
                subscription.gatewayResponse ||
                {}
              ),

              lastPaymentId:
                normalizedPaymentId,

              lastSignature:
                normalizedSignature,

              amountInRupees:
                paymentAmountInRupees,

              amountInPaise:
                paymentAmountInPaise,

              currency:
                "INR",

              verifiedAt:
                new Date().toISOString(),
            },

            updatedAt:
              new Date(),
          })
          .where(
            eq(
              subscriptions.userId,
              userId
            )
          )
          .returning()
      )[0];

    if (!updatedSubscription) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Subscription could not be activated.",
        },
        {
          status: 500,
        }
      );
    }

    /* =====================================================
       12. ACTIVATE BUSINESS
    ===================================================== */

    await db
      .update(businesses)
      .set({
        paymentStatus:
          "active",

        updatedAt:
          new Date(),
      })
      .where(
        eq(
          businesses.userId,
          userId
        )
      );

    /* =====================================================
       13. LOG
    ===================================================== */

    console.log(
      "=================================================="
    );

    console.log(
      "BRANDSYNC PAYMENT VERIFIED"
    );

    console.log({
      userId,

      businessId:
        business.id,

      businessName:
        business.businessName,

      brandSyncSubscriptionId:
        updatedSubscription.id,

      brandSyncPaymentId:
        updatedPayment.id,

      razorpaySubscriptionId:
        normalizedSubscriptionId,

      razorpayPaymentId:
        normalizedPaymentId,

      amountInRupees:
        paymentAmountInRupees,

      amountInPaise:
        paymentAmountInPaise,

      billingCycle:
        billingCycle ||
        subscription.billingCycle,

      status:
        "active",
    });

    console.log(
      "=================================================="
    );

    /* =====================================================
       14. RESPONSE
    ===================================================== */

    return NextResponse.json(
      {
        success: true,

        message:
          "Payment verified and subscription activated.",

        subscription: {
          id:
            updatedSubscription.id,

          razorpaySubscriptionId:
            normalizedSubscriptionId,

          planType:
            updatedSubscription.planType,

          billingCycle:
            updatedSubscription.billingCycle,

          status:
            "active",
        },

        payment: {
          id:
            updatedPayment.id,

          razorpayPaymentId:
            normalizedPaymentId,

          amount:
            paymentAmountInRupees,

          amountInPaise:
            paymentAmountInPaise,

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
      "RAZORPAY_VERIFY_ERROR"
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
          "Unable to verify payment.",
      },
      {
        status: 500,
      }
    );
  }
}