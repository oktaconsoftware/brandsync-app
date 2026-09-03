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

import { db } from "@/db";
import {
  businesses,
  users,
  subscriptions,
  payments,
} from "@/db/schema";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { desc, eq, and } from "drizzle-orm";

export async function GET() {
  try {
    // -----------------------------------------
    // 1. Check admin authentication
    // -----------------------------------------
    const session = await auth();

    if (!session || session.user?.role !== "admin") {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 403 }
      );
    }

    // -----------------------------------------
    // 2. Get ONLY businesses whose user role = owner
    // -----------------------------------------
    const allBusinesses = await db
      .select({
        // =========================
        // BUSINESS FIELDS
        // =========================
        id: businesses.id,
        userId: businesses.userId,
        slug: businesses.slug,
        updatedAt: businesses.updatedAt,
        marketingCode: businesses.marketingCode,
        brandColor: businesses.brandColor,
        businessName: businesses.businessName,
        ownerName: businesses.ownerName,
        categoryId: businesses.categoryId,
        subcategoryIds: businesses.subcategoryIds,
        businessType: businesses.businessType,
        description: businesses.description,
        logoUrl: businesses.logoUrl,
        businessPhone: businesses.businessPhone,
        emailAddress: businesses.emailAddress,
        instagramUrl: businesses.instagramUrl,
        facebookUrl: businesses.facebookUrl,
        websiteUrl: businesses.websiteUrl,
        shippingAddress: businesses.shippingAddress,
        city: businesses.city,
        state: businesses.state,
        shippingPincode: businesses.shippingPincode,
        googleMapsUrl: businesses.googleMapsUrl,
        googleReviewUrl: businesses.googleReviewUrl,
        autoKeywords: businesses.autoKeywords,
        aiKeywordSuggestions: businesses.aiKeywordSuggestions,
        openTime: businesses.openTime,
        closeTime: businesses.closeTime,
        isOnboarded: businesses.isOnboarded,
        shippingStatus: businesses.shippingStatus,
        isVerified: businesses.isVerified,
        googlePlaceId: businesses.googlePlaceId,
        createdAt: businesses.createdAt,
        paymentStatus: businesses.paymentStatus,

        // =========================
        // USER FIELDS
        // =========================
        userName: users.name,
        userEmail: users.email,
        userImage: users.image,
        userRole: users.role,
        userCreatedAt: users.createdAt,
        emailVerified: users.emailVerified,
      })
      .from(businesses)
      .innerJoin(users, eq(businesses.userId, users.id))
      .where(eq(users.role, "owner"))
      .orderBy(desc(businesses.createdAt));

    // -----------------------------------------
    // 3. Get subscriptions for these owners
    // -----------------------------------------
    const allSubs = await db
      .select()
      .from(subscriptions);

    // -----------------------------------------
    // 4. Get payments
    // -----------------------------------------
    const allPayments = await db
      .select()
      .from(payments)
      .orderBy(desc(payments.createdAt));

    // -----------------------------------------
    // 5. Build subscription map
    //    Keep latest subscription for each user
    // -----------------------------------------
    const subsMap = new Map();

    for (const sub of allSubs) {
      if (!sub.userId) continue;

      if (!subsMap.has(sub.userId)) {
        subsMap.set(sub.userId, sub);
      }
    }

    // -----------------------------------------
    // 6. Build payment map
    //    Since payments are already ordered DESC,
    //    first payment = latest payment
    // -----------------------------------------
    const paymentsMap = new Map();

    for (const payment of allPayments) {
      if (!payment.userId) continue;

      if (!paymentsMap.has(payment.userId)) {
        paymentsMap.set(payment.userId, payment);
      }
    }

    // -----------------------------------------
    // 7. Combine business + subscription + payment
    // -----------------------------------------
    const data = allBusinesses.map((biz) => {
      const sub = subsMap.get(biz.userId) || null;
      const pay = paymentsMap.get(biz.userId) || null;

      // -------------------------
      // Payment amount
      // -------------------------
      let amount = pay?.amount ?? null;

      // Handle paise -> rupees if needed
      if (typeof amount === "number" && amount > 100000) {
        amount = Math.round(amount / 100);
      }

      // -------------------------
      // Billing cycle
      // -------------------------
      let detectedCycle = sub?.billingCycle || null;

      if (!detectedCycle) {
        if (amount === 499 || amount === 49900) {
          detectedCycle = "monthly";
        } else if (amount === 1422 || amount === 142200) {
          detectedCycle = "quarterly";
        } else if (amount === 2695 || amount === 269500) {
          detectedCycle = "halfyearly";
        } else if (amount === 5090 || amount === 509000) {
          detectedCycle = "yearly";
        } else {
          detectedCycle = "monthly";
        }
      }

      // -------------------------
      // Subscription dates
      // -------------------------
      const currentPeriodStart =
        sub?.currentPeriodStart ||
        pay?.createdAt ||
        biz.createdAt ||
        null;

      const currentPeriodEnd =
        sub?.currentPeriodEnd || null;

      // -------------------------
      // Subscription status
      // -------------------------
      const subscriptionStatus =
        sub?.status ||
        (biz.isOnboarded ? "active" : "inactive");

      return {
        ...biz,

        // Subscription
        planType: sub?.planType || "SMART PLAN",
        billingCycle: detectedCycle,
        subscriptionStatus,
        currentPeriodStart,
        currentPeriodEnd,

        // Payment
        paidAmount: amount,
        paymentGateway: pay?.paymentGateway || null,
        gatewayPaymentId: pay?.gatewayPaymentId || null,

        // Useful direct payment status
        paymentRecordStatus: pay?.status || null,
        paymentCreatedAt: pay?.createdAt || null,
      };
    });

    return NextResponse.json(data);
  } catch (error) {
    console.error("Get Businesses API Error:", error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}