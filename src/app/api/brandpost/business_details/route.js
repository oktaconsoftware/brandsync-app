import { NextResponse } from "next/server";
import { db } from "../../../../db/index";
import { businesses } from "../../../../db/schema";
import { eq } from "drizzle-orm";
import { auth } from "../../../../auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    /* ============================================================
       1. GET CURRENT BRANDSYNC USER
       ============================================================ */

    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    /* ============================================================
       2. GET BUSINESS BELONGING TO CURRENT USER
       ============================================================ */

    const [business] = await db
      .select({
        id: businesses.id,
        businessName: businesses.businessName,
        logoUrl: businesses.logoUrl,
        businessPhone: businesses.businessPhone,
        websiteUrl: businesses.websiteUrl,
        brandColor: businesses.brandColor,
        emailAddress: businesses.emailAddress,
      })
      .from(businesses)
      .where(
        eq(
          businesses.userId,
          session.user.id
        )
      )
      .limit(1);

    /* ============================================================
       3. BUSINESS NOT FOUND
       ============================================================ */

    if (!business) {
      return NextResponse.json(
        {
          success: false,
          error: "Business profile not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* ============================================================
       4. RETURN ONLY BRANDPOST DATA
       ============================================================ */

    return NextResponse.json(
      {
        success: true,

        business: {
          id: business.id,

          businessName:
            business.businessName || "",

          logoUrl:
            business.logoUrl || "",

          businessPhone:
            business.businessPhone || "",

          websiteUrl:
            business.websiteUrl || "",

          brandColor:
            business.brandColor || "#3182ce",

          emailAddress:
            business.emailAddress || "",
        },
      },
      {
        status: 200,

        headers: {
          "Cache-Control":
            "no-store, no-cache, must-revalidate",
        },
      }
    );
  } catch (error) {
    console.error(
      "BRANDPOST BUSINESS DETAILS API ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          "Unable to load BrandPost business details.",
      },
      {
        status: 500,
      }
    );
  }
}