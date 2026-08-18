import { NextResponse } from "next/server";
import { db } from "@/db";
import { googleBusinessConnections, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";

export async function GET(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 1. Get the current business and token
    const [business] = await db.select().from(businesses).where(eq(businesses.userId, session.user.id)).limit(1);
    const [connection] = await db.select().from(googleBusinessConnections).where(eq(googleBusinessConnections.businessId, business.id)).limit(1);

    if (!connection || !connection.accessToken) {
      return NextResponse.json({ error: "No Google token found in DB." }, { status: 401 });
    }

    // 2. Ask Google for your Account ID
    const accountsRes = await fetch("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", {
      headers: { Authorization: `Bearer ${connection.accessToken}` },
    });
    const accountsData = await accountsRes.json();

    if (!accountsData.accounts || accountsData.accounts.length === 0) {
      return NextResponse.json({ error: "No Google Business accounts found for this email." });
    }

    const accountName = accountsData.accounts[0].name; // e.g., "accounts/123456789"

    // 3. Ask Google for the Locations under that Account
    const locationsRes = await fetch(`https://mybusinessbusinessinformation.googleapis.com/v1/${accountName}/locations?readMask=name,title`, {
      headers: { Authorization: `Bearer ${connection.accessToken}` },
    });
    
    const locationsData = await locationsRes.json();

    // 4. Return the data to the browser so you can copy the ID!
    return NextResponse.json({
      instructions: "COPY THE 'name' FIELD BELOW AND PASTE IT INTO YOUR DB 'google_place_id' COLUMN",
      yourLocations: locationsData.locations 
    });

  } catch (error) {
    console.error("Error fetching locations:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}