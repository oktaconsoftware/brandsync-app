import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { businessId } = await req.json();

  await db.update(businesses)
    .set({ 
      isPrinting: false, 
      isEncoded: false, 
      isOnboarded: false, 
      shippingStatus: "re-order requested" 
    })
    .where(eq(businesses.id, businessId));

  return NextResponse.json({ success: true });
}