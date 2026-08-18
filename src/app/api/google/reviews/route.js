import { db } from "@/db";
import { googleBusinessConnections } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    // 1. Get the current business ID (e.g., from query params or session)
    const { searchParams } = new URL(req.url);
    const businessId = searchParams.get("businessId");

    // 2. Fetch their stored Google tokens and location ID from your DB
    const connection = await db
      .select()
      .from(googleBusinessConnections)
      .where(eq(googleBusinessConnections.businessId, Number(businessId)))
      .limit(1);

    if (connection.length === 0 || !connection[0].accessToken) {
      return NextResponse.json({ error: "Google account not connected." }, { status: 401 });
    }

    // Note: You must have saved their specific location string (e.g., "accounts/123/locations/456") 
    // to your DB in the previous step. Let's assume it's saved in the connection or locations table.
    const locationName = "accounts/YOUR_ACCOUNT_ID/locations/YOUR_LOCATION_ID"; // Replace with actual DB query

    // 3. Fetch reviews from Google My Business API v4
    // The endpoint is: GET https://mybusiness.googleapis.com/v4/{locationName}/reviews
    const response = await fetch(`https://mybusiness.googleapis.com/v4/${locationName}/reviews`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${connection[0].accessToken}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "Failed to fetch reviews from Google");
    }

    // 4. Return the reviews to your BrandSync Dashboard
    return NextResponse.json({ success: true, reviews: data.reviews });

  } catch (error) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}