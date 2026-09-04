// import { db } from "@/db";
// import { businesses, subscriptions, payments, users } from "@/db/schema";
// import { eq, desc } from "drizzle-orm";
// import { NextResponse } from "next/server";
// import { revalidatePath } from "next/cache";
// import { auth } from "@/auth";
// import bcrypt from "bcryptjs";

// function normalizeDate(val) {
//   if (!val) return "";
//   if (typeof val === "string" && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
//     return val;
//   }
//   try {
//     const d = new Date(val);
//     if (isNaN(d.getTime())) return "";
//     const year = d.getUTCFullYear();
//     const month = String(d.getUTCMonth() + 1).padStart(2, "0");
//     const day = String(d.getUTCDate()).padStart(2, "0");
//     return `${year}-${month}-${day}`;
//   } catch (e) {
//     return "";
//   }
// }

// export async function POST(req) {
//   // 1. Authenticate Session
//   const session = await auth();
//   if (!session || !session.user || session.user.role !== "admin") {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
//   }

//   try {
//     const body = await req.json();
//     const { id } = body;

//     const businessId = parseInt(id, 10);
//     if (isNaN(businessId) || businessId <= 0) {
//       return NextResponse.json({ error: "Invalid business ID" }, { status: 400 });
//     }

//     // 2. Fetch existing business record
//     const [existingBusiness] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.id, businessId))
//       .limit(1);

//     if (!existingBusiness) {
//       return NextResponse.json({ error: "Business not found" }, { status: 404 });
//     }

//     // 3. Fetch existing subscription & payment records
//     const [existingSub] = await db
//       .select()
//       .from(subscriptions)
//       .where(eq(subscriptions.userId, existingBusiness.userId))
//       .limit(1);

//     const [existingPayment] = await db
//       .select()
//       .from(payments)
//       .where(eq(payments.userId, existingBusiness.userId))
//       .orderBy(desc(payments.createdAt))
//       .limit(1);

//     // 4. Extract original sensitive values
//     const origBillingCycle = (existingSub?.billingCycle || "monthly").toLowerCase();
//     const origPeriodStart = normalizeDate(existingSub?.currentPeriodStart || existingBusiness.createdAt);
//     const origPeriodEnd = normalizeDate(existingSub?.currentPeriodEnd);
//     const origSubStatus = (existingSub?.status || (existingBusiness.isOnboarded ? "active" : "inactive")).toLowerCase();
//     const origPayStatus = (existingPayment?.status || existingBusiness.paymentStatus || "pending").toLowerCase();
//     const origPayGateway = existingPayment?.paymentGateway || existingSub?.paymentGateway || "CASH_MODE";

//     // Extract incoming sensitive values from request body
//     const currBillingCycle = body.billingCycle ? body.billingCycle.toLowerCase() : origBillingCycle;
//     const currPeriodStart = body.currentPeriodStart ? normalizeDate(body.currentPeriodStart) : origPeriodStart;
//     const currPeriodEnd = body.currentPeriodEnd ? normalizeDate(body.currentPeriodEnd) : origPeriodEnd;
//     const currSubStatus = body.subscriptionStatus ? body.subscriptionStatus.toLowerCase() : origSubStatus;
//     const currPayStatus = body.paymentStatus ? body.paymentStatus.toLowerCase() : origPayStatus;
//     const currPayGateway = body.paymentGateway ? body.paymentGateway : origPayGateway;

//     // 5. Detect sensitive changes
//     const isSensitiveChanged =
//       origBillingCycle !== currBillingCycle ||
//       origPeriodStart !== currPeriodStart ||
//       origPeriodEnd !== currPeriodEnd ||
//       origSubStatus !== currSubStatus ||
//       origPayStatus !== currPayStatus ||
//       origPayGateway !== currPayGateway;

//     // 6. If sensitive change detected, verify admin password
//     if (isSensitiveChanged) {
//       const { adminPassword } = body;
//       if (!adminPassword || typeof adminPassword !== "string" || !adminPassword.trim()) {
//         return NextResponse.json(
//           { error: "Admin password is required to modify payment or subscription details" },
//           { status: 400 }
//         );
//       }

//       // Fetch current admin user record to verify password hash
//       const [adminUser] = await db
//         .select()
//         .from(users)
//         .where(eq(users.id, session.user.id))
//         .limit(1);

//       if (!adminUser || !adminUser.passwordHash) {
//         return NextResponse.json(
//           { error: "Admin verification failed" },
//           { status: 403 }
//         );
//       }

//       const isValidPassword = await bcrypt.compare(adminPassword.trim(), adminUser.passwordHash);
//       if (!isValidPassword) {
//         return NextResponse.json(
//           { error: "Incorrect password. Changes were not saved." },
//           { status: 401 }
//         );
//       }
//     }

//     // 7. Execute updates inside a database transaction
//     await db.transaction(async (tx) => {
//       // Build update object for businesses table
//       const bizUpdateObj = {
//         updatedAt: new Date(),
//       };

//       const validBizFields = [
//         "businessName",
//         "ownerName",
//         "category",
//         "businessType",
//         "description",
//         "logoUrl",
//         "whatsappNumber",
//         "businessPhone",
//         "emailAddress",
//         "instagramUrl",
//         "facebookUrl",
//         "websiteUrl",
//         "shippingAddress",
//         "city",
//         "state",
//         "shippingPincode",
//         "googleMapsUrl",
//         "googleReviewUrl",
//         "autoKeywords",
//         "openTime",
//         "closeTime",
//         "isPrinting",
//         "isEncoded",
//         "isOnboarded",
//         "shippingStatus",
//         "paymentStatus",
//       ];

//       for (const key of validBizFields) {
//         if (body[key] !== undefined) {
//           bizUpdateObj[key] = body[key];
//         }
//       }

//       // Sync paymentStatus with incoming currPayStatus
//       bizUpdateObj.paymentStatus = currPayStatus;

//       // Update business row
//       await tx
//         .update(businesses)
//         .set(bizUpdateObj)
//         .where(eq(businesses.id, businessId));

//       // Handle Subscription row update or insert
//       let subId = existingSub?.id;
//       const subStart = body.currentPeriodStart ? new Date(body.currentPeriodStart) : (existingSub?.currentPeriodStart || new Date());
//       const subEnd = body.currentPeriodEnd ? new Date(body.currentPeriodEnd) : (existingSub?.currentPeriodEnd || new Date());

//       if (existingSub) {
//         await tx
//           .update(subscriptions)
//           .set({
//             billingCycle: currBillingCycle,
//             currentPeriodStart: subStart,
//             currentPeriodEnd: subEnd,
//             status: currSubStatus,
//             paymentGateway: currPayGateway,
//             updatedAt: new Date(),
//           })
//           .where(eq(subscriptions.id, existingSub.id));
//       } else {
//         const [insertedSub] = await tx
//           .insert(subscriptions)
//           .values({
//             userId: existingBusiness.userId,
//             planType: body.planType || "SMART PLAN",
//             billingCycle: currBillingCycle,
//             paymentGateway: currPayGateway,
//             gatewaySubscriptionId: `SUB_ADMIN_${businessId}_${Date.now()}`,
//             status: currSubStatus,
//             currentPeriodStart: subStart,
//             currentPeriodEnd: subEnd,
//             createdAt: new Date(),
//             updatedAt: new Date(),
//           })
//           .returning();
//         subId = insertedSub.id;
//       }

//       // Handle Payment row update or insert
//       if (existingPayment) {
//         await tx
//           .update(payments)
//           .set({
//             paymentGateway: currPayGateway,
//             status: currPayStatus,
//             subscriptionId: subId || existingPayment.subscriptionId,
//             updatedAt: new Date(),
//           })
//           .where(eq(payments.id, existingPayment.id));
//       } else {
//         await tx
//           .insert(payments)
//           .values({
//             userId: existingBusiness.userId,
//             subscriptionId: subId || null,
//             paymentGateway: currPayGateway,
//             gatewayOrderId: `ORD_ADMIN_${businessId}_${Date.now()}`,
//             gatewayPaymentId: `PAY_ADMIN_${businessId}_${Date.now()}`,
//             amount: 499,
//             currency: "INR",
//             status: currPayStatus,
//             createdAt: new Date(),
//             updatedAt: new Date(),
//           });
//       }
//     });

//     revalidatePath("/dashboard");
//     revalidatePath("/admin");

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error("Update Error:", error);
//     return NextResponse.json({ error: "failed to sync database" }, { status: 500 });
//   }
// }

// import { db } from "@/db";
// import {
//   businesses,
//   subscriptions,
//   payments,
//   users,
// } from "@/db/schema";
// import {
//   eq,
//   desc,
// } from "drizzle-orm";
// import { NextResponse } from "next/server";
// import { revalidatePath } from "next/cache";
// import { auth } from "@/auth";
// import bcrypt from "bcryptjs";

// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// /* =========================================================
//    DATE NORMALIZER
// ========================================================= */

// function normalizeDate(value) {
//   if (!value) return "";

//   if (
//     typeof value === "string" &&
//     /^\d{4}-\d{2}-\d{2}$/.test(value)
//   ) {
//     return value;
//   }

//   try {
//     const date = new Date(value);

//     if (Number.isNaN(date.getTime())) {
//       return "";
//     }

//     const year = date.getUTCFullYear();
//     const month = String(date.getUTCMonth() + 1).padStart(2, "0");
//     const day = String(date.getUTCDate()).padStart(2, "0");

//     return `${year}-${month}-${day}`;
//   } catch {
//     return "";
//   }
// }

// /* =========================================================
//    GATEWAY NORMALIZER
// ========================================================= */

// function normalizeGateway(value) {
//   const gateway = String(value || "")
//     .trim()
//     .toUpperCase();

//   if (gateway === "CASH" || gateway === "CASH_MODE") {
//     return "CASH_MODE";
//   }

//   if (gateway === "RAZORPAY" || gateway === "ONLINE") {
//     return "RAZORPAY";
//   }

//   if (gateway === "TEST" || gateway === "TEST_MODE") {
//     return "TEST_MODE";
//   }

//   return gateway || "";
// }

// /* =========================================================
//    PAYMENT STATUS NORMALIZER

//    UI:
//    success / paid / captured

//    DB:
//    captured
// ========================================================= */

// function normalizePaymentStatus(value) {
//   const status = String(value || "")
//     .trim()
//     .toLowerCase();

//   if (
//     status === "success" ||
//     status === "paid" ||
//     status === "captured"
//   ) {
//     return "captured";
//   }

//   if (
//     status === "failed" ||
//     status === "failure"
//   ) {
//     return "failed";
//   }

//   return "pending";
// }

// /* =========================================================
//    SUBSCRIPTION STATUS
// ========================================================= */

// function normalizeSubscriptionStatus(value) {
//   const status = String(value || "")
//     .trim()
//     .toLowerCase();

//   return status === "active"
//     ? "active"
//     : "inactive";
// }

// /* =========================================================
//    BILLING CYCLE

//    Normal plans:
//    halfyearly
//    yearly
//    biennial
//    triennial

//    Test:
//    test
// ========================================================= */

// function normalizeBillingCycle(value) {
//   const cycle = String(value || "")
//     .trim()
//     .toLowerCase();

//   switch (cycle) {
//     case "halfyearly":
//     case "half-yearly":
//     case "6months":
//     case "6-months":
//       return "halfyearly";

//     case "yearly":
//     case "1year":
//     case "one-year":
//       return "yearly";

//     case "biennial":
//     case "two-year":
//     case "two_year":
//     case "2year":
//     case "2-years":
//       return "biennial";

//     case "triennial":
//     case "three-year":
//     case "three_year":
//     case "3year":
//     case "3-years":
//       return "triennial";

//     case "test":
//     case "testmode":
//     case "test-mode":
//       return "test";

//     /*
//       Old values intentionally remain readable so old database
//       records do not break while editing.
//     */
//     case "monthly":
//       return "monthly";

//     case "quarterly":
//       return "quarterly";

//     default:
//       return "halfyearly";
//   }
// }

// /* =========================================================
//    TEST MODE DAYS

//    Supported UI options:
//    3, 4, 5, 7, 15, 30

//    Existing gatewayResponse is also checked.
// ========================================================= */

// function normalizeTestDays(value) {
//   const days = Number(value);

//   if (!Number.isInteger(days) || days <= 0) {
//     return null;
//   }

//   return days;
// }

// /* =========================================================
//    ADD DAYS TO DATE
// ========================================================= */

// function addDays(dateValue, days) {
//   const date = new Date(dateValue);

//   if (Number.isNaN(date.getTime())) {
//     return null;
//   }

//   date.setDate(date.getDate() + days);

//   return date;
// }

// /* =========================================================
//    POST
// ========================================================= */

// export async function POST(req) {
//   /* =======================================================
//      1. AUTH
//   ======================================================= */

//   const session = await auth();

//   if (
//     !session?.user ||
//     session.user.role !== "admin"
//   ) {
//     return NextResponse.json(
//       {
//         success: false,
//         error: "Unauthorized",
//       },
//       {
//         status: 403,
//       }
//     );
//   }

//   try {
//     /* =====================================================
//        2. BODY
//     ===================================================== */

//     const body = await req.json();

//     const businessId = Number(body?.id);

//     if (
//       !Number.isSafeInteger(businessId) ||
//       businessId <= 0
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Invalid business ID.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =====================================================
//        3. EXISTING BUSINESS
//     ===================================================== */

//     const [existingBusiness] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.id, businessId))
//       .limit(1);

//     if (!existingBusiness) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Business not found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     /* =====================================================
//        4. EXISTING SUBSCRIPTION

//        IMPORTANT:
//        We update the existing subscription only.

//        We DO NOT create fake Razorpay IDs.
//     ===================================================== */

//     const [existingSub] = await db
//       .select()
//       .from(subscriptions)
//       .where(
//         eq(
//           subscriptions.userId,
//           existingBusiness.userId
//         )
//       )
//       .limit(1);

//     /* =====================================================
//        5. EXISTING PAYMENT

//        We update the latest existing payment only.
//        We do NOT create payment rows here.
//     ===================================================== */

//     const [existingPayment] = await db
//       .select()
//       .from(payments)
//       .where(
//         eq(
//           payments.userId,
//           existingBusiness.userId
//         )
//       )
//       .orderBy(desc(payments.createdAt))
//       .limit(1);

//     /* =====================================================
//        6. ORIGINAL VALUES
//     ===================================================== */

//     const originalBillingCycle = normalizeBillingCycle(
//       existingSub?.billingCycle
//     );

//     const originalStart = normalizeDate(
//       existingSub?.currentPeriodStart ||
//         existingBusiness.createdAt
//     );

//     const originalEnd = normalizeDate(
//       existingSub?.currentPeriodEnd
//     );

//     const originalSubStatus = normalizeSubscriptionStatus(
//       existingSub?.status ||
//         (existingBusiness.isOnboarded
//           ? "active"
//           : "inactive")
//     );

//     const originalPaymentStatus = normalizePaymentStatus(
//       existingPayment?.status ||
//         existingBusiness.paymentStatus
//     );

//     const originalGateway = normalizeGateway(
//       existingPayment?.paymentGateway ||
//         existingSub?.paymentGateway ||
//         ""
//     );

//     /* =====================================================
//        7. EXISTING TEST DAYS
//     ===================================================== */

//     let originalTestDays = null;

//     if (
//       existingSub?.gatewayResponse &&
//       typeof existingSub.gatewayResponse === "object"
//     ) {
//       originalTestDays = normalizeTestDays(
//         existingSub.gatewayResponse.testAccessDays
//       );
//     }

//     /* =====================================================
//        8. CURRENT VALUES
//     ===================================================== */

//     const currentBillingCycle = normalizeBillingCycle(
//       body.billingCycle ||
//         originalBillingCycle
//     );

//     const currentGateway = normalizeGateway(
//       body.paymentGateway ||
//         originalGateway
//     );

//     const currentSubStatus = normalizeSubscriptionStatus(
//       body.subscriptionStatus ||
//         originalSubStatus
//     );

//     const currentPaymentStatus = normalizePaymentStatus(
//       body.paymentStatus ||
//         originalPaymentStatus
//     );

//     /* =====================================================
//        9. PAID AMOUNT

//        Database stores INR RUPEES.

//        Example:
//        ₹499  -> 499
//        ₹2994 -> 2994
//     ===================================================== */

//     let currentPaidAmount =
//       existingPayment?.amount ?? 0;

//     if (
//       body.paidAmount !== undefined &&
//       body.paidAmount !== null &&
//       body.paidAmount !== ""
//     ) {
//       const amount = Number(body.paidAmount);

//       if (
//         !Number.isFinite(amount) ||
//         amount < 0
//       ) {
//         return NextResponse.json(
//           {
//             success: false,
//             error: "Invalid paid amount.",
//           },
//           {
//             status: 400,
//           }
//         );
//       }

//       currentPaidAmount = Math.round(amount);
//     }

//     /* =====================================================
//        10. TEST MODE DAYS
//     ===================================================== */

//     let currentTestDays = null;

//     if (currentBillingCycle === "test") {
//       currentTestDays =
//         normalizeTestDays(body.testAccessDays);

//       if (currentTestDays === null) {
//         currentTestDays = originalTestDays;
//       }

//       if (currentTestDays === null) {
//         return NextResponse.json(
//           {
//             success: false,
//             error:
//               "Test Mode access duration is required.",
//           },
//           {
//             status: 400,
//           }
//         );
//       }
//     }

//     /* =====================================================
//        11. PERIOD DATES
//     ===================================================== */

//     let currentStart = body.currentPeriodStart
//       ? normalizeDate(body.currentPeriodStart)
//       : originalStart;

//     let currentEnd = body.currentPeriodEnd
//       ? normalizeDate(body.currentPeriodEnd)
//       : originalEnd;

//     /* =====================================================
//        TEST MODE:
//        END DATE = START DATE + TEST ACCESS DAYS
//     ===================================================== */

//     if (currentBillingCycle === "test") {
//       if (!currentStart) {
//         currentStart = normalizeDate(new Date());
//       }

//       const calculatedEnd = addDays(
//         currentStart,
//         currentTestDays
//       );

//       if (!calculatedEnd) {
//         return NextResponse.json(
//           {
//             success: false,
//             error:
//               "Invalid Test Mode start date.",
//           },
//           {
//             status: 400,
//           }
//         );
//       }

//       currentEnd = normalizeDate(calculatedEnd);
//     }

//     /* =====================================================
//        12. VALIDATE NORMAL CYCLE DATES
//     ===================================================== */

//     if (
//       currentBillingCycle !== "test" &&
//       currentStart &&
//       !currentEnd
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           error:
//             "Current period end date is required.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =====================================================
//        13. SENSITIVE CHANGE DETECTION
//     ===================================================== */

//     const sensitiveChanged =
//       originalBillingCycle !== currentBillingCycle ||
//       originalStart !== currentStart ||
//       originalEnd !== currentEnd ||
//       originalSubStatus !== currentSubStatus ||
//       originalPaymentStatus !== currentPaymentStatus ||
//       originalGateway !== currentGateway ||
//       String(existingPayment?.amount ?? "") !==
//         String(currentPaidAmount ?? "") ||
//       String(originalTestDays ?? "") !==
//         String(currentTestDays ?? "");

//     /* =====================================================
//        14. ADMIN PASSWORD
//     ===================================================== */

//     if (sensitiveChanged) {
//       const adminPassword = body?.adminPassword;

//       if (
//         !adminPassword ||
//         typeof adminPassword !== "string" ||
//         !adminPassword.trim()
//       ) {
//         return NextResponse.json(
//           {
//             success: false,
//             error:
//               "Admin password is required to modify payment or subscription details.",
//           },
//           {
//             status: 400,
//           }
//         );
//       }

//       const [adminUser] = await db
//         .select()
//         .from(users)
//         .where(
//           eq(
//             users.id,
//             session.user.id
//           )
//         )
//         .limit(1);

//       if (
//         !adminUser ||
//         !adminUser.passwordHash
//       ) {
//         return NextResponse.json(
//           {
//             success: false,
//             error:
//               "Admin verification failed.",
//           },
//           {
//             status: 403,
//           }
//         );
//       }

//       const validPassword =
//         await bcrypt.compare(
//           adminPassword.trim(),
//           adminUser.passwordHash
//         );

//       if (!validPassword) {
//         return NextResponse.json(
//           {
//             success: false,
//             error:
//               "Incorrect password. Changes were not saved.",
//           },
//           {
//             status: 401,
//           }
//         );
//       }
//     }

//     /* =====================================================
//        15. TRANSACTION
//     ===================================================== */

//     await db.transaction(async (tx) => {
//       /* =================================================
//          BUSINESS UPDATE
//       ================================================= */

//       const businessUpdate = {
//         updatedAt: new Date(),
//       };

//       const validBusinessFields = [
//         "businessName",
//         "ownerName",
//         "categoryId",
//         "businessType",
//         "description",
//         "logoUrl",
//         "businessPhone",
//         "emailAddress",
//         "instagramUrl",
//         "facebookUrl",
//         "websiteUrl",
//         "shippingAddress",
//         "city",
//         "state",
//         "shippingPincode",
//         "googleMapsUrl",
//         "googleReviewUrl",
//         "autoKeywords",
//         "aiKeywordSuggestions",
//         "openTime",
//         "closeTime",
//         "shippingStatus",
//         "isVerified",
//         "marketingCode",
//         "brandColor",
//       ];

//       for (const key of validBusinessFields) {
//         if (body[key] !== undefined) {
//           businessUpdate[key] = body[key];
//         }
//       }

//       /* =================================================
//          PAYMENT/SUBSCRIPTION STATUS → BUSINESS STATUS
//       ================================================= */

//       if (
//         currentPaymentStatus === "captured" &&
//         currentSubStatus === "active"
//       ) {
//         businessUpdate.paymentStatus = "active";
//         businessUpdate.isOnboarded = true;
//       } else {
//         businessUpdate.paymentStatus =
//           currentPaymentStatus;
//       }

//       /*
//        * Do not automatically force isOnboarded to false
//        * simply because the admin is editing something.
//        *
//        * Only turn it true for an active/captured account.
//        */

//       await tx
//         .update(businesses)
//         .set(businessUpdate)
//         .where(
//           eq(
//             businesses.id,
//             businessId
//           )
//         );

//       /* =================================================
//          SUBSCRIPTION UPDATE

//          IMPORTANT:
//          Existing gatewaySubscriptionId is NEVER changed.

//          This fixes your current error:
//          gateway_subscription_id = ''

//          We simply do not include that field in .set().
//       ================================================= */

//       if (existingSub) {
//         const existingGatewayResponse =
//           existingSub.gatewayResponse &&
//           typeof existingSub.gatewayResponse === "object"
//             ? existingSub.gatewayResponse
//             : {};

//         const updatedGatewayResponse = {
//           ...existingGatewayResponse,
//           source: "Admin Business Edit",
//           mode:
//             currentBillingCycle === "test"
//               ? "test_mode"
//               : currentGateway,
//           ...(currentBillingCycle === "test"
//             ? {
//                 testAccessDays:
//                   currentTestDays,
//               }
//             : {}),
//         };

//         await tx
//           .update(subscriptions)
//           .set({
//             /*
//              * User specifically wants Smart.
//              */
//             planType: "Smart",

//             billingCycle:
//               currentBillingCycle,

//             paymentGateway:
//               currentGateway
//                 ? currentGateway.toLowerCase()
//                 : existingSub.paymentGateway,

//             status:
//               currentSubStatus,

//             currentPeriodStart:
//               currentStart
//                 ? new Date(currentStart)
//                 : existingSub.currentPeriodStart,

//             currentPeriodEnd:
//               currentEnd
//                 ? new Date(currentEnd)
//                 : existingSub.currentPeriodEnd,

//             /*
//              * Preserve existing cancel state.
//              */
//             cancelAtPeriodEnd:
//               existingSub.cancelAtPeriodEnd ??
//               false,

//             gatewayResponse:
//               updatedGatewayResponse,

//             updatedAt: new Date(),

//             /*
//              * DO NOT TOUCH:
//              *
//              * gatewaySubscriptionId
//              *
//              * The existing database value stays exactly as it is.
//              */
//           })
//           .where(
//             eq(
//               subscriptions.id,
//               existingSub.id
//             )
//           );
//       }

//       /* =================================================
//          PAYMENT UPDATE

//          IMPORTANT:
//          Existing payment row is updated.
//          NO new payment row is created.
//       ================================================= */

//       if (existingPayment) {
//         const existingPaymentResponse =
//           existingPayment.gatewayResponse &&
//           typeof existingPayment.gatewayResponse === "object"
//             ? existingPayment.gatewayResponse
//             : {};

//         const updatedPaymentResponse = {
//           ...existingPaymentResponse,
//           source: "Admin Business Edit",
//           mode:
//             currentBillingCycle === "test"
//               ? "test_mode"
//               : currentGateway,
//         };

//         await tx
//           .update(payments)
//           .set({
//             paymentGateway:
//               currentGateway ||
//               existingPayment.paymentGateway,

//             amount:
//               currentPaidAmount,

//             status:
//               currentPaymentStatus,

//             subscriptionId:
//               existingSub?.id ||
//               existingPayment.subscriptionId ||
//               null,

//             gatewayResponse:
//               updatedPaymentResponse,

//             updatedAt:
//               new Date(),

//             /*
//              * DO NOT TOUCH:
//              *
//              * gatewayOrderId
//              * gatewayPaymentId
//              * gatewaySignature
//              *
//              * These represent the actual gateway transaction.
//              */
//           })
//           .where(
//             eq(
//               payments.id,
//               existingPayment.id
//             )
//           );
//       }
//     });

//     /* =====================================================
//        16. CACHE
//     ===================================================== */

//     revalidatePath("/dashboard");
//     revalidatePath("/admin");

//     /* =====================================================
//        17. RESPONSE
//     ===================================================== */

//     return NextResponse.json(
//       {
//         success: true,
//         message:
//           "Business updated successfully.",

//         business: {
//           id: businessId,

//           paymentStatus:
//             currentPaymentStatus === "captured" &&
//             currentSubStatus === "active"
//               ? "active"
//               : currentPaymentStatus,

//           subscriptionStatus:
//             currentSubStatus,

//           billingCycle:
//             currentBillingCycle,

//           paymentGateway:
//             currentGateway,

//           paidAmount:
//             currentPaidAmount,

//           testAccessDays:
//             currentBillingCycle === "test"
//               ? currentTestDays
//               : null,

//           currentPeriodStart:
//             currentStart,

//           currentPeriodEnd:
//             currentEnd,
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
//       "UPDATE BUSINESS ERROR"
//     );

//     console.error(
//       "MESSAGE:",
//       error?.message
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
//           "Failed to update business.",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }


import { db } from "@/db";
import {
  businesses,
  subscriptions,
  payments,
  users,
} from "@/db/schema";

import {
  eq,
  desc,
} from "drizzle-orm";

import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   DATE NORMALIZER
========================================================= */

function normalizeDate(value) {
  if (!value) return "";

  if (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return value;
  }

  try {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "";
    }

    const year = date.getUTCFullYear();
    const month = String(
      date.getUTCMonth() + 1
    ).padStart(2, "0");

    const day = String(
      date.getUTCDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  } catch {
    return "";
  }
}

/* =========================================================
   GATEWAY NORMALIZER
========================================================= */

function normalizeGateway(value) {
  const gateway = String(value || "")
    .trim()
    .toUpperCase();

  switch (gateway) {
    case "CASH":
    case "CASH_MODE":
      return "CASH_MODE";

    case "RAZORPAY":
    case "ONLINE":
      return "RAZORPAY";

    case "TEST":
    case "TEST_MODE":
    case "TESTMODE":
    case "TEST-MODE":
      return "TEST_MODE";

    default:
      return gateway || "";
  }
}

/* =========================================================
   PAYMENT STATUS NORMALIZER
========================================================= */

function normalizePaymentStatus(value) {
  const status = String(value || "")
    .trim()
    .toLowerCase();

  if (
    status === "success" ||
    status === "paid" ||
    status === "captured"
  ) {
    return "captured";
  }

  if (
    status === "failed" ||
    status === "failure"
  ) {
    return "failed";
  }

  return "pending";
}

/* =========================================================
   SUBSCRIPTION STATUS
========================================================= */

function normalizeSubscriptionStatus(value) {
  const status = String(value || "")
    .trim()
    .toLowerCase();

  return status === "active"
    ? "active"
    : "inactive";
}

/* =========================================================
   BILLING CYCLE
========================================================= */

function normalizeBillingCycle(value) {
  const cycle = String(value || "")
    .trim()
    .toLowerCase();

  switch (cycle) {
    case "halfyearly":
    case "half-yearly":
    case "6months":
    case "6-months":
    case "6month":
    case "6-month":
      return "halfyearly";

    case "yearly":
    case "1year":
    case "one-year":
    case "1-year":
      return "yearly";

    case "biennial":
    case "two-year":
    case "two_year":
    case "2year":
    case "2-years":
      return "biennial";

    case "triennial":
    case "three-year":
    case "three_year":
    case "3year":
    case "3-years":
      return "triennial";

    case "test":
    case "testmode":
    case "test-mode":
    case "test_mode":
      return "test";

    /*
     * Old values are still readable so old records
     * do not break when edited.
     */
    case "monthly":
      return "monthly";

    case "quarterly":
      return "quarterly";

    default:
      return "halfyearly";
  }
}

/* =========================================================
   TEST MODE DAYS
========================================================= */

function normalizeTestDays(value) {
  if (
    value === undefined ||
    value === null ||
    value === ""
  ) {
    return null;
  }

  const days = Number(value);

  if (
    !Number.isInteger(days) ||
    days <= 0
  ) {
    return null;
  }

  return days;
}

/* =========================================================
   VALID TEST MODE DURATIONS
========================================================= */

const VALID_TEST_DAYS = [
  3,
  4,
  5,
  7,
  15,
  30,
];

/* =========================================================
   ADD DAYS TO DATE

   Uses UTC so date-only values don't shift because
   of server timezone.
========================================================= */

function addDaysToDate(dateString, days) {
  const date = new Date(
    `${dateString}T00:00:00.000Z`
  );

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  date.setUTCDate(
    date.getUTCDate() + Number(days)
  );

  return date;
}

/* =========================================================
   POST
========================================================= */

export async function POST(req) {
  /* =======================================================
     1. ADMIN AUTHENTICATION
  ======================================================= */

  const session = await auth();

  if (
    !session?.user ||
    session.user.role !== "admin"
  ) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized",
      },
      {
        status: 403,
      }
    );
  }

  try {
    /* =====================================================
       2. REQUEST BODY
    ===================================================== */

    const body = await req.json();

    const businessId = Number(
      body?.id
    );

    if (
      !Number.isSafeInteger(
        businessId
      ) ||
      businessId <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid business ID.",
        },
        {
          status: 400,
        }
      );
    }

    /* =====================================================
       3. GET BUSINESS
    ===================================================== */

    const [existingBusiness] =
      await db
        .select()
        .from(businesses)
        .where(
          eq(
            businesses.id,
            businessId
          )
        )
        .limit(1);

    if (!existingBusiness) {
      return NextResponse.json(
        {
          success: false,
          error: "Business not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       4. GET EXISTING SUBSCRIPTION
    ===================================================== */

    const [existingSub] =
      await db
        .select()
        .from(subscriptions)
        .where(
          eq(
            subscriptions.userId,
            existingBusiness.userId
          )
        )
        .limit(1);

    /* =====================================================
       5. GET LATEST EXISTING PAYMENT
    ===================================================== */

    const [existingPayment] =
      await db
        .select()
        .from(payments)
        .where(
          eq(
            payments.userId,
            existingBusiness.userId
          )
        )
        .orderBy(
          desc(
            payments.createdAt
          )
        )
        .limit(1);

    /* =====================================================
       6. ORIGINAL SUBSCRIPTION VALUES
    ===================================================== */

    const originalBillingCycle =
      normalizeBillingCycle(
        existingSub?.billingCycle
      );

    const originalStart =
      normalizeDate(
        existingSub?.currentPeriodStart ||
          existingBusiness.createdAt
      );

    const originalEnd =
      normalizeDate(
        existingSub?.currentPeriodEnd
      );

    const originalSubStatus =
      normalizeSubscriptionStatus(
        existingSub?.status ||
          (
            existingBusiness.isOnboarded
              ? "active"
              : "inactive"
          )
      );

    const originalPaymentStatus =
      normalizePaymentStatus(
        existingPayment?.status ||
          existingBusiness.paymentStatus
      );

    const originalGateway =
      normalizeGateway(
        existingPayment?.paymentGateway ||
          existingSub?.paymentGateway ||
          ""
      );

    /* =====================================================
       7. ORIGINAL TEST MODE DAYS
    ===================================================== */

    let originalTestDays = null;

    if (
      existingSub?.gatewayResponse &&
      typeof existingSub.gatewayResponse ===
        "object"
    ) {
      originalTestDays =
        normalizeTestDays(
          existingSub.gatewayResponse
            ?.testAccessDays
        );
    }

    /* =====================================================
       8. CURRENT BILLING CYCLE
    ===================================================== */

    const currentBillingCycle =
      normalizeBillingCycle(
        body.billingCycle ||
          originalBillingCycle
      );

    /* =====================================================
       9. CURRENT PAYMENT GATEWAY
    ===================================================== */

    const currentGateway =
      normalizeGateway(
        body.paymentGateway ||
          originalGateway
      );

    /* =====================================================
       10. CURRENT SUBSCRIPTION STATUS
    ===================================================== */

    const currentSubStatus =
      normalizeSubscriptionStatus(
        body.subscriptionStatus ||
          originalSubStatus
      );

    /* =====================================================
       11. CURRENT PAYMENT STATUS
    ===================================================== */

    let currentPaymentStatus =
      normalizePaymentStatus(
        body.paymentStatus ||
          originalPaymentStatus
      );

    /*
     * ADMIN CASH / TEST MODE IS NOT A RAZORPAY PAYMENT.
     *
     * Once admin activates the account using Cash or
     * Test Mode, the access/payment record is treated
     * as captured.
     */
    if (
      (
        currentGateway ===
          "CASH_MODE" ||
        currentGateway ===
          "TEST_MODE"
      ) &&
      currentSubStatus === "active"
    ) {
      currentPaymentStatus =
        "captured";
    }

    /* =====================================================
       12. PAID AMOUNT

       DATABASE STORES INR RUPEES.

       ₹499  => 499
       ₹2994 => 2994
    ===================================================== */

    let currentPaidAmount =
      existingPayment?.amount ?? 0;

    if (
      body.paidAmount !== undefined &&
      body.paidAmount !== null &&
      body.paidAmount !== ""
    ) {
      const amount = Number(
        body.paidAmount
      );

      if (
        !Number.isFinite(amount) ||
        amount < 0
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Invalid paid amount.",
          },
          {
            status: 400,
          }
        );
      }

      currentPaidAmount =
        Math.round(amount);
    }

    /* =====================================================
       13. TEST MODE ACCESS DAYS
    ===================================================== */

    let currentTestDays = null;

    if (
      currentBillingCycle === "test"
    ) {
      currentTestDays =
        normalizeTestDays(
          body.testAccessDays ??
            body.accessDays ??
            body.durationDays ??
            body.testDays
        );

      /*
       * When editing an existing Test Mode record,
       * reuse previously stored duration.
       */
      if (
        currentTestDays === null
      ) {
        currentTestDays =
          originalTestDays;
      }

      if (
        currentTestDays === null
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Test Mode access duration is required.",
          },
          {
            status: 400,
          }
        );
      }

      if (
        !VALID_TEST_DAYS.includes(
          currentTestDays
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Invalid Test Mode duration. Allowed values: 3, 4, 5, 7, 15 or 30 days.",
          },
          {
            status: 400,
          }
        );
      }
    }

    /* =====================================================
       14. CALCULATE PERIOD DATES
    ===================================================== */

    let currentStart = "";
    let currentEnd = "";

    /* =====================================================
       TEST MODE
       
       ALWAYS:
       END = START + TEST DAYS

       Do NOT use body.currentPeriodEnd.
    ===================================================== */

    if (
      currentBillingCycle === "test"
    ) {
      currentStart =
        body.currentPeriodStart
          ? normalizeDate(
              body.currentPeriodStart
            )
          : normalizeDate(
              new Date()
            );

      if (!currentStart) {
        currentStart =
          normalizeDate(
            new Date()
          );
      }

      const calculatedEnd =
        addDaysToDate(
          currentStart,
          currentTestDays
        );

      if (!calculatedEnd) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Invalid Test Mode start date.",
          },
          {
            status: 400,
          }
        );
      }

      currentEnd =
        normalizeDate(
          calculatedEnd
        );
    }

    /* =====================================================
       NORMAL SUBSCRIPTION
    ===================================================== */

    else {
      currentStart =
        body.currentPeriodStart
          ? normalizeDate(
              body.currentPeriodStart
            )
          : originalStart;

      currentEnd =
        body.currentPeriodEnd
          ? normalizeDate(
              body.currentPeriodEnd
            )
          : originalEnd;
    }

    /* =====================================================
       15. VALIDATE PERIOD
    ===================================================== */

    if (!currentStart) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Current period start date is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!currentEnd) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Current period end date is required.",
        },
        {
          status: 400,
        }
      );
    }

    /* =====================================================
       16. SENSITIVE CHANGE DETECTION
    ===================================================== */

    const sensitiveChanged =
      originalBillingCycle !==
        currentBillingCycle ||

      originalStart !==
        currentStart ||

      originalEnd !==
        currentEnd ||

      originalSubStatus !==
        currentSubStatus ||

      originalPaymentStatus !==
        currentPaymentStatus ||

      originalGateway !==
        currentGateway ||

      String(
        existingPayment?.amount ??
          ""
      ) !==
        String(
          currentPaidAmount ??
            ""
        ) ||

      String(
        originalTestDays ??
          ""
      ) !==
        String(
          currentTestDays ??
            ""
        );

    /* =====================================================
       17. ADMIN PASSWORD
    ===================================================== */

    if (sensitiveChanged) {
      const adminPassword =
        body?.adminPassword;

      if (
        !adminPassword ||
        typeof adminPassword !==
          "string" ||
        !adminPassword.trim()
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Admin password is required to modify payment or subscription details.",
          },
          {
            status: 400,
          }
        );
      }

      const [adminUser] =
        await db
          .select()
          .from(users)
          .where(
            eq(
              users.id,
              session.user.id
            )
          )
          .limit(1);

      if (
        !adminUser ||
        !adminUser.passwordHash
      ) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Admin verification failed.",
          },
          {
            status: 403,
          }
        );
      }

      const validPassword =
        await bcrypt.compare(
          adminPassword.trim(),
          adminUser.passwordHash
        );

      if (!validPassword) {
        return NextResponse.json(
          {
            success: false,
            error:
              "Incorrect password. Changes were not saved.",
          },
          {
            status: 401,
          }
        );
      }
    }

    /* =====================================================
       18. TRANSACTION
    ===================================================== */

    await db.transaction(
      async (tx) => {
        /* =================================================
           BUSINESS UPDATE
        ================================================= */

        const businessUpdate = {
          updatedAt:
            new Date(),
        };

        const validBusinessFields = [
          "businessName",
          "ownerName",
          "categoryId",
          "businessType",
          "description",
          "logoUrl",
          "businessPhone",
          "emailAddress",
          "instagramUrl",
          "facebookUrl",
          "websiteUrl",
          "shippingAddress",
          "city",
          "state",
          "shippingPincode",
          "googleMapsUrl",
          "googleReviewUrl",
          "autoKeywords",
          "aiKeywordSuggestions",
          "openTime",
          "closeTime",
          "shippingStatus",
          "isVerified",
          "marketingCode",
          "brandColor",
        ];

        for (
          const key of
            validBusinessFields
        ) {
          if (
            body[key] !==
            undefined
          ) {
            businessUpdate[key] =
              body[key];
          }
        }

        /* =================================================
           BUSINESS PAYMENT / ACCESS STATUS
        ================================================= */

        if (
          currentSubStatus ===
            "active" &&
          currentPaymentStatus ===
            "captured"
        ) {
          businessUpdate.paymentStatus =
            "active";

          businessUpdate.isOnboarded =
            true;
        } else {
          businessUpdate.paymentStatus =
            currentPaymentStatus;
        }

        await tx
          .update(
            businesses
          )
          .set(
            businessUpdate
          )
          .where(
            eq(
              businesses.id,
              businessId
            )
          );

        /* =================================================
           EXISTING SUBSCRIPTION

           IMPORTANT:
           gatewaySubscriptionId is NEVER updated.

           This prevents:

           gateway_subscription_id = ""

           from breaking the query.
        ================================================= */

        if (existingSub) {
          const existingGatewayResponse =
            existingSub.gatewayResponse &&
            typeof existingSub.gatewayResponse ===
              "object"
              ? existingSub.gatewayResponse
              : {};

          const updatedGatewayResponse =
            {
              ...existingGatewayResponse,

              source:
                "Admin Business Edit",

              mode:
                currentBillingCycle ===
                "test"
                  ? "test_mode"
                  : currentGateway,

              ...(currentBillingCycle ===
              "test"
                ? {
                    testAccessDays:
                      currentTestDays,
                  }
                : {
                    testAccessDays:
                      null,
                  }),
            };

          await tx
            .update(
              subscriptions
            )
            .set({
              /*
               * Always Smart.
               */
              planType:
                "Smart",

              billingCycle:
                currentBillingCycle,

              paymentGateway:
                currentGateway
                  ? currentGateway.toLowerCase()
                  : existingSub.paymentGateway,

              status:
                currentSubStatus,

              currentPeriodStart:
                new Date(
                  `${currentStart}T00:00:00.000Z`
                ),

              currentPeriodEnd:
                new Date(
                  `${currentEnd}T00:00:00.000Z`
                ),

              cancelAtPeriodEnd:
                existingSub.cancelAtPeriodEnd ??
                false,

              gatewayResponse:
                updatedGatewayResponse,

              updatedAt:
                new Date(),

              /*
               * DO NOT INCLUDE:
               *
               * gatewaySubscriptionId
               *
               * Existing DB value remains unchanged.
               */
            })
            .where(
              eq(
                subscriptions.id,
                existingSub.id
              )
            );
        }

        /* =================================================
           PAYMENT

           EXISTING PAYMENT:
             UPDATE

           NO PAYMENT:
             INSERT

           This is the important Test Mode fix.
        ================================================= */

        if (existingPayment) {
          const existingPaymentResponse =
            existingPayment.gatewayResponse &&
            typeof existingPayment.gatewayResponse ===
              "object"
              ? existingPayment.gatewayResponse
              : {};

          const updatedPaymentResponse =
            {
              ...existingPaymentResponse,

              source:
                "Admin Business Edit",

              mode:
                currentBillingCycle ===
                "test"
                  ? "test_mode"
                  : currentGateway,

              ...(currentBillingCycle ===
              "test"
                ? {
                    testAccessDays:
                      currentTestDays,
                  }
                : {}),
            };

          await tx
            .update(
              payments
            )
            .set({
              paymentGateway:
                currentGateway ||
                existingPayment.paymentGateway,

              /*
               * INR RUPEES
               */
              amount:
                currentPaidAmount,

              /*
               * TEST_MODE / CASH_MODE active:
               * captured
               */
              status:
                currentPaymentStatus,

              subscriptionId:
                existingSub?.id ??
                existingPayment.subscriptionId ??
                null,

              gatewayResponse:
                updatedPaymentResponse,

              updatedAt:
                new Date(),

              /*
               * DO NOT MODIFY ACTUAL
               * GATEWAY TRANSACTION DATA:
               *
               * gatewayOrderId
               * gatewayPaymentId
               * gatewaySignature
               */
            })
            .where(
              eq(
                payments.id,
                existingPayment.id
              )
            );
        }

        /* =================================================
           NO PAYMENT ROW → INSERT PAYMENT

           This is especially important for Test Mode.
        ================================================= */

        else {
          await tx
            .insert(
              payments
            )
            .values({
              userId:
                existingBusiness.userId,

              subscriptionId:
                existingSub?.id ??
                null,

              paymentGateway:
                currentGateway ||
                "TEST_MODE",

              /*
               * No fake Razorpay IDs.
               *
               * Cash/Test Mode have no
               * Razorpay transaction IDs.
               */
              gatewayOrderId:
                null,

              gatewayPaymentId:
                null,

              gatewaySignature:
                null,

              gatewayResponse: {
                source:
                  "Admin Business Edit",

                mode:
                  currentBillingCycle ===
                  "test"
                    ? "test_mode"
                    : currentGateway,

                ...(currentBillingCycle ===
                "test"
                  ? {
                      testAccessDays:
                        currentTestDays,
                    }
                  : {}),
              },

              /*
               * INR RUPEES
               */
              amount:
                currentPaidAmount,

              currency:
                "INR",

              /*
               * TEST_MODE/CASH_MODE active
               * => captured
               */
              status:
                currentPaymentStatus,

              createdAt:
                new Date(),

              updatedAt:
                new Date(),
            });
        }
      }
    );

    /* =====================================================
       19. CACHE
    ===================================================== */

    revalidatePath(
      "/dashboard"
    );

    revalidatePath(
      "/admin"
    );

    /* =====================================================
       20. SUCCESS RESPONSE
    ===================================================== */

    return NextResponse.json(
      {
        success: true,

        message:
          "Business updated successfully.",

        business: {
          id:
            businessId,

          planType:
            "Smart",

          billingCycle:
            currentBillingCycle,

          paymentGateway:
            currentGateway,

          paymentStatus:
            currentPaymentStatus,

          subscriptionStatus:
            currentSubStatus,

          paidAmount:
            currentPaidAmount,

          testAccessDays:
            currentBillingCycle ===
            "test"
              ? currentTestDays
              : null,

          currentPeriodStart:
            currentStart,

          currentPeriodEnd:
            currentEnd,

          subscriptionId:
            existingSub?.id ??
            null,

          paymentId:
            existingPayment?.id ??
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
      "UPDATE BUSINESS ERROR"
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
          "Failed to update business.",
      },
      {
        status: 500,
      }
    );
  }
}