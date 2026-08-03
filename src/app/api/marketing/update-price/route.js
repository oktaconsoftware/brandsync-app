import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const session = await auth();
    
    // 1. Security Check: Only Marketers can do this
    if (!session || session.user.role !== "marketing") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const marketerId = session.user.id;
    const { businessId, customPrice } = await req.json();

    if (!businessId) {
      return NextResponse.json({ error: "Business ID required" }, { status: 400 });
    }

    // 2. Update the custom price securely 
    // The "and" ensures a marketer can ONLY update prices for clients they personally referred
    await db
      .update(businesses)
      .set({ 
        customPlanPrice: customPrice ? parseInt(customPrice) : null 
      })
      .where(
        and(
          eq(businesses.id, businessId),
          eq(businesses.marketingCode, marketerId) 
        )
      );

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("PRICE_UPDATE_ERROR:", error);
    return NextResponse.json({ error: "Failed to update price" }, { status: 500 });
  }
}