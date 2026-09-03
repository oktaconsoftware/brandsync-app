import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, plans } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   CALCULATE PLAN PRICES

   MASTER PRICE:
   6 Months

   Discounts come from Admin Plans page.

   Example:
   6 Months = ₹2994
   Yearly   = 5% OFF
   2 Years  = 15% OFF
   3 Years  = 20% OFF
========================================================= */

function calculatePlanPrices(basePrice, discounts) {
  const base = Math.round(Number(basePrice));

  const safeDiscounts = {
    halfyearly: Number(discounts?.halfyearly ?? 0),
    yearly: Number(discounts?.yearly ?? 5),
    biennial: Number(discounts?.biennial ?? 15),
    triennial: Number(discounts?.triennial ?? 20),
  };

  return {
    halfyearlyPrice: base,

    yearlyPrice: Math.round(
      base * 2 * (1 - safeDiscounts.yearly / 100)
    ),

    biennialPrice: Math.round(
      base * 4 * (1 - safeDiscounts.biennial / 100)
    ),

    triennialPrice: Math.round(
      base * 6 * (1 - safeDiscounts.triennial / 100)
    ),
  };
}

/* =========================================================
   VALIDATE DISCOUNTS
========================================================= */

function validateDiscounts(discounts) {
  const normalized = {
    halfyearly: Number(discounts?.halfyearly ?? 0),
    yearly: Number(discounts?.yearly ?? 5),
    biennial: Number(discounts?.biennial ?? 15),
    triennial: Number(discounts?.triennial ?? 20),
  };

  for (const [key, value] of Object.entries(normalized)) {
    if (
      !Number.isFinite(value) ||
      value < 0 ||
      value > 100
    ) {
      return {
        valid: false,
        message: `${key} discount must be between 0% and 100%.`,
      };
    }
  }

  // 6-month plan is always the master/base price
  normalized.halfyearly = 0;

  return {
    valid: true,
    discounts: normalized,
  };
}

/* =========================================================
   POST
========================================================= */

export async function POST(request) {
  try {
    /* =====================================================
       1. READ REQUEST BODY
    ===================================================== */

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request body.",
        },
        { status: 400 }
      );
    }

    const {
      planId,
      interval,
      adminPassword,
      price,
      discounts,
    } = body || {};

    /* =====================================================
       2. REQUIRED FIELDS
    ===================================================== */

    if (
      planId === undefined ||
      planId === null ||
      !interval ||
      !adminPassword ||
      price === undefined ||
      price === null
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Plan ID, billing interval, 6 Months price and admin password are required.",
        },
        { status: 400 }
      );
    }

    /* =====================================================
       3. VALIDATE PLAN ID
    ===================================================== */

    const numericPlanId = Number(planId);

    if (
      !Number.isInteger(numericPlanId) ||
      numericPlanId <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid plan ID.",
        },
        { status: 400 }
      );
    }

    /* =====================================================
       4. ONLY HALF-YEARLY IS MASTER PRICE
    ===================================================== */

    const normalizedInterval = String(interval)
      .trim()
      .toLowerCase();

    if (normalizedInterval !== "halfyearly") {
      return NextResponse.json(
        {
          success: false,
          message:
            "Only the 6 Months base price can be edited. Other plan prices are automatically calculated.",
        },
        { status: 400 }
      );
    }

    /* =====================================================
       5. VALIDATE BASE PRICE
    ===================================================== */

    const basePrice = Number(price);

    if (
      !Number.isFinite(basePrice) ||
      basePrice <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid 6 Months price.",
        },
        { status: 400 }
      );
    }

    const roundedBasePrice = Math.round(basePrice);

    /* =====================================================
       6. VALIDATE DISCOUNTS
    ===================================================== */

    const discountValidation =
      validateDiscounts(discounts);

    if (!discountValidation.valid) {
      return NextResponse.json(
        {
          success: false,
          message: discountValidation.message,
        },
        { status: 400 }
      );
    }

    const finalDiscounts =
      discountValidation.discounts;

    /* =====================================================
       7. FIND ADMIN USER
    ===================================================== */

    const [admin] = await db
      .select({
        id: users.id,
        role: users.role,
        passwordHash: users.passwordHash,
      })
      .from(users)
      .where(eq(users.role, "admin"))
      .limit(1);

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Admin user not found.",
        },
        { status: 404 }
      );
    }

    /* =====================================================
       8. VERIFY ADMIN PASSWORD
    ===================================================== */

    if (!admin.passwordHash) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Admin password authentication is not available.",
        },
        { status: 401 }
      );
    }

    const passwordValid = await bcrypt.compare(
      String(adminPassword),
      admin.passwordHash
    );

    if (!passwordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid admin password.",
        },
        { status: 401 }
      );
    }

    /* =====================================================
       9. FIND PLAN
    ===================================================== */

    const [existingPlan] = await db
      .select({
        id: plans.id,
        planName: plans.planName,
        halfyearlyPrice: plans.halfyearlyPrice,
        yearlyPrice: plans.yearlyPrice,
        biennialPrice: plans.biennialPrice,
        triennialPrice: plans.triennialPrice,
        isActive: plans.isActive,
      })
      .from(plans)
      .where(eq(plans.id, numericPlanId))
      .limit(1);

    if (!existingPlan) {
      return NextResponse.json(
        {
          success: false,
          message: "Plan not found.",
        },
        { status: 404 }
      );
    }

    /* =====================================================
       10. CALCULATE ALL PLAN PRICES
    ===================================================== */

    const calculatedPrices =
      calculatePlanPrices(
        roundedBasePrice,
        finalDiscounts
      );

    /* =====================================================
       11. UPDATE DATABASE

       Only final prices are stored in plans table.

       6 Months = base price
       1 Year   = calculated
       2 Years  = calculated
       3 Years  = calculated
    ===================================================== */

    const [updatedPlan] = await db
      .update(plans)
      .set({
        halfyearlyPrice:
          calculatedPrices.halfyearlyPrice,

        yearlyPrice:
          calculatedPrices.yearlyPrice,

        biennialPrice:
          calculatedPrices.biennialPrice,

        triennialPrice:
          calculatedPrices.triennialPrice,

        updatedAt: new Date(),
      })
      .where(eq(plans.id, numericPlanId))
      .returning({
        id: plans.id,
        planName: plans.planName,
        halfyearlyPrice: plans.halfyearlyPrice,
        yearlyPrice: plans.yearlyPrice,
        biennialPrice: plans.biennialPrice,
        triennialPrice: plans.triennialPrice,
        updatedAt: plans.updatedAt,
      });

    if (!updatedPlan) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Plan prices could not be updated.",
        },
        { status: 500 }
      );
    }

    /* =====================================================
       12. LOG
    ===================================================== */

    console.log("BRANDSYNC PRICING UPDATED", {
      adminId: admin.id,

      planId: numericPlanId,

      basePrice: roundedBasePrice,

      oldPrices: {
        halfyearly:
          existingPlan.halfyearlyPrice,
        yearly:
          existingPlan.yearlyPrice,
        biennial:
          existingPlan.biennialPrice,
        triennial:
          existingPlan.triennialPrice,
      },

      newPrices: calculatedPrices,

      discounts: finalDiscounts,
    });

    /* =====================================================
       13. RESPONSE
    ===================================================== */

    return NextResponse.json(
      {
        success: true,

        message:
          "Pricing updated successfully.",

        plan: updatedPlan,

        pricing: {
          baseMonthlyPrice: 499,

          discounts: finalDiscounts,

          prices: calculatedPrices,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(
      "UPDATE_PLAN_API_ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message ||
          "Server error while updating plan prices.",
      },
      { status: 500 }
    );
  }
}