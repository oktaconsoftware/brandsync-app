// import { NextResponse } from "next/server";
// import { db } from "../../../db";
// import { users } from "../../../db/schema";
// import { eq } from "drizzle-orm";
// import bcrypt from "bcryptjs";

// export async function POST(req) {
//   try {
//     const { email, password, remember } = await req.json();

//     if (!email || !password) {
//       return NextResponse.json({ error: "Missing fields" }, { status: 400 });
//     }

//     const existing = await db
//       .select()
//       .from(users)
//       .where(eq(users.email, email))
//       .limit(1);

//     if (existing.length > 0) {
//       return NextResponse.json({ error: "User already exists" }, { status: 400 });
//     }

//     const passwordHash = await bcrypt.hash(password, 10);

//     const [user] = await db
//       .insert(users)
//       .values({ email, passwordHash })
//       .returning({ id: users.id });

//     const res = NextResponse.json({ success: true });

//     // ✅ SET SESSION COOKIE (THIS WAS MISSING)
//     res.cookies.set("userId", String(user.id), {
//       httpOnly: true,
//       sameSite: "lax",
//       path: "/",
//       maxAge: remember ? 60 * 60 * 24 * 30 : undefined, // 30 days or session
//     });

//     return res;
//   } catch (err) {
//     console.error("SIGNUP ERROR:", err);
//     return NextResponse.json({ error: "Internal server error" }, { status: 500 });
//   }
// }






// import { NextResponse } from "next/server";
// import { db } from "../../../db";
// import { users } from "../../../db/schema";
// import { eq } from "drizzle-orm";
// import bcrypt from "bcryptjs";

// export async function POST(req) {
//   try {
//     const { email, password, remember } = await req.json();

//     if (!email || !password) {
//       return NextResponse.json({ error: "Missing fields" }, { status: 400 });
//     }

//     const existing = await db
//       .select()
//       .from(users)
//       .where(eq(users.email, email))
//       .limit(1);

//     if (existing.length > 0) {
//       return NextResponse.json({ error: "User already exists" }, { status: 400 });
//     }

//     const passwordHash = await bcrypt.hash(password, 10);

//     const [user] = await db
//       .insert(users)
//       .values({ email, passwordHash })
//       .returning({ id: users.id });

//     // ⏱ SESSION LOGIC
//     const now = Date.now();
//     const ONE_DAY = 1000 * 60 * 60 * 24;
//     const THIRTY_DAYS = ONE_DAY * 30;

//     const expiresAt = now + (remember ? THIRTY_DAYS : ONE_DAY);

//     const res = NextResponse.json({ success: true });

//     res.cookies.set("userId", String(user.id), {
//       httpOnly: true,
//       sameSite: "lax",
//       path: "/",
//     });

//     res.cookies.set("sessionExpiry", String(expiresAt), {
//       httpOnly: true,
//       sameSite: "lax",
//       path: "/",
//     });

//     return res;

//   } catch (err) {
//     console.error("SIGNUP ERROR:", err);
//     return NextResponse.json({ error: "Internal server error" }, { status: 500 });
//   }
// }




// import { NextResponse } from "next/server";
// import { db } from "../../../db";
// import { users } from "../../../db/schema";
// import { eq } from "drizzle-orm";
// import bcrypt from "bcryptjs";

// export async function POST(req) {
//   try {
//     // 1. Extract name from JSON
//     const { name, email, password, remember } = await req.json();

//     // 2. Validate all fields
//     if (!name || !email || !password) {
//       return NextResponse.json({ error: "Missing fields" }, { status: 400 });
//     }

//     // 3. Check if user already exists
//     const existing = await db
//       .select()
//       .from(users)
//       .where(eq(users.email, email))
//       .limit(1);

//     if (existing.length > 0) {
//       return NextResponse.json({ error: "User already exists" }, { status: 400 });
//     }

//     // 4. Hash password
//     const passwordHash = await bcrypt.hash(password, 10);

//     // 5. Insert name, email, and passwordHash
//     const [user] = await db
//       .insert(users)
//       .values({ 
//         name,           // Added name here
//         email, 
//         passwordHash 
//       })
//       .returning({ id: users.id });

//     // ⏱ SESSION LOGIC
//     const now = Date.now();
//     const ONE_DAY = 1000 * 60 * 60 * 24;
//     const THIRTY_DAYS = ONE_DAY * 30;
//     const expiresAt = now + (remember ? THIRTY_DAYS : ONE_DAY);

//     // 6. Return success with redirectTo path
//     const res = NextResponse.json({ 
//       success: true,
//       redirectTo: "/plans" 
//     });

//     // 7. Set Cookies
//     res.cookies.set("userId", String(user.id), {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       path: "/",
//     });

//     res.cookies.set("sessionExpiry", String(expiresAt), {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       path: "/",
//     });

//     return res;

//   } catch (err) {
//     console.error("SIGNUP ERROR:", err);
//     return NextResponse.json({ error: "Internal server error" }, { status: 500 });
//   }
// }


import { NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    // 1. Validation
    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // 2. Check existence
    const existing = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    // 3. Hash & Insert
    const passwordHash = await bcrypt.hash(password, 10);
    await db.insert(users).values({ 
      name, 
      email, 
      passwordHash 
    });

    return NextResponse.json({ success: true });

  } catch (err) {
    console.error("SIGNUP_API_ERROR:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}