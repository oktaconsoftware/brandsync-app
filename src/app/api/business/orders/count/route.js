import { NextResponse } from "next/server";

import { auth } from "@/auth";
import { db } from "@/db";

import {
  businesses,
  digitalMenuOrders,
} from "@/db/schema";

import {
  eq,
  sql,
} from "drizzle-orm";

export const dynamic = "force-dynamic";

export const runtime = "nodejs";

export async function GET() {
  try {
    /* ========================================================
       AUTH
    ======================================================== */

    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          hasOrders: false,
          count: 0,
          error: "Unauthorized",
        },
        {
          status: 401,
        },
      );
    }

    /* ========================================================
       FIND LOGGED-IN BUSINESS
    ======================================================== */

    const [business] = await db
      .select({
        id: businesses.id,
      })
      .from(businesses)
      .where(
        eq(
          businesses.userId,
          session.user.id,
        ),
      )
      .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          success: true,
          hasOrders: false,
          count: 0,
        },
        {
          status: 200,
        },
      );
    }

    /* ========================================================
       COUNT DIGITAL MENU ORDERS
    ======================================================== */

    const [result] = await db
      .select({
        count: sql`count(*)`,
      })
      .from(digitalMenuOrders)
      .where(
        eq(
          digitalMenuOrders.businessId,
          business.id,
        ),
      );

    const count = Number(
      result?.count ?? 0,
    );

    const hasOrders = count > 0;

    /* ========================================================
       RESPONSE
    ======================================================== */

    return NextResponse.json(
      {
        success: true,
        hasOrders,
        count,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error(
      "BUSINESS_ORDER_COUNT_ERROR:",
      error,
    );

    return NextResponse.json(
      {
        success: false,
        hasOrders: false,
        count: 0,
        error: "Failed to check orders.",
      },
      {
        status: 500,
      },
    );
  }
}