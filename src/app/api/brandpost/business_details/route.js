import { NextResponse } from "next/server";
import { db } from "../../../../db/index";
import { businesses } from "../../../../db/schema";
import { eq } from "drizzle-orm";
import { auth } from "../../../../auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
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
        shippingAddress: businesses.shippingAddress,
        city: businesses.city,
        state: businesses.state,
        shippingPincode: businesses.shippingPincode,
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
       4. BUILD BUSINESS ADDRESS
       ============================================================ */

    const addressParts = [
      business.shippingAddress,
      business.city,
      business.state,
      business.shippingPincode,
    ]
      .map((value) =>
        value == null
          ? ""
          : String(value).trim()
      )
      .filter(Boolean);

    const businessAddress =
      addressParts.join(", ");

    /* ============================================================
       5. RAW BUSINESS LOGO
       ============================================================ */

    const rawLogoUrl =
      business.logoUrl
        ? String(business.logoUrl).trim()
        : "";

    /* ============================================================
       6. SAME-ORIGIN LOGO URL
       
       Instead of exposing the R2 URL directly to the browser,
       route the logo through our Next.js API.

       Browser:
       /api/brandpost/business_logo?url=...

       This avoids the R2 CORS problem during html-to-image export.
       ============================================================ */

    let logoUrl = rawLogoUrl;

    if (
      rawLogoUrl.startsWith("http://") ||
      rawLogoUrl.startsWith("https://")
    ) {
      const origin =
        new URL(request.url).origin;

      logoUrl =
        `${origin}/api/brandpost/business_logo?url=` +
        encodeURIComponent(rawLogoUrl);
    }

    /* ============================================================
       7. RETURN BRANDPOST BUSINESS DATA
       ============================================================ */

    return NextResponse.json(
      {
        success: true,

        business: {
          id: business.id,

          businessName:
            business.businessName || "",

          /*
           * IMPORTANT:
           * This now returns the SAME-ORIGIN proxy URL
           * instead of directly returning the R2 URL.
           */
          logoUrl,

          /*
           * Optional:
           * Keep the original URL available if needed later.
           */
          originalLogoUrl: rawLogoUrl,

          businessPhone:
            business.businessPhone || "",

          websiteUrl:
            business.websiteUrl || "",

          brandColor:
            business.brandColor ||
            "#3182ce",

          emailAddress:
            business.emailAddress || "",

          shippingAddress:
            business.shippingAddress || "",

          city:
            business.city || "",

          state:
            business.state || "",

          shippingPincode:
            business.shippingPincode || "",

          address:
            businessAddress,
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