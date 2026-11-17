import { NextResponse } from "next/server";
import { db } from "@/db";
import { googleBusinessConnections, reviewSignals, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Find the Business & Google Place ID
    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business || !business.googlePlaceId) {
      return NextResponse.json({ 
        error: "Google Location ID is missing. Please retrieve and save it first." 
      }, { status: 400 });
    }

    // 2. Find Google Connection Tokens
    const [connection] = await db
      .select()
      .from(googleBusinessConnections)
      .where(eq(googleBusinessConnections.businessId, business.id))
      .limit(1);

    if (!connection || !connection.accessToken) {
      return NextResponse.json({ error: "Google account not connected." }, { status: 401 });
    }

    // 3. Fetch Real-Time Reviews from Google
    const googleLocationName = business.googlePlaceId; // e.g. "accounts/123/locations/456"
    
    const response = await fetch(`https://mybusiness.googleapis.com/v4/${googleLocationName}/reviews`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${connection.accessToken}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Failed to fetch reviews from Google.");
    }

    const googleReviews = data.reviews || [];
    let syncedCount = 0;

    // 4. Save New Reviews to Database
    for (const gReview of googleReviews) {
      const [existingReview] = await db
        .select()
        .from(reviewSignals)
        .where(eq(reviewSignals.googleReviewId, gReview.reviewId))
        .limit(1);

      // Only insert if it doesn't exist yet
      if (!existingReview) {
        // Map Google's string rating (FIVE) to a number (5)
        const starMap = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
        const ratingNum = starMap[gReview.starRating] || 5;

        await db.insert(reviewSignals).values({
          businessId: business.id,
          googleReviewId: gReview.reviewId, 
          customerName: gReview.reviewer?.displayName || "Google Customer",
          starRating: ratingNum,
          reviewText: gReview.comment || "",
          status: gReview.reviewReply ? "replied" : "pending", 
          replyText: gReview.reviewReply?.comment || null,
          sourceTag: "google_sync"
        });
        syncedCount++;
      }
    }

    return NextResponse.json({ 
      success: true, 
      message: `Synced ${syncedCount} new reviews.`,
      newReviewsCount: syncedCount 
    });

  } catch (error) {
    console.error("SYNC API ERROR:", error);
    return NextResponse.json({ error: error.message || "Server Error" }, { status: 500 });
  }
}