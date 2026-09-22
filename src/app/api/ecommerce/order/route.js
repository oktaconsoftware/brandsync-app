import { NextResponse } from "next/server";
import { db } from "@/db";
import { ecommerceOrders, ecommerceOrderItems, ecommerceCarts, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export const dynamic = "force-dynamic";

/**
 * Helper to parse any price string/number into an integer
 * e.g. "₹450", "450", "₹1,200", "500/hr" -> 450, 1200, 500
 */
function parsePrice(val) {
  if (val === null || val === undefined) return 0;
  if (typeof val === "number") return isNaN(val) ? 0 : Math.round(val);
  const str = String(val).replace(/,/g, "");
  const match = str.match(/\d+(\.\d+)?/);
  return match ? Math.round(parseFloat(match[0])) : 0;
}

/**
 * Helper to generate a unique order number like #BS-1024
 */
async function generateUniqueOrderNumber() {
  for (let i = 0; i < 10; i++) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const candidate = `BS-${randomNum}`;
    const [existing] = await db
      .select({ id: ecommerceOrders.id })
      .from(ecommerceOrders)
      .where(eq(ecommerceOrders.orderNumber, candidate))
      .limit(1);

    if (!existing) {
      return candidate;
    }
  }
  // Fallback with timestamp if collisions occur
  return `BS-${Date.now().toString().slice(-4)}`;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      businessId,
      cartToken,
      customerName,
      customerPhone,
      customerAddress,
      items = [],
      paymentMethod = "cod",
    } = body;

    const bId = Number(businessId);
    if (!bId || isNaN(bId)) {
      return NextResponse.json(
        { error: "Valid businessId is required." },
        { status: 400 }
      );
    }

    if (!customerName || !customerPhone || !customerAddress) {
      return NextResponse.json(
        { error: "Customer Name, Mobile Number, and Delivery Address are required." },
        { status: 400 }
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty. Please add items before placing an order." },
        { status: 400 }
      );
    }

    // Fetch business details
    const [biz] = await db
      .select({
        id: businesses.id,
        businessName: businesses.businessName,
        businessPhone: businesses.businessPhone,
        phone: businesses.businessPhone,
      })
      .from(businesses)
      .where(eq(businesses.id, bId))
      .limit(1);

    if (!biz) {
      return NextResponse.json(
        { error: "Business not found." },
        { status: 404 }
      );
    }

    // Calculate item snapshots and totals
    let subtotal = 0;
    const preparedItems = items.map((item) => {
      const unitPrice = parsePrice(item.priceNumeric ?? item.price);
      const qty = Math.max(1, Number(item.quantity) || 1);
      const itemTotal = unitPrice * qty;
      subtotal += itemTotal;

      const isService = item.type === "service";
      const rawId = Number(item.id);
      const parsedId = !isNaN(rawId) && rawId > 0 ? rawId : null;

      return {
        itemType: isService ? "service" : "product",
        productId: !isService ? parsedId : null,
        serviceId: isService ? parsedId : null,
        productName: String(item.title || item.name || (isService ? "Service" : "Product")),
        quantity: qty,
        price: unitPrice,
        total: itemTotal,
      };
    });

    const shipping = 0;
    const grandTotal = subtotal + shipping;
    const orderNumber = await generateUniqueOrderNumber();

    // Create order and order items in a transaction
    const createdOrder = await db.transaction(async (tx) => {
      const [order] = await tx
        .insert(ecommerceOrders)
        .values({
          businessId: bId,
          orderNumber,
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          customerAddress: customerAddress.trim(),
          paymentMethod,
          status: "pending",
          subtotal,
          shipping,
          total: grandTotal,
        })
        .returning();

      if (preparedItems.length > 0) {
        await tx.insert(ecommerceOrderItems).values(
          preparedItems.map((pi) => ({
            orderId: order.id,
            itemType: pi.itemType,
            productId: pi.productId,
            serviceId: pi.serviceId,
            productName: pi.productName,
            quantity: pi.quantity,
            price: pi.price,
            total: pi.total,
          }))
        );
      }

      // Mark cart as ordered if cartToken provided
      if (cartToken) {
        await tx
          .update(ecommerceCarts)
          .set({
            status: "ordered",
            updatedAt: new Date(),
          })
          .where(
            and(
              eq(ecommerceCarts.businessId, bId),
              eq(ecommerceCarts.cartToken, String(cartToken)),
              eq(ecommerceCarts.status, "active")
            )
          );
      }

      return order;
    });

    // Format WhatsApp Message
    // Example:
    // New Order - #BS-1024
    //
    // Customer: Rahul Patil
    // Mobile: 98XXXXXXXX
    // Address: Kolhapur
    //
    // Items:
    // 1. Cement
    //    Qty: 10
    //    Rate: ₹450
    //    Total: ₹4,500
    //
    // Grand Total: ₹5,000

    const itemsFormatted = preparedItems
      .map(
        (pi, idx) =>
          `${idx + 1}. ${pi.productName}\n   Qty: ${pi.quantity}\n   Rate: ₹${pi.price.toLocaleString("en-IN")}\n   Total: ₹${pi.total.toLocaleString("en-IN")}`
      )
      .join("\n\n");

    const messageLines = [
      `New Order - #${orderNumber}`,
      "",
      `Customer: ${customerName.trim()}`,
      `Mobile: ${customerPhone.trim()}`,
      `Address: ${customerAddress.trim()}`,
      "",
      "Items:",
      itemsFormatted,
      "",
      `Grand Total: ₹${grandTotal.toLocaleString("en-IN")}`,
    ];

    const fullMessage = messageLines.join("\n");

    // Format Business WhatsApp Number
    let rawPhone = (biz.businessPhone || biz.phone || "").replace(/[^\d]/g, "");
    if (rawPhone.length === 10) {
      rawPhone = `91${rawPhone}`;
    }

    const whatsappUrl = rawPhone
      ? `https://wa.me/${rawPhone}?text=${encodeURIComponent(fullMessage)}`
      : `https://wa.me/?text=${encodeURIComponent(fullMessage)}`;

    return NextResponse.json({
      success: true,
      order: {
        id: createdOrder.id,
        orderNumber,
        subtotal,
        shipping,
        total: grandTotal,
        customerName: createdOrder.customerName,
        customerPhone: createdOrder.customerPhone,
        customerAddress: createdOrder.customerAddress,
      },
      whatsappUrl,
      whatsappMessage: fullMessage,
    });
  } catch (error) {
    console.error("[POST /api/ecommerce/order]", error);
    return NextResponse.json(
      { error: "Failed to create order. Please try again." },
      { status: 500 }
    );
  }
}
