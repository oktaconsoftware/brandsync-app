
// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// import { auth } from "@/auth";
// import { db } from "@/db";
// import {
//   businesses,
//   users,
//   marketers,
// } from  "@/db/schema";
// import { eq, sql } from "drizzle-orm";
// import { NextResponse } from "next/server";
// import bcrypt from "bcryptjs";
// import { uploadToR2 } from "@/lib/r2";

// /* =========================================================
//    HELPERS
// ========================================================= */

// function createSlug(name) {
//   return String(name || "")
//     .toLowerCase()
//     .trim()
//     .replace(/\s+/g, "-")
//     .replace(/[^\w-]+/g, "")
//     .replace(/--+/g, "-");
// }

// function nullIfEmpty(value) {
//   if (
//     value === "" ||
//     value === undefined ||
//     value === null
//   ) {
//     return null;
//   }

//   return value;
// }

// function sanitizeUrl(url) {
//   if (!url) {
//     return "";
//   }

//   const trimmed =
//     String(url).trim();

//   if (
//     /^javascript:/i.test(
//       trimmed
//     )
//   ) {
//     return "";
//   }

//   if (
//     !/^https?:\/\//i.test(
//       trimmed
//     )
//   ) {
//     return `https://${trimmed}`;
//   }

//   return trimmed;
// }

// function normalizeSubcategoryIds(
//   value
// ) {
//   if (!Array.isArray(value)) {
//     return [];
//   }

//   return value
//     .map(Number)
//     .filter(
//       (id) =>
//         Number.isInteger(id) &&
//         id > 0
//     );
// }

// async function uploadBusinessLogoToR2(base64Logo, userId) {
//   if (!base64Logo) {
//     return null;
//   }

//   const match = String(base64Logo).match(
//     /^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i
//   );

//   if (!match) {
//     throw new Error("Invalid logo image format.");
//   }

//   const buffer = Buffer.from(match[2], "base64");

//   if (!buffer.length) {
//     throw new Error("Logo image is empty.");
//   }

//   const MAX_LOGO_SIZE = 50 * 1024;

//   if (buffer.length > MAX_LOGO_SIZE) {
//     throw new Error("Logo image must be 50 KB or smaller.");
//   }

  
//   const r2Key = `businessLogo/logo-${userId}-${Date.now()}.webp`;

//   await uploadToR2({
//     key: r2Key,
//     body: buffer,
//     contentType: "image/webp",
//     cacheControl: "public, max-age=31536000, immutable",
//   });

//   const publicBase = process.env.R2_PUBLIC_URL;

//   if (!publicBase) {
//     throw new Error("R2_PUBLIC_URL is not configured.");
//   }

//   return `${publicBase.replace(/\/+$/, "")}/${r2Key}`;
// }

// /* =========================================================
//    POST
// ========================================================= */

// export async function POST(req) {
//   try {
//     /* =======================================================
//        1. REQUEST
//     ======================================================= */

//     let data;

//     try {
//       data = await req.json();
//     } catch {
//       return NextResponse.json(
//         {
//           error:
//             "Malformed JSON payload.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =======================================================
//        2. RESOLVE USER
//     ======================================================= */

//     let targetUserId = null;

//     if (
//       data?.signupData?.email
//     ) {
//       const email =
//         String(
//           data.signupData.email
//         )
//           .trim()
//           .toLowerCase();

//       const existingUsers =
//         await db
//           .select()
//           .from(users)
//           .where(
//             eq(
//               users.email,
//               email
//             )
//           )
//           .limit(1);

//       if (
//         existingUsers.length > 0
//       ) {
//         targetUserId =
//           existingUsers[0].id;
//       } else {
//         const hashedPassword =
//           await bcrypt.hash(
//             data.signupData.password ||
//               "temporarypassword123",
//             10
//           );

//         const [newUser] =
//           await db
//             .insert(users)
//             .values({
//               name:
//                 data.signupData
//                   .ownerName ||
//                 data.businessName ||
//                 "Business Owner",

//               email,

//               passwordHash:
//                 hashedPassword,

//               onboarded: true,
//             })
//             .returning();

//         targetUserId =
//           newUser.id;
//       }
//     } else {
//       const session =
//         await auth();

//       if (!session?.user?.id) {
//         return NextResponse.json(
//           {
//             error:
//               "Unauthorized session. Please log in or restart signup.",
//           },
//           {
//             status: 401,
//           }
//         );
//       }

//       targetUserId =
//         session.user.id;
//     }

    
//     /* =======================================================
//    3A. REFERRAL / MARKETING CODE
// ======================================================= */

// const rawMarketingCode =
//   data?.signupData?.marketingCode;

// const marketingCode =
//   typeof rawMarketingCode === "string"
//     ? rawMarketingCode.trim()
//     : "";

// let marketingId = null;
// let savedMarketingCode = null;

// console.log(
//   "========== REFERRAL DEBUG =========="
// );

// console.log(
//   "RAW MARKETING CODE:",
//   rawMarketingCode
// );

// console.log(
//   "CLEAN MARKETING CODE:",
//   marketingCode
// );

// if (marketingCode) {
//   const normalizedMarketingCode =
//     marketingCode.toLowerCase();

//   console.log(
//     "NORMALIZED MARKETING CODE:",
//     normalizedMarketingCode
//   );

//   /* -------------------------------------------------------
//      LOOKUP
//   ------------------------------------------------------- */

//   const marketerRows =
//     await db
//       .select({
//         id: marketers.id,
//         marketingCode:
//           marketers.marketingCode,
//         role: marketers.role,
//         name: marketers.name,
//         email: marketers.email,
//       })
//       .from(marketers)
//       .where(
//         sql`
//           LOWER(TRIM(${marketers.marketingCode})) =
//           ${normalizedMarketingCode}
//         `
//       )
//       .limit(1);

//   console.log(
//     "MARKETER LOOKUP RESULT:",
//     marketerRows
//   );

//   /* -------------------------------------------------------
//      DEBUG: SHOW EXISTING CODES IN CURRENT DB
//      DEVELOPMENT ONLY
//   ------------------------------------------------------- */

//   if (
//     marketerRows.length === 0 &&
//     process.env.NODE_ENV === "development"
//   ) {
//     const existingMarketers =
//       await db
//         .select({
//           id: marketers.id,
//           marketingCode:
//             marketers.marketingCode,
//           name: marketers.name,
//           email: marketers.email,
//           role: marketers.role,
//         })
//         .from(marketers);

//     console.log(
//       "ALL MARKETING CODES IN CURRENT DATABASE:",
//       existingMarketers
//     );
//   }

//   if (marketerRows.length === 0) {
//     console.error(
//       "INVALID REFERRAL CODE:",
//       marketingCode
//     );

//     return NextResponse.json(
//       {
//         error:
//           "Invalid referral link. Please restart signup using a valid referral link.",

//         referralDebug:
//           process.env.NODE_ENV === "development"
//             ? {
//                 received:
//                   marketingCode,

//                 normalized:
//                   normalizedMarketingCode,

//                 databaseMatch:
//                   false,

//                 message:
//                   "Referral code was not found in the current database.",
//               }
//             : undefined,
//       },
//       {
//         status: 400,
//       }
//     );
//   }

//   /* -------------------------------------------------------
//      VALID REFERRAL
//   ------------------------------------------------------- */

//   marketingId =
//     marketerRows[0].id;

//   savedMarketingCode =
//     marketerRows[0].marketingCode;

//   console.log(
//     "VALID REFERRAL:",
//     {
//       marketingId,
//       savedMarketingCode,
//       name:
//         marketerRows[0].name,
//       email:
//         marketerRows[0].email,
//       role:
//         marketerRows[0].role,
//     }
//   );
// }

//     /* =======================================================
//        4. CREATE BUSINESS
       
//        ONLY columns that currently exist in your schema.
//     ======================================================= */
// /* =======================================================
//    BUSINESS SLUG
// ======================================================= */

// const safeBusinessName =
//   String(
//     data?.businessName || ""
//   )
//     .replace(/[<>]/g, "")
//     .trim();

// const baseSlug =
//   createSlug(
//     safeBusinessName || "business"
//   );

// const randomString =
//   Math.random()
//     .toString(36)
//     .substring(2, 8);

// const finalSlug =
//   `${baseSlug}-${randomString}`;
//     const [newBusiness] =
//       await db
//         .insert(businesses)
//        .values({
//   userId: targetUserId,

//   slug: finalSlug,

// marketingCode:
//   savedMarketingCode,

// marketingId,

//   businessName: safeBusinessName,

//           ownerName:
//             nullIfEmpty(
//               data?.ownerName
//             ),

//           categoryId,

//           subcategoryIds,

//           businessType:
//             data?.businessType ||
//             "Service Based",

//           description:
//             safeDescription,

//          logoUrl,

//           businessPhone:
//             nullIfEmpty(
//               data?.businessPhone
//             ),

//           emailAddress:
//             nullIfEmpty(
//               data?.emailAddress
//             ),

//           instagramUrl:
//             nullIfEmpty(
//               data?.instagramUrl
//             ),

//           facebookUrl:
//             nullIfEmpty(
//               data?.facebookUrl
//             ),

//           websiteUrl:
//             nullIfEmpty(
//               data?.websiteUrl
//             ),

//           shippingAddress:
//             data?.shippingAddress ||
//             "Not provided",

//           city:
//             nullIfEmpty(
//               data?.city
//             ),

//           state:
//             nullIfEmpty(
//               data?.state
//             ),

//           shippingPincode:
//             nullIfEmpty(
//               data?.shippingPincode
//             ),

//           googleMapsUrl:
//             nullIfEmpty(
//               googleMapsUrl
//             ),

//           googleReviewUrl:
//             nullIfEmpty(
//               googleReviewUrl
//             ),

//               /*
//        * Referral attribution
//        */
//       marketingId,
//       marketingCode:
//         savedMarketingCode,

//           isOnboarded:
//             true,

//           shippingStatus:
//             "in-production",

//           isVerified,

//           paymentStatus:
//             "pending",
//         })
//         .returning();

//     console.log(
//       "BUSINESS CREATED:",
//       newBusiness.id
//     );

//     /* =======================================================
//        5. UPDATE USER
//     ======================================================= */

//     await db
//       .update(users)
//       .set({
//         onboarded: true,
//       })
//       .where(
//         eq(
//           users.id,
//           targetUserId
//         )
//       );

//     /* =======================================================
//        6. PLACE ID LOOKUP
       
//        No locations table.
//     ======================================================= */

//     let googlePlaceId =
//       null;

//     let resolvedGoogleMapsUrl =
//       googleMapsUrl;

//     try {
//       const requestUrl =
//         new URL(req.url);

//       const placeIdUrl =
//         `${requestUrl.origin}/api/google/place-id`;

//       console.log(
//         "Calling Place ID API:",
//         placeIdUrl
//       );

//       const placeResponse =
//         await fetch(
//           placeIdUrl,
//           {
//             method: "POST",

//             headers: {
//               "Content-Type":
//                 "application/json",
//             },

//             body: JSON.stringify({
//               businessName:
//                 safeBusinessName,

//               address:
//                 data?.shippingAddress ||
//                 "",

//               city:
//                 data?.city || "",

//               state:
//                 data?.state || "",

//               pincode:
//                 data?.shippingPincode ||
//                 "",
//             }),

//             cache:
//               "no-store",
//           }
//         );

//       const placeRaw =
//         await placeResponse.text();

//       let placeData = {};

//       try {
//         placeData =
//           JSON.parse(
//             placeRaw
//           );
//       } catch {
//         placeData = {};
//       }

//       console.log(
//         "Place ID API:",
//         {
//           status:
//             placeResponse.status,

//           response:
//             placeData,
//         }
//       );

//       if (
//         placeResponse.ok &&
//         placeData?.success &&
//         placeData?.googlePlaceId
//       ) {
//         googlePlaceId =
//           placeData.googlePlaceId;

//         resolvedGoogleMapsUrl =
//           placeData.googleMapsUrl ||
//           resolvedGoogleMapsUrl;

//         const finalReviewUrl =
//           googleReviewUrl ||
//           `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
//             googlePlaceId
//           )}`;

//         await db
//           .update(
//             businesses
//           )
//           .set({
//             googlePlaceId,

//             googleMapsUrl:
//               nullIfEmpty(
//                 resolvedGoogleMapsUrl
//               ),

//             googleReviewUrl:
//               finalReviewUrl,

//             updatedAt:
//               new Date(),
//           })
//           .where(
//             eq(
//               businesses.id,
//               newBusiness.id
//             )
//           );

//         console.log(
//           "SUCCESS - PLACE ID SAVED:",
//           googlePlaceId
//         );
//       } else {
//         console.warn(
//           "PLACE ID WAS NOT SAVED:",
//           placeData
//         );
//       }
//     } catch (error) {
//       /*
//        * Place ID lookup failure must NOT
//        * make onboarding fail.
//        */
//       console.error(
//         "PLACE ID LOOKUP ERROR:",
//         error
//       );
//     }

//     /* =======================================================
//        7. GET FINAL BUSINESS
//     ======================================================= */

//     const [finalBusiness] =
//       await db
//         .select()
//         .from(businesses)
//         .where(
//           eq(
//             businesses.id,
//             newBusiness.id
//           )
//         )
//         .limit(1);

//     /* =======================================================
//        8. RESPONSE
       
//        No locations.
//     ======================================================= */

//     return NextResponse.json({
//       ok: true,

//       submission:
//         finalBusiness ||
//         newBusiness,

//       google: {
//         placeId:
//           googlePlaceId,

//         found:
//           Boolean(
//             googlePlaceId
//           ),

//         reviewUrl:
//           finalBusiness
//             ?.googleReviewUrl ||
//           googleReviewUrl ||
//           null,

//         mapsUrl:
//           finalBusiness
//             ?.googleMapsUrl ||
//           null,
//       },
//     });
//   } catch (error) {
//   console.error("==================================================");
//   console.error("ONBOARDING_ERROR:", error);
//   console.error("MESSAGE:", error?.message);
//   console.error("STACK:", error?.stack);
//   console.error("CAUSE:", error?.cause);
//   console.error("==================================================");

//   return NextResponse.json(
//     {
//       error:
//         process.env.NODE_ENV === "development"
//           ? error?.message ||
//             "Onboarding failed."
//           : "Failed to set up business profile. Please try again.",
//     },
//     {
//       status: 500,
//     }
//   );
// }
// }

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { auth } from "@/auth";
import { db } from "@/db";

import {
  businesses,
  users,
  marketers,
} from "@/db/schema";

import {
  eq,
  sql,
} from "drizzle-orm";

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
    .replace(/--+/g, "-")
    .replace(/^-+|-+$/g, "");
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

  const trimmed = String(url).trim();

  if (/^javascript:/i.test(trimmed)) {
    return "";
  }

  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }

  return trimmed;
}

function normalizeSubcategoryIds(value) {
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

/* =========================================================
   BUSINESS LOGO UPLOAD
========================================================= */

async function uploadBusinessLogoToR2(
  base64Logo,
  userId
) {
  if (!base64Logo) {
    return null;
  }

  const match = String(base64Logo).match(
    /^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i
  );

  if (!match) {
    throw new Error(
      "Invalid logo image format."
    );
  }

  const imageType =
    match[1].toLowerCase();

  const buffer = Buffer.from(
    match[2],
    "base64"
  );

  if (!buffer.length) {
    throw new Error(
      "Logo image is empty."
    );
  }

  const MAX_LOGO_SIZE =
    50 * 1024;

  if (
    buffer.length >
    MAX_LOGO_SIZE
  ) {
    throw new Error(
      "Logo image must be 50 KB or smaller."
    );
  }

  /*
   * Keep the actual uploaded image format.
   */
  const extension =
    imageType === "jpeg" ||
    imageType === "jpg"
      ? "jpg"
      : imageType;

  const contentType =
    extension === "jpg"
      ? "image/jpeg"
      : `image/${extension}`;

  const r2Key =
    `businessLogo/logo-${userId}-${Date.now()}.${extension}`;

  await uploadToR2({
    key: r2Key,
    body: buffer,
    contentType,
    cacheControl:
      "public, max-age=31536000, immutable",
  });

  const publicBase =
    process.env.R2_PUBLIC_URL;

  if (!publicBase) {
    throw new Error(
      "R2_PUBLIC_URL is not configured."
    );
  }

  return `${publicBase.replace(
    /\/+$/,
    ""
  )}/${r2Key}`;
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
       2. NORMALIZE BASIC BUSINESS DATA
    ======================================================= */

    const safeBusinessName =
      String(
        data?.businessName || ""
      )
        .replace(/[<>]/g, "")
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

    if (!safeBusinessName) {
      return NextResponse.json(
        {
          error:
            "Business name is required.",
        },
        {
          status: 400,
        }
      );
    }

    /* =======================================================
       CATEGORY
    ======================================================= */

    const categoryId =
      data?.categoryId !==
        undefined &&
      data?.categoryId !==
        null &&
      data?.categoryId !== ""
        ? Number(
            data.categoryId
          )
        : null;

    if (
      categoryId !== null &&
      !Number.isInteger(
        categoryId
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid business category.",
        },
        {
          status: 400,
        }
      );
    }

    const subcategoryIds =
      normalizeSubcategoryIds(
        data?.subcategoryIds
      );

    /* =======================================================
       GOOGLE DATA
    ======================================================= */

    const googleMapsUrl =
      sanitizeUrl(
        data?.googleMapsUrl
      );

    const googleReviewUrl =
      sanitizeUrl(
        data?.googleMapsUrl ||
          data?.googleReviewUrl
      );

    const suppliedGooglePlaceId =
      String(
        data?.googlePlaceId ||
          ""
      ).trim();

    const isVerified =
      Boolean(
        data?.hasGoogle &&
        googleMapsUrl.length > 10
      );

    /* =======================================================
       BUSINESS SLUG
    ======================================================= */

    const baseSlug =
      createSlug(
        safeBusinessName ||
          "business"
      );

    const randomString =
      Math.random()
        .toString(36)
        .substring(2, 8);

    const finalSlug =
      `${baseSlug}-${randomString}`;

    /* =======================================================
       3. REFERRAL / MARKETING CODE
       
       Referral is OPTIONAL.

       With referral:
         marketingCode -> validate marketer

       Without referral:
         marketingId = null
         marketingCode = null
    ======================================================= */

    const rawMarketingCode =
      data?.signupData
        ?.marketingCode;

    const marketingCode =
      typeof rawMarketingCode ===
      "string"
        ? rawMarketingCode.trim()
        : "";

    let marketingId = null;
    let savedMarketingCode = null;

    console.log(
      "========== REFERRAL DEBUG =========="
    );

    console.log(
      "RAW MARKETING CODE:",
      rawMarketingCode
    );

    console.log(
      "CLEAN MARKETING CODE:",
      marketingCode
    );

    if (marketingCode) {
      const normalizedMarketingCode =
        marketingCode
          .toLowerCase()
          .trim();

      console.log(
        "NORMALIZED MARKETING CODE:",
        normalizedMarketingCode
      );

      const marketerRows =
        await db
          .select({
            id:
              marketers.id,

            marketingCode:
              marketers.marketingCode,

            role:
              marketers.role,

            name:
              marketers.name,

            email:
              marketers.email,
          })
          .from(marketers)
          .where(
            sql`
              LOWER(
                TRIM(
                  ${marketers.marketingCode}
                )
              ) =
              ${normalizedMarketingCode}
            `
          )
          .limit(1);

      console.log(
        "MARKETER LOOKUP RESULT:",
        marketerRows
      );

      if (
        marketerRows.length ===
        0
      ) {
        return NextResponse.json(
          {
            error:
              "Invalid referral link. Please restart signup using a valid referral link.",

            referralDebug:
              process.env.NODE_ENV ===
              "development"
                ? {
                    received:
                      marketingCode,

                    normalized:
                      normalizedMarketingCode,

                    databaseMatch:
                      false,

                    message:
                      "Referral code was not found in the current database.",
                  }
                : undefined,
          },
          {
            status: 400,
          }
        );
      }

      marketingId =
        marketerRows[0].id;

      savedMarketingCode =
        marketerRows[0]
          .marketingCode;

      console.log(
        "VALID REFERRAL:",
        {
          marketingId,
          savedMarketingCode,

          name:
            marketerRows[0]
              .name,

          email:
            marketerRows[0]
              .email,

          role:
            marketerRows[0]
              .role,
        }
      );
    }

    /* =======================================================
       4. RESOLVE / CREATE USER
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

      if (!email) {
        return NextResponse.json(
          {
            error:
              "Email address is required.",
          },
          {
            status: 400,
          }
        );
      }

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
        existingUsers.length >
        0
      ) {
        targetUserId =
          existingUsers[0].id;
      } else {
        const signupPassword =
          typeof data.signupData
            .password ===
          "string"
            ? data.signupData
                .password
            : "";

        if (!signupPassword) {
          return NextResponse.json(
            {
              error:
                "Password is required.",
            },
            {
              status: 400,
            }
          );
        }

        const hashedPassword =
          await bcrypt.hash(
            signupPassword,
            10
          );

        const [newUser] =
          await db
            .insert(users)
            .values({
              name:
                data.signupData
                  .ownerName ||
                safeBusinessName ||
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
       VERIFY USER EXISTS
    ======================================================= */

    if (!targetUserId) {
      return NextResponse.json(
        {
          error:
            "Unable to resolve user account.",
        },
        {
          status: 400,
        }
      );
    }

    const [targetUser] =
      await db
        .select({
          id: users.id,
        })
        .from(users)
        .where(
          eq(
            users.id,
            targetUserId
          )
        )
        .limit(1);

    if (!targetUser) {
      return NextResponse.json(
        {
          error:
            "User account could not be found.",
        },
        {
          status: 404,
        }
      );
    }

    /* =======================================================
       5. UPLOAD BUSINESS LOGO
    ======================================================= */

    let logoUrl = null;

    if (data?.logoUrl) {
      logoUrl =
        await uploadBusinessLogoToR2(
          data.logoUrl,
          targetUserId
        );
    }

    /* =======================================================
       6. CREATE BUSINESS
    ======================================================= */

    const [newBusiness] =
      await db
        .insert(businesses)
        .values({
          userId:
            targetUserId,

          slug:
            finalSlug,

          marketingId:
            marketingId,

          marketingCode:
            savedMarketingCode,

          businessName:
            safeBusinessName,

          ownerName:
            nullIfEmpty(
              data?.ownerName
            ),

          categoryId,

          subcategoryIds,

          businessType:
            String(
              data?.businessType ||
                "Service Based"
            ).trim(),

          description:
            safeDescription,

          logoUrl,

          businessPhone:
            nullIfEmpty(
              String(
                data?.businessPhone ||
                  ""
              ).trim()
            ),

          emailAddress:
            nullIfEmpty(
              String(
                data?.emailAddress ||
                  ""
              ).trim()
            ),

          instagramUrl:
            nullIfEmpty(
              sanitizeUrl(
                data?.instagramUrl
              )
            ),

          facebookUrl:
            nullIfEmpty(
              sanitizeUrl(
                data?.facebookUrl
              )
            ),

          websiteUrl:
            nullIfEmpty(
              sanitizeUrl(
                data?.websiteUrl
              )
            ),

          shippingAddress:
            String(
              data?.shippingAddress ||
                "Not provided"
            ).trim(),

          city:
            nullIfEmpty(
              String(
                data?.city || ""
              ).trim()
            ),

          state:
            nullIfEmpty(
              String(
                data?.state || ""
              ).trim()
            ),

          shippingPincode:
            nullIfEmpty(
              String(
                data?.shippingPincode ||
                  ""
              ).trim()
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

          googlePlaceId:
            suppliedGooglePlaceId ||
            null,

          paymentStatus:
            "pending",
        })
        .returning();

    console.log(
      "BUSINESS CREATED:",
      newBusiness.id
    );

    /* =======================================================
       7. UPDATE USER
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
       8. PLACE ID LOOKUP

       This is optional.

       If frontend already supplied a
       verified Place ID, keep it.

       Otherwise try the lookup API.
    ======================================================= */

    let googlePlaceId =
      suppliedGooglePlaceId ||
      null;

    let resolvedGoogleMapsUrl =
      googleMapsUrl;

    if (!googlePlaceId) {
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

              cache: "no-store",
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
            String(
              placeData.googlePlaceId
            ).trim();

          resolvedGoogleMapsUrl =
            placeData.googleMapsUrl ||
            resolvedGoogleMapsUrl;

          console.log(
            "SUCCESS - PLACE ID FOUND:",
            googlePlaceId
          );
        }
      } catch (error) {
        /*
         * Place ID lookup failure must
         * NOT make onboarding fail.
         */
        console.error(
          "PLACE ID LOOKUP ERROR:",
          error
        );
      }
    }

    /* =======================================================
       9. UPDATE GOOGLE DATA
    ======================================================= */

    if (
      googlePlaceId ||
      resolvedGoogleMapsUrl
    ) {
      const finalReviewUrl =
        googleReviewUrl ||
        (
          googlePlaceId
            ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
                googlePlaceId
              )}`
            : ""
        );

      await db
        .update(businesses)
        .set({
          googlePlaceId:
            googlePlaceId,

          googleMapsUrl:
            nullIfEmpty(
              resolvedGoogleMapsUrl
            ),

          googleReviewUrl:
            nullIfEmpty(
              finalReviewUrl
            ),

          updatedAt:
            new Date(),
        })
        .where(
          eq(
            businesses.id,
            newBusiness.id
          )
        );
    }

    /* =======================================================
       10. GET FINAL BUSINESS
    ======================================================= */

    const [
      finalBusiness,
    ] = await db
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
       11. RESPONSE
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
          resolvedGoogleMapsUrl ||
          null,
      },

      referral: {
        applied:
          Boolean(
            marketingId
          ),

        marketingId:
          marketingId,

        marketingCode:
          savedMarketingCode,
      },
    });
  } catch (error) {
    console.error(
      "=================================================="
    );

    console.error(
      "ONBOARDING_ERROR:",
      error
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
      "CAUSE:",
      error?.cause
    );

    console.error(
      "=================================================="
    );

    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV ===
          "development"
            ? error?.message ||
              "Onboarding failed."
            : "Failed to set up business profile. Please try again.",
      },
      {
        status: 500,
      }
    );
  }
}