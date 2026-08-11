import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, locations, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { parseBusinessKeywords } from "@/lib/business-keywords";

// Public endpoint: a 3–5★ review the customer is about to paste on Google.
// Captured as a "REVIEW_SUBMIT" signal so the owner sees the incoming praise
// (and the AI can reply once it's live). selectedChips arrives as a JSON string.
export async function POST(req) {
  const {
    businessId,
    locationId,
    starRating,
    reviewText,
    customerName,
    selectedChips,
    actionType,
    sourceTag,
    keywordUsed,
  } = await req.json();

  const stars = Number(starRating);
  if (!locationId || !Number.isInteger(stars) || stars < 1 || stars > 5) {
    return NextResponse.json({ error: "locationId and starRating (1-5) are required" }, { status: 400 });
  }

  const [location] = await db
    .select()
    .from(locations)
    .where(eq(locations.id, String(locationId)))
    .limit(1);

  if (!location) {
    return NextResponse.json({ error: "Location not found" }, { status: 404 });
  }

  const [business] = await db
    .select({ autoKeywords: businesses.autoKeywords })
    .from(businesses)
    .where(eq(businesses.id, location.businessId))
    .limit(1);

  const allowedKeywords = parseBusinessKeywords(business?.autoKeywords);
  const matchedKeyword = allowedKeywords.find(
    (keyword) => keyword.toLowerCase() === String(keywordUsed || "").trim().toLowerCase()
  ) || null;

  // selectedChips may arrive as a JSON string ("[\"a\",\"b\"]") or an array
  let chipsText = null;
  if (Array.isArray(selectedChips) && selectedChips.length) {
    chipsText = selectedChips.join(",");
  } else if (typeof selectedChips === "string" && selectedChips.trim()) {
    try {
      const parsed = JSON.parse(selectedChips);
      chipsText = Array.isArray(parsed) ? parsed.join(",") : selectedChips.trim();
    } catch {
      chipsText = selectedChips.trim();
    }
  }

  const [signal] = await db
    .insert(reviewSignals)
    .values({
      businessId: location.businessId,
      locationId: String(location.id),
      customerName: customerName?.trim() || "Happy Customer",
      actionType: actionType || "REVIEW_SUBMIT",
      starRating: stars,
      selectedChips: chipsText,
      reviewText: reviewText?.trim() || null,
      keywordUsed: matchedKeyword,
      sourceTag: sourceTag?.trim() || null,
      status: "sent_to_google", // customer is on their way to Google
    })
    .returning({ id: reviewSignals.id, keywordUsed: reviewSignals.keywordUsed });

  return NextResponse.json({ ok: true, id: signal.id, keywordUsed: signal.keywordUsed });
}
