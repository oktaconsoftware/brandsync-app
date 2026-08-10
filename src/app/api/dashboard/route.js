import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  businesses, locations, shieldedFeedback, reviewSignals, customers, automationEvents,
} from "@/db/schema";
import { eq, desc, inArray, sql, and, isNotNull } from "drizzle-orm";
import { headers } from "next/headers";
import QRCode from "qrcode";
import { auth } from "@/auth";
import { ensureDemoData } from "@/lib/demo-seed";
import { fetchSignalViews } from "@/lib/review-signals";
import { buildDigest } from "@/lib/ai-engine";

export const dynamic = "force-dynamic";

/* Feature detection — these were added after the original schema.
   If your schema.js predates them the dashboard degrades gracefully
   instead of crashing with "Cannot convert undefined or null to object". */
const HAS_SOURCE_TAG = reviewSignals?.sourceTag !== undefined;
const HAS_AUTOMATION_EVENTS = automationEvents?.id !== undefined;

// Single payload powering the whole review dashboard.
// Wrapped so it ALWAYS returns JSON — never an HTML error page.
export async function GET() {
  try {
    return await handler();
  } catch (err) {
    // Full stack makes schema/column problems obvious in the terminal
    console.error("[/api/dashboard] failed:", err?.stack || err);

    // Postgres puts "column ... does not exist" on the cause, not the message
    const msg = String(err?.message || "Dashboard query failed");
    const causeMsg = String(err?.cause?.message || "");
    const looksLikeSchema =
      msg.includes("Cannot convert undefined or null to object") ||
      msg.includes("does not exist") ||
      causeMsg.includes("does not exist");

    return NextResponse.json(
      {
        error: looksLikeSchema
          ? `Database schema is out of date${causeMsg ? ` (${causeMsg})` : ""}. Run: npx drizzle-kit push`
          : msg,
        hint: looksLikeSchema
          ? { needs: ["review_signals.source_tag (text)", "automation_events table"], command: "npx drizzle-kit push" }
          : undefined,
      },
      { status: 500 }
    );
  }
}

async function handler() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await ensureDemoData(session.user.id);

  const [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!business) return NextResponse.json({ business: null });

  const businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, business.id));

  const reviews = await fetchSignalViews(business.id);

  const locationsById = {};
  businessLocations.forEach((l) => { locationsById[String(l.id)] = l.name; });

  // Private feedback vault
  const locationIds = businessLocations.map((l) => l.id);
  const feedbackRows = locationIds.length
    ? await db.select().from(shieldedFeedback)
        .where(inArray(shieldedFeedback.locationId, locationIds))
        .orderBy(desc(shieldedFeedback.createdAt))
    : [];
  const feedback = feedbackRows.map((f) => ({
    ...f, locationId: String(f.locationId), createdAt: f.createdAt?.toISOString(),
  }));

  // Scan funnel
  const funnelRows = await db
    .select({
      actionType: reviewSignals.actionType,
      total: sql`count(*)::int`,
      today: sql`count(*) filter (where created_at > now() - interval '1 day')::int`,
    })
    .from(reviewSignals)
    .where(eq(reviewSignals.businessId, business.id))
    .groupBy(reviewSignals.actionType);
  const fm = {};
  funnelRows.forEach((r) => { fm[r.actionType] = r; });
  const funnel = {
    taps: { total: fm.RATING?.total ?? 0, today: fm.RATING?.today ?? 0 },
    submitted: { total: fm.REVIEW_SUBMIT?.total ?? 0, today: fm.REVIEW_SUBMIT?.today ?? 0 },
    shielded: { total: fm.SHIELDED?.total ?? 0, today: fm.SHIELDED?.today ?? 0 },
  };

  // Placement insights (needs the optional source_tag column)
  const placements = HAS_SOURCE_TAG
    ? await db
        .select({ tag: reviewSignals.sourceTag, count: sql`count(*)::int` })
        .from(reviewSignals)
        .where(and(eq(reviewSignals.businessId, business.id), isNotNull(reviewSignals.sourceTag)))
        .groupBy(reviewSignals.sourceTag)
        .orderBy(desc(sql`count(*)`))
        .limit(4)
    : [];

  const chipRows = await db
    .select({ chips: reviewSignals.selectedChips })
    .from(reviewSignals)
    .where(and(eq(reviewSignals.businessId, business.id), isNotNull(reviewSignals.selectedChips)));
  const chipCounts = {};
  chipRows.forEach((r) => {
    if (!r?.chips) return;
    String(r.chips).split(",").map((c) => c.trim()).filter(Boolean)
      .forEach((c) => { chipCounts[c] = (chipCounts[c] || 0) + 1; });
  });
  const chips = Object.entries(chipCounts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count).slice(0, 6);

  // CRM
  const custRows = await db
    .select().from(customers)
    .where(eq(customers.businessId, business.id))
    .orderBy(desc(customers.lastActive)).limit(6);
  const crm = custRows.map((c) => ({
    ...c, lastActive: c.lastActive?.toISOString(), createdAt: c.createdAt?.toISOString(),
  }));

  // Automation log (optional automation_events table)
  let events = [];
  if (HAS_AUTOMATION_EVENTS) {
    try {
      const eventRows = await db
        .select().from(automationEvents)
        .where(eq(automationEvents.businessId, business.id))
        .orderBy(desc(automationEvents.createdAt)).limit(12);
      events = eventRows.map((e) => ({ ...e, createdAt: e.createdAt?.toISOString() }));
    } catch {
      // table not migrated yet — run `npx drizzle-kit push`
      events = [];
    }
  }

  const keywords = business.autoKeywords
    ? business.autoKeywords.split(",").map((k) => k.trim()).filter(Boolean) : [];

  const digest = buildDigest({
    signals: reviews, feedback,
    shopName: business.businessName || "Your business",
    keywords,
  });

  // QR codes in the brand colour
  const host = (await headers()).get("host") || "localhost:3000";
  const baseUrl = host.includes("localhost") ? `http://${host}` : `https://${host}`;
  const brandColor = business.brandColor || "#3956BC";
  const qrLocations = await Promise.all(
    businessLocations.map(async (loc) => ({
      id: loc.id,
      name: loc.name,
      googleReviewLink: loc.googleReviewLink,
      reviewUrl: `${baseUrl}/review/${loc.id}`,
      qrDataUrl: await QRCode.toDataURL(`${baseUrl}/review/${loc.id}`, {
        width: 512, margin: 1, color: { dark: brandColor, light: "#ffffff" },
      }),
    }))
  );

  return NextResponse.json({
    business: {
      id: business.id,
      businessName: business.businessName,
      autoKeywords: business.autoKeywords,
      standTagline: business.standTagline,
      brandColor: business.brandColor,
      settings: {
        fullAutopilot: business.fullAutopilot === true,
        enableSmartReminders: business.enableSmartReminders !== false,
        enableFestivalGreetings: business.enableFestivalGreetings !== false,
        enableDrySpellProtection: business.enableDrySpellProtection !== false,
        usePersonalization: business.usePersonalization !== false,
        aiLanguage: business.aiLanguage || "English",
        revisitDays: business.revisitDays ?? 30,
        cooldownPeriod: business.cooldownPeriod ?? 30,
      },
    },
    locations: businessLocations.map((l) => ({ id: l.id, name: l.name, googleReviewLink: l.googleReviewLink })),
    locationsById,
    qrLocations,
    reviews,
    feedback,
    funnel,
    insights: { placements, chips },
    crm,
    events,
    digest,
    keywords,
    baseUrl,
  });
}
