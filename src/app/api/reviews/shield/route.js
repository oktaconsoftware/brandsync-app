import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, locations, shieldedFeedback, customers, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { generateAiReply } from "@/lib/ai-reply";

// Public Reputation Shield endpoint: 1–2★ complaints are intercepted here and
// NEVER reach Google. Writes a "SHIELDED" signal + a private_feedback row,
// captures the customer in the CRM, and (with Full Autopilot ON) drafts the
// private AI reply instantly.
export async function POST(req) {
  const { locationId, rating, feedback, customerPhone, customerName, selectedTags, sourceTag } = await req.json();

  const stars = Number(rating);
  if (!locationId || !Number.isInteger(stars) || stars < 1 || stars > 5) {
    return NextResponse.json({ error: "locationId and rating (1-5) are required" }, { status: 400 });
  }

  const [location] = await db
    .select()
    .from(locations)
    .where(eq(locations.id, String(locationId)))
    .limit(1);

  if (!location) {
    return NextResponse.json({ error: "Location not found" }, { status: 404 });
  }

  const chips = Array.isArray(selectedTags) && selectedTags.length ? selectedTags : null;
  const chipsText = chips ? chips.join(",") : null;
  const name = customerName?.trim() || "Guest Customer";
  const phone = customerPhone?.trim() || null;
  const text = feedback?.trim() || (chipsText ? `Flagged: ${chipsText.replace(/,/g, ", ")}` : "Low rating received");

  // 1) The shielded signal (visible in the AI Reply Center)
  const [signal] = await db
    .insert(reviewSignals)
    .values({
      businessId: location.businessId,
      locationId: String(location.id),
      customerName: name,
      actionType: "SHIELDED",
      starRating: stars,
      selectedChips: chipsText,
      reviewText: feedback?.trim() || null,
      sourceTag: sourceTag?.trim() || null,
      status: "shielded",
    })
    .returning();

  // 2) The private feedback vault row (owner resolves it, can call the customer)
  await db.insert(shieldedFeedback).values({
    locationId: location.id,
    rating: stars,
    feedback: text,
    customerPhone: phone,
    resolved: false,
  });

  // 3) CRM capture when we can reach the customer back
  if (phone) {
    const [existing] = await db
      .select()
      .from(customers)
      .where(
        and(
          eq(customers.businessId, location.businessId),
          eq(customers.whatsappNumber, phone)
        )
      )
      .limit(1);

    if (existing) {
      await db
        .update(customers)
        .set({ lastActive: new Date(), tags: ["Needs Follow-up"] })
        .where(eq(customers.id, existing.id));
    } else {
      await db.insert(customers).values({
        businessId: location.businessId,
        name,
        whatsappNumber: phone,
        source: "QR Scan",
        tags: ["Needs Follow-up"],
      });
    }
  }

  // 4) 🤖 Full Autopilot: draft the private AI reply instantly
  let autoReplied = false;
  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.id, location.businessId))
    .limit(1);

  if (business?.fullAutopilot) {
    const seoPhrase = business.autoKeywords
      ? business.autoKeywords.split(",")[0].trim()
      : "local business";
    const replyText = generateAiReply({
      shopName: business.businessName,
      seoPhrase,
      rating: stars,
      content: feedback || "",
      reviewerName: name,
      chips: chips || [],
      language: business.aiLanguage || "English",
      personalize: business.usePersonalization !== false,
    });
    await db
      .update(reviewSignals)
      .set({ replyText })
      .where(eq(reviewSignals.id, signal.id));
    autoReplied = true;
  }

  return NextResponse.json({ ok: true, autoReplied, id: signal.id });
}
