import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, locations } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const { locationId, starRating, actionType } = await req.json();

    // Find businessId via locationId
    const [loc] = await db
      .select({ businessId: locations.businessId })
      .from(locations)
      .where(eq(locations.id, locationId))
      .limit(1);

    if (!loc) {
      return NextResponse.json({ error: "Location not found" }, { status: 404 });
    }

    await db.insert(reviewSignals).values({
      businessId: loc.businessId,
      starRating: starRating || null,
      actionType: actionType || "SCAN",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}