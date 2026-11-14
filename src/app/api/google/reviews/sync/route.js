import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/auth";
import { getGoogleBusinessClient } from "@/lib/googleAuth";

//added by aditya salokhe for review sync and review reply
export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Find business belonging to this authenticated user
    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json({ error: "Business not found." }, { status: 404 });
    }

    // 2. Obtain valid Google access token & resolved location path
    let clientContext;
    try {
      clientContext = await getGoogleBusinessClient(business.id);
    } catch (authErr) {
      console.error("🔴 [GOOGLE SYNC AUTH ERROR]:", authErr);
      return NextResponse.json(
        { error: authErr.message || "Google Business Profile is not connected." },
        { status: 400 }
      );
    }

    const { accessToken, locationPath } = clientContext;

    console.log(`🟡 [GOOGLE SYNC] Fetching reviews from Google for ${locationPath}...`);

    // 3. Fetch reviews from Google My Business API v4
    const googleRes = await fetch(
      `https://mybusiness.googleapis.com/v4/${locationPath}/reviews?pageSize=50`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      }
    );

    const googleData = await googleRes.json().catch(() => ({}));

    if (!googleRes.ok) {
      console.error("🔴 [GOOGLE SYNC API ERROR]:", googleRes.status, googleData);
      return NextResponse.json(
        {
          error:
            googleData.error?.message ||
            "Failed to fetch reviews from Google Business Profile.",
        },
        {
          status:
            googleRes.status >= 400 && googleRes.status < 500
              ? googleRes.status
              : 502,
        }
      );
    }

    const googleReviews = googleData.reviews || [];
    const starMap = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 };
    let newCount = 0;
    let updatedCount = 0;

    // 4. Save & sync reviews into reviewSignals table
    for (const gReview of googleReviews) {
      const rawReviewId = gReview.reviewId || gReview.name?.split("/").pop();
      if (!rawReviewId) continue;

      const ratingNum =
        starMap[gReview.starRating] ||
        (typeof gReview.starRating === "number" ? gReview.starRating : 5);
      const hasReply = Boolean(gReview.reviewReply?.comment);
      const replyComment = gReview.reviewReply?.comment || null;
      const status = hasReply ? "replied" : "pending";

      const [existingReview] = await db
        .select()
        .from(reviewSignals)
        .where(
          and(
            eq(reviewSignals.googleReviewId, rawReviewId),
            eq(reviewSignals.businessId, business.id)
          )
        )
        .limit(1);

      if (!existingReview) {
        await db.insert(reviewSignals).values({
          businessId: business.id,
          googleReviewId: rawReviewId,
          customerName: gReview.reviewer?.displayName || "Google Customer",
          starRating: ratingNum,
          reviewText: gReview.comment || "",
          status: status,
          replyText: replyComment,
          sourceTag: "google_sync",
          createdAt: gReview.createTime ? new Date(gReview.createTime) : new Date(),
        });
        newCount++;
      } else {
        const updates = {};
        if (hasReply && (existingReview.status !== "replied" || existingReview.replyText !== replyComment)) {
          updates.status = "replied";
          updates.replyText = replyComment;
        }
        if (Object.keys(updates).length > 0) {
          await db
            .update(reviewSignals)
            .set(updates)
            .where(eq(reviewSignals.id, existingReview.id));
          updatedCount++;
        }
      }
    }

    console.log(`🟢 [GOOGLE SYNC SUCCESS] Synced ${newCount} new reviews, updated ${updatedCount}.`);

    return NextResponse.json({
      success: true,
      message: `Synced ${newCount} new reviews and updated ${updatedCount} existing reviews.`,
      newReviewsCount: newCount,
      updatedReviewsCount: updatedCount,
      totalFetched: googleReviews.length,
    });
  } catch (error) {
    console.error("🔴 [SYNC API FATAL ERROR]:", error);
    return NextResponse.json(
      { error: error.message || "Failed to sync reviews from Google." },
      { status: 500 }
    );
  }
}
