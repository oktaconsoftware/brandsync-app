import { NextResponse } from "next/server";
import { db } from "@/db";
import { googleBusinessConnections, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { getValidAccessToken } from "@/lib/googleAuth";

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

    // 2. Get the valid Google access token (auto-refreshed if needed)
    let accessToken;
    try {
      accessToken = await getValidAccessToken(business.id);
    } catch (authErr) {
      return NextResponse.json(
        { error: authErr.message || "Google account not connected." },
        { status: 401 }
      );
    }

    // 3. Ask Google for your Account ID
    const accountsRes = await fetch("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    const accountsData = await accountsRes.json();
    console.log("🔍 [DEBUG] RAW GOOGLE ACCOUNTS RESPONSE:", JSON.stringify(accountsData, null, 2));

    if (!accountsData.accounts || accountsData.accounts.length === 0) {
      return NextResponse.json({ error: "No Google Business accounts found for this email." }, { status: 404 });
    }

    // 4. Ask Google for the Locations under that Account
    //added by aditya salokhe for review sync and review reply
    const accountName = accountsData.accounts[0].name; // e.g. "accounts/123456789"
    const accId = accountName.replace(/^accounts\//, "");

    const locationsRes = await fetch(
      `https://mybusinessbusinessinformation.googleapis.com/v1/${accountName}/locations?readMask=name,title`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      }
    );

    const locationsData = await locationsRes.json();

    if (!locationsData.locations || locationsData.locations.length === 0) {
      return NextResponse.json({ error: "No locations found in this Google account." }, { status: 404 });
    }

    // 5. Take the primary location and save both to business & connection
    const primaryLocation = locationsData.locations[0];
    const locId = primaryLocation.name.replace(/^locations\//, "");
    const fullLocationPath = `accounts/${accId}/locations/${locId}`;

    await db
      .update(businesses)
      .set({ googlePlaceId: fullLocationPath })
      .where(eq(businesses.id, business.id));

    await db
      .update(googleBusinessConnections)
      .set({
        googleAccountId: accId,
        googleLocationId: locId,
        updatedAt: new Date(),
      })
      .where(eq(googleBusinessConnections.businessId, business.id));

    return NextResponse.json({
      success: true,
      message: `Successfully linked location: ${primaryLocation.title}`,
      googleAccountId: accId,
      googleLocationId: locId,
      locationPath: fullLocationPath,
    });
  } catch (error) {
    console.error("AUTO-LINK ERROR:", error);
    return NextResponse.json({ error: error.message || "Server Error" }, { status: 500 });
  }
}
