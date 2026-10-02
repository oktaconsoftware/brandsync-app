import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, websiteCards, websiteItems } from "@/db/schema";
import { auth } from "@/auth";
import { eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export const ALLOWED_THEMES = [
  "modern",
  "minimal",
  "bold",
  "luxury",
  "fashion",
  "aurora",
  "editorial",
  "nova",
  "heritage",
  "zen",
  "craft",
  "urban",
  "prestige",
];

export function getLimitsForBusinessType(rawType) {
  const bt = String(rawType || "").toLowerCase().trim();
  if (bt === "product based" || bt === "product_based" || bt === "product") {
    return { products: 20, services: 0 };
  }
  if (bt === "both") {
    return { products: 10, services: 10 };
  }
  return { products: 0, services: 20 };
}

/* =========================================================
   GET /api/websitecard
   STRICTLY READ-ONLY. Returns null if no website card exists.
========================================================= */
export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [biz] = await db
      .select({
        id: businesses.id,
        businessName: businesses.businessName,
        slug: businesses.slug,
        businessType: businesses.businessType,
        description: businesses.description,
        logoUrl: businesses.logoUrl,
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
      })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!biz) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    const businessType = biz.businessType || "Service Based";
    const limits = getLimitsForBusinessType(businessType);

    const [card] = await db
      .select()
      .from(websiteCards)
      .where(eq(websiteCards.businessId, biz.id))
      .limit(1);

    let items = [];
    if (card) {
      items = await db
        .select()
        .from(websiteItems)
        .where(eq(websiteItems.websiteCardId, card.id))
        .orderBy(sql`${websiteItems.sortOrder} ASC, ${websiteItems.createdAt} ASC`);
    }

    return NextResponse.json({
      business: biz,
      websiteCard: card || null,
      items: items || [],
      businessType,
      limits,
    });
  } catch (err) {
    console.error("[GET /api/websitecard]", err);
    return NextResponse.json({ error: "Failed to load website card data" }, { status: 500 });
  }
}

/* =========================================================
   POST /api/websitecard
   Create or update website card configuration
========================================================= */
export async function POST(req) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [biz] = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!biz) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    const body = await req.json();

    const rawTheme = String(body.theme || "").toLowerCase().trim();
    if (body.theme && !ALLOWED_THEMES.includes(rawTheme)) {
      return NextResponse.json(
        { error: `Invalid theme. Allowed values: ${ALLOWED_THEMES.join(", ")}` },
        { status: 400 }
      );
    }
    const theme = ALLOWED_THEMES.includes(rawTheme) ? rawTheme : "modern";
    const rawShowLogo = body.showLogo !== undefined ? body.showLogo : body.show_logo;

    const payload = {
      theme,
      headerData: body.headerData || {},
      heroData: body.heroData || {},
      aboutData: body.aboutData || {},
      instagramData: body.instagramData || {},
      photosData: Array.isArray(body.photosData) ? body.photosData : [],
      videosData: Array.isArray(body.videosData) ? body.videosData : [],
      reviewsData: body.reviewsData || {},
      footerData: body.footerData || {},
      status: body.status === "published" ? "published" : "draft",
      updatedAt: new Date(),
    };

    if (rawShowLogo !== undefined && rawShowLogo !== null) {
      const isFalse = rawShowLogo === false || rawShowLogo === "false" || rawShowLogo === 0 || rawShowLogo === "0";
      payload.showLogo = !isFalse;
    }

    const [existingCard] = await db
      .select({ id: websiteCards.id })
      .from(websiteCards)
      .where(eq(websiteCards.businessId, biz.id))
      .limit(1);

    let resultCard;
    if (existingCard) {
      const [updated] = await db
        .update(websiteCards)
        .set(payload)
        .where(eq(websiteCards.businessId, biz.id))
        .returning();
      resultCard = updated;
    } else {
      if (payload.showLogo === undefined) {
        payload.showLogo = true;
      }
      const [inserted] = await db
        .insert(websiteCards)
        .values({
          businessId: biz.id,
          ...payload,
        })
        .returning();
      resultCard = inserted;
    }

    return NextResponse.json({
      success: true,
      websiteCard: resultCard,
    });
  } catch (err) {
    console.error("[POST /api/websitecard]", err);
    return NextResponse.json({ error: "Failed to save website card" }, { status: 500 });
  }
}
