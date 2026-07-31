import { db } from "@/db";
import { plans } from "@/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [plan] = await db.select().from(plans).limit(1);
      
    if (!plan) {
      return NextResponse.json({ error: "Pricing configuration missing in database." }, { status: 404 });
    }

    return NextResponse.json({
      monthlyPrice: plan.monthlyPrice,
      yearlyPrice: plan.yearlyPrice
    });
  } catch (error) {
    console.error("Config API Error:", error);
    return NextResponse.json({ error: "Failed to load pricing from database." }, { status: 500 });
  }
}