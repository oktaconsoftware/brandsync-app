import { NextResponse } from "next/server";
import { db } from "../../../db";
import { users } from "../../../db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

/* ================= RATE LIMIT STORE ================= */
const attempts = new Map();
const RESET_LIMIT = 5;
const WINDOW_MS = 15 * 60 * 1000;

function isRateLimited(key) {
  const record = attempts.get(key);
  if (!record) return false;
  const now = Date.now();
  if (now - record.firstAttemptAt > WINDOW_MS) {
    attempts.delete(key);
    return false;
  }
  return record.count >= RESET_LIMIT;
}

function recordAttempt(key) {
  const record = attempts.get(key);
  if (!record) {
    attempts.set(key, { count: 1, firstAttemptAt: Date.now() });
  } else {
    record.count += 1;
  }
}

/* ================= HANDLER ================= */

export async function POST(req) {
  try {
    const { email, newPassword } = await req.json();

    if (!email || !newPassword) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const key = `${ip}:${email}`;

    if (isRateLimited(key)) {
      return NextResponse.json(
        { error: "Too many reset attempts. Please wait 15 minutes." },
        { status: 429 }
      );
    }

    recordAttempt(key);

    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    // Anti-enumeration: if user doesn't exist, return success anyway
    if (result.length === 0) {
      return NextResponse.json({ success: true });
    }

    const user = result[0];
    const passwordHash = await bcrypt.hash(newPassword, 10);

    await db
      .update(users)
      .set({ passwordHash })
      .where(eq(users.email, email));

    /* ================= AUTO LOGIN LOGIC ================= */
    
    // Consistent with your login/signup routes
    const now = Date.now();
    const ONE_DAY = 1000 * 60 * 60 * 24;
    const expiresAt = now + ONE_DAY; // Default to 1 day for security on resets

    const res = NextResponse.json({ 
      success: true,
      redirectTo: "/dashboard" // Or "/plans" if you want them back in the funnel
    });

    res.cookies.set("userId", String(user.id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    res.cookies.set("sessionExpiry", String(expiresAt), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    attempts.delete(key);
    return res;

  } catch (err) {
    console.error("RESET PASSWORD ERROR:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}