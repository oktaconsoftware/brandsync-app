import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const { reviewId, replyText, status } = await req.json();

    // Updates the specific review in the database with the AI's reply!
    await db.update(reviewSignals)
      .set({ 
        replyText: replyText,
        status: status || "replied"
      })
      .where(eq(reviewSignals.id, reviewId));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save reply:", error);
    return NextResponse.json({ error: "Failed to save reply" }, { status: 500 });
  }
}