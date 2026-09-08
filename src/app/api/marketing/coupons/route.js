import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";

import { auth } from "@/auth";
import { db } from "@/db";
import { coupons, marketers } from "@/db/schema";

export const dynamic = "force-dynamic";

function normalizeCode(value) {
  return typeof value === "string"
    ? value.trim().toUpperCase()
    : "";
}

function parseNumber(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

function parseDate(value) {
  if (!value) {
    return null;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

async function getCurrentMarketer() {
  const session = await auth();

  if (!session?.user?.id) {
    return {
      session: null,
      marketer: null,
      error: NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      ),
    };
  }

  const userId = session.user.id;

  const [marketer] = await db
    .select({
      id: marketers.id,
      userId: marketers.userId,
      name: marketers.name,
      email: marketers.email,
      role: marketers.role,
      parentId: marketers.parentId,
      marketingCode: marketers.marketingCode,
      onboarded: marketers.onboarded,
      profitSharingPercentage:
        marketers.profitSharingPercentage,
      maxDiscountPercentage:
        marketers.maxDiscountPercentage,
    })
    .from(marketers)
    .where(eq(marketers.userId, userId))
    .limit(1);

  if (!marketer) {
    return {
      session,
      marketer: null,
      error: NextResponse.json(
        { error: "Marketing profile not found." },
        { status: 404 }
      ),
    };
  }

  return {
    session,
    marketer,
    error: null,
  };
}

/*
|--------------------------------------------------------------------------
| GET /api/marketing/coupons
|--------------------------------------------------------------------------
| Returns coupons created by the currently logged-in marketer.
*/
export async function GET() {
  try {
    const { marketer, error } =
      await getCurrentMarketer();

    if (error) {
      return error;
    }

    const marketerCoupons = await db
      .select({
        id: coupons.id,
        code: coupons.code,
        marketingId: coupons.marketingId,
        marketingCode: coupons.marketingCode,
        discountType: coupons.discountType,
        discountValue: coupons.discountValue,
        maxDiscountAmount:
          coupons.maxDiscountAmount,
        usageLimit: coupons.usageLimit,
        usedCount: coupons.usedCount,
        validFrom: coupons.validFrom,
        validUntil: coupons.validUntil,
        status: coupons.status,
        createdAt: coupons.createdAt,
        updatedAt: coupons.updatedAt,
      })
      .from(coupons)
      .where(
        eq(coupons.marketingId, marketer.id)
      )
      .orderBy(coupons.createdAt);

    return NextResponse.json({
      success: true,
      coupons: marketerCoupons,
    });
  } catch (error) {
    console.error(
      "GET_MARKETING_COUPONS_ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to load coupons.",
        details:
          process.env.NODE_ENV === "development"
            ? error?.message
            : undefined,
      },
      { status: 500 }
    );
  }
}

/*
|--------------------------------------------------------------------------
| POST /api/marketing/coupons
|--------------------------------------------------------------------------
| Creates a coupon for the currently logged-in marketer.
|
| marketingId + marketingCode ALWAYS come from the database.
| They are never trusted from the frontend.
*/
export async function POST(request) {
  try {
    const { marketer, error } =
      await getCurrentMarketer();

    if (error) {
      return error;
    }

    const body = await request.json();

    const code = normalizeCode(body?.code);

    const discountType =
      typeof body?.discountType === "string"
        ? body.discountType.trim().toLowerCase()
        : "percentage";

    const discountValue = parseNumber(
      body?.discountValue
    );

    const maxDiscountAmount = parseNumber(
      body?.maxDiscountAmount
    );

    const usageLimit = parseNumber(
      body?.usageLimit
    );

    const validFrom = parseDate(body?.validFrom);
    const validUntil = parseDate(body?.validUntil);

    /*
    |--------------------------------------------------------------------------
    | Validation
    |--------------------------------------------------------------------------
    */

    if (!code) {
      return NextResponse.json(
        { error: "Coupon code is required." },
        { status: 400 }
      );
    }

    if (!/^[A-Z0-9_-]{3,50}$/.test(code)) {
      return NextResponse.json(
        {
          error:
            "Coupon code must contain only letters, numbers, hyphens or underscores and be 3-50 characters long.",
        },
        { status: 400 }
      );
    }

    if (
      discountType !== "percentage" &&
      discountType !== "fixed"
    ) {
      return NextResponse.json(
        {
          error:
            "Discount type must be percentage or fixed.",
        },
        { status: 400 }
      );
    }

    if (
      discountValue === null ||
      discountValue <= 0
    ) {
      return NextResponse.json(
        {
          error:
            "Discount value must be greater than 0.",
        },
        { status: 400 }
      );
    }

    /*
     * Use the MD's configured maximum discount
     * when this is a percentage coupon.
     */
    if (
      discountType === "percentage" &&
      discountValue > 100
    ) {
      return NextResponse.json(
        {
          error:
            "Percentage discount cannot be greater than 100%.",
        },
        { status: 400 }
      );
    }

    if (
      usageLimit !== null &&
      (!Number.isInteger(usageLimit) ||
        usageLimit <= 0)
    ) {
      return NextResponse.json(
        {
          error:
            "Usage limit must be a positive whole number.",
        },
        { status: 400 }
      );
    }

    if (
      maxDiscountAmount !== null &&
      maxDiscountAmount <= 0
    ) {
      return NextResponse.json(
        {
          error:
            "Maximum discount amount must be greater than 0.",
        },
        { status: 400 }
      );
    }

    if (
      validFrom &&
      validUntil &&
      validUntil <= validFrom
    ) {
      return NextResponse.json(
        {
          error:
            "Expiry date must be after the start date.",
        },
        { status: 400 }
      );
    }

    /*
     * Check whether this coupon code already exists.
     */
    const [existingCoupon] = await db
      .select({
        id: coupons.id,
      })
      .from(coupons)
      .where(eq(coupons.code, code))
      .limit(1);

    if (existingCoupon) {
      return NextResponse.json(
        {
          error:
            "This coupon code already exists. Please choose another code.",
        },
        { status: 409 }
      );
    }

    /*
     * Create coupon.
     */
    const [createdCoupon] = await db
      .insert(coupons)
      .values({
        code,

        // IMPORTANT:
        // These values come from the authenticated
        // marketer, not the client.
        marketingId: marketer.id,
        marketingCode:
          marketer.marketingCode || null,

        discountType,

        discountValue:
          discountValue.toFixed(2),

        maxDiscountAmount:
          maxDiscountAmount !== null
            ? maxDiscountAmount.toFixed(2)
            : null,

        usageLimit:
          usageLimit !== null
            ? usageLimit
            : null,

        usedCount: 0,

        validFrom,

        validUntil,

        status: "active",
      })
      .returning({
        id: coupons.id,
        code: coupons.code,
        marketingId: coupons.marketingId,
        marketingCode: coupons.marketingCode,
        discountType: coupons.discountType,
        discountValue: coupons.discountValue,
        maxDiscountAmount:
          coupons.maxDiscountAmount,
        usageLimit: coupons.usageLimit,
        usedCount: coupons.usedCount,
        validFrom: coupons.validFrom,
        validUntil: coupons.validUntil,
        status: coupons.status,
        createdAt: coupons.createdAt,
      });

    return NextResponse.json(
      {
        success: true,
        message: "Coupon created successfully.",
        coupon: createdCoupon,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "CREATE_MARKETING_COUPON_ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create coupon.",
        details:
          process.env.NODE_ENV === "development"
            ? error?.message
            : undefined,
      },
      { status: 500 }
    );
  }
}

/*
|--------------------------------------------------------------------------
| PUT /api/marketing/coupons
|--------------------------------------------------------------------------
| Update a coupon owned by the current marketer.
|--------------------------------------------------------------------------
*/
export async function PUT(request) {
  try {
    const { marketer, error } =
      await getCurrentMarketer();

    if (error) {
      return error;
    }

    const body = await request.json();

    const couponId = Number(body?.id);

    if (!Number.isInteger(couponId)) {
      return NextResponse.json(
        { error: "Valid coupon ID is required." },
        { status: 400 }
      );
    }

    const [existingCoupon] = await db
      .select()
      .from(coupons)
      .where(
        and(
          eq(coupons.id, couponId),
          eq(coupons.marketingId, marketer.id)
        )
      )
      .limit(1);

    if (!existingCoupon) {
      return NextResponse.json(
        { error: "Coupon not found." },
        { status: 404 }
      );
    }

    const discountType =
      typeof body?.discountType === "string"
        ? body.discountType.trim().toLowerCase()
        : existingCoupon.discountType;

    const discountValue =
      body?.discountValue !== undefined
        ? parseNumber(body.discountValue)
        : Number(existingCoupon.discountValue);

    const maxDiscountAmount =
      body?.maxDiscountAmount !== undefined
        ? parseNumber(body.maxDiscountAmount)
        : existingCoupon.maxDiscountAmount !== null
          ? Number(existingCoupon.maxDiscountAmount)
          : null;

    const usageLimit =
      body?.usageLimit !== undefined
        ? parseNumber(body.usageLimit)
        : existingCoupon.usageLimit;

    const validFrom =
      body?.validFrom !== undefined
        ? parseDate(body.validFrom)
        : existingCoupon.validFrom;

    const validUntil =
      body?.validUntil !== undefined
        ? parseDate(body.validUntil)
        : existingCoupon.validUntil;

    const status =
      typeof body?.status === "string"
        ? body.status.trim().toLowerCase()
        : existingCoupon.status;

    if (
      discountType !== "percentage" &&
      discountType !== "fixed"
    ) {
      return NextResponse.json(
        {
          error:
            "Discount type must be percentage or fixed.",
        },
        { status: 400 }
      );
    }

    if (
      discountValue === null ||
      discountValue <= 0
    ) {
      return NextResponse.json(
        {
          error:
            "Discount value must be greater than 0.",
        },
        { status: 400 }
      );
    }

    if (
      discountType === "percentage" &&
      discountValue > 100
    ) {
      return NextResponse.json(
        {
          error:
            "Percentage discount cannot be greater than 100%.",
        },
        { status: 400 }
      );
    }

    if (
      usageLimit !== null &&
      (!Number.isInteger(usageLimit) ||
        usageLimit <= 0)
    ) {
      return NextResponse.json(
        {
          error:
            "Usage limit must be a positive whole number.",
        },
        { status: 400 }
      );
    }

    if (
      usageLimit !== null &&
      usageLimit < existingCoupon.usedCount
    ) {
      return NextResponse.json(
        {
          error:
            `Usage limit cannot be less than current usage (${existingCoupon.usedCount}).`,
        },
        { status: 400 }
      );
    }

    if (
      maxDiscountAmount !== null &&
      maxDiscountAmount <= 0
    ) {
      return NextResponse.json(
        {
          error:
            "Maximum discount amount must be greater than 0.",
        },
        { status: 400 }
      );
    }

    if (
      validFrom &&
      validUntil &&
      validUntil <= validFrom
    ) {
      return NextResponse.json(
        {
          error:
            "Expiry date must be after the start date.",
        },
        { status: 400 }
      );
    }

    const [updatedCoupon] = await db
      .update(coupons)
      .set({
        discountType,

        discountValue:
          discountValue.toFixed(2),

        maxDiscountAmount:
          maxDiscountAmount !== null
            ? maxDiscountAmount.toFixed(2)
            : null,

        usageLimit:
          usageLimit !== null
            ? usageLimit
            : null,

        validFrom,
        validUntil,

        status:
          status === "inactive"
            ? "inactive"
            : "active",

        updatedAt: new Date(),
      })
      .where(
        and(
          eq(coupons.id, couponId),
          eq(coupons.marketingId, marketer.id)
        )
      )
      .returning({
        id: coupons.id,
        code: coupons.code,
        marketingId: coupons.marketingId,
        marketingCode: coupons.marketingCode,
        discountType: coupons.discountType,
        discountValue: coupons.discountValue,
        maxDiscountAmount:
          coupons.maxDiscountAmount,
        usageLimit: coupons.usageLimit,
        usedCount: coupons.usedCount,
        validFrom: coupons.validFrom,
        validUntil: coupons.validUntil,
        status: coupons.status,
        updatedAt: coupons.updatedAt,
      });

    return NextResponse.json({
      success: true,
      message: "Coupon updated successfully.",
      coupon: updatedCoupon,
    });
  } catch (error) {
    console.error(
      "UPDATE_MARKETING_COUPON_ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update coupon.",
        details:
          process.env.NODE_ENV === "development"
            ? error?.message
            : undefined,
      },
      { status: 500 }
    );
  }
}

/*
|--------------------------------------------------------------------------
| DELETE /api/marketing/coupons?id=123
|--------------------------------------------------------------------------
*/
export async function DELETE(request) {
  try {
    const { marketer, error } =
      await getCurrentMarketer();

    if (error) {
      return error;
    }

    const { searchParams } =
      new URL(request.url);

    const couponId = Number(
      searchParams.get("id")
    );

    if (!Number.isInteger(couponId)) {
      return NextResponse.json(
        { error: "Valid coupon ID is required." },
        { status: 400 }
      );
    }

    const [existingCoupon] = await db
      .select({
        id: coupons.id,
        usedCount: coupons.usedCount,
      })
      .from(coupons)
      .where(
        and(
          eq(coupons.id, couponId),
          eq(coupons.marketingId, marketer.id)
        )
      )
      .limit(1);

    if (!existingCoupon) {
      return NextResponse.json(
        { error: "Coupon not found." },
        { status: 404 }
      );
    }

    /*
     * Keep historical attribution safe.
     * Once a coupon has been used, deactivate it instead
     * of physically deleting it.
     */
    if (existingCoupon.usedCount > 0) {
      const [deactivatedCoupon] =
        await db
          .update(coupons)
          .set({
            status: "inactive",
            updatedAt: new Date(),
          })
          .where(
            and(
              eq(coupons.id, couponId),
              eq(coupons.marketingId, marketer.id)
            )
          )
          .returning({
            id: coupons.id,
            code: coupons.code,
            status: coupons.status,
          });

      return NextResponse.json({
        success: true,
        deleted: false,
        deactivated: true,
        message:
          "Coupon has previous usage, so it was deactivated instead of deleted.",
        coupon: deactivatedCoupon,
      });
    }

    await db
      .delete(coupons)
      .where(
        and(
          eq(coupons.id, couponId),
          eq(coupons.marketingId, marketer.id)
        )
      );

    return NextResponse.json({
      success: true,
      deleted: true,
      message: "Coupon deleted successfully.",
    });
  } catch (error) {
    console.error(
      "DELETE_MARKETING_COUPON_ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete coupon.",
        details:
          process.env.NODE_ENV === "development"
            ? error?.message
            : undefined,
      },
      { status: 500 }
    );
  }
}