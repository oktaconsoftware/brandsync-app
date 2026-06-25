// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";
// import { db } from "@/db";
// import { userPlans } from "@/db/schema";
// import { eq } from "drizzle-orm";

// export async function GET() {
//   const cookieStore = await cookies();
//   const userId = Number(cookieStore.get("userId")?.value);

//   if (!userId) {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//   }

//   const [plan] = await db
//     .select()
//     .from(userPlans)
//     .where(eq(userPlans.userId, userId))
//     .limit(1);

//   if (!plan) {
//     return NextResponse.json({ error: "No plan" }, { status: 404 });
//   }

//   // ✅ IMPORTANT: allow onboarding even if pending_payment
//   return NextResponse.json({
//     plan: plan.currentPlan,
//     status: plan.status, // active | pending_payment
//   });
// }


import { NextResponse } from "next/server";
import { auth } from "@/auth"; // Use Auth.js session helper
import { db } from "@/db";
import { userPlans } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    // 1. Get the secure session from Auth.js
    const session = await auth();
    const userId = session?.user?.id;

    // 2. Check if the user exists in the session
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 3. Query the database using the session ID
    const [plan] = await db
      .select()
      .from(userPlans)
      .where(eq(userPlans.userId, userId))
      .limit(1);

    if (!plan) {
      return NextResponse.json({ error: "No plan" }, { status: 404 });
    }

    // ✅ Return the plan details to the Onboarding page
    return NextResponse.json({
      plan: plan.currentPlan,
      status: plan.status, // active | pending
    });

  } catch (err) {
    console.error("GET PLAN ERROR:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}