import { NextResponse } from "next/server";
import { db } from "@/db";
import { menus, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export const dynamic = "force-dynamic";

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

    // 3. Get only this business's menu
    const items = await db
      .select()
      .from(menus)
      .where(eq(menus.businessId, business.id));

    return NextResponse.json({
      theme: "classic",
      businessName: business.name || "",
      logoUrl: business.logoUrl || "",
      menus: items,
    });
  } catch (error) {
    console.error("[GET /api/business/menu]", error);

    return NextResponse.json(
      { error: "Failed to load menu" },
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
    const { items } = await req.json();

    // 4. Delete existing menu of THIS business only
    await db
      .delete(menus)
      .where(eq(menus.businessId, businessId));

    // 5. Insert latest menu records
    if (Array.isArray(items) && items.length > 0) {
      const toInsert = items.map((item) => ({
        businessId,
        userId: session.user.id,

        menuId: item.menuId,
        submenuId: item.submenuId,

        menuName: item.menuName,
        submenuName: item.submenuName,

        price: String(item.price),

        description: item.description || null,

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
    });
  } catch (error) {
    console.error("[POST /api/business/menu]", error);

    return NextResponse.json(
      { error: "Failed to save menu" },
      { status: 500 }
    );
  }
}