// import Razorpay from "razorpay";
// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   plans,
//   subscriptions,
// } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// function getRazorpay() {
//   const keyId = process.env.RAZORPAY_KEY_ID;
//   const keySecret = process.env.RAZORPAY_KEY_SECRET;

//   if (!keyId || !keySecret) {
//     throw new Error(
//       "Razorpay server credentials are not configured."
//     );
//   }

//   return new Razorpay({
//     key_id: keyId,
//     key_secret: keySecret,
//   });
// }

// export async function POST(request) {
//   try {
//     // ======================================================
//     // 1. AUTHENTICATION
//     // ======================================================
//     const session = await auth();
// const razorpay = getRazorpay();
//     if (!session?.user?.id) {
//       return NextResponse.json(
//         {
//           error: "Unauthorized",
//         },
//         { status: 401 }
//       );
//     }

//     const userId = session.user.id;

//     // ======================================================
//     // 2. READ REQUEST
//     // ======================================================
//     const body = await request.json();

//     const billingCycle = String(
//       body?.billingCycle || ""
//     ).trim();

//     const allowedCycles = [
//       "Monthly",
//       "Half-Yearly",
//       "Yearly",
//     ];

//     if (!allowedCycles.includes(billingCycle)) {
//       return NextResponse.json(
//         {
//           error: "Invalid billing cycle.",
//         },
//         { status: 400 }
//       );
//     }

//     // ======================================================
//     // 3. GET BUSINESS
//     // ======================================================
//     const [business] = await db
//       .select({
//         id: businesses.id,
//         businessName: businesses.businessName,
//         name: businesses.name,
//         emailAddress: businesses.emailAddress,
//         whatsappNumber: businesses.whatsappNumber,
//       })
//       .from(businesses)
//       .where(eq(businesses.userId, userId))
//       .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         {
//           error:
//             "Business profile not found. Please complete onboarding.",
//         },
//         { status: 404 }
//       );
//     }

//     // ======================================================
//     // 4. GET CURRENT ACTIVE PLAN
//     // ======================================================
//     // You currently sell only one plan: "smart".
//     // We use the active DB row instead of hard-coding
//     // "Pro".
//     // ======================================================
//     const [plan] = await db
//       .select()
//       .from(plans)
//       .where(eq(plans.isActive, true))
//       .limit(1);

//     if (!plan) {
//       return NextResponse.json(
//         {
//           error:
//             "No active pricing plan is configured.",
//         },
//         { status: 404 }
//       );
//     }

//     // ======================================================
//     // 5. GET CURRENT PRICE FROM DATABASE
//     // ======================================================
//     // Admin can change these values at any time.
//     // The current DB value is the final amount.
//     // No frontend discount calculation.
//     // ======================================================
//     let amountInRupees;

//     switch (billingCycle) {
//       case "Monthly":
//         amountInRupees = Number(plan.monthlyPrice);
//         break;

//       case "Half-Yearly":
//         amountInRupees = Number(
//           plan.halfyearlyPrice
//         );
//         break;

//       case "Yearly":
//         amountInRupees = Number(plan.yearlyPrice);
//         break;

//       default:
//         return NextResponse.json(
//           {
//             error: "Unsupported billing cycle.",
//           },
//           { status: 400 }
//         );
//     }

//     if (
//       !Number.isFinite(amountInRupees) ||
//       amountInRupees <= 0
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid price configured in the database.",
//         },
//         { status: 400 }
//       );
//     }

//     // ======================================================
//     // 6. GET RAZORPAY BILLING FREQUENCY
//     // ======================================================
//     //
//     // Monthly      = every 1 month
//     // Half-Yearly  = every 6 months
//     // Yearly       = every 1 year
//     //
//     const razorpayBilling = {
//       Monthly: {
//         period: "monthly",
//         interval: 1,
//       },

//       "Half-Yearly": {
//         period: "monthly",
//         interval: 6,
//       },

//       Yearly: {
//         period: "yearly",
//         interval: 1,
//       },
//     }[billingCycle];

//     if (!razorpayBilling) {
//       return NextResponse.json(
//         {
//           error:
//             "Unable to determine billing frequency.",
//         },
//         { status: 400 }
//       );
//     }

//     // ======================================================
//     // 7. CHECK EXISTING SUBSCRIPTION
//     // ======================================================
//     const [existingSubscription] = await db
//       .select()
//       .from(subscriptions)
//       .where(eq(subscriptions.userId, userId))
//       .limit(1);

//     // Don't create another subscription if one is already active.
//     if (
//       existingSubscription?.status === "active"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "You already have an active subscription.",
//         },
//         { status: 409 }
//       );
//     }

//     // ======================================================
//     // 8. DEBUG LOG
//     // ======================================================
//     console.log(
//       "BRANDSYNC PAYMENT CONFIG:",
//       {
//         planName: plan.planName,
//         billingCycle,
//         amountInRupees,
//         razorpayPeriod:
//           razorpayBilling.period,
//         razorpayInterval:
//           razorpayBilling.interval,
//         totalCount: 100,
//       }
//     );

//     // ======================================================
//     // 9. CREATE RAZORPAY PLAN
//     // ======================================================
//     //
//     // Since your DB price can change dynamically,
//     // create the Razorpay plan using the current DB price.
//     //
//     // Razorpay amount is in paise.
//     //
//     const razorpayPlan =
//       await razorpay.plans.create({
//         period: razorpayBilling.period,

//         interval: razorpayBilling.interval,

//         item: {
//           name:
//             billingCycle === "Monthly"
//               ? "BrandSync Monthly"
//               : billingCycle ===
//                   "Half-Yearly"
//                 ? "BrandSync 6 Months"
//                 : "BrandSync Yearly",

//           amount:
//             Math.round(
//               amountInRupees * 100
//             ),

//           currency: "INR",

//           description:
//             `BrandSync AI business growth platform - ${billingCycle} recurring subscription`,
//         },
//       });

//     console.log(
//       "RAZORPAY PLAN CREATED:",
//       {
//         planId: razorpayPlan.id,
//         amountInRupees,
//         billingCycle,
//         period: razorpayBilling.period,
//         interval: razorpayBilling.interval,
//       }
//     );

//     // ======================================================
//     // 10. CREATE RAZORPAY SUBSCRIPTION
//     // ======================================================
//     //
//     // Razorpay requires total_count >= 1.
//     // Maximum allowed by the API response you received = 100.
//     //
//     // 100 cycles means:
//     // Monthly     = up to 100 months
//     // Half-Yearly = up to 600 months
//     // Yearly      = up to 100 years
//     //
//     const razorpaySubscription =
//       await razorpay.subscriptions.create({
//         plan_id: razorpayPlan.id,

//         total_count: 100,

//         customer_notify: 1,

//         notes: {
//           userId: String(userId),

//           businessId: String(
//             business.id
//           ),

//           businessName:
//             business.businessName ||
//             business.name ||
//             "",

//           planName: plan.planName,

//           billingCycle,

//           amountInRupees: String(
//             amountInRupees
//           ),
//         },
//       });

//     console.log(
//       "RAZORPAY SUBSCRIPTION CREATED:",
//       {
//         subscriptionId:
//           razorpaySubscription.id,

//         planId: razorpayPlan.id,

//         billingCycle,

//         amountInRupees,

//         totalCount: 100,
//       }
//     );

//     // ======================================================
//     // 11. SAVE / UPDATE BRANDSYNC SUBSCRIPTION
//     // ======================================================
//     const subscriptionData = {
//       userId,

//       // Your actual DB plan is "smart"
//       planType: plan.planName,

//       billingCycle,

//       paymentGateway: "razorpay",

//       gatewaySubscriptionId:
//         razorpaySubscription.id,

//       status: "pending",

//       currentPeriodStart: null,

//       currentPeriodEnd: null,

//       cancelAtPeriodEnd: false,

//       gatewayResponse: {
//         razorpayPlanId:
//           razorpayPlan.id,

//         razorpaySubscription:
//           razorpaySubscription,

//         amountInRupees,

//         billingCycle,
//       },

//       updatedAt: new Date(),
//     };

//     if (existingSubscription) {
//       await db
//         .update(subscriptions)
//         .set(subscriptionData)
//         .where(
//           eq(
//             subscriptions.userId,
//             userId
//           )
//         );
//     } else {
//       await db
//         .insert(subscriptions)
//         .values({
//           ...subscriptionData,
//           createdAt: new Date(),
//         });
//     }

//     // ======================================================
//     // 12. BUSINESS PAYMENT STATUS
//     // ======================================================
//     await db
//       .update(businesses)
//       .set({
//         paymentStatus: "pending",
//         updatedAt: new Date(),
//       })
//       .where(
//         eq(
//           businesses.userId,
//           userId
//         )
//       );

//     // ======================================================
//     // 13. RESPONSE TO CLIENT
//     // ======================================================
//     return NextResponse.json({
//       success: true,

//       key:
//         process.env.RAZORPAY_KEY_ID,

//       subscriptionId:
//         razorpaySubscription.id,

//       razorpayPlanId:
//         razorpayPlan.id,

//       planName:
//         plan.planName,

//       billingCycle,

//       amount:
//         amountInRupees,

//       currency: "INR",

//       customer: {
//         name:
//           business.businessName ||
//           business.name ||
//           "",

//         email:
//           business.emailAddress ||
//           "",

//         contact:
//           business.whatsappNumber ||
//           "",
//       },
//     });
//   } catch (error) {
//     console.error(
//       "RAZORPAY_CREATE_SUBSCRIPTION_ERROR:",
//       error
//     );

//     return NextResponse.json(
//       {
//         error:
//           error?.error?.description ||
//           error?.message ||
//           "Unable to create subscription.",
//       },
//       { status: 500 }
//     );
//   }
// }


// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   plans,
//   subscriptions,
// } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// /* =========================================================
//    RAZORPAY CONFIG
// ========================================================= */

// function getRazorpayCredentials() {
//   const keyId = process.env.RAZORPAY_KEY_ID;
//   const keySecret = process.env.RAZORPAY_KEY_SECRET;

//   if (!keyId || !keySecret) {
//     throw new Error(
//       "Razorpay server credentials are missing. Please configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET."
//     );
//   }

//   return {
//     keyId: String(keyId).trim(),
//     keySecret: String(keySecret).trim(),
//   };
// }

// /* =========================================================
//    RAZORPAY API REQUEST
// ========================================================= */

// async function razorpayRequest({
//   endpoint,
//   method = "POST",
//   body,
// }) {
//   const { keyId, keySecret } =
//     getRazorpayCredentials();

//   const authorization = Buffer.from(
//     `${keyId}:${keySecret}`
//   ).toString("base64");

//   const response = await fetch(
//     `https://api.razorpay.com/v1${endpoint}`,
//     {
//       method,
//       headers: {
//         Authorization: `Basic ${authorization}`,
//         "Content-Type": "application/json",
//         Accept: "application/json",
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

//   let responseData = null;

//   try {
//     responseData = responseText
//       ? JSON.parse(responseText)
//       : null;
//   } catch {
//     responseData = null;
//   }

//   if (!response.ok) {
//     const razorpayMessage =
//       responseData?.error?.description ||
//       responseData?.error?.reason ||
//       responseData?.message ||
//       `Razorpay returned HTTP ${response.status}.`;

//     const error = new Error(
//       razorpayMessage
//     );

//     error.status = response.status;
//     error.razorpayResponse =
//       responseData || responseText;

//     throw error;
//   }

//   return responseData;
// }

// /* =========================================================
//    ERROR MESSAGE
// ========================================================= */

// function getSafeErrorMessage(error) {
//   return (
//     error?.razorpayResponse?.error
//       ?.description ||
//     error?.razorpayResponse?.error
//       ?.reason ||
//     error?.error?.description ||
//     error?.message ||
//     "Unable to create subscription."
//   );
// }

// /* =========================================================
//    POST /api/payment/create-subscription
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
//           error:
//             "Unauthorized. Please log in again.",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     const userId = String(
//       session.user.id
//     ).trim();

//     if (!userId) {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid user session.",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     /* =====================================================
//        2. READ REQUEST
//     ===================================================== */

//     let body;

//     try {
//       body = await request.json();
//     } catch {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid request body.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     const billingCycle = String(
//       body?.billingCycle || ""
//     ).trim();

//     const allowedBillingCycles = [
//       "Monthly",
//       "Half-Yearly",
//       "Yearly",
//     ];

//     if (
//       !allowedBillingCycles.includes(
//         billingCycle
//       )
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid billing cycle.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =====================================================
//        3. GET BUSINESS
//     ===================================================== */

//     const [business] = await db
//       .select({
//         id: businesses.id,
//         businessName:
//           businesses.businessName,
//         businessPhone:
//           businesses.businessPhone,
//         emailAddress:
//           businesses.emailAddress,
//         paymentStatus:
//           businesses.paymentStatus,
//       })
//       .from(businesses)
//       .where(
//         eq(
//           businesses.userId,
//           userId
//         )
//       )
//       .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         {
//           error:
//             "Business profile not found. Please complete onboarding first.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     /* =====================================================
//        4. PREVENT PAYMENT FOR ALREADY ACTIVE BUSINESS
//     ===================================================== */

//     if (
//       String(
//         business.paymentStatus || ""
//       ).toLowerCase() === "active"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Your subscription is already active.",
//         },
//         {
//           status: 409,
//         }
//       );
//     }

//     /* =====================================================
//        5. GET ACTIVE DATABASE PLAN
//     ===================================================== */

//     const [plan] = await db
//       .select()
//       .from(plans)
//       .where(
//         eq(
//           plans.isActive,
//           true
//         )
//       )
//       .limit(1);

//     if (!plan) {
//       return NextResponse.json(
//         {
//           error:
//             "No active BrandSync pricing plan is configured.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     /* =====================================================
//        6. RESOLVE FINAL PRICE
       
//        IMPORTANT:
//        The database is the source of truth.
//        The frontend never determines the payment amount.
//     ===================================================== */

//     let amountInRupees;

//     switch (billingCycle) {
//       case "Monthly":
//         amountInRupees =
//           Number(
//             plan.monthlyPrice
//           );
//         break;

//       case "Half-Yearly":
//         amountInRupees =
//           Number(
//             plan.halfyearlyPrice
//           );
//         break;

//       case "Yearly":
//         amountInRupees =
//           Number(
//             plan.yearlyPrice
//           );
//         break;

//       default:
//         return NextResponse.json(
//           {
//             error:
//               "Unsupported billing cycle.",
//           },
//           {
//             status: 400,
//           }
//         );
//     }

//     if (
//       !Number.isFinite(
//         amountInRupees
//       ) ||
//       amountInRupees <= 0
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             `Invalid ${billingCycle} price configured in the database.`,
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =====================================================
//        7. CONVERT INR → PAISE
       
//        Razorpay expects amount in paise.
//        Example:
//        ₹4,999 = 499900 paise
//     ===================================================== */

//     const amountInPaise =
//       Math.round(
//         amountInRupees * 100
//       );

//     if (
//       !Number.isSafeInteger(
//         amountInPaise
//       ) ||
//       amountInPaise <= 0
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid payment amount.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =====================================================
//        8. RAZORPAY BILLING CONFIGURATION
//     ===================================================== */

//     const razorpayBilling = {
//       Monthly: {
//         period: "monthly",
//         interval: 1,
//       },

//       "Half-Yearly": {
//         period: "monthly",
//         interval: 6,
//       },

//       Yearly: {
//         period: "yearly",
//         interval: 1,
//       },
//     }[billingCycle];

//     if (!razorpayBilling) {
//       return NextResponse.json(
//         {
//           error:
//             "Unable to determine billing frequency.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =====================================================
//        9. CHECK EXISTING SUBSCRIPTION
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

//     /*
//       Active subscription:
//       absolutely do not create another one.
//     */

//     if (
//       existingSubscription?.status ===
//       "active"
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "You already have an active subscription.",
//         },
//         {
//           status: 409,
//         }
//       );
//     }

//     /* =====================================================
//        10. PREPARE RAZORPAY PLAN
//     ===================================================== */

//     let razorpayPlanName;

//     switch (billingCycle) {
//       case "Monthly":
//         razorpayPlanName =
//           "BrandSync Monthly";
//         break;

//       case "Half-Yearly":
//         razorpayPlanName =
//           "BrandSync 6 Months";
//         break;

//       case "Yearly":
//         razorpayPlanName =
//           "BrandSync Yearly";
//         break;

//       default:
//         razorpayPlanName =
//           "BrandSync Subscription";
//     }

//     const razorpayPlanPayload = {
//       period:
//         razorpayBilling.period,

//       interval:
//         razorpayBilling.interval,

//       item: {
//         name: razorpayPlanName,

//         amount:
//           amountInPaise,

//         currency: "INR",

//         description:
//           `BrandSync AI business growth platform - ${billingCycle} recurring subscription`,
//       },
//     };

//     console.log(
//       "BRANDSYNC_RAZORPAY_PLAN_REQUEST",
//       {
//         billingCycle,
//         amountInRupees,
//         amountInPaise,
//         period:
//           razorpayBilling.period,
//         interval:
//           razorpayBilling.interval,
//       }
//     );

//     /* =====================================================
//        11. CREATE RAZORPAY PLAN
//     ===================================================== */

//     const razorpayPlan =
//       await razorpayRequest({
//         endpoint: "/plans",
//         method: "POST",
//         body:
//           razorpayPlanPayload,
//       });

//     if (
//       !razorpayPlan ||
//       !razorpayPlan.id
//     ) {
//       throw new Error(
//         "Razorpay did not return a valid plan ID."
//       );
//     }

//     const razorpayPlanId =
//       String(
//         razorpayPlan.id
//       ).trim();

//     console.log(
//       "BRANDSYNC_RAZORPAY_PLAN_CREATED",
//       {
//         razorpayPlanId,
//         billingCycle,
//         amountInRupees,
//       }
//     );

//     /* =====================================================
//        12. CREATE RAZORPAY SUBSCRIPTION
//     ===================================================== */

//     /*
//       total_count = number of billing cycles.

//       100 means:
//       Monthly      = 100 months
//       Half-Yearly  = 100 six-month cycles
//       Yearly       = 100 years

//       This matches the current implementation you were
//       already using.
//     */

//     const totalCount = 100;

//     const subscriptionNotes = {
//       userId: userId,

//       businessId:
//         String(business.id),

//       businessName:
//         String(
//           business.businessName ||
//             ""
//         ),

//       planName:
//         String(
//           plan.planName ||
//             ""
//         ),

//       billingCycle:
//         billingCycle,

//       amountInRupees:
//         String(
//           amountInRupees
//         ),
//     };

//     const razorpaySubscriptionPayload =
//       {
//         plan_id:
//           razorpayPlanId,

//         total_count:
//           totalCount,

//         customer_notify: 1,

//         notes:
//           subscriptionNotes,
//       };

//     console.log(
//       "BRANDSYNC_RAZORPAY_SUBSCRIPTION_REQUEST",
//       {
//         plan_id:
//           razorpayPlanId,

//         total_count:
//           totalCount,

//         customer_notify: 1,

//         billingCycle,
//       }
//     );

//     /* =====================================================
//        13. CREATE RAZORPAY SUBSCRIPTION
//     ===================================================== */

//     const razorpaySubscription =
//       await razorpayRequest({
//         endpoint:
//           "/subscriptions",

//         method: "POST",

//         body:
//           razorpaySubscriptionPayload,
//       });

//     if (
//       !razorpaySubscription ||
//       !razorpaySubscription.id
//     ) {
//       throw new Error(
//         "Razorpay did not return a valid subscription ID."
//       );
//     }

//     const razorpaySubscriptionId =
//       String(
//         razorpaySubscription.id
//       ).trim();

//     console.log(
//       "BRANDSYNC_RAZORPAY_SUBSCRIPTION_CREATED",
//       {
//         razorpaySubscriptionId,

//         razorpayPlanId,

//         billingCycle,

//         amountInRupees,

//         totalCount,
//       }
//     );

//     /* =====================================================
//        14. SAVE SUBSCRIPTION IN BRANDSYNC DATABASE
       
//        IMPORTANT:
//        It stays "pending" until /api/payment/verify
//        successfully verifies the Razorpay signature.
//     ===================================================== */

//     const subscriptionData = {
//       userId,

//       planType:
//         String(
//           plan.planName ||
//             "smart"
//         ),

//       billingCycle,

//       paymentGateway:
//         "razorpay",

//       gatewaySubscriptionId:
//         razorpaySubscriptionId,

//       status:
//         "pending",

//       currentPeriodStart:
//         null,

//       currentPeriodEnd:
//         null,

//       cancelAtPeriodEnd:
//         false,

//       gatewayResponse: {
//         razorpayPlanId:

//           razorpayPlanId,

//         razorpaySubscription:
//           razorpaySubscription,

//         amountInRupees,

//         amountInPaise,

//         billingCycle,

//         totalCount,
//       },

//       updatedAt:
//         new Date(),
//     };

//     let savedSubscription;

//     if (existingSubscription) {
//       const updated =
//         await db
//           .update(subscriptions)
//           .set(
//             subscriptionData
//           )
//           .where(
//             eq(
//               subscriptions.userId,
//               userId
//             )
//           )
//           .returning();

//       savedSubscription =
//         updated[0];
//     } else {
//       const inserted =
//         await db
//           .insert(subscriptions)
//           .values({
//             ...subscriptionData,

//             createdAt:
//               new Date(),
//           })
//           .returning();

//       savedSubscription =
//         inserted[0];
//     }

//     if (!savedSubscription) {
//       throw new Error(
//         "Razorpay subscription was created, but BrandSync could not save the subscription."
//       );
//     }

//     /* =====================================================
//        15. BUSINESS PAYMENT STATUS = PENDING
       
//        NEVER set active here.
//        It becomes active only after payment verification.
//     ===================================================== */

//     await db
//       .update(businesses)
//       .set({
//         paymentStatus:
//           "pending",

//         updatedAt:
//           new Date(),
//       })
//       .where(
//         eq(
//           businesses.userId,
//           userId
//         )
//       );

//     /* =====================================================
//        16. RETURN CHECKOUT DATA
//     ===================================================== */

//     const { keyId } =
//       getRazorpayCredentials();

//     return NextResponse.json(
//       {
//         success: true,

//         key: keyId,

//         subscriptionId:
//           razorpaySubscriptionId,

//         razorpayPlanId:
//           razorpayPlanId,

//         planName:
//           String(
//             plan.planName ||
//               "smart"
//           ),

//         billingCycle,

//         amount:
//           amountInRupees,

//         amountInPaise,

//         currency:
//           "INR",

//         customer: {
//           name:
//             String(
//               business.businessName ||
//                 ""
//             ),

//           email:
//             String(
//               business.emailAddress ||
//                 ""
//             ),

//           contact:
//             String(
//               business.businessPhone ||
//                 ""
//             ),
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
//       "RAZORPAY_CREATE_SUBSCRIPTION_ERROR"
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

//     const message =
//       getSafeErrorMessage(
//         error
//       );

//     const status =
//       Number(error?.status);

//     const responseStatus =
//       status >= 400 &&
//       status < 600
//         ? status
//         : 500;

//     return NextResponse.json(
//       {
//         success: false,

//         error: message,
//       },
//       {
//         status:
//           responseStatus,
//       }
//     );
//   }
// }


// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   plans,
//   subscriptions,
//   payments,
// } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { NextResponse } from "next/server";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";


// /* =========================================================
//    RAZORPAY CONFIG
// ========================================================= */

// function getRazorpayCredentials() {
//   const keyId = process.env.RAZORPAY_KEY_ID;
//   const keySecret = process.env.RAZORPAY_KEY_SECRET;

//   if (!keyId || !keySecret) {
//     throw new Error(
//       "Razorpay server credentials are missing. Configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET."
//     );
//   }

//   return {
//     keyId: String(keyId).trim(),
//     keySecret: String(keySecret).trim(),
//   };
// }

// /* =========================================================
//    RAZORPAY API REQUEST
// ========================================================= */

// async function razorpayRequest({
//   endpoint,
//   method = "POST",
//   body,
// }) {
//   const { keyId, keySecret } =
//     getRazorpayCredentials();

//   const authorization = Buffer.from(
//     `${keyId}:${keySecret}`
//   ).toString("base64");

//   const response = await fetch(
//     `https://api.razorpay.com/v1${endpoint}`,
//     {
//       method,
//       headers: {
//         Authorization: `Basic ${authorization}`,
//         "Content-Type": "application/json",
//         Accept: "application/json",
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

//   let responseData = null;

//   try {
//     responseData = responseText
//       ? JSON.parse(responseText)
//       : null;
//   } catch {
//     responseData = null;
//   }

//   if (!response.ok) {
//     const message =
//       responseData?.error?.description ||
//       responseData?.error?.reason ||
//       responseData?.message ||
//       `Razorpay returned HTTP ${response.status}.`;

//     const error = new Error(message);

//     error.status = response.status;
//     error.razorpayResponse =
//       responseData || responseText;

//     throw error;
//   }

//   return responseData;
// }

// /* =========================================================
//    SAFE ERROR MESSAGE
// ========================================================= */

// function getSafeErrorMessage(error) {
//   return (
//     error?.razorpayResponse?.error?.description ||
//     error?.razorpayResponse?.error?.reason ||
//     error?.error?.description ||
//     error?.message ||
//     "Unable to create subscription."
//   );
// }

// /* =========================================================
//    BILLING CONFIGURATION

//    BrandSync only has these 4 plans:

//    Half-Yearly = 6 months
//    Yearly      = 1 year
//    Two-Year    = 2 years
//    Three-Year  = 3 years
// ========================================================= */

// const BILLING_CONFIG = {
//   "Half-Yearly": {
//     period: "monthly",
//     interval: 6,
//     label: "6 Months",
//     planField: "halfyearlyPrice",
//   },

//   Yearly: {
//     period: "yearly",
//     interval: 1,
//     label: "1 Year",
//     planField: "yearlyPrice",
//   },

//   "Two-Year": {
//     period: "yearly",
//     interval: 2,
//     label: "2 Years",
//     planField: "biennialPrice",
//   },

//   "Three-Year": {
//     period: "yearly",
//     interval: 3,
//     label: "3 Years",
//     planField: "triennialPrice",
//   },
// };

// /* =========================================================
//    POST /api/payment/create-subscription
// ========================================================= */

// export async function POST(request) {
//   let razorpaySubscriptionId = null;
//   let razorpayPlanId = null;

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

//     const userId = String(
//       session.user.id
//     ).trim();

//     if (!userId) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Invalid user session.",
//         },
//         { status: 401 }
//       );
//     }

//     /* =====================================================
//        2. READ REQUEST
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

//     const billingCycle = String(
//       body?.billingCycle || ""
//     ).trim();

//     /* =====================================================
//        3. VALIDATE BILLING CYCLE
//     ===================================================== */

//     const billing =
//       BILLING_CONFIG[billingCycle];

//     if (!billing) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Invalid billing cycle. Choose Half-Yearly, Yearly, Two-Year or Three-Year.",
//         },
//         { status: 400 }
//       );
//     }

//     /* =====================================================
//        4. GET BUSINESS
//     ===================================================== */

//     const [business] = await db
//       .select({
//         id: businesses.id,
//         businessName:
//           businesses.businessName,
//         ownerName:
//           businesses.ownerName,
//         businessPhone:
//           businesses.businessPhone,
//         emailAddress:
//           businesses.emailAddress,
//         paymentStatus:
//           businesses.paymentStatus,
//       })
//       .from(businesses)
//       .where(
//         eq(
//           businesses.userId,
//           userId
//         )
//       )
//       .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Business profile not found. Please complete onboarding first.",
//         },
//         { status: 404 }
//       );
//     }

//     /* =====================================================
//        5. BLOCK ALREADY ACTIVE PAYMENT
//     ===================================================== */

//     const businessPaymentStatus =
//       String(
//         business.paymentStatus || ""
//       )
//         .trim()
//         .toLowerCase();

//     if (
//       businessPaymentStatus ===
//       "active"
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Your subscription is already active.",
//         },
//         { status: 409 }
//       );
//     }

//     /* =====================================================
//        6. GET ACTIVE BRANDSYNC PLAN
//     ===================================================== */

//     const [plan] = await db
//       .select({
//         id: plans.id,
//         planName: plans.planName,

//         halfyearlyPrice:
//           plans.halfyearlyPrice,

//         yearlyPrice:
//           plans.yearlyPrice,

//         biennialPrice:
//           plans.biennialPrice,

//         triennialPrice:
//           plans.triennialPrice,

//         isActive:
//           plans.isActive,
//       })
//       .from(plans)
//       .where(
//         eq(
//           plans.isActive,
//           true
//         )
//       )
//       .limit(1);

//     if (!plan) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "No active BrandSync pricing plan is configured.",
//         },
//         { status: 404 }
//       );
//     }

//     /* =====================================================
//        7. SERVER-SIDE PRICE

//        IMPORTANT:
//        Never trust the frontend price.

//        The DB is the source of truth.
//     ===================================================== */

//     const rawAmount =
//       plan[billing.planField];

//     const amountInRupees =
//       Number(rawAmount);

//     if (
//       !Number.isFinite(
//         amountInRupees
//       ) ||
//       amountInRupees <= 0
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             `Invalid ${billing.label} price configured in the database.`,
//         },
//         { status: 400 }
//       );
//     }

//     const finalAmountInRupees =
//       Math.round(
//         amountInRupees
//       );

//     /* =====================================================
//        8. RAZORPAY AMOUNT

//        Razorpay requires paise.

//        ₹2,994 -> 299400
//     ===================================================== */

//     const amountInPaise =
//       Math.round(
//         finalAmountInRupees * 100
//       );

//     if (
//       !Number.isSafeInteger(
//         amountInPaise
//       ) ||
//       amountInPaise <= 0
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Invalid payment amount.",
//         },
//         { status: 400 }
//       );
//     }

//     /* =====================================================
//        9. CHECK EXISTING BRANDSYNC SUBSCRIPTION
//     ===================================================== */

//     const [existingSubscription] =
//       await db
//         .select({
//           id: subscriptions.id,
//           userId:
//             subscriptions.userId,
//           planType:
//             subscriptions.planType,
//           billingCycle:
//             subscriptions.billingCycle,
//           gatewaySubscriptionId:
//             subscriptions.gatewaySubscriptionId,
//           status:
//             subscriptions.status,
//         })
//         .from(subscriptions)
//         .where(
//           eq(
//             subscriptions.userId,
//             userId
//           )
//         )
//         .limit(1);

//     /* =====================================================
//        10. NEVER CREATE SECOND ACTIVE SUBSCRIPTION
//     ===================================================== */

//     if (
//       existingSubscription &&
//       String(
//         existingSubscription.status
//       ).toLowerCase() === "active"
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "You already have an active subscription.",
//         },
//         { status: 409 }
//       );
//     }

//     /* =====================================================
//        11. CREATE UNIQUE RAZORPAY PLAN

//        Razorpay plan = recurring billing definition.
//     ===================================================== */

//     const razorpayPlanPayload = {
//       period:
//         billing.period,

//       interval:
//         billing.interval,

//       item: {
//         name:
//           `BrandSync ${billing.label}`,

//         amount:
//           amountInPaise,

//         currency:
//           "INR",

//         description:
//           `BrandSync AI Business Growth Platform - ${billing.label} subscription`,
//       },

//       notes: {
//         brandSyncPlanId:
//           String(plan.id),

//         billingCycle:
//           billingCycle,

//         amountInRupees:
//           String(
//             finalAmountInRupees
//           ),
//       },
//     };

//     console.log(
//       "BRANDSYNC_RAZORPAY_PLAN_REQUEST",
//       {
//         billingCycle,
//         planField:
//           billing.planField,
//         amountInRupees:
//           finalAmountInRupees,
//         amountInPaise,
//         period:
//           billing.period,
//         interval:
//           billing.interval,
//       }
//     );

//     const razorpayPlan =
//       await razorpayRequest({
//         endpoint: "/plans",
//         method: "POST",
//         body:
//           razorpayPlanPayload,
//       });

//     if (
//       !razorpayPlan?.id
//     ) {
//       throw new Error(
//         "Razorpay did not return a valid plan ID."
//       );
//     }

//     razorpayPlanId =
//       String(
//         razorpayPlan.id
//       ).trim();

//     /* =====================================================
//        12. CREATE RAZORPAY SUBSCRIPTION
//     ===================================================== */

//     /*
//       100 billing cycles:

//       Half-Yearly:
//       100 x 6 months

//       Yearly:
//       100 years

//       Two-Year:
//       100 x 2 years

//       Three-Year:
//       100 x 3 years

//       Change total_count later if you want
//       a fixed subscription duration.
//     */


//       const TOTAL_CYCLES = {
//   "Half-Yearly": 20,
//   Yearly: 10,
//   "Two-Year": 5,
//   "Three-Year": 3,
// };

// const totalCount =
//   TOTAL_CYCLES[billingCycle];

// if (!totalCount) {
//   return NextResponse.json(
//     {
//       success: false,
//       error:
//         "Invalid subscription cycle configuration.",
//     },
//     {
//       status: 400,
//     }
//   );
// }

// const subscriptionNotes = {
//   brandSyncUserId: userId,

//   brandSyncBusinessId:
//     String(business.id),

//   brandSyncPlanId:
//     String(plan.id),

//   businessName:
//     String(
//       business.businessName || ""
//     ),

//   ownerName:
//     String(
//       business.ownerName || ""
//     ),

//   billingCycle:
//     billingCycle,

//   amountInRupees:
//     String(
//       finalAmountInRupees
//     ),

//   amountInPaise:
//     String(
//       amountInPaise
//     ),

//   currency:
//     "INR",
// };

// const razorpaySubscriptionPayload = {
//   plan_id:
//     razorpayPlanId,

//   total_count:
//     totalCount,

//   quantity: 1,

//   customer_notify: 1,

//   notes:
//     subscriptionNotes,
// };

//     console.log(
//       "BRANDSYNC_RAZORPAY_SUBSCRIPTION_REQUEST",
//       {
//         plan_id:
//           razorpayPlanId,

//         billingCycle,

//         amountInRupees:
//           finalAmountInRupees,

//         amountInPaise,

//         totalCount,
//       }
//     );

//     const razorpaySubscription =
//       await razorpayRequest({
//         endpoint:
//           "/subscriptions",

//         method: "POST",

//         body:
//           razorpaySubscriptionPayload,
//       });

//     if (
//       !razorpaySubscription?.id
//     ) {
//       throw new Error(
//         "Razorpay did not return a valid subscription ID."
//       );
//     }

//     razorpaySubscriptionId =
//       String(
//         razorpaySubscription.id
//       ).trim();

//     /* =====================================================
//        13. SAVE / UPDATE BRANDSYNC SUBSCRIPTION
//     ===================================================== */

//     const subscriptionData = {
//       userId,

//       planType:
//         String(
//           plan.planName ||
//           "BrandSync"
//         ),

//       billingCycle,

//       paymentGateway:
//         "razorpay",

//       gatewaySubscriptionId:
//         razorpaySubscriptionId,

//       status:
//         "pending",

//       currentPeriodStart:
//         null,

//       currentPeriodEnd:
//         null,

//       cancelAtPeriodEnd:
//         false,

//       gatewayResponse: {
//         razorpayPlanId:
//           razorpayPlanId,

//         razorpaySubscription:
//           razorpaySubscription,

//         amountInRupees:
//           finalAmountInRupees,

//         amountInPaise,

//         currency:
//           "INR",

//         billingCycle,

//         period:
//           billing.period,

//         interval:
//           billing.interval,

//         totalCount,

//         createdFrom:
//           "BrandSync Pricing Page",

//         businessId:
//           business.id,
//       },

//       updatedAt:
//         new Date(),
//     };

//     let savedSubscription;

//     if (existingSubscription) {
//       const updated =
//         await db
//           .update(
//             subscriptions
//           )
//           .set(
//             subscriptionData
//           )
//           .where(
//             eq(
//               subscriptions.userId,
//               userId
//             )
//           )
//           .returning();

//       savedSubscription =
//         updated[0];
//     } else {
//       const inserted =
//         await db
//           .insert(
//             subscriptions
//           )
//           .values({
//             ...subscriptionData,

//             createdAt:
//               new Date(),
//           })
//           .returning();

//       savedSubscription =
//         inserted[0];
//     }

//     if (
//       !savedSubscription
//     ) {
//       throw new Error(
//         "Razorpay subscription was created, but BrandSync could not save it."
//       );
//     }

//     /* =====================================================
//        14. SAVE PAYMENT RECORD

//        IMPORTANT:
//        This stores the ORIGINAL payment amount
//        configured in BrandSync.

//        amount is PAISA in payments table.
//     ===================================================== */

//     const paymentData = {
//       userId,

//       subscriptionId:
//         savedSubscription.id,

//       paymentGateway:
//         "razorpay",

//       gatewayOrderId:
//         null,

//       gatewayPaymentId:
//         null,

//       gatewaySignature:
//         null,

//       gatewayResponse: {
//         razorpayPlanId:
//           razorpayPlanId,

//         razorpaySubscriptionId:
//           razorpaySubscriptionId,

//         billingCycle,

//         period:
//           billing.period,

//         interval:
//           billing.interval,

//         amountInRupees:
//           finalAmountInRupees,

//         amountInPaise,

//         currency:
//           "INR",

//         businessId:
//           business.id,

//         businessName:
//           business.businessName,

//         createdAt:
//           new Date().toISOString(),
//       },

//       amount:
//         amountInPaise,

//       currency:
//         "INR",

//       status:
//         "pending",

//       updatedAt:
//         new Date(),
//     };

//     const [savedPayment] =
//       await db
//         .insert(payments)
//         .values({
//           ...paymentData,

//           createdAt:
//             new Date(),
//         })
//         .returning();

//     if (!savedPayment) {
//       throw new Error(
//         "Subscription was created, but BrandSync could not save the payment record."
//       );
//     }

//     /* =====================================================
//        15. BUSINESS PAYMENT STATUS = PENDING
//     ===================================================== */

//     await db
//       .update(businesses)
//       .set({
//         paymentStatus:
//           "pending",

//         updatedAt:
//           new Date(),
//       })
//       .where(
//         eq(
//           businesses.userId,
//           userId
//         )
//       );

//     /* =====================================================
//        16. FINAL LOG
//     ===================================================== */

//     console.log(
//       "=================================================="
//     );

//     console.log(
//       "BRANDSYNC SUBSCRIPTION CREATED"
//     );

//     console.log({
//       userId,

//       businessId:
//         business.id,

//       businessName:
//         business.businessName,

//       planId:
//         plan.id,

//       planName:
//         plan.planName,

//       billingCycle,

//       amountInRupees:
//         finalAmountInRupees,

//       amountInPaise,

//       currency:
//         "INR",

//       razorpayPlanId,

//       razorpaySubscriptionId,

//       brandSyncSubscriptionId:
//         savedSubscription.id,

//       brandSyncPaymentId:
//         savedPayment.id,
//     });

//     console.log(
//       "=================================================="
//     );

//     /* =====================================================
//        17. RETURN CHECKOUT DATA
//     ===================================================== */

//     const { keyId } =
//       getRazorpayCredentials();

//     return NextResponse.json(
//       {
//         success: true,

//         key:
//           keyId,

//         subscriptionId:
//           razorpaySubscriptionId,

//         razorpayPlanId:
//           razorpayPlanId,

//         brandSyncSubscriptionId:
//           savedSubscription.id,

//         brandSyncPaymentId:
//           savedPayment.id,

//         planId:
//           plan.id,

//         planName:
//           String(
//             plan.planName ||
//             "BrandSync"
//           ),

//         billingCycle,

//         amount:
//           finalAmountInRupees,

//         amountInPaise,

//         currency:
//           "INR",

//         customer: {
//           name:
//             String(
//               business.ownerName ||
//               business.businessName ||
//               ""
//             ),

//           email:
//             String(
//               business.emailAddress ||
//               session.user.email ||
//               ""
//             ),

//           contact:
//             String(
//               business.businessPhone ||
//               ""
//             ),
//         },

//         razorpay: {
//           mode:
//             "subscription",

//           subscriptionId:
//             razorpaySubscriptionId,

//           planId:
//             razorpayPlanId,

//           amount:
//             finalAmountInRupees,

//           amountInPaise,

//           currency:
//             "INR",
//         },
//       },
//       {
//         status: 200,
//         headers: {
//           "Cache-Control":
//             "no-store, no-cache, must-revalidate",
//         },
//       }
//     );
//   } catch (error) {
//     console.error(
//       "=================================================="
//     );

//     console.error(
//       "RAZORPAY_CREATE_SUBSCRIPTION_ERROR"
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
//       "RAZORPAY_PLAN_ID:",
//       razorpayPlanId
//     );

//     console.error(
//       "RAZORPAY_SUBSCRIPTION_ID:",
//       razorpaySubscriptionId
//     );

//     console.error(
//       "STACK:",
//       error?.stack
//     );

//     console.error(
//       "=================================================="
//     );

//     const message =
//       getSafeErrorMessage(
//         error
//       );

//     const status =
//       Number(
//         error?.status
//       );

//     const responseStatus =
//       status >= 400 &&
//       status < 600
//         ? status
//         : 500;

//     return NextResponse.json(
//       {
//         success: false,
//         error: message,

//         razorpay: {
//           planId:
//             razorpayPlanId,
//           subscriptionId:
//             razorpaySubscriptionId,
//         },
//       },
//       {
//         status:
//           responseStatus,
//       }
//     );
//   }
// }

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

/* =========================================================
   RAZORPAY CONFIG
========================================================= */

function getRazorpayCredentials() {
  const keyId =
    process.env.RAZORPAY_KEY_ID;

  const keySecret =
    process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new Error(
      "Razorpay server credentials are missing. Configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET."
    );
  }

  return {
    keyId: String(keyId).trim(),
    keySecret: String(keySecret).trim(),
  };
}

/* =========================================================
   RAZORPAY API REQUEST
========================================================= */

async function razorpayRequest({
  endpoint,
  method = "POST",
  body,
}) {
  const {
    keyId,
    keySecret,
  } =
    getRazorpayCredentials();

  const authorization =
    Buffer.from(
      `${keyId}:${keySecret}`
    ).toString("base64");

  const response =
    await fetch(
      `https://api.razorpay.com/v1${endpoint}`,
      {
        method,

        headers: {
          Authorization:
            `Basic ${authorization}`,

          "Content-Type":
            "application/json",

          Accept:
            "application/json",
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

  let responseData = null;

  try {
    responseData =
      responseText
        ? JSON.parse(
            responseText
          )
        : null;
  } catch {
    responseData = null;
  }

  if (!response.ok) {
    const message =
      responseData?.error
        ?.description ||
      responseData?.error
        ?.reason ||
      responseData?.message ||
      `Razorpay returned HTTP ${response.status}.`;

    const error =
      new Error(message);

    error.status =
      response.status;

    error.razorpayResponse =
      responseData ||
      responseText;

    throw error;
  }

  return responseData;
}

/* =========================================================
   SAFE ERROR MESSAGE
========================================================= */

function getSafeErrorMessage(
  error
) {
  return (
    error?.razorpayResponse
      ?.error?.description ||

    error?.razorpayResponse
      ?.error?.reason ||

    error?.error
      ?.description ||

    error?.message ||

    "Unable to create subscription."
  );
}

/* =========================================================
   BILLING CONFIGURATION

   BrandSync has ONLY:

   Half-Yearly = 6 Months
   Yearly      = 1 Year
   Two-Year    = 2 Years
   Three-Year  = 3 Years
========================================================= */

const BILLING_CONFIG = {
  "Half-Yearly": {
    period: "monthly",
    interval: 6,
    label: "6 Months",
    planField:
      "halfyearlyPrice",
  },

  Yearly: {
    period: "yearly",
    interval: 1,
    label: "1 Year",
    planField:
      "yearlyPrice",
  },

  "Two-Year": {
    period: "yearly",
    interval: 2,
    label: "2 Years",
    planField:
      "biennialPrice",
  },

  "Three-Year": {
    period: "yearly",
    interval: 3,
    label: "3 Years",
    planField:
      "triennialPrice",
  },
};

/* =========================================================
   RAZORPAY TOTAL CYCLES

   We don't use 100 because that can create an
   unnecessarily distant end date.

   Half-Yearly:
   20 × 6 months = 10 years

   Yearly:
   10 × 1 year = 10 years

   Two-Year:
   5 × 2 years = 10 years

   Three-Year:
   3 × 3 years = 9 years
========================================================= */

const TOTAL_CYCLES = {
  "Half-Yearly": 20,
  Yearly: 10,
  "Two-Year": 5,
  "Three-Year": 3,
};

/* =========================================================
   RAZORPAY UNIX TIMESTAMP → DATE
========================================================= */

function razorpayTimestampToDate(
  value
) {
  const timestamp =
    Number(value);

  if (
    !Number.isFinite(
      timestamp
    ) ||
    timestamp <= 0
  ) {
    return null;
  }

  const date =
    new Date(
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
   CALCULATE ONE BILLING PERIOD

   Used only as a fallback when Razorpay doesn't
   provide start_at / end_at.
========================================================= */

function addBillingPeriod(
  startDate,
  billing
) {
  if (
    !startDate ||
    !(startDate instanceof Date) ||
    Number.isNaN(
      startDate.getTime()
    )
  ) {
    return null;
  }

  const result =
    new Date(startDate);

  const originalDay =
    result.getDate();

  result.setDate(1);

  if (
    billing.period ===
    "monthly"
  ) {
    result.setMonth(
      result.getMonth() +
        billing.interval
    );
  } else if (
    billing.period ===
    "yearly"
  ) {
    result.setFullYear(
      result.getFullYear() +
        billing.interval
    );
  } else {
    return null;
  }

  const lastDay =
    new Date(
      result.getFullYear(),
      result.getMonth() + 1,
      0
    ).getDate();

  result.setDate(
    Math.min(
      originalDay,
      lastDay
    )
  );

  return result;
}

/* =========================================================
   POST
   /api/payment/create-subscription
========================================================= */

export async function POST(
  request
) {
  let razorpayPlanId = null;
  let razorpaySubscriptionId =
    null;

  try {
    /* =====================================================
       1. AUTHENTICATION
    ===================================================== */

    const session =
      await auth();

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
       2. REQUEST BODY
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

    const billingCycle =
      String(
        body?.billingCycle ||
          ""
      ).trim();

    /* =====================================================
       3. VALIDATE BILLING CYCLE
    ===================================================== */

    const billing =
      BILLING_CONFIG[
        billingCycle
      ];

    if (!billing) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid billing cycle. Choose Half-Yearly, Yearly, Two-Year or Three-Year.",
        },
        {
          status: 400,
        }
      );
    }

    const totalCount =
      TOTAL_CYCLES[
        billingCycle
      ];

    if (!totalCount) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid subscription cycle configuration.",
        },
        {
          status: 500,
        }
      );
    }

    /* =====================================================
       4. GET BUSINESS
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

          businessPhone:
            businesses.businessPhone,

          emailAddress:
            businesses.emailAddress,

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
            "Business profile not found. Please complete onboarding first.",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       5. GET EXISTING BRANDSYNC SUBSCRIPTION

       IMPORTANT:

       We only READ here.

       We do NOT create/update a DB subscription
       until payment has actually succeeded.
    ===================================================== */

    const [
      existingSubscription,
    ] =
      await db
        .select({
          id:
            subscriptions.id,

          status:
            subscriptions.status,

          currentPeriodEnd:
            subscriptions.currentPeriodEnd,

          cancelAtPeriodEnd:
            subscriptions.cancelAtPeriodEnd,

          gatewaySubscriptionId:
            subscriptions.gatewaySubscriptionId,
        })
        .from(subscriptions)
        .where(
          eq(
            subscriptions.userId,
            userId
          )
        )
        .limit(1);

    /* =====================================================
       6. BLOCK ACTIVE SUBSCRIPTION

       A customer who already has an active subscription
       must not create another subscription.

       Even when cancelAtPeriodEnd = true, service is
       still active until currentPeriodEnd, so they
       should not create another subscription during
       that period.
    ===================================================== */

    if (
      existingSubscription &&
      String(
        existingSubscription.status
      ).toLowerCase() ===
        "active"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            existingSubscription
              .cancelAtPeriodEnd
              ? "Your subscription is scheduled for cancellation at the end of the current billing period."
              : "You already have an active subscription.",
        },
        {
          status: 409,
        }
      );
    }

    /* =====================================================
       7. GET ACTIVE PLAN FROM DB
    ===================================================== */

    const [plan] =
      await db
        .select({
          id:
            plans.id,

          planName:
            plans.planName,

          halfyearlyPrice:
            plans.halfyearlyPrice,

          yearlyPrice:
            plans.yearlyPrice,

          biennialPrice:
            plans.biennialPrice,

          triennialPrice:
            plans.triennialPrice,

          isActive:
            plans.isActive,
        })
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
            "No active BrandSync pricing plan is configured.",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       8. GET PRICE FROM DATABASE

       FRONTEND PRICE IS NEVER TRUSTED.
    ===================================================== */

    const rawAmount =
      plan[
        billing.planField
      ];

    const amountInRupees =
      Number(rawAmount);

    if (
      !Number.isFinite(
        amountInRupees
      ) ||
      amountInRupees <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            `Invalid ${billing.label} price configured in the database.`,
        },
        {
          status: 400,
        }
      );
    }

    const finalAmountInRupees =
      Math.round(
        amountInRupees
      );

    /* =====================================================
       9. CONVERT INR TO PAISE
    ===================================================== */

    const amountInPaise =
      Math.round(
        finalAmountInRupees *
          100
      );

    if (
      !Number.isSafeInteger(
        amountInPaise
      ) ||
      amountInPaise <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid payment amount.",
        },
        {
          status: 400,
        }
      );
    }

    /* =====================================================
       10. CREATE RAZORPAY PLAN

       IMPORTANT:

       This is a Razorpay object only.

       Nothing is stored in BrandSync DB yet.
    ===================================================== */

    const razorpayPlanPayload =
      {
        period:
          billing.period,

        interval:
          billing.interval,

        item: {
          name:
            `BrandSync ${billing.label}`,

          amount:
            amountInPaise,

          currency:
            "INR",

          description:
            `BrandSync AI Business Growth Platform - ${billing.label} recurring subscription`,
        },

        notes: {
          brandSyncPlanId:
            String(
              plan.id
            ),

          billingCycle:
            billingCycle,

          amountInRupees:
            String(
              finalAmountInRupees
            ),

          amountInPaise:
            String(
              amountInPaise
            ),
        },
      };

    console.log(
      "=================================================="
    );

    console.log(
      "BRANDSYNC_RAZORPAY_PLAN_REQUEST"
    );

    console.log({
      billingCycle,

      planId:
        plan.id,

      planField:
        billing.planField,

      amountInRupees:
        finalAmountInRupees,

      amountInPaise,

      period:
        billing.period,

      interval:
        billing.interval,
    });

    console.log(
      "=================================================="
    );

    const razorpayPlan =
      await razorpayRequest({
        endpoint:
          "/plans",

        method:
          "POST",

        body:
          razorpayPlanPayload,
      });

    if (
      !razorpayPlan?.id
    ) {
      throw new Error(
        "Razorpay did not return a valid plan ID."
      );
    }

    razorpayPlanId =
      String(
        razorpayPlan.id
      ).trim();

    /* =====================================================
       11. CREATE RAZORPAY SUBSCRIPTION
    ===================================================== */

    const subscriptionNotes =
      {
        brandSyncUserId:
          userId,

        brandSyncBusinessId:
          String(
            business.id
          ),

        brandSyncPlanId:
          String(
            plan.id
          ),

        businessName:
          String(
            business.businessName ||
              ""
          ),

        ownerName:
          String(
            business.ownerName ||
              ""
          ),

        billingCycle,

        amountInRupees:
          String(
            finalAmountInRupees
          ),

        amountInPaise:
          String(
            amountInPaise
          ),

        currency:
          "INR",

        autoPay:
          "enabled",
      };

    const razorpaySubscriptionPayload =
      {
        plan_id:
          razorpayPlanId,

        total_count:
          totalCount,

        quantity:
          1,

        customer_notify:
          1,

        notes:
          subscriptionNotes,
      };

    console.log(
      "BRANDSYNC_RAZORPAY_SUBSCRIPTION_REQUEST",
      {
        plan_id:
          razorpayPlanId,

        billingCycle,

        amountInRupees:
          finalAmountInRupees,

        amountInPaise,

        totalCount,
      }
    );

    const razorpaySubscription =
      await razorpayRequest({
        endpoint:
          "/subscriptions",

        method:
          "POST",

        body:
          razorpaySubscriptionPayload,
      });

    if (
      !razorpaySubscription?.id
    ) {
      throw new Error(
        "Razorpay did not return a valid subscription ID."
      );
    }

    razorpaySubscriptionId =
      String(
        razorpaySubscription.id
      ).trim();

    /* =====================================================
       12. PERIOD INFORMATION

       Prefer Razorpay's timestamps.

       These values are returned to the client so the
       verification endpoint can use the actual Razorpay
       subscription data after successful payment.

       NOTE:
       We are NOT writing them to BrandSync yet.
    ===================================================== */

    const razorpayStartDate =
      razorpayTimestampToDate(
        razorpaySubscription
          ?.start_at
      );

    const razorpayEndDate =
      razorpayTimestampToDate(
        razorpaySubscription
          ?.end_at
      );

    const estimatedPeriodStart =
      razorpayStartDate ||
      new Date();

    const estimatedPeriodEnd =
      razorpayEndDate ||
      addBillingPeriod(
        estimatedPeriodStart,
        billing
      );

    /* =====================================================
       13. LOG CREATED RAZORPAY SUBSCRIPTION

       IMPORTANT:

       No BrandSync subscription row.
       No BrandSync payment row.
    ===================================================== */

    console.log(
      "=================================================="
    );

    console.log(
      "BRANDSYNC RAZORPAY SUBSCRIPTION CREATED"
    );

    console.log({
      userId,

      businessId:
        business.id,

      businessName:
        business.businessName,

      planId:
        plan.id,

      planName:
        plan.planName,

      billingCycle,

      amountInRupees:
        finalAmountInRupees,

      amountInPaise,

      currency:
        "INR",

      razorpayPlanId,

      razorpaySubscriptionId,

      totalCount,

      currentPeriodStart:
        estimatedPeriodStart
          ? estimatedPeriodStart.toISOString()
          : null,

      currentPeriodEnd:
        estimatedPeriodEnd
          ? estimatedPeriodEnd.toISOString()
          : null,

      autoPay:
        true,

      brandSyncDatabaseWrite:
        false,
    });

    console.log(
      "=================================================="
    );

    /* =====================================================
       14. RETURN CHECKOUT DATA

       IMPORTANT:

       We return only Razorpay information.

       BrandSync subscription/payment records will be
       created by /api/payment/verify ONLY after success.
    ===================================================== */

    const {
      keyId,
    } =
      getRazorpayCredentials();

    return NextResponse.json(
      {
        success: true,

        key:
          keyId,

        subscriptionId:
          razorpaySubscriptionId,

        razorpayPlanId:
          razorpayPlanId,

        planId:
          plan.id,

        planName:
          String(
            plan.planName ||
              "BrandSync"
          ),

        billingCycle,

        amount:
          finalAmountInRupees,

        amountInPaise,

        currency:
          "INR",

        autoPay:
          true,

        totalCount,

        currentPeriodStart:
          estimatedPeriodStart
            ? estimatedPeriodStart.toISOString()
            : null,

        currentPeriodEnd:
          estimatedPeriodEnd
            ? estimatedPeriodEnd.toISOString()
            : null,

        cancelPolicy:
          "Cancellation takes effect at the end of the current billing period. Service continues until the current period ends.",

        customer: {
          name:
            String(
              business.ownerName ||
                business.businessName ||
                ""
            ),

          email:
            String(
              business.emailAddress ||
                session.user.email ||
                ""
            ),

          contact:
            String(
              business.businessPhone ||
                ""
            ),
        },

        razorpay: {
          mode:
            "subscription",

          subscriptionId:
            razorpaySubscriptionId,

          planId:
            razorpayPlanId,

          amount:
            finalAmountInRupees,

          amountInPaise,

          currency:
            "INR",

          autoPay:
            true,
        },
      },
      {
        status:
          200,

        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error(
      "=================================================="
    );

    console.error(
      "RAZORPAY_CREATE_SUBSCRIPTION_ERROR"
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
      "RAZORPAY_PLAN_ID:",
      razorpayPlanId
    );

    console.error(
      "RAZORPAY_SUBSCRIPTION_ID:",
      razorpaySubscriptionId
    );

    console.error(
      "STACK:",
      error?.stack
    );

    console.error(
      "=================================================="
    );

    const message =
      getSafeErrorMessage(
        error
      );

    const status =
      Number(
        error?.status
      );

    const responseStatus =
      status >= 400 &&
      status < 600
        ? status
        : 500;

    return NextResponse.json(
      {
        success: false,

        error:
          message,

        razorpay: {
          planId:
            razorpayPlanId,

          subscriptionId:
            razorpaySubscriptionId,
        },
      },
      {
        status:
          responseStatus,
      }
    );
  }
}