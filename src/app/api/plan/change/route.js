import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/db";
import { userPlans } from "@/db/schema";
import { eq } from "drizzle-orm";

const VALID_PLANS = ["basic", "pro", "business"];

export async function POST(req) {
  try {
    const { targetPlan } = await req.json();

    if (!VALID_PLANS.includes(targetPlan)) {
      return NextResponse.json(
        { error: "Invalid plan" },
        { status: 400 }
      );
    }

    /* ================= AUTH ================= */

    const cookieStore = cookies();
    const userId = Number(cookieStore.get("userId")?.value);

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    /* ================= CURRENT PLAN ================= */

    const [current] = await db
      .select()
      .from(userPlans)
      .where(eq(userPlans.userId, userId))
      .limit(1);

    if (!current) {
      return NextResponse.json(
        { error: "No active plan found" },
        { status: 404 }
      );
    }

    if (current.currentPlan === targetPlan) {
      return NextResponse.json(
        { error: "Already on this plan" },
        { status: 400 }
      );
    }

    if (current.status === "pending_payment") {
      return NextResponse.json(
        { error: "Complete payment before changing plan" },
        { status: 400 }
      );
    }

    /* ================= UPGRADE vs DOWNGRADE ================= */

    const PLAN_ORDER = {
      basic: 1,
      pro: 2,
      business: 3,
    };

    const isUpgrade =
      PLAN_ORDER[targetPlan] > PLAN_ORDER[current.currentPlan];

    const now = new Date();

    if (isUpgrade) {
      /* ---------- IMMEDIATE UPGRADE ---------- */

      await db
        .update(userPlans)
        .set({
          currentPlan: targetPlan,
          nextPlan: null,
          status: "active",
          cycleEndsAt: addDays(now, 30),
          updatedAt: now,
        })
        .where(eq(userPlans.userId, userId));

      return NextResponse.json({
        success: true,
        type: "upgrade",
        next: "/checkout?upgrade=true",
      });
    }

    /* ---------- SCHEDULED DOWNGRADE ---------- */

    await db
      .update(userPlans)
      .set({
        nextPlan: targetPlan,
        status: "scheduled_change",
        updatedAt: now,
      })
      .where(eq(userPlans.userId, userId));

    return NextResponse.json({
      success: true,
      type: "downgrade",
      effectiveAt: current.cycleEndsAt,
    });

  } catch (err) {
    console.error("PLAN CHANGE ERROR:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/* ================= UTIL ================= */

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}
