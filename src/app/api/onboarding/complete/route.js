
// export const dynamic = "force-dynamic";
// export const runtime = "nodejs";

// import { auth } from "@/auth";
// import { db } from "@/db";

// import {
//   businesses,
//   users,
//   marketers,
//   coupons,
// } from "@/db/schema";

// import {
//   eq,
//   sql,
// } from "drizzle-orm";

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
//     .replace(/--+/g, "-")
//     .replace(/^-+|-+$/g, "");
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

//   const trimmed = String(url).trim();

//   if (/^javascript:/i.test(trimmed)) {
//     return "";
//   }

//   if (!/^https?:\/\//i.test(trimmed)) {
//     return `https://${trimmed}`;
//   }

//   return trimmed;
// }

// function normalizeSubcategoryIds(value) {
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

// /* =========================================================
//    BUSINESS LOGO UPLOAD
// ========================================================= */

// async function uploadBusinessLogoToR2(
//   base64Logo,
//   userId
// ) {
//   if (!base64Logo) {
//     return null;
//   }

//   const match = String(base64Logo).match(
//     /^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i
//   );

//   if (!match) {
//     throw new Error(
//       "Invalid logo image format."
//     );
//   }

//   const imageType =
//     match[1].toLowerCase();

//   const buffer = Buffer.from(
//     match[2],
//     "base64"
//   );

//   if (!buffer.length) {
//     throw new Error(
//       "Logo image is empty."
//     );
//   }

//   const MAX_LOGO_SIZE =
//     50 * 1024;

//   if (
//     buffer.length >
//     MAX_LOGO_SIZE
//   ) {
//     throw new Error(
//       "Logo image must be 50 KB or smaller."
//     );
//   }

//   /*
//    * Keep the actual uploaded image format.
//    */
//   const extension =
//     imageType === "jpeg" ||
//     imageType === "jpg"
//       ? "jpg"
//       : imageType;

//   const contentType =
//     extension === "jpg"
//       ? "image/jpeg"
//       : `image/${extension}`;

//   const r2Key =
//     `businessLogo/logo-${userId}-${Date.now()}.${extension}`;

//   await uploadToR2({
//     key: r2Key,
//     body: buffer,
//     contentType,
//     cacheControl:
//       "public, max-age=31536000, immutable",
//   });

//   const publicBase =
//     process.env.R2_PUBLIC_URL;

//   if (!publicBase) {
//     throw new Error(
//       "R2_PUBLIC_URL is not configured."
//     );
//   }

//   return `${publicBase.replace(
//     /\/+$/,
//     ""
//   )}/${r2Key}`;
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
//        2. NORMALIZE BASIC BUSINESS DATA
//     ======================================================= */

//     const safeBusinessName =
//       String(
//         data?.businessName || ""
//       )
//         .replace(/[<>]/g, "")
//         .trim();

//     const safeDescription =
//       data?.description
//         ? String(
//             data.description
//           )
//             .replace(
//               /[<>]/g,
//               ""
//             )
//             .trim()
//         : null;

//     if (!safeBusinessName) {
//       return NextResponse.json(
//         {
//           error:
//             "Business name is required.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     /* =======================================================
//        CATEGORY
//     ======================================================= */

//     const categoryId =
//       data?.categoryId !==
//         undefined &&
//       data?.categoryId !==
//         null &&
//       data?.categoryId !== ""
//         ? Number(
//             data.categoryId
//           )
//         : null;

//     if (
//       categoryId !== null &&
//       !Number.isInteger(
//         categoryId
//       )
//     ) {
//       return NextResponse.json(
//         {
//           error:
//             "Invalid business category.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     const subcategoryIds =
//       normalizeSubcategoryIds(
//         data?.subcategoryIds
//       );

//     /* =======================================================
//        GOOGLE DATA
//     ======================================================= */

//     const googleMapsUrl =
//       sanitizeUrl(
//         data?.googleMapsUrl
//       );

//     const googleReviewUrl =
//       sanitizeUrl(
//         data?.googleMapsUrl ||
//           data?.googleReviewUrl
//       );

//     const suppliedGooglePlaceId =
//       String(
//         data?.googlePlaceId ||
//           ""
//       ).trim();

//     const isVerified =
//       Boolean(
//         data?.hasGoogle &&
//         googleMapsUrl.length > 10
//       );

//     /* =======================================================
//        BUSINESS SLUG
//     ======================================================= */

//     const baseSlug =
//       createSlug(
//         safeBusinessName ||
//           "business"
//       );

//     const randomString =
//       Math.random()
//         .toString(36)
//         .substring(2, 8);

//     const finalSlug =
//       `${baseSlug}-${randomString}`;

//     /* =======================================================
//        3. REFERRAL / MARKETING CODE
       
//        Referral is OPTIONAL.

//        With referral:
//          marketingCode -> validate marketer

//        Without referral:
//          marketingId = null
//          marketingCode = null
//     ======================================================= */

//     const rawMarketingCode =
//       data?.signupData
//         ?.marketingCode;

//     const marketingCode =
//       typeof rawMarketingCode ===
//       "string"
//         ? rawMarketingCode.trim()
//         : "";

//     let marketingId = null;
// let savedMarketingCode = null;

// let couponId = null;
// let savedCouponCode = null;

// let couponMarketingId = null;
// let couponMarketingCode = null;

//     console.log(
//       "========== REFERRAL DEBUG =========="
//     );

//     console.log(
//       "RAW MARKETING CODE:",
//       rawMarketingCode
//     );

//     console.log(
//       "CLEAN MARKETING CODE:",
//       marketingCode
//     );

//     if (marketingCode) {
//       const normalizedMarketingCode =
//         marketingCode
//           .toLowerCase()
//           .trim();

//       console.log(
//         "NORMALIZED MARKETING CODE:",
//         normalizedMarketingCode
//       );

//       const marketerRows =
//         await db
//           .select({
//             id:
//               marketers.id,

//             marketingCode:
//               marketers.marketingCode,

//             role:
//               marketers.role,

//             name:
//               marketers.name,

//             email:
//               marketers.email,
//           })
//           .from(marketers)
//           .where(
//             sql`
//               LOWER(
//                 TRIM(
//                   ${marketers.marketingCode}
//                 )
//               ) =
//               ${normalizedMarketingCode}
//             `
//           )
//           .limit(1);

//       console.log(
//         "MARKETER LOOKUP RESULT:",
//         marketerRows
//       );

//       if (
//         marketerRows.length ===
//         0
//       ) {
//         return NextResponse.json(
//           {
//             error:
//               "Invalid referral link. Please restart signup using a valid referral link.",

//             referralDebug:
//               process.env.NODE_ENV ===
//               "development"
//                 ? {
//                     received:
//                       marketingCode,

//                     normalized:
//                       normalizedMarketingCode,

//                     databaseMatch:
//                       false,

//                     message:
//                       "Referral code was not found in the current database.",
//                   }
//                 : undefined,
//           },
//           {
//             status: 400,
//           }
//         );
//       }

//       marketingId =
//         marketerRows[0].id;

//       savedMarketingCode =
//         marketerRows[0]
//           .marketingCode;

//       console.log(
//         "VALID REFERRAL:",
//         {
//           marketingId,
//           savedMarketingCode,

//           name:
//             marketerRows[0]
//               .name,

//           email:
//             marketerRows[0]
//               .email,

//           role:
//             marketerRows[0]
//               .role,
//         }
//       );
//     }

//     /* =======================================================
//    3B. COUPON CODE
// ======================================================= */

// const rawCouponCode =
//   data?.signupData?.couponCode ??
//   data?.couponCode ??
//   "";

// const couponCode =
//   typeof rawCouponCode === "string"
//     ? rawCouponCode.trim().toUpperCase()
//     : "";

// console.log(
//   "========== COUPON DEBUG =========="
// );

// console.log(
//   "RAW COUPON CODE:",
//   rawCouponCode
// );

// console.log(
//   "NORMALIZED COUPON CODE:",
//   couponCode
// );

// if (couponCode) {
//   const couponRows = await db
//     .select({
//       id: coupons.id,
//       code: coupons.code,
//       marketingId: coupons.marketingId,
//       marketingCode:
//         coupons.marketingCode,
//       status: coupons.status,
//       usedCount: coupons.usedCount,
//       usageLimit: coupons.usageLimit,
//       validFrom: coupons.validFrom,
//       validUntil: coupons.validUntil,
//     })
//     .from(coupons)
//     .where(eq(coupons.code, couponCode))
//     .limit(1);

//   console.log(
//     "COUPON LOOKUP RESULT:",
//     couponRows
//   );

//   if (couponRows.length === 0) {
//     return NextResponse.json(
//       {
//         error: "Invalid coupon code.",
//       },
//       {
//         status: 400,
//       }
//     );
//   }

//   const coupon =
//     couponRows[0];

//   const now = new Date();

//   if (coupon.status !== "active") {
//     return NextResponse.json(
//       {
//         error:
//           "This coupon is currently inactive.",
//       },
//       {
//         status: 400,
//       }
//     );
//   }

//   if (
//     coupon.validFrom &&
//     now < new Date(coupon.validFrom)
//   ) {
//     return NextResponse.json(
//       {
//         error:
//           "This coupon is not active yet.",
//       },
//       {
//         status: 400,
//       }
//     );
//   }

//   if (
//     coupon.validUntil &&
//     now > new Date(coupon.validUntil)
//   ) {
//     return NextResponse.json(
//       {
//         error: "This coupon has expired.",
//       },
//       {
//         status: 400,
//       }
//     );
//   }

//   if (
//     coupon.usageLimit !== null &&
//     coupon.usedCount >=
//       coupon.usageLimit
//   ) {
//     return NextResponse.json(
//       {
//         error:
//           "This coupon has reached its usage limit.",
//       },
//       {
//         status: 400,
//       }
//     );
//   }

//   /*
//    * Verify the marketer who owns the coupon still exists.
//    */
//   const [couponMarketer] = await db
//     .select({
//       id: marketers.id,
//       marketingCode:
//         marketers.marketingCode,
//       role: marketers.role,
//       name: marketers.name,
//     })
//     .from(marketers)
//     .where(
//       eq(
//         marketers.id,
//         coupon.marketingId
//       )
//     )
//     .limit(1);

//   if (!couponMarketer) {
//     return NextResponse.json(
//       {
//         error:
//           "The marketer associated with this coupon could not be found.",
//       },
//       {
//         status: 400,
//       }
//     );
//   }

//   couponId = coupon.id;
//   savedCouponCode =
//     coupon.code;

//   couponMarketingId =
//     couponMarketer.id;

//   couponMarketingCode =
//     couponMarketer.marketingCode ||
//     coupon.marketingCode ||
//     null;

//   console.log(
//     "VALID COUPON:",
//     {
//       couponId,
//       savedCouponCode,
//       couponMarketingId,
//       couponMarketingCode,
//     }
//   );
// }

//     /* =======================================================
//        4. RESOLVE / CREATE USER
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

//       if (!email) {
//         return NextResponse.json(
//           {
//             error:
//               "Email address is required.",
//           },
//           {
//             status: 400,
//           }
//         );
//       }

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
//         existingUsers.length >
//         0
//       ) {
//         targetUserId =
//           existingUsers[0].id;
//       } else {
//         const signupPassword =
//           typeof data.signupData
//             .password ===
//           "string"
//             ? data.signupData
//                 .password
//             : "";

//         if (!signupPassword) {
//           return NextResponse.json(
//             {
//               error:
//                 "Password is required.",
//             },
//             {
//               status: 400,
//             }
//           );
//         }

//         const hashedPassword =
//           await bcrypt.hash(
//             signupPassword,
//             10
//           );

//         const [newUser] =
//           await db
//             .insert(users)
//             .values({
//               name:
//                 data.signupData
//                   .ownerName ||
//                 safeBusinessName ||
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
//        VERIFY USER EXISTS
//     ======================================================= */

//     if (!targetUserId) {
//       return NextResponse.json(
//         {
//           error:
//             "Unable to resolve user account.",
//         },
//         {
//           status: 400,
//         }
//       );
//     }

//     const [targetUser] =
//       await db
//         .select({
//           id: users.id,
//         })
//         .from(users)
//         .where(
//           eq(
//             users.id,
//             targetUserId
//           )
//         )
//         .limit(1);

//     if (!targetUser) {
//       return NextResponse.json(
//         {
//           error:
//             "User account could not be found.",
//         },
//         {
//           status: 404,
//         }
//       );
//     }

//     /* =======================================================
//        5. UPLOAD BUSINESS LOGO
//     ======================================================= */

//     let logoUrl = null;

//     if (data?.logoUrl) {
//       logoUrl =
//         await uploadBusinessLogoToR2(
//           data.logoUrl,
//           targetUserId
//         );
//     }

//     /* =======================================================
//        6. CREATE BUSINESS
//     ======================================================= */

//     const [newBusiness] =
//       await db
//         .insert(businesses)
//         .values({
//           userId:
//             targetUserId,

//           slug:
//             finalSlug,
// marketingId:
//   marketingId,

// marketingCode:
//   savedMarketingCode,

// couponId:
//   couponId,

// couponCode:
//   savedCouponCode,

//           businessName:
//             safeBusinessName,

//           ownerName:
//             nullIfEmpty(
//               data?.ownerName
//             ),

//           categoryId,

//           subcategoryIds,

//           businessType:
//             String(
//               data?.businessType ||
//                 "Service Based"
//             ).trim(),

//           description:
//             safeDescription,

//           logoUrl,

//           businessPhone:
//             nullIfEmpty(
//               String(
//                 data?.businessPhone ||
//                   ""
//               ).trim()
//             ),

//           emailAddress:
//             nullIfEmpty(
//               String(
//                 data?.emailAddress ||
//                   ""
//               ).trim()
//             ),

//           instagramUrl:
//             nullIfEmpty(
//               sanitizeUrl(
//                 data?.instagramUrl
//               )
//             ),

//           facebookUrl:
//             nullIfEmpty(
//               sanitizeUrl(
//                 data?.facebookUrl
//               )
//             ),

//           websiteUrl:
//             nullIfEmpty(
//               sanitizeUrl(
//                 data?.websiteUrl
//               )
//             ),

//           shippingAddress:
//             String(
//               data?.shippingAddress ||
//                 "Not provided"
//             ).trim(),

//           city:
//             nullIfEmpty(
//               String(
//                 data?.city || ""
//               ).trim()
//             ),

//           state:
//             nullIfEmpty(
//               String(
//                 data?.state || ""
//               ).trim()
//             ),

//           shippingPincode:
//             nullIfEmpty(
//               String(
//                 data?.shippingPincode ||
//                   ""
//               ).trim()
//             ),

//           googleMapsUrl:
//             nullIfEmpty(
//               googleMapsUrl
//             ),

//           googleReviewUrl:
//             nullIfEmpty(
//               googleReviewUrl
//             ),

//           isOnboarded:
//             true,

//           shippingStatus:
//             "in-production",

//           isVerified,

//           googlePlaceId:
//             suppliedGooglePlaceId ||
//             null,

//           paymentStatus:
//             "pending",
//         })
//         .returning();

//     console.log(
//       "BUSINESS CREATED:",
//       newBusiness.id
//     );

//     /* =======================================================
//        7. UPDATE USER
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
//        8. PLACE ID LOOKUP

//        This is optional.

//        If frontend already supplied a
//        verified Place ID, keep it.

//        Otherwise try the lookup API.
//     ======================================================= */

//     let googlePlaceId =
//       suppliedGooglePlaceId ||
//       null;

//     let resolvedGoogleMapsUrl =
//       googleMapsUrl;

//     if (!googlePlaceId) {
//       try {
//         const requestUrl =
//           new URL(req.url);

//         const placeIdUrl =
//           `${requestUrl.origin}/api/google/place-id`;

//         console.log(
//           "Calling Place ID API:",
//           placeIdUrl
//         );

//         const placeResponse =
//           await fetch(
//             placeIdUrl,
//             {
//               method: "POST",

//               headers: {
//                 "Content-Type":
//                   "application/json",
//               },

//               body: JSON.stringify({
//                 businessName:
//                   safeBusinessName,

//                 address:
//                   data?.shippingAddress ||
//                   "",

//                 city:
//                   data?.city || "",

//                 state:
//                   data?.state || "",

//                 pincode:
//                   data?.shippingPincode ||
//                   "",
//               }),

//               cache: "no-store",
//             }
//           );

//         const placeRaw =
//           await placeResponse.text();

//         let placeData = {};

//         try {
//           placeData =
//             JSON.parse(
//               placeRaw
//             );
//         } catch {
//           placeData = {};
//         }

//         console.log(
//           "Place ID API:",
//           {
//             status:
//               placeResponse.status,

//             response:
//               placeData,
//           }
//         );

//         if (
//           placeResponse.ok &&
//           placeData?.success &&
//           placeData?.googlePlaceId
//         ) {
//           googlePlaceId =
//             String(
//               placeData.googlePlaceId
//             ).trim();

//           resolvedGoogleMapsUrl =
//             placeData.googleMapsUrl ||
//             resolvedGoogleMapsUrl;

//           console.log(
//             "SUCCESS - PLACE ID FOUND:",
//             googlePlaceId
//           );
//         }
//       } catch (error) {
//         /*
//          * Place ID lookup failure must
//          * NOT make onboarding fail.
//          */
//         console.error(
//           "PLACE ID LOOKUP ERROR:",
//           error
//         );
//       }
//     }

//     /* =======================================================
//        9. UPDATE GOOGLE DATA
//     ======================================================= */

//     if (
//       googlePlaceId ||
//       resolvedGoogleMapsUrl
//     ) {
//       const finalReviewUrl =
//         googleReviewUrl ||
//         (
//           googlePlaceId
//             ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
//                 googlePlaceId
//               )}`
//             : ""
//         );

//       await db
//         .update(businesses)
//         .set({
//           googlePlaceId:
//             googlePlaceId,

//           googleMapsUrl:
//             nullIfEmpty(
//               resolvedGoogleMapsUrl
//             ),

//           googleReviewUrl:
//             nullIfEmpty(
//               finalReviewUrl
//             ),

//           updatedAt:
//             new Date(),
//         })
//         .where(
//           eq(
//             businesses.id,
//             newBusiness.id
//           )
//         );
//     }

//     /* =======================================================
//        10. GET FINAL BUSINESS
//     ======================================================= */

//     const [
//       finalBusiness,
//     ] = await db
//       .select()
//       .from(businesses)
//       .where(
//         eq(
//           businesses.id,
//           newBusiness.id
//         )
//       )
//       .limit(1);

//     /* =======================================================
//        11. RESPONSE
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
//           resolvedGoogleMapsUrl ||
//           null,
//       },


//       referral: {
//   applied: Boolean(marketingId),
//   marketingId,
//   marketingCode: savedMarketingCode,
// },

// coupon: {
//   applied: Boolean(couponId),
//   couponId,
//   couponCode: savedCouponCode,
//   marketingId: couponMarketingId,
//   marketingCode: couponMarketingCode,
// },
//     });
//   } catch (error) {
//     console.error(
//       "=================================================="
//     );

//     console.error(
//       "ONBOARDING_ERROR:",
//       error
//     );

//     console.error(
//       "MESSAGE:",
//       error?.message
//     );

//     console.error(
//       "STACK:",
//       error?.stack
//     );

//     console.error(
//       "CAUSE:",
//       error?.cause
//     );

//     console.error(
//       "=================================================="
//     );

//     return NextResponse.json(
//       {
//         error:
//           process.env.NODE_ENV ===
//           "development"
//             ? error?.message ||
//               "Onboarding failed."
//             : "Failed to set up business profile. Please try again.",
//       },
//       {
//         status: 500,
//       }
//     );
//   }
// }

// This is new code added by the aditya salokhe for checking email availability. It is a separate route that checks if an email is already taken in the database. \


export const dynamic = "force-dynamic";
export const runtime = "nodejs";

import { auth } from "@/auth";
import { db } from "@/db";

import {
  businesses,
  users,
  marketers,
  coupons,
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
- Keep the actual uploaded image format.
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

let couponId = null;
let savedCouponCode = null;

let couponMarketingId = null;
let couponMarketingCode = null;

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
   3B. COUPON CODE
======================================================= */

const rawCouponCode =
  data?.signupData?.couponCode ??
  data?.couponCode ??
  "";

const couponCode =
  typeof rawCouponCode === "string"
    ? rawCouponCode.trim().toUpperCase()
    : "";

console.log(
  "========== COUPON DEBUG =========="
);

console.log(
  "RAW COUPON CODE:",
  rawCouponCode
);

console.log(
  "NORMALIZED COUPON CODE:",
  couponCode
);

if (couponCode) {
  const couponRows = await db
    .select({
      id: coupons.id,
      code: coupons.code,
      marketingId: coupons.marketingId,
      marketingCode:
        coupons.marketingCode,
      status: coupons.status,
      usedCount: coupons.usedCount,
      usageLimit: coupons.usageLimit,
      validFrom: coupons.validFrom,
      validUntil: coupons.validUntil,
    })
    .from(coupons)
    .where(eq(coupons.code, couponCode))
    .limit(1);

  console.log(
    "COUPON LOOKUP RESULT:",
    couponRows
  );

  if (couponRows.length === 0) {
    return NextResponse.json(
      {
        error: "Invalid coupon code.",
      },
      {
        status: 400,
      }
    );
  }

  const coupon =
    couponRows[0];

  const now = new Date();

  if (coupon.status !== "active") {
    return NextResponse.json(
      {
        error:
          "This coupon is currently inactive.",
      },
      {
        status: 400,
      }
    );
  }

  if (
    coupon.validFrom &&
    now < new Date(coupon.validFrom)
  ) {
    return NextResponse.json(
      {
        error:
          "This coupon is not active yet.",
      },
      {
        status: 400,
      }
    );
  }

  if (
    coupon.validUntil &&
    now > new Date(coupon.validUntil)
  ) {
    return NextResponse.json(
      {
        error: "This coupon has expired.",
      },
      {
        status: 400,
      }
    );
  }

  if (
    coupon.usageLimit !== null &&
    coupon.usedCount >=
      coupon.usageLimit
  ) {
    return NextResponse.json(
      {
        error:
          "This coupon has reached its usage limit.",
      },
      {
        status: 400,
      }
    );
  }

  /*
- Verify the marketer who owns the coupon still exists.
   */
  const [couponMarketer] = await db
    .select({
      id: marketers.id,
      marketingCode:
        marketers.marketingCode,
      role: marketers.role,
      name: marketers.name,
    })
    .from(marketers)
    .where(
      eq(
        marketers.id,
        coupon.marketingId
      )
    )
    .limit(1);

  if (!couponMarketer) {
    return NextResponse.json(
      {
        error:
          "The marketer associated with this coupon could not be found.",
      },
      {
        status: 400,
      }
    );
  }

  couponId = coupon.id;
  savedCouponCode =
    coupon.code;

  couponMarketingId =
    couponMarketer.id;

  couponMarketingCode =
    couponMarketer.marketingCode ||
    coupon.marketingCode ||
    null;

  console.log(
    "VALID COUPON:",
    {
      couponId,
      savedCouponCode,
      couponMarketingId,
      couponMarketingCode,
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

      //added by aditya salokhe for the Email availability check
      if (
        existingUsers.length >
        0
      ) {
        return NextResponse.json(
          {
            error:
              "This email is already registered.",
          },
          {
            status: 409,
          }
        );
      } else {
      //added by aditya salokhe for the Email availability check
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

        //added by aditya salokhe for the Email availability check
        let newUser;

        try {
          [newUser] =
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
        } catch (insertError) {
          const pgCode =
            insertError?.code ||
            insertError?.cause?.code;

          if (pgCode === "23505") {
            return NextResponse.json(
              {
                error:
                  "This email is already registered.",
              },
              {
                status: 409,
              }
            );
          }

          throw insertError;
        }
        //added by aditya salokhe for the Email availability check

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

couponId:
  couponId,

couponCode:
  savedCouponCode,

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
- Place ID lookup failure must
- NOT make onboarding fail.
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
  applied: Boolean(marketingId),
  marketingId,
  marketingCode: savedMarketingCode,
},

coupon: {
  applied: Boolean(couponId),
  couponId,
  couponCode: savedCouponCode,
  marketingId: couponMarketingId,
  marketingCode: couponMarketingCode,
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