// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { notFound } from "next/navigation";
// import ReviewGatewayClient from "./ReviewGatewayClient";

// export default async function PublicReviewPage({ params }) {
//   const resolvedParams = await params;
//   const locationId = resolvedParams?.locationId;

//   if (!locationId) {
//     notFound();
//   }

//   // Fetch location and business data
//   const [locationRecord] = await db
//     .select({
//       locationName: locations.name,
//       googleReviewLink: locations.googleReviewLink,
//       businessName: businesses.businessName,
//       fallbackReviewUrl: businesses.googleReviewUrl,
//       businessId: businesses.id, // NEW: We need this to save the review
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
//       businessId={locationRecord.businessId} // NEW: Passed as prop
//     />
//   );
// }

// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { notFound } from "next/navigation";
// import ReviewGatewayClient from "./ReviewGatewayClient";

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
//       businessId: businesses.id, // We need this to save the review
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
//     />
//   );
// }


// export const dynamic = "force-dynamic";

// import { db } from "@/db";
// import { locations, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { notFound } from "next/navigation";
// import ReviewGatewayClient from "./ReviewGatewayClient";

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
//       businessId: businesses.id, // We need this to save the review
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
//     />
//   );
// }


export const dynamic = "force-dynamic";

import { db } from "@/db";
import { locations, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import ReviewGatewayClient from "./ReviewGatewayClient";
import { parseBusinessKeywords } from "@/lib/business-keywords";

export default async function PublicReviewPage({ params, searchParams }) {
  const resolvedParams = await params;
  const locationId = resolvedParams?.locationId;

  if (!locationId) {
    notFound();
  }

  // QR placement tracking: /review/:id?src=table-4
  const sp = await searchParams;
  const sourceTag = sp?.src ? String(sp.src) : null;

  // Fetch location and business data
  const [locationRecord] = await db
    .select({
      locationName: locations.name,
      googleReviewLink: locations.googleReviewLink,
      businessName: businesses.businessName,
      fallbackReviewUrl: businesses.googleReviewUrl,
      businessId: businesses.id,
      businessAutoKeywords: businesses.autoKeywords,
      businessCategory: businesses.category,
      brandColor: businesses.brandColor,
      aiLanguage: businesses.aiLanguage,
      usePersonalization: businesses.usePersonalization,
    })
    .from(locations)
    .leftJoin(businesses, eq(locations.businessId, businesses.id))
    .where(eq(locations.id, locationId))
    .limit(1);

  if (!locationRecord) {
    notFound();
  }

  const shopName = locationRecord.locationName || locationRecord.businessName || "Our Business";
  const reviewUrl = locationRecord.googleReviewLink || locationRecord.fallbackReviewUrl || "";

  return (
    <ReviewGatewayClient
      shopName={shopName}
      googleMapsUrl={reviewUrl}
      locationId={locationId}
      businessId={locationRecord.businessId}
      sourceTag={sourceTag}
      autoKeywords={parseBusinessKeywords(locationRecord.businessAutoKeywords)}
      category={locationRecord.businessCategory || "local business"}
      brandColor={locationRecord.brandColor || "#3956BC"}
      aiLanguage={locationRecord.aiLanguage || "English"}
      usePersonalization={locationRecord.usePersonalization !== false}
    />
  );
}
