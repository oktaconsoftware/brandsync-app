import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, websiteCards } from "@/db/schema";
import { auth } from "@/auth";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [biz] = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!biz) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    const body = await req.json();
    const newStatus = body.status === "published" ? "published" : "draft";

    const [card] = await db
      .select({ id: websiteCards.id })
      .from(websiteCards)
      .where(eq(websiteCards.businessId, biz.id))
      .limit(1);

    let updatedCard;
    if (card) {
      const [u] = await db
        .update(websiteCards)
        .set({ status: newStatus, updatedAt: new Date() })
        .where(eq(websiteCards.businessId, biz.id))
        .returning();
      updatedCard = u;
    } else {
      const [inserted] = await db
        .insert(websiteCards)
        .values({
          businessId: biz.id,
          theme: "modern",
          status: newStatus,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();
      updatedCard = inserted;
    }

    return NextResponse.json({
      success: true,
      status: updatedCard.status,
      websiteCard: updatedCard,
    });
  } catch (err) {
    console.error("[POST /api/websitecard/publish]", err);
    return NextResponse.json({ error: "Failed to update publish status" }, { status: 500 });
  }
}
