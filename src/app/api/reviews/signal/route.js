// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { reviewSignals, locations } from "@/db/schema";
// import { eq } from "drizzle-orm";

// // Public funnel tracker:
// // SCAN   -> logged automatically when the QR gateway opens
// // RATING -> logged when the customer taps a star
// export async function POST(req) {
//   const { locationId, starRating, actionType, sourceTag } = await req.json();
//   const type = actionType || "RATING";
//   const stars = starRating == null ? null : Number(starRating);

//   if (!locationId) {
//     return NextResponse.json({ error: "locationId is required" }, { status: 400 });
//   }

//   if (type === "RATING" && (!Number.isInteger(stars) || stars < 1 || stars > 5)) {
//     return NextResponse.json({ error: "starRating (1-5) is required for a rating event" }, { status: 400 });
//   }

//   const [location] = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.id, String(locationId)))
//     .limit(1);

//   if (!location) {
//     return NextResponse.json({ error: "Location not found" }, { status: 404 });
//   }

//   const [signal] = await db
//     .insert(reviewSignals)
//     .values({
//       businessId: location.businessId,
//       locationId: String(location.id),
//       customerName: "Visitor",
//       actionType: type,
//       starRating: type === "SCAN" ? null : stars,
//       sourceTag: sourceTag?.trim() || null,
//       status: "event",
//     })
//     .returning({ id: reviewSignals.id });

//   return NextResponse.json({ ok: true, id: signal.id, actionType: type });
// }



import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";

// Public funnel tracker:
// SCAN   -> logged automatically when the QR gateway opens
// RATING -> logged when the customer taps a star
export async function POST(req) {
  try {
    const { locationId, starRating, actionType, sourceTag } = await req.json();
    const type = actionType || "RATING";
    const stars = starRating == null ? null : Number(starRating);

    // Because of our simple routing, locationId is actually the Business ID now!
    const businessId = Number(locationId);

    if (!businessId || isNaN(businessId)) {
      return NextResponse.json({ error: "Valid Business ID is required" }, { status: 400 });
    }

    if (type === "RATING" && (!Number.isInteger(stars) || stars < 1 || stars > 5)) {
      return NextResponse.json({ error: "starRating (1-5) is required for a rating event" }, { status: 400 });
    }

    // Safely check the businesses table instead of locations
    const [business] = await db
      .select()
      .from(businesses)
      .where(eq(businesses.id, businessId))
      .limit(1);

    if (!business) {
      return NextResponse.json({ error: "Business not found" }, { status: 404 });
    }

    const [signal] = await db
      .insert(reviewSignals)
      .values({
        businessId: business.id,
        locationId: String(business.id), // Store business ID here safely as a string
        customerName: "Visitor",
        actionType: type,
        starRating: type === "SCAN" ? null : stars,
        sourceTag: sourceTag?.trim() || null,
        status: "event",
      })
      .returning({ id: reviewSignals.id });

    return NextResponse.json({ ok: true, id: signal.id, actionType: type });
  } catch (error) {
    console.error("SIGNAL_ERROR:", error);
    return NextResponse.json({ error: "Failed to record signal" }, { status: 500 });
  }
}