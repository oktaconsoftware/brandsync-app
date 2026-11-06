import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, ecommerceOrders } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const VALID_STATUSES = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

const ALLOWED_TRANSITIONS = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["processing", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered", "cancelled"],
  delivered: [],
  cancelled: [],
};

export async function PATCH(req) {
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

    const body = await req.json();
    const { orderId, status: rawStatus, paymentStatus, notes } = body;

    const parsedOrderId = Number(orderId);
    if (!parsedOrderId || isNaN(parsedOrderId)) {
      return NextResponse.json(
        { success: false, error: "Valid orderId is required" },
        { status: 400 }
      );
    }

    // Verify order exists and belongs to this business
    const [existingOrder] = await db
      .select()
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
        { success: false, error: "Order not found or unauthorized access" },
        { status: 404 }
      );
    }

    const currentStatus = String(existingOrder.status || "pending").toLowerCase();
    const updatePayload = {
      updatedAt: new Date(),
    };

    if (rawStatus !== undefined && rawStatus !== null) {
      const nextStatus = String(rawStatus).trim().toLowerCase();

      if (!VALID_STATUSES.includes(nextStatus)) {
        return NextResponse.json(
          {
            success: false,
            error: `Invalid status "${nextStatus}". Allowed values: ${VALID_STATUSES.join(", ")}`,
          },
          { status: 400 }
        );
      }

      if (nextStatus !== currentStatus) {
        const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
        if (!allowed.includes(nextStatus)) {
          return NextResponse.json(
            {
              success: false,
              error: `Invalid status transition from "${currentStatus}" to "${nextStatus}". Allowed next steps: ${
                allowed.length > 0 ? allowed.join(", ") : "None (final state)"
              }`,
            },
            { status: 400 }
          );
        }

        updatePayload.status = nextStatus;

        // Automatically update payment status to 'paid' when delivered if payment was pending and COD
        if (nextStatus === "delivered" && existingOrder.paymentStatus === "pending") {
          updatePayload.paymentStatus = "paid";
        }
      }
    }

    if (paymentStatus !== undefined && paymentStatus !== null) {
      const pStatus = String(paymentStatus).trim().toLowerCase();
      if (["pending", "paid", "failed"].includes(pStatus)) {
        updatePayload.paymentStatus = pStatus;
      }
    }

    if (notes !== undefined) {
      updatePayload.notes = typeof notes === "string" ? notes.trim() : null;
    }

    const [updatedOrder] = await db
      .update(ecommerceOrders)
      .set(updatePayload)
      .where(
        and(
          eq(ecommerceOrders.id, parsedOrderId),
          eq(ecommerceOrders.businessId, business.id)
        )
      )
      .returning();

    return NextResponse.json({
      success: true,
      message: `Order #${updatedOrder.orderNumber} status updated to ${updatedOrder.status}`,
      order: updatedOrder,
    });
  } catch (error) {
    console.error("[PATCH /api/website-orders/status]", error);
    return NextResponse.json(
      { success: false, error: "Failed to update order status" },
      { status: 500 }
    );
  }
}

