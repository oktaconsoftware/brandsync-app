import { db } from "@/db";
import { reviewSignals } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const data = await req.json();
    const { signalId, businessId, customerName, actionType, starRating, selectedChips } = data;

    // 1. If we have a signalId, UPDATE the existing record
    if (signalId) {
      await db.update(reviewSignals)
        .set({
          customerName: customerName,
          actionType: actionType,
          starRating: starRating,
          selectedChips: JSON.stringify(selectedChips || []),
        })
        .where(eq(reviewSignals.id, signalId));
      
      return NextResponse.json({ success: true, id: signalId });
    } 

    // 2. If no signalId, INSERT a new record (This is the "SCAN" event)
    const [newSignal] = await db.insert(reviewSignals).values({
      businessId: parseInt(businessId),
      customerName: customerName || "Guest User",
      actionType: "SCAN",
      starRating: 5,
      selectedChips: "[]",
    }).returning({ id: reviewSignals.id });

    return NextResponse.json({ success: true, id: newSignal.id });
  } catch (error) {
    return NextResponse.json({ error: "Signal failed" }, { status: 500 });
  }
}