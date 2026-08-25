// import { NextResponse } from "next/server";
// import { auth } from "@/auth";
// import { db } from "@/db";
// import { locations, businesses, shieldedFeedback } from "@/db/schema";
// import { eq, and } from "drizzle-orm";

// // 1. Handle GET request to fetch all locations on page load
// export async function GET(req) {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     // Find the user's business
//     const [userBusiness] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.userId, session.user.id))
//       .limit(1);

//     if (!userBusiness) {
//       return NextResponse.json([]); // Return empty array if no business exists yet
//     }

//     // Get all locations linked to this business
//     const businessLocations = await db
//       .select()
//       .from(locations)
//       .where(eq(locations.businessId, userBusiness.id));

//     return NextResponse.json(businessLocations, { status: 200 });

//   } catch (error) {
//     console.error("GET /api/locations error:", error);
//     return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
//   }
// }

// // 2. Handle POST request to add a new location
// export async function POST(req) {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const body = await req.json();
//     const { name, googleReviewLink } = body;

//     if (!name) {
//       return NextResponse.json({ error: "Branch name is required" }, { status: 400 });
//     }

//     // Find the user's business ID
//     const [userBusiness] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.userId, session.user.id))
//       .limit(1);

//     if (!userBusiness) {
//       return NextResponse.json({ error: "Business setup incomplete" }, { status: 400 });
//     }

//     // Insert the new location into the database
//     const [newLocation] = await db.insert(locations).values({
//       businessId: userBusiness.id,
//       name: name,
//       // Fallback to the main business URL if they leave it blank
//       googleReviewLink: googleReviewLink || userBusiness.googleReviewUrl || "",
//     }).returning(); // .returning() sends back the inserted row (PostgreSQL)

//     return NextResponse.json(newLocation, { status: 201 });

//   } catch (error) {
//     console.error("POST /api/locations error:", error);
//     return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
//   }
// }

// // 3. Handle DELETE request to remove a location
// export async function DELETE(req) {
//   try {
//     const session = await auth();
//     if (!session?.user?.id) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     // Extract the ID from the URL search parameters (e.g., /api/locations?id=123)
//     const { searchParams } = new URL(req.url);
//     const locationId = searchParams.get("id");

//     if (!locationId) {
//       return NextResponse.json({ error: "Location ID is required" }, { status: 400 });
//     }

//     // Find the user's business ID
//     const [userBusiness] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.userId, session.user.id))
//       .limit(1);

//     if (!userBusiness) {
//       return NextResponse.json({ error: "Business setup incomplete" }, { status: 400 });
//     }

//     // SECURITY CHECK: Verify the location actually belongs to this user's business
//     // before we start deleting dependent records.
//     const [targetLocation] = await db
//       .select()
//       .from(locations)
//       .where(
//         and(
//           eq(locations.id, locationId),
//           eq(locations.businessId, userBusiness.id)
//         )
//       )
//       .limit(1);

//     if (!targetLocation) {
//       return NextResponse.json(
//         { error: "Location not found or you do not have permission to delete it" }, 
//         { status: 404 }
//       );
//     }

//     // 🚀 STEP 1: Delete dependent records in shieldedFeedback to avoid foreign key errors
//     await db
//       .delete(shieldedFeedback)
//       .where(eq(shieldedFeedback.locationId, locationId));

//     // 🚀 STEP 2: Now safely delete the location itself
//     const [deletedLocation] = await db
//       .delete(locations)
//       .where(eq(locations.id, locationId))
//       .returning();

//     return NextResponse.json({ success: true, deletedId: deletedLocation.id }, { status: 200 });

//   } catch (error) {
//     console.error("DELETE /api/locations error:", error);
//     return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { businesses } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

/* =========================================================
   GET
   Compatibility endpoint for old /api/locations callers.

   Multi-location has been removed.
   Returns the current business instead of locations.
========================================================= */

export async function GET() {
  try {
    const session =
      await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const [business] =
      await db
        .select()
        .from(businesses)
        .where(
          eq(
            businesses.userId,
            session.user.id
          )
        )
        .limit(1);

    if (!business) {
      return NextResponse.json(
        [],
        {
          status: 200,
        }
      );
    }

    /*
     * Keep the old response shape as an array so older
     * frontend code using data.map(...) does not crash.
     *
     * This is NOT a location record.
     */
    return NextResponse.json(
      [
        {
          id:
            business.id,

          businessId:
            business.id,

          name:
            business.businessName ||
            "Main Business",

          googleReviewLink:
            business.googleReviewUrl ||
            "",

          googlePlaceId:
            business.googlePlaceId ||
            null,
        },
      ],
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(
      "GET /api/locations compatibility error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}

/* =========================================================
   POST
   Multi-location creation is no longer supported.
========================================================= */

export async function POST() {
  return NextResponse.json(
    {
      error:
        "Multi-location management has been removed. Business details are managed from the business profile.",
    },
    {
      status: 410,
    }
  );
}

/* =========================================================
   DELETE
   Multi-location deletion is no longer supported.
========================================================= */

export async function DELETE() {
  return NextResponse.json(
    {
      error:
        "Multi-location management has been removed.",
    },
    {
      status: 410,
    }
  );
}