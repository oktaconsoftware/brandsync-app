import { db } from "@/db";
import { businesses, subscriptions, payments } from "@/db/schema";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { desc } from "drizzle-orm";

export async function GET() {
  const session = await auth();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 403 });
  }

  try {
    const allBusinesses = await db
      .select()
      .from(businesses)
      .orderBy(desc(businesses.createdAt));

    const allSubs = await db.select().from(subscriptions);
    const allPayments = await db
      .select()
      .from(payments)
      .orderBy(desc(payments.createdAt));

    const subsMap = new Map();
    allSubs.forEach((s) => {
      if (s.userId && !subsMap.has(s.userId)) {
        subsMap.set(s.userId, s);
      }
    });

    const paymentsMap = new Map();
    allPayments.forEach((p) => {
      if (p.userId && !paymentsMap.has(p.userId)) {
        paymentsMap.set(p.userId, p);
      }
    });

    const data = allBusinesses.map((biz) => {
      const sub = subsMap.get(biz.userId) || {};
      const pay = paymentsMap.get(biz.userId) || {};

      let amount = pay.amount;
      if (amount && amount > 100000) {
        amount = Math.round(amount / 100);
      }

      let detectedCycle = sub.billingCycle;
      if (!detectedCycle) {
        if (amount === 499 || amount === 49900) detectedCycle = "monthly";
        else if (amount === 1422 || amount === 142200) detectedCycle = "quarterly";
        else if (amount === 2695 || amount === 269500) detectedCycle = "halfyearly";
        else if (amount === 5090 || amount === 509000) detectedCycle = "yearly";
        else detectedCycle = "monthly";
      }

      return {
        ...biz,
        planType: sub.planType || biz.planTier || "SMART PLAN",
        billingCycle: detectedCycle,
        subscriptionStatus: sub.status || (biz.isOnboarded ? "active" : "inactive"),
        currentPeriodStart: sub.currentPeriodStart || pay.createdAt || biz.createdAt,
        currentPeriodEnd: sub.currentPeriodEnd || null,
        paidAmount: amount || 499,
        paymentGateway: pay.paymentGateway || "Online",
        gatewayPaymentId: pay.gatewayPaymentId || null,
      };
    });

    return NextResponse.json(data);
  } catch (error) {
    console.error("Get Businesses API Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}