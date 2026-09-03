import { db } from "@/db";
import { businesses, subscriptions, payments, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import bcrypt from "bcryptjs";

function normalizeDate(val) {
  if (!val) return "";
  if (typeof val === "string" && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
    return val;
  }
  try {
    const d = new Date(val);
    if (isNaN(d.getTime())) return "";
    const year = d.getUTCFullYear();
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  } catch (e) {
    return "";
  }
}

export async function POST(req) {
  // 1. Authenticate Session
  const session = await auth();
  if (!session || !session.user || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { id } = body;

    const businessId = parseInt(id, 10);
    if (isNaN(businessId) || businessId <= 0) {
      return NextResponse.json({ error: "Invalid business ID" }, { status: 400 });
    }

    // 2. Fetch existing business record
    const [existingBusiness] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.id, businessId))
      .limit(1);

    if (!existingBusiness) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    // 3. Fetch existing subscription & payment records
    const [existingSub] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, existingBusiness.userId))
      .limit(1);

    const [existingPayment] = await db
      .select()
      .from(payments)
      .where(eq(payments.userId, existingBusiness.userId))
      .orderBy(desc(payments.createdAt))
      .limit(1);

    // 4. Extract original sensitive values
    const origBillingCycle = (existingSub?.billingCycle || "monthly").toLowerCase();
    const origPeriodStart = normalizeDate(existingSub?.currentPeriodStart || existingBusiness.createdAt);
    const origPeriodEnd = normalizeDate(existingSub?.currentPeriodEnd);
    const origSubStatus = (existingSub?.status || (existingBusiness.isOnboarded ? "active" : "inactive")).toLowerCase();
    const origPayStatus = (existingPayment?.status || existingBusiness.paymentStatus || "pending").toLowerCase();
    const origPayGateway = existingPayment?.paymentGateway || existingSub?.paymentGateway || "CASH_MODE";

    // Extract incoming sensitive values from request body
    const currBillingCycle = body.billingCycle ? body.billingCycle.toLowerCase() : origBillingCycle;
    const currPeriodStart = body.currentPeriodStart ? normalizeDate(body.currentPeriodStart) : origPeriodStart;
    const currPeriodEnd = body.currentPeriodEnd ? normalizeDate(body.currentPeriodEnd) : origPeriodEnd;
    const currSubStatus = body.subscriptionStatus ? body.subscriptionStatus.toLowerCase() : origSubStatus;
    const currPayStatus = body.paymentStatus ? body.paymentStatus.toLowerCase() : origPayStatus;
    const currPayGateway = body.paymentGateway ? body.paymentGateway : origPayGateway;

    // 5. Detect sensitive changes
    const isSensitiveChanged =
      origBillingCycle !== currBillingCycle ||
      origPeriodStart !== currPeriodStart ||
      origPeriodEnd !== currPeriodEnd ||
      origSubStatus !== currSubStatus ||
      origPayStatus !== currPayStatus ||
      origPayGateway !== currPayGateway;

    // 6. If sensitive change detected, verify admin password
    if (isSensitiveChanged) {
      const { adminPassword } = body;
      if (!adminPassword || typeof adminPassword !== "string" || !adminPassword.trim()) {
        return NextResponse.json(
          { error: "Admin password is required to modify payment or subscription details" },
          { status: 400 }
        );
      }

      // Fetch current admin user record to verify password hash
      const [adminUser] = await db
        .select()
        .from(users)
        .where(eq(users.id, session.user.id))
        .limit(1);

      if (!adminUser || !adminUser.passwordHash) {
        return NextResponse.json(
          { error: "Admin verification failed" },
          { status: 403 }
        );
      }

      const isValidPassword = await bcrypt.compare(adminPassword.trim(), adminUser.passwordHash);
      if (!isValidPassword) {
        return NextResponse.json(
          { error: "Incorrect password. Changes were not saved." },
          { status: 401 }
        );
      }
    }

    // 7. Execute updates inside a database transaction
    await db.transaction(async (tx) => {
      // Build update object for businesses table
      const bizUpdateObj = {
        updatedAt: new Date(),
      };

      const validBizFields = [
        "businessName",
        "ownerName",
        "category",
        "businessType",
        "description",
        "logoUrl",
        "whatsappNumber",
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
        "openTime",
        "closeTime",
        "isPrinting",
        "isEncoded",
        "isOnboarded",
        "shippingStatus",
        "paymentStatus",
      ];

      for (const key of validBizFields) {
        if (body[key] !== undefined) {
          bizUpdateObj[key] = body[key];
        }
      }

      // Sync paymentStatus with incoming currPayStatus
      bizUpdateObj.paymentStatus = currPayStatus;

      // Update business row
      await tx
        .update(businesses)
        .set(bizUpdateObj)
        .where(eq(businesses.id, businessId));

      // Handle Subscription row update or insert
      let subId = existingSub?.id;
      const subStart = body.currentPeriodStart ? new Date(body.currentPeriodStart) : (existingSub?.currentPeriodStart || new Date());
      const subEnd = body.currentPeriodEnd ? new Date(body.currentPeriodEnd) : (existingSub?.currentPeriodEnd || new Date());

      if (existingSub) {
        await tx
          .update(subscriptions)
          .set({
            billingCycle: currBillingCycle,
            currentPeriodStart: subStart,
            currentPeriodEnd: subEnd,
            status: currSubStatus,
            paymentGateway: currPayGateway,
            updatedAt: new Date(),
          })
          .where(eq(subscriptions.id, existingSub.id));
      } else {
        const [insertedSub] = await tx
          .insert(subscriptions)
          .values({
            userId: existingBusiness.userId,
            planType: body.planType || "SMART PLAN",
            billingCycle: currBillingCycle,
            paymentGateway: currPayGateway,
            gatewaySubscriptionId: `SUB_ADMIN_${businessId}_${Date.now()}`,
            status: currSubStatus,
            currentPeriodStart: subStart,
            currentPeriodEnd: subEnd,
            createdAt: new Date(),
            updatedAt: new Date(),
          })
          .returning();
        subId = insertedSub.id;
      }

      // Handle Payment row update or insert
      if (existingPayment) {
        await tx
          .update(payments)
          .set({
            paymentGateway: currPayGateway,
            status: currPayStatus,
            subscriptionId: subId || existingPayment.subscriptionId,
            updatedAt: new Date(),
          })
          .where(eq(payments.id, existingPayment.id));
      } else {
        await tx
          .insert(payments)
          .values({
            userId: existingBusiness.userId,
            subscriptionId: subId || null,
            paymentGateway: currPayGateway,
            gatewayOrderId: `ORD_ADMIN_${businessId}_${Date.now()}`,
            gatewayPaymentId: `PAY_ADMIN_${businessId}_${Date.now()}`,
            amount: 499,
            currency: "INR",
            status: currPayStatus,
            createdAt: new Date(),
            updatedAt: new Date(),
          });
      }
    });

    revalidatePath("/dashboard");
    revalidatePath("/admin");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ error: "failed to sync database" }, { status: 500 });
  }
}