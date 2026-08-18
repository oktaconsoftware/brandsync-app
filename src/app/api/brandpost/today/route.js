import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import {
  businesses,
  brandPosts,
} from "@/db/schema";

import { getR2SignedUrl } from "@/lib/r2";

function getIndiaDate() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const businessId = Number(
      searchParams.get("businessId")
    );

    if (!businessId) {
      return NextResponse.json(
        {
          success: false,
          error: "businessId is required",
        },
        { status: 400 }
      );
    }

    const today = getIndiaDate();

    const rows = await db
      .select({
        post: brandPosts,
        business: businesses,
      })
      .from(brandPosts)
      .innerJoin(
        businesses,
        eq(
          brandPosts.businessId,
          businesses.id
        )
      )
      .where(
        and(
          eq(
            brandPosts.businessId,
            businessId
          ),
          eq(
            brandPosts.postDate,
            today
          )
        )
      )
      .limit(1);

    if (!rows.length) {
      return NextResponse.json({
        success: true,
        exists: false,
        date: today,
        post: null,
      });
    }

    const row = rows[0];

    let imageUrl = null;

    if (row.post.r2ObjectKey) {
      imageUrl = await getR2SignedUrl(
        row.post.r2ObjectKey,
        900
      );
    }

    return NextResponse.json({
      success: true,
      exists: true,
      date: today,
      post: {
        ...row.post,
        imageUrl,
      },
      business: row.business,
    });
  } catch (error) {
    console.error(
      "BRANDPOST TODAY ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error?.message ||
          "Failed to load today's post",
      },
      { status: 500 }
    );
  }
}