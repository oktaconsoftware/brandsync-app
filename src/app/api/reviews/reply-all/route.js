import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/auth";
import { generateAiReply } from "@/lib/ai-reply";
import { fetchSignalViews } from "@/lib/review-signals";

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!business) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 });
  }

  const seoPhrase = business.autoKeywords
    ? business.autoKeywords.split(",")[0].trim()
    : "local business";

  // Everything that still needs a reply (google_redirect needs none)
  const pending = await db
    .select()
    .from(reviewSignals)
    .where(
      and(
        eq(reviewSignals.businessId, business.id),
        eq(reviewSignals.status, "pending")
      )
    );

  const eligible = pending.filter(
    (signal) => (signal.starRating || 0) >= (business.autoReplyMinRating ?? 3)
  );

  for (const signal of eligible) {
    const chips = signal.selectedChips
      ? signal.selectedChips.split(",").map((c) => c.trim()).filter(Boolean)
      : [];
    const replyText = generateAiReply({
      shopName: business.businessName,
      seoPhrase,
      rating: signal.starRating,
      content: signal.reviewText,
      reviewerName: signal.customerName,
      chips,
      language: business.aiLanguage || "English",
      personalize: business.usePersonalization !== false,
    });
    await db
      .update(reviewSignals)
      .set({ status: "replied", replyText })
      .where(eq(reviewSignals.id, signal.id));
  }

  const views = await fetchSignalViews(business.id);
  return NextResponse.json({ count: eligible.length, reviews: views });
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!business) {
    return NextResponse.json({ reviews: [] });
  }

  const views = await fetchSignalViews(business.id);
  return NextResponse.json({ reviews: views });
}
