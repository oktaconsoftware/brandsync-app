import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { users } from "@/db/schema";
import { auth } from "@/auth";

export async function POST(req) {
  try {
    // 1. Get request body
    const body = await req.json();

    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = body;

    // 2. Validate required fields
    if (!currentPassword || !newPassword || !confirmPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "All password fields are required.",
        },
        { status: 400 }
      );
    }

    // 3. Check new password confirmation
    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        {
          success: false,
          message: "New passwords do not match.",
        },
        { status: 400 }
      );
    }

    // 4. Check minimum password length
    if (newPassword.length < 6) {
      return NextResponse.json(
        {
          success: false,
          message: "New password must be at least 6 characters long.",
        },
        { status: 400 }
      );
    }

    // 5. Get logged-in session
    const session = await auth();

    const userEmail = session?.user?.email;

    if (!userEmail) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Please log in again.",
        },
        { status: 401 }
      );
    }

    // 6. Find logged-in user
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, userEmail))
      .limit(1);

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User account not found.",
        },
        { status: 404 }
      );
    }

    // 7. Make sure password exists
    if (!user.passwordHash) {
      return NextResponse.json(
        {
          success: false,
          message: "No password found for this account.",
        },
        { status: 400 }
      );
    }

    // 8. Verify current password
    const isPasswordValid = await bcrypt.compare(
      currentPassword,
      user.passwordHash
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Incorrect current password.",
        },
        { status: 400 }
      );
    }

    // 9. Prevent using the same password
    const isSamePassword = await bcrypt.compare(
      newPassword,
      user.passwordHash
    );

    if (isSamePassword) {
      return NextResponse.json(
        {
          success: false,
          message: "New password must be different from current password.",
        },
        { status: 400 }
      );
    }

    // 10. Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 11. Update database
    await db
      .update(users)
      .set({
        passwordHash: hashedPassword,
      })
      .where(eq(users.id, user.id));

    // 12. Success
    return NextResponse.json(
      {
        success: true,
        message: "Password updated successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Password update error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error.",
      },
      { status: 500 }
    );
  }
}