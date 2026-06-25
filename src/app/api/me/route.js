// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";
// import { db } from "@/db";
// import { users } from "@/db/schema";
// import { eq } from "drizzle-orm";

// /* simple in-memory cache */
// const cache = new Map(); // userId -> data
// const CACHE_TTL = 30_000; // 30s

// export async function GET() {
//   const cookieStore = await cookies();
//   const userId = Number(cookieStore.get("userId")?.value);

//   if (!userId) {
//     return NextResponse.json({ authenticated: false });
//   }

//   const cached = cache.get(userId);
//   if (cached && Date.now() - cached.time < CACHE_TTL) {
//     return NextResponse.json(cached.data);
//   }

//   const [user] = await db
//     .select({
//       id: users.id,
//       email: users.email,
//     })
//     .from(users)
//     .where(eq(users.id, userId))
//     .limit(1);

//   if (!user) {
//     return NextResponse.json({ authenticated: false });
//   }

//   const data = {
//     authenticated: true,
//     user: {
//       id: user.id,
//       email: user.email,
//       avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${user.email}`,
//     },
//   };

//   cache.set(userId, { data, time: Date.now() });

//   return NextResponse.json(data);
// }
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "No session" }, { status: 401 });

    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) return NextResponse.json({}, { status: 200 }); // Return empty object instead of 404

    return NextResponse.json(business);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}