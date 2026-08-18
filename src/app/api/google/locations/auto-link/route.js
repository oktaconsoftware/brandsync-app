import { NextResponse } from "next/server";
import { db } from "@/db";
import { googleBusinessConnections, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Get the current business
    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!business) {
      return NextResponse.json({ error: "Business not found." }, { status: 404 });
    }

    // 2. Get the Google Tokens
    const [connection] = await db
      .select()
      .from(googleBusinessConnections)
      .where(eq(googleBusinessConnections.businessId, business.id))
      .limit(1);

    if (!connection || !connection.accessToken) {
      return NextResponse.json({ error: "Google account not connected." }, { status: 401 });
    }

// 3. Ask Google for your Account ID
    const accountsRes = await fetch("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", {
      headers: { Authorization: `Bearer ${connection.accessToken}` },
    });
    
    const accountsData = await accountsRes.json();
    
    // 🚀 THE MAGIC LOG: This will print exactly what Google is thinking
    console.log("🔍 [DEBUG] RAW GOOGLE ACCOUNTS RESPONSE:", JSON.stringify(accountsData, null, 2));

    if (!accountsData.accounts || accountsData.accounts.length === 0) {
      return NextResponse.json({ error: "No Google Business accounts found for this email." }, { status: 404 });
    }

    // 4. Ask Google for the Locations under that Account
    const locationsRes = await fetch(`https://mybusinessbusinessinformation.googleapis.com/v1/${accountName}/locations?readMask=name,title`, {
      headers: { Authorization: `Bearer ${connection.accessToken}` },
    });
    
    const locationsData = await locationsRes.json();

    if (!locationsData.locations || locationsData.locations.length === 0) {
      return NextResponse.json({ error: "No locations found in this Google account." }, { status: 404 });
    }

    // 5. Take the first location and AUTO-SAVE it to the database
    const primaryLocation = locationsData.locations[0];
    const googlePlaceId = primaryLocation.name; // e.g., "accounts/123/locations/456"

    await db
      .update(businesses)
      .set({ googlePlaceId: googlePlaceId })
      .where(eq(businesses.id, business.id));

    return NextResponse.json({
      success: true,
      message: `Successfully linked location: ${primaryLocation.title}`,
      googlePlaceId: googlePlaceId
    });

  } catch (error) {
    console.error("AUTO-LINK ERROR:", error);
    return NextResponse.json({ error: error.message || "Server Error" }, { status: 500 });
  }
}

//src\app\api\google\locations\auto-link