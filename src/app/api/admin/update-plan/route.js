import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, plans } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      planId,
      interval,
      adminPassword,
      monthlyPrice,
      quarterlyPrice,
      halfyearlyPrice,
      yearlyPrice,
      price,
    } = body;

    // --------------------------------------------------
    // 1. Validate required fields
    // --------------------------------------------------

    if (!planId || !interval || !adminPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "Required fields are missing",
        },
        { status: 400 }
      );
    }

    // --------------------------------------------------
    // 2. Find admin user
    // --------------------------------------------------

    const adminResult = await db
      .select()
      .from(users)
      .where(eq(users.role, "admin"))
      .limit(1);

    if (adminResult.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Admin user not found",
        },
        { status: 404 }
      );
    }

    const admin = adminResult[0];

    // --------------------------------------------------
    // 3. Check admin password exists
    // --------------------------------------------------

    if (!admin.passwordHash) {
      return NextResponse.json(
        {
          success: false,
          message: "Admin password authentication is not available",
        },
        { status: 401 }
      );
    }

    // --------------------------------------------------
    // 4. Verify admin password
    // --------------------------------------------------

    const passwordValid = await bcrypt.compare(
      adminPassword,
      admin.passwordHash
    );

    if (!passwordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid admin password",
        },
        { status: 401 }
      );
    }

    // --------------------------------------------------
    // 5. Check whether plan exists
    // --------------------------------------------------

    const existingPlan = await db
      .select()
      .from(plans)
      .where(eq(plans.id, Number(planId)))
      .limit(1);

    if (existingPlan.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Plan not found",
        },
        { status: 404 }
      );
    }

    // --------------------------------------------------
    // 6. Prepare update data
    // --------------------------------------------------

    let updateData = {};

    if (interval === "monthly") {
      const monthly = Number(monthlyPrice);
      const quarterly = Number(quarterlyPrice);
      const halfyearly = Number(halfyearlyPrice);
      const yearly = Number(yearlyPrice);

      if (
        !Number.isFinite(monthly) ||
        monthly < 0 ||
        !Number.isFinite(quarterly) ||
        quarterly < 0 ||
        !Number.isFinite(halfyearly) ||
        halfyearly < 0 ||
        !Number.isFinite(yearly) ||
        yearly < 0
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid price values",
          },
          { status: 400 }
        );
      }

      updateData = {
        monthlyPrice: monthly,
        quarterlyPrice: quarterly,
        halfyearlyPrice: halfyearly,
        yearlyPrice: yearly,
        updatedAt: new Date(),
      };
    } else {
      const newPrice = Number(price);

      if (!Number.isFinite(newPrice) || newPrice < 0) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid price",
          },
          { status: 400 }
        );
      }

      const fieldMap = {
        quarterly: "quarterlyPrice",
        halfyearly: "halfyearlyPrice",
        yearly: "yearlyPrice",
      };

      const field = fieldMap[interval];

      if (!field) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid billing interval",
          },
          { status: 400 }
        );
      }

      updateData = {
        [field]: newPrice,
        updatedAt: new Date(),
      };
    }

    // --------------------------------------------------
    // 7. Update plan
    // --------------------------------------------------

    await db
      .update(plans)
      .set(updateData)
      .where(eq(plans.id, Number(planId)));

    // --------------------------------------------------
    // 8. Success response
    // --------------------------------------------------

    console.log("Plan updated successfully", {
      planId,
      interval,
      adminId: admin.id,
    });

    return NextResponse.json({
      success: true,
      message: "Plan updated successfully",
    });
  } catch (error) {
    console.error("UPDATE PLAN API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 }
    );
  }
}