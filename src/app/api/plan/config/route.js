// import { db } from "@/db";
// import { plans } from "@/db/schema";
// import { NextResponse } from "next/server";

// export async function GET() {
//   try {
//     const [plan] = await db.select().from(plans).limit(1);
      
//     if (!plan) {
//       return NextResponse.json({ error: "Pricing configuration missing in database." }, { status: 404 });
//     }

//     return NextResponse.json({
//       monthlyPrice: plan.monthlyPrice,
//       yearlyPrice: plan.yearlyPrice
//     });
//   } catch (error) {
//     console.error("Config API Error:", error);
//     return NextResponse.json({ error: "Failed to load pricing from database." }, { status: 500 });
//   }
// }


import { NextResponse } from "next/server";
import { db } from "@/db";
import { plans } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    // Fetch the active plan (Assuming you have one row named 'Pro' or similar)
    const activePlans = await db
      .select()
      .from(plans)
      .where(eq(plans.isActive, true))
      .limit(1);

    if (activePlans.length === 0) {
      // Fallback defaults if DB is empty
      return NextResponse.json({
        monthlyPrice: 499,
        quarterlyPrice: 1422,
        halfyearlyPrice: 2695,
        yearlyPrice: 5090
      });
    }

    const plan = activePlans[0];

    return NextResponse.json({
      monthlyPrice: plan.monthlyPrice,
      quarterlyPrice: plan.quarterlyPrice,
      halfyearlyPrice: plan.halfyearlyPrice,
      yearlyPrice: plan.yearlyPrice
    });

  } catch (error) {
    console.error("Plan Config API Error:", error);
    return NextResponse.json({ error: "Failed to fetch pricing" }, { status: 500 });
  }
}