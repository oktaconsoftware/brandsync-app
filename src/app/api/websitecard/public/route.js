import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, websiteCards, websiteItems } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { signBusinessId, isReviewConfigured } from "@/lib/reviewLink";

export const dynamic = "force-dynamic";

/* =========================================================
   SHARED PUBLIC DATA LOADER
   Used by public route handler & Server Component /website/[slug]
========================================================= */
export async function loadPublicWebsiteData(slug) {
  if (!slug) return null;

  // Try finding business by slug first, fallback to numeric ID
  let [biz] = await db
    .select({
      id: businesses.id,
      slug: businesses.slug,
      businessName: businesses.businessName,
      description: businesses.description,
      logoUrl: businesses.logoUrl,
      phone: businesses.businessPhone,
      email: businesses.emailAddress,
      businessPhone: businesses.businessPhone,
      emailAddress: businesses.emailAddress,
      shippingAddress: businesses.shippingAddress,
      city: businesses.city,
      state: businesses.state,
      shippingPincode: businesses.shippingPincode,
      instagramUrl: businesses.instagramUrl,
      facebookUrl: businesses.facebookUrl,
      googleMapsUrl: businesses.googleMapsUrl,
      googleReviewUrl: businesses.googleReviewUrl,
      googlePlaceId: businesses.googlePlaceId,
    })
    .from(businesses)
    .where(eq(businesses.slug, slug))
    .limit(1);

  if (!biz && !isNaN(Number(slug))) {
    [biz] = await db
      .select({
        id: businesses.id,
        slug: businesses.slug,
        businessName: businesses.businessName,
        description: businesses.description,
        logoUrl: businesses.logoUrl,
        phone: businesses.businessPhone,
        email: businesses.emailAddress,
        businessPhone: businesses.businessPhone,
        emailAddress: businesses.emailAddress,
        shippingAddress: businesses.shippingAddress,
        city: businesses.city,
        state: businesses.state,
        shippingPincode: businesses.shippingPincode,
        instagramUrl: businesses.instagramUrl,
        facebookUrl: businesses.facebookUrl,
        googleMapsUrl: businesses.googleMapsUrl,
        googleReviewUrl: businesses.googleReviewUrl,
        googlePlaceId: businesses.googlePlaceId,
      })
      .from(businesses)
      .where(eq(businesses.id, Number(slug)))
      .limit(1);
  }

  if (!biz) return null;

  // Fetch website card for this business
  const [card] = await db
    .select()
    .from(websiteCards)
    .where(eq(websiteCards.businessId, biz.id))
    .limit(1);

  // SECURITY CHECK: Only allow access if website exists and status is "published"
  if (!card || card.status !== "published") {
    return null;
  }

  // Fetch only active items (isActive = true)
  const items = await db
    .select()
    .from(websiteItems)
    .where(
      and(
        eq(websiteItems.websiteCardId, card.id),
        eq(websiteItems.isActive, true)
      )
    )
    .orderBy(sql`${websiteItems.sortOrder} ASC, ${websiteItems.createdAt} ASC`);

  let reviewToken = null;
  let reviewUrl = "";
  try {
    reviewToken = signBusinessId(biz.id);
    reviewUrl = reviewToken ? `/review/${reviewToken}` : "";
  } catch (e) {
    console.warn("[loadPublicWebsiteData] Failed to sign review token:", e);
  }

  const hasReviewDestination = isReviewConfigured(biz);

  const enrichedReviewsData = {
    heading: "Rate Us on Google",
    subheading: "Your feedback helps us grow and serve our community better.",
    buttonText: "Rate Us on Google",
    ...(card.reviewsData || {}),
    reviewToken,
    reviewUrl,
    googleReviewUrl: biz.googleReviewUrl || "",
    googlePlaceId: biz.googlePlaceId || "",
    isReviewConfigured: hasReviewDestination,
  };

  return {
    business: {
      ...biz,
      reviewToken,
      reviewUrl,
      isReviewConfigured: hasReviewDestination,
    },
    websiteCard: {
      ...card,
      reviewsData: enrichedReviewsData,
    },
    items: items || [],
  };
}

/* =========================================================
   GET /api/websitecard/public?slug=...
========================================================= */
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");

    if (!slug) {
      return NextResponse.json({ error: "Business slug is required" }, { status: 400 });
    }

    const data = await loadPublicWebsiteData(slug);

    if (!data) {
      return NextResponse.json(
        { error: "Website not found or not published" },
        { status: 404 }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("[GET /api/websitecard/public]", err);
    return NextResponse.json({ error: "Failed to load public website" }, { status: 500 });
  }
}
