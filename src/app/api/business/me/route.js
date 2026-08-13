import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, subscriptions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) return NextResponse.json({ error: "Business not found" }, { status: 404 });

    const [sub] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, session.user.id))
      .limit(1);

    return NextResponse.json({
      ...business,
      // aliases expected by your client component
      name: business.businessName || business.name || "",
      legalName: business.name || business.businessName || "",
      managerName: business.ownerName || "",
      plan: sub?.planType || "Basic",
      currentPeriodStart: sub?.currentPeriodStart?.toISOString?.() || null,
      currentPeriodEnd: sub?.currentPeriodEnd?.toISOString?.() || null,
    });
  } catch (error) {
    console.error("[GET /api/business/me]", error);
    return NextResponse.json({ error: "Failed to load business" }, { status: 500 });
  }
}
