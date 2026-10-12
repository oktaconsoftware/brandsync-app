import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, websiteCards } from "@/db/schema";
import { auth } from "@/auth";
import { eq } from "drizzle-orm";
import {
  ALLOWED_THEMES,
  isValidTheme,
  normalizeTheme,
} from "@/app/(dashboard)/dashboard/websitecard/themes/themeRegistry";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [biz] = await db
      .select({ id: businesses.id, slug: businesses.slug, businessName: businesses.businessName })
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

    const newStatus = "published";

    const [card] = await db
      .select({ id: websiteCards.id })
      .from(websiteCards)
      .where(eq(websiteCards.businessId, biz.id))
      .limit(1);

    const updatePayload = {
      status: newStatus,
      updatedAt: new Date(),
    };

    let validatedTheme = null;
    if (body.theme !== undefined && body.theme !== null) {
      const rawThemeInput =
        typeof body.theme === "object" && body.theme !== null
          ? (body.theme.id || body.theme.name || "")
          : body.theme;

      if (!isValidTheme(rawThemeInput)) {
        return NextResponse.json(
          { error: `Invalid theme. Allowed values: ${ALLOWED_THEMES.join(", ")}` },
          { status: 400 }
        );
      }
      validatedTheme = normalizeTheme(rawThemeInput);
      updatePayload.theme = validatedTheme;
    }
    const rawShowLogo = body.showLogo !== undefined ? body.showLogo : body.show_logo;
    if (rawShowLogo !== undefined && rawShowLogo !== null) {
      const isFalse = rawShowLogo === false || rawShowLogo === "false" || rawShowLogo === 0 || rawShowLogo === "0";
      updatePayload.showLogo = !isFalse;
    }
    if (body.headerData) updatePayload.headerData = body.headerData;
    if (body.heroData) updatePayload.heroData = body.heroData;
    if (body.aboutData) updatePayload.aboutData = body.aboutData;
    if (body.instagramData) updatePayload.instagramData = body.instagramData;
    if (body.photosData) updatePayload.photosData = body.photosData;
    if (body.videosData) updatePayload.videosData = body.videosData;
    if (body.reviewsData) updatePayload.reviewsData = body.reviewsData;
    if (body.footerData) updatePayload.footerData = body.footerData;

    let updatedCard;
    if (card) {
      const [u] = await db
        .update(websiteCards)
        .set(updatePayload)
        .where(eq(websiteCards.businessId, biz.id))
        .returning();
      updatedCard = u;
    } else {
      const isFalse = rawShowLogo === false || rawShowLogo === "false" || rawShowLogo === 0 || rawShowLogo === "0";
      const showLogoVal = (rawShowLogo !== undefined && rawShowLogo !== null) ? !isFalse : true;
      const [inserted] = await db
        .insert(websiteCards)
        .values({
          businessId: biz.id,
          theme: validatedTheme || "modern",
          showLogo: showLogoVal,
          headerData: body.headerData || {},
          heroData: body.heroData || {},
          aboutData: body.aboutData || {},
          instagramData: body.instagramData || {},
          photosData: body.photosData || [],
          videosData: body.videosData || [],
          reviewsData: body.reviewsData || {},
          footerData: body.footerData || {},
          status: newStatus,
          createdAt: new Date(),
          updatedAt: new Date(),
        })
        .returning();
      updatedCard = inserted;
    }

    const slug = biz.slug || biz.id;

    return NextResponse.json({
      success: true,
      status: updatedCard.status,
      websiteCard: updatedCard,
      slug,
    });
  } catch (err) {
    console.error("[POST /api/websitecard/publish]", err);
    return NextResponse.json({ error: "Failed to update publish status" }, { status: 500 });
  }
}

export async function PATCH(req) {
  return POST(req);
}
