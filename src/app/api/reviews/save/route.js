// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { reviewSignals, locations, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { parseBusinessKeywords } from "@/lib/business-keywords";

// // Public endpoint: a 3–5★ review the customer is about to paste on Google.
// // Captured as a "REVIEW_SUBMIT" signal so the owner sees the incoming praise
// // (and the AI can reply once it's live). selectedChips arrives as a JSON string.
// export async function POST(req) {
//   const {
//     businessId,
//     locationId,
//     starRating,
//     reviewText,
//     customerName,
//     selectedChips,
//     actionType,
//     sourceTag,
//     keywordUsed,
//   } = await req.json();

//   const stars = Number(starRating);
//   if (!locationId || !Number.isInteger(stars) || stars < 1 || stars > 5) {
//     return NextResponse.json({ error: "locationId and starRating (1-5) are required" }, { status: 400 });
//   }

//   const [location] = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.id, String(locationId)))
//     .limit(1);

//   if (!location) {
//     return NextResponse.json({ error: "Location not found" }, { status: 404 });
//   }

//   const [business] = await db
//     .select({ autoKeywords: businesses.autoKeywords })
//     .from(businesses)
//     .where(eq(businesses.id, location.businessId))
//     .limit(1);

//   const allowedKeywords = parseBusinessKeywords(business?.autoKeywords);
//   const matchedKeyword = allowedKeywords.find(
//     (keyword) => keyword.toLowerCase() === String(keywordUsed || "").trim().toLowerCase()
//   ) || null;

//   // selectedChips may arrive as a JSON string ("[\"a\",\"b\"]") or an array
//   let chipsText = null;
//   if (Array.isArray(selectedChips) && selectedChips.length) {
//     chipsText = selectedChips.join(",");
//   } else if (typeof selectedChips === "string" && selectedChips.trim()) {
//     try {
//       const parsed = JSON.parse(selectedChips);
//       chipsText = Array.isArray(parsed) ? parsed.join(",") : selectedChips.trim();
//     } catch {
//       chipsText = selectedChips.trim();
//     }
//   }

//   const [signal] = await db
//     .insert(reviewSignals)
//     .values({
//       businessId: location.businessId,
//       locationId: String(location.id),
//       customerName: customerName?.trim() || "Happy Customer",
//       actionType: actionType || "REVIEW_SUBMIT",
//       starRating: stars,
//       selectedChips: chipsText,
//       reviewText: reviewText?.trim() || null,
//       keywordUsed: matchedKeyword,
//       sourceTag: sourceTag?.trim() || null,
//       status: "sent_to_google", // customer is on their way to Google
//     })
//     .returning({ id: reviewSignals.id, keywordUsed: reviewSignals.keywordUsed });

//   return NextResponse.json({ ok: true, id: signal.id, keywordUsed: signal.keywordUsed });
// }


import crypto from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  reviewSignals,
  businesses,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import { parseBusinessKeywords } from "@/lib/business-keywords";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/* =========================================================
   TOKEN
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

    const businessId =
      Number(
        Buffer.from(
          encodedBusinessId,
          "base64url"
        ).toString("utf8")
      );

    if (
      !Number.isInteger(
        businessId
      ) ||
      businessId <= 0
    ) {
      return null;
    }

    return businessId;
  } catch {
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

    /* =======================================================
       TOKEN
    ======================================================== */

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
        { status: 400 }
      );
    }

    /* =======================================================
       INPUT
    ======================================================== */

    const stars =
      Number(
        body?.starRating
      );

    const reviewText =
      String(
        body?.reviewText || ""
      ).trim();

    const customerName =
      String(
        body?.customerName || ""
      ).trim();

    const selectedChips =
      body?.selectedChips;

    const actionType =
      String(
        body?.actionType ||
          "REVIEW_SUBMIT"
      ).trim();

    const sourceTag =
      String(
        body?.sourceTag || ""
      ).trim();

    const keywordUsed =
      String(
        body?.keywordUsed || ""
      ).trim();

    /* =======================================================
       VALIDATION
    ======================================================== */

    if (
      !Number.isInteger(stars) ||
      stars < 1 ||
      stars > 5
    ) {
      return NextResponse.json(
        {
          error:
            "starRating (1-5) is required.",
        },
        { status: 400 }
      );
    }

    if (!reviewText) {
      return NextResponse.json(
        {
          error:
            "Review text is required.",
        },
        { status: 400 }
      );
    }

    /* =======================================================
       BUSINESS
    ======================================================== */

    const [business] =
      await db
        .select({
          id:
            businesses.id,

          autoKeywords:
            businesses.autoKeywords,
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
        { status: 404 }
      );
    }

    /* =======================================================
       KEYWORD VALIDATION
    ======================================================== */

    const allowedKeywords =
      parseBusinessKeywords(
        business.autoKeywords
      );

    const matchedKeyword =
      allowedKeywords.find(
        (keyword) =>
          keyword
            .toLowerCase()
            .trim() ===
          keywordUsed
            .toLowerCase()
            .trim()
      ) || null;

    /* =======================================================
       CHIPS
    ======================================================== */

    let chipsText = null;

    if (
      Array.isArray(
        selectedChips
      ) &&
      selectedChips.length
    ) {
      chipsText =
        selectedChips
          .map((item) =>
            String(
              item || ""
            ).trim()
          )
          .filter(Boolean)
          .join(",");
    } else if (
      typeof selectedChips ===
        "string" &&
      selectedChips.trim()
    ) {
      try {
        const parsed =
          JSON.parse(
            selectedChips
          );

        chipsText =
          Array.isArray(parsed)
            ? parsed
                .map((item) =>
                  String(
                    item || ""
                  ).trim()
                )
                .filter(Boolean)
                .join(",")
            : selectedChips.trim();
      } catch {
        chipsText =
          selectedChips.trim();
      }
    }

    /* =======================================================
       SAVE SIGNAL
    ======================================================== */

    const [signal] =
      await db
        .insert(reviewSignals)
        .values({
          businessId:
            business.id,

          /*
           * Multi-location removed.
           */
          locationId:
            null,

          customerName:
            customerName ||
            "Happy Customer",

          actionType:
            actionType ||
            "REVIEW_SUBMIT",

          starRating:
            stars,

          selectedChips:
            chipsText,

          reviewText:
            reviewText,

          keywordUsed:
            matchedKeyword,

          sourceTag:
            sourceTag ||
            null,

          status:
            "sent_to_google",
        })
        .returning({
          id:
            reviewSignals.id,

          keywordUsed:
            reviewSignals.keywordUsed,
        });

    return NextResponse.json({
      ok: true,

      id:
        signal.id,

      keywordUsed:
        signal.keywordUsed,
    });
  } catch (error) {
    console.error(
      "REVIEW_SAVE_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Unable to save the review.",
      },
      { status: 500 }
    );
  }
}