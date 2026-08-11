import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, locations, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { generateAiReply } from "@/lib/ai-reply";
import { toView } from "@/lib/review-signals";

// Demo utility: an incoming Google review lands on the business.
// With Full Autopilot ON, the AI reply is written automatically.
const NAMES = ["Aarav Sharma", "Diya Verma", "Rohan Gaikwad", "Isha Chougule", "Kunal Powar", "Meera Joshi"];
const CHIP_POOL = ["Friendly staff", "Amazing results", "Clean space", "Fair pricing", "Quick service", "Quality products"];
const TEXTS = [
  "Wonderful experience today, the team really knows their craft!",
  "Visited on a weekday evening — smooth service and great vibes.",
  "My go-to place in Kolhapur, always consistent quality.",
  "Booked via WhatsApp and they honoured the slot perfectly.",
  "Lovely ambience and the attention to detail shows.",
  "Superb service from start to finish. Will come again!",
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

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

  const businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, business.id));

  if (businessLocations.length === 0) {
    return NextResponse.json({ error: "No locations" }, { status: 400 });
  }

  const loc = pick(businessLocations);
  const rating = Math.random() < 0.25 ? 4 : 5;
  const chips = [pick(CHIP_POOL)];
  const second = pick(CHIP_POOL);
  if (second !== chips[0] && Math.random() < 0.6) chips.push(second);
  const customerName = pick(NAMES);
  const reviewText = pick(TEXTS);

  const [signal] = await db
    .insert(reviewSignals)
    .values({
      businessId: business.id,
      locationId: String(loc.id),
      customerName,
      actionType: "google_review",
      starRating: rating,
      selectedChips: chips.join(","),
      reviewText,
      sourceTag: "google-sync",
      status: "pending",
    })
    .returning();

  let autoReplied = false;

  // 🤖 Full Autopilot answers the moment an eligible review lands.
  // Lower ratings remain pending for a human when below the configured threshold.
  if (business.fullAutopilot && rating >= (business.autoReplyMinRating ?? 3)) {
    const seoPhrase = business.autoKeywords
      ? business.autoKeywords.split(",")[0].trim()
      : "local business";
    const replyText = generateAiReply({
      shopName: business.businessName,
      seoPhrase,
      rating,
      content: reviewText,
      reviewerName: customerName,
      chips,
      language: business.aiLanguage || "English",
      personalize: business.usePersonalization !== false,
    });
    const [updated] = await db
      .update(reviewSignals)
      .set({ status: "replied", replyText })
      .where(eq(reviewSignals.id, signal.id))
      .returning();
    autoReplied = true;
    return NextResponse.json({ review: toView(updated), autoReplied });
  }

  return NextResponse.json({ review: toView(signal), autoReplied });
}
