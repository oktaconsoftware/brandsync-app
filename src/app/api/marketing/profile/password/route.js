import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { users, marketers } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { role, id: sessionId } = session.user;
    const { currentPassword, newPassword } = await req.json();

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: "Current and new passwords are required" }, { status: 400 });
    }

    if (newPassword.length < 8) {
      return NextResponse.json({ error: "New password must be at least 8 characters" }, { status: 400 });
    }

    let savedHash = null;

    // 1. Fetch current password hash based on role
    if (role === "marketing") {
      const [dbUser] = await db.select().from(users).where(eq(users.id, sessionId)).limit(1);
      if (dbUser) savedHash = dbUser.passwordHash;
    } else if (role === "m_manager") {
      const [dbMarketer] = await db.select().from(marketers).where(eq(marketers.id, sessionId)).limit(1);
      if (dbMarketer) savedHash = dbMarketer.passwordHash;
    } else {
      return NextResponse.json({ error: "Invalid role for password updates" }, { status: 403 });
    }

    if (!savedHash) {
      return NextResponse.json({ error: "Authentication profile has no password configured (e.g. Google Sign-In)" }, { status: 400 });
    }

    // 2. Verify current password
    const isCurrentValid = await bcrypt.compare(currentPassword, savedHash);
    if (!isCurrentValid) {
      return NextResponse.json({ error: "Incorrect current password" }, { status: 400 });
    }

    // 3. Hash new password and save
    const hashedNew = await bcrypt.hash(newPassword, 10);

    if (role === "marketing") {
      // Update user table
      await db.update(users).set({ passwordHash: hashedNew }).where(eq(users.id, sessionId));
      // Update marketers table too
      await db.update(marketers).set({ passwordHash: hashedNew }).where(eq(marketers.userId, sessionId));
    } else if (role === "m_manager") {
      // Update marketers table only
      await db.update(marketers).set({ passwordHash: hashedNew }).where(eq(marketers.id, sessionId));
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PASSWORD CHANGE ERROR:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
