import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { users, userPlans } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET: Fetches the plan for Onboarding/Dashboard
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Check User Table first
    const [userRecord] = await db.select().from(users).where(eq(users.id, session.user.id)).limit(1);
    if (userRecord?.plan) {
      return NextResponse.json({ plan: userRecord.plan });
    }

    // 2. Fallback: Check userPlans Table
    const [planRecord] = await db.select().from(userPlans).where(eq(userPlans.userId, session.user.id)).limit(1);
    if (planRecord?.currentPlan) {
      return NextResponse.json({ plan: planRecord.currentPlan });
    }

    // 3. Last Resort: 404
    return NextResponse.json({ error: "No plan found in database" }, { status: 404 });
  } catch (err) {
    console.error("GET_PLAN_ERROR:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// POST: Saves the selected plan
export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { plan } = body; // Make sure we are destructuring correctly
    const userId = session.user.id;

    // 1. CRITICAL CHECK: If plan is missing, stop here to avoid the 500 SQL error
    if (!plan) {
      return NextResponse.json({ error: "No plan provided in request" }, { status: 400 });
    }

    const validPlans = ["basic", "pro", "business"];
    if (!validPlans.includes(plan)) {
      return NextResponse.json({ error: `Invalid plan: ${plan}` }, { status: 400 });
    }

    // 2. UPDATE Users Table
    // Use a try-catch specifically here to catch schema mismatches
    try {
        await db.update(users)
          .set({ plan: plan }) // Ensure your schema.js has 'plan: text("plan")'
          .where(eq(users.id, userId));
    } catch (err) {
        console.error("Schema Mismatch in Users Table:", err.message);
        // If users table update fails, we still try to update userPlans
    }

    // 3. UPDATE/INSERT UserPlans Table
    const [existing] = await db.select().from(userPlans).where(eq(userPlans.userId, userId)).limit(1);

    if (existing) {
      await db.update(userPlans)
        .set({ 
            currentPlan: plan, 
            status: "pending", 
            updatedAt: new Date() 
        })
        .where(eq(userPlans.userId, userId));
    } else {
      await db.insert(userPlans).values({
        userId: userId,
        currentPlan: plan,
        status: "pending",
      });
    }

    return NextResponse.json({ next: `/checkout?plan=${plan}` });

  } catch (err) {
    console.error("GLOBAL_PLAN_SELECT_ERROR:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}