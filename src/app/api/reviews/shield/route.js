// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { reviewSignals, locations, shieldedFeedback, customers, businesses } from "@/db/schema";
// import { eq, and } from "drizzle-orm";
// import { generateAiReply } from "@/lib/ai-reply";


// export async function POST(req) {
//   const { locationId, rating, feedback, customerPhone, customerName, selectedTags, sourceTag } = await req.json();

//   const stars = Number(rating);
//   if (!locationId || !Number.isInteger(stars) || stars < 1 || stars > 5) {
//     return NextResponse.json({ error: "locationId and rating (1-5) are required" }, { status: 400 });
//   }

//   const [location] = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.id, String(locationId)))
//     .limit(1);

//   if (!location) {
//     return NextResponse.json({ error: "Location not found" }, { status: 404 });
//   }

//   const chips = Array.isArray(selectedTags) && selectedTags.length ? selectedTags : null;
//   const chipsText = chips ? chips.join(",") : null;
//   const name = customerName?.trim() || "Guest Customer";
//   const phone = customerPhone?.trim() || null;
//   const text = feedback?.trim() || (chipsText ? `Flagged: ${chipsText.replace(/,/g, ", ")}` : "Low rating received");

//   // 1) The shielded signal (visible in the AI Reply Center)
//   const [signal] = await db
//     .insert(reviewSignals)
//     .values({
//       businessId: location.businessId,
//       locationId: String(location.id),
//       customerName: name,
//       actionType: "SHIELDED",
//       starRating: stars,
//       selectedChips: chipsText,
//       reviewText: feedback?.trim() || null,
//       sourceTag: sourceTag?.trim() || null,
//       status: "shielded",
//     })
//     .returning();

//   // 2) The private feedback vault row (owner resolves it, can call the customer)
//   await db.insert(shieldedFeedback).values({
//     locationId: location.id,
//     rating: stars,
//     feedback: text,
//     customerPhone: phone,
//     resolved: false,
//   });

//   // 3) CRM capture when we can reach the customer back
//   if (phone) {
//     const [existing] = await db
//       .select()
//       .from(customers)
//       .where(
//         and(
//           eq(customers.businessId, location.businessId),
//           eq(customers.whatsappNumber, phone)
//         )
//       )
//       .limit(1);

//     if (existing) {
//       await db
//         .update(customers)
//         .set({ lastActive: new Date(), tags: ["Needs Follow-up"] })
//         .where(eq(customers.id, existing.id));
//     } else {
//       await db.insert(customers).values({
//         businessId: location.businessId,
//         name,
//         whatsappNumber: phone,
//         source: "QR Scan",
//         tags: ["Needs Follow-up"],
//       });
//     }
//   }

//   // 4) 🤖 Full Autopilot: draft the private AI reply instantly
//   let autoReplied = false;
//   const [business] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.id, location.businessId))
//     .limit(1);

//   if (business?.fullAutopilot) {
//     const seoPhrase = business.autoKeywords
//       ? business.autoKeywords.split(",")[0].trim()
//       : "local business";
//     const replyText = generateAiReply({
//       shopName: business.businessName,
//       seoPhrase,
//       rating: stars,
//       content: feedback || "",
//       reviewerName: name,
//       chips: chips || [],
//       language: business.aiLanguage || "English",
//       personalize: business.usePersonalization !== false,
//     });
//     await db
//       .update(reviewSignals)
//       .set({ replyText })
//       .where(eq(reviewSignals.id, signal.id));
//     autoReplied = true;
//   }

//   return NextResponse.json({ ok: true, autoReplied, id: signal.id });
// }


import crypto from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  reviewSignals,
  shieldedFeedback,
  customers,
  businesses,
} from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { generateAiReply } from "@/lib/ai-reply";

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

    const decodedBusinessId =
      Buffer.from(
        encodedBusinessId,
        "base64url"
      ).toString("utf8");

    const businessId =
      Number(decodedBusinessId);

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

    const stars =
      Number(body?.rating);

    if (
      !Number.isInteger(stars) ||
      stars < 1 ||
      stars > 5
    ) {
      return NextResponse.json(
        {
          error:
            "Rating (1-5) is required.",
        },
        { status: 400 }
      );
    }

    const feedback =
      String(
        body?.feedback || ""
      ).trim();

    const customerPhone =
      String(
        body?.customerPhone || ""
      ).trim();

    const customerName =
      String(
        body?.customerName || ""
      ).trim();

    const selectedTags =
      Array.isArray(
        body?.selectedTags
      )
        ? body.selectedTags
            .map((item) =>
              String(item || "").trim()
            )
            .filter(Boolean)
            .slice(0, 6)
        : [];

    const sourceTag =
      String(
        body?.sourceTag || ""
      ).trim();

    const chipsText =
      selectedTags.length > 0
        ? selectedTags.join(",")
        : null;

    const name =
      customerName ||
      "Guest Customer";

    const phone =
      customerPhone ||
      null;

    const text =
      feedback ||
      (
        chipsText
          ? `Flagged: ${chipsText.replace(
              /,/g,
              ", "
            )}`
          : "Low rating received"
      );

    /* =======================================================
       BUSINESS
    ======================================================== */

    const [business] =
      await db
        .select()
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
       SHIELDED SIGNAL
    ======================================================== */

    const [signal] =
      await db
        .insert(reviewSignals)
        .values({
          businessId:
            business.id,

          /*
           * Multi-location removed.
           * Do not store business.id in locationId.
           *
           * This requires reviewSignals.locationId
           * to be nullable.
           */
          locationId: null,

          customerName: name,

          actionType:
            "SHIELDED",

          starRating:
            stars,

          selectedChips:
            chipsText,

          reviewText:
            feedback || null,

          sourceTag:
            sourceTag || null,

          status:
            "shielded",
        })
        .returning();

    /* =======================================================
       PRIVATE FEEDBACK
    ======================================================== */

    await db
      .insert(shieldedFeedback)
      .values({
        /*
         * IMPORTANT:
         * Use businessId here if your
         * shieldedFeedback table has a
         * businessId column.
         *
         * Do NOT use locationId anymore.
         */
        businessId:
          business.id,

        rating:
          stars,

        feedback:
          text,

        customerPhone:
          phone,

        resolved:
          false,
      });

    /* =======================================================
       CRM
    ======================================================== */

    if (phone) {
      const [existing] =
        await db
          .select()
          .from(customers)
          .where(
            and(
              eq(
                customers.businessId,
                business.id
              ),
              eq(
                customers.whatsappNumber,
                phone
              )
            )
          )
          .limit(1);

      if (existing) {
        await db
          .update(customers)
          .set({
            lastActive:
              new Date(),

            tags: [
              "Needs Follow-up",
            ],
          })
          .where(
            eq(
              customers.id,
              existing.id
            )
          );
      } else {
        await db
          .insert(customers)
          .values({
            businessId:
              business.id,

            name,

            whatsappNumber:
              phone,

            source:
              "QR Scan",

            tags: [
              "Needs Follow-up",
            ],
          });
      }
    }

    /* =======================================================
       AUTOPILOT REPLY
    ======================================================== */

    let autoReplied =
      false;

    if (
      business.fullAutopilot
    ) {
      const seoPhrase =
        business.autoKeywords
          ? business.autoKeywords
              .split(",")[0]
              .trim()
          : "local business";

      const replyText =
        generateAiReply({
          shopName:
            business.businessName,

          seoPhrase,

          rating:
            stars,

          content:
            feedback || "",

          reviewerName:
            name,

          chips:
            selectedTags,

          language:
            business.aiLanguage ||
            "English",

          personalize:
            business
              .usePersonalization !==
            false,
        });

      await db
        .update(reviewSignals)
        .set({
          replyText,
        })
        .where(
          eq(
            reviewSignals.id,
            signal.id
          )
        );

      autoReplied = true;
    }

    return NextResponse.json({
      ok: true,

      autoReplied,

      id: signal.id,
    });
  } catch (error) {
    console.error(
      "PRIVATE_FEEDBACK_ERROR:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to submit feedback.",
      },
      { status: 500 }
    );
  }
}