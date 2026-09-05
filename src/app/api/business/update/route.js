import { NextResponse } from "next/server";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/auth";
import sharp from "sharp";

import {
  createBusinessLogoKey,
  uploadBusinessLogoR2,
  deleteBusinessLogoR2,
  getBusinessLogoPublicUrl,
  getBusinessLogoR2KeyFromUrl,
} from "@/lib/business_logoR2";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   CONSTANTS
========================================================= */

const MAX_LOGO_INPUT_SIZE = 10 * 1024 * 1024; // 10 MB
const MAX_LOGO_OUTPUT_SIZE = 50 * 1024; // 50 KB
const MAX_LOGO_DIMENSION = 500;
const MAX_SOURCE_DIMENSION = 10000;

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

/* =========================================================
   HEX COLOR
========================================================= */

function hexOr(value, fallback) {
  const stringValue = String(value ?? "").trim();

  return /^#[0-9a-fA-F]{6}$/.test(stringValue)
    ? stringValue.toUpperCase()
    : fallback;
}

/* =========================================================
   ALLOWED VALUE
========================================================= */

function allowed(value, list, fallback) {
  return list.includes(value) ? value : fallback;
}

/* =========================================================
   CATEGORY ID
========================================================= */

function normalizeCategoryId(value, fallback) {
  if (value === undefined) {
    return fallback;
  }

  if (value === null || value === "") {
    return null;
  }

  const number = Number(value);

  if (
    !Number.isSafeInteger(number) ||
    number <= 0
  ) {
    throw new Error("Invalid category ID.");
  }

  return number;
}

/* =========================================================
   SUBCATEGORY IDS
========================================================= */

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

/* =========================================================
   ARRAY COMPARISON
========================================================= */

function arraysEqual(a, b) {
  return (
    JSON.stringify(a) ===
    JSON.stringify(b)
  );
}

/* =========================================================
   PROCESS BUSINESS LOGO
========================================================= */

/**
 * Accepts:
 *   data:image/png;base64,...
 *   data:image/jpeg;base64,...
 *   data:image/jpg;base64,...
 *   data:image/webp;base64,...
 *   data:image/svg+xml;base64,...
 *
 * Converts to WebP and keeps final image <= 50 KB.
 *
 * IMPORTANT:
 * This function ONLY processes the image.
 * It does not upload to R2.
 */
async function processBusinessLogo(
  logoData
) {
  if (
    typeof logoData !== "string" ||
    !logoData.trim()
  ) {
    throw new Error(
      "Logo image is required."
    );
  }

  const normalizedLogoData =
    logoData.trim();

  /* -------------------------------------------------------
     Validate data URL
  ------------------------------------------------------- */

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
     Base64 validation
  ------------------------------------------------------- */

  if (base64Data.length % 4 !== 0) {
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
     Verify image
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
     Source dimension safety
  ------------------------------------------------------- */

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
     Main resize pipeline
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
     Quality compression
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
     Fallback dimensions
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
      const dimension of fallbackDimensions
    ) {
      for (
        const quality of fallbackQualities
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

  /* -------------------------------------------------------
     Final validation
  ------------------------------------------------------- */

  if (!finalBuffer) {
    throw new Error(
      "Unable to compress the logo to 50 KB or smaller."
    );
  }

  if (
    finalBuffer.length >
    MAX_LOGO_OUTPUT_SIZE
  ) {
    throw new Error(
      "Processed logo exceeds the 50 KB limit."
    );
  }

  return finalBuffer;
}

/* =========================================================
   PATCH /api/business/update
========================================================= */

export async function PATCH(req) {
  let uploadedLogoKey = null;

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
      String(session.user.id);

    /* =======================================================
       2. REQUEST BODY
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
       3. GET CURRENT BUSINESS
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

       logoData:
         New logo only.

       logoUrl:
         NEVER accepted from client.

       Existing logo:
         Preserved automatically.

       New logo:
         1. Process
         2. Generate unique filename
         3. Upload to R2
         4. Update DB
         5. Delete old R2 object
    ======================================================= */

    const hasNewLogo =
      typeof body.logoData === "string" &&
      body.logoData.trim().length > 0;

    const oldLogoUrl =
      String(
        existingBusiness.logoUrl || ""
      ).trim();

    const oldR2Key =
      hasNewLogo
        ? getBusinessLogoR2KeyFromUrl(
            oldLogoUrl
          )
        : null;

    let finalLogoUrl =
      existingBusiness.logoUrl;

    if (hasNewLogo) {
      /* ---------------------------------------------------
         Process image
      --------------------------------------------------- */

      const processedLogo =
        await processBusinessLogo(
          body.logoData
        );

      /* ---------------------------------------------------
         Generate unique filename
      --------------------------------------------------- */

      uploadedLogoKey =
        createBusinessLogoKey();

      console.log(
        "[BUSINESS LOGO] Uploading new logo:",
        uploadedLogoKey
      );

      /* ---------------------------------------------------
         Upload to dedicated business R2
      --------------------------------------------------- */

      await uploadBusinessLogoR2({
        key: uploadedLogoKey,
        body: processedLogo,
      });

      /* ---------------------------------------------------
         Build public URL
      --------------------------------------------------- */

      finalLogoUrl =
        getBusinessLogoPublicUrl(
          uploadedLogoKey
        );

      if (!finalLogoUrl) {
        throw new Error(
          "Logo upload completed but public URL could not be created."
        );
      }

      console.log(
        "[BUSINESS LOGO] New logo uploaded:",
        finalLogoUrl
      );
    }

    /* =======================================================
       9. OTHER BUSINESS VALUES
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
       10. BUILD DB UPDATE
    ======================================================= */

    const values = {
      slug:
        body.slug === undefined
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

    /*
     * CRITICAL:
     *
     * Only a request containing a real new logo
     * can modify logoUrl.
     *
     * This protects the logo from unrelated
     * automatic-save requests.
     */
    if (hasNewLogo) {
      values.logoUrl =
        finalLogoUrl;
    }

    /* =======================================================
       11. UPDATE DATABASE
    ======================================================= */

    let updatedBusiness;

    try {
      [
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
    } catch (dbError) {
      /*
       * New logo was already uploaded.
       *
       * DB failed, so remove the new object
       * to prevent an orphaned R2 file.
       */
      if (uploadedLogoKey) {
        try {
          await deleteBusinessLogoR2(
            uploadedLogoKey
          );

          console.log(
            "[BUSINESS LOGO] Removed new logo after DB failure:",
            uploadedLogoKey
          );
        } catch (cleanupError) {
          console.error(
            "[BUSINESS LOGO] Failed to remove new logo after DB failure:",
            cleanupError
          );
        }
      }

      throw dbError;
    }

    if (!updatedBusiness) {
      /*
       * Same cleanup for an unexpected empty
       * database result.
       */
      if (uploadedLogoKey) {
        try {
          await deleteBusinessLogoR2(
            uploadedLogoKey
          );
        } catch (cleanupError) {
          console.error(
            "[BUSINESS LOGO] Failed to clean up new logo:",
            cleanupError
          );
        }
      }

      return NextResponse.json(
        {
          ok: false,
          error:
            "Business update failed.",
        },
        {
          status: 500,
        }
      );
    }

    /* =======================================================
       12. DELETE OLD LOGO
    ======================================================= */

    if (
      hasNewLogo &&
      oldR2Key &&
      uploadedLogoKey &&
      oldR2Key !== uploadedLogoKey
    ) {
      try {
        await deleteBusinessLogoR2(
          oldR2Key
        );

        console.log(
          "[BUSINESS LOGO] Old logo deleted:",
          oldR2Key
        );
      } catch (deleteError) {
        /*
         * DB update and new logo are already
         * successful. Cleanup failure should not
         * make the API report failure.
         */
        console.error(
          "[BUSINESS LOGO] Failed to delete old logo:",
          oldR2Key,
          deleteError
        );
      }
    }

    /* =======================================================
       13. RESPONSE
    ======================================================= */

    return NextResponse.json(
      {
        ok: true,

        message:
          hasNewLogo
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