import { NextResponse } from "next/server";
import { db } from "@/db";
import { dashboardAnnouncements } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // 🔥 Grab all active announcements and skip the JS timezone math
    const announcements = await db
      .select()
      .from(dashboardAnnouncements)
      .where(eq(dashboardAnnouncements.isActive, true))
      .orderBy(desc(dashboardAnnouncements.createdAt));

    return NextResponse.json({ announcements });
  } catch (error) {
    console.error("[/api/dashboard/announcements] failed:", error);
    return NextResponse.json({ error: "Failed to fetch announcements" }, { status: 500 });
  }
}