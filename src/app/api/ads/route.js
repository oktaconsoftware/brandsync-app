import { NextResponse } from "next/server";
import { db } from "@/db";
import { brandsyncAds } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET(request) {
  try {
    const ads = await db
      .select()
      .from(brandsyncAds)
      .where(eq(brandsyncAds.status, "active"))
      .orderBy(desc(brandsyncAds.createdAt));

    return NextResponse.json({ success: true, ads }, { status: 200 });
  } catch (error) {
    console.error("Error fetching active advertisements:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
