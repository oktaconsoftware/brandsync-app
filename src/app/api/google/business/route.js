import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Get the business belonging to the authenticated user
    const [business] = await db
      .select({
        id: businesses.id,
        businessName: businesses.businessName,
        googlePlaceId: businesses.googlePlaceId,
        googleMapsUrl: businesses.googleMapsUrl,
        googleReviewUrl: businesses.googleReviewUrl,
      })
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json({ error: "Business not found." }, { status: 404 });
    }

    if (!business.googlePlaceId) {
      console.warn("⚠️ [GOOGLE REVIEWS] Business has no googlePlaceId saved in database.");
      return NextResponse.json(
        {
          error: "No Google Place ID found for this business. Please link your Google Maps listing first.",
          hasPlaceId: false,
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      console.error("🔴 [GOOGLE REVIEWS] GOOGLE_MAPS_API_KEY is missing in .env");
      return NextResponse.json(
        { error: "Google Maps API Key is not configured." },
        { status: 500 }
      );
    }

    console.log(`🟡 [GOOGLE REVIEWS] Fetching live reviews for "${business.businessName}" (Place ID: ${business.googlePlaceId})...`);

    // 2. Fetch place details & sorted reviews from Google Places API
    const fields = "name,rating,user_ratings_total,reviews";
    const placesUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${business.googlePlaceId}&fields=${fields}&reviews_sort=newest&key=${apiKey}`;

    const placesRes = await fetch(placesUrl, { cache: "no-store" });
    const placesData = await placesRes.json();

    if (placesData.status !== "OK") {
      console.error("🔴 [GOOGLE PLACES API ERROR]:", placesData.status, placesData.error_message || "");
      return NextResponse.json(
        { error: placesData.error_message || `Google Places API returned status: ${placesData.status}` },
        { status: 400 }
      );
    }

    const result = placesData.result || {};
    const rawReviews = result.reviews || [];

    console.log(`🟢 [GOOGLE REVIEWS SUCCESS] Retrieved ${rawReviews.length} real-time reviews.`);

    // 3. Format into structured JSON
    const formattedReviews = rawReviews.map((r, index) => ({
      id: r.time ? `${r.time}-${index}` : String(index),
      customerName: r.author_name || "Google Customer",
      customerPhoto: r.profile_photo_url || null,
      rating: Number(r.rating) || 5,
      text: r.text || "",
      relativeTime: r.relative_time_description || "",
      date: r.time ? new Date(r.time * 1000).toISOString() : new Date().toISOString(),
    }));

    return NextResponse.json({
      success: true,
      businessName: result.name || business.businessName,
      averageRating: result.rating || 0,
      totalRatings: result.user_ratings_total || 0,
      googleReviewUrl: business.googleReviewUrl || business.googleMapsUrl || null,
      reviews: formattedReviews,
    });
  } catch (error) {
    console.error("🔴 [GOOGLE REVIEWS FATAL ERROR]:", error);
    return NextResponse.json({ error: "Failed to load Google reviews." }, { status: 500 });
  }
}