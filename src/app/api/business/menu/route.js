import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, menus } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { uploadToR2, getR2Object, getBackgroundPublicUrl } from "@/lib/r2";

export const dynamic = "force-dynamic";

const LEGACY_MAP = {
  classic: "theme11",
  minimal: "theme11",
  restaurant: "theme11",
  "classic-minimal": "theme11",
  elegant: "lavender-elegance",
  modern: "theme11",
  cafe: "theme11",
  "botanical-teal": "theme11",
  "dark-luxury": "obsidian-gold",
  premium: "obsidian-gold",
  lookies: "lookies-pop",
  bakery: "lookies-pop",
  "retro-pop-bakery": "lookies-pop",
  horangi: "horangi-doodle",
  korean: "horangi-doodle",
  "korean-doodle-cafe": "horangi-doodle",
  brewhaus: "brewhaus-cobalt",
  cobalt: "brewhaus-cobalt",
  "midnight-cobalt": "brewhaus-cobalt",
  "little-joy": "little-joy-artisan",
  artisan: "little-joy-artisan",
  "artisan-coastal": "little-joy-artisan",
  calmo: "calmo-bistro",
  bistro: "calmo-bistro",
  "bistro-ultramarine": "calmo-bistro",
  theme15: "theme11",
};

function normalizeTheme(id) {
  if (!id) return "theme11";
  const validThemes = [
    "theme11",
    "theme12",
    "theme13",
    "theme14",
    "theme16",
    "theme17",
    "theme18",
    "lavender-elegance",
    "obsidian-gold",
    "lookies-pop",
    "horangi-doodle",
    "brewhaus-cobalt",
    "little-joy-artisan",
    "calmo-bistro",
  ];
  if (validThemes.includes(id)) return id;
  return LEGACY_MAP[id] || "theme11";
}

function slugify(text) {
  if (!text) return "";
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

// GET - Fetch current business menu from Cloudflare R2
export async function GET() {
  try {
    // 1. Authenticate user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Get business belonging to logged-in user
    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json(
        { error: "Business not found" },
        { status: 404 }
      );
    }

    // Ensure business has a slug
    let activeSlug = business.slug;
    if (!activeSlug) {
      const baseSlug = slugify(business.businessName || business.ownerName) || `biz-${business.id}`;
      activeSlug = baseSlug;
      try {
        await db
          .update(businesses)
          .set({ slug: activeSlug })
          .where(eq(businesses.id, business.id));
      } catch (e) {
        console.warn("Could not auto-set business slug", e);
      }
    }

    // 3. Fetch menu data directly from R2 bucket key: menus/[slug].json
    const key = `menus/${activeSlug}.json`;
    try {
      const r2Buffer = await getR2Object(key);
      const menuData = JSON.parse(r2Buffer.toString("utf-8"));

      return NextResponse.json({
        theme: normalizeTheme(menuData.theme),
        businessName: business.businessName || business.ownerName || "",
        logoUrl: business.logoUrl || "",
        slug: activeSlug,
        menus: menuData.menus || [],
        r2Url: getBackgroundPublicUrl(key),
      });
    } catch (r2Error) {
      // If menu file doesn't exist yet in R2, return initial state
      return NextResponse.json({
        theme: "theme11",
        businessName: business.businessName || business.ownerName || "",
        logoUrl: business.logoUrl || "",
        slug: activeSlug,
        menus: [],
        r2Url: getBackgroundPublicUrl(key),
      });
    }
  } catch (error) {
    console.error("[GET /api/business/menu]", error);

    return NextResponse.json(
      { error: error.message || "Failed to load menu" },
      { status: 500 }
    );
  }
}

// POST - Save current business menu directly into Cloudflare R2 & record R2 JSON URL in menus table
export async function POST(req) {
  try {
    // 1. Authenticate user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Get business belonging to logged-in user
    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json(
        { error: "Business not found" },
        { status: 404 }
      );
    }

    // Ensure business has a slug
    let activeSlug = business.slug;
    if (!activeSlug) {
      activeSlug = slugify(business.businessName || business.ownerName) || `biz-${business.id}`;
      try {
        await db
          .update(businesses)
          .set({ slug: activeSlug })
          .where(eq(businesses.id, business.id));
      } catch (e) {
        console.warn("Could not auto-set business slug", e);
      }
    }

    // 3. Read request body
    const { theme, items } = await req.json();
    const selectedTheme = normalizeTheme(theme);

    // 4. Construct JSON payload for R2
    const key = `menus/${activeSlug}.json`;
    const payload = {
      slug: activeSlug,
      businessName: business.businessName || business.ownerName || "",
      logoUrl: business.logoUrl || "",
      theme: selectedTheme,
      updatedAt: new Date().toISOString(),
      menus: Array.isArray(items) ? items : [],
    };

    // 5. Overwrite menus/[slug].json directly in R2 bucket
    await uploadToR2({
      key,
      body: JSON.stringify(payload, null, 2),
      contentType: "application/json",
      cacheControl: "no-cache, no-store, must-revalidate",
    });

    const jsonUrl = getBackgroundPublicUrl(key);

    // 6. Record R2 JSON file URL in menus table in PostgreSQL
    try {
      await db.delete(menus).where(eq(menus.businessId, business.id));
      await db.insert(menus).values({
        businessId: business.id,
        userId: session.user.id,
        menuId: 0,
        submenuId: 0,
        menuName: "R2_CONFIG",
        submenuName: key,
        price: "0.00",
        description: jsonUrl,
        theme: selectedTheme,
        isAvailable: true,
        isActive: true,
      });
    } catch (dbErr) {
      console.warn("Could not record R2 URL in menus table:", dbErr);
    }

    return NextResponse.json({
      success: true,
      message: "Menu saved successfully to R2",
      theme: selectedTheme,
      r2Url: jsonUrl,
    });
  } catch (error) {
    console.error("[POST /api/business/menu]", error);

    return NextResponse.json(
      { error: error.message || "Failed to save menu" },
      { status: 500 }
    );
  }
}
