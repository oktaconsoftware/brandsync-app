
// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { auth } from "@/auth";

// export const dynamic = "force-dynamic";

// const bool = (value, fallback = false) => {
//   if (value === undefined || value === null || value === "") return fallback;
//   return (
//     value === true ||
//     value === "true" ||
//     value === "on" ||
//     value === 1 ||
//     value === "1"
//   );
// };
// const intOr = (value, fallback) =>
//   Number.isFinite(Number(value)) ? Number(value) : fallback;
// const clean = (value, fallback = null) => {
//   if (value === undefined || value === null) return fallback;
//   const str = String(value).trim();
//   return str.length ? str : fallback;
// };
// const hexOr = (value, fallback) =>
//   /^#[0-9a-f]{6}$/i.test(String(value || "")) ? value : fallback;
// const allowed = (value, list, fallback) =>
//   list.includes(value) ? value : fallback;

// export async function PATCH(req) {
//   try {
//     const session = await auth();
//     if (!session?.user?.id)
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

//     const body = await req.json();

//     const [existingBusiness] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.userId, session.user.id))
//       .limit(1);

//     if (!existingBusiness) {
//       return NextResponse.json(
//         { error: "Business not found" },
//         { status: 404 },
//       );
//     }

//     const normalizeIds = (ids) => {
//       if (!Array.isArray(ids)) return [];

//       return ids
//         .map(Number)
//         .filter(Number.isFinite)
//         .sort((a, b) => a - b);
//     };

//     const newCategoryId =
//       body.categoryId === undefined
//         ? existingBusiness.categoryId
//         : body.categoryId
//           ? Number(body.categoryId)
//           : null;

//     const newSubcategoryIds =
//       body.subcategoryIds === undefined
//         ? normalizeIds(existingBusiness.subcategoryIds)
//         : normalizeIds(body.subcategoryIds);

//     const oldSubcategoryIds = normalizeIds(existingBusiness.subcategoryIds);

//     const categoryChanged =
//       Number(existingBusiness.categoryId) !== newCategoryId;

//     const subcategoriesChanged =
//       JSON.stringify(oldSubcategoryIds) !== JSON.stringify(newSubcategoryIds);

//     const categoryDataChanged = categoryChanged || subcategoriesChanged;

//     const values = {
//       slug: clean(body.slug),
//       marketingCode: clean(body.marketingCode),
//       brandColor: hexOr(body.brandColor, "#3956BC"),
//       businessName: clean(body.businessName),
//       ownerName: clean(body.ownerName),
//       categoryId: newCategoryId,
//       subcategoryIds: newSubcategoryIds,
//       businessType: allowed(
//         body.businessType,
//         ["Service Based", "Product Based", "Both"],
//         "Service Based",
//       ),
//       description: clean(body.description),
//       logoUrl: clean(body.logoUrl),
//       businessPhone: clean(body.businessPhone),
//       emailAddress: clean(body.emailAddress),
//       instagramUrl: clean(body.instagramUrl),
//       facebookUrl: clean(body.facebookUrl),
//       websiteUrl: clean(body.websiteUrl),
//       shippingAddress: clean(body.shippingAddress, ""),
//       city: clean(body.city),
//       state: clean(body.state),
//       shippingPincode: clean(body.shippingPincode),
//       googleMapsUrl: clean(body.googleMapsUrl),
//       googleReviewUrl: clean(body.googleReviewUrl),
//       autoKeywords: categoryDataChanged ? null : clean(body.autoKeywords),

//       aiKeywordSuggestions: categoryDataChanged
//         ? null
//         : clean(body.aiKeywordSuggestions),
//       openTime: clean(body.openTime, "10:00"),
//       closeTime: clean(body.closeTime, "21:00"),
//       updatedAt: new Date(),
//     };

//     if (!values.businessName)
//       return NextResponse.json(
//         { error: "Business name is required" },
//         { status: 400 },
//       );
//     if (!values.shippingAddress)
//       return NextResponse.json(
//         { error: "Shipping address is required" },
//         { status: 400 },
//       );

//     const [updated] = await db
//       .update(businesses)
//       .set(values)
//       .where(eq(businesses.userId, session.user.id))
//       .returning();

//     if (!updated)
//       return NextResponse.json(
//         { error: "Business not found" },
//         { status: 404 },
//       );

//     return NextResponse.json({ ok: true, business: updated });
//   } catch (error) {
//     console.error("[PATCH /api/business/update]", error);
//     return NextResponse.json(
//       { error: "Failed to update business" },
//       { status: 500 },
//     );
//   }
// }

import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/auth";
import sharp from "sharp";
import { uploadToR2 } from "@/lib/r2";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   CONSTANTS
========================================================= */

const MAX_LOGO_INPUT_SIZE = 10 * 1024 * 1024; // 10 MB
const MAX_LOGO_OUTPUT_SIZE = 50 * 1024; // 50 KB
const MAX_LOGO_DIMENSION = 500;

const ALLOWED_BUSINESS_TYPES = [
  "Service Based",
  "Product Based",
  "Both",
];

/* =========================================================
   HELPERS
========================================================= */

function clean(value, fallback = null) {
  if (value === undefined || value === null) {
    return fallback;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed.length ? trimmed : fallback;
  }

  return String(value).trim() || fallback;
}

/* ---------------------------------------------------------
   HEX COLOR
--------------------------------------------------------- */

function hexOr(value, fallback) {
  const stringValue = String(value ?? "").trim();

  return /^#[0-9a-fA-F]{6}$/.test(stringValue)
    ? stringValue.toUpperCase()
    : fallback;
}

/* ---------------------------------------------------------
   ALLOWED VALUE
--------------------------------------------------------- */

function allowed(value, list, fallback) {
  return list.includes(value) ? value : fallback;
}

/* ---------------------------------------------------------
   POSITIVE INTEGER
--------------------------------------------------------- */

function positiveIntegerOrNull(value) {
  if (
    value === undefined ||
    value === null ||
    value === ""
  ) {
    return null;
  }

  const number = Number(value);

  if (
    !Number.isSafeInteger(number) ||
    number <= 0
  ) {
    return null;
  }

  return number;
}

/* ---------------------------------------------------------
   CATEGORY ID
--------------------------------------------------------- */

function normalizeCategoryId(value, fallback) {
  if (value === undefined) {
    return fallback;
  }

  if (
    value === null ||
    value === ""
  ) {
    return null;
  }

  const number = Number(value);

  if (
    !Number.isSafeInteger(number) ||
    number <= 0
  ) {
    throw new Error(
      "Invalid category ID."
    );
  }

  return number;
}

/* ---------------------------------------------------------
   SUBCATEGORY IDS
--------------------------------------------------------- */

function normalizeIds(ids) {
  if (!Array.isArray(ids)) {
    return [];
  }

  return Array.from(
    new Set(
      ids
        .map((value) => Number(value))
        .filter(
          (value) =>
            Number.isSafeInteger(value) &&
            value > 0
        )
    )
  ).sort((a, b) => a - b);
}

/* ---------------------------------------------------------
   COMPARE ARRAYS
--------------------------------------------------------- */

function arraysEqual(a, b) {
  return (
    JSON.stringify(a) ===
    JSON.stringify(b)
  );
}

/* =========================================================
   LOGO PROCESSING + R2 UPLOAD
========================================================= */

/**
 * Accepts:
 *
 * data:image/png;base64,...
 * data:image/jpeg;base64,...
 * data:image/jpg;base64,...
 * data:image/webp;base64,...
 * data:image/svg+xml;base64,...
 *
 * Then:
 *   1. validates input
 *   2. decodes Base64
 *   3. verifies image using Sharp
 *   4. converts to WebP
 *   5. compresses <= 50 KB
 *   6. uploads to:
 *
 *      brandsync-posts/businessLogo/business-{id}.webp
 *
 *   7. returns public URL with cache-busting version
 */
async function uploadBusinessLogoToR2(
  logoData,
  businessId
) {
  if (
    typeof logoData !== "string" ||
    !logoData.trim()
  ) {
    throw new Error(
      "Logo image is required."
    );
  }

  if (
    !Number.isSafeInteger(
      Number(businessId)
    ) ||
    Number(businessId) <= 0
  ) {
    throw new Error(
      "Invalid business ID for logo upload."
    );
  }

  const normalizedLogoData =
    logoData.trim();

  /*
   * Only allow image Base64 data URLs.
   *
   * SVG is accepted because Sharp can rasterize it
   * before converting to WebP.
   */
  const match =
    normalizedLogoData.match(
      /^data:image\/(png|jpeg|jpg|webp|svg\+xml);base64,([A-Za-z0-9+/=\s]+)$/i
    );

  if (!match) {
    throw new Error(
      "Invalid logo format. Supported formats are PNG, JPG, JPEG, WEBP, and SVG."
    );
  }

  const base64Data =
    match[2].replace(/\s/g, "");

  if (!base64Data) {
    throw new Error(
      "Logo image data is empty."
    );
  }

  /* -------------------------------------------------------
     Base64 sanity check
  ------------------------------------------------------- */

  if (
    base64Data.length % 4 !== 0
  ) {
    throw new Error(
      "Invalid Base64 logo data."
    );
  }

  /* -------------------------------------------------------
     Decode
  ------------------------------------------------------- */

  let inputBuffer;

  try {
    inputBuffer =
      Buffer.from(
        base64Data,
        "base64"
      );
  } catch {
    throw new Error(
      "Unable to decode logo image."
    );
  }

  if (!inputBuffer.length) {
    throw new Error(
      "Logo image is empty."
    );
  }

  if (
    inputBuffer.length >
    MAX_LOGO_INPUT_SIZE
  ) {
    throw new Error(
      "Logo image is too large. Maximum size is 10 MB."
    );
  }

  /* -------------------------------------------------------
     Verify actual image
  ------------------------------------------------------- */

  let metadata;

  try {
    metadata =
      await sharp(inputBuffer).metadata();
  } catch (error) {
    console.error(
      "[BUSINESS LOGO] Sharp validation failed:",
      error
    );

    throw new Error(
      "The uploaded logo is not a valid image."
    );
  }

  if (
    !metadata.width ||
    !metadata.height
  ) {
    throw new Error(
      "Unable to determine logo dimensions."
    );
  }

  /* -------------------------------------------------------
     Dimension safety
  ------------------------------------------------------- */

  const MAX_SOURCE_DIMENSION = 10000;

  if (
    metadata.width >
      MAX_SOURCE_DIMENSION ||
    metadata.height >
      MAX_SOURCE_DIMENSION
  ) {
    throw new Error(
      "Logo dimensions are too large."
    );
  }

  /* -------------------------------------------------------
     Resize
  ------------------------------------------------------- */

  const baseImage =
    sharp(inputBuffer, {
      failOn: "warning",
    }).resize({
      width: MAX_LOGO_DIMENSION,
      height: MAX_LOGO_DIMENSION,
      fit: "inside",
      withoutEnlargement: true,
    });

  /* -------------------------------------------------------
     Compression
  ------------------------------------------------------- */

  let finalBuffer = null;

  const qualityLevels = [
    82,
    76,
    70,
    64,
    58,
    52,
    46,
    40,
    34,
    30,
    26,
    22,
    18,
    14,
    10,
  ];

  for (
    const quality of qualityLevels
  ) {
    const candidate =
      await baseImage
        .clone()
        .webp({
          quality,
          effort: 6,
          smartSubsample: true,
        })
        .toBuffer();

    if (
      candidate.length <=
      MAX_LOGO_OUTPUT_SIZE
    ) {
      finalBuffer = candidate;
      break;
    }
  }

  /* -------------------------------------------------------
     Fallback compression
  ------------------------------------------------------- */

  if (!finalBuffer) {
    const fallbackDimensions = [
      450,
      400,
      350,
      300,
      275,
      250,
      225,
      200,
      175,
      150,
    ];

    const fallbackQualities = [
      42,
      36,
      30,
      26,
      22,
      18,
      14,
      10,
    ];

    outer:
    for (
      const dimension of
      fallbackDimensions
    ) {
      for (
        const quality of
        fallbackQualities
      ) {
        const candidate =
          await sharp(inputBuffer, {
            failOn: "warning",
          })
            .resize({
              width: dimension,
              height: dimension,
              fit: "inside",
              withoutEnlargement: true,
            })
            .webp({
              quality,
              effort: 6,
              smartSubsample: true,
            })
            .toBuffer();

        if (
          candidate.length <=
          MAX_LOGO_OUTPUT_SIZE
        ) {
          finalBuffer = candidate;
          break outer;
        }
      }
    }
  }

  if (!finalBuffer) {
    throw new Error(
      "Unable to compress the logo to 50 KB or smaller."
    );
  }

  /* -------------------------------------------------------
     Final safety check
  ------------------------------------------------------- */

  if (
    finalBuffer.length >
    MAX_LOGO_OUTPUT_SIZE
  ) {
    throw new Error(
      "Processed logo exceeds the 50 KB limit."
    );
  }

  /* =======================================================
     R2 KEY

     IMPORTANT:

     Keep your EXISTING required structure:

     brandsync-posts/
       brandsync-posts/
         businessLogo/
           business-39.webp

     Therefore the object key is:

       brandsync-posts/businessLogo/business-39.webp

     Do NOT remove "brandsync-posts" from this key.
  ======================================================= */

  const numericBusinessId =
    Number(businessId);

  const r2Key =
    `brandsync-posts/businessLogo/business-${numericBusinessId}.webp`;

  /* -------------------------------------------------------
     Upload / overwrite
  ------------------------------------------------------- */

  await uploadToR2({
    key: r2Key,
    body: finalBuffer,
    contentType: "image/webp",

    /*
     * IMPORTANT:
     *
     * The filename is intentionally stable because
     * business-{id}.webp is overwritten.
     *
     * Therefore DO NOT use immutable caching here.
     */
    cacheControl:
      "no-cache, no-store, must-revalidate",
  });

  /* -------------------------------------------------------
     Public URL
  ------------------------------------------------------- */

  const publicBase =
    process.env.R2_PUBLIC_URL;

  if (
    !publicBase ||
    !publicBase.trim()
  ) {
    throw new Error(
      "R2_PUBLIC_URL is not configured."
    );
  }

  const cleanPublicBase =
    publicBase
      .trim()
      .replace(/\/+$/, "");

  const cleanKey =
    r2Key.replace(/^\/+/, "");

  /*
   * Cache-busting query parameter.
   *
   * The actual R2 object remains:
   *
   * brandsync-posts/businessLogo/business-39.webp
   *
   * The DB URL becomes:
   *
   * .../business-39.webp?v=timestamp
   *
   * This prevents the browser from showing the
   * previous cached logo after replacement.
   */
  const version =
    Date.now();

  return `${cleanPublicBase}/${cleanKey}?v=${version}`;
}

/* =========================================================
   PATCH
========================================================= */

export async function PATCH(req) {
  try {
    /* =======================================================
       1. AUTHENTICATION
    ======================================================= */

    const session =
      await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unauthorized.",
        },
        {
          status: 401,
        }
      );
    }

    const userId =
      String(
        session.user.id
      );

    /* =======================================================
       2. READ JSON
    ======================================================= */

    let body;

    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Invalid JSON request.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Invalid request body.",
        },
        {
          status: 400,
        }
      );
    }

    /* =======================================================
       3. GET AUTHENTICATED BUSINESS

       The query uses BOTH:

         businesses.userId
         authenticated session user ID

       so a user can never update another business.
    ======================================================= */

    const [
      existingBusiness,
    ] = await db
      .select()
      .from(businesses)
      .where(
        eq(
          businesses.userId,
          userId
        )
      )
      .limit(1);

    if (!existingBusiness) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Business not found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =======================================================
       4. CATEGORY
    ======================================================= */

    let newCategoryId;

    try {
      newCategoryId =
        normalizeCategoryId(
          body.categoryId,
          existingBusiness.categoryId
        );
    } catch (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            error?.message ||
            "Invalid category ID.",
        },
        {
          status: 400,
        }
      );
    }

    /* =======================================================
       5. SUBCATEGORIES
    ======================================================= */

    const oldSubcategoryIds =
      normalizeIds(
        existingBusiness.subcategoryIds
      );

    const newSubcategoryIds =
      body.subcategoryIds ===
      undefined
        ? oldSubcategoryIds
        : normalizeIds(
            body.subcategoryIds
          );

    /* =======================================================
       6. CATEGORY CHANGE DETECTION
    ======================================================= */

    const existingCategoryNumber =
      existingBusiness.categoryId ===
        null ||
      existingBusiness.categoryId ===
        undefined
        ? null
        : Number(
            existingBusiness.categoryId
          );

    const newCategoryNumber =
      newCategoryId === null ||
      newCategoryId === undefined
        ? null
        : Number(
            newCategoryId
          );

    const categoryChanged =
      existingCategoryNumber !==
      newCategoryNumber;

    const subcategoriesChanged =
      !arraysEqual(
        oldSubcategoryIds,
        newSubcategoryIds
      );

    const categoryDataChanged =
      categoryChanged ||
      subcategoriesChanged;

    /* =======================================================
       7. REQUIRED FIELDS
    ======================================================= */

    const businessName =
      body.businessName ===
      undefined
        ? existingBusiness.businessName
        : clean(
            body.businessName
          );

    const shippingAddress =
      body.shippingAddress ===
      undefined
        ? existingBusiness.shippingAddress
        : clean(
            body.shippingAddress
          );

    if (!businessName) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Business name is required.",
        },
        {
          status: 400,
        }
      );
    }

    if (!shippingAddress) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Shipping address is required.",
        },
        {
          status: 400,
        }
      );
    }

    /* =======================================================
       8. LOGO

       IMPORTANT:

       logoData = new logo upload

       logoUrl = NEVER accepted from client

       No logoData:
          preserve current DB logo URL

       New logoData:
          upload/overwrite R2 object
          save new versioned public URL
    ======================================================= */

    let finalLogoUrl =
      existingBusiness.logoUrl;

    if (
      typeof body.logoData ===
        "string" &&
      body.logoData.trim()
    ) {
      finalLogoUrl =
        await uploadBusinessLogoToR2(
          body.logoData,
          existingBusiness.id
        );
    }

    /* =======================================================
       9. OTHER BUSINESS FIELDS
    ======================================================= */

    const currentBusinessType =
      existingBusiness.businessType ||
      "Service Based";

    const nextBusinessType =
      body.businessType ===
      undefined
        ? currentBusinessType
        : allowed(
            body.businessType,
            ALLOWED_BUSINESS_TYPES,
            currentBusinessType
          );

    const currentBrandColor =
      existingBusiness.brandColor ||
      "#3956BC";

    const nextBrandColor =
      body.brandColor ===
      undefined
        ? currentBrandColor
        : hexOr(
            body.brandColor,
            currentBrandColor
          );

    /* =======================================================
       10. BUILD UPDATE VALUES

       Every omitted field preserves its current value.
    ======================================================= */

    const values = {
      slug:
        body.slug ===
        undefined
          ? existingBusiness.slug
          : clean(
              body.slug
            ),

      marketingCode:
        body.marketingCode ===
        undefined
          ? existingBusiness.marketingCode
          : clean(
              body.marketingCode
            ),

      brandColor:
        nextBrandColor,

      businessName,

      ownerName:
        body.ownerName ===
        undefined
          ? existingBusiness.ownerName
          : clean(
              body.ownerName
            ),

      categoryId:
        newCategoryId,

      subcategoryIds:
        newSubcategoryIds,

      businessType:
        nextBusinessType,

      description:
        body.description ===
        undefined
          ? existingBusiness.description
          : clean(
              body.description
            ),

      /*
       * Only server-generated logo URL is stored.
       *
       * Base64 is NEVER stored here.
       */
      logoUrl:
        finalLogoUrl ||
        null,

      businessPhone:
        body.businessPhone ===
        undefined
          ? existingBusiness.businessPhone
          : clean(
              body.businessPhone
            ),

      emailAddress:
        body.emailAddress ===
        undefined
          ? existingBusiness.emailAddress
          : clean(
              body.emailAddress
            ),

      instagramUrl:
        body.instagramUrl ===
        undefined
          ? existingBusiness.instagramUrl
          : clean(
              body.instagramUrl
            ),

      facebookUrl:
        body.facebookUrl ===
        undefined
          ? existingBusiness.facebookUrl
          : clean(
              body.facebookUrl
            ),

      websiteUrl:
        body.websiteUrl ===
        undefined
          ? existingBusiness.websiteUrl
          : clean(
              body.websiteUrl
            ),

      shippingAddress,

      city:
        body.city ===
        undefined
          ? existingBusiness.city
          : clean(
              body.city
            ),

      state:
        body.state ===
        undefined
          ? existingBusiness.state
          : clean(
              body.state
            ),

      shippingPincode:
        body.shippingPincode ===
        undefined
          ? existingBusiness.shippingPincode
          : clean(
              body.shippingPincode
            ),

      googleMapsUrl:
        body.googleMapsUrl ===
        undefined
          ? existingBusiness.googleMapsUrl
          : clean(
              body.googleMapsUrl
            ),

      googleReviewUrl:
        body.googleReviewUrl ===
        undefined
          ? existingBusiness.googleReviewUrl
          : clean(
              body.googleReviewUrl
            ),

      /*
       * If category/subcategory changes,
       * generated keyword data is invalidated.
       */
      autoKeywords:
        categoryDataChanged
          ? null
          : body.autoKeywords ===
              undefined
          ? existingBusiness.autoKeywords
          : clean(
              body.autoKeywords
            ),

      aiKeywordSuggestions:
        categoryDataChanged
          ? null
          : body.aiKeywordSuggestions ===
              undefined
          ? existingBusiness.aiKeywordSuggestions
          : clean(
              body.aiKeywordSuggestions
            ),

      openTime:
        body.openTime ===
        undefined
          ? existingBusiness.openTime ||
            "10:00"
          : clean(
              body.openTime,
              "10:00"
            ),

      closeTime:
        body.closeTime ===
        undefined
          ? existingBusiness.closeTime ||
            "21:00"
          : clean(
              body.closeTime,
              "21:00"
            ),

      updatedAt:
        new Date(),
    };

    /* =======================================================
       11. UPDATE

       Use both userId and business ID for an extra ownership
       check. This prevents accidental updates if the database
       ever contains unexpected duplicate records.
    ======================================================= */

    const [
      updatedBusiness,
    ] = await db
      .update(businesses)
      .set(values)
      .where(
        and(
          eq(
            businesses.id,
            existingBusiness.id
          ),
          eq(
            businesses.userId,
            userId
          )
        )
      )
      .returning();

    if (!updatedBusiness) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Business update failed.",
        },
        {
          status: 404,
        }
      );
    }

    /* =======================================================
       12. RESPONSE
    ======================================================= */

    return NextResponse.json(
      {
        ok: true,

        message:
          body.logoData
            ? "Business settings and logo updated successfully."
            : "Business settings updated successfully.",

        business:
          updatedBusiness,
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "=================================================="
    );

    console.error(
      "[PATCH /api/business/update]"
    );

    console.error(
      "MESSAGE:",
      error?.message
    );

    console.error(
      "STACK:",
      error?.stack
    );

    console.error(
      "=================================================="
    );

    return NextResponse.json(
      {
        ok: false,
        error:
          error?.message ||
          "Failed to update business.",
      },
      {
        status: 500,
      }
    );
  }
}