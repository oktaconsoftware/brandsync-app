

// import crypto from "crypto";
// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   payments,
//   plans,
//   subscriptions,
// } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// /* =========================================================
//    RAZORPAY CREDENTIALS
// ========================================================= */

// function getRazorpayCredentials() {
//   const keyId = String(
//     process.env.RAZORPAY_KEY_ID || ""
//   ).trim();

//   const keySecret = String(
//     process.env.RAZORPAY_KEY_SECRET || ""
//   ).trim();

//   if (!keyId || !keySecret) {
//     throw new Error(
//       "Razorpay server credentials are not configured."
//     );
//   }

//   return {
//     keyId,
//     keySecret,
//   };
// }

// /* =========================================================
//    RAZORPAY API
// ========================================================= */

// async function razorpayRequest({
//   endpoint,
//   method = "GET",
//   body,
// }) {
//   const {
//     keyId,
//     keySecret,
//   } = getRazorpayCredentials();

//   const authorization = Buffer.from(
//     `${keyId}:${keySecret}`
//   ).toString("base64");

//   const response = await fetch(
//     `https://api.razorpay.com/v1${endpoint}`,
//     {
//       method,
//       headers: {
//         Authorization: `Basic ${authorization}`,
//         Accept: "application/json",
//         "Content-Type": "application/json",
//       },
//       body:
//         body !== undefined
//           ? JSON.stringify(body)
//           : undefined,
//       cache: "no-store",
//     }
//   );

//   const responseText =
//     await response.text();

//   let data = null;

//   try {
//     data = responseText
//       ? JSON.parse(responseText)
//       : null;
//   } catch {
//     data = null;
//   }

//   if (!response.ok) {
//     const message =
//       data?.error?.description ||
//       data?.error?.reason ||
//       data?.message ||
//       `Razorpay API returned ${response.status}.`;

//     const error = new Error(message);

//     error.status = response.status;
//     error.razorpayResponse = data || responseText;

//     throw error;
//   }

//   return data;
// }

// /* =========================================================
//    SIGNATURE VERIFICATION
// ========================================================= */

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

//   const payload =
//     `${paymentId}|${subscriptionId}`;

//   const expectedSignature =
//     crypto
//       .createHmac(
//         "sha256",
//         secret
//       )
//       .update(payload)
//       .digest("hex");

//   const receivedSignature =
//     String(signature || "").trim();

//   if (
//     !receivedSignature ||
//     receivedSignature.length !==
//       expectedSignature.length
//   ) {
//     return false;
//   }

//   return crypto.timingSafeEqual(
//     Buffer.from(
//       expectedSignature,
//       "utf8"
//     ),
//     Buffer.from(
//       receivedSignature,
//       "utf8"
//     )
//   );
// }

// /* =========================================================
//    RAZORPAY TIMESTAMP
// ========================================================= */

// function razorpayTimestampToDate(
//   value
// ) {
//   const timestamp = Number(value);

//   if (
//     !Number.isFinite(timestamp) ||
//     timestamp <= 0
//   ) {
//     return null;
//   }

//   return new Date(timestamp * 1000);
// }

// /* =========================================================
//    POST /api/payment/verify
// ========================================================= */

// export async function POST(request) {
//   try {
//     /* =====================================================
//        1. AUTHENTICATION
//     ===================================================== */

//     const session = await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Unauthorized. Please log in again.",
//         },
//         { status: 401 }
//       );
//     }

//     const userId =
//       String(session.user.id).trim();

//     /* =====================================================
//        2. REQUEST BODY
//     ===================================================== */

//     let body;

//     try {
//       body = await request.json();
//     } catch {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Invalid request body.",
//         },
//         { status: 400 }
//       );
//     }

//     const {
//       razorpaySubscriptionId,
//       razorpayPaymentId,
//       razorpaySignature,
//       planType,
//       billingCycle,
//     } = body || {};

//     const normalizedSubscriptionId =
//       String(
//         razorpaySubscriptionId || ""
//       ).trim();

//     const normalizedPaymentId =
//       String(
//         razorpayPaymentId || ""
//       ).trim();

//     const normalizedSignature =
//       String(
//         razorpaySignature || ""
//       ).trim();

//     if (
//       !normalizedSubscriptionId ||
//       !normalizedPaymentId ||
//       !normalizedSignature
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Missing Razorpay verification data.",
//         },
//         { status: 400 }
//       );
//     }

//     /* =====================================================
//        3. VERIFY SIGNATURE FIRST
//     ===================================================== */

//     const signatureValid =
//       verifyRazorpaySignature({
//         paymentId:
//           normalizedPaymentId,
//         subscriptionId:
//           normalizedSubscriptionId,
//         signature:
//           normalizedSignature,
//       });

//     if (!signatureValid) {
//       console.error(
//         "RAZORPAY INVALID SIGNATURE",
//         {
//           userId,
//           normalizedPaymentId,
//           normalizedSubscriptionId,
//         }
//       );

//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Invalid Razorpay payment signature.",
//         },
//         { status: 400 }
//       );
//     }

//     console.log(
//       "=================================================="
//     );

//     console.log(
//       "RAZORPAY SIGNATURE VERIFIED",
//       {
//         userId,
//         razorpayPaymentId:
//           normalizedPaymentId,
//         razorpaySubscriptionId:
//           normalizedSubscriptionId,
//       }
//     );

//     /* =====================================================
//        4. FETCH ACTUAL RAZORPAY PAYMENT
//     ===================================================== */

//     const razorpayPayment =
//       await razorpayRequest({
//         endpoint:
//           `/payments/${encodeURIComponent(
//             normalizedPaymentId
//           )}`,
//         method: "GET",
//       });

//     if (!razorpayPayment?.id) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Razorpay payment could not be found.",
//         },
//         { status: 404 }
//       );
//     }

//     /* =====================================================
//        5. PAYMENT STATUS
//     ===================================================== */

//     const razorpayPaymentStatus =
//       String(
//         razorpayPayment.status || ""
//       ).toLowerCase();

//     if (
//       razorpayPaymentStatus !==
//         "captured" &&
//       razorpayPaymentStatus !==
//         "authorized"
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             `Razorpay payment is not successful. Current status: ${razorpayPayment.status}`,
//         },
//         { status: 400 }
//       );
//     }

//     /* =====================================================
//        6. FETCH ACTUAL RAZORPAY SUBSCRIPTION
//     ===================================================== */

//     const razorpaySubscription =
//       await razorpayRequest({
//         endpoint:
//           `/subscriptions/${encodeURIComponent(
//             normalizedSubscriptionId
//           )}`,
//         method: "GET",
//       });

//     if (!razorpaySubscription?.id) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Razorpay subscription could not be found.",
//         },
//         { status: 404 }
//       );
//     }

//     /* =====================================================
//        IMPORTANT

//        DO NOT reject based on Razorpay subscription status.

//        The first successful payment can arrive while the
//        Razorpay subscription status is still "created".
//     ===================================================== */

//     console.log(
//       "RAZORPAY PAYMENT VERIFIED",
//       {
//         paymentId:
//           razorpayPayment.id,
//         paymentStatus:
//           razorpayPayment.status,
//         paymentAmount:
//           razorpayPayment.amount,
//         subscriptionId:
//           razorpaySubscription.id,
//         subscriptionStatus:
//           razorpaySubscription.status,
//       }
//     );

//     /* =====================================================
//        7. GET BRANDSYNC BUSINESS
//     ===================================================== */

//     const [business] =
//       await db
//         .select({
//           id: businesses.id,
//           businessName:
//             businesses.businessName,
//         })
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
//           success: false,
//           error:
//             "Business profile not found.",
//         },
//         { status: 404 }
//       );
//     }

//     /* =====================================================
//        8. GET ACTIVE PLAN
//     ===================================================== */

//     const [plan] =
//       await db
//         .select()
//         .from(plans)
//         .where(
//           eq(
//             plans.isActive,
//             true
//           )
//         )
//         .limit(1);

//     if (!plan) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Active BrandSync pricing plan not found.",
//         },
//         { status: 500 }
//       );
//     }

//     /* =====================================================
//        9. ACTUAL PAYMENT AMOUNT

//        ALWAYS use Razorpay's actual payment amount.

//        Razorpay amount is PAISA.
//     ===================================================== */

//     const paymentAmountInPaise =
//       Number(
//         razorpayPayment.amount
//       );

//     if (
//       !Number.isSafeInteger(
//         paymentAmountInPaise
//       ) ||
//       paymentAmountInPaise <= 0
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Invalid Razorpay payment amount.",
//         },
//         { status: 500 }
//       );
//     }

//     const paymentAmountInRupees =
//       paymentAmountInPaise / 100;

//     /* =====================================================
//        10. PLAN / BILLING INFORMATION
//     ===================================================== */

//     const resolvedPlanType =
//       String(
//         planType ||
//           plan.planName ||
//           "BrandSync"
//       ).trim();

//     const resolvedBillingCycle =
//       String(
//         billingCycle ||
//           ""
//       ).trim();

//     /* =====================================================
//        11. PERIOD DATES

//        Use Razorpay's actual dates.
//     ===================================================== */

//     const currentPeriodStart =
//       razorpayTimestampToDate(
//         razorpaySubscription
//           ?.current_start
//       ) ||
//       razorpayTimestampToDate(
//         razorpaySubscription
//           ?.start_at
//       );

//     const currentPeriodEnd =
//       razorpayTimestampToDate(
//         razorpaySubscription
//           ?.current_end
//       ) ||
//       razorpayTimestampToDate(
//         razorpaySubscription
//           ?.end_at
//       );

//     /* =====================================================
//        12. IDEMPOTENCY CHECK

//        Payment can be sent more than once because the user
//        may refresh/retry the verification request.

//        Never create duplicate payment rows.
//     ===================================================== */

//     const [existingPayment] =
//       await db
//         .select()
//         .from(payments)
//         .where(
//           eq(
//             payments.gatewayPaymentId,
//             normalizedPaymentId
//           )
//         )
//         .limit(1);

//     /* =====================================================
//        13. FIND EXISTING BRANDSYNC SUBSCRIPTION
//     ===================================================== */

//     const [existingSubscription] =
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

//     /* =====================================================
//        14. SAVE EVERYTHING ATOMICALLY
//     ===================================================== */

//     const result =
//       await db.transaction(
//         async (tx) => {
//           let savedSubscription;

//           /* ---------------------------------------------
//              CREATE OR UPDATE SUBSCRIPTION
//           --------------------------------------------- */

//           if (existingSubscription) {
//             const updated =
//               await tx
//                 .update(subscriptions)
//                 .set({
//                   planType:
//                     resolvedPlanType,

//                   billingCycle:
//                     resolvedBillingCycle,

//                   paymentGateway:
//                     "razorpay",

//                   gatewaySubscriptionId:
//                     normalizedSubscriptionId,

//                   status:
//                     "active",

//                   currentPeriodStart,

//                   currentPeriodEnd,

//                   cancelAtPeriodEnd:
//                     false,

//                   gatewayResponse: {
//                     ...(
//                       existingSubscription
//                         .gatewayResponse ||
//                       {}
//                     ),

//                     razorpayPlanId:
//                       razorpaySubscription
//                         ?.plan_id ||
//                       null,

//                     razorpaySubscription,

//                     latestPayment:
//                       razorpayPayment,

//                     amountInRupees:
//                       paymentAmountInRupees,

//                     amountInPaise:
//                       paymentAmountInPaise,

//                     currency: "INR",

//                     billingCycle:
//                       resolvedBillingCycle,

//                     verifiedAt:
//                       new Date().toISOString(),
//                   },

//                   updatedAt:
//                     new Date(),
//                 })
//                 .where(
//                   eq(
//                     subscriptions.userId,
//                     userId
//                   )
//                 )
//                 .returning();

//             savedSubscription =
//               updated[0];
//           } else {
//             const inserted =
//               await tx
//                 .insert(subscriptions)
//                 .values({
//                   userId,

//                   planType:
//                     resolvedPlanType,

//                   billingCycle:
//                     resolvedBillingCycle,

//                   paymentGateway:
//                     "razorpay",

//                   gatewaySubscriptionId:
//                     normalizedSubscriptionId,

//                   status:
//                     "active",

//                   currentPeriodStart,

//                   currentPeriodEnd,

//                   cancelAtPeriodEnd:
//                     false,

//                   gatewayResponse: {
//                     razorpayPlanId:
//                       razorpaySubscription
//                         ?.plan_id ||
//                       null,

//                     razorpaySubscription,

//                     latestPayment:
//                       razorpayPayment,

//                     amountInRupees:
//                       paymentAmountInRupees,

//                     amountInPaise:
//                       paymentAmountInPaise,

//                     currency: "INR",

//                     billingCycle:
//                       resolvedBillingCycle,

//                     businessId:
//                       business.id,

//                     businessName:
//                       business.businessName,

//                     createdFrom:
//                       "BrandSync Pricing Page",

//                     verifiedAt:
//                       new Date().toISOString(),
//                   },

//                   createdAt:
//                     new Date(),

//                   updatedAt:
//                     new Date(),
//                 })
//                 .returning();

//             savedSubscription =
//               inserted[0];
//           }

//           if (!savedSubscription) {
//             throw new Error(
//               "BrandSync subscription could not be saved."
//             );
//           }

//           /* ---------------------------------------------
//              CREATE OR UPDATE PAYMENT
//           --------------------------------------------- */

//           let savedPayment;

//           if (existingPayment) {
//             const updated =
//               await tx
//                 .update(payments)
//                 .set({
//                   subscriptionId:
//                     savedSubscription.id,

//                   paymentGateway:
//                     "razorpay",

//                   gatewayPaymentId:
//                     normalizedPaymentId,

//                   gatewaySignature:
//                     normalizedSignature,

//                   gatewayResponse: {
//                     ...(
//                       existingPayment
//                         .gatewayResponse ||
//                       {}
//                     ),

//                     razorpayPayment:
//                       razorpayPayment,

//                     razorpaySubscription:
//                       razorpaySubscription,

//                     verifiedAt:
//                       new Date().toISOString(),
//                   },

//                   amount:
//                     paymentAmountInPaise,

//                   currency: "INR",

//                   status:
//                     "captured",

//                   updatedAt:
//                     new Date(),
//                 })
//                 .where(
//                   eq(
//                     payments.id,
//                     existingPayment.id
//                   )
//                 )
//                 .returning();

//             savedPayment =
//               updated[0];
//           } else {
//             const inserted =
//               await tx
//                 .insert(payments)
//                 .values({
//                   userId,

//                   subscriptionId:
//                     savedSubscription.id,

//                   paymentGateway:
//                     "razorpay",

//                   gatewayOrderId:
//                     null,

//                   gatewayPaymentId:
//                     normalizedPaymentId,

//                   gatewaySignature:
//                     normalizedSignature,

//                   gatewayResponse: {
//                     razorpayPayment:
//                       razorpayPayment,

//                     razorpaySubscription:
//                       razorpaySubscription,

//                     planType:
//                       resolvedPlanType,

//                     billingCycle:
//                       resolvedBillingCycle,

//                     amountInRupees:
//                       paymentAmountInRupees,

//                     amountInPaise:
//                       paymentAmountInPaise,

//                     currency: "INR",

//                     verifiedAt:
//                       new Date().toISOString(),
//                   },

//                   amount:
//                     paymentAmountInPaise,

//                   currency: "INR",

//                   status:
//                     "captured",

//                   createdAt:
//                     new Date(),

//                   updatedAt:
//                     new Date(),
//                 })
//                 .returning();

//             savedPayment =
//               inserted[0];
//           }

//           if (!savedPayment) {
//             throw new Error(
//               "BrandSync payment could not be saved."
//             );
//           }

//           /* ---------------------------------------------
//              ACTIVATE BUSINESS
//           --------------------------------------------- */

//           await tx
//             .update(businesses)
//             .set({
//               paymentStatus:
//                 "active",

//               updatedAt:
//                 new Date(),
//             })
//             .where(
//               eq(
//                 businesses.userId,
//                 userId
//               )
//             );

//           return {
//             subscription:
//               savedSubscription,

//             payment:
//               savedPayment,
//           };
//         }
//       );

//     /* =====================================================
//        15. SUCCESS LOG
//     ===================================================== */

//     console.log(
//       "=================================================="
//     );

//     console.log(
//       "BRANDSYNC PAYMENT VERIFIED + SAVED",
//       {
//         userId,

//         businessId:
//           business.id,

//         businessName:
//           business.businessName,

//         brandSyncSubscriptionId:
//           result.subscription.id,

//         brandSyncPaymentId:
//           result.payment.id,

//         razorpaySubscriptionId:
//           normalizedSubscriptionId,

//         razorpayPaymentId:
//           normalizedPaymentId,

//         amountInRupees:
//           paymentAmountInRupees,

//         amountInPaise:
//           paymentAmountInPaise,

//         billingCycle:
//           resolvedBillingCycle,

//         razorpayPaymentStatus:
//           razorpayPayment.status,

//         razorpaySubscriptionStatus:
//           razorpaySubscription.status,
//       }
//     );

//     console.log(
//       "=================================================="
//     );

//     /* =====================================================
//        16. RESPONSE
//     ===================================================== */

//     return NextResponse.json(
//       {
//         success: true,

//         message:
//           "Payment verified and BrandSync subscription activated.",

//         subscription: {
//           id:
//             result.subscription.id,

//           razorpaySubscriptionId:
//             normalizedSubscriptionId,

//           planType:
//             result.subscription.planType,

//           billingCycle:
//             result.subscription.billingCycle,

//           status:
//             "active",

//           currentPeriodStart:
//             currentPeriodStart,

//           currentPeriodEnd:
//             currentPeriodEnd,
//         },

//         payment: {
//           id:
//             result.payment.id,

//           razorpayPaymentId:
//             normalizedPaymentId,

//           amount:
//             paymentAmountInRupees,

//           amountInPaise:
//             paymentAmountInPaise,

//           currency:
//             "INR",

//           status:
//             "captured",
//         },

//         business: {
//           id:
//             business.id,

//           paymentStatus:
//             "active",
//         },
//       },
//       {
//         status: 200,
//       }
//     );
//   } catch (error) {
//     console.error(
//       "=================================================="
//     );

//     console.error(
//       "RAZORPAY_VERIFY_ERROR"
//     );

//     console.error(
//       "MESSAGE:",
//       error?.message
//     );

//     console.error(
//       "STATUS:",
//       error?.status
//     );

//     console.error(
//       "RAZORPAY_RESPONSE:",
//       error?.razorpayResponse
//     );

//     console.error(
//       "STACK:",
//       error?.stack
//     );

//     console.error(
//       "=================================================="
//     );

//     return NextResponse.json(
//       {
//         success: false,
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
  coupons,
  payments,
  plans,
  subscriptions,
} from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   RAZORPAY CREDENTIALS
========================================================= */

function getRazorpayCredentials() {
  const keyId = String(
    process.env.RAZORPAY_KEY_ID || ""
  ).trim();

  const keySecret = String(
    process.env.RAZORPAY_KEY_SECRET || ""
  ).trim();

  if (!keyId || !keySecret) {
    throw new Error(
      "Razorpay server credentials are not configured."
    );
  }

  return {
    keyId,
    keySecret,
  };
}

/* =========================================================
   RAZORPAY API
========================================================= */

async function razorpayRequest({
  endpoint,
  method = "GET",
  body,
}) {
  const {
    keyId,
    keySecret,
  } = getRazorpayCredentials();

  const authorization = Buffer.from(
    `${keyId}:${keySecret}`
  ).toString("base64");

  const response = await fetch(
    `https://api.razorpay.com/v1${endpoint}`,
    {
      method,
      headers: {
        Authorization: `Basic ${authorization}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },

      body:
        body !== undefined
          ? JSON.stringify(body)
          : undefined,

      cache: "no-store",
    }
  );

  const responseText =
    await response.text();

  let data = null;

  try {
    data = responseText
      ? JSON.parse(responseText)
      : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message =
      data?.error?.description ||
      data?.error?.reason ||
      data?.message ||
      `Razorpay API returned ${response.status}.`;

    const error = new Error(message);

    error.status = response.status;
    error.razorpayResponse =
      data || responseText;

    throw error;
  }

  return data;
}

/* =========================================================
   SIGNATURE VERIFICATION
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
   RAZORPAY TIMESTAMP
========================================================= */

function razorpayTimestampToDate(value) {
  const timestamp = Number(value);

  if (
    !Number.isFinite(timestamp) ||
    timestamp <= 0
  ) {
    return null;
  }

  const date = new Date(
    timestamp * 1000
  );

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return null;
  }

  return date;
}

/* =========================================================
   SAFE NUMBER
========================================================= */

function safeNumber(value, fallback = 0) {
  const number = Number(value);

  return Number.isFinite(number)
    ? number
    : fallback;
}

/* =========================================================
   SAFE MONEY
========================================================= */

function roundMoney(value) {
  return Number(
    safeNumber(value, 0).toFixed(2)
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
        { status: 401 }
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
        { status: 401 }
      );
    }

    /* =====================================================
       2. REQUEST BODY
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
        { status: 400 }
      );
    }

    const {
      razorpaySubscriptionId,
      razorpayPaymentId,
      razorpaySignature,
      planType,
      billingCycle,
      couponCode,
    } = body || {};

    const normalizedSubscriptionId =
      String(
        razorpaySubscriptionId || ""
      ).trim();

    const normalizedPaymentId =
      String(
        razorpayPaymentId || ""
      ).trim();

    const normalizedSignature =
      String(
        razorpaySignature || ""
      ).trim();

    const requestedCouponCode =
      typeof couponCode === "string"
        ? couponCode
            .trim()
            .toUpperCase()
        : "";

    if (
      !normalizedSubscriptionId ||
      !normalizedPaymentId ||
      !normalizedSignature
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Missing Razorpay verification data.",
        },
        { status: 400 }
      );
    }

    /* =====================================================
       3. VERIFY SIGNATURE FIRST
    ===================================================== */

    const signatureValid =
      verifyRazorpaySignature({
        paymentId:
          normalizedPaymentId,
        subscriptionId:
          normalizedSubscriptionId,
        signature:
          normalizedSignature,
      });

    if (!signatureValid) {
      console.error(
        "RAZORPAY INVALID SIGNATURE",
        {
          userId,
          normalizedPaymentId,
          normalizedSubscriptionId,
        }
      );

      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid Razorpay payment signature.",
        },
        { status: 400 }
      );
    }

    console.log(
      "=================================================="
    );

    console.log(
      "RAZORPAY SIGNATURE VERIFIED",
      {
        userId,
        razorpayPaymentId:
          normalizedPaymentId,
        razorpaySubscriptionId:
          normalizedSubscriptionId,
      }
    );

    /* =====================================================
       4. FETCH ACTUAL RAZORPAY PAYMENT
    ===================================================== */

    const razorpayPayment =
      await razorpayRequest({
        endpoint:
          `/payments/${encodeURIComponent(
            normalizedPaymentId
          )}`,
        method: "GET",
      });

    if (!razorpayPayment?.id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Razorpay payment could not be found.",
        },
        { status: 404 }
      );
    }

    /* =====================================================
       5. PAYMENT STATUS
    ===================================================== */

    const razorpayPaymentStatus =
      String(
        razorpayPayment.status || ""
      ).toLowerCase();

    if (
      razorpayPaymentStatus !==
        "captured" &&
      razorpayPaymentStatus !==
        "authorized"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            `Razorpay payment is not successful. Current status: ${razorpayPayment.status}`,
        },
        { status: 400 }
      );
    }

    /* =====================================================
       6. FETCH ACTUAL RAZORPAY SUBSCRIPTION
    ===================================================== */

    const razorpaySubscription =
      await razorpayRequest({
        endpoint:
          `/subscriptions/${encodeURIComponent(
            normalizedSubscriptionId
          )}`,
        method: "GET",
      });

    if (!razorpaySubscription?.id) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Razorpay subscription could not be found.",
        },
        { status: 404 }
      );
    }

    /*
     * First successful payment can arrive while Razorpay
     * subscription status is still "created".
     *
     * We therefore do not reject based only on subscription
     * status.
     */

    console.log(
      "RAZORPAY PAYMENT VERIFIED",
      {
        paymentId:
          razorpayPayment.id,

        paymentStatus:
          razorpayPayment.status,

        paymentAmount:
          razorpayPayment.amount,

        subscriptionId:
          razorpaySubscription.id,

        subscriptionStatus:
          razorpaySubscription.status,
      }
    );

    /* =====================================================
       7. GET BRANDSYNC BUSINESS

       We also fetch the coupon fields stored during
       onboarding.
    ===================================================== */

    const [business] =
      await db
        .select({
          id:
            businesses.id,

          businessName:
            businesses.businessName,

          ownerName:
            businesses.ownerName,

          couponId:
            businesses.couponId,

          couponCode:
            businesses.couponCode,

          originalAmount:
            businesses.originalAmount,

          discountAmount:
            businesses.discountAmount,

          finalAmount:
            businesses.finalAmount,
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
        { status: 404 }
      );
    }

    /* =====================================================
       8. GET ACTIVE PLAN
    ===================================================== */

    const [plan] =
      await db
        .select()
        .from(plans)
        .where(
          eq(
            plans.isActive,
            true
          )
        )
        .limit(1);

    if (!plan) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Active BrandSync pricing plan not found.",
        },
        { status: 500 }
      );
    }

    /* =====================================================
       9. ACTUAL PAYMENT AMOUNT

       Razorpay amount is PAISA.
    ===================================================== */

    const paymentAmountInPaise =
      Number(
        razorpayPayment.amount
      );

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
            "Invalid Razorpay payment amount.",
        },
        { status: 500 }
      );
    }

    const paymentAmountInRupees =
      roundMoney(
        paymentAmountInPaise / 100
      );

    /* =====================================================
       10. PLAN / BILLING INFORMATION
    ===================================================== */

    const resolvedPlanType =
      String(
        planType ||
          plan.planName ||
          "BrandSync"
      ).trim();

    const resolvedBillingCycle =
      String(
        billingCycle ||
          razorpaySubscription
            ?.notes
            ?.billingCycle ||
          ""
      ).trim();

    /* =====================================================
       11. READ SERVER-GENERATED RAZORPAY NOTES

       create-subscription stores the complete pricing
       breakdown in Razorpay subscription notes.

       These values are generated by our backend and are
       therefore preferred over frontend values.
    ===================================================== */

    const razorpayNotes =
      razorpaySubscription?.notes ||
      {};

    const noteOriginalAmount =
      safeNumber(
        razorpayNotes
          ?.originalAmountInRupees,
        0
      );

    const noteReferralDiscount =
      safeNumber(
        razorpayNotes
          ?.referralDiscountAmountInRupees,
        0
      );

    const noteCouponId =
      String(
        razorpayNotes?.couponId ||
          business.couponId ||
          ""
      ).trim();

    const noteCouponCode =
      String(
        razorpayNotes?.couponCode ||
          requestedCouponCode ||
          business.couponCode ||
          ""
      )
        .trim()
        .toUpperCase();

    const noteCouponDiscount =
      safeNumber(
        razorpayNotes
          ?.couponDiscountAmountInRupees,
        0
      );

    const noteTotalDiscount =
      safeNumber(
        razorpayNotes
          ?.totalDiscountAmountInRupees,
        0
      );

    const noteFinalAmount =
      safeNumber(
        razorpayNotes
          ?.finalAmountInRupees,
        paymentAmountInRupees
      );

    /*
     * The actual payment amount from Razorpay is always
     * authoritative for the paid/final amount.
     */

    const finalAmountInRupees =
      paymentAmountInRupees;

    /*
     * Original amount comes from our server-generated
     * Razorpay notes.
     *
     * For older subscriptions which have no notes,
     * fall back safely to stored business amount or
     * actual payment.
     */

    const originalAmountInRupees =
      noteOriginalAmount > 0
        ? noteOriginalAmount
        : safeNumber(
            business.originalAmount,
            finalAmountInRupees
          );

    const referralDiscountAmountInRupees =
      Math.max(
        0,
        roundMoney(
          noteReferralDiscount
        )
      );

    const couponDiscountAmountInRupees =
      Math.max(
        0,
        roundMoney(
          noteCouponDiscount
        )
      );

    const totalDiscountAmountInRupees =
      noteTotalDiscount > 0
        ? Math.min(
            originalAmountInRupees,
            roundMoney(
              noteTotalDiscount
            )
          )
        : Math.min(
            originalAmountInRupees,
            roundMoney(
              originalAmountInRupees -
                finalAmountInRupees
            )
          );

    /*
     * If a coupon was not actually involved, do not
     * report one merely because a frontend sent a value.
     */
    const couponApplied =
      Boolean(
        noteCouponCode ||
          noteCouponId
      );

    /* =====================================================
       12. VERIFY PAYMENT AMOUNT AGAINST SERVER
    ===================================================== */

    /*
     * When create-subscription has pricing notes, verify
     * Razorpay's actual amount against the final amount
     * that our server calculated.
     *
     * Small 1-paise rounding tolerance is allowed.
     */

    if (
      noteFinalAmount > 0 &&
      Math.abs(
        noteFinalAmount -
          finalAmountInRupees
      ) > 0.01
    ) {
      console.error(
        "RAZORPAY_AMOUNT_MISMATCH",
        {
          userId,

          razorpayPaymentId:
            normalizedPaymentId,

          expectedAmount:
            noteFinalAmount,

          actualAmount:
            finalAmountInRupees,
        }
      );

      return NextResponse.json(
        {
          success: false,
          error:
            "Payment amount verification failed.",
        },
        { status: 400 }
      );
    }

    /* =====================================================
       13. PERIOD DATES
    ===================================================== */

    const currentPeriodStart =
      razorpayTimestampToDate(
        razorpaySubscription
          ?.current_start
      ) ||
      razorpayTimestampToDate(
        razorpaySubscription
          ?.start_at
      );

    const currentPeriodEnd =
      razorpayTimestampToDate(
        razorpaySubscription
          ?.current_end
      ) ||
      razorpayTimestampToDate(
        razorpaySubscription
          ?.end_at
      );

    /* =====================================================
       14. IDEMPOTENCY CHECK
    ===================================================== */

    const [existingPayment] =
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

    /* =====================================================
       15. FIND EXISTING BRANDSYNC SUBSCRIPTION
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
       16. COUPON LOOKUP

       We use the coupon recorded in the server-generated
       Razorpay notes first.
    ===================================================== */

    let resolvedCoupon = null;

    if (couponApplied) {
      let couponLookupId =
        noteCouponId;

      if (
        !couponLookupId &&
        noteCouponCode
      ) {
        const [couponByCode] =
          await db
            .select({
              id:
                coupons.id,
              code:
                coupons.code,
              marketingId:
                coupons.marketingId,
              marketingCode:
                coupons.marketingCode,
              usedCount:
                coupons.usedCount,
            })
            .from(coupons)
            .where(
              eq(
                coupons.code,
                noteCouponCode
              )
            )
            .limit(1);

        if (couponByCode) {
          resolvedCoupon =
            couponByCode;
        }
      }

      if (
        !resolvedCoupon &&
        couponLookupId
      ) {
        const [couponById] =
          await db
            .select({
              id:
                coupons.id,
              code:
                coupons.code,
              marketingId:
                coupons.marketingId,
              marketingCode:
                coupons.marketingCode,
              usedCount:
                coupons.usedCount,
            })
            .from(coupons)
            .where(
              eq(
                coupons.id,
                Number(
                  couponLookupId
                )
              )
            )
            .limit(1);

        if (couponById) {
          resolvedCoupon =
            couponById;
        }
      }
    }

    /*
     * A missing coupon row should not invalidate an already
     * successful Razorpay payment. Payment verification and
     * subscription activation must remain possible.
     *
     * We simply avoid incrementing usage when the coupon
     * record no longer exists.
     */

    /* =====================================================
       17. SAVE EVERYTHING ATOMICALLY
    ===================================================== */

    const result =
      await db.transaction(
        async (tx) => {
          let savedSubscription;
          let savedPayment;

          /* ---------------------------------------------
             CREATE OR UPDATE SUBSCRIPTION
          --------------------------------------------- */

          if (existingSubscription) {
            const updated =
              await tx
                .update(
                  subscriptions
                )
                .set({
                  planType:
                    resolvedPlanType,

                  billingCycle:
                    resolvedBillingCycle,

                  paymentGateway:
                    "razorpay",

                  gatewaySubscriptionId:
                    normalizedSubscriptionId,

                  status:
                    "active",

                  currentPeriodStart,

                  currentPeriodEnd,

                  cancelAtPeriodEnd:
                    false,

                  gatewayResponse: {
                    ...(
                      existingSubscription
                        .gatewayResponse ||
                      {}
                    ),

                    razorpayPlanId:
                      razorpaySubscription
                        ?.plan_id ||
                      null,

                    razorpaySubscription,

                    latestPayment:
                      razorpayPayment,

                    originalAmountInRupees,

                    referralDiscountAmountInRupees,

                    couponId:
                      resolvedCoupon?.id ||
                      null,

                    couponCode:
                      resolvedCoupon?.code ||
                      noteCouponCode ||
                      null,

                    couponDiscountAmountInRupees,

                    totalDiscountAmountInRupees,

                    finalAmountInRupees,

                    amountInRupees:
                      paymentAmountInRupees,

                    amountInPaise:
                      paymentAmountInPaise,

                    currency: "INR",

                    billingCycle:
                      resolvedBillingCycle,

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
                  userId,

                  planType:
                    resolvedPlanType,

                  billingCycle:
                    resolvedBillingCycle,

                  paymentGateway:
                    "razorpay",

                  gatewaySubscriptionId:
                    normalizedSubscriptionId,

                  status:
                    "active",

                  currentPeriodStart,

                  currentPeriodEnd,

                  cancelAtPeriodEnd:
                    false,

                  gatewayResponse: {
                    razorpayPlanId:
                      razorpaySubscription
                        ?.plan_id ||
                      null,

                    razorpaySubscription,

                    latestPayment:
                      razorpayPayment,

                    originalAmountInRupees,

                    referralDiscountAmountInRupees,

                    couponId:
                      resolvedCoupon?.id ||
                      null,

                    couponCode:
                      resolvedCoupon?.code ||
                      noteCouponCode ||
                      null,

                    couponDiscountAmountInRupees,

                    totalDiscountAmountInRupees,

                    finalAmountInRupees,

                    amountInRupees:
                      paymentAmountInRupees,

                    amountInPaise:
                      paymentAmountInPaise,

                    currency: "INR",

                    billingCycle:
                      resolvedBillingCycle,

                    businessId:
                      business.id,

                    businessName:
                      business.businessName,

                    createdFrom:
                      "BrandSync Pricing Page",

                    verifiedAt:
                      new Date().toISOString(),
                  },

                  createdAt:
                    new Date(),

                  updatedAt:
                    new Date(),
                })
                .returning();

            savedSubscription =
              inserted[0];
          }

          if (!savedSubscription) {
            throw new Error(
              "BrandSync subscription could not be saved."
            );
          }

          /* ---------------------------------------------
             CREATE OR UPDATE PAYMENT
          --------------------------------------------- */

          if (existingPayment) {
            const updated =
              await tx
                .update(payments)
                .set({
                  subscriptionId:
                    savedSubscription.id,

                  paymentGateway:
                    "razorpay",

                  gatewayPaymentId:
                    normalizedPaymentId,

                  gatewaySignature:
                    normalizedSignature,

                  gatewayResponse: {
                    ...(
                      existingPayment
                        .gatewayResponse ||
                      {}
                    ),

                    razorpayPayment,

                    razorpaySubscription,

                    originalAmountInRupees,

                    referralDiscountAmountInRupees,

                    couponId:
                      resolvedCoupon?.id ||
                      null,

                    couponCode:
                      resolvedCoupon?.code ||
                      noteCouponCode ||
                      null,

                    couponDiscountAmountInRupees,

                    totalDiscountAmountInRupees,

                    finalAmountInRupees,

                    amountInRupees:
                      paymentAmountInRupees,

                    amountInPaise:
                      paymentAmountInPaise,

                    currency: "INR",

                    verifiedAt:
                      new Date().toISOString(),
                  },

                  amount:
                    paymentAmountInPaise,

                  currency: "INR",

                  status:
                    "captured",

                  updatedAt:
                    new Date(),
                })
                .where(
                  eq(
                    payments.id,
                    existingPayment.id
                  )
                )
                .returning();

            savedPayment =
              updated[0];
          } else {
            const inserted =
              await tx
                .insert(payments)
                .values({
                  userId,

                  subscriptionId:
                    savedSubscription.id,

                  paymentGateway:
                    "razorpay",

                  gatewayOrderId:
                    null,

                  gatewayPaymentId:
                    normalizedPaymentId,

                  gatewaySignature:
                    normalizedSignature,

                  gatewayResponse: {
                    razorpayPayment,

                    razorpaySubscription,

                    planType:
                      resolvedPlanType,

                    billingCycle:
                      resolvedBillingCycle,

                    originalAmountInRupees,

                    referralDiscountAmountInRupees,

                    couponId:
                      resolvedCoupon?.id ||
                      null,

                    couponCode:
                      resolvedCoupon?.code ||
                      noteCouponCode ||
                      null,

                    couponDiscountAmountInRupees,

                    totalDiscountAmountInRupees,

                    finalAmountInRupees,

                    amountInRupees:
                      paymentAmountInRupees,

                    amountInPaise:
                      paymentAmountInPaise,

                    currency: "INR",

                    verifiedAt:
                      new Date().toISOString(),
                  },

                  amount:
                    paymentAmountInPaise,

                  currency: "INR",

                  status:
                    "captured",

                  createdAt:
                    new Date(),

                  updatedAt:
                    new Date(),
                })
                .returning();

            savedPayment =
              inserted[0];
          }

          if (!savedPayment) {
            throw new Error(
              "BrandSync payment could not be saved."
            );
          }

          /* ---------------------------------------------
             UPDATE BUSINESS PAYMENT + COUPON DATA
          --------------------------------------------- */

          await tx
            .update(businesses)
            .set({
              paymentStatus:
                "active",

              originalAmount:
                String(
                  roundMoney(
                    originalAmountInRupees
                  )
                ),

              discountAmount:
                String(
                  roundMoney(
                    totalDiscountAmountInRupees
                  )
                ),

              finalAmount:
                String(
                  roundMoney(
                    finalAmountInRupees
                  )
                ),

              couponId:
                resolvedCoupon?.id ||
                null,

              couponCode:
                resolvedCoupon?.code ||
                noteCouponCode ||
                null,

              updatedAt:
                new Date(),
            })
            .where(
              eq(
                businesses.userId,
                userId
              )
            );

          /* ---------------------------------------------
             INCREMENT COUPON USAGE

             ONLY when:
             - coupon exists
             - payment is a new payment

             Never increment on verification retry.
          --------------------------------------------- */

          if (
            resolvedCoupon &&
            !existingPayment
          ) {
            const couponUpdate =
              await tx
                .update(coupons)
                .set({
                  usedCount:
                    sql`${coupons.usedCount} + 1`,

                  updatedAt:
                    new Date(),
                })
                .where(
                  eq(
                    coupons.id,
                    resolvedCoupon.id
                  )
                )
                .returning({
                  id:
                    coupons.id,
                  usedCount:
                    coupons.usedCount,
                });

            /*
             * If the coupon row disappeared between the
             * earlier lookup and this transaction, do not
             * fail an already successful payment.
             *
             * If a usage-limit constraint is implemented
             * later, it should be enforced here atomically.
             */
            if (
              couponUpdate.length === 0
            ) {
              console.warn(
                "COUPON_USAGE_INCREMENT_SKIPPED",
                {
                  couponId:
                    resolvedCoupon.id,
                  couponCode:
                    resolvedCoupon.code,
                }
              );
            }
          }

          return {
            subscription:
              savedSubscription,

            payment:
              savedPayment,
          };
        }
      );

    /* =====================================================
       18. SUCCESS LOG
    ===================================================== */

    console.log(
      "=================================================="
    );

    console.log(
      "BRANDSYNC PAYMENT VERIFIED + SAVED",
      {
        userId,

        businessId:
          business.id,

        businessName:
          business.businessName,

        brandSyncSubscriptionId:
          result.subscription.id,

        brandSyncPaymentId:
          result.payment.id,

        razorpaySubscriptionId:
          normalizedSubscriptionId,

        razorpayPaymentId:
          normalizedPaymentId,

        originalAmountInRupees,

        referralDiscountAmountInRupees,

        couponId:
          resolvedCoupon?.id ||
          null,

        couponCode:
          resolvedCoupon?.code ||
          noteCouponCode ||
          null,

        couponDiscountAmountInRupees,

        totalDiscountAmountInRupees,

        finalAmountInRupees,

        amountInRupees:
          paymentAmountInRupees,

        amountInPaise:
          paymentAmountInPaise,

        billingCycle:
          resolvedBillingCycle,

        razorpayPaymentStatus:
          razorpayPayment.status,

        razorpaySubscriptionStatus:
          razorpaySubscription.status,
      }
    );

    console.log(
      "=================================================="
    );

    /* =====================================================
       19. RESPONSE
    ===================================================== */

    return NextResponse.json(
      {
        success: true,

        message:
          "Payment verified and BrandSync subscription activated.",

        subscription: {
          id:
            result.subscription.id,

          razorpaySubscriptionId:
            normalizedSubscriptionId,

          planType:
            result.subscription.planType,

          billingCycle:
            result.subscription.billingCycle,

          status:
            "active",

          currentPeriodStart:
            currentPeriodStart,

          currentPeriodEnd:
            currentPeriodEnd,
        },

        payment: {
          id:
            result.payment.id,

          razorpayPaymentId:
            normalizedPaymentId,

          originalAmount:
            originalAmountInRupees,

          referralDiscountAmount:
            referralDiscountAmountInRupees,

          coupon: resolvedCoupon
            ? {
                id:
                  resolvedCoupon.id,

                code:
                  resolvedCoupon.code,

                marketingId:
                  resolvedCoupon.marketingId,

                marketingCode:
                  resolvedCoupon.marketingCode,
              }
            : noteCouponCode
              ? {
                  id:
                    noteCouponId ||
                    null,

                  code:
                    noteCouponCode,
                }
              : null,

          couponDiscountAmount:
            couponDiscountAmountInRupees,

          discountAmount:
            totalDiscountAmountInRupees,

          finalAmount:
            finalAmountInRupees,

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

          originalAmount:
            originalAmountInRupees,

          discountAmount:
            totalDiscountAmountInRupees,

          finalAmount:
            finalAmountInRupees,

          couponId:
            resolvedCoupon?.id ||
            noteCouponId ||
            null,

          couponCode:
            resolvedCoupon?.code ||
            noteCouponCode ||
            null,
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
      "STATUS:",
      error?.status
    );

    console.error(
      "RAZORPAY_RESPONSE:",
      error?.razorpayResponse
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
        status:
          Number(error?.status) >=
            400 &&
          Number(error?.status) < 600
            ? Number(error.status)
            : 500,
      }
    );
  }
}