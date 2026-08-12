import { db } from "@/db"; 
import { dashboardAnnouncements } from "@/db/schema"; 
import { desc, count } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const announcements = await db
      .select()
      .from(dashboardAnnouncements)
      .orderBy(desc(dashboardAnnouncements.createdAt));
    return NextResponse.json(announcements, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    // 1. Check current total count of announcements
    const [totalResult] = await db
      .select({ value: count() })
      .from(dashboardAnnouncements);
    
    const currentCount = Number(totalResult?.value || 0);

    // 2. Enforce the limit of 5
    if (currentCount >= 5) {
      return NextResponse.json(
        { error: "Limit reached! You can only store a maximum of 5 announcements. Please delete an existing announcement before adding a new one." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { title, message, type, ctaLabel, ctaHref, startsAt, endsAt, isActive } = body;

    const [newAnnouncement] = await db
      .insert(dashboardAnnouncements)
      .values({
        title,
        message,
        type: type || "announcement",
        ctaLabel: ctaLabel || null,
        ctaHref: ctaHref || null,
        startsAt: startsAt ? new Date(startsAt) : new Date(),
        endsAt: endsAt ? new Date(endsAt) : null,
        isActive: isActive !== undefined ? isActive : true,
      })
      .returning();

    return NextResponse.json(newAnnouncement, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}