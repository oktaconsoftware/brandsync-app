
// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   marketers,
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
//   const keyId =
//     process.env.RAZORPAY_KEY_ID;

//   const keySecret =
//     process.env.RAZORPAY_KEY_SECRET;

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
//   const {
//     keyId,
//     keySecret,
//   } =
//     getRazorpayCredentials();

//   const authorization =
//     Buffer.from(
//       `${keyId}:${keySecret}`
//     ).toString("base64");

//   const response =
//     await fetch(
//       `https://api.razorpay.com/v1${endpoint}`,
//       {
//         method,

//         headers: {
//           Authorization:
//             `Basic ${authorization}`,

//           "Content-Type":
//             "application/json",

//           Accept:
//             "application/json",
//         },

//         body:
//           body !== undefined
//             ? JSON.stringify(body)
//             : undefined,

//         cache: "no-store",
//       }
//     );

//   const responseText =
//     await response.text();

//   let responseData = null;

//   try {
//     responseData =
//       responseText
//         ? JSON.parse(
//             responseText
//           )
//         : null;
//   } catch {
//     responseData = null;
//   }

//   if (!response.ok) {
//     const message =
//       responseData?.error
//         ?.description ||
//       responseData?.error
//         ?.reason ||
//       responseData?.message ||
//       `Razorpay returned HTTP ${response.status}.`;

//     const error =
//       new Error(message);

//     error.status =
//       response.status;

//     error.razorpayResponse =
//       responseData ||
//       responseText;

//     throw error;
//   }

//   return responseData;
// }

// /* =========================================================
//    SAFE ERROR MESSAGE
// ========================================================= */

// function getSafeErrorMessage(
//   error
// ) {
//   return (
//     error?.razorpayResponse
//       ?.error?.description ||

//     error?.razorpayResponse
//       ?.error?.reason ||

//     error?.error
//       ?.description ||

//     error?.message ||

//     "Unable to create subscription."
//   );
// }

// /* =========================================================
//    BILLING CONFIGURATION

//    BrandSync has ONLY:

//    Half-Yearly = 6 Months
//    Yearly      = 1 Year
//    Two-Year    = 2 Years
//    Three-Year  = 3 Years
// ========================================================= */

// const BILLING_CONFIG = {
//   "Half-Yearly": {
//     period: "monthly",
//     interval: 6,
//     label: "6 Months",
//     planField:
//       "halfyearlyPrice",
//   },

//   Yearly: {
//     period: "yearly",
//     interval: 1,
//     label: "1 Year",
//     planField:
//       "yearlyPrice",
//   },

//   "Two-Year": {
//     period: "yearly",
//     interval: 2,
//     label: "2 Years",
//     planField:
//       "biennialPrice",
//   },

//   "Three-Year": {
//     period: "yearly",
//     interval: 3,
//     label: "3 Years",
//     planField:
//       "triennialPrice",
//   },
// };

// /* =========================================================
//    RAZORPAY TOTAL CYCLES

//    We don't use 100 because that can create an
//    unnecessarily distant end date.

//    Half-Yearly:
//    20 × 6 months = 10 years

//    Yearly:
//    10 × 1 year = 10 years

//    Two-Year:
//    5 × 2 years = 10 years

//    Three-Year:
//    3 × 3 years = 9 years
// ========================================================= */

// const TOTAL_CYCLES = {
//   "Half-Yearly": 20,
//   Yearly: 10,
//   "Two-Year": 5,
//   "Three-Year": 3,
// };

// /* =========================================================
//    RAZORPAY UNIX TIMESTAMP → DATE
// ========================================================= */

// function razorpayTimestampToDate(
//   value
// ) {
//   const timestamp =
//     Number(value);

//   if (
//     !Number.isFinite(
//       timestamp
//     ) ||
//     timestamp <= 0
//   ) {
//     return null;
//   }

//   const date =
//     new Date(
//       timestamp * 1000
//     );

//   if (
//     Number.isNaN(
//       date.getTime()
//     )
//   ) {
//     return null;
//   }

//   return date;
// }

// /* =========================================================
//    CALCULATE ONE BILLING PERIOD

//    Used only as a fallback when Razorpay doesn't
//    provide start_at / end_at.
// ========================================================= */

// function addBillingPeriod(
//   startDate,
//   billing
// ) {
//   if (
//     !startDate ||
//     !(startDate instanceof Date) ||
//     Number.isNaN(
//       startDate.getTime()
//     )
//   ) {
//     return null;
//   }

//   const result =
//     new Date(startDate);

//   const originalDay =
//     result.getDate();

//   result.setDate(1);

//   if (
//     billing.period ===
//     "monthly"
//   ) {
//     result.setMonth(
//       result.getMonth() +
//         billing.interval
//     );
//   } else if (
//     billing.period ===
//     "yearly"
//   ) {
//     result.setFullYear(
//       result.getFullYear() +
//         billing.interval
//     );
//   } else {
//     return null;
//   }

//   const lastDay =
//     new Date(
//       result.getFullYear(),
//       result.getMonth() + 1,
//       0
//     ).getDate();

//   result.setDate(
//     Math.min(
//       originalDay,
//       lastDay
//     )
//   );

//   return result;
// }

// /* =========================================================
//    POST
//    /api/payment/create-subscription
// ========================================================= */

// export async function POST(
//   request
// ) {
//   let razorpayPlanId = null;
//   let razorpaySubscriptionId =
//     null;

//   try {
//     /* =====================================================
//        1. AUTHENTICATION
//     ===================================================== */

//     const session =
//       await auth();

//     if (!session?.user?.id) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Unauthorized. Please log in again.",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     const userId =
//       String(
//         session.user.id
//       ).trim();

//     if (!userId) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Invalid user session.",
//         },
//         {
//           status: 401,
//         }
//       );
//     }

//     /* =====================================================
//        2. REQUEST BODY
//     ===================================================== */

//     let body;

//     try {
//       body =
//         await request.json();
//     } catch {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Invalid request body.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     const billingCycle =
//       String(
//         body?.billingCycle ||
//           ""
//       ).trim();

//     /* =====================================================
//        3. VALIDATE BILLING CYCLE
//     ===================================================== */

//     const billing =
//       BILLING_CONFIG[
//         billingCycle
//       ];

//     if (!billing) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Invalid billing cycle. Choose Half-Yearly, Yearly, Two-Year or Three-Year.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     const totalCount =
//       TOTAL_CYCLES[
//         billingCycle
//       ];

//     if (!totalCount) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Invalid subscription cycle configuration.",
//         },
//         {
//           status: 500,
//         }
//       );
//     }

//     /* =====================================================
//        4. GET BUSINESS
//     ===================================================== */

//     // const [business] =
//     //   await db
//     //     .select({
//     //       id:
//     //         businesses.id,

//     //       businessName:
//     //         businesses.businessName,

//     //       ownerName:
//     //         businesses.ownerName,

//     //       businessPhone:
//     //         businesses.businessPhone,

//     //       emailAddress:
//     //         businesses.emailAddress,

//     //       paymentStatus:
//     //         businesses.paymentStatus,
//     //     })
//     //     .from(businesses)
//     //     .where(
//     //       eq(
//     //         businesses.userId,
//     //         userId
//     //       )
//     //     )
//     //     .limit(1);

//     const [business] =
//   await db
//     .select({
//       id:
//         businesses.id,

//       businessName:
//         businesses.businessName,

//       ownerName:
//         businesses.ownerName,

//       businessPhone:
//         businesses.businessPhone,

//       emailAddress:
//         businesses.emailAddress,

//       paymentStatus:
//         businesses.paymentStatus,

//       marketingId:
//         businesses.marketingId,

//       marketingCode:
//         businesses.marketingCode,
//     })
//     .from(businesses)
//     .where(
//       eq(
//         businesses.userId,
//         userId
//       )
//     )
//     .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Business profile not found. Please complete onboarding first.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     /* =====================================================
//    REFERRAL / MARKETER
// ===================================================== */

// let marketer = null;

// if (business.marketingId) {
//   const [directMarketer] =
//     await db
//       .select({
//         id: marketers.id,
//         name: marketers.name,
//         role: marketers.role,
//         parentId: marketers.parentId,
//         maxDiscountPercentage:
//           marketers.maxDiscountPercentage,
//       })
//       .from(marketers)
//       .where(
//         eq(
//           marketers.id,
//           business.marketingId
//         )
//       )
//       .limit(1);

//   marketer = directMarketer || null;
// }

//     /* =====================================================
//        5. GET EXISTING BRANDSYNC SUBSCRIPTION

//        IMPORTANT:

//        We only READ here.

//        We do NOT create/update a DB subscription
//        until payment has actually succeeded.
//     ===================================================== */

//     const [
//       existingSubscription,
//     ] =
//       await db
//         .select({
//           id:
//             subscriptions.id,

//           status:
//             subscriptions.status,

//           currentPeriodEnd:
//             subscriptions.currentPeriodEnd,

//           cancelAtPeriodEnd:
//             subscriptions.cancelAtPeriodEnd,

//           gatewaySubscriptionId:
//             subscriptions.gatewaySubscriptionId,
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
//        6. BLOCK ACTIVE SUBSCRIPTION

//        A customer who already has an active subscription
//        must not create another subscription.

//        Even when cancelAtPeriodEnd = true, service is
//        still active until currentPeriodEnd, so they
//        should not create another subscription during
//        that period.
//     ===================================================== */

//     if (
//       existingSubscription &&
//       String(
//         existingSubscription.status
//       ).toLowerCase() ===
//         "active"
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             existingSubscription
//               .cancelAtPeriodEnd
//               ? "Your subscription is scheduled for cancellation at the end of the current billing period."
//               : "You already have an active subscription.",
//         },
//         {
//           status: 409,
//         }
//       );
//     }

//     /* =====================================================
//        7. GET ACTIVE PLAN FROM DB
//     ===================================================== */

//     const [plan] =
//       await db
//         .select({
//           id:
//             plans.id,

//           planName:
//             plans.planName,

//           halfyearlyPrice:
//             plans.halfyearlyPrice,

//           yearlyPrice:
//             plans.yearlyPrice,

//           biennialPrice:
//             plans.biennialPrice,

//           triennialPrice:
//             plans.triennialPrice,

//           isActive:
//             plans.isActive,
//         })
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
//             "No active BrandSync pricing plan is configured.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     //new add
//     /* =====================================================
//    RESOLVE TOP-LEVEL MARKETING DIRECTOR
// ===================================================== */

// let marketingDirector =
//   null;

// let currentMarketer =
//   marketer;

// const visitedMarketers =
//   new Set();

// while (
//   currentMarketer &&
//   !visitedMarketers.has(
//     currentMarketer.id
//   )
// ) {
//   visitedMarketers.add(
//     currentMarketer.id
//   );

//   if (
//     currentMarketer.role ===
//     "mdirector"
//   ) {
//     marketingDirector =
//       currentMarketer;
//     break;
//   }

//   if (
//     !currentMarketer.parentId
//   ) {
//     break;
//   }

//   const [parent] =
//     await db
//       .select({
//         id: marketers.id,
//         name: marketers.name,
//         role: marketers.role,
//         parentId:
//           marketers.parentId,
//         maxDiscountPercentage:
//           marketers.maxDiscountPercentage,
//       })
//       .from(marketers)
//       .where(
//         eq(
//           marketers.id,
//           currentMarketer.parentId
//         )
//       )
//       .limit(1);

//   currentMarketer =
//     parent || null;
// }

//     // /* =====================================================
//     //    8. GET PRICE FROM DATABASE

//     //    FRONTEND PRICE IS NEVER TRUSTED.
//     // ===================================================== */

//     // const rawAmount =
//     //   plan[
//     //     billing.planField
//     //   ];

//     // const amountInRupees =
//     //   Number(rawAmount);

//     // if (
//     //   !Number.isFinite(
//     //     amountInRupees
//     //   ) ||
//     //   amountInRupees <= 0
//     // ) {
//     //   return NextResponse.json(
//     //     {
//     //       success: false,
//     //       error:
//     //         `Invalid ${billing.label} price configured in the database.`,
//     //     },
//     //     {
//     //       status: 400,
//     //     }
//     //   );
//     // }

//     // const finalAmountInRupees =
//     //   Math.round(
//     //     amountInRupees
//     //   );

//     /* =====================================================
//    8. GET ORIGINAL PRICE FROM DATABASE
// ===================================================== */

// const rawAmount =
//   plan[billing.planField];

// const originalAmountInRupees =
//   Number(rawAmount);

// if (
//   !Number.isFinite(
//     originalAmountInRupees
//   ) ||
//   originalAmountInRupees <= 0
// ) {
//   return NextResponse.json(
//     {
//       success: false,
//       error:
//         `Invalid ${billing.label} price configured in the database.`,
//     },
//     {
//       status: 400,
//     }
//   );
// }

// /* =====================================================
//    9. REFERRAL DISCOUNT
// ===================================================== */

// const maxDiscountPercentage =
//   marketingDirector
//     ? Number(
//         marketingDirector.maxDiscountPercentage
//       )
//     : 0;

// const safeDiscountPercentage =
//   Number.isFinite(
//     maxDiscountPercentage
//   ) &&
//   maxDiscountPercentage > 0
//     ? Math.min(
//         maxDiscountPercentage,
//         100
//       )
//     : 0;

// const discountAmountInRupees =
//   Math.round(
//     (
//       originalAmountInRupees *
//       safeDiscountPercentage
//     ) /
//       100
//   );

// const finalAmountInRupees =
//   Math.max(
//     0,
//     Math.round(
//       originalAmountInRupees -
//         discountAmountInRupees
//     )
//   );

// if (
//   finalAmountInRupees <= 0
// ) {
//   return NextResponse.json(
//     {
//       success: false,
//       error:
//         "Invalid final subscription amount.",
//     },
//     {
//       status: 400,
//     }
//   );
// }

//     /* =====================================================
//        9. CONVERT INR TO PAISE
//     ===================================================== */

//     const amountInPaise =
//       Math.round(
//         finalAmountInRupees *
//           100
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
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =====================================================
//        10. CREATE RAZORPAY PLAN

//        IMPORTANT:

//        This is a Razorpay object only.

//        Nothing is stored in BrandSync DB yet.
//     ===================================================== */

//     const razorpayPlanPayload =
//       {
//         period:
//           billing.period,

//         interval:
//           billing.interval,

//         item: {
//           name:
//             `BrandSync ${billing.label}`,

//           amount:
//             amountInPaise,

//           currency:
//             "INR",

//           description:
//             `BrandSync AI Business Growth Platform - ${billing.label} recurring subscription`,
//         },

//         notes: {
//           brandSyncPlanId:
//             String(
//               plan.id
//             ),

//           billingCycle:
//             billingCycle,

//           amountInRupees:
//             String(
//               finalAmountInRupees
//             ),

//           amountInPaise:
//             String(
//               amountInPaise
//             ),
//         },
//       };

//     console.log(
//       "=================================================="
//     );

//     console.log(
//       "BRANDSYNC_RAZORPAY_PLAN_REQUEST"
//     );

//     console.log({
//       billingCycle,

//       planId:
//         plan.id,

//       planField:
//         billing.planField,

//       amountInRupees:
//         finalAmountInRupees,

//       amountInPaise,

//       period:
//         billing.period,

//       interval:
//         billing.interval,
//     });

//     console.log(
//       "=================================================="
//     );

//     const razorpayPlan =
//       await razorpayRequest({
//         endpoint:
//           "/plans",

//         method:
//           "POST",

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
//        11. CREATE RAZORPAY SUBSCRIPTION
//     ===================================================== */

//     const subscriptionNotes =
//       {
//         brandSyncUserId:
//           userId,

//         brandSyncBusinessId:
//           String(
//             business.id
//           ),

//         brandSyncPlanId:
//           String(
//             plan.id
//           ),

//         businessName:
//           String(
//             business.businessName ||
//               ""
//           ),

//         ownerName:
//           String(
//             business.ownerName ||
//               ""
//           ),

//         billingCycle,

//         amountInRupees:
//           String(
//             finalAmountInRupees
//           ),

//         amountInPaise:
//           String(
//             amountInPaise
//           ),

//         currency:
//           "INR",

//         autoPay:
//           "enabled",
//       };

//     const razorpaySubscriptionPayload =
//       {
//         plan_id:
//           razorpayPlanId,

//         total_count:
//           totalCount,

//         quantity:
//           1,

//         customer_notify:
//           1,

//         notes:
//           subscriptionNotes,
//       };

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

//         method:
//           "POST",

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
//        12. PERIOD INFORMATION

//        Prefer Razorpay's timestamps.

//        These values are returned to the client so the
//        verification endpoint can use the actual Razorpay
//        subscription data after successful payment.

//        NOTE:
//        We are NOT writing them to BrandSync yet.
//     ===================================================== */

//     const razorpayStartDate =
//       razorpayTimestampToDate(
//         razorpaySubscription
//           ?.start_at
//       );

//     const razorpayEndDate =
//       razorpayTimestampToDate(
//         razorpaySubscription
//           ?.end_at
//       );

//     const estimatedPeriodStart =
//       razorpayStartDate ||
//       new Date();

//     const estimatedPeriodEnd =
//       razorpayEndDate ||
//       addBillingPeriod(
//         estimatedPeriodStart,
//         billing
//       );

//     /* =====================================================
//        13. LOG CREATED RAZORPAY SUBSCRIPTION

//        IMPORTANT:

//        No BrandSync subscription row.
//        No BrandSync payment row.
//     ===================================================== */

//     console.log(
//       "=================================================="
//     );

//     console.log(
//       "BRANDSYNC RAZORPAY SUBSCRIPTION CREATED"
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

//       totalCount,

//       currentPeriodStart:
//         estimatedPeriodStart
//           ? estimatedPeriodStart.toISOString()
//           : null,

//       currentPeriodEnd:
//         estimatedPeriodEnd
//           ? estimatedPeriodEnd.toISOString()
//           : null,

//       autoPay:
//         true,

//       brandSyncDatabaseWrite:
//         false,
//     });

//     console.log(
//       "=================================================="
//     );

//     /* =====================================================
//        14. RETURN CHECKOUT DATA

//        IMPORTANT:

//        We return only Razorpay information.

//        BrandSync subscription/payment records will be
//        created by /api/payment/verify ONLY after success.
//     ===================================================== */

//     const {
//       keyId,
//     } =
//       getRazorpayCredentials();


//     return NextResponse.json(
//   {
//     success: true,

//     key: keyId,

//     subscriptionId:
//       razorpaySubscriptionId,

//     razorpayPlanId:
//       razorpayPlanId,

//     planId:
//       plan.id,

//     planName:
//       String(
//         plan.planName ||
//           "BrandSync"
//       ),

//     billingCycle,

//     /*
//      * Pricing breakdown
//      */
//     originalAmount:
//       originalAmountInRupees,

//     discountPercentage:
//       safeDiscountPercentage,

//     discountAmount:
//       discountAmountInRupees,

//     amount:
//       finalAmountInRupees,

//     amountInPaise,

//     currency:
//       "INR",

//     marketer: marketer
//       ? {
//           id: marketer.id,
//           name: marketer.name,
//           role: marketer.role,
//         }
//       : null,

//     marketingDirector:
//       marketingDirector
//         ? {
//             id:
//               marketingDirector.id,
//             name:
//               marketingDirector.name,
//           }
//         : null,

//     autoPay: true,

//     totalCount,

//     currentPeriodStart:
//       estimatedPeriodStart
//         ? estimatedPeriodStart.toISOString()
//         : null,

//     currentPeriodEnd:
//       estimatedPeriodEnd
//         ? estimatedPeriodEnd.toISOString()
//         : null,

//     customer: {
//       name:
//         String(
//           business.ownerName ||
//             business.businessName ||
//             ""
//         ),

//       email:
//         String(
//           business.emailAddress ||
//             session.user.email ||
//             ""
//         ),

//       contact:
//         String(
//           business.businessPhone ||
//             ""
//         ),
//     },
//   },
//   {
//     status: 200,

//     headers: {
//       "Cache-Control":
//         "no-store, no-cache, must-revalidate",
//     },
//   }
// );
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

//         error:
//           message,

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
  marketers,
  plans,
  subscriptions,
  coupons,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   RAZORPAY CONFIG
========================================================= */

function getRazorpayCredentials() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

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
  const { keyId, keySecret } =
    getRazorpayCredentials();

  const authorization = Buffer.from(
    `${keyId}:${keySecret}`
  ).toString("base64");

  const response = await fetch(
    `https://api.razorpay.com/v1${endpoint}`,
    {
      method,

      headers: {
        Authorization: `Basic ${authorization}`,
        "Content-Type": "application/json",
        Accept: "application/json",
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
    responseData = responseText
      ? JSON.parse(responseText)
      : null;
  } catch {
    responseData = null;
  }

  if (!response.ok) {
    const message =
      responseData?.error?.description ||
      responseData?.error?.reason ||
      responseData?.message ||
      `Razorpay returned HTTP ${response.status}.`;

    const error = new Error(message);

    error.status = response.status;
    error.razorpayResponse =
      responseData || responseText;

    throw error;
  }

  return responseData;
}

/* =========================================================
   SAFE ERROR MESSAGE
========================================================= */

function getSafeErrorMessage(error) {
  return (
    error?.razorpayResponse?.error?.description ||
    error?.razorpayResponse?.error?.reason ||
    error?.error?.description ||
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
    planField: "halfyearlyPrice",
  },

  Yearly: {
    period: "yearly",
    interval: 1,
    label: "1 Year",
    planField: "yearlyPrice",
  },

  "Two-Year": {
    period: "yearly",
    interval: 2,
    label: "2 Years",
    planField: "biennialPrice",
  },

  "Three-Year": {
    period: "yearly",
    interval: 3,
    label: "3 Years",
    planField: "triennialPrice",
  },
};

/* =========================================================
   RAZORPAY TOTAL CYCLES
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

function razorpayTimestampToDate(value) {
  const timestamp = Number(value);

  if (
    !Number.isFinite(timestamp) ||
    timestamp <= 0
  ) {
    return null;
  }

  const date = new Date(timestamp * 1000);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}

/* =========================================================
   CALCULATE ONE BILLING PERIOD
========================================================= */

function addBillingPeriod(startDate, billing) {
  if (
    !startDate ||
    !(startDate instanceof Date) ||
    Number.isNaN(startDate.getTime())
  ) {
    return null;
  }

  const result = new Date(startDate);

  const originalDay = result.getDate();

  result.setDate(1);

  if (billing.period === "monthly") {
    result.setMonth(
      result.getMonth() + billing.interval
    );
  } else if (billing.period === "yearly") {
    result.setFullYear(
      result.getFullYear() + billing.interval
    );
  } else {
    return null;
  }

  const lastDay = new Date(
    result.getFullYear(),
    result.getMonth() + 1,
    0
  ).getDate();

  result.setDate(
    Math.min(originalDay, lastDay)
  );

  return result;
}

/* =========================================================
   POST
   /api/payment/create-subscription
========================================================= */

export async function POST(request) {
  let razorpayPlanId = null;
  let razorpaySubscriptionId = null;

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

    const userId = String(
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

    const billingCycle = String(
      body?.billingCycle || ""
    ).trim();

    const requestedCouponCode =
      typeof body?.couponCode === "string"
        ? body.couponCode
            .trim()
            .toUpperCase()
        : "";

    /* =====================================================
       3. VALIDATE BILLING CYCLE
    ===================================================== */

    const billing =
      BILLING_CONFIG[billingCycle];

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
      TOTAL_CYCLES[billingCycle];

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

    const [business] = await db
      .select({
        id: businesses.id,
        businessName:
          businesses.businessName,
        ownerName: businesses.ownerName,
        businessPhone:
          businesses.businessPhone,
        emailAddress:
          businesses.emailAddress,
        paymentStatus:
          businesses.paymentStatus,
        marketingId:
          businesses.marketingId,
        marketingCode:
          businesses.marketingCode,
        couponId:
          businesses.couponId,
        couponCode:
          businesses.couponCode,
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

    const couponCode =
  requestedCouponCode ||
  (
    typeof business?.couponCode === "string"
      ? business.couponCode
          .trim()
          .toUpperCase()
      : ""
  );

    /* =====================================================
       5. REFERRAL / MARKETER
    ===================================================== */

    let marketer = null;

    if (business.marketingId) {
      const [directMarketer] =
        await db
          .select({
            id: marketers.id,
            name: marketers.name,
            role: marketers.role,
            parentId:
              marketers.parentId,
            maxDiscountPercentage:
              marketers.maxDiscountPercentage,
          })
          .from(marketers)
          .where(
            eq(
              marketers.id,
              business.marketingId
            )
          )
          .limit(1);

      marketer =
        directMarketer || null;
    }

    /* =====================================================
       6. VALIDATE COUPON

       IMPORTANT:
       We validate again on the server.

       Frontend coupon validation is NOT trusted.
    ===================================================== */

    let coupon = null;
    let couponMarketer = null;

    /*
     * Prefer the coupon explicitly sent by pricing page.
     *
     * For an already-onboarded customer, if frontend does
     * not send a coupon but onboarding stored one, we can
     * fall back to the stored coupon.
     */
const effectiveCouponCode =
  couponCode;

    if (effectiveCouponCode) {
      const couponRows = await db
        .select({
          id: coupons.id,
          code: coupons.code,
          marketingId:
            coupons.marketingId,
          marketingCode:
            coupons.marketingCode,
          discountType:
            coupons.discountType,
          discountValue:
            coupons.discountValue,
          maxDiscountAmount:
            coupons.maxDiscountAmount,
          usageLimit:
            coupons.usageLimit,
          usedCount:
            coupons.usedCount,
          validFrom:
            coupons.validFrom,
          validUntil:
            coupons.validUntil,
          status:
            coupons.status,
        })
        .from(coupons)
        .where(
          eq(
            coupons.code,
            effectiveCouponCode
          )
        )
        .limit(1);

      if (couponRows.length === 0) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Invalid coupon code.",
          },
          {
            status: 400,
          }
        );
      }

      coupon = couponRows[0];

      const now = new Date();

      /* -----------------------------------------------
         STATUS
      ------------------------------------------------ */

      if (
        String(coupon.status)
          .toLowerCase() !== "active"
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "This coupon is inactive.",
          },
          {
            status: 400,
          }
        );
      }

      /* -----------------------------------------------
         START DATE
      ------------------------------------------------ */

      if (
        coupon.validFrom &&
        now < new Date(coupon.validFrom)
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "This coupon is not active yet.",
          },
          {
            status: 400,
          }
        );
      }

      /* -----------------------------------------------
         END DATE
      ------------------------------------------------ */

      if (
        coupon.validUntil &&
        now > new Date(coupon.validUntil)
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "This coupon has expired.",
          },
          {
            status: 400,
          }
        );
      }

      /* -----------------------------------------------
         USAGE LIMIT
      ------------------------------------------------ */

      if (
        coupon.usageLimit !== null &&
        Number(coupon.usedCount || 0) >=
          Number(coupon.usageLimit)
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "This coupon has reached its usage limit.",
          },
          {
            status: 400,
          }
        );
      }

      /* -----------------------------------------------
         COUPON MARKETER
      ------------------------------------------------ */

      const [resolvedCouponMarketer] =
        await db
          .select({
            id: marketers.id,
            name: marketers.name,
            role: marketers.role,
            parentId:
              marketers.parentId,
          })
          .from(marketers)
          .where(
            eq(
              marketers.id,
              coupon.marketingId
            )
          )
          .limit(1);

      if (!resolvedCouponMarketer) {
        return NextResponse.json(
          {
            success: false,
            error:
              "The marketer associated with this coupon could not be found.",
          },
          {
            status: 400,
          }
        );
      }

      couponMarketer =
        resolvedCouponMarketer;
    }

    /* =====================================================
       7. GET EXISTING BRANDSYNC SUBSCRIPTION
    ===================================================== */

    const [
      existingSubscription,
    ] = await db
      .select({
        id: subscriptions.id,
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
       8. BLOCK ACTIVE SUBSCRIPTION
    ===================================================== */

    if (
      existingSubscription &&
      String(
        existingSubscription.status
      ).toLowerCase() === "active"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            existingSubscription.cancelAtPeriodEnd
              ? "Your subscription is scheduled for cancellation at the end of the current billing period."
              : "You already have an active subscription.",
        },
        {
          status: 409,
        }
      );
    }

    /* =====================================================
       9. GET ACTIVE PLAN FROM DB
    ===================================================== */

    const [plan] = await db
      .select({
        id: plans.id,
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
       10. RESOLVE TOP-LEVEL MARKETING DIRECTOR
    ===================================================== */

    let marketingDirector = null;

    let currentMarketer = marketer;

    const visitedMarketers =
      new Set();

    while (
      currentMarketer &&
      !visitedMarketers.has(
        currentMarketer.id
      )
    ) {
      visitedMarketers.add(
        currentMarketer.id
      );

      if (
        String(
          currentMarketer.role
        ).toLowerCase() ===
        "mdirector"
      ) {
        marketingDirector =
          currentMarketer;

        break;
      }

      if (
        !currentMarketer.parentId
      ) {
        break;
      }

      const [parent] =
        await db
          .select({
            id: marketers.id,
            name: marketers.name,
            role: marketers.role,
            parentId:
              marketers.parentId,
            maxDiscountPercentage:
              marketers.maxDiscountPercentage,
          })
          .from(marketers)
          .where(
            eq(
              marketers.id,
              currentMarketer.parentId
            )
          )
          .limit(1);

      currentMarketer =
        parent || null;
    }

    /* =====================================================
       11. GET ORIGINAL PRICE FROM DATABASE

       FRONTEND PRICE IS NEVER TRUSTED.
    ===================================================== */

    const rawAmount =
      plan[billing.planField];

    const originalAmountInRupees =
      Number(rawAmount);

    if (
      !Number.isFinite(
        originalAmountInRupees
      ) ||
      originalAmountInRupees <= 0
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

    /* =====================================================
       12. REFERRAL DISCOUNT

       Existing BrandSync behaviour is preserved.

       maxDiscountPercentage belongs to the top-level MD.
    ===================================================== */

    const maxDiscountPercentage =
      marketingDirector
        ? Number(
            marketingDirector.maxDiscountPercentage
          )
        : 0;

    const safeReferralDiscountPercentage =
      Number.isFinite(
        maxDiscountPercentage
      ) &&
      maxDiscountPercentage > 0
        ? Math.min(
            maxDiscountPercentage,
            100
          )
        : 0;

    const referralDiscountAmountInRupees =
      Math.min(
        originalAmountInRupees,
        Number(
          (
            (originalAmountInRupees *
              safeReferralDiscountPercentage) /
            100
          ).toFixed(2)
        )
      );

    const amountAfterReferralDiscount =
      Math.max(
        0,
        Number(
          (
            originalAmountInRupees -
            referralDiscountAmountInRupees
          ).toFixed(2)
        )
      );

    /* =====================================================
       13. COUPON DISCOUNT

       Coupon is applied AFTER referral discount.

       Example:

       Original       ₹2,999
       Referral       ₹0
       Coupon 10%     ₹299.90
       Final          ₹2,699.10
    ===================================================== */

    let couponDiscountAmountInRupees = 0;
    let couponDiscountPercentage = 0;
    let couponDiscountType = null;

    if (coupon) {
      const discountType =
        String(
          coupon.discountType || "percentage"
        ).toLowerCase();

      const discountValue =
        Number(
          coupon.discountValue
        );

      const maxDiscountAmount =
        coupon.maxDiscountAmount !==
        null
          ? Number(
              coupon.maxDiscountAmount
            )
          : null;

      if (
        !Number.isFinite(
          discountValue
        ) ||
        discountValue <= 0
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "This coupon has an invalid discount configuration.",
          },
          {
            status: 400,
          }
        );
      }

      couponDiscountType =
        discountType;

      if (
        discountType ===
        "percentage"
      ) {
        const rawCouponDiscount =
          Number(
            (
              (amountAfterReferralDiscount *
                discountValue) /
              100
            ).toFixed(2)
          );

        const cappedCouponDiscount =
          Number.isFinite(
            maxDiscountAmount
          ) &&
          maxDiscountAmount > 0
            ? Math.min(
                rawCouponDiscount,
                maxDiscountAmount
              )
            : rawCouponDiscount;

        couponDiscountAmountInRupees =
          Math.min(
            amountAfterReferralDiscount,
            Math.max(
              0,
              cappedCouponDiscount
            )
          );

        couponDiscountPercentage =
          Math.min(
            discountValue,
            100
          );
      } else if (
        discountType === "fixed"
      ) {
        const safeFixedDiscount =
          Math.min(
            amountAfterReferralDiscount,
            discountValue
          );

        const cappedFixedDiscount =
          Number.isFinite(
            maxDiscountAmount
          ) &&
          maxDiscountAmount > 0
            ? Math.min(
                safeFixedDiscount,
                maxDiscountAmount
              )
            : safeFixedDiscount;

        couponDiscountAmountInRupees =
          Math.min(
            amountAfterReferralDiscount,
            Math.max(
              0,
              cappedFixedDiscount
            )
          );
      } else {
        return NextResponse.json(
          {
            success: false,
            error:
              "This coupon has an invalid discount type.",
          },
          {
            status: 400,
          }
        );
      }
    }

    /* =====================================================
       14. FINAL AMOUNT
    ===================================================== */

    const finalAmountInRupees =
      Math.max(
        0,
        Number(
          (
            amountAfterReferralDiscount -
            couponDiscountAmountInRupees
          ).toFixed(2)
        )
      );

    if (
      finalAmountInRupees <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Invalid final subscription amount.",
        },
        {
          status: 400,
        }
      );
    }

    const totalDiscountAmountInRupees =
      Math.min(
        originalAmountInRupees,
        Number(
          (
            referralDiscountAmountInRupees +
            couponDiscountAmountInRupees
          ).toFixed(2)
        )
      );

    /* =====================================================
       15. CONVERT INR TO PAISE
    ===================================================== */

    const amountInPaise =
      Math.round(
        finalAmountInRupees * 100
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
       16. CREATE RAZORPAY PLAN
    ===================================================== */

  const razorpayPlanPayload = {
  period: billing.period,

  interval: billing.interval,

  item: {
    name: `BrandSync ${billing.label}`,
    amount: amountInPaise,
    currency: "INR",
    description:
      `BrandSync AI Business Growth Platform - ${billing.label} recurring subscription`,
  },

 notes: {
  brandSyncPlanId: String(plan.id),
  billingCycle: String(billingCycle),
  finalAmount: String(finalAmountInRupees),
  couponCode: couponCode
    ? String(couponCode)
    : "",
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

      originalAmountInRupees,

      referralDiscountPercentage:
        safeReferralDiscountPercentage,

      referralDiscountAmountInRupees,

      couponCode:
        coupon?.code || null,

      couponDiscountType:
        couponDiscountType || null,

      couponDiscountAmountInRupees,

      totalDiscountAmountInRupees,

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
        endpoint: "/plans",

        method: "POST",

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
   RAZORPAY SUBSCRIPTION NOTES

   Razorpay allows maximum 15 note fields.
   Keep only the fields required for
   payment verification and audit.
===================================================== */

const subscriptionNotes = {
  brandSyncUserId: String(userId),
  brandSyncBusinessId: String(business.id),
  brandSyncPlanId: String(plan.id),
  billingCycle: String(billingCycle),

  originalAmount: String(
    originalAmountInRupees
  ),

  referralDiscountAmount: String(
    referralDiscountAmountInRupees
  ),

  couponCode: couponCode || "",

  couponDiscountAmount: String(
    couponDiscountAmountInRupees
  ),

  totalDiscountAmount: String(
    totalDiscountAmountInRupees
  ),

  finalAmount: String(
    finalAmountInRupees
  ),

  finalAmountInPaise: String(
    amountInPaise
  ),

  currency: "INR",
};

    const razorpaySubscriptionPayload = {
      plan_id:
        razorpayPlanId,

      total_count:
        totalCount,

      quantity: 1,

      customer_notify: 1,

      notes:
        subscriptionNotes,
    };

    console.log(
      "BRANDSYNC_RAZORPAY_SUBSCRIPTION_REQUEST",
      {
        plan_id:
          razorpayPlanId,

        billingCycle,

        originalAmountInRupees,

        referralDiscountAmountInRupees,

        couponCode:
          coupon?.code || null,

        couponDiscountAmountInRupees,

        totalDiscountAmountInRupees,

        finalAmountInRupees,

        amountInPaise,

        totalCount,
      }
    );

    const razorpaySubscription =
      await razorpayRequest({
        endpoint:
          "/subscriptions",

        method: "POST",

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
       18. PERIOD INFORMATION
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
       19. LOG CREATED RAZORPAY SUBSCRIPTION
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

      originalAmountInRupees,

      referralDiscountPercentage:
        safeReferralDiscountPercentage,

      referralDiscountAmountInRupees,

      couponId:
        coupon?.id || null,

      couponCode:
        coupon?.code || null,

      couponDiscountAmountInRupees,

      totalDiscountAmountInRupees,

      amountInRupees:
        finalAmountInRupees,

      amountInPaise,

      currency: "INR",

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

      autoPay: true,

      brandSyncDatabaseWrite:
        false,
    });

    console.log(
      "=================================================="
    );

    /* =====================================================
       20. RETURN CHECKOUT DATA
    ===================================================== */

    const { keyId } =
      getRazorpayCredentials();

    return NextResponse.json(
      {
        success: true,

        key: keyId,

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

        /* ---------------------------------------------
           PRICE BREAKDOWN
        --------------------------------------------- */

        originalAmount:
          originalAmountInRupees,

        referralDiscountPercentage:
          safeReferralDiscountPercentage,

        referralDiscountAmount:
          referralDiscountAmountInRupees,

        coupon: coupon
          ? {
              id: coupon.id,

              code:
                coupon.code,

              marketingId:
                couponMarketer?.id ||
                coupon.marketingId ||
                null,

              marketingCode:
                coupon.marketingCode ||
                null,

              discountType:
                couponDiscountType,

              discountValue:
                Number(
                  coupon.discountValue
                ),

              discountPercentage:
                couponDiscountPercentage,

              discountAmount:
                couponDiscountAmountInRupees,
            }
          : null,

        totalDiscountAmount:
          totalDiscountAmountInRupees,

        discountAmount:
          totalDiscountAmountInRupees,

        amount:
          finalAmountInRupees,

        finalAmount:
          finalAmountInRupees,

        amountInPaise,

        currency: "INR",

        /* ---------------------------------------------
           REFERRAL MARKETER
        --------------------------------------------- */

        marketer: marketer
          ? {
              id: marketer.id,
              name: marketer.name,
              role: marketer.role,
            }
          : null,

        /* ---------------------------------------------
           TOP LEVEL MD
        --------------------------------------------- */

        marketingDirector:
          marketingDirector
            ? {
                id:
                  marketingDirector.id,

                name:
                  marketingDirector.name,

                role:
                  marketingDirector.role,
              }
            : null,

        autoPay: true,

        totalCount,

        currentPeriodStart:
          estimatedPeriodStart
            ? estimatedPeriodStart.toISOString()
            : null,

        currentPeriodEnd:
          estimatedPeriodEnd
            ? estimatedPeriodEnd.toISOString()
            : null,

        customer: {
          name: String(
            business.ownerName ||
              business.businessName ||
              ""
          ),

          email: String(
            business.emailAddress ||
              session.user.email ||
              ""
          ),

          contact: String(
            business.businessPhone ||
              ""
          ),
        },
      },
      {
        status: 200,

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
      getSafeErrorMessage(error);

    const status = Number(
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

        error: message,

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