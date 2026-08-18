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

    const { reviewId, replyText } = await req.json();

    if (!reviewId || !replyText) {
      return NextResponse.json({ error: "Missing reviewId or replyText" }, { status: 400 });
    }

    // 1. Get the specific review to find its googleReviewId
    const [review] = await db
      .select()
      .from(reviewSignals)
      .where(eq(reviewSignals.id, Number(reviewId)))
      .limit(1);

    if (!review || !review.googleReviewId) {
      return NextResponse.json({ 
        error: "Cannot publish: This review does not have a Google Review ID attached." 
      }, { status: 400 });
    }

    // 2. Get the Business for the googlePlaceId
    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.id, review.businessId))
      .limit(1);

    if (!business || !business.googlePlaceId) {
      return NextResponse.json({ error: "Google Location ID not mapped." }, { status: 400 });
    }

    // 3. Get the Google Tokens
    const [connection] = await db
      .select()
      .from(googleBusinessConnections)
      .where(eq(googleBusinessConnections.businessId, business.id))
      .limit(1);

    if (!connection || !connection.accessToken) {
      return NextResponse.json({ error: "Google account not connected." }, { status: 401 });
    }

    // 4. Hit the Google API to post the reply
    const googleApiUrl = `https://mybusiness.googleapis.com/v4/${business.googlePlaceId}/reviews/${review.googleReviewId}/reply`;

    const response = await fetch(googleApiUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${connection.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        comment: replyText,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Google API Publish Error:", data);
      throw new Error(data.error?.message || "Failed to publish reply to Google.");
    }

    // 5. Success! Mark it as published in the database
    await db
      .update(reviewSignals)
      .set({ 
        status: "published_to_google",
        replyText: replyText 
      })
      .where(eq(reviewSignals.id, Number(reviewId)));

    return NextResponse.json({ success: true, message: "Reply published successfully on Google." });

  } catch (error) {
    console.error("PUBLISH API ERROR:", error);
    return NextResponse.json({ error: error.message || "Server Error" }, { status: 500 });
  }
}