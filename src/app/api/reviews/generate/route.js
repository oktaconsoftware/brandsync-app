import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  businesses,
  locations,
} from "@/db/schema";
import {
  and,
  eq,
} from "drizzle-orm";

import {
  generateReview,
} from "@/lib/ai/reviewGenerator";

function cleanText(
  value,
  max = 1200
) {
  return String(value || "")
    .trim()
    .slice(0, max);
}

function cleanArray(
  value,
  max = 6
) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) =>
      String(item || "").trim()
    )
    .filter(Boolean)
    .slice(0, max);
}

export async function POST(
  req
) {
  try {
    const body =
      await req.json();

    const businessId =
      Number(
        body?.businessId
      );

    const locationId =
      cleanText(
        body?.locationId,
        100
      );

    const rating =
      Number(
        body?.rating
      );

    const selectedTags =
      cleanArray(
        body?.selectedTags
      );

    const customerText =
      cleanText(
        body?.customerText
      );

    const customerName =
      cleanText(
        body?.customerName,
        100
      );

    const requestedLanguage =
      cleanText(
        body?.language,
        50
      );

    const scanId =
      cleanText(
        body?.scanId,
        120
      ) ||
      crypto.randomUUID();

    /* =====================================================
       VALIDATION
    ====================================================== */

    if (
      !Number.isInteger(
        businessId
      ) ||
      businessId <= 0
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid business ID.",
        },
        {
          status: 400,
        }
      );
    }

    if (!locationId) {
      return NextResponse.json(
        {
          error:
            "Location ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !Number.isInteger(
        rating
      ) ||
      rating < 3 ||
      rating > 5
    ) {
      return NextResponse.json(
        {
          error:
            "Rating must be between 3 and 5.",
        },
        {
          status: 400,
        }
      );
    }

    /* =====================================================
       BUSINESS
    ====================================================== */

    const [
      business,
    ] = await db
      .select({
        id:
          businesses.id,

        businessName:
          businesses.businessName,

        category:
          businesses.category,

        autoKeywords:
          businesses.autoKeywords,

        aiLanguage:
          businesses.aiLanguage,

        usePersonalization:
          businesses.usePersonalization,
      })
      .from(
        businesses
      )
      .where(
        eq(
          businesses.id,
          businessId
        )
      )
      .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          error:
            "Business not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       LOCATION
    ====================================================== */

    const [
      location,
    ] = await db
      .select({
        id:
          locations.id,

        businessId:
          locations.businessId,

        name:
          locations.name,
      })
      .from(
        locations
      )
      .where(
        and(
          eq(
            locations.id,
            locationId
          ),

          eq(
            locations.businessId,
            business.id
          )
        )
      )
      .limit(1);

    if (!location) {
      return NextResponse.json(
        {
          error:
            "Location not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =====================================================
       SELECT LANGUAGE
    ====================================================== */

    const language =
      requestedLanguage ||
      business.aiLanguage ||
      "English";

    /* =====================================================
       GENERATE
    ====================================================== */

    console.log(
      "BRANDSYNC_AI_REQUEST",
      {
        businessId,
        locationId,
        rating,

        businessName:
          business.businessName,

        category:
          business.category,

        autoKeywords:
          business.autoKeywords,

        selectedTags,

        hasCustomerText:
          Boolean(
            customerText
          ),

        hasCustomerName:
          Boolean(
            customerName
          ),

        language,

        scanId,
      }
    );

    const result =
      await generateReview({
        businessName:
          business.businessName,

        category:
          business.category,

        rating,

        tags:
          selectedTags,

        customerText,

        autoKeywords:
          business.autoKeywords,

        language,

        scanId,
      });

    console.log(
      "BRANDSYNC_AI_SUCCESS",
      {
        businessId,

        locationId,

        provider:
          result.provider,

        model:
          result.model,

        keyword:
          result.keyword,

        reviewLength:
          result.text.length,
      }
    );

    return NextResponse.json(
      {
        success: true,

        reviewText:
          result.text,

        provider:
          result.provider,

        model:
          result.model,

        keyword:
          result.keyword,

        scanId,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "BRANDSYNC_REVIEW_GENERATION_ERROR",
      {
        message:
          error?.message,

        status:
          error?.status,

        code:
          error?.code,
      }
    );

    return NextResponse.json(
      {
        error:
          error?.message ||
          "Unable to generate review.",
      },
      {
        status: 500,
      }
    );
  }
}