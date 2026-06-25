import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(req) {
  try {
    const body = await req.json();
    const { id, isPrinting, isEncoded, isOnboarded, shippingStatus } = body;

    // ⚡ Execute the update using the exact keys from your schema.js
    await db.update(businesses)
      .set({ 
        isPrinting: isPrinting, 
        isEncoded: isEncoded, 
        isOnboarded: isOnboarded, 
        shippingStatus: shippingStatus 
      })
      .where(eq(businesses.id, parseInt(id)));

    // 🛡️ Critical: Clear the cache so the user sees the change immediately
    revalidatePath('/dashboard');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Update Error:", error);
    return NextResponse.json({ error: "failed to sync database" }, { status: 500 });
  }
}