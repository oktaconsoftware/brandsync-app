import { NextResponse } from "next/server";
import { db } from "@/db";
import { shieldedFeedback } from "@/db/schema";

export async function POST(req) {
  try {
    const { locationId, rating, feedback, customerPhone } = await req.json();

    if (!locationId || !rating) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await db.insert(shieldedFeedback).values({
      locationId,
      rating,
      feedback: feedback || "",
      customerPhone: customerPhone || "",
      resolved: false,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}