import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, websiteCards, websiteItems } from "@/db/schema";
import { auth } from "@/auth";
import { eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

const ALLOWED_THEMES = ["modern", "minimal", "bold", "luxury", "fashion"];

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
      .select({ id: businesses.id, businessName: businesses.businessName, slug: businesses.slug })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!biz) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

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
