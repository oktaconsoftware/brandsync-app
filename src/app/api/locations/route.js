import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { locations, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";

// 1. Handle GET request to fetch all locations on page load
export async function GET(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Find the user's business
    const [userBusiness] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!userBusiness) {
      return NextResponse.json([]); // Return empty array if no business exists yet
    }

    // Get all locations linked to this business
    const businessLocations = await db
      .select()
      .from(locations)
      .where(eq(locations.businessId, userBusiness.id));

    return NextResponse.json(businessLocations, { status: 200 });

  } catch (error) {
    console.error("GET /api/locations error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// 2. Handle POST request to add a new location
export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, googleReviewLink } = body;

    if (!name) {
      return NextResponse.json({ error: "Branch name is required" }, { status: 400 });
    }

    // Find the user's business ID
    const [userBusiness] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.userId, session.user.id))
      .limit(1);

    if (!userBusiness) {
      return NextResponse.json({ error: "Business setup incomplete" }, { status: 400 });
    }

    // Insert the new location into the database
    const [newLocation] = await db.insert(locations).values({
      businessId: userBusiness.id,
      name: name,
      // Fallback to the main business URL if they leave it blank
      googleReviewLink: googleReviewLink || userBusiness.googleReviewUrl || "",
    }).returning(); // .returning() sends back the inserted row (PostgreSQL)

    return NextResponse.json(newLocation, { status: 201 });

  } catch (error) {
    console.error("POST /api/locations error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}