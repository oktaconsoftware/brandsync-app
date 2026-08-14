import { db } from "@/db";
import { plans } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // Fetch the first active plan from the database
    const [activePlan] = await db
      .select()
      .from(plans)
      .where(eq(plans.isActive, true))
      .limit(1);

    return NextResponse.json({ success: true, plan: activePlan });
  } catch (error) {
    console.error("Failed to fetch plans:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch pricing plans." },
      { status: 500 }
    );
  }
}