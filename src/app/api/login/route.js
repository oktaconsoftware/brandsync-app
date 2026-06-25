// import { NextResponse } from "next/server";
// import { db } from "../../../db";
// import { users } from "../../../db/schema";
// import { eq } from "drizzle-orm";
// import bcrypt from "bcryptjs";

// export async function POST(req) {
//   try {
//     const { email, password } = await req.json();

//     if (!email || !password) {
//       return NextResponse.json({ error: "Missing fields" }, { status: 400 });
//     }

//     const result = await db
//       .select()
//       .from(users)
//       .where(eq(users.email, email))
//       .limit(1);

//     if (result.length === 0) {
//       return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
//     }

//     const user = result[0];

//     const ok = await bcrypt.compare(password, user.passwordHash);
//     if (!ok) {
//       return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
//     }

//     const res = NextResponse.json({ success: true });

//     res.cookies.set("userId", String(user.id), {
//       httpOnly: true,
//       path: "/",
//     });

//     return res;

//   } catch (err) {
//     console.error("LOGIN ERROR:", err);
//     return NextResponse.json({ error: "Server error" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";
import { db } from "../../../db";
import { users } from "../../../db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password, remember } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (result.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const user = result[0];

    // Ensure passwordHash exists (Google users might not have one)
    if (!user.passwordHash) {
      return NextResponse.json({ error: "Please login with Google" }, { status: 401 });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const now = Date.now();
    const ONE_DAY = 1000 * 60 * 60 * 24;
    const THIRTY_DAYS = ONE_DAY * 30;
    const expiresAt = now + (remember ? THIRTY_DAYS : ONE_DAY);

    // CHANGED: We now return the intended destination in the response
    const res = NextResponse.json({ 
      success: true, 
      redirectTo: "/plans" 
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

    return res;

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}