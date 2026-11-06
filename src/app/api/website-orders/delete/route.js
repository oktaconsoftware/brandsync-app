import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, ecommerceOrders, ecommerceOrderItems } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function DELETE(req) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const [business] = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json(
        { success: false, error: "Business not found" },
        { status: 404 }
      );
    }

    const { searchParams } = new URL(req.url);
    let orderId = searchParams.get("id");

    // Also check JSON body if not in query params
    if (!orderId) {
      try {
        const body = await req.json();
        orderId = body?.orderId || body?.id;
      } catch {
        // body might be empty, that's fine
      }
    }

    const parsedOrderId = Number(orderId);
    if (!parsedOrderId || isNaN(parsedOrderId)) {
      return NextResponse.json(
        { success: false, error: "Valid order ID is required" },
        { status: 400 }
      );
    }

    // Check that order exists and belongs to this business
    const [existingOrder] = await db
      .select({ id: ecommerceOrders.id, orderNumber: ecommerceOrders.orderNumber })
      .from(ecommerceOrders)
      .where(
        and(
          eq(ecommerceOrders.id, parsedOrderId),
          eq(ecommerceOrders.businessId, business.id)
        )
      )
      .limit(1);

    if (!existingOrder) {
      return NextResponse.json(
        { success: false, error: "Order not found or access denied" },
        { status: 404 }
      );
    }

    // Safely delete order and items in transaction
    await db.transaction(async (tx) => {
      await tx
        .delete(ecommerceOrderItems)
        .where(eq(ecommerceOrderItems.orderId, parsedOrderId));

      await tx
        .delete(ecommerceOrders)
        .where(
          and(
            eq(ecommerceOrders.id, parsedOrderId),
            eq(ecommerceOrders.businessId, business.id)
          )
        );
    });

    return NextResponse.json({
      success: true,
      message: `Order #${existingOrder.orderNumber} deleted successfully.`,
      deletedOrderId: parsedOrderId,
    });
  } catch (error) {
    console.error("[DELETE /api/website-orders/delete]", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete order" },
      { status: 500 }
    );
  }
}

