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

  // Fetch location and business data from PostgreSQL
  const [locationRecord] = await db
    .select({
      locationName: locations.name,
      googleReviewLink: locations.googleReviewLink,
      businessName: businesses.businessName,
      fallbackReviewUrl: businesses.googleReviewUrl,
    })
    .from(locations)
    .leftJoin(businesses, eq(locations.businessId, businesses.id))
    .where(eq(locations.id, locationId))
    .limit(1);

  if (!locationRecord) {
    notFound();
  }

  const shopName = locationRecord.locationName || locationRecord.businessName || "Our Business";
  
  // 🚀 Dynamically pick the correct link for this specific business
  const reviewUrl = locationRecord.googleReviewLink || locationRecord.fallbackReviewUrl || "";

  return (
    <ReviewGatewayClient 
      shopName={shopName} 
      googleMapsUrl={reviewUrl} 
      locationId={locationId} 
    />
  );
}