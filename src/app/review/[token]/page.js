

// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { notFound } from "next/navigation";
// import ReviewGatewayClient from "./ReviewGatewayClient";
// import { parseBusinessKeywords } from "@/lib/business-keywords";

// export default async function PublicReviewPage({ params, searchParams }) {
//   const resolvedParams = await params;
//   const locationId = resolvedParams?.locationId;

//   if (!locationId) {
//     notFound();
//   }

//   // QR placement tracking: /review/:id?src=table-4
//   const sp = await searchParams;
//   const sourceTag = sp?.src ? String(sp.src) : null;

//   // Fetch location and business data
//   const [locationRecord] = await db
//     .select({
//       locationName: locations.name,
//       googleReviewLink: locations.googleReviewLink,
//       businessName: businesses.businessName,
//       fallbackReviewUrl: businesses.googleReviewUrl,
//       businessId: businesses.id,
//       businessAutoKeywords: businesses.autoKeywords,
//       businessCategory: businesses.category,
//       brandColor: businesses.brandColor,
//       aiLanguage: businesses.aiLanguage,
//       usePersonalization: businesses.usePersonalization,
//     })
//     .from(locations)
//     .leftJoin(businesses, eq(locations.businessId, businesses.id))
//     .where(eq(locations.id, locationId))
//     .limit(1);

//   if (!locationRecord) {
//     notFound();
//   }

//   const shopName = locationRecord.locationName || locationRecord.businessName || "Our Business";
//   const reviewUrl = locationRecord.googleReviewLink || locationRecord.fallbackReviewUrl || "";

//   return (
//     <ReviewGatewayClient
//       shopName={shopName}
//       googleMapsUrl={reviewUrl}
//       locationId={locationId}
//       businessId={locationRecord.businessId}
//       sourceTag={sourceTag}
//       autoKeywords={parseBusinessKeywords(locationRecord.businessAutoKeywords)}
//       category={locationRecord.businessCategory || "local business"}
//       brandColor={locationRecord.brandColor || "#3956BC"}
//       aiLanguage={locationRecord.aiLanguage || "English"}
//       usePersonalization={locationRecord.usePersonalization !== false}
//     />
//   );
// }


// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, businesses, categories, subcategories } from "@/db/schema";
// import { eq, inArray } from "drizzle-orm";
// import { notFound } from "next/navigation";
// import ReviewGatewayClient from "./ReviewGatewayClient";
// import { parseBusinessKeywords } from "@/lib/business-keywords";

// export default async function PublicReviewPage({ params, searchParams }) {
//   const resolvedParams = await params;
//   const locationId = resolvedParams?.locationId;

//   if (!locationId) {
//     notFound();
//   }

//   // QR placement tracking: /review/:id?src=table-4
//   const sp = await searchParams;
//   const sourceTag = sp?.src ? String(sp.src) : null;

//   // 1. Fetch Location and Business data (Strictly matching your provided schema)
//   const [record] = await db
//     .select({
//       locationName: locations.name,
//       googleReviewLink: locations.googleReviewLink,
      
//       businessName: businesses.businessName,
//       fallbackReviewUrl: businesses.googleReviewUrl,
//       businessId: businesses.id,
//       autoKeywords: businesses.autoKeywords,
//       categoryId: businesses.categoryId,
//       subcategoryIds: businesses.subcategoryIds,
//       brandColor: businesses.brandColor,
//     })
//     .from(locations)
//     .leftJoin(businesses, eq(locations.businessId, businesses.id))
//     .where(eq(locations.id, locationId))
//     .limit(1);

//   if (!record || !record.businessId) {
//     notFound();
//   }

//   // 2. Fetch the actual category string safely
//   let categoryName = "Local Business";

//   if (record.subcategoryIds && record.subcategoryIds.length > 0) {
//     const subResult = await db
//       .select({ name: subcategories.name })
//       .from(subcategories)
//       .where(inArray(subcategories.id, record.subcategoryIds))
//       .limit(1);
    
//     if (subResult.length > 0) {
//       categoryName = subResult[0].name;
//     }
//   } else if (record.categoryId) {
//     const catResult = await db
//       .select({ name: categories.name })
//       .from(categories)
//       .where(eq(categories.id, record.categoryId))
//       .limit(1);
      
//     if (catResult.length > 0) {
//       categoryName = catResult[0].name;
//     }
//   }

//   // Safely extract the final variables
//   const shopName = record.locationName || record.businessName || "Our Business";
//   const reviewUrl = record.googleReviewLink || record.fallbackReviewUrl || "";

//   return (
//     <ReviewGatewayClient
//       shopName={shopName}
//       googleMapsUrl={reviewUrl}
//       locationId={locationId}
//       businessId={record.businessId}
//       sourceTag={sourceTag}
//       autoKeywords={parseBusinessKeywords(record.autoKeywords)}
//       category={categoryName}
//       brandColor={record.brandColor || "#3956BC"}
      
//       // Since aiLanguage and usePersonalization were removed from the DB, 
//       // we provide safe default fallbacks for the Client Component here.
//       aiLanguage="English"
//       usePersonalization={true}
//     />
//   );
// }


// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { businesses, categories, subcategories } from "@/db/schema";
// import { eq, inArray } from "drizzle-orm";
// import { notFound } from "next/navigation";
// import ReviewGatewayClient from "./ReviewGatewayClient";
// import { parseBusinessKeywords } from "@/lib/business-keywords";

// export default async function PublicReviewPage({ params, searchParams }) {
//   const resolvedParams = await params;
  
//   // Even though the folder is named [locationId], we are now passing the Business ID here!
//   const urlParam = resolvedParams?.locationId || resolvedParams?.businessId;
//   const businessId = Number(urlParam);

//   // If the ID is not a valid number (like the old UUID), throw 404
//   if (!businessId || isNaN(businessId)) {
//     notFound();
//   }

//   const sp = await searchParams;
//   const sourceTag = sp?.src ? String(sp.src) : null;

//   // 1. Fetch ONLY from the businesses table!
//   const [bizData] = await db
//     .select({
//       id: businesses.id,
//       businessName: businesses.businessName,
//       googleReviewUrl: businesses.googleReviewUrl,
//       autoKeywords: businesses.autoKeywords,
//       categoryId: businesses.categoryId,
//       subcategoryIds: businesses.subcategoryIds,
//       brandColor: businesses.brandColor,
//     })
//     .from(businesses)
//     .where(eq(businesses.id, businessId))
//     .limit(1);

//   if (!bizData) {
//     notFound();
//   }

//   // 2. Fetch the actual category string safely
//   let categoryName = "Local Business";

//   if (bizData.subcategoryIds && bizData.subcategoryIds.length > 0) {
//     const subResult = await db
//       .select({ name: subcategories.name })
//       .from(subcategories)
//       .where(inArray(subcategories.id, bizData.subcategoryIds))
//       .limit(1);
    
//     if (subResult.length > 0) {
//       categoryName = subResult[0].name;
//     }
//   } else if (bizData.categoryId) {
//     const catResult = await db
//       .select({ name: categories.name })
//       .from(categories)
//       .where(eq(categories.id, bizData.categoryId))
//       .limit(1);
      
//     if (catResult.length > 0) {
//       categoryName = catResult[0].name;
//     }
//   }

//   return (
//     <ReviewGatewayClient
//       shopName={bizData.businessName || "Our Business"}
//       googleMapsUrl={bizData.googleReviewUrl || ""}
//       locationId={String(businessId)} // Fallback for the client component
//       businessId={bizData.id}
//       sourceTag={sourceTag}
//       autoKeywords={parseBusinessKeywords(bizData.autoKeywords)}
//       category={categoryName}
//       brandColor={bizData.brandColor || "#3956BC"}
//       aiLanguage="English"
//       usePersonalization={true}
//     />
//   );
// }

export const dynamic = "force-dynamic";

import crypto from "crypto";
import { db } from "@/db";
import {
  businesses,
  categories,
  subcategories,
} from "@/db/schema";
import { eq, inArray } from "drizzle-orm";
import { notFound } from "next/navigation";

import ReviewGatewayClient from "./ReviewGatewayClient";
import { parseBusinessKeywords } from "@/lib/business-keywords";

/* =========================================================
   TOKEN SECRET
========================================================= */

function getTokenSecret() {
  const secret =
    process.env.AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET;

  if (!secret) {
    throw new Error(
      "AUTH_SECRET or NEXTAUTH_SECRET is required."
    );
  }

  return secret;
}

/* =========================================================
   VERIFY SIGNED TOKEN
========================================================= */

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

    const decodedBusinessId =
      Buffer.from(
        encodedBusinessId,
        "base64url"
      ).toString("utf8");

    const businessId = Number(
      decodedBusinessId
    );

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

/* =========================================================
   PAGE
========================================================= */

export default async function PublicReviewPage({
  params,
  searchParams,
}) {
  const resolvedParams =
    await params;

  const token =
    resolvedParams?.token;

  /* =======================================================
     VERIFY TOKEN
  ======================================================= */

  const businessId =
    getBusinessIdFromToken(
      token
    );

  if (!businessId) {
    notFound();
  }

  /* =======================================================
     SOURCE TAG
  ======================================================= */

  const resolvedSearchParams =
    await searchParams;

  const sourceTag =
    resolvedSearchParams?.src
      ? String(
          resolvedSearchParams.src
        )
      : null;

  /* =======================================================
     GET BUSINESS
  ======================================================= */

  // const [bizData] =
  //   await db
  //     .select({
  //       id: businesses.id,

  //       businessName:
  //         businesses.businessName,

  //       googlePlaceId: businesses.googlePlaceId,
  //       googleReviewUrl:
  //         businesses.googleReviewUrl,

  //       autoKeywords:
  //         businesses.autoKeywords,

  //       categoryId:
  //         businesses.categoryId,

  //       subcategoryIds:
  //         businesses.subcategoryIds,

  //       brandColor:
  //         businesses.brandColor,
  //     })
  //     .from(businesses)
  //     .where(
  //       eq(
  //         businesses.id,
  //         businessId
  //       )
  //     )
  //     .limit(1);

  // if (!bizData) {
  //   notFound();
  // }

  const [bizData] =
  await db
    .select({
      id: businesses.id,

      businessName:
        businesses.businessName,

      logoUrl:
        businesses.logoUrl,

      googlePlaceId:
        businesses.googlePlaceId,

      googleReviewUrl:
        businesses.googleReviewUrl,

      autoKeywords:
        businesses.autoKeywords,

      categoryId:
        businesses.categoryId,

      subcategoryIds:
        businesses.subcategoryIds,

      brandColor:
        businesses.brandColor,
    })
    .from(businesses)
    .where(
      eq(
        businesses.id,
        businessId
      )
    )
    .limit(1);

  /* =======================================================
     GET CATEGORY / SUBCATEGORY
  ======================================================= */

  let categoryName =
    "Local Business";

    

  const subcategoryIds =
    Array.isArray(
      bizData.subcategoryIds
    )
      ? bizData.subcategoryIds
      : [];

  if (
    subcategoryIds.length > 0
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
            subcategoryIds
          )
        )
        .limit(1);

    if (
      subResult.length > 0
    ) {
      categoryName =
        subResult[0].name;
    }
  } else if (
    bizData.categoryId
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
            bizData.categoryId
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

  const businessLogo =
  bizData.logoUrl || "";
  /* =======================================================
     REVIEW CLIENT
  ======================================================= */

  const finalGoogleReviewUrl =
  bizData.googlePlaceId
    ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(
        bizData.googlePlaceId
      )}`
    : bizData.googleReviewUrl || "";

  return (
  <ReviewGatewayClient
    shopName={
      bizData.businessName ||
      "Our Business"
    }

    businessLogoUrl={
      businessLogo
    }

    googleReviewUrl={
      finalGoogleReviewUrl
    }

    token={token}

    sourceTag={
      sourceTag
    }

    autoKeywords={parseBusinessKeywords(
      bizData.autoKeywords
    )}

    category={
      categoryName
    }

    brandColor={
      bizData.brandColor ||
      "#3956BC"
    }

    aiLanguage="English"

    usePersonalization={
      true
    }
  />
);}