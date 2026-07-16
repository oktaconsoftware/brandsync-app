import crypto from "crypto";
import { auth } from "@/auth";
import { db } from "@/db";
import { subscriptions, businesses, payments } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    
    const userId = session.user.id;
    const body = await req.json();
    
    const { razorpay_payment_id, razorpay_subscription_id, razorpay_signature } = body;

    // 1. VERIFY RAZORPAY SIGNATURE (Security Check)
    const text = razorpay_payment_id + "|" + razorpay_subscription_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(text)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    // 2. SIGNATURE VALID: UPSERT SUBSCRIPTIONS TABLE
    await db.insert(subscriptions)
      .values({
        userId: userId,
        planType: "basic", 
        billingCycle: "yearly", // Default fallback if they somehow bypassed selection
        paymentGateway: "razorpay",
        gatewaySubscriptionId: razorpay_subscription_id,
        status: "active", // ✅ REAL PAYMENT SUCCESS
      })
      .onConflictDoUpdate({
        target: subscriptions.userId,
        set: {
          paymentGateway: "razorpay",
          gatewaySubscriptionId: razorpay_subscription_id,
          status: "active", // ✅ FLIP TO ACTIVE
          updatedAt: new Date(),
        }
      });

    // 3. UPSERT PAYMENTS TABLE (Tracks the actual transaction ID)
    await db.insert(payments)
      .values({
        userId: userId,
        paymentId: razorpay_payment_id,
        amount: 0, // You can dynamically pass the real amount here later if needed
        status: "paid", // ✅ PAID
      })
      .onConflictDoUpdate({
        target: payments.userId,
        set: {
          paymentId: razorpay_payment_id,
          status: "paid", // ✅ FLIP TO PAID
          createdAt: new Date(),
        }
      });

    // 4. SYNC BUSINESS TABLE 
    await db.update(businesses)
      .set({ paymentStatus: "active" })
      .where(eq(businesses.userId, userId));

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("VERIFICATION_ERROR:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}