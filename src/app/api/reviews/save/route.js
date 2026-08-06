import { NextResponse } from "next/server";
import { db } from "@/db";
// 1. IMPORT YOUR EXISTING reviewSignals TABLE INSTEAD OF reviews
import { reviewSignals } from "@/db/schema"; 

export async function POST(req) {
  try {
    const body = await req.json();
    
    // We expect the payload from ReviewGatewayClient
    const { businessId, locationId, starRating, reviewText, customerName, selectedChips, actionType } = body;

    if (!businessId || !starRating || !reviewText) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 2. INSERT INTO YOUR reviewSignals TABLE
    await db.insert(reviewSignals).values({
      businessId,
      locationId: locationId || null,
      starRating: starRating,        // Matches your schema column
      reviewText: reviewText,        // Matches your newly added schema column
      customerName: customerName || "Verified Customer",
      selectedChips: selectedChips || "[]",
      actionType: actionType || "REVIEW_SUBMIT",
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Error saving review:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}