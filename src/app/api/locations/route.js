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


// 3. Handle DELETE request to remove a location
export async function DELETE(req) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Extract the ID from the URL search parameters (e.g., /api/locations?id=123)
    const { searchParams } = new URL(req.url);
    const locationId = searchParams.get("id");

    if (!locationId) {
      return NextResponse.json({ error: "Location ID is required" }, { status: 400 });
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

    // Delete the location, strictly ensuring it belongs to this specific user's business
    const [deletedLocation] = await db
      .delete(locations)
      .where(
        and(
          eq(locations.id, locationId),
          eq(locations.businessId, userBusiness.id)
        )
      )
      .returning();

    if (!deletedLocation) {
      return NextResponse.json(
        { error: "Location not found or you do not have permission to delete it" }, 
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, deletedId: deletedLocation.id }, { status: 200 });

  } catch (error) {
    console.error("DELETE /api/locations error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}