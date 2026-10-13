import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

export async function POST(request, { params }) {
  try {
    // 1. Verify the signed-in user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Please sign in again." },
        { status: 401 }
      );
    }

    // 2. Verify the administrator role from the database
    const [admin] = await db
      .select({
        id: users.id,
        role: users.role,
      })
      .from(users)
      .where(eq(users.id, session.user.id))
      .limit(1);

    if (!admin || admin.role !== "admin") {
      return NextResponse.json(
        { error: "Administrator access required." },
        { status: 403 }
      );
    }

    // 3. Validate business ID
    const routeParams = await params;
    const businessId = Number(routeParams?.id);

    if (
      !Number.isSafeInteger(businessId) ||
      businessId <= 0
    ) {
      return NextResponse.json(
        { error: "Invalid business ID." },
        { status: 400 }
      );
    }

    // 4. Read the new password
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const newPassword = body?.newPassword;

    if (
      typeof newPassword !== "string" ||
      newPassword.trim().length < 8 ||
      newPassword.length > 128
    ) {
      return NextResponse.json(
        {
          error:
            "Enter a new password containing at least 8 characters and no more than 128 characters.",
        },
        { status: 400 }
      );
    }

    // 5. Find the business
    const [business] = await db
      .select({
        id: businesses.id,
        userId: businesses.userId,
        businessName: businesses.businessName,
      })
      .from(businesses)
      .where(eq(businesses.id, businessId))
      .limit(1);

    if (!business) {
      return NextResponse.json(
        { error: "Business not found." },
        { status: 404 }
      );
    }

    // 6. Find the linked owner account
    const [owner] = await db
      .select({
        id: users.id,
        role: users.role,
      })
      .from(users)
      .where(eq(users.id, business.userId))
      .limit(1);

    if (!owner) {
      return NextResponse.json(
        { error: "Business owner account not found." },
        { status: 404 }
      );
    }

    // Only reset accounts with the owner role
    if (owner.role !== "owner") {
      return NextResponse.json(
        {
          error:
            "The selected business is not linked to an owner account.",
        },
        { status: 400 }
      );
    }

    // 7. Hash the new password before saving
    const passwordHash = await bcrypt.hash(newPassword, 12);

    await db
      .update(users)
      .set({
        passwordHash,
      })
      .where(eq(users.id, owner.id));

    // 8. Return success without exposing the password or hash
    return NextResponse.json(
      {
        success: true,
        message: "Business owner password updated successfully.",
        businessId: business.id,
        businessName: business.businessName,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Owner password reset failed:", error);

    return NextResponse.json(
      { error: "Failed to update the business owner password." },
      { status: 500 }
    );
  }
}