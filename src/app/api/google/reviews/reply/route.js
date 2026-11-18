import { NextResponse } from "next/server";
import { db } from "@/db";
//Updated for the Review reply and sync by aditya salokhe
import { reviewSignals, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
//Updated for the Review reply and sync by aditya salokhe
import { auth } from "@/auth";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    //Updated for the Review reply and sync by aditya salokhe
    const {
      reviewId,
      googleReviewId,
      replyText,
      customerName,
      rating,
      reviewText,
      createdAt,
    } = await req.json();

    if (!reviewId || !String(replyText || "").trim()) {
      return NextResponse.json({ error: "Missing reviewId or replyText" }, { status: 400 });
    }

    // 1. Get the business belonging to the authenticated user
    const [business] = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json({ error: "Business not found." }, { status: 404 });
    }

    const trimmedReply = String(replyText).trim();
    const targetGoogleId = String(googleReviewId || reviewId || "").trim();

    // 2. Find if the review already exists in BrandSync's database
    let existingReview = null;

    const numericId = Number(reviewId);
    if (Number.isInteger(numericId) && numericId > 0 && !String(reviewId).includes("-")) {
      const [byNumericId] = await db
        .select()
        .from(reviewSignals)
        .where(
          and(
            eq(reviewSignals.id, numericId),
            eq(reviewSignals.businessId, business.id)
          )
        )
        .limit(1);
      if (byNumericId) existingReview = byNumericId;
    }

    if (!existingReview && targetGoogleId) {
      const [byGoogleId] = await db
        .select()
        .from(reviewSignals)
        .where(
          and(
            eq(reviewSignals.googleReviewId, targetGoogleId),
            eq(reviewSignals.businessId, business.id)
          )
        )
        .limit(1);
      if (byGoogleId) existingReview = byGoogleId;
    }

    if (!existingReview && reviewText) {
      const [byContent] = await db
        .select()
        .from(reviewSignals)
        .where(
          and(
            eq(reviewSignals.businessId, business.id),
            eq(reviewSignals.reviewText, String(reviewText).trim())
          )
        )
        .limit(1);
      if (byContent) existingReview = byContent;
    }

    // 3. Save the approved reply in BrandSync's database and update status to 'replied'
    let savedRecord;

    if (existingReview) {
      const [updated] = await db
        .update(reviewSignals)
        .set({
          status: "replied",
          replyText: trimmedReply,
        })
        .where(eq(reviewSignals.id, existingReview.id))
        .returning();
      savedRecord = updated;
    } else {
      const [inserted] = await db
        .insert(reviewSignals)
        .values({
          businessId: business.id,
          googleReviewId: targetGoogleId || null,
          customerName: customerName || "Google Customer",
          starRating: Number(rating) || 5,
          reviewText: reviewText || "",
          actionType: "google_review",
          status: "replied",
          replyText: trimmedReply,
          sourceTag: "google",
          createdAt: createdAt ? new Date(createdAt) : new Date(),
        })
        .returning();
      savedRecord = inserted;
    }

    return NextResponse.json({
      success: true,
      message: "Reply saved in BrandSync database.",
      review: savedRecord,
    });
    //Updated for the Review reply and sync by aditya salokhe
  } catch (error) {
    console.error("PUBLISH API ERROR:", error);
    return NextResponse.json({ error: error.message || "Server Error" }, { status: 500 });
  }
}