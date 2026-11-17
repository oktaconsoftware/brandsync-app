import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/auth";
import { generateAiReply } from "@/lib/ai-reply";
import { toView } from "@/lib/review-signals";

export async function POST(req) {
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

  if (!reviewId) {
    return NextResponse.json({ error: "reviewId is required" }, { status: 400 });
  }

  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!business) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 });
  }

  let signal = null;
  const numericId = Number(reviewId);
  if (Number.isInteger(numericId) && numericId > 0 && !String(reviewId).includes("-")) {
    const [byNumericId] = await db
      .select()
      .from(reviewSignals)
      .where(and(eq(reviewSignals.id, numericId), eq(reviewSignals.businessId, business.id)))
      .limit(1);
    if (byNumericId) signal = byNumericId;
  }

  const targetGoogleId = String(googleReviewId || reviewId || "");
  if (!signal && targetGoogleId) {
    const [byGoogleId] = await db
      .select()
      .from(reviewSignals)
      .where(and(eq(reviewSignals.googleReviewId, targetGoogleId), eq(reviewSignals.businessId, business.id)))
      .limit(1);
    if (byGoogleId) signal = byGoogleId;
  }

  if (!signal && reviewText) {
    const [byText] = await db
      .select()
      .from(reviewSignals)
      .where(and(eq(reviewSignals.reviewText, String(reviewText).trim()), eq(reviewSignals.businessId, business.id)))
      .limit(1);
    if (byText) signal = byText;
  }

  const seoPhrase = business.autoKeywords
    ? business.autoKeywords.split(",")[0].trim()
    : "local business";

  const chips = signal?.selectedChips
    ? signal.selectedChips.split(",").map((c) => c.trim()).filter(Boolean)
    : [];

  const finalReply =
    (replyText && String(replyText).trim()) ||
    generateAiReply({
      shopName: business.businessName,
      seoPhrase,
      rating: signal?.starRating || Number(rating) || 5,
      content: signal?.reviewText || reviewText || "",
      reviewerName: signal?.customerName || customerName || "Google Customer",
      chips,
      language: business.aiLanguage || "English",
      personalize: business.usePersonalization !== false,
    });

  let updatedRecord;
  if (signal) {
    const [updated] = await db
      .update(reviewSignals)
      .set({ status: "replied", replyText: finalReply })
      .where(eq(reviewSignals.id, signal.id))
      .returning();
    updatedRecord = updated;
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
        replyText: finalReply,
        sourceTag: "google",
        createdAt: createdAt ? new Date(createdAt) : new Date(),
      })
      .returning();
    updatedRecord = inserted;
  }

  return NextResponse.json({ success: true, review: toView(updatedRecord) });
//Updated for the Review reply and sync by aditya salokhe
}
