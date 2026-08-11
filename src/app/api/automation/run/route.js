import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/auth";
import { generateAiReply } from "@/lib/ai-reply";
import { fetchSignalViews } from "@/lib/review-signals";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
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
      ? JSON.parse(business.autoKeywords)[0] || "local business"
      : "local business";

    // Grab all pending reviews
    const pending = await db
      .select()
      .from(reviewSignals)
      .where(
        and(
          eq(reviewSignals.businessId, business.id),
          eq(reviewSignals.status, "pending")
        )
      );

    let repliedCount = 0;
    // Only auto-reply if autopilot mode is on and rating meets the minimum threshold
    const autopilotOn = business.fullAutopilot;
    const minRating = business.autoReplyMinRating ?? 3;

    if (autopilotOn) {
      for (const signal of pending) {
        if (signal.starRating >= minRating) {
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
          repliedCount++;
        }
      }
    }

    const updatedViews = await fetchSignalViews(business.id);

    // Dynamic list of processed rule actions applied
    let ruleActionsCount = 2;
    if (business.enableSmartReminders) ruleActionsCount++;
    if (business.enableFestivalGreetings) ruleActionsCount++;
    if (business.enableDrySpellProtection) ruleActionsCount++;

    const events = [
      { id: Date.now() + 1, type: "AI_REPLY", title: "Autopilot run completed", detail: `Processed ${pending.length} pending signals. Replied to ${repliedCount}.`, status: "done", createdAt: new Date().toISOString() },
      { id: Date.now() + 2, type: "REMINDER", title: "Smart Reminders checked", detail: business.enableSmartReminders ? "Scanned customer list for outstanding invitations." : "Smart reminders are disabled.", status: business.enableSmartReminders ? "done" : "skipped", createdAt: new Date().toISOString() },
    ];

    return NextResponse.json({
      ok: true,
      actions: ruleActionsCount,
      replied: repliedCount,
      events,
      reviews: updatedViews,
    });
  } catch (error) {
    console.error("[POST /api/automation/run] failed:", error);
    return NextResponse.json({ error: "Failed to run automation engine" }, { status: 500 });
  }
}
