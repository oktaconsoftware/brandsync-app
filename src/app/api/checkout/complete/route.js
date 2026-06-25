// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";
// import { db } from "@/db";
// import { userPlans } from "@/db/schema";
// import { eq } from "drizzle-orm";

// export async function POST(req) {
//   try {
//     console.log("✅ CHECKOUT COMPLETE HIT");

//     const cookieStore = await cookies();
//     const userId = Number(cookieStore.get("userId")?.value);

//     if (!userId) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const { plan } = await req.json();
//     if (!plan) {
//       return NextResponse.json({ error: "Plan missing" }, { status: 400 });
//     }

//     const cycleEndsAt = new Date();
//     cycleEndsAt.setMonth(cycleEndsAt.getMonth() + 1);

//     await db
//       .update(userPlans)
//       .set({
//         currentPlan: plan,
//         status: "active",
//         nextPlan: null,
//         cycleEndsAt,
//         updatedAt: new Date(),
//       })
//       .where(eq(userPlans.userId, userId));

//     return NextResponse.json({
//       success: true,
//       next: "/onboarding",
//     });

//   } catch (err) {
//     console.error("CHECKOUT COMPLETE ERROR:", err);
//     return NextResponse.json(
//       { error: "Checkout completion failed" },
//       { status: 500 }
//     );
//   }
// }



import { NextResponse } from "next/server";
import { auth } from "@/auth"; // Import the Auth.js helper
import { db } from "@/db";
import { userPlans, users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    // 1. Get the secure session
    const session = await auth();

    // 2. Verify Authentication
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized: Session expired" },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const { paymentId, plan } = await req.json();

    // 3. Update Database (Example: Mark plan as active)
    await db
      .update(userPlans)
      .set({
        status: "active",
        paymentId: paymentId, // Store the Razorpay/Stripe ID
        updatedAt: new Date(),
      })
      .where(eq(userPlans.userId, userId));

    // 4. Return the next step in the Empire Funnel
    return NextResponse.json({
      success: true,
      next: "/onboarding", // Move to onboarding after payment
    });

  } catch (err) {
    console.error("CHECKOUT COMPLETE ERROR:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}