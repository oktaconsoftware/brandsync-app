import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  ecommerceOrders,
  ecommerceOrderItems,
  ecommerceCarts,
  businesses,
  websiteItems,
} from "@/db/schema";
import { eq, and, inArray } from "drizzle-orm";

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
      customerEmail,
      notes,
      items = [],
      paymentMethod = "cod",
      fulfillmentType = "delivery",
    } = body;

    const bId = Number(businessId);
    if (!bId || isNaN(bId)) {
      return NextResponse.json(
        { error: "Valid businessId is required." },
        { status: 400 }
      );
    }

    const trimmedName = typeof customerName === "string" ? customerName.trim() : "";
    const trimmedPhone = typeof customerPhone === "string" ? customerPhone.trim() : "";
    const trimmedAddress = typeof customerAddress === "string" ? customerAddress.trim() : "";
    const trimmedEmail = typeof customerEmail === "string" && customerEmail.trim() ? customerEmail.trim() : null;
    const trimmedNotes = typeof notes === "string" && notes.trim() ? notes.trim() : null;

    if (!trimmedName || trimmedName.length < 2) {
      return NextResponse.json(
        { error: "Customer name is required (minimum 2 characters)." },
        { status: 400 }
      );
    }

    // Strip non-digits to test phone length
    const digitsOnly = trimmedPhone.replace(/\D/g, "");
    if (!trimmedPhone || digitsOnly.length < 7 || digitsOnly.length > 15) {
      return NextResponse.json(
        { error: "A valid mobile phone number is required (7-15 digits)." },
        { status: 400 }
      );
    }

    if (!trimmedAddress || trimmedAddress.length < 3) {
      return NextResponse.json(
        { error: "Delivery address is required (minimum 3 characters)." },
        { status: 400 }
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty. Please add items before placing an order." },
        { status: 400 }
      );
    }

    // Fetch and verify business details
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

    // Extract item IDs and fetch trusted records from database
    const itemIds = items
      .map((item) => Number(item.id))
      .filter((id) => !isNaN(id) && id > 0);

    if (itemIds.length === 0) {
      return NextResponse.json(
        { error: "Invalid item data provided in cart." },
        { status: 400 }
      );
    }

    const dbItems = await db
      .select({
        id: websiteItems.id,
        businessId: websiteItems.businessId,
        type: websiteItems.type,
        title: websiteItems.title,
        price: websiteItems.price,
        imageUrl: websiteItems.imageUrl,
        isActive: websiteItems.isActive,
      })
      .from(websiteItems)
      .where(
        and(
          inArray(websiteItems.id, itemIds),
          eq(websiteItems.businessId, bId),
          eq(websiteItems.isActive, true)
        )
      );

    const dbItemMap = new Map(dbItems.map((di) => [di.id, di]));

    // Validate that every item in order exists for this business and is active
    let subtotal = 0;
    const preparedItems = [];

    for (const clientItem of items) {
      const parsedId = Number(clientItem.id);
      const dbItem = dbItemMap.get(parsedId);

      if (!dbItem) {
        return NextResponse.json(
          {
            error: `Product "${clientItem.title || clientItem.name || "Item"}" is no longer available or does not belong to this store.`,
          },
          { status: 400 }
        );
      }

      // Secure: server-side verified price only
      const verifiedUnitPrice = parsePrice(dbItem.price);
      const qty = Math.max(1, Math.min(100, Math.floor(Number(clientItem.quantity) || 1)));
      const itemTotal = verifiedUnitPrice * qty;
      subtotal += itemTotal;

      const isService = dbItem.type === "service";

      preparedItems.push({
        itemType: isService ? "service" : "product",
        productId: !isService ? dbItem.id : null,
        serviceId: isService ? dbItem.id : null,
        productName: dbItem.title || (isService ? "Service" : "Product"),
        imageUrl: dbItem.imageUrl || null,
        quantity: qty,
        price: verifiedUnitPrice,
        total: itemTotal,
      });
    }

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
          customerName: trimmedName,
          customerPhone: trimmedPhone,
          customerAddress: trimmedAddress,
          customerEmail: trimmedEmail,
          notes: trimmedNotes,
          paymentMethod: String(paymentMethod || "cod").slice(0, 30),
          paymentStatus: "pending",
          fulfillmentType: String(fulfillmentType || "delivery").slice(0, 30),
          status: "pending",
          subtotal,
          shipping,
          total: grandTotal,
          createdAt: new Date(),
          updatedAt: new Date(),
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
            imageUrl: pi.imageUrl,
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
    const itemsFormatted = preparedItems
      .map(
        (pi, idx) =>
          `${idx + 1}. ${pi.productName}\n   Qty: ${pi.quantity}\n   Rate: ₹${pi.price.toLocaleString("en-IN")}\n   Total: ₹${pi.total.toLocaleString("en-IN")}`
      )
      .join("\n\n");

    const messageLines = [
      `New Website Order - #${orderNumber}`,
      "",
      `Customer: ${trimmedName}`,
      `Mobile: ${trimmedPhone}`,
      `Address: ${trimmedAddress}`,
    ];

    if (trimmedEmail) {
      messageLines.push(`Email: ${trimmedEmail}`);
    }
    if (trimmedNotes) {
      messageLines.push(`Notes: ${trimmedNotes}`);
    }

    messageLines.push(
      `Fulfillment: ${fulfillmentType === "pickup" ? "Self Pickup" : "Delivery"}`,
      `Payment: ${paymentMethod ? paymentMethod.toUpperCase() : "COD"}`,
      "",
      "Items:",
      itemsFormatted,
      "",
      `Grand Total: ₹${grandTotal.toLocaleString("en-IN")}`
    );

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
        customerEmail: createdOrder.customerEmail,
        notes: createdOrder.notes,
        paymentStatus: createdOrder.paymentStatus,
        fulfillmentType: createdOrder.fulfillmentType,
        status: createdOrder.status,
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
