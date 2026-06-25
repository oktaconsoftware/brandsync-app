// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";
// import { db } from "@/db";
// import { userPlans } from "@/db/schema";
// import { eq } from "drizzle-orm";

// export async function POST(req) {
//   const formData = await req.formData(); // ✅ IMPORTANT
//   const plan = formData.get("plan");

//   const cookieStore = await cookies();
//   const userId = Number(cookieStore.get("userId")?.value);

//   if (!userId || !plan) {
//     return NextResponse.json({ error: "Invalid request" }, { status: 400 });
//   }

//   await db
//     .update(userPlans)
//     .set({
//       nextPlan: plan,               // ✅ downgrade = scheduled
//       status: "scheduled_change",
//       updatedAt: new Date(),
//     })
//     .where(eq(userPlans.userId, userId));

//   return NextResponse.redirect(new URL("/billing", req.url));
// }


import { NextResponse } from "next/server";
import { auth } from "@/auth"; // Correct Auth.js import
import { db } from "@/db";
import { userPlans } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const session = await auth();
    const userId = session?.user?.id;

    const formData = await req.formData();
    const plan = formData.get("plan");

    if (!userId || !plan) {
      return NextResponse.json({ error: "Invalid request or unauthorized" }, { status: 400 });
    }

    // DOWNGRADE: Scheduled effect (user keeps current features until cycle ends)
    await db
      .update(userPlans)
      .set({
        nextPlan: plan, 
        status: "scheduled_change",
        updatedAt: new Date(),
      })
      .where(eq(userPlans.userId, userId));

    return NextResponse.redirect(new URL("/dashboard/billing", req.url));
  } catch (error) {
    console.error("DOWNGRADE_ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}