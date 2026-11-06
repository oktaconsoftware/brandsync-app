import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, ecommerceOrders } from "@/db/schema";
import { eq, and, inArray, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const ACTIVE_STATUSES = ["pending", "confirmed", "processing", "shipped"];

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          hasActiveOrders: false,
          activeCount: 0,
          totalCount: 0,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    const [business] = await db
      .select({ id: businesses.id })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json({
        success: true,
        hasActiveOrders: false,
        activeCount: 0,
        totalCount: 0,
      });
    }

    // Active orders count (pending, confirmed, processing, shipped)
    const [activeResult] = await db
      .select({ count: sql`count(*)` })
      .from(ecommerceOrders)
      .where(
        and(
          eq(ecommerceOrders.businessId, business.id),
          inArray(ecommerceOrders.status, ACTIVE_STATUSES)
        )
      );

    // Total orders count for badge / stats
    const [totalResult] = await db
      .select({ count: sql`count(*)` })
      .from(ecommerceOrders)
      .where(eq(ecommerceOrders.businessId, business.id));

    const activeCount = Number(activeResult?.count ?? 0);
    const totalCount = Number(totalResult?.count ?? 0);
    const hasActiveOrders = activeCount > 0;

    return NextResponse.json({
      success: true,
      hasActiveOrders,
      activeCount,
      totalCount,
    });
  } catch (error) {
    console.error("[GET /api/business/website-orders/count]", error);
    return NextResponse.json(
      {
        success: false,
        hasActiveOrders: false,
        activeCount: 0,
        totalCount: 0,
        error: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

