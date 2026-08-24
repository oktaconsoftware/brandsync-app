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



// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { reviewSignals, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";

// // Public funnel tracker:
// // SCAN   -> logged automatically when the QR gateway opens
// // RATING -> logged when the customer taps a star
// export async function POST(req) {
//   try {
//     const { locationId, starRating, actionType, sourceTag } = await req.json();
//     const type = actionType || "RATING";
//     const stars = starRating == null ? null : Number(starRating);

//     // Because of our simple routing, locationId is actually the Business ID now!
//     const businessId = Number(locationId);

//     if (!businessId || isNaN(businessId)) {
//       return NextResponse.json({ error: "Valid Business ID is required" }, { status: 400 });
//     }

//     if (type === "RATING" && (!Number.isInteger(stars) || stars < 1 || stars > 5)) {
//       return NextResponse.json({ error: "starRating (1-5) is required for a rating event" }, { status: 400 });
//     }

//     // Safely check the businesses table instead of locations
//     const [business] = await db
//       .select()
//       .from(businesses)
//       .where(eq(businesses.id, businessId))
//       .limit(1);

//     if (!business) {
//       return NextResponse.json({ error: "Business not found" }, { status: 404 });
//     }

//     const [signal] = await db
//       .insert(reviewSignals)
//       .values({
//         businessId: business.id,
//         locationId: String(business.id), // Store business ID here safely as a string
//         customerName: "Visitor",
//         actionType: type,
//         starRating: type === "SCAN" ? null : stars,
//         sourceTag: sourceTag?.trim() || null,
//         status: "event",
//       })
//       .returning({ id: reviewSignals.id });

//     return NextResponse.json({ ok: true, id: signal.id, actionType: type });
//   } catch (error) {
//     console.error("SIGNAL_ERROR:", error);
//     return NextResponse.json({ error: "Failed to record signal" }, { status: 500 });
//   }
// }


import crypto from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { reviewSignals, businesses } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   TOKEN SECRET
========================================================= */

function getTokenSecret() {
  const secret =
    process.env.AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET;

  if (!secret) {
    throw new Error(
      "AUTH_SECRET or NEXTAUTH_SECRET is not configured."
    );
  }

  return secret;
}

/* =========================================================
   VERIFY PUBLIC REVIEW TOKEN
========================================================= */

function getBusinessIdFromToken(token) {
  try {
    if (
      !token ||
      typeof token !== "string"
    ) {
      return null;
    }

    const parts = token.split(".");

    if (parts.length !== 2) {
      return null;
    }

    const [
      encodedBusinessId,
      providedSignature,
    ] = parts;

    if (
      !encodedBusinessId ||
      !providedSignature
    ) {
      return null;
    }

    const expectedSignature =
      crypto
        .createHmac(
          "sha256",
          getTokenSecret()
        )
        .update(encodedBusinessId)
        .digest("base64url");

    const expectedBuffer =
      Buffer.from(
        expectedSignature,
        "utf8"
      );

    const providedBuffer =
      Buffer.from(
        providedSignature,
        "utf8"
      );

    if (
      expectedBuffer.length !==
      providedBuffer.length
    ) {
      return null;
    }

    if (
      !crypto.timingSafeEqual(
        expectedBuffer,
        providedBuffer
      )
    ) {
      return null;
    }

    const decoded =
      Buffer.from(
        encodedBusinessId,
        "base64url"
      ).toString("utf8");

    const businessId =
      Number(decoded);

    if (
      !Number.isInteger(
        businessId
      ) ||
      businessId <= 0
    ) {
      return null;
    }

    return businessId;
  } catch (error) {
    console.error(
      "REVIEW_SIGNAL_TOKEN_ERROR:",
      error
    );

    return null;
  }
}

/* =========================================================
   POST
========================================================= */

export async function POST(req) {
  try {
    const body =
      await req.json();

    // ======================================================
    // TOKEN
    // ======================================================

    const token =
      String(
        body?.token || ""
      ).trim();

    const businessId =
      getBusinessIdFromToken(
        token
      );

    if (!businessId) {
      return NextResponse.json(
        {
          error:
            "Invalid or expired review link.",
        },
        {
          status: 400,
        }
      );
    }

    // ======================================================
    // EVENT DATA
    // ======================================================

    const type =
      String(
        body?.actionType ||
          "RATING"
      )
        .trim()
        .toUpperCase();

    const stars =
      body?.starRating == null
        ? null
        : Number(
            body.starRating
          );

    const sourceTag =
      String(
        body?.sourceTag || ""
      ).trim();

    // ======================================================
    // VALID EVENT TYPE
    // ======================================================

    const allowedTypes = [
      "SCAN",
      "RATING",
    ];

    if (
      !allowedTypes.includes(
        type
      )
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid action type.",
        },
        {
          status: 400,
        }
      );
    }

    // ======================================================
    // RATING VALIDATION
    // ======================================================

    if (
      type === "RATING" &&
      (
        !Number.isInteger(
          stars
        ) ||
        stars < 1 ||
        stars > 5
      )
    ) {
      return NextResponse.json(
        {
          error:
            "starRating (1-5) is required for a rating event.",
        },
        {
          status: 400,
        }
      );
    }

    // ======================================================
    // BUSINESS
    // ======================================================

    const [business] =
      await db
        .select({
          id: businesses.id,
        })
        .from(businesses)
        .where(
          eq(
            businesses.id,
            businessId
          )
        )
        .limit(1);

    if (!business) {
      return NextResponse.json(
        {
          error:
            "Business not found.",
        },
        {
          status: 404,
        }
      );
    }

    // ======================================================
    // INSERT SIGNAL
    // ======================================================

    const [signal] =
      await db
        .insert(reviewSignals)
        .values({
          businessId:
            business.id,

          /*
           * Multi-location has been removed.
           *
           * Do NOT put business.id here anymore.
           * Keep it null if the column is nullable.
           */
          locationId: null,

          customerName:
            "Visitor",

          actionType:
            type,

          starRating:
            type === "SCAN"
              ? null
              : stars,

          sourceTag:
            sourceTag || null,

          status:
            "event",
        })
        .returning({
          id:
            reviewSignals.id,
        });

    return NextResponse.json({
      ok: true,
      id: signal.id,
      actionType: type,
    });
  } catch (error) {
    console.error(
      "SIGNAL_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to record signal.",
      },
      {
        status: 500,
      }
    );
  }
}