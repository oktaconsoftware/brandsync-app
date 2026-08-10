import { db } from "@/db";
import { reviewSignals } from "@/db/schema";
import { eq, desc, and, ne } from "drizzle-orm";

// status lives on the signal row: pending | replied | shielded | sent_to_google
export function toView(signal) {
  return {
    id: signal.id,
    reviewerName: signal.customerName || "Guest Customer",
    rating: signal.starRating || 0,
    content: signal.reviewText,
    chips: signal.selectedChips
      ? signal.selectedChips.split(",").map((c) => c.trim()).filter(Boolean)
      : [],
    actionType: signal.actionType,
    locationId: signal.locationId,
    sourceTag: signal.sourceTag || null,
    status: signal.status || "pending",
    replyText: signal.replyText || null,
    createdAt: signal.createdAt?.toISOString(),
  };
}

// The feed powering the AI Reply Center.
// "RATING" rows are funnel events (status "event"), not reviews — excluded.
export async function fetchSignalViews(businessId) {
  const signals = await db
    .select()
    .from(reviewSignals)
    .where(
      and(
        eq(reviewSignals.businessId, businessId),
        ne(reviewSignals.status, "event")
      )
    )
    .orderBy(desc(reviewSignals.createdAt));

  return signals.map(toView);
}
