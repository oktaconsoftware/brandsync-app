import { NextResponse } from "next/server";
import { db } from "@/db";
import { support, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

export async function PATCH(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Securely resolve Support Person
    const [currentSupport] = await db
      .select()
      .from(support)
      .where(eq(support.userId, session.user.id));

    if (!currentSupport || currentSupport.role !== "support") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: "Current and new passwords are required" }, { status: 400 });
    }

    // Fetch user record to check the existing password hash
    const [userRecord] = await db
      .select()
      .from(users)
      .where(eq(users.id, session.user.id));

    if (!userRecord || !userRecord.passwordHash) {
      return NextResponse.json({ error: "User account or password record not found" }, { status: 404 });
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(currentPassword, userRecord.passwordHash);
    if (!isPasswordValid) {
      return NextResponse.json({ error: "Incorrect current password" }, { status: 400 });
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password in users table (and support table if applicable)
    await db.transaction(async (tx) => {
      await tx
        .update(users)
        .set({ passwordHash: hashedPassword })
        .where(eq(users.id, session.user.id));

      // If passwordHash is also stored in the support table schema
      await tx
        .update(support)
        .set({ passwordHash: hashedPassword })
        .where(eq(support.id, currentSupport.id));
    });

    return NextResponse.json({ success: true, message: "Password updated successfully" });
  } catch (error) {
    console.error("Password update error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}