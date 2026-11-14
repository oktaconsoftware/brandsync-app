import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, businesses } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { auth } from "@/auth";
import { getGoogleBusinessClient } from "@/lib/googleAuth";

//added by aditya salokhe for review sync and review reply
export async function POST(req) {
  try {
    // 1. Session authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to publish replies." },
        { status: 401 }
      );
    }

    // 2. Validate request input
    const body = await req.json().catch(() => ({}));
    const {
      reviewId,
      googleReviewId,
      replyText,
      customerName,
      rating,
      reviewText,
    } = body;

    const comment = String(replyText || "").trim();
    if (!comment) {
      return NextResponse.json(
        { error: "Reply text is required." },
        { status: 400 }
      );
    }

    if (!reviewId && !googleReviewId) {
      return NextResponse.json(
        { error: "Review ID or Google Review ID is required to publish a reply." },
        { status: 400 }
      );
    }

    // 3. Validate business ownership for authenticated user
    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json(
        { error: "Business profile not found for the authenticated user." },
        { status: 404 }
      );
    }

    // 4. Find the target review record in reviewSignals (if stored)
    let reviewRecord = null;
    if (reviewId && !isNaN(Number(reviewId))) {
      const [found] = await db
        .select()
        .from(reviewSignals)
        .where(
          and(
            eq(reviewSignals.id, Number(reviewId)),
            eq(reviewSignals.businessId, business.id)
          )
        )
        .limit(1);
      reviewRecord = found;
    }

    if (!reviewRecord && (googleReviewId || reviewId)) {
      const targetGId = String(googleReviewId || reviewId);
      const [found] = await db
        .select()
        .from(reviewSignals)
        .where(
          and(
            eq(reviewSignals.googleReviewId, targetGId),
            eq(reviewSignals.businessId, business.id)
          )
        )
        .limit(1);
      reviewRecord = found;
    }

    // Determine the real Google Review ID
    const rawGoogleReviewId =
      reviewRecord?.googleReviewId ||
      googleReviewId ||
      (typeof reviewId === "string" && !/^\d+$/.test(reviewId) ? reviewId : null);

    // Reject synthetic Place Details IDs (e.g., "17382910-0")
    if (!rawGoogleReviewId || /^\d+-\d+$/.test(rawGoogleReviewId)) {
      return NextResponse.json(
        {
          error:
            "Cannot publish to Google: This review does not have a genuine Google Business Profile Review ID. Please sync your Google Business reviews first.",
        },
        { status: 400 }
      );
    }

    // Strip any leading path if reviewId contains "accounts/.../reviews/ID"
    const cleanReviewId = String(rawGoogleReviewId).split("/").pop();

    // 5. Get valid access token (auto-refreshed) and resolved location path
    let clientContext;
    try {
      clientContext = await getGoogleBusinessClient(business.id);
    } catch (authError) {
      console.error("🔴 [GOOGLE AUTH / LOCATION RESOLVE ERROR]:", authError);
      return NextResponse.json(
        { error: authError.message || "Google Business Profile connection failed." },
        { status: 400 }
      );
    }

    const { accessToken, locationPath } = clientContext;

    // 6. Target the official Google Business Profile Reviews API v4:
    // PUT https://mybusiness.googleapis.com/v4/{name=accounts/*/locations/*/reviews/*}/reply
    const googleApiUrl = `https://mybusiness.googleapis.com/v4/${locationPath}/reviews/${cleanReviewId}/reply`;

    console.log(`🟡 [GOOGLE PUBLISH] Publishing reply to ${googleApiUrl}...`);

    const googleRes = await fetch(googleApiUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        comment: comment,
      }),
    });

    const googleData = await googleRes.json().catch(() => ({}));

    // 7. Verify Google API response: DO NOT update database if Google fails!
    if (!googleRes.ok) {
      console.error("🔴 [GOOGLE API PUBLISH REJECTED]:", googleRes.status, googleData);
      const googleErrorMsg =
        googleData.error?.message ||
        (googleRes.status === 403
          ? "Google permission denied. Ensure your Google account has Manager/Owner access to this Business Profile."
          : googleRes.status === 404
          ? "Google could not locate this review or location on your Business Profile."
          : "Failed to publish reply to Google Business Profile.");

      return NextResponse.json(
        {
          error: googleErrorMsg,
          googleStatus: googleRes.status,
          details: googleData.error || null,
        },
        {
          status:
            googleRes.status >= 400 && googleRes.status < 500
              ? googleRes.status
              : 502,
        }
      );
    }

    console.log("🟢 [GOOGLE API PUBLISH SUCCESS]:", googleData);

    // 8. Google confirmed success! Update or insert into reviewSignals
    let savedReview;
    if (reviewRecord) {
      const [updated] = await db
        .update(reviewSignals)
        .set({
          status: "replied",
          replyText: comment,
        })
        .where(eq(reviewSignals.id, reviewRecord.id))
        .returning();
      savedReview = updated;
    } else {
      const [inserted] = await db
        .insert(reviewSignals)
        .values({
          businessId: business.id,
          googleReviewId: cleanReviewId,
          customerName: customerName || "Google Customer",
          starRating: Number(rating) || 5,
          reviewText: reviewText || "",
          status: "replied",
          replyText: comment,
          sourceTag: "google_sync",
        })
        .returning();
      savedReview = inserted;
    }

    return NextResponse.json({
      success: true,
      message: "Reply published successfully to Google Business Profile.",
      review: {
        id: savedReview?.id || reviewRecord?.id,
        googleReviewId: cleanReviewId,
        status: "replied",
        replyText: comment,
      },
    });
  } catch (error) {
    console.error("🔴 [GOOGLE REVIEW REPLY FATAL ERROR]:", error);
    return NextResponse.json(
      { error: error.message || "An unexpected error occurred while publishing reply." },
      { status: 500 }
    );
  }
}
