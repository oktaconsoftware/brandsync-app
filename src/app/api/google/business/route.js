import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses, googleBusinessConnections, reviewSignals } from "@/db/schema";
import { eq, and, ne, desc } from "drizzle-orm";
import { getGoogleBusinessClient } from "@/lib/googleAuth";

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

    // 2. Check if a Google Business Profile connection exists
    const [connection] = await db
      .select()
      .from(googleBusinessConnections)
      .where(eq(googleBusinessConnections.businessId, business.id))
      .limit(1);

    //added by aditya salokhe for review sync and review reply
    if (connection && (connection.accessToken || connection.refreshToken)) {
      // 3A. Fetch already synced genuine Google reviews from the database
      const dbReviews = await db
        .select()
        .from(reviewSignals)
        .where(
          and(
            eq(reviewSignals.businessId, business.id),
            ne(reviewSignals.status, "event")
          )
        )
        .orderBy(desc(reviewSignals.createdAt));

      const googleDbReviews = dbReviews.filter(
        (r) => r.googleReviewId || r.sourceTag === "google_sync"
      );

      // If we already have stored Google reviews in the database, return them
      if (googleDbReviews.length > 0) {
        const formattedReviews = googleDbReviews.map((r) => ({
          id: r.id,
          googleReviewId: r.googleReviewId,
          customerName: r.customerName || "Google Customer",
          customerPhoto: null,
          rating: Number(r.starRating) || 5,
          text: r.reviewText || "",
          reviewText: r.reviewText || "",
          status: r.status || (r.replyText ? "replied" : "pending"),
          replyText: r.replyText || null,
          relativeTime: "",
          date: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
          createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
          source: "google",
        }));

        const totalRatings = formattedReviews.length;
        const averageRating =
          totalRatings > 0
            ? Number(
                (
                  formattedReviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
                  totalRatings
                ).toFixed(1)
              )
            : 0;

        return NextResponse.json({
          success: true,
          businessName: business.businessName,
          averageRating,
          totalRatings,
          googleReviewUrl: business.googleReviewUrl || business.googleMapsUrl || null,
          reviews: formattedReviews,
        });
      }

      // If connection exists but no reviews in DB yet, try an initial live sync
      try {
        console.log(`🟡 [GOOGLE REVIEWS] Initial GBP sync for "${business.businessName}"...`);
        const { accessToken, locationPath } = await getGoogleBusinessClient(business.id);

        const gmbRes = await fetch(
          `https://mybusiness.googleapis.com/v4/${locationPath}/reviews?pageSize=50`,
          {
            headers: { Authorization: `Bearer ${accessToken}` },
            cache: "no-store",
          }
        );

        if (gmbRes.ok) {
          const gmbData = await gmbRes.json();
          const rawReviews = gmbData.reviews || [];
          const starMap = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };

          for (const gReview of rawReviews) {
            const rawReviewId = gReview.reviewId || gReview.name?.split("/").pop();
            if (!rawReviewId) continue;

            const ratingNum = starMap[gReview.starRating] || 5;
            const replyComment = gReview.reviewReply?.comment || null;
            const status = replyComment ? "replied" : "pending";

            const [existing] = await db
              .select()
              .from(reviewSignals)
              .where(
                and(
                  eq(reviewSignals.googleReviewId, rawReviewId),
                  eq(reviewSignals.businessId, business.id)
                )
              )
              .limit(1);

            if (!existing) {
              await db.insert(reviewSignals).values({
                businessId: business.id,
                googleReviewId: rawReviewId,
                customerName: gReview.reviewer?.displayName || "Google Customer",
                starRating: ratingNum,
                reviewText: gReview.comment || "",
                status,
                replyText: replyComment,
                sourceTag: "google_sync",
                createdAt: gReview.createTime ? new Date(gReview.createTime) : new Date(),
              });
            }
          }

          // Re-fetch newly synced reviews
          const freshDbReviews = await db
            .select()
            .from(reviewSignals)
            .where(
              and(
                eq(reviewSignals.businessId, business.id),
                ne(reviewSignals.status, "event")
              )
            )
            .orderBy(desc(reviewSignals.createdAt));

          const syncedGoogleReviews = freshDbReviews.filter(
            (r) => r.googleReviewId || r.sourceTag === "google_sync"
          );

          if (syncedGoogleReviews.length > 0) {
            const formatted = syncedGoogleReviews.map((r) => ({
              id: r.id,
              googleReviewId: r.googleReviewId,
              customerName: r.customerName || "Google Customer",
              customerPhoto: null,
              rating: Number(r.starRating) || 5,
              text: r.reviewText || "",
              reviewText: r.reviewText || "",
              status: r.status || (r.replyText ? "replied" : "pending"),
              replyText: r.replyText || null,
              date: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
              createdAt: r.createdAt ? new Date(r.createdAt).toISOString() : new Date().toISOString(),
              source: "google",
            }));

            const total = formatted.length;
            const avg =
              total > 0
                ? Number(
                    (formatted.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / total).toFixed(1)
                  )
                : 0;

            return NextResponse.json({
              success: true,
              businessName: business.businessName,
              averageRating: avg,
              totalRatings: total,
              googleReviewUrl: business.googleReviewUrl || business.googleMapsUrl || null,
              reviews: formatted,
            });
          }
        }
      } catch (syncErr) {
        console.warn("⚠️ [GOOGLE REVIEWS] Initial GBP sync attempt skipped:", syncErr.message);
      }
    }

    // 4. Fallback to Google Places API (for accounts that only mapped a Maps Place ID)
    if (!business.googlePlaceId) {
      return NextResponse.json({
        success: true,
        businessName: business.businessName,
        averageRating: 0,
        totalRatings: 0,
        googleReviewUrl: business.googleReviewUrl || business.googleMapsUrl || null,
        reviews: [],
        message: "No Google Place ID or Business Profile connected yet.",
      });
    }

    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Google Maps API Key is not configured." },
        { status: 500 }
      );
    }

    const fields = "name,rating,user_ratings_total,reviews";
    const placesUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${business.googlePlaceId}&fields=${fields}&reviews_sort=newest&key=${apiKey}`;

    const placesRes = await fetch(placesUrl, { cache: "no-store" });
    const placesData = await placesRes.json();

    if (placesData.status !== "OK") {
      console.warn("⚠️ [GOOGLE PLACES API FALLBACK]:", placesData.status, placesData.error_message || "");
      return NextResponse.json(
        { error: placesData.error_message || `Google Places API status: ${placesData.status}` },
        { status: 400 }
      );
    }

    const result = placesData.result || {};
    const rawReviews = result.reviews || [];

    const formattedReviews = rawReviews.map((r, index) => ({
      id: r.time ? `${r.time}-${index}` : String(index),
      googleReviewId: null,
      customerName: r.author_name || "Google Customer",
      customerPhoto: r.profile_photo_url || null,
      rating: Number(r.rating) || 5,
      text: r.text || "",
      reviewText: r.text || "",
      relativeTime: r.relative_time_description || "",
      date: r.time ? new Date(r.time * 1000).toISOString() : new Date().toISOString(),
      createdAt: r.time ? new Date(r.time * 1000).toISOString() : new Date().toISOString(),
      status: "pending",
      replyText: null,
      source: "google",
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
