// import { NextResponse } from "next/server";
// import { db } from "@/db";
// import { reviewSignals, locations, businesses } from "@/db/schema";
// import { eq } from "drizzle-orm";
// import { auth } from "@/auth";
// import { generateAiReply } from "@/lib/ai-reply";
// import { toView } from "@/lib/review-signals";

// // Demo utility: an incoming Google review lands on the business.
// // With Full Autopilot ON, the AI reply is written automatically.
// const NAMES = ["Aarav Sharma", "Diya Verma", "Rohan Gaikwad", "Isha Chougule", "Kunal Powar", "Meera Joshi"];
// const CHIP_POOL = ["Friendly staff", "Amazing results", "Clean space", "Fair pricing", "Quick service", "Quality products"];
// const TEXTS = [
//   "Wonderful experience today, the team really knows their craft!",
//   "Visited on a weekday evening — smooth service and great vibes.",
//   "My go-to place in Kolhapur, always consistent quality.",
//   "Booked via WhatsApp and they honoured the slot perfectly.",
//   "Lovely ambience and the attention to detail shows.",
//   "Superb service from start to finish. Will come again!",
// ];

// const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// export async function POST() {
//   const session = await auth();
//   if (!session?.user?.id) {
//     return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//   }

//   const [business] = await db
//     .select()
//     .from(businesses)
//     .where(eq(businesses.userId, session.user.id))
//     .limit(1);

//   if (!business) {
//     return NextResponse.json({ error: "Business not found" }, { status: 404 });
//   }

//   const businessLocations = await db
//     .select()
//     .from(locations)
//     .where(eq(locations.businessId, business.id));

//   if (businessLocations.length === 0) {
//     return NextResponse.json({ error: "No locations" }, { status: 400 });
//   }

//   const loc = pick(businessLocations);
//   const rating = Math.random() < 0.25 ? 4 : 5;
//   const chips = [pick(CHIP_POOL)];
//   const second = pick(CHIP_POOL);
//   if (second !== chips[0] && Math.random() < 0.6) chips.push(second);
//   const customerName = pick(NAMES);
//   const reviewText = pick(TEXTS);

//   const [signal] = await db
//     .insert(reviewSignals)
//     .values({
//       businessId: business.id,
//       locationId: String(loc.id),
//       customerName,
//       actionType: "google_review",
//       starRating: rating,
//       selectedChips: chips.join(","),
//       reviewText,
//       sourceTag: "google-sync",
//       status: "pending",
//     })
//     .returning();

//   let autoReplied = false;

//   // 🤖 Full Autopilot answers the moment an eligible review lands.
//   // Lower ratings remain pending for a human when below the configured threshold.
//   if (business.fullAutopilot && rating >= (business.autoReplyMinRating ?? 3)) {
//     const seoPhrase = business.autoKeywords
//       ? business.autoKeywords.split(",")[0].trim()
//       : "local business";
//     const replyText = generateAiReply({
//       shopName: business.businessName,
//       seoPhrase,
//       rating,
//       content: reviewText,
//       reviewerName: customerName,
//       chips,
//       language: business.aiLanguage || "English",
//       personalize: business.usePersonalization !== false,
//     });
//     const [updated] = await db
//       .update(reviewSignals)
//       .set({ status: "replied", replyText })
//       .where(eq(reviewSignals.id, signal.id))
//       .returning();
//     autoReplied = true;
//     return NextResponse.json({ review: toView(updated), autoReplied });
//   }

//   return NextResponse.json({ review: toView(signal), autoReplied });
// }


import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  reviewSignals,
  businesses,
} from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { generateAiReply } from "@/lib/ai-reply";
import { toView } from "@/lib/review-signals";

/* =========================================================
   DEMO REVIEW DATA
========================================================= */

const NAMES = [
  "Aarav Sharma",
  "Diya Verma",
  "Rohan Gaikwad",
  "Isha Chougule",
  "Kunal Powar",
  "Meera Joshi",
  "Aditya Patil",
  "Sneha Joshi",
  "Omkar Shinde",
  "Pooja Patil",
];

const CHIP_POOL = [
  "Friendly staff",
  "Amazing results",
  "Clean space",
  "Fair pricing",
  "Quick service",
  "Quality products",
  "Good experience",
  "Helpful team",
];

const REVIEW_TEMPLATES = [
  "Really happy with the experience. The team was friendly, the service was smooth, and everything was handled professionally. Would definitely recommend them.",
  "Had a very good experience here. The staff was helpful and the overall service was quick and easy. I will definitely come back again.",
  "Great experience from start to finish. The team was polite, professional, and made everything simple. Really happy with the service.",
  "Very nice experience overall. Good service, helpful staff, and everything was done properly. Definitely worth recommending.",
  "Really pleased with the service. The staff was friendly and the whole process was smooth. I had a great experience and would come again.",
  "One of the better experiences I've had recently. Good quality service, friendly people, and no unnecessary waiting. Highly recommended.",
  "Excellent service and very helpful staff. Everything was handled nicely and the experience was better than expected. Will definitely visit again.",
  "Had a smooth and pleasant experience. The team was professional, the service was good, and everything felt well managed.",
];

const FALLBACK_REVIEWS = [
  "Had a really good experience here. The staff was helpful and the service was smooth. Everything was handled professionally and I was happy with the overall experience.",
  "Great service and a friendly team. The whole experience was simple and comfortable, and I was happy with the quality of service.",
  "Very good experience overall. The team was polite, helpful, and professional. I would definitely recommend this place.",
  "Really satisfied with the service. Everything went smoothly and the staff made the experience easy. Would definitely come back.",
];

/* =========================================================
   HELPERS
========================================================= */

function pick(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return null;
  }

  return arr[
    Math.floor(
      Math.random() * arr.length
    )
  ];
}

function cleanText(value, max = 1200) {
  return String(value || "")
    .trim()
    .slice(0, max);
}

function uniqueArray(values) {
  return [
    ...new Set(
      (values || [])
        .map((value) =>
          cleanText(value, 100)
        )
        .filter(Boolean)
    ),
  ];
}

/* =========================================================
   REALISTIC SIMULATOR
========================================================= */

function generateSimulatedReview({
  business,
}) {
  const customerName =
    pick(NAMES) ||
    "Happy Customer";

  const reviewText =
    pick(REVIEW_TEMPLATES) ||
    FALLBACK_REVIEWS[0];

  const rating =
    Math.random() < 0.2
      ? 4
      : 5;

  let chips = [];

  const firstChip =
    pick(CHIP_POOL);

  if (firstChip) {
    chips.push(firstChip);
  }

  if (Math.random() < 0.55) {
    const secondChip =
      pick(CHIP_POOL);

    if (
      secondChip &&
      !chips.includes(
        secondChip
      )
    ) {
      chips.push(
        secondChip
      );
    }
  }

  chips =
    uniqueArray(chips);

  return {
    customerName,

    rating,

    reviewText:
      cleanText(
        reviewText
      ),

    chips,
  };
}

/* =========================================================
   FALLBACK
========================================================= */

function generateFallbackReview() {
  return {
    customerName:
      pick(NAMES) ||
      "Happy Customer",

    rating: 5,

    reviewText:
      pick(
        FALLBACK_REVIEWS
      ) ||
      "Had a very good experience. The service was smooth and the team was helpful. Would definitely recommend.",

    chips: [
      "Friendly staff",
      "Good experience",
    ],
  };
}

/* =========================================================
   POST
========================================================= */

export async function POST() {
  try {
    /* =======================================================
       AUTH
    ======================================================= */

    const session =
      await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          error:
            "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    /* =======================================================
       BUSINESS
    ======================================================= */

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
        {
          error:
            "Business not found",
        },
        {
          status: 404,
        }
      );
    }

    /* =======================================================
       SIMULATE REVIEW
       
       Primary simulator
       ↓
       fallback simulator
    ======================================================= */

    let simulated;

    try {
      simulated =
        generateSimulatedReview({
          business,
        });

      if (
        !simulated ||
        !simulated.reviewText ||
        simulated.reviewText.length <
          20
      ) {
        throw new Error(
          "Generated demo review was invalid."
        );
      }
    } catch (simulationError) {
      console.warn(
        "SIMULATOR_FAILED:",
        simulationError
      );

      simulated =
        generateFallbackReview();
    }

    const {
      customerName,
      rating,
      reviewText,
      chips,
    } = simulated;

    /* =======================================================
       SAVE GOOGLE-LIKE REVIEW SIGNAL
       
       No locations table.
    ======================================================= */

    const [signal] =
      await db
        .insert(reviewSignals)
        .values({
          businessId:
            business.id,

          customerName,

          actionType:
            "google_review",

          starRating:
            rating,

          selectedChips:
            chips.join(","),

          reviewText,

          sourceTag:
            "google-sync-demo",

          status:
            "pending",
        })
        .returning();

    /* =======================================================
       FULL AUTOPILOT
    ======================================================= */

    let autoReplied =
      false;

    if (
      business.fullAutopilot &&
      rating >=
        (
          business.autoReplyMinRating ??
          3
        )
    ) {
      const seoPhrase =
        business.autoKeywords
          ? business.autoKeywords
              .split(",")[0]
              .trim()
          : "local business";

      let replyText = "";

      try {
        replyText =
          await generateAiReply({
            shopName:
              business.businessName,

            seoPhrase,

            rating,

            content:
              reviewText,

            reviewerName:
              customerName,

            chips,

            language:
              business.aiLanguage ||
              "English",

            personalize:
              business
                .usePersonalization !==
              false,
          });
      } catch (replyError) {
        console.error(
          "AI_REPLY_FAILED:",
          replyError
        );

        /*
         * Never allow a demo review to fail
         * because the AI reply provider failed.
         */
        replyText =
          `Thank you, ${customerName}, for sharing your experience. We're really happy to hear that you had a positive experience with us.`;
      }

      const [updated] =
        await db
          .update(
            reviewSignals
          )
          .set({
            status:
              "replied",

            replyText,
          })
          .where(
            eq(
              reviewSignals.id,
              signal.id
            )
          )
          .returning();

      autoReplied =
        true;

      return NextResponse.json({
        ok: true,

        review:
          toView(updated),

        autoReplied,

        simulated: true,

        fallbackUsed: false,
      });
    }

    /* =======================================================
       RESPONSE
    ======================================================= */

    return NextResponse.json({
      ok: true,

      review:
        toView(signal),

      autoReplied,

      simulated: true,

      fallbackUsed: false,
    });
  } catch (error) {
    console.error(
      "DEMO_GOOGLE_REVIEW_ERROR:",
      error
    );

    /*
     * Final API-level fallback.
     * This prevents the dashboard simulator from
     * crashing because of a temporary DB/AI issue.
     */
    return NextResponse.json(
      {
        ok: false,

        error:
          "Unable to simulate a review right now.",
      },
      {
        status: 500,
      }
    );
  }
}