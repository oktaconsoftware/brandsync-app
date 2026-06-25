import { NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    // Always respond the same (security)
    if (result.length === 0) {
      return NextResponse.json({ success: true });
    }

    const user = result[0];

    /* ================= STEP 1: REQUEST RESET ================= */
    if (!password) {
      return NextResponse.json({ success: true });
    }

    /* ================= STEP 2: CONFIRM RESET ================= */
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await db
      .update(users)
      .set({ passwordHash })
      .where(eq(users.id, user.id));

    // Auto-login after reset
    const res = NextResponse.json({ success: true });

    res.cookies.set("userId", String(user.id), {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
    });

    return res;

  } catch (err) {
    console.error("RESET ERROR:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}
