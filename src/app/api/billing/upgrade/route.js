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
//       currentPlan: plan,       // ✅ upgrade = immediate
//       nextPlan: null,
//       status: "active",
//       cycleEndsAt: nextCycleEnd(),
//       updatedAt: new Date(),
//     })
//     .where(eq(userPlans.userId, userId));

//   return NextResponse.redirect(new URL("/billing", req.url));
// }

// function nextCycleEnd() {
//   const d = new Date();
//   d.setMonth(d.getMonth() + 1);
//   return d;
// }


import { NextResponse } from "next/server";
import { auth } from "@/auth"; // Correct Auth.js import
import { db } from "@/db";
import { userPlans } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const session = await auth();
    const userId = session?.user?.id; // String ID from Auth.js

    const formData = await req.formData();
    const plan = formData.get("plan");

    if (!userId || !plan) {
      return NextResponse.json({ error: "Invalid request or unauthorized" }, { status: 400 });
    }

    // UPGRADE: Immediate effect
    await db
      .update(userPlans)
      .set({
        currentPlan: plan,      
        nextPlan: null,
        status: "active",
        cycleEndsAt: nextCycleEnd(),
        updatedAt: new Date(),
      })
      .where(eq(userPlans.userId, userId));

    // Redirect back to billing page to see the update
    return NextResponse.redirect(new URL("/dashboard/billing", req.url));
  } catch (error) {
    console.error("UPGRADE_ERROR:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

function nextCycleEnd() {
  const d = new Date();
  d.setMonth(d.getMonth() + 1); // Sets it to 30 days from today
  return d;
}