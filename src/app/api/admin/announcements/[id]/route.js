import { db } from "@/db";
import { dashboardAnnouncements } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, message, type, ctaLabel, ctaHref, startsAt, endsAt, isActive } = body;

    const [updated] = await db
      .update(dashboardAnnouncements)
      .set({
        title,
        message,
        type,
        ctaLabel,
        ctaHref,
        startsAt: startsAt ? new Date(startsAt) : undefined,
        endsAt: endsAt ? new Date(endsAt) : null,
        isActive,
      })
      .where(eq(dashboardAnnouncements.id, parseInt(id)))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Announcement not found" }, { status: 404 });
    }

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const [deleted] = await db
      .delete(dashboardAnnouncements)
      .where(eq(dashboardAnnouncements.id, parseInt(id)))
      .returning();

    if (!deleted) {
      return NextResponse.json({ error: "Announcement not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Announcement deleted successfully" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}