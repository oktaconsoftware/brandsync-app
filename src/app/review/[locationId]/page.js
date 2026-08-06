export const dynamic = "force-dynamic";

import { db } from "@/db";
import { locations, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import ReviewGatewayClient from "./ReviewGatewayClient";

export default async function PublicReviewPage({ params }) {
  const resolvedParams = await params;
  const locationId = resolvedParams?.locationId;

  if (!locationId) {
    notFound();
  }

  // Fetch location and business data
  const [locationRecord] = await db
    .select({
      locationName: locations.name,
      googleReviewLink: locations.googleReviewLink,
      businessName: businesses.businessName,
      fallbackReviewUrl: businesses.googleReviewUrl,
      businessId: businesses.id, // NEW: We need this to save the review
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
      businessId={locationRecord.businessId} // NEW: Passed as prop
    />
  );
}