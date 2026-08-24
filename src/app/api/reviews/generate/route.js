// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import {
//   businesses,
//   locations,
// } from "@/db/schema";
// import {
//   and,
//   eq,
// } from "drizzle-orm";

// import {
//   generateReview,
// } from "@/lib/ai/reviewGenerator";

// function cleanText(
//   value,
//   max = 1200
// ) {
//   return String(value || "")
//     .trim()
//     .slice(0, max);
// }

// function cleanArray(
//   value,
//   max = 6
// ) {
//   if (!Array.isArray(value)) {
//     return [];
//   }

//   return value
//     .map((item) =>
//       String(item || "").trim()
//     )
//     .filter(Boolean)
//     .slice(0, max);
// }

// export async function POST(
//   req
// ) {
//   try {
//     const body =
//       await req.json();

//     const businessId =
//       Number(
//         body?.businessId
//       );

//     const locationId =
//       cleanText(
//         body?.locationId,
//         100
//       );

//     const rating =
//       Number(
//         body?.rating
//       );

//     const selectedTags =
//       cleanArray(
//         body?.selectedTags
//       );

//     const customerText =
//       cleanText(
//         body?.customerText
//       );

//     const customerName =
//       cleanText(
//         body?.customerName,
//         100
//       );

//     const requestedLanguage =
//       cleanText(
//         body?.language,
//         50
//       );

//     const scanId =
//       cleanText(
//         body?.scanId,
//         120
//       ) ||
//       crypto.randomUUID();

//     /* =====================================================
//        VALIDATION
//     ====================================================== */

//     if (
//       !Number.isInteger(
//         businessId
//       ) ||
//       businessId <= 0
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid business ID.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     if (!locationId) {
//       return NextResponse.json(
//         {
//           error:
//             "Location ID is required.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     if (
//       !Number.isInteger(
//         rating
//       ) ||
//       rating < 3 ||
//       rating > 5
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Rating must be between 3 and 5.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =====================================================
//        BUSINESS
//     ====================================================== */

//     const [
//       business,
//     ] = await db
//       .select({
//         id:
//           businesses.id,

//         businessName:
//           businesses.businessName,

//         category:
//           businesses.category,

//         autoKeywords:
//           businesses.autoKeywords,

//         aiLanguage:
//           businesses.aiLanguage,

//         usePersonalization:
//           businesses.usePersonalization,
//       })
//       .from(
//         businesses
//       )
//       .where(
//         eq(
//           businesses.id,
//           businessId
//         )
//       )
//       .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         {
//           error:
//             "Business not found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     /* =====================================================
//        LOCATION
//     ====================================================== */

//     const [
//       location,
//     ] = await db
//       .select({
//         id:
//           locations.id,

//         businessId:
//           locations.businessId,

//         name:
//           locations.name,
//       })
//       .from(
//         locations
//       )
//       .where(
//         and(
//           eq(
//             locations.id,
//             locationId
//           ),

//           eq(
//             locations.businessId,
//             business.id
//           )
//         )
//       )
//       .limit(1);

//     if (!location) {
//       return NextResponse.json(
//         {
//           error:
//             "Location not found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     /* =====================================================
//        SELECT LANGUAGE
//     ====================================================== */

//     const language =
//       requestedLanguage ||
//       business.aiLanguage ||
//       "English";

//     /* =====================================================
//        GENERATE
//     ====================================================== */

//     console.log(
//       "BRANDSYNC_AI_REQUEST",
//       {
//         businessId,
//         locationId,
//         rating,

//         businessName:
//           business.businessName,

//         category:
//           business.category,

//         autoKeywords:
//           business.autoKeywords,

//         selectedTags,

//         hasCustomerText:
//           Boolean(
//             customerText
//           ),

//         hasCustomerName:
//           Boolean(
//             customerName
//           ),

//         language,

//         scanId,
//       }
//     );

//     const result =
//       await generateReview({
//         businessName:
//           business.businessName,

//         category:
//           business.category,

//         rating,

//         tags:
//           selectedTags,

//         customerText,

//         autoKeywords:
//           business.autoKeywords,

//         language,

//         scanId,
//       });

//     console.log(
//       "BRANDSYNC_AI_SUCCESS",
//       {
//         businessId,

//         locationId,

//         provider:
//           result.provider,

//         model:
//           result.model,

//         keyword:
//           result.keyword,

//         reviewLength:
//           result.text.length,
//       }
//     );

//     return NextResponse.json(
//       {
//         success: true,

//         reviewText:
//           result.text,

//         provider:
//           result.provider,

//         model:
//           result.model,

//         keyword:
//           result.keyword,

//         scanId,
//       },
//       {
//         status: 200,
//       }
//     );
//   } catch (error) {
//     console.error(
//       "BRANDSYNC_REVIEW_GENERATION_ERROR",
//       {
//         message:
//           error?.message,

//         status:
//           error?.status,

//         code:
//           error?.code,
//       }
//     );

//     return NextResponse.json(
//       {
//         error:
//           error?.message ||
//           "Unable to generate review.",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }


// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import {
//   businesses,
//   locations,
//   categories,
//   subcategories,
// } from "@/db/schema";
// import { and, eq, inArray } from "drizzle-orm";

// import { generateReview } from "@/lib/ai/reviewGenerator";

// function cleanText(value, max = 1200) {
//   return String(value || "")
//     .trim()
//     .slice(0, max);
// }

// function cleanArray(value, max = 6) {
//   if (!Array.isArray(value)) {
//     return [];
//   }

//   return value
//     .map((item) => String(item || "").trim())
//     .filter(Boolean)
//     .slice(0, max);
// }

// export async function POST(req) {
//   try {
//     const body = await req.json();

//     const businessId = Number(body?.businessId);
//     const locationId = cleanText(body?.locationId, 100);
//     const rating = Number(body?.rating);
//     const selectedTags = cleanArray(body?.selectedTags);
//     const customerText = cleanText(body?.customerText);
//     const customerName = cleanText(body?.customerName, 100);
//     const requestedLanguage = cleanText(body?.language, 50);
//     const scanId = cleanText(body?.scanId, 120) || crypto.randomUUID();

//     /* =====================================================
//        VALIDATION
//     ====================================================== */

//     if (!Number.isInteger(businessId) || businessId <= 0) {
//       return NextResponse.json(
//         { error: "Invalid business ID." },
//         { status: 400 }
//       );
//     }

//     if (!locationId) {
//       return NextResponse.json(
//         { error: "Location ID is required." },
//         { status: 400 }
//       );
//     }

//     if (!Number.isInteger(rating) || rating < 3 || rating > 5) {
//       return NextResponse.json(
//         { error: "Rating must be between 3 and 5." },
//         { status: 400 }
//       );
//     }

//     /* =====================================================
//        BUSINESS (Using new Category & Subcategory IDs)
//     ====================================================== */

//     const [business] = await db
//       .select({
//         id: businesses.id,
//         businessName: businesses.businessName,
//         categoryId: businesses.categoryId,         // <-- FETCHING ID
//         subcategoryIds: businesses.subcategoryIds, // <-- FETCHING IDs
//         autoKeywords: businesses.autoKeywords,
//         aiLanguage: businesses.aiLanguage,
//         usePersonalization: businesses.usePersonalization,
//       })
//       .from(businesses)
//       .where(eq(businesses.id, businessId))
//       .limit(1);

//     if (!business) {
//       return NextResponse.json(
//         { error: "Business not found." },
//         { status: 404 }
//       );
//     }

//     /* =====================================================
//        RESOLVE CATEGORY & SUBCATEGORY NAMES
//     ====================================================== */

//     let categoryName = "Local Business";
//     let subcategoryNames = [];

//     // 1. Get Category Name
//     if (business.categoryId) {
//       const catResult = await db
//         .select({ name: categories.name })
//         .from(categories)
//         .where(eq(categories.id, business.categoryId))
//         .limit(1);

//       if (catResult.length > 0) {
//         categoryName = catResult[0].name;
//       }
//     }

//     // 2. Get Subcategory Names
//     if (business.subcategoryIds && business.subcategoryIds.length > 0) {
//       const subResult = await db
//         .select({ name: subcategories.name })
//         .from(subcategories)
//         .where(inArray(subcategories.id, business.subcategoryIds));

//       subcategoryNames = subResult.map((sub) => sub.name);
//     }

//     // 3. Create a powerful SEO focus string for the AI
//     // If they have subcategories, use them (e.g., "Root Canal, Teeth Whitening").
//     // If not, fall back to the main category (e.g., "Dental Clinic").
//     const richCategoryString =
//       subcategoryNames.length > 0
//         ? subcategoryNames.join(", ")
//         : categoryName;

//     /* =====================================================
//        LOCATION
//     ====================================================== */

//     const [location] = await db
//       .select({
//         id: locations.id,
//         businessId: locations.businessId,
//         name: locations.name,
//       })
//       .from(locations)
//       .where(
//         and(
//           eq(locations.id, locationId),
//           eq(locations.businessId, business.id)
//         )
//       )
//       .limit(1);

//     if (!location) {
//       return NextResponse.json(
//         { error: "Location not found." },
//         { status: 404 }
//       );
//     }

//     /* =====================================================
//        SELECT LANGUAGE
//     ====================================================== */

//     const language = requestedLanguage || business.aiLanguage || "English";

//     /* =====================================================
//        GENERATE
//     ====================================================== */

//     console.log("BRANDSYNC_AI_REQUEST", {
//       businessId,
//       locationId,
//       rating,
//       businessName: business.businessName,
//       category: richCategoryString, // Logs the new exact subcategories
//       autoKeywords: business.autoKeywords,
//       selectedTags,
//       hasCustomerText: Boolean(customerText),
//       hasCustomerName: Boolean(customerName),
//       language,
//       scanId,
//     });

//     // Generate the review using the exact Subcategories & autoKeywords
//     const result = await generateReview({
//       businessName: business.businessName,
//       category: richCategoryString, // We pass subcategories as the category to force the AI to use them
//       rating,
//       tags: selectedTags,
//       customerText,
//       autoKeywords: business.autoKeywords,
//       language,
//       scanId,
//     });

//     console.log("BRANDSYNC_AI_SUCCESS", {
//       businessId,
//       locationId,
//       provider: result.provider,
//       model: result.model,
//       keyword: result.keyword,
//       reviewLength: result.text.length,
//     });

//     return NextResponse.json(
//       {
//         success: true,
//         reviewText: result.text,
//         provider: result.provider,
//         model: result.model,
//         keyword: result.keyword,
//         scanId,
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error("BRANDSYNC_REVIEW_GENERATION_ERROR", {
//       message: error?.message,
//       status: error?.status,
//       code: error?.code,
//     });

//     return NextResponse.json(
//       {
//         error: error?.message || "Unable to generate review.",
//       },
//       { status: 500 }
//     );
//   }
// }

// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { businesses, categories, subcategories } from "@/db/schema";
// import { eq, inArray } from "drizzle-orm";

// import { generateReview } from "@/lib/ai/reviewGenerator";

// function cleanText(value, max = 1200) {
//   return String(value || "").trim().slice(0, max);
// }

// function cleanArray(value, max = 6) {
//   if (!Array.isArray(value)) {
//     return [];
//   }
//   return value.map((item) => String(item || "").trim()).filter(Boolean).slice(0, max);
// }

// export async function POST(req) {
//   try {
//     const body = await req.json();

//     const businessId = Number(body?.businessId);
//     const locationId = cleanText(body?.locationId, 100); 
//     const rating = Number(body?.rating);
//     const selectedTags = cleanArray(body?.selectedTags);
//     const customerText = cleanText(body?.customerText);
//     const customerName = cleanText(body?.customerName, 100);
//     const scanId = cleanText(body?.scanId, 120) || crypto.randomUUID();

//     /* =====================================================
//        VALIDATION
//     ====================================================== */
//     if (!Number.isInteger(businessId) || businessId <= 0) {
//       return NextResponse.json({ error: "Invalid business ID." }, { status: 400 });
//     }

//     if (!Number.isInteger(rating) || rating < 3 || rating > 5) {
//       return NextResponse.json({ error: "Rating must be between 3 and 5." }, { status: 400 });
//     }

//     /* =====================================================
//        BUSINESS (SAFE SELECT)
//     ====================================================== */
//     const [business] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.id, businessId))
//       .limit(1);

//     if (!business) {
//       return NextResponse.json({ error: "Business not found." }, { status: 404 });
//     }

//     /* =====================================================
//        RESOLVE CATEGORY & SUBCATEGORY NAMES
//     ====================================================== */
//     let categoryName = "Local Business";
//     let subcategoryNames = [];

//     if (business.categoryId) {
//       const catResult = await db
//         .select({ name: categories.name })
//         .from(categories)
//         .where(eq(categories.id, business.categoryId))
//         .limit(1);
//       if (catResult.length > 0) categoryName = catResult[0].name;
//     }

//     if (business.subcategoryIds && business.subcategoryIds.length > 0) {
//       const subResult = await db
//         .select({ name: subcategories.name })
//         .from(subcategories)
//         .where(inArray(subcategories.id, business.subcategoryIds));
//       subcategoryNames = subResult.map((sub) => sub.name);
//     }

//     const richCategoryString = subcategoryNames.length > 0 ? subcategoryNames.join(", ") : categoryName;

//     /* =====================================================
//        GENERATE
//     ====================================================== */
//     console.log("BRANDSYNC_AI_REQUEST", {
//       businessId,
//       rating,
//       businessName: business.businessName,
//       category: richCategoryString,
//       autoKeywords: business.autoKeywords,
//       selectedTags,
//       hasCustomerText: Boolean(customerText),
//       scanId,
//     });

//     const result = await generateReview({
//       businessName: business.businessName,
//       category: richCategoryString,
//       rating,
//       tags: selectedTags,
//       customerText,
//       autoKeywords: business.autoKeywords,
//       scanId,
//     });

//     return NextResponse.json(
//       {
//         success: true,
//         reviewText: result.text,
//         provider: result.provider,
//         model: result.model,
//         keyword: result.keyword,
//         scanId,
//       },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error("BRANDSYNC_REVIEW_GENERATION_ERROR", error);
//     return NextResponse.json(
//       { error: error?.message || "Unable to generate review." },
//       { status: 500 }
//     );
//   }
// }

import crypto from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  businesses,
  categories,
  subcategories,
} from "@/db/schema";
import { eq, inArray } from "drizzle-orm";

import { generateReview } from "@/lib/ai/reviewGenerator";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// ============================================================
// TOKEN SECRET
// ============================================================

function getTokenSecret() {
  const secret =
    process.env.AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET;

  if (!secret) {
    throw new Error(
      "AUTH_SECRET or NEXTAUTH_SECRET is not configured."
    );
  }

  return secret;
}

// ============================================================
// VERIFY SIGNED REVIEW TOKEN
// ============================================================

function getBusinessIdFromToken(token) {
  try {
    if (
      !token ||
      typeof token !== "string"
    ) {
      return null;
    }

    const parts = token.split(".");

    if (parts.length !== 2) {
      return null;
    }

    const [
      encodedBusinessId,
      providedSignature,
    ] = parts;

    if (
      !encodedBusinessId ||
      !providedSignature
    ) {
      return null;
    }

    const expectedSignature =
      crypto
        .createHmac(
          "sha256",
          getTokenSecret()
        )
        .update(encodedBusinessId)
        .digest("base64url");

    const expectedBuffer =
      Buffer.from(
        expectedSignature,
        "utf8"
      );

    const providedBuffer =
      Buffer.from(
        providedSignature,
        "utf8"
      );

    if (
      expectedBuffer.length !==
      providedBuffer.length
    ) {
      return null;
    }

    if (
      !crypto.timingSafeEqual(
        expectedBuffer,
        providedBuffer
      )
    ) {
      return null;
    }

    const decoded =
      Buffer.from(
        encodedBusinessId,
        "base64url"
      ).toString("utf8");

    const businessId =
      Number(decoded);

    if (
      !Number.isInteger(
        businessId
      ) ||
      businessId <= 0
    ) {
      return null;
    }

    return businessId;
  } catch (error) {
    console.error(
      "REVIEW_TOKEN_VERIFY_ERROR:",
      error
    );

    return null;
  }
}

// ============================================================
// HELPERS
// ============================================================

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

// ============================================================
// POST
// ============================================================

export async function POST(req) {
  try {
    const body =
      await req.json();

    // ========================================================
    // TOKEN
    // ========================================================

    const token =
      cleanText(
        body?.token,
        300
      );

    const businessId =
      getBusinessIdFromToken(
        token
      );

    if (!businessId) {
      return NextResponse.json(
        {
          error:
            "Invalid or expired review link.",
        },
        {
          status: 400,
        }
      );
    }

    // ========================================================
    // REQUEST DATA
    // ========================================================

    const rating =
      Number(body?.rating);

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

    const scanId =
      cleanText(
        body?.scanId,
        120
      ) ||
      crypto.randomUUID();

    // ========================================================
    // VALIDATION
    // ========================================================

    if (
      !Number.isInteger(rating) ||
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

    // ========================================================
    // BUSINESS
    // ========================================================

    const [business] =
      await db
        .select()
        .from(businesses)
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

    // ========================================================
    // CATEGORY
    // ========================================================

    let categoryName =
      "Local Business";

    let subcategoryNames = [];

    if (
      business.categoryId
    ) {
      const catResult =
        await db
          .select({
            name:
              categories.name,
          })
          .from(categories)
          .where(
            eq(
              categories.id,
              business.categoryId
            )
          )
          .limit(1);

      if (
        catResult.length > 0
      ) {
        categoryName =
          catResult[0].name;
      }
    }

    // ========================================================
    // SUBCATEGORIES
    // ========================================================

    if (
      Array.isArray(
        business.subcategoryIds
      ) &&
      business.subcategoryIds
        .length > 0
    ) {
      const subResult =
        await db
          .select({
            name:
              subcategories.name,
          })
          .from(subcategories)
          .where(
            inArray(
              subcategories.id,
              business.subcategoryIds
            )
          );

      subcategoryNames =
        subResult.map(
          (sub) => sub.name
        );
    }

    const richCategoryString =
      subcategoryNames.length > 0
        ? subcategoryNames.join(
            ", "
          )
        : categoryName;

    // ========================================================
    // SERVER LOG
    // ========================================================

    console.log(
      "BRANDSYNC_AI_REQUEST",
      {
        businessId,
        rating,
        businessName:
          business.businessName,
        category:
          richCategoryString,
        autoKeywords:
          business.autoKeywords,
        selectedTags,
        hasCustomerText:
          Boolean(customerText),
        scanId,
      }
    );

    // ========================================================
    // GENERATE
    // ========================================================

    const result =
      await generateReview({
        businessName:
          business.businessName,

        category:
          richCategoryString,

        rating,

        selectedTags,

        customerText,

        autoKeywords:
          business.autoKeywords,

        scanId,
      });

    // ========================================================
    // RESPONSE
    // ========================================================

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

        fallback:
          Boolean(
            result.fallback
          ),

        editable:
          result.editable !== false,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "BRANDSYNC_REVIEW_GENERATION_ERROR",
      error
    );

    /*
     * Never expose internal provider/API errors
     * to the customer.
     */
    return NextResponse.json(
      {
        error:
          "Unable to prepare your review right now. Please try again.",
      },
      {
        status: 500,
      }
    );
  }
}