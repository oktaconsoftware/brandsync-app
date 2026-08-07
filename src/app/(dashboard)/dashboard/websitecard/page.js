export const dynamic = "force-dynamic";

import { db } from "@/db";
import { businesses, locations, reviewSignals } from "@/db/schema";
import { eq, and, gte, isNotNull, ne, desc } from "drizzle-orm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import DigitalCardClient from "./DigitalCardClient";

export default async function DigitalCardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  // 1. Fetch the user's business details
  const [userBusiness] = await db
    .select()
    .from(businesses)
    .where(eq(businesses.userId, session.user.id))
    .limit(1);

  if (!userBusiness) {
    return (
      <div className="p-8 text-center text-slate-500 font-medium">
        Please complete your business setup in Settings first.
      </div>
    );
  }

  // 2. Fetch the primary location to get the Location ID for the Review Button
  const [primaryLocation] = await db
    .select()
    .from(locations)
    .where(eq(locations.businessId, userBusiness.id))
    .limit(1);

  // 3. FETCH REVIEWS (More than 3 stars, Name is Not Null & Not Empty)
  let dbReviews = [];
  try {
    dbReviews = await db
      .select()
      .from(reviewSignals)
      .where(
        and(
          eq(reviewSignals.businessId, userBusiness.id),
          gte(reviewSignals.starRating, 3), // 3, 4, and 5 stars (More than 3)
          eq(reviewSignals.actionType, "REVIEW_SUBMIT"),
          isNotNull(reviewSignals.customerName), // Name must exist
          ne(reviewSignals.customerName, "")     // Name must not be empty string
        )
      )
      .orderBy(desc(reviewSignals.createdAt))
      .limit(10);
  } catch (e) {
    console.error("Error fetching reviews:", e);
  }

  return (
    <div className="animate-in fade-in duration-500">
      <DigitalCardClient 
        business={userBusiness} 
        locationId={primaryLocation?.id} 
        reviews={dbReviews} 
      />
    </div>
  );
}