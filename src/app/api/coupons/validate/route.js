import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { coupons, marketers } from "@/db/schema";

export const dynamic = "force-dynamic";

function normalizeCode(value) {
  return typeof value === "string"
    ? value.trim().toUpperCase()
    : "";
}

function roundMoney(value) {
  return Math.round(
    (Number(value) + Number.EPSILON) * 100
  ) / 100;
}

export async function POST(request) {
  try {
    const body = await request.json();

    const code = normalizeCode(body?.code);

    const amount = Number(body?.amount);

    /*
    |--------------------------------------------------------------------------
    | Basic validation
    |--------------------------------------------------------------------------
    */

    if (!code) {
      return NextResponse.json(
        {
          valid: false,
          error: "Coupon code is required.",
        },
        { status: 400 }
      );
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        {
          valid: false,
          error: "Valid purchase amount is required.",
        },
        { status: 400 }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | Find coupon
    |--------------------------------------------------------------------------
    */

    const [coupon] = await db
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
      })
      .from(coupons)
      .where(eq(coupons.code, code))
      .limit(1);

    if (!coupon) {
      return NextResponse.json(
        {
          valid: false,
          error: "Invalid coupon code.",
        },
        { status: 404 }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | Coupon status
    |--------------------------------------------------------------------------
    */

    if (coupon.status !== "active") {
      return NextResponse.json(
        {
          valid: false,
          error: "This coupon is inactive.",
        },
        { status: 400 }
      );
    }

    const now = new Date();

    if (
      coupon.validFrom &&
      now < new Date(coupon.validFrom)
    ) {
      return NextResponse.json(
        {
          valid: false,
          error: "This coupon is not active yet.",
        },
        { status: 400 }
      );
    }

    if (
      coupon.validUntil &&
      now > new Date(coupon.validUntil)
    ) {
      return NextResponse.json(
        {
          valid: false,
          error: "This coupon has expired.",
        },
        { status: 400 }
      );
    }

    if (
      coupon.usageLimit !== null &&
      coupon.usedCount >= coupon.usageLimit
    ) {
      return NextResponse.json(
        {
          valid: false,
          error:
            "This coupon has reached its usage limit.",
        },
        { status: 400 }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | Get marketer who owns the coupon
    |--------------------------------------------------------------------------
    */

    const [marketer] = await db
      .select({
        id: marketers.id,
        name: marketers.name,
        email: marketers.email,
        role: marketers.role,
        parentId: marketers.parentId,
        marketingCode: marketers.marketingCode,
      })
      .from(marketers)
      .where(
        eq(marketers.id, coupon.marketingId)
      )
      .limit(1);

    if (!marketer) {
      return NextResponse.json(
        {
          valid: false,
          error:
            "The marketer associated with this coupon could not be found.",
        },
        { status: 400 }
      );
    }

    /*
    |--------------------------------------------------------------------------
    | Calculate discount
    |--------------------------------------------------------------------------
    */

    const discountValue = Number(
      coupon.discountValue || 0
    );

    let discountAmount = 0;

    if (coupon.discountType === "percentage") {
      discountAmount =
        (amount * discountValue) / 100;

      if (
        coupon.maxDiscountAmount !== null &&
        coupon.maxDiscountAmount !== undefined
      ) {
        const maxDiscount = Number(
          coupon.maxDiscountAmount
        );

        if (
          Number.isFinite(maxDiscount) &&
          maxDiscount > 0
        ) {
          discountAmount = Math.min(
            discountAmount,
            maxDiscount
          );
        }
      }
    } else if (coupon.discountType === "fixed") {
      discountAmount = discountValue;
    }

    /*
    * Never allow discount greater than order value.
    */
    discountAmount = Math.min(
      discountAmount,
      amount
    );

    discountAmount = roundMoney(
      discountAmount
    );

    const finalAmount = roundMoney(
      amount - discountAmount
    );

    return NextResponse.json({
      valid: true,

      coupon: {
        id: coupon.id,
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue:
          Number(coupon.discountValue || 0),
        maxDiscountAmount:
          coupon.maxDiscountAmount !== null
            ? Number(
                coupon.maxDiscountAmount
              )
            : null,

        usageLimit: coupon.usageLimit,
        usedCount: coupon.usedCount,

        validFrom: coupon.validFrom,
        validUntil: coupon.validUntil,
        status: coupon.status,
      },

      /*
      |--------------------------------------------------------------------------
      | IMPORTANT ATTRIBUTION
      |--------------------------------------------------------------------------
      */
      marketer: {
        id: marketer.id,
        name: marketer.name,
        email: marketer.email,
        role: marketer.role,
        parentId: marketer.parentId,
        marketingCode:
          marketer.marketingCode ||
          coupon.marketingCode ||
          null,
      },

      marketingId: marketer.id,

      marketingCode:
        marketer.marketingCode ||
        coupon.marketingCode ||
        null,

      originalAmount: roundMoney(amount),
      discountAmount,
      finalAmount,
    });
  } catch (error) {
    console.error(
      "VALIDATE_COUPON_ERROR:",
      error
    );

    return NextResponse.json(
      {
        valid: false,
        error: "Failed to validate coupon.",
        details:
          process.env.NODE_ENV === "development"
            ? error?.message
            : undefined,
      },
      { status: 500 }
    );
  }
}