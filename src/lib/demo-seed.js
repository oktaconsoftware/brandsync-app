import { db } from "../db";
import {
  businesses,
  locations,
  reviewSignals,
  shieldedFeedback,
  customers,
  plans,
} from "../db/schema";
import { eq, sql } from "drizzle-orm";

const day = 24 * 60 * 60 * 1000;
const ago = (days, hours = 0) => new Date(Date.now() - days * day - hours * 60 * 60 * 1000);

// Idempotent demo data for the full production schema.
export async function ensureDemoData(userId) {
  let [business] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, userId))
    .limit(1);

  if (!business) {
    [business] = await db
      .insert(businesses)
      .values({
        userId,
        slug: "aroma-hair-skin-studio",
        businessName: "Aroma Hair & Skin Studio",
        ownerName: "Demo Owner",
        category: "Beauty & Wellness",
        industry: "Hair & Skin Care",
        businessType: "Service Based",
        description: "Organic hair spa, keratin and skin rituals in the heart of Kolhapur.",
        whatsappNumber: "+91 98765 43210",
        businessPhone: "+91 98765 43210",
        emailAddress: "hello@aromastudio.in",
        instagramUrl: "https://instagram.com/aroma.studio",
        shippingAddress: "Shop 4, Shahupuri 5th Lane, Kolhapur 416001",
        city: "Kolhapur",
        state: "Maharashtra",
        shippingPincode: "416001",
        googleReviewUrl: "https://g.page/r/aroma-shahupuri/review",
        autoKeywords: "Best Hair Spa in Kolhapur, Organic Hair Treatment",
        brandColor: "#4285F4",
        standTagline: "Scan to Review",
        aiLanguage: "English",
        ownerPrivateWhatsapp: "+91 98765 43210",
        isOnboarded: true,
        isVerified: true,
        fullAutopilot: true,
        paymentStatus: "active",
        shippingStatus: "delivered",
        isEncoded: true,
      })
      .returning();
  }

  // ── Locations (uuid keys) ────────────────────────────────────────────────
  let businessLocations = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, business.id));

  if (businessLocations.length === 0) {
    const [loc1] = await db
      .insert(locations)
      .values({
        businessId: business.id,
        name: "Aroma — Shahupuri Main Branch",
        googleReviewLink: "https://g.page/r/aroma-shahupuri/review",
      })
      .returning();

    const [loc2] = await db
      .insert(locations)
      .values({
        businessId: business.id,
        name: "Aroma — Rankala Lake Road",
        googleReviewLink: "https://g.page/r/aroma-rankala/review",
      })
      .returning();

    businessLocations = [loc1, loc2];
  }

  const [loc1, loc2] = businessLocations;

  // ── Plans (billing catalog) ──────────────────────────────────────────────
  const [planCount] = await db.select({ count: sql`count(*)::int` }).from(plans);
  if (Number(planCount?.count ?? 0) === 0) {
    await db.insert(plans).values([
      { planName: "Starter", monthlyPrice: 499, quarterlyPrice: 1422, halfyearlyPrice: 2695, yearlyPrice: 5090 },
      { planName: "Growth", monthlyPrice: 999, quarterlyPrice: 2847, halfyearlyPrice: 5394, yearlyPrice: 10188 },
    ]);
  }

  // ── Review signals (status + replyText live on the row) ──────────────────
  const [sigCount] = await db
    .select({ count: sql`count(*)::int` })
    .from(reviewSignals)
    .where(eq(reviewSignals.businessId, business.id));

  if (Number(sigCount?.count ?? 0) === 0) {
    // actionType: "google_review" (posted on Google, needs a reply)
    //             "shielded" (private 1–3★ feedback captured by the gateway)
    //             "google_redirect" (happy customer tapped through to Google)
    await db.insert(reviewSignals).values([
      {
        businessId: business.id, locationId: String(loc1.id),
        customerName: "Sneha Patil", actionType: "google_review", starRating: 5,
        sourceTag: "counter-standee",
        selectedChips: "Friendly staff,Amazing results",
        reviewText: "Amazing hair spa! The staff is so gentle and the organic treatment made my hair so soft. Best in Kolhapur!",
        status: "pending", createdAt: ago(0, 3),
      },
      {
        businessId: business.id, locationId: String(loc1.id),
        customerName: "Rahul Desai", actionType: "google_review", starRating: 5,
        sourceTag: "table-4",
        selectedChips: "Clean space,Quick service",
        reviewText: "Great service and very clean space. They finished quickly and the result was fantastic.",
        status: "pending", createdAt: ago(0, 7),
      },
      {
        businessId: business.id, locationId: String(loc2.id),
        customerName: "Priya Kulkarni", actionType: "google_review", starRating: 4,
        selectedChips: "Quality products",
        reviewText: "Really good quality products and friendly team. Slightly busy on weekends but worth it.",
        status: "pending", createdAt: ago(1, 2),
      },
      {
        businessId: business.id, locationId: String(loc1.id),
        customerName: "Amit Shah", actionType: "google_review", starRating: 5,
        selectedChips: "Fair pricing,Amazing results",
        reviewText: "The keratin treatment was worth every rupee. Honest pricing and brilliant finish!",
        status: "replied",
        replyText: "Thank you for the 5 stars! We love being your go-to Best Hair Spa in Kolhapur. So glad you loved the fair pricing and the amazing results! See you again at Aroma Hair & Skin Studio soon!",
        createdAt: ago(2, 1),
      },
      {
        businessId: business.id, locationId: String(loc2.id),
        customerName: "Kavita More", actionType: "google_review", starRating: 5,
        selectedChips: "Clean space",
        reviewText: "Loved the ambience and the head massage was heavenly. My skin feels glowing!",
        status: "replied",
        replyText: "Wow, thank you! Reviews like this keep us going as the Best Hair Spa in Kolhapur. So glad you loved the clean space! The whole Aroma Hair & Skin Studio team can't wait to welcome you back!",
        createdAt: ago(3, 4),
      },
      {
        businessId: business.id, locationId: String(loc1.id),
        customerName: "Vikas Jadhav", actionType: "SHIELDED", starRating: 2,
        sourceTag: "table-2",
        selectedChips: "Long wait time",
        reviewText: "Had to wait 25 minutes past my appointment time. The treatment itself was okay but the delay was frustrating.",
        status: "shielded",
        replyText: "Thank you for the honest feedback — we're truly sorry we fell short. We hear you on the long wait time — please DM us or speak to the manager so we can make this right.",
        createdAt: ago(4, 2),
      },
      {
        businessId: business.id, locationId: String(loc2.id),
        customerName: "Neha Bhosale", actionType: "google_review", starRating: 5,
        selectedChips: "Amazing results",
        reviewText: "I travel from Sangli just for their organic hair treatment. Absolutely the best!",
        status: "pending", createdAt: ago(1, 9),
      },
      {
        businessId: business.id, locationId: String(loc1.id),
        customerName: "Sagar Pawar", actionType: "REVIEW_SUBMIT", starRating: 5,
        sourceTag: "counter-standee",
        selectedChips: "Friendly staff",
        reviewText: null,
        status: "sent_to_google", createdAt: ago(5, 6),
      },
      {
        businessId: business.id, locationId: String(loc2.id),
        customerName: "Rutuja Salunkhe", actionType: "google_review", starRating: 5,
        sourceTag: "receipt-print",
        selectedChips: "Clean space,Friendly staff",
        reviewText: "Superb hygiene and the stylist understood exactly what I wanted. Highly recommended.",
        status: "pending", createdAt: ago(0, 12),
      },
    ]);

    // Funnel events: every rating tap on the gateway (drives the scan analytics)
    await db.insert(reviewSignals).values([
      { businessId: business.id, locationId: String(loc1.id), customerName: "Visitor", actionType: "RATING", starRating: 5, sourceTag: "counter-standee", status: "event", createdAt: ago(0, 1) },
      { businessId: business.id, locationId: String(loc1.id), customerName: "Visitor", actionType: "RATING", starRating: 5, sourceTag: "counter-standee", status: "event", createdAt: ago(0, 2) },
      { businessId: business.id, locationId: String(loc1.id), customerName: "Visitor", actionType: "RATING", starRating: 4, sourceTag: "table-4", status: "event", createdAt: ago(0, 4) },
      { businessId: business.id, locationId: String(loc2.id), customerName: "Visitor", actionType: "RATING", starRating: 5, sourceTag: "counter-standee", status: "event", createdAt: ago(0, 6) },
      { businessId: business.id, locationId: String(loc1.id), customerName: "Visitor", actionType: "RATING", starRating: 5, sourceTag: "receipt-print", status: "event", createdAt: ago(0, 9) },
      { businessId: business.id, locationId: String(loc2.id), customerName: "Visitor", actionType: "RATING", starRating: 3, sourceTag: "table-2", status: "event", createdAt: ago(0, 11) },
      { businessId: business.id, locationId: String(loc1.id), customerName: "Visitor", actionType: "RATING", starRating: 5, sourceTag: "table-4", status: "event", createdAt: ago(1, 1) },
      { businessId: business.id, locationId: String(loc1.id), customerName: "Visitor", actionType: "RATING", starRating: 4, sourceTag: "counter-standee", status: "event", createdAt: ago(1, 3) },
      { businessId: business.id, locationId: String(loc2.id), customerName: "Visitor", actionType: "RATING", starRating: 2, sourceTag: "table-2", status: "event", createdAt: ago(1, 5) },
      { businessId: business.id, locationId: String(loc1.id), customerName: "Visitor", actionType: "RATING", starRating: 5, sourceTag: "counter-standee", status: "event", createdAt: ago(1, 7) },
      { businessId: business.id, locationId: String(loc2.id), customerName: "Visitor", actionType: "RATING", starRating: 5, sourceTag: "receipt-print", status: "event", createdAt: ago(1, 8) },
      { businessId: business.id, locationId: String(loc1.id), customerName: "Visitor", actionType: "RATING", starRating: 4, sourceTag: "table-4", status: "event", createdAt: ago(2, 2) },
    ]);
  }

  // ── Private feedback vault (Reputation Shield) ───────────────────────────
  const [fbCount] = await db
    .select({ count: sql`count(*)::int` })
    .from(shieldedFeedback)
    .where(eq(shieldedFeedback.locationId, loc1.id));

  if (Number(fbCount?.count ?? 0) === 0) {
    await db.insert(shieldedFeedback).values([
      {
        locationId: loc1.id, rating: 2,
        feedback: "Waited 25 minutes past my appointment slot. Please improve scheduling.",
        customerPhone: "+91 90123 45671",
        resolved: false, createdAt: ago(4, 2),
      },
      {
        locationId: loc2.id, rating: 3,
        feedback: "The hair wash area felt a little cramped during rush hour.",
        customerPhone: "+91 90123 45672",
        resolved: true, createdAt: ago(9, 5),
      },
    ]);
  }

  // ── Customer CRM ─────────────────────────────────────────────────────────
  const [custCount] = await db
    .select({ count: sql`count(*)::int` })
    .from(customers)
    .where(eq(customers.businessId, business.id));

  if (Number(custCount?.count ?? 0) === 0) {
    await db.insert(customers).values([
      {
        businessId: business.id, name: "Sneha Patil", whatsappNumber: "+91 90123 45670",
        source: "QR Scan", tags: ["VIP", "Hair Spa"], lastActive: ago(0, 3),
      },
      {
        businessId: business.id, name: "Vikas Jadhav", whatsappNumber: "+91 90123 45671",
        source: "QR Scan", tags: ["Needs Follow-up"], lastActive: ago(4, 2),
      },
    ]);
  }

  return business;
}

// --- Add this at the very bottom of src/lib/demo-seed.js ---
import { fileURLToPath } from 'url';

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  // Provide a test/admin user ID to seed data for
  const targetUserId = process.argv[2] || "default-user-id";
  
  console.log(`Running demo seed for user: ${targetUserId}...`);
  ensureDemoData(targetUserId)
    .then(() => {
      console.log("✅ Seeding completed successfully!");
      process.exit(0);
    })
    .catch((err) => {
      console.error("❌ Seeding failed:", err);
      process.exit(1);
    });
}