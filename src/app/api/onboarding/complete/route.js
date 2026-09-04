
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { auth } from "@/auth";
import { db } from "@/db";
import {
  businesses,
  users,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { uploadToR2 } from "@/lib/r2";

/* =========================================================
   HELPERS
========================================================= */

function createSlug(name) {
  return String(name || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-");
}

function nullIfEmpty(value) {
  if (
    value === "" ||
    value === undefined ||
    value === null
  ) {
    return null;
  }

  return value;
}

function sanitizeUrl(url) {
  if (!url) {
    return "";
  }

  const trimmed =
    String(url).trim();

  if (
    /^javascript:/i.test(
      trimmed
    )
  ) {
    return "";
  }

  if (
    !/^https?:\/\//i.test(
      trimmed
    )
  ) {
    return `https://${trimmed}`;
  }

  return trimmed;
}

function normalizeSubcategoryIds(
  value
) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map(Number)
    .filter(
      (id) =>
        Number.isInteger(id) &&
        id > 0
    );
}

async function uploadBusinessLogoToR2(base64Logo, userId) {
  if (!base64Logo) {
    return null;
  }

  const match = String(base64Logo).match(
    /^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i
  );

  if (!match) {
    throw new Error("Invalid logo image format.");
  }

  const buffer = Buffer.from(match[2], "base64");

  if (!buffer.length) {
    throw new Error("Logo image is empty.");
  }

  const MAX_LOGO_SIZE = 50 * 1024;

  if (buffer.length > MAX_LOGO_SIZE) {
    throw new Error("Logo image must be 50 KB or smaller.");
  }

  // IMPORTANT:
  // brandsync-posts is the R2 bucket.
  // businessLogo is the folder INSIDE that bucket.
  const r2Key = `businessLogo/logo-${userId}-${Date.now()}.webp`;

  await uploadToR2({
    key: r2Key,
    body: buffer,
    contentType: "image/webp",
    cacheControl: "public, max-age=31536000, immutable",
  });

  const publicBase = process.env.R2_PUBLIC_URL;

  if (!publicBase) {
    throw new Error("R2_PUBLIC_URL is not configured.");
  }

  return `${publicBase.replace(/\/+$/, "")}/${r2Key}`;
}

/* =========================================================
   POST
========================================================= */

export async function POST(req) {
  try {
    /* =======================================================
       1. REQUEST
    ======================================================= */

    let data;

    try {
      data = await req.json();
    } catch {
      return NextResponse.json(
        {
          error:
            "Malformed JSON payload.",
        },
        {
          status: 400,
        }
      );
    }

    /* =======================================================
       2. RESOLVE USER
    ======================================================= */

    let targetUserId = null;

    if (
      data?.signupData?.email
    ) {
      const email =
        String(
          data.signupData.email
        )
          .trim()
          .toLowerCase();

      const existingUsers =
        await db
          .select()
          .from(users)
          .where(
            eq(
              users.email,
              email
            )
          )
          .limit(1);

      if (
        existingUsers.length > 0
      ) {
        targetUserId =
          existingUsers[0].id;
      } else {
        const hashedPassword =
          await bcrypt.hash(
            data.signupData.password ||
              "temporarypassword123",
            10
          );

        const [newUser] =
          await db
            .insert(users)
            .values({
              name:
                data.signupData
                  .ownerName ||
                data.businessName ||
                "Business Owner",

              email,

              passwordHash:
                hashedPassword,

              onboarded: true,
            })
            .returning();

        targetUserId =
          newUser.id;
      }
    } else {
      const session =
        await auth();

      if (!session?.user?.id) {
        return NextResponse.json(
          {
            error:
              "Unauthorized session. Please log in or restart signup.",
          },
          {
            status: 401,
          }
        );
      }

      targetUserId =
        session.user.id;
    }

    /* =======================================================
       3. BUSINESS DATA
    ======================================================= */

    const safeBusinessName =
      String(
        data?.businessName || ""
      )
        .replace(
          /[<>]/g,
          ""
        )
        .trim();

    const safeDescription =
      data?.description
        ? String(
            data.description
          )
            .replace(
              /[<>]/g,
              ""
            )
            .trim()
        : null;

    const baseSlug =
      createSlug(
        safeBusinessName ||
          "business"
      );

    const randomString =
      Math.random()
        .toString(36)
        .substring(2, 6);

    const finalSlug =
      `${baseSlug}-${randomString}`;

    const categoryId =
      data?.categoryId
        ? Number(
            data.categoryId
          )
        : null;

    const subcategoryIds =
      normalizeSubcategoryIds(
        data?.subcategoryIds
      );

    const googleReviewUrl =
      sanitizeUrl(
        data?.googleReviewUrl
      );

    const googleMapsUrl =
      sanitizeUrl(
        data?.googleMapsUrl
      );

    const isVerified =
      Boolean(
        data?.hasGoogle &&
          googleReviewUrl.length >
            10
      );

      let logoUrl = null;

if (data?.logoUrl) {
  logoUrl = await uploadBusinessLogoToR2(
    data.logoUrl,
    targetUserId
  );
}

    /* =======================================================
       4. CREATE BUSINESS
       
       ONLY columns that currently exist in your schema.
    ======================================================= */

    const [newBusiness] =
      await db
        .insert(businesses)
        .values({
          userId:
            targetUserId,

          slug:
            finalSlug,

          businessName:
            safeBusinessName,

          ownerName:
            nullIfEmpty(
              data?.ownerName
            ),

          categoryId,

          subcategoryIds,

          businessType:
            data?.businessType ||
            "Service Based",

          description:
            safeDescription,

         logoUrl,

          businessPhone:
            nullIfEmpty(
              data?.businessPhone
            ),

          emailAddress:
            nullIfEmpty(
              data?.emailAddress
            ),

          instagramUrl:
            nullIfEmpty(
              data?.instagramUrl
            ),

          facebookUrl:
            nullIfEmpty(
              data?.facebookUrl
            ),

          websiteUrl:
            nullIfEmpty(
              data?.websiteUrl
            ),

          shippingAddress:
            data?.shippingAddress ||
            "Not provided",

          city:
            nullIfEmpty(
              data?.city
            ),

          state:
            nullIfEmpty(
              data?.state
            ),

          shippingPincode:
            nullIfEmpty(
              data?.shippingPincode
            ),

          googleMapsUrl:
            nullIfEmpty(
              googleMapsUrl
            ),

          googleReviewUrl:
            nullIfEmpty(
              googleReviewUrl
            ),

          isOnboarded:
            true,

          shippingStatus:
            "in-production",

          isVerified,

          paymentStatus:
            "pending",
        })
        .returning();

    console.log(
      "BUSINESS CREATED:",
      newBusiness.id
    );

    /* =======================================================
       5. UPDATE USER
    ======================================================= */

    await db
      .update(users)
      .set({
        onboarded: true,
      })
      .where(
        eq(
          users.id,
          targetUserId
        )
      );

    /* =======================================================
       6. PLACE ID LOOKUP
       
       No locations table.
    ======================================================= */

    let googlePlaceId =
      null;

    let resolvedGoogleMapsUrl =
      googleMapsUrl;

    try {
      const requestUrl =
        new URL(req.url);

      const placeIdUrl =
        `${requestUrl.origin}/api/google/place-id`;

      console.log(
        "Calling Place ID API:",
        placeIdUrl
      );

      const placeResponse =
        await fetch(
          placeIdUrl,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              businessName:
                safeBusinessName,

              address:
                data?.shippingAddress ||
                "",

              city:
                data?.city || "",

              state:
                data?.state || "",

              pincode:
                data?.shippingPincode ||
                "",
            }),

            cache:
              "no-store",
          }
        );

      const placeRaw =
        await placeResponse.text();

      let placeData = {};

      try {
        placeData =
          JSON.parse(
            placeRaw
          );
      } catch {
        placeData = {};
      }

      console.log(
        "Place ID API:",
        {
          status:
            placeResponse.status,

          response:
            placeData,
        }
      );

      if (
        placeResponse.ok &&
        placeData?.success &&
        placeData?.googlePlaceId
      ) {
        googlePlaceId =
          placeData.googlePlaceId;

        resolvedGoogleMapsUrl =
          placeData.googleMapsUrl ||
          resolvedGoogleMapsUrl;

        const finalReviewUrl =
          googleReviewUrl ||
          `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
            googlePlaceId
          )}`;

        await db
          .update(
            businesses
          )
          .set({
            googlePlaceId,

            googleMapsUrl:
              nullIfEmpty(
                resolvedGoogleMapsUrl
              ),

            googleReviewUrl:
              finalReviewUrl,

            updatedAt:
              new Date(),
          })
          .where(
            eq(
              businesses.id,
              newBusiness.id
            )
          );

        console.log(
          "SUCCESS - PLACE ID SAVED:",
          googlePlaceId
        );
      } else {
        console.warn(
          "PLACE ID WAS NOT SAVED:",
          placeData
        );
      }
    } catch (error) {
      /*
       * Place ID lookup failure must NOT
       * make onboarding fail.
       */
      console.error(
        "PLACE ID LOOKUP ERROR:",
        error
      );
    }

    /* =======================================================
       7. GET FINAL BUSINESS
    ======================================================= */

    const [finalBusiness] =
      await db
        .select()
        .from(businesses)
        .where(
          eq(
            businesses.id,
            newBusiness.id
          )
        )
        .limit(1);

    /* =======================================================
       8. RESPONSE
       
       No locations.
    ======================================================= */

    return NextResponse.json({
      ok: true,

      submission:
        finalBusiness ||
        newBusiness,

      google: {
        placeId:
          googlePlaceId,

        found:
          Boolean(
            googlePlaceId
          ),

        reviewUrl:
          finalBusiness
            ?.googleReviewUrl ||
          googleReviewUrl ||
          null,

        mapsUrl:
          finalBusiness
            ?.googleMapsUrl ||
          null,
      },
    });
  } catch (error) {
    console.error(
      "ONBOARDING_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to set up business profile. Please try again.",
      },
      {
        status: 500,
      }
    );
  }
}