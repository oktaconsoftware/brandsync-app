import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
//Updated for the Review reply and sync by aditya salokhe
import { businesses, reviewSignals } from "@/db/schema";
import { eq, and, ne, desc } from "drizzle-orm";
//Updated for the Review reply and sync by aditya salokhe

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

//Updated for the Review reply and sync by aditya salokhe
    // 3. Query BrandSync database for saved review signals and replies
    const savedSignals = await db
      .select()
      .from(reviewSignals)
      .where(
        and(
          eq(reviewSignals.businessId, business.id),
          ne(reviewSignals.status, "event")
        )
      )
      .orderBy(desc(reviewSignals.createdAt));

    // Format Google reviews and merge with saved BrandSync replies
    const formattedReviews = rawReviews.map((r, index) => {
      const candidateId = r.time ? `${r.time}-${index}` : String(index);

      const matchingSignal = savedSignals.find((s) => {
        if (s.googleReviewId && (s.googleReviewId === candidateId || s.googleReviewId === String(r.id))) {
          return true;
        }
        if (r.text && s.reviewText && s.reviewText.trim() === r.text.trim()) {
          return true;
        }
        if (
          s.customerName &&
          r.author_name &&
          s.customerName.trim().toLowerCase() === r.author_name.trim().toLowerCase() &&
          s.starRating === Number(r.rating)
        ) {
          return true;
        }
        return false;
      });

      const replyText = matchingSignal?.replyText || null;
      const status = matchingSignal?.status || (replyText ? "replied" : "pending");

      return {
        id: matchingSignal?.id || candidateId,
        googleReviewId: matchingSignal?.googleReviewId || candidateId,
        customerName: r.author_name || matchingSignal?.customerName || "Google Customer",
        customerPhoto: r.profile_photo_url || null,
        rating: Number(r.rating) || Number(matchingSignal?.starRating) || 5,
        text: r.text || matchingSignal?.reviewText || "",
        reviewText: r.text || matchingSignal?.reviewText || "",
        relativeTime: r.relative_time_description || "",
        date: r.time
          ? new Date(r.time * 1000).toISOString()
          : (matchingSignal?.createdAt ? new Date(matchingSignal.createdAt).toISOString() : new Date().toISOString()),
        createdAt: r.time
          ? new Date(r.time * 1000).toISOString()
          : (matchingSignal?.createdAt ? new Date(matchingSignal.createdAt).toISOString() : new Date().toISOString()),
        status,
        replyText,
        source: "google",
      };
    });

    // Also include any previously saved Google reviews from BrandSync DB that are not in the top Google Places response
    const matchedSignalIds = new Set(
      formattedReviews.map((item) => item.id).filter((id) => typeof id === "number")
    );

    const remainingSavedReviews = savedSignals
      .filter(
        (s) =>
          !matchedSignalIds.has(s.id) &&
          (s.googleReviewId || s.sourceTag === "google" || s.sourceTag === "google_sync")
      )
      .map((s) => ({
        id: s.id,
        googleReviewId: s.googleReviewId || String(s.id),
        customerName: s.customerName || "Google Customer",
        customerPhoto: null,
        rating: Number(s.starRating) || 5,
        text: s.reviewText || "",
        reviewText: s.reviewText || "",
        relativeTime: "",
        date: s.createdAt ? new Date(s.createdAt).toISOString() : new Date().toISOString(),
        createdAt: s.createdAt ? new Date(s.createdAt).toISOString() : new Date().toISOString(),
        status: s.status || (s.replyText ? "replied" : "pending"),
        replyText: s.replyText || null,
        source: "google",
      }));

    const allMergedReviews = [...formattedReviews, ...remainingSavedReviews];

    return NextResponse.json({
      success: true,
      businessName: result.name || business.businessName,
      averageRating: result.rating || 0,
      totalRatings: result.user_ratings_total || 0,
      googleReviewUrl: business.googleReviewUrl || business.googleMapsUrl || null,
      reviews: allMergedReviews,
    });
//Updated for the Review reply and sync by aditya salokhe
  } catch (error) {
    console.error("🔴 [GOOGLE REVIEWS FATAL ERROR]:", error);
    return NextResponse.json({ error: "Failed to load Google reviews." }, { status: 500 });
  }
}
