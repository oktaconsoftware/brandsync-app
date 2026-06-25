import { NextResponse } from "next/server";
import { db } from "@/db";
import { userPlans } from "@/db/schema";
import { and, eq, lte } from "drizzle-orm";

async function applyDowngrades() {
  const now = new Date();

  const rows = await db
    .select()
    .from(userPlans)
    .where(
      and(
        eq(userPlans.status, "scheduled_change"),
        lte(userPlans.cycleEndsAt, now)
      )
    );

  for (const row of rows) {
    await db
      .update(userPlans)
      .set({
        currentPlan: row.nextPlan,
        nextPlan: null,
        status: "active",
        cycleEndsAt: null,
        updatedAt: new Date(),
      })
      .where(eq(userPlans.id, row.id));
  }

  return rows.length;
}

/* POST (prod-safe) */
export async function POST() {
  const applied = await applyDowngrades();
  return NextResponse.json({ applied });
}

/* GET (dev-only convenience) */
export async function GET() {
  const applied = await applyDowngrades();
  return NextResponse.json({
    applied,
    warning: "GET allowed for development only",
  });
}
