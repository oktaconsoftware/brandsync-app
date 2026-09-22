import { NextResponse } from "next/server";
import { db } from "@/db";
import { ecommerceCarts, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    const body = await req.json();
    const { action = "save", businessId, cartToken, customerName, customerPhone, customerAddress, items = [] } = body;

    const bId = Number(businessId);
    if (!bId || isNaN(bId) || !cartToken) {
      return NextResponse.json(
        { error: "Valid businessId and cartToken are required." },
        { status: 400 }
      );
    }

    // Verify business exists
    const [biz] = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(eq(businesses.id, bId))
      .limit(1);

    if (!biz) {
      return NextResponse.json(
        { error: "Business not found." },
        { status: 404 }
      );
    }

    if (action === "get") {
      const [cart] = await db
        .select()
        .from(ecommerceCarts)
        .where(
          and(
            eq(ecommerceCarts.businessId, bId),
            eq(ecommerceCarts.cartToken, String(cartToken)),
            eq(ecommerceCarts.status, "active")
          )
        )
        .limit(1);

      return NextResponse.json({ success: true, cart: cart || null });
    }

    // Action: save / sync
    const [existingCart] = await db
      .select()
      .from(ecommerceCarts)
      .where(
        and(
          eq(ecommerceCarts.businessId, bId),
          eq(ecommerceCarts.cartToken, String(cartToken)),
          eq(ecommerceCarts.status, "active")
        )
      )
      .limit(1);

    let resultCart;

    if (existingCart) {
      const [updated] = await db
        .update(ecommerceCarts)
        .set({
          customerName: customerName ?? existingCart.customerName,
          customerPhone: customerPhone ?? existingCart.customerPhone,
          customerAddress: customerAddress ?? existingCart.customerAddress,
          items: items || [],
          updatedAt: new Date(),
        })
        .where(eq(ecommerceCarts.id, existingCart.id))
        .returning();
      resultCart = updated;
    } else {
      const [inserted] = await db
        .insert(ecommerceCarts)
        .values({
          businessId: bId,
          cartToken: String(cartToken),
          customerName: customerName || null,
          customerPhone: customerPhone || null,
          customerAddress: customerAddress || null,
          items: items || [],
          status: "active",
        })
        .returning();
      resultCart = inserted;
    }

    return NextResponse.json({
      success: true,
      cart: resultCart,
    });
  } catch (error) {
    console.error("[POST /api/ecommerce/cart]", error);
    return NextResponse.json(
      { error: "Failed to process cart request." },
      { status: 500 }
    );
  }
}
