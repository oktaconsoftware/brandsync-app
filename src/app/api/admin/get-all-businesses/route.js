// import { db } from "@/db";
// import { businesses, subscriptions, payments } from "@/db/schema";
// import { NextResponse } from "next/server";
// import { auth } from "@/auth";
// import { desc } from "drizzle-orm";

// export async function GET() {
//   const session = await auth();
//   if (!session || session.user.role !== "admin") {
//     return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
//   }

//   try {
//     const allBusinesses = await db
//       .select()
//       .from(businesses)
//       .orderBy(desc(businesses.createdAt));

//     const allSubs = await db.select().from(subscriptions);
//     const allPayments = await db
//       .select()
//       .from(payments)
//       .orderBy(desc(payments.createdAt));

//     const subsMap = new Map();
//     allSubs.forEach((s) => {
//       if (s.userId && !subsMap.has(s.userId)) {
//         subsMap.set(s.userId, s);
//       }
//     });

//     const paymentsMap = new Map();
//     allPayments.forEach((p) => {
//       if (p.userId && !paymentsMap.has(p.userId)) {
//         paymentsMap.set(p.userId, p);
//       }
//     });

//     const data = allBusinesses.map((biz) => {
//       const sub = subsMap.get(biz.userId) || {};
//       const pay = paymentsMap.get(biz.userId) || {};

//       let amount = pay.amount;
//       if (amount && amount > 100000) {
//         amount = Math.round(amount / 100);
//       }

//       let detectedCycle = sub.billingCycle;
//       if (!detectedCycle) {
//         if (amount === 499 || amount === 49900) detectedCycle = "monthly";
//         else if (amount === 1422 || amount === 142200) detectedCycle = "quarterly";
//         else if (amount === 2695 || amount === 269500) detectedCycle = "halfyearly";
//         else if (amount === 5090 || amount === 509000) detectedCycle = "yearly";
//         else detectedCycle = "monthly";
//       }

//       return {
//         ...biz,
//         planType: sub.planType || biz.planTier || "SMART PLAN",
//         billingCycle: detectedCycle,
//         subscriptionStatus: sub.status || (biz.isOnboarded ? "active" : "inactive"),
//         currentPeriodStart: sub.currentPeriodStart || pay.createdAt || biz.createdAt,
//         currentPeriodEnd: sub.currentPeriodEnd || null,
//         paidAmount: amount || 499,
//         paymentGateway: pay.paymentGateway || "Online",
//         gatewayPaymentId: pay.gatewayPaymentId || null,
//       };
//     });

//     return NextResponse.json(data);
//   } catch (error) {
//     console.error("Get Businesses API Error:", error);
//     return NextResponse.json(
//       { message: "Internal Server Error" },
//       { status: 500 }
//     );
//   }
// }

// import { db } from "@/db";
// import {
//   businesses,
//   users,
//   subscriptions,
//   payments,
// } from "@/db/schema";
// import { NextResponse } from "next/server";
// import { auth } from "@/auth";
// import { desc, eq, and } from "drizzle-orm";

// export async function GET() {
//   try {
//     // -----------------------------------------
//     // 1. Check admin authentication
//     // -----------------------------------------
//     const session = await auth();

//     if (!session || session.user?.role !== "admin") {
//       return NextResponse.json(
//         { message: "Unauthorized" },
//         { status: 403 }
//       );
//     }

//     // -----------------------------------------
//     // 2. Get ONLY businesses whose user role = owner
//     // -----------------------------------------
//     const allBusinesses = await db
//       .select({
//         // =========================
//         // BUSINESS FIELDS
//         // =========================
//         id: businesses.id,
//         userId: businesses.userId,
//         slug: businesses.slug,
//         updatedAt: businesses.updatedAt,
//         marketingCode: businesses.marketingCode,
//         brandColor: businesses.brandColor,
//         businessName: businesses.businessName,
//         ownerName: businesses.ownerName,
//         categoryId: businesses.categoryId,
//         subcategoryIds: businesses.subcategoryIds,
//         businessType: businesses.businessType,
//         description: businesses.description,
//         logoUrl: businesses.logoUrl,
//         businessPhone: businesses.businessPhone,
//         emailAddress: businesses.emailAddress,
//         instagramUrl: businesses.instagramUrl,
//         facebookUrl: businesses.facebookUrl,
//         websiteUrl: businesses.websiteUrl,
//         shippingAddress: businesses.shippingAddress,
//         city: businesses.city,
//         state: businesses.state,
//         shippingPincode: businesses.shippingPincode,
//         googleMapsUrl: businesses.googleMapsUrl,
//         googleReviewUrl: businesses.googleReviewUrl,
//         autoKeywords: businesses.autoKeywords,
//         aiKeywordSuggestions: businesses.aiKeywordSuggestions,
//         openTime: businesses.openTime,
//         closeTime: businesses.closeTime,
//         isOnboarded: businesses.isOnboarded,
//         shippingStatus: businesses.shippingStatus,
//         isVerified: businesses.isVerified,
//         googlePlaceId: businesses.googlePlaceId,
//         createdAt: businesses.createdAt,
//         paymentStatus: businesses.paymentStatus,

//         // =========================
//         // USER FIELDS
//         // =========================
//         userName: users.name,
//         userEmail: users.email,
//         userImage: users.image,
//         userRole: users.role,
//         userCreatedAt: users.createdAt,
//         emailVerified: users.emailVerified,
//       })
//       .from(businesses)
//       .innerJoin(users, eq(businesses.userId, users.id))
//       .where(eq(users.role, "owner"))
//       .orderBy(desc(businesses.createdAt));

//     // -----------------------------------------
//     // 3. Get subscriptions for these owners
//     // -----------------------------------------
//     const allSubs = await db
//       .select()
//       .from(subscriptions);

//     // -----------------------------------------
//     // 4. Get payments
//     // -----------------------------------------
//     const allPayments = await db
//       .select()
//       .from(payments)
//       .orderBy(desc(payments.createdAt));

//     // -----------------------------------------
//     // 5. Build subscription map
//     //    Keep latest subscription for each user
//     // -----------------------------------------
//     const subsMap = new Map();

//     for (const sub of allSubs) {
//       if (!sub.userId) continue;

//       if (!subsMap.has(sub.userId)) {
//         subsMap.set(sub.userId, sub);
//       }
//     }

//     // -----------------------------------------
//     // 6. Build payment map
//     //    Since payments are already ordered DESC,
//     //    first payment = latest payment
//     // -----------------------------------------
//     const paymentsMap = new Map();

//     for (const payment of allPayments) {
//       if (!payment.userId) continue;

//       if (!paymentsMap.has(payment.userId)) {
//         paymentsMap.set(payment.userId, payment);
//       }
//     }

//     // -----------------------------------------
//     // 7. Combine business + subscription + payment
//     // -----------------------------------------
//     const data = allBusinesses.map((biz) => {
//       const sub = subsMap.get(biz.userId) || null;
//       const pay = paymentsMap.get(biz.userId) || null;

//       // -------------------------
//       // Payment amount
//       // -------------------------
//       let amount = pay?.amount ?? null;

//       // Handle paise -> rupees if needed
//       if (typeof amount === "number" && amount > 100000) {
//         amount = Math.round(amount / 100);
//       }

//       // -------------------------
//       // Billing cycle
//       // -------------------------
//       let detectedCycle = sub?.billingCycle || null;

//       if (!detectedCycle) {
//         if (amount === 499 || amount === 49900) {
//           detectedCycle = "monthly";
//         } else if (amount === 1422 || amount === 142200) {
//           detectedCycle = "quarterly";
//         } else if (amount === 2695 || amount === 269500) {
//           detectedCycle = "halfyearly";
//         } else if (amount === 5090 || amount === 509000) {
//           detectedCycle = "yearly";
//         } else {
//           detectedCycle = "monthly";
//         }
//       }

//       // -------------------------
//       // Subscription dates
//       // -------------------------
//       const currentPeriodStart =
//         sub?.currentPeriodStart ||
//         pay?.createdAt ||
//         biz.createdAt ||
//         null;

//       const currentPeriodEnd =
//         sub?.currentPeriodEnd || null;

//       // -------------------------
//       // Subscription status
//       // -------------------------
//       const subscriptionStatus =
//         sub?.status ||
//         (biz.isOnboarded ? "active" : "inactive");

//       return {
//         ...biz,

//         // Subscription
//         planType: sub?.planType || "SMART PLAN",
//         billingCycle: detectedCycle,
//         subscriptionStatus,
//         currentPeriodStart,
//         currentPeriodEnd,

//         // Payment
//         paidAmount: amount,
//         paymentGateway: pay?.paymentGateway || null,
//         gatewayPaymentId: pay?.gatewayPaymentId || null,

//         // Useful direct payment status
//         paymentRecordStatus: pay?.status || null,
//         paymentCreatedAt: pay?.createdAt || null,
//       };
//     });

//     return NextResponse.json(data);
//   } catch (error) {
//     console.error("Get Businesses API Error:", error);

//     return NextResponse.json(
//       {
//         message: "Internal Server Error",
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
  users,
  subscriptions,
  payments,
  marketers,
  coupons,
} from "@/db/schema";

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { desc, eq } from "drizzle-orm";

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

/**
 * Safely convert database numeric/string values to Number.
 */
function toNumber(value) {
  const number = Number(value);

  return Number.isFinite(number) ? number : 0;
}

/**
 * Get payment amount in RUPEES.
 *
 * BrandSync payment records can be:
 *
 * 1. Razorpay
 *    payments.amount = PAISE
 *
 * 2. Admin/Test/Cash
 *    payments.amount = RUPEES
 *
 * gatewayResponse is preferred when available.
 */
function getPaymentAmountInRupees(payment) {
  if (!payment) {
    return 0;
  }

  const gatewayResponse =
    payment.gatewayResponse &&
    typeof payment.gatewayResponse === "object"
      ? payment.gatewayResponse
      : {};

  /*
   * Best source for Razorpay payments.
   */
  const gatewayAmountInRupees = toNumber(
    gatewayResponse?.amountInRupees
  );

  if (gatewayAmountInRupees > 0) {
    return gatewayAmountInRupees;
  }

  /*
   * gatewayResponse amountInPaise.
   */
  const gatewayAmountInPaise = toNumber(
    gatewayResponse?.amountInPaise
  );

  if (gatewayAmountInPaise > 0) {
    return gatewayAmountInPaise / 100;
  }

  /*
   * Admin/Test/Cash records store amount directly in RUPEES.
   */
  if (
    payment.paymentGateway &&
    ["TEST_MODE", "CASH", "CASH_MODE"].includes(
      String(payment.paymentGateway).toUpperCase()
    )
  ) {
    return toNumber(payment.amount);
  }

  /*
   * Razorpay DB amount is stored in PAISE.
   */
  if (
    String(payment.paymentGateway || "").toLowerCase() ===
    "razorpay"
  ) {
    return toNumber(payment.amount) / 100;
  }

  /*
   * Safe fallback for unknown gateways.
   */
  return toNumber(payment.amount);
}

/**
 * Build marketer lookup maps.
 */
function buildMarketerMaps(allMarketers) {
  const byId = new Map();
  const byMarketingCode = new Map();

  for (const marketer of allMarketers) {
    byId.set(String(marketer.id), marketer);

    if (marketer.marketingCode) {
      byMarketingCode.set(
        String(marketer.marketingCode)
          .trim()
          .toUpperCase(),
        marketer
      );
    }
  }

  return {
    byId,
    byMarketingCode,
  };
}

/**
 * Resolve the business referral marketer.
 *
 * Priority:
 * 1. businesses.marketingId
 * 2. businesses.marketingCode
 */
function resolveReferralMarketer(
  business,
  marketerMaps
) {
  const { byId, byMarketingCode } = marketerMaps;

  /*
   * First: marketingId
   */
  if (business.marketingId) {
    const marketer = byId.get(
      String(business.marketingId)
    );

    if (marketer) {
      return marketer;
    }
  }

  /*
   * Second: marketingCode
   */
  if (business.marketingCode) {
    const marketer = byMarketingCode.get(
      String(business.marketingCode)
        .trim()
        .toUpperCase()
    );

    if (marketer) {
      return marketer;
    }
  }

  return null;
}

/**
 * Find the top-level Marketing Director.
 *
 * Example:
 *
 * MD
 * └── MM
 *     └── ME
 *
 * If the referral marketer is ME,
 * BrandSync commission still belongs to MD.
 */
function resolveMarketingDirector(
  marketer,
  marketerMaps
) {
  if (!marketer) {
    return null;
  }

  const { byId } = marketerMaps;

  let current = marketer;

  const visited = new Set();

  while (current && current.id) {
    const currentId = String(current.id);

    /*
     * Protect against broken/circular hierarchy.
     */
    if (visited.has(currentId)) {
      break;
    }

    visited.add(currentId);

    /*
     * Found top-level MD.
     */
    if (
      String(current.role || "").trim().toLowerCase() ===
      "mdirector"
    ) {
      return current;
    }

    /*
     * No parent = hierarchy ended.
     */
    if (!current.parentId) {
      break;
    }

    current = byId.get(
      String(current.parentId)
    );
  }

  return null;
}

/**
 * Convert a marketer into a safe API object.
 */
function serializeMarketer(marketer) {
  if (!marketer) {
    return null;
  }

  return {
    id: marketer.id ?? null,
    userId: marketer.userId ?? null,
    name: marketer.name ?? null,
    email: marketer.email ?? null,
    role: marketer.role ?? null,
    marketingCode: marketer.marketingCode ?? null,
    parentId: marketer.parentId ?? null,
    profitSharingPercentage: toNumber(
      marketer.profitSharingPercentage
    ),
    maxDiscountPercentage: toNumber(
      marketer.maxDiscountPercentage
    ),
  };
}

/**
 * Serialize coupon owner.
 */
function serializeCouponMarketer(marketer) {
  if (!marketer) {
    return null;
  }

  return {
    id: marketer.id ?? null,
    userId: marketer.userId ?? null,
    name: marketer.name ?? null,
    email: marketer.email ?? null,
    role: marketer.role ?? null,
    marketingCode: marketer.marketingCode ?? null,
  };
}

/*
|--------------------------------------------------------------------------
| GET
|--------------------------------------------------------------------------
*/

export async function GET() {
  try {
    /*
     * ------------------------------------------------------------
     * 1. Admin authentication
     * ------------------------------------------------------------
     */
    const session = await auth();

    if (!session || session.user?.role !== "admin") {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 403,
        }
      );
    }

    /*
     * ------------------------------------------------------------
     * 2. Get ALL marketers
     *
     * Loaded once so referral hierarchy can be resolved
     * entirely in memory.
     * ------------------------------------------------------------
     */
    const allMarketers = await db
      .select({
        id: marketers.id,
        userId: marketers.userId,
        name: marketers.name,
        email: marketers.email,
        role: marketers.role,
        parentId: marketers.parentId,
        marketingCode: marketers.marketingCode,
        profitSharingPercentage:
          marketers.profitSharingPercentage,
        maxDiscountPercentage:
          marketers.maxDiscountPercentage,
        phone: marketers.phone,
        upiId: marketers.upiId,
        profilePicture:
          marketers.profilePicture,
      })
      .from(marketers);

    const marketerMaps =
      buildMarketerMaps(allMarketers);

    /*
     * ------------------------------------------------------------
     * 3. Get ALL coupons
     *
     * Coupon attribution is separate from referral attribution.
     * ------------------------------------------------------------
     */
    const allCoupons = await db
      .select({
        id: coupons.id,
        code: coupons.code,
        marketingId: coupons.marketingId,
        marketingCode: coupons.marketingCode,
      })
      .from(coupons);

    const couponMap = new Map();

    for (const coupon of allCoupons) {
      couponMap.set(
        String(coupon.id),
        coupon
      );
    }

    /*
     * ------------------------------------------------------------
     * 4. Get ONLY businesses whose user role = owner
     * ------------------------------------------------------------
     */
    const allBusinesses = await db
      .select({
        /*
         * =========================
         * BUSINESS FIELDS
         * =========================
         */

        id: businesses.id,
        userId: businesses.userId,
        slug: businesses.slug,
        updatedAt: businesses.updatedAt,

        marketingId: businesses.marketingId,
        marketingCode: businesses.marketingCode,

        brandColor: businesses.brandColor,
        businessName: businesses.businessName,
        ownerName: businesses.ownerName,
        categoryId: businesses.categoryId,
        subcategoryIds:
          businesses.subcategoryIds,
        businessType: businesses.businessType,
        description: businesses.description,

        logoUrl: businesses.logoUrl,

        businessPhone:
          businesses.businessPhone,

        emailAddress:
          businesses.emailAddress,

        instagramUrl:
          businesses.instagramUrl,

        facebookUrl:
          businesses.facebookUrl,

        websiteUrl:
          businesses.websiteUrl,

        shippingAddress:
          businesses.shippingAddress,

        city: businesses.city,

        state: businesses.state,

        shippingPincode:
          businesses.shippingPincode,

        googleMapsUrl:
          businesses.googleMapsUrl,

        googleReviewUrl:
          businesses.googleReviewUrl,

        autoKeywords:
          businesses.autoKeywords,

        aiKeywordSuggestions:
          businesses.aiKeywordSuggestions,

        openTime: businesses.openTime,
        closeTime: businesses.closeTime,

        isOnboarded:
          businesses.isOnboarded,

        shippingStatus:
          businesses.shippingStatus,

        isVerified:
          businesses.isVerified,

        googlePlaceId:
          businesses.googlePlaceId,

        createdAt:
          businesses.createdAt,

        paymentStatus:
          businesses.paymentStatus,

        /*
         * =========================
         * COUPON / PRICING
         * =========================
         */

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

        /*
         * =========================
         * USER FIELDS
         * =========================
         */

        userName:
          users.name,

        userEmail:
          users.email,

        userImage:
          users.image,

        userRole:
          users.role,

        userCreatedAt:
          users.createdAt,

        emailVerified:
          users.emailVerified,
      })
      .from(businesses)
      .innerJoin(
        users,
        eq(
          businesses.userId,
          users.id
        )
      )
      .where(eq(users.role, "owner"))
      .orderBy(
        desc(businesses.createdAt)
      );

    /*
     * ------------------------------------------------------------
     * 5. Get subscriptions
     *
     * DESC means latest records come first.
     * ------------------------------------------------------------
     */
    const allSubs = await db
      .select()
      .from(subscriptions)
      .orderBy(
        desc(subscriptions.createdAt)
      );

    /*
     * ------------------------------------------------------------
     * 6. Build latest subscription map
     * ------------------------------------------------------------
     */
    const subsMap = new Map();

    for (const sub of allSubs) {
      if (!sub.userId) {
        continue;
      }

      const userId = String(
        sub.userId
      );

      if (!subsMap.has(userId)) {
        subsMap.set(
          userId,
          sub
        );
      }
    }

    /*
     * ------------------------------------------------------------
     * 7. Get payments
     *
     * DESC means latest payment is first.
     * ------------------------------------------------------------
     */
    const allPayments = await db
      .select()
      .from(payments)
      .orderBy(
        desc(payments.createdAt)
      );

    /*
     * ------------------------------------------------------------
     * 8. Build latest payment map
     * ------------------------------------------------------------
     */
    const paymentsMap = new Map();

    for (const payment of allPayments) {
      if (!payment.userId) {
        continue;
      }

      const userId = String(
        payment.userId
      );

      if (!paymentsMap.has(userId)) {
        paymentsMap.set(
          userId,
          payment
        );
      }
    }

    /*
     * ------------------------------------------------------------
     * 9. Combine everything
     * ------------------------------------------------------------
     */
    const data = allBusinesses.map(
      (biz) => {
        /*
         * --------------------------------------------------------
         * Subscription
         * --------------------------------------------------------
         */

        const sub =
          subsMap.get(
            String(biz.userId)
          ) || null;

        /*
         * --------------------------------------------------------
         * Payment
         * --------------------------------------------------------
         */

        const pay =
          paymentsMap.get(
            String(biz.userId)
          ) || null;

        /*
         * --------------------------------------------------------
         * Payment amount
         * --------------------------------------------------------
         */

        const paymentAmountInRupees =
          getPaymentAmountInRupees(
            pay
          );

        /*
         * --------------------------------------------------------
         * Business amounts
         * --------------------------------------------------------
         */

        const businessFinalAmount =
          toNumber(
            biz.finalAmount
          );

        const businessOriginalAmount =
          toNumber(
            biz.originalAmount
          );

        const businessDiscountAmount =
          toNumber(
            biz.discountAmount
          );

        /*
         * --------------------------------------------------------
         * Commission base amount
         *
         * Priority:
         *
         * 1. Successful captured payment
         * 2. Business finalAmount
         * 3. Payment amount
         * 4. Original amount - discount
         * --------------------------------------------------------
         */

        let commissionBaseAmount = 0;

        if (
          paymentAmountInRupees > 0 &&
          String(
            pay?.status || ""
          ).toLowerCase() === "captured"
        ) {
          commissionBaseAmount =
            paymentAmountInRupees;
        } else if (
          businessFinalAmount > 0
        ) {
          commissionBaseAmount =
            businessFinalAmount;
        } else if (
          paymentAmountInRupees > 0
        ) {
          commissionBaseAmount =
            paymentAmountInRupees;
        } else if (
          businessOriginalAmount > 0
        ) {
          commissionBaseAmount =
            businessOriginalAmount -
            businessDiscountAmount;
        }

        if (
          !Number.isFinite(
            commissionBaseAmount
          ) ||
          commissionBaseAmount < 0
        ) {
          commissionBaseAmount = 0;
        }

        /*
         * --------------------------------------------------------
         * Billing cycle
         * --------------------------------------------------------
         */

        let detectedCycle =
          sub?.billingCycle || null;

        if (!detectedCycle) {
          const amount =
            paymentAmountInRupees;

          if (amount === 499) {
            detectedCycle = "monthly";
          } else if (amount === 1422) {
            detectedCycle = "quarterly";
          } else if (amount === 2695) {
            detectedCycle = "halfyearly";
          } else if (amount === 5090) {
            detectedCycle = "yearly";
          } else {
            detectedCycle = "monthly";
          }
        }

        /*
         * --------------------------------------------------------
         * Subscription dates
         * --------------------------------------------------------
         */

        const currentPeriodStart =
          sub?.currentPeriodStart ||
          pay?.createdAt ||
          biz.createdAt ||
          null;

        const currentPeriodEnd =
          sub?.currentPeriodEnd ||
          null;

        /*
         * --------------------------------------------------------
         * Subscription status
         * --------------------------------------------------------
         */

        const subscriptionStatus =
          sub?.status ||
          (
            biz.isOnboarded
              ? "active"
              : "inactive"
          );

        /*
         * --------------------------------------------------------
         * Resolve referral marketer
         *
         * BUSINESS REFERRAL
         *
         * marketingId → marketer
         * fallback marketingCode → marketer
         * --------------------------------------------------------
         */

        const referralMarketer =
          resolveReferralMarketer(
            biz,
            marketerMaps
          );

        /*
         * --------------------------------------------------------
         * Resolve top-level MD
         *
         * Referral marketer hierarchy determines
         * BrandSync commission recipient.
         * --------------------------------------------------------
         */

        const marketingDirector =
          resolveMarketingDirector(
            referralMarketer,
            marketerMaps
          );

        /*
         * --------------------------------------------------------
         * Commission percentage
         *
         * ONLY MD percentage is used for BrandSync commission.
         * Coupon owner is NOT used here.
         * --------------------------------------------------------
         */

        const commissionPercentage =
          toNumber(
            marketingDirector
              ?.profitSharingPercentage
          );

        /*
         * --------------------------------------------------------
         * Commission amount
         * --------------------------------------------------------
         */

        const commissionAmount =
          commissionBaseAmount > 0 &&
          commissionPercentage > 0
            ? Number(
                (
                  commissionBaseAmount *
                  commissionPercentage
                ) / 100
              ).toFixed(2)
            : 0;

        /*
         * --------------------------------------------------------
         * Resolve coupon
         * --------------------------------------------------------
         */

        const coupon =
          biz.couponId != null
            ? couponMap.get(
                String(biz.couponId)
              ) || null
            : null;

        /*
         * --------------------------------------------------------
         * Resolve coupon owner
         *
         * This is completely separate from
         * the business referral marketer.
         *
         * Priority:
         *
         * 1. coupon.marketingId
         * 2. coupon.marketingCode
         * --------------------------------------------------------
         */

        let couponMarketer = null;

        if (coupon?.marketingId) {
          couponMarketer =
            marketerMaps.byId.get(
              String(
                coupon.marketingId
              )
            ) || null;
        }

        if (
          !couponMarketer &&
          coupon?.marketingCode
        ) {
          couponMarketer =
            marketerMaps.byMarketingCode.get(
              String(
                coupon.marketingCode
              )
                .trim()
                .toUpperCase()
            ) || null;
        }

        /*
         * --------------------------------------------------------
         * Marketing source
         *
         * Referral has priority.
         *
         * Referral + Coupon:
         *     source = Referral
         *
         * Coupon only:
         *     source = Coupon
         *
         * Neither:
         *     source = Direct
         * --------------------------------------------------------
         */

        const marketingSource =
          referralMarketer
            ? "Referral"
            : couponMarketer
              ? "Coupon"
              : "Direct";

        /*
         * --------------------------------------------------------
         * Serialized objects
         * --------------------------------------------------------
         */

        const serializedReferralMarketer =
          serializeMarketer(
            referralMarketer
          );

        const serializedMarketingDirector =
          serializeMarketer(
            marketingDirector
          );

        const serializedCouponMarketer =
          serializeCouponMarketer(
            couponMarketer
          );

        /*
         * --------------------------------------------------------
         * Return complete business record
         * --------------------------------------------------------
         */

        return {
          ...biz,

          /*
           * ======================================================
           * Subscription
           * ======================================================
           */

          planType:
            sub?.planType ||
            "SMART PLAN",

          billingCycle:
            detectedCycle,

          subscriptionStatus,

          currentPeriodStart,

          currentPeriodEnd,

          subscriptionId:
            sub?.id || null,

          /*
           * ======================================================
           * Payment
           * ======================================================
           */

          paidAmount:
            paymentAmountInRupees,

          paymentGateway:
            pay?.paymentGateway ||
            null,

          gatewayPaymentId:
            pay?.gatewayPaymentId ||
            null,

          paymentRecordStatus:
            pay?.status ||
            null,

          paymentCreatedAt:
            pay?.createdAt ||
            null,

          /*
           * ======================================================
           * Pricing
           * ======================================================
           */

          paymentAmountInRupees,

          commissionBaseAmount,

          /*
           * ======================================================
           * Referral Marketer
           * ======================================================
           */

          referralMarketer:
            serializedReferralMarketer,

          /*
           * ======================================================
           * Marketing Director
           * ======================================================
           *
           * Actual BrandSync commission recipient.
           */

          marketingDirector:
            serializedMarketingDirector,

          /*
           * ======================================================
           * Coupon
           * ======================================================
           */

          coupon: coupon
            ? {
                id: coupon.id,
                code: coupon.code,
                marketingId:
                  coupon.marketingId ||
                  null,
                marketingCode:
                  coupon.marketingCode ||
                  null,
              }
            : null,

          /*
           * ======================================================
           * Coupon Owner
           * ======================================================
           */

          couponMarketer:
            serializedCouponMarketer,

          /*
           * ======================================================
           * Marketing Source
           * ======================================================
           */

          marketingSource,

          /*
           * ======================================================
           * Admin UI Fields
           * ======================================================
           */

          marketingPerson:
            referralMarketer?.name ||
            null,

          marketingPersonId:
            referralMarketer?.id ||
            null,

          marketingPersonRole:
            referralMarketer?.role ||
            null,

          marketingDirectorName:
            marketingDirector?.name ||
            null,

          marketingDirectorId:
            marketingDirector?.id ||
            null,

          /*
           * ======================================================
           * Coupon UI Fields
           * ======================================================
           */

          couponCode:
            coupon?.code ||
            biz.couponCode ||
            null,

          couponMarketingPerson:
            couponMarketer?.name ||
            null,

          couponMarketingPersonRole:
            couponMarketer?.role ||
            null,

          /*
           * ======================================================
           * Commission
           * ======================================================
           */

          commissionPercentage,

          commissionAmount:
            Number(
              commissionAmount
            ),
        };
      }
    );

    /*
     * ------------------------------------------------------------
     * 10. Response
     * ------------------------------------------------------------
     */

    return NextResponse.json(
      data,
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "Get Businesses API Error:",
      error
    );

    return NextResponse.json(
      {
        message:
          error?.message ||
          "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}