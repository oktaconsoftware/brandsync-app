import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses, websiteCards, websiteItems } from "@/db/schema";
import { auth } from "@/auth";
import { eq, and, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

const ALLOWED_ITEM_TYPES = ["service", "product"];

/* =========================================================
   GET /api/websitecard/items
   STRICTLY READ-ONLY. Never creates DB records on GET.
========================================================= */
export async function GET() {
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

    const [card] = await db
      .select({ id: websiteCards.id })
      .from(websiteCards)
      .where(eq(websiteCards.businessId, biz.id))
      .limit(1);

    if (!card) {
      return NextResponse.json({ items: [] });
    }

    const items = await db
      .select()
      .from(websiteItems)
      .where(eq(websiteItems.websiteCardId, card.id))
      .orderBy(sql`${websiteItems.sortOrder} ASC, ${websiteItems.createdAt} ASC`);

    return NextResponse.json({ items: items || [] });
  } catch (err) {
    console.error("[GET /api/websitecard/items]", err);
    return NextResponse.json({ error: "Failed to fetch items" }, { status: 500 });
  }
}

/* Helper to get or create websiteCard on mutation */
async function ensureWebsiteCard(businessId) {
  let [card] = await db
    .select({ id: websiteCards.id })
    .from(websiteCards)
    .where(eq(websiteCards.businessId, businessId))
    .limit(1);

  if (!card) {
    [card] = await db
      .insert(websiteCards)
      .values({
        businessId,
        theme: "modern",
        status: "draft",
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning({ id: websiteCards.id });
  }

  return card;
}

/* =========================================================
   POST /api/websitecard/items
   Create a new service or product item (or update if id supplied)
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

    const rawType = String(body.type || "").toLowerCase().trim();
    if (!ALLOWED_ITEM_TYPES.includes(rawType)) {
      return NextResponse.json(
        { error: "Invalid item type. Allowed values: service, product" },
        { status: 400 }
      );
    }

    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Item title is required" }, { status: 400 });
    }

    const card = await ensureWebsiteCard(biz.id);

    const payload = {
      websiteCardId: card.id,
      businessId: biz.id,
      type: rawType,
      title,
      description: String(body.description || "").trim() || null,
      imageUrl: body.imageUrl || null,
      price: body.price != null ? String(body.price).trim() : null,
      sortOrder: Number(body.sortOrder || 0),
      isActive: body.isActive !== false,
      updatedAt: new Date(),
    };

    let resultItem;
    if (body.id) {
      // Verify ownership before updating
      const [existing] = await db
        .select({ id: websiteItems.id })
        .from(websiteItems)
        .where(
          and(
            eq(websiteItems.id, body.id),
            eq(websiteItems.businessId, biz.id)
          )
        )
        .limit(1);

      if (!existing) {
        return NextResponse.json({ error: "Item not found or access denied" }, { status: 403 });
      }

      const [updated] = await db
        .update(websiteItems)
        .set(payload)
        .where(
          and(
            eq(websiteItems.id, body.id),
            eq(websiteItems.businessId, biz.id)
          )
        )
        .returning();

      resultItem = updated;
    } else {
      const [inserted] = await db
        .insert(websiteItems)
        .values(payload)
        .returning();

      resultItem = inserted;
    }

    return NextResponse.json({
      success: true,
      item: resultItem,
    });
  } catch (err) {
    console.error("[POST /api/websitecard/items]", err);
    return NextResponse.json({ error: "Failed to save item" }, { status: 500 });
  }
}

/* =========================================================
   PUT /api/websitecard/items
   Explicit update operation for an existing website item
========================================================= */
export async function PUT(req) {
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

    if (!body.id) {
      return NextResponse.json({ error: "Item ID is required for update" }, { status: 400 });
    }

    const rawType = String(body.type || "").toLowerCase().trim();
    if (!ALLOWED_ITEM_TYPES.includes(rawType)) {
      return NextResponse.json(
        { error: "Invalid item type. Allowed values: service, product" },
        { status: 400 }
      );
    }

    const title = String(body.title || "").trim();
    if (!title) {
      return NextResponse.json({ error: "Item title is required" }, { status: 400 });
    }

    // Verify ownership
    const [existing] = await db
      .select({ id: websiteItems.id, websiteCardId: websiteItems.websiteCardId })
      .from(websiteItems)
      .where(
        and(
          eq(websiteItems.id, body.id),
          eq(websiteItems.businessId, biz.id)
        )
      )
      .limit(1);

    if (!existing) {
      return NextResponse.json({ error: "Item not found or access denied" }, { status: 403 });
    }

    const payload = {
      type: rawType,
      title,
      description: String(body.description || "").trim() || null,
      imageUrl: body.imageUrl || null,
      price: body.price != null ? String(body.price).trim() : null,
      sortOrder: Number(body.sortOrder || 0),
      isActive: body.isActive !== false,
      updatedAt: new Date(),
    };

    const [updated] = await db
      .update(websiteItems)
      .set(payload)
      .where(
        and(
          eq(websiteItems.id, body.id),
          eq(websiteItems.businessId, biz.id)
        )
      )
      .returning();

    return NextResponse.json({
      success: true,
      item: updated,
    });
  } catch (err) {
    console.error("[PUT /api/websitecard/items]", err);
    return NextResponse.json({ error: "Failed to update item" }, { status: 500 });
  }
}

/* =========================================================
   DELETE /api/websitecard/items
   Delete a service or product item with business ownership check
========================================================= */
export async function DELETE(req) {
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

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Item ID is required" }, { status: 400 });
    }

    const itemId = Number(id);

    // Enforce business ownership check before deleting
    const deleted = await db
      .delete(websiteItems)
      .where(
        and(
          eq(websiteItems.id, itemId),
          eq(websiteItems.businessId, biz.id)
        )
      )
      .returning();

    if (!deleted.length) {
      return NextResponse.json({ error: "Item not found or unauthorized" }, { status: 404 });
    }

    return NextResponse.json({ success: true, deletedId: itemId });
  } catch (err) {
    console.error("[DELETE /api/websitecard/items]", err);
    return NextResponse.json({ error: "Failed to delete item" }, { status: 500 });
  }
}
