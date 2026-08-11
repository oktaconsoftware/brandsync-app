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

  const { reviewId, replyText } = await req.json();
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

  const [signal] = await db
    .select()
    .from(reviewSignals)
    .where(and(eq(reviewSignals.id, reviewId), eq(reviewSignals.businessId, business.id)))
    .limit(1);

  if (!signal) {
    return NextResponse.json({ error: "Review signal not found" }, { status: 404 });
  }

  const seoPhrase = business.autoKeywords
    ? business.autoKeywords.split(",")[0].trim()
    : "local business";

  const chips = signal.selectedChips
    ? signal.selectedChips.split(",").map((c) => c.trim()).filter(Boolean)
    : [];

  const finalReply =
    replyText ||
    generateAiReply({
      shopName: business.businessName,
      seoPhrase,
      rating: signal.starRating,
      content: signal.reviewText,
      reviewerName: signal.customerName,
      chips,
      language: business.aiLanguage || "English",
      personalize: business.usePersonalization !== false,
    });

  const [updated] = await db
    .update(reviewSignals)
    .set({ status: "replied", replyText: finalReply })
    .where(eq(reviewSignals.id, signal.id))
    .returning();

  return NextResponse.json({ review: toView(updated) });
}
