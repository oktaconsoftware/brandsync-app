import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, ecommerceOrders, ecommerceOrderItems } from "@/db/schema";
import { eq, and, or, sql, desc, inArray, ilike, gte, lte } from "drizzle-orm";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(req) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    // Verify business ownership
    const [business] = await db
      .select({ id: businesses.id, businessName: businesses.businessName })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          success: true,
          orders: [],
          stats: {
            totalOrders: 0,
            pending: 0,
            confirmed: 0,
            processing: 0,
            shipped: 0,
            delivered: 0,
            cancelled: 0,
            totalRevenue: 0,
          },
          pagination: { page: 1, limit: 50, total: 0, totalPages: 0 },
        },
        { status: 200 }
      );
    }

    const { searchParams } = new URL(req.url);
    const orderIdParam = searchParams.get("id");
    const q = searchParams.get("q")?.trim() || "";
    const status = searchParams.get("status")?.trim().toLowerCase() || "all";
    const paymentStatus = searchParams.get("paymentStatus")?.trim().toLowerCase() || "all";
    const fulfillmentType = searchParams.get("fulfillmentType")?.trim().toLowerCase() || "all";
    const dateFilter = searchParams.get("date")?.trim() || "all";
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "50", 10)));
    const offset = (page - 1) * limit;

    // Single order lookup by ID
    if (orderIdParam) {
      const orderId = Number(orderIdParam);
      if (isNaN(orderId) || orderId <= 0) {
        return NextResponse.json(
          { success: false, error: "Invalid order ID" },
          { status: 400 }
        );
      }

      const [order] = await db
        .select()
        .from(ecommerceOrders)
        .where(
          and(
            eq(ecommerceOrders.id, orderId),
            eq(ecommerceOrders.businessId, business.id)
          )
        )
        .limit(1);

      if (!order) {
        return NextResponse.json(
          { success: false, error: "Order not found" },
          { status: 404 }
        );
      }

      const items = await db
        .select()
        .from(ecommerceOrderItems)
        .where(eq(ecommerceOrderItems.orderId, order.id));

      return NextResponse.json({
        success: true,
        order: {
          ...order,
          items,
        },
      });
    }

    // Build filter conditions
    const conditions = [eq(ecommerceOrders.businessId, business.id)];

    if (q) {
      const searchPattern = `%${q}%`;
      conditions.push(
        or(
          ilike(ecommerceOrders.orderNumber, searchPattern),
          ilike(ecommerceOrders.customerName, searchPattern),
          ilike(ecommerceOrders.customerPhone, searchPattern)
        )
      );
    }

    if (status && status !== "all") {
      conditions.push(eq(ecommerceOrders.status, status));
    }

    if (paymentStatus && paymentStatus !== "all") {
      conditions.push(eq(ecommerceOrders.paymentStatus, paymentStatus));
    }

    if (fulfillmentType && fulfillmentType !== "all") {
      conditions.push(eq(ecommerceOrders.fulfillmentType, fulfillmentType));
    }

    // Date filters
    if (dateFilter && dateFilter !== "all") {
      const now = new Date();
      if (dateFilter === "today") {
        const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
        const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
        conditions.push(gte(ecommerceOrders.createdAt, start), lte(ecommerceOrders.createdAt, end));
      } else if (dateFilter === "yesterday") {
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);
        const start = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 0, 0, 0);
        const end = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 23, 59, 59);
        conditions.push(gte(ecommerceOrders.createdAt, start), lte(ecommerceOrders.createdAt, end));
      } else if (dateFilter === "this_week") {
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay());
        startOfWeek.setHours(0, 0, 0, 0);
        conditions.push(gte(ecommerceOrders.createdAt, startOfWeek));
      } else if (dateFilter === "this_month") {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0);
        conditions.push(gte(ecommerceOrders.createdAt, startOfMonth));
      } else if (/^\d{4}-\d{2}-\d{2}$/.test(dateFilter)) {
        // Specific custom date YYYY-MM-DD
        const [year, month, day] = dateFilter.split("-").map(Number);
        const start = new Date(year, month - 1, day, 0, 0, 0);
        const end = new Date(year, month - 1, day, 23, 59, 59);
        conditions.push(gte(ecommerceOrders.createdAt, start), lte(ecommerceOrders.createdAt, end));
      }
    }

    // Query filtered orders
    const ordersQuery = db
      .select()
      .from(ecommerceOrders)
      .where(and(...conditions))
      .orderBy(desc(ecommerceOrders.createdAt))
      .limit(limit)
      .offset(offset);

    // Count matching orders for pagination
    const countQuery = db
      .select({ count: sql`count(*)` })
      .from(ecommerceOrders)
      .where(and(...conditions));

    // Calculate actual DB statistics across ALL orders for this business
    const statsQuery = db
      .select({
        status: ecommerceOrders.status,
        count: sql`count(*)`,
        totalRevenue: sql`coalesce(sum(case when ${ecommerceOrders.status} != 'cancelled' then ${ecommerceOrders.total} else 0 end), 0)`,
      })
      .from(ecommerceOrders)
      .where(eq(ecommerceOrders.businessId, business.id))
      .groupBy(ecommerceOrders.status);

    const [orders, countResult, statsResult] = await Promise.all([
      ordersQuery,
      countQuery,
      statsQuery,
    ]);

    const totalMatching = Number(countResult[0]?.count ?? 0);
    const totalPages = Math.ceil(totalMatching / limit);

    // Fetch order items for the returned orders
    const orderIds = orders.map((o) => o.id);
    let itemsByOrderId = {};

    if (orderIds.length > 0) {
      const allItems = await db
        .select()
        .from(ecommerceOrderItems)
        .where(inArray(ecommerceOrderItems.orderId, orderIds));

      itemsByOrderId = allItems.reduce((acc, item) => {
        if (!acc[item.orderId]) acc[item.orderId] = [];
        acc[item.orderId].push(item);
        return acc;
      }, {});
    }

    const ordersWithItems = orders.map((o) => ({
      ...o,
      items: itemsByOrderId[o.id] || [],
    }));

    // Aggregate statistics from statsResult
    const stats = {
      totalOrders: 0,
      pending: 0,
      confirmed: 0,
      processing: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0,
      totalRevenue: 0,
    };

    statsResult.forEach((row) => {
      const count = Number(row.count ?? 0);
      const st = String(row.status || "").toLowerCase();
      stats.totalOrders += count;
      if (stats[st] !== undefined) {
        stats[st] = count;
      }
      stats.totalRevenue += Number(row.totalRevenue ?? 0);
    });

    return NextResponse.json({
      success: true,
      orders: ordersWithItems,
      stats,
      pagination: {
        page,
        limit,
        total: totalMatching,
        totalPages,
      },
    });
  } catch (error) {
    console.error("[GET /api/website-orders]", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch website orders" },
      { status: 500 }
    );
  }
}

