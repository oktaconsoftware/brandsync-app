import { NextResponse } from "next/server";
import { db } from "@/db";
import { menus, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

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

// GET - Fetch current business menu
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

    // 3. Get only this business's menu
    const items = await db
      .select()
      .from(menus)
      .where(eq(menus.businessId, business.id));

    const rawTheme = items.find((i) => i.theme)?.theme;
    const savedTheme = normalizeTheme(rawTheme);

    return NextResponse.json({
      theme: savedTheme,
      businessName: business.businessName || business.ownerName || "",
      logoUrl: business.logoUrl || "",
      slug: activeSlug,
      menus: items,
    });
  } catch (error) {
    console.error("[GET /api/business/menu]", error);

    return NextResponse.json(
      { error: error.message || "Failed to load menu" },
      { status: 500 }
    );
  }
}

// POST - Save current business menu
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

    const businessId = business.id;

    // 3. Read request body
    const { theme, items } = await req.json();
    const selectedTheme = normalizeTheme(theme);

    // 4. Delete existing menu of THIS business only
    await db
      .delete(menus)
      .where(eq(menus.businessId, businessId));

    // 5. Insert latest menu records
    if (Array.isArray(items) && items.length > 0) {
      const toInsert = items.map((item) => ({
        businessId,
        userId: session.user.id,

        menuId: Number(item.menuId),
        submenuId: Number(item.submenuId),

        menuName: String(item.menuName || ""),
        submenuName: String(item.submenuName || ""),

        price: String(item.price || "0.00"),

        description: item.description || null,
        theme: selectedTheme,

        isAvailable: item.isAvailable ?? true,
        isActive: item.isActive ?? true,
      }));

      await db
        .insert(menus)
        .values(toInsert);
    }

    return NextResponse.json({
      success: true,
      message: "Menu saved successfully",
      theme: selectedTheme,
    });
  } catch (error) {
    console.error("[POST /api/business/menu]", error);

    return NextResponse.json(
      { error: error.message || "Failed to save menu" },
      { status: 500 }
    );
  }
}