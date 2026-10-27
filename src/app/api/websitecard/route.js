import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, websiteCards, websiteItems } from "@/db/schema";
import { auth } from "@/auth";
import { eq, sql } from "drizzle-orm";
import { deleteWebsiteR2Data } from "@/lib/websiteBuilderR2";
import {
  ALLOWED_THEMES,
  isValidTheme,
  normalizeTheme,
} from "@/app/(dashboard)/dashboard/websitecard/themes/themeRegistry";
import { signBusinessId, isReviewConfigured } from "@/lib/reviewLink";

export const dynamic = "force-dynamic";

export { ALLOWED_THEMES };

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
        googlePlaceId: businesses.googlePlaceId,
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

    let reviewToken = null;
    let reviewUrl = "";
    try {
      reviewToken = signBusinessId(biz.id);
      reviewUrl = reviewToken ? `/review/${reviewToken}` : "";
    } catch (e) {
      console.warn("[GET /api/websitecard] Failed to sign review token:", e);
    }

    const hasReviewDestination = isReviewConfigured(biz);

    const enrichedWebsiteCard = card
      ? {
          ...card,
          reviewsData: {
            heading: "Rate Us on Google",
            subheading: "Your feedback helps us grow and serve our community better.",
            buttonText: "Rate Us on Google",
            ...(card.reviewsData || {}),
            reviewToken,
            reviewUrl,
            googleReviewUrl: biz.googleReviewUrl || "",
            googlePlaceId: biz.googlePlaceId || "",
            isReviewConfigured: hasReviewDestination,
          },
        }
      : null;

    return NextResponse.json({
      business: {
        ...biz,
        reviewToken,
        reviewUrl,
        isReviewConfigured: hasReviewDestination,
      },
      websiteCard: enrichedWebsiteCard,
      items: items || [],
      businessType,
      limits,
      reviewToken,
      reviewUrl,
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
      .select({
        id: businesses.id,
        googleReviewUrl: businesses.googleReviewUrl,
        googlePlaceId: businesses.googlePlaceId,
      })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!biz) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    let body = {};
    try {
      body = await req.json();
    } catch (e) {
      body = {};
    }

    const rawThemeInput =
      typeof body.theme === "object" && body.theme !== null
        ? (body.theme.id || body.theme.name || "")
        : body.theme;

    if (rawThemeInput !== undefined && rawThemeInput !== null) {
      if (!isValidTheme(rawThemeInput)) {
        return NextResponse.json(
          { error: `Invalid theme. Allowed values: ${ALLOWED_THEMES.join(", ")}` },
          { status: 400 }
        );
      }
    }

    const theme =
      rawThemeInput !== undefined && rawThemeInput !== null
        ? normalizeTheme(rawThemeInput)
        : "modern";

    const rawShowLogo = body.showLogo !== undefined ? body.showLogo : body.show_logo;

    let reviewToken = null;
    let reviewUrl = "";
    try {
      reviewToken = signBusinessId(biz.id);
      reviewUrl = reviewToken ? `/review/${reviewToken}` : "";
    } catch (e) {
      console.warn("[POST /api/websitecard] Failed to sign review token:", e);
    }

    const payload = {
      headerData: body.headerData || {},
      heroData: body.heroData || {},
      aboutData: body.aboutData || {},
      instagramData: body.instagramData || {},
      photosData: Array.isArray(body.photosData) ? body.photosData : [],
      videosData: Array.isArray(body.videosData) ? body.videosData : [],
      reviewsData: {
        heading: "Rate Us on Google",
        subheading: "Your feedback helps us grow and serve our community better.",
        buttonText: "Rate Us on Google",
        ...(body.reviewsData || {}),
        reviewToken,
        reviewUrl,
        googleReviewUrl: biz.googleReviewUrl || "",
        googlePlaceId: biz.googlePlaceId || "",
        isReviewConfigured: isReviewConfigured(biz),
      },
      footerData: body.footerData || {},
      status: body.status === "published" ? "published" : "draft",
      updatedAt: new Date(),
    };

    if (rawThemeInput !== undefined && rawThemeInput !== null) {
      payload.theme = theme;
    }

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
      if (!payload.theme) {
        payload.theme = "modern";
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

export async function PATCH(req) {
  return POST(req);
}

/* =========================================================
   DELETE /api/websitecard
   PERMANENTLY DELETES Website Builder website:
   1. Authenticates current user & scopes to authenticated business
   2. Gathers all website-owned image references
   3. Cleans up all R2 objects strictly under website/{businessId}/
   4. Transactionally deletes website_items and website_cards records
   5. Preserves the businesses table record & unrelated business data
========================================================= */
export async function DELETE() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const [biz] = await db
      .select({ id: businesses.id, slug: businesses.slug, businessName: businesses.businessName })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!biz) {
      return NextResponse.json({ success: false, error: "Business not found" }, { status: 404 });
    }

    // 1. Fetch current website card
    const [existingCard] = await db
      .select()
      .from(websiteCards)
      .where(eq(websiteCards.businessId, biz.id))
      .limit(1);

    // 2. Fetch all website items for this business
    const items = await db
      .select()
      .from(websiteItems)
      .where(eq(websiteItems.businessId, biz.id));

    // 3. Collect explicit image references for R2 cleanup
    const explicitKeys = [];
    if (existingCard) {
      if (existingCard.headerData?.logo) explicitKeys.push(existingCard.headerData.logo);
      if (existingCard.headerData?.logoUrl) explicitKeys.push(existingCard.headerData.logoUrl);
      if (existingCard.heroData?.image) explicitKeys.push(existingCard.heroData.image);
      if (existingCard.heroData?.imageUrl) explicitKeys.push(existingCard.heroData.imageUrl);
      if (existingCard.aboutData?.imageUrl) explicitKeys.push(existingCard.aboutData.imageUrl);
      if (existingCard.aboutData?.image) explicitKeys.push(existingCard.aboutData.image);
      if (Array.isArray(existingCard.photosData)) {
        for (const photo of existingCard.photosData) {
          if (photo?.key) explicitKeys.push(photo.key);
          if (photo?.url) explicitKeys.push(photo.url);
        }
      }
    }

    for (const item of items) {
      if (item.imageUrl) explicitKeys.push(item.imageUrl);
    }

    // 4. Clean up R2 assets strictly belonging to this website (website/${biz.id}/)
    const r2Result = await deleteWebsiteR2Data(biz.id, explicitKeys);

    // 5. Transactionally delete database records (website items and website card)
    await db.transaction(async (tx) => {
      await tx
        .delete(websiteItems)
        .where(eq(websiteItems.businessId, biz.id));

      await tx
        .delete(websiteCards)
        .where(eq(websiteCards.businessId, biz.id));
    });

    return NextResponse.json({
      success: true,
      message: "Website and all associated assets deleted permanently.",
      deletedR2Count: r2Result.deletedCount,
      r2Errors: r2Result.errors,
    });
  } catch (err) {
    console.error("[DELETE /api/websitecard]", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to delete website" },
      { status: 500 }
    );
  }
}

